-- =====================================================================
--  Lean Portal · Supabase schema (auth, roles, module access, progress)
--  Chạy toàn bộ file này 1 lần trong Supabase > SQL Editor > New query.
--  Chạy lại nhiều lần cũng an toàn (idempotent).
-- =====================================================================

-- ---------- 1. Bảng ----------------------------------------------------

-- Hồ sơ người dùng: 1 dòng cho mỗi tài khoản đăng ký (tạo tự động bằng trigger)
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text,
  full_name   text,
  emp_code    text,
  department  text,
  role        text not null default 'learner' check (role in ('learner','admin')),
  status      text not null default 'pending' check (status in ('pending','active','blocked')),
  created_at  timestamptz not null default now(),
  last_seen   timestamptz
);

-- Danh sách module + công tắc mở/khóa chung + mặc định cấp cho người mới
create table if not exists public.modules (
  id          text primary key,
  sort        int  not null default 0,
  code        text,
  title_en    text,
  title_vi    text,
  is_open     boolean not null default true,   -- false = khóa với tất cả học viên
  is_default  boolean not null default true    -- true  = tự cấp cho học viên mới khi được duyệt
);

-- Quyền vào từng module của từng người
create table if not exists public.module_access (
  user_id     uuid not null references public.profiles(id) on delete cascade,
  module_id   text not null references public.modules(id) on delete cascade,
  granted_by  uuid,
  granted_at  timestamptz not null default now(),
  primary key (user_id, module_id)
);

-- Tiến độ học (bản sao trạng thái của portal + vài cột tóm tắt để báo cáo)
create table if not exists public.progress (
  user_id         uuid primary key references public.profiles(id) on delete cascade,
  data            jsonb,
  lessons_read    int default 0,
  lessons_total   int default 0,
  quizzes_passed  int default 0,
  quizzes_total   int default 0,
  final_best      int,
  updated_at      timestamptz not null default now()
);

-- Cài đặt chung (chỉ 1 dòng)
create table if not exists public.settings (
  id             int primary key default 1 check (id = 1),
  approval_mode  text not null default 'manual' check (approval_mode in ('manual','auto')),
  updated_at     timestamptz not null default now()
);
insert into public.settings (id) values (1) on conflict (id) do nothing;

-- Dữ liệu module ban đầu (khớp với portal)
insert into public.modules (id, sort, code, title_en, title_vi) values
  ('intro', 0, 'M00', 'Introduction to Lean',     'Giới thiệu Lean'),
  ('waste', 1, 'M01', 'Seeing Waste',             'Nhận diện lãng phí'),
  ('m2',    2, 'M02', 'Foundation Tools',         'Công cụ nền tảng'),
  ('m3',    3, 'M03', 'Quality at the Source',    'Chất lượng tại nguồn'),
  ('m4',    4, 'M04', 'Problem Solving',          'Giải quyết vấn đề'),
  ('m5',    5, 'M05', 'Just-in-Time and Flow',    'Đúng thời điểm và dòng chảy'),
  ('m6',    6, 'M06', 'Equipment Effectiveness',  'Hiệu suất thiết bị'),
  ('m7',    7, 'M07', 'Lean in Daily Work',       'Lean trong công việc hằng ngày'),
  ('m8',    8, 'M08', 'Practical Lean Challenge', 'Thử thách Lean thực hành'),
  ('m9',    9, 'M09', 'Final Assessment',         'Bài đánh giá cuối khóa')
on conflict (id) do nothing;

-- ---------- 2. Hàm hỗ trợ ---------------------------------------------

-- true nếu người đang gọi là admin đang hoạt động
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles
                 where id = auth.uid() and role = 'admin' and status = 'active');
$$;

-- Cấp các module "mặc định" cho 1 người
create or replace function public.grant_default_modules(p_user uuid) returns void
language sql security definer set search_path = public as $$
  insert into public.module_access (user_id, module_id, granted_by)
  select p_user, m.id, auth.uid() from public.modules m where m.is_default
  on conflict do nothing;
$$;

-- Khi có tài khoản mới trong auth.users -> tạo hồ sơ (lấy họ tên, mã NV, bộ phận từ form đăng ký)
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare mode text;
begin
  select approval_mode into mode from public.settings where id = 1;
  insert into public.profiles (id, email, full_name, emp_code, department, status)
  values (new.id, new.email,
          nullif(new.raw_user_meta_data->>'full_name',''),
          nullif(new.raw_user_meta_data->>'emp_code',''),
          nullif(new.raw_user_meta_data->>'department',''),
          case when coalesce(mode,'manual') = 'auto' then 'active' else 'pending' end)
  on conflict (id) do nothing;
  if coalesce(mode,'manual') = 'auto' then
    perform public.grant_default_modules(new.id);
  end if;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Chặn học viên tự đổi vai trò/trạng thái của mình; tự cấp module mặc định khi được duyệt
create or replace function public.guard_profile_update() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and auth.uid() is not null then
    if new.role is distinct from old.role or new.status is distinct from old.status
       or new.email is distinct from old.email or new.id is distinct from old.id then
      raise exception 'Only an admin can change role, status or email';
    end if;
  end if;
  if new.status = 'active' and old.status <> 'active' then
    perform public.grant_default_modules(new.id);
  end if;
  return new;
end $$;

drop trigger if exists guard_profile on public.profiles;
create trigger guard_profile
  before update on public.profiles
  for each row execute function public.guard_profile_update();

-- Học viên cập nhật "lần cuối truy cập"
create or replace function public.touch_last_seen() returns void
language sql security definer set search_path = public as $$
  update public.profiles set last_seen = now() where id = auth.uid();
$$;

-- ---------- 3. Row Level Security -------------------------------------

alter table public.profiles      enable row level security;
alter table public.modules       enable row level security;
alter table public.module_access enable row level security;
alter table public.progress      enable row level security;
alter table public.settings      enable row level security;

-- profiles: xem/sửa hồ sơ của mình; admin xem/sửa/xóa tất cả
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());
drop policy if exists profiles_delete on public.profiles;
create policy profiles_delete on public.profiles for delete to authenticated
  using (public.is_admin());

-- modules: ai đăng nhập cũng đọc được; chỉ admin sửa
drop policy if exists modules_select on public.modules;
create policy modules_select on public.modules for select to authenticated using (true);
drop policy if exists modules_write on public.modules;
create policy modules_write on public.modules for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- module_access: xem quyền của mình; chỉ admin cấp/thu hồi
drop policy if exists access_select on public.module_access;
create policy access_select on public.module_access for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
drop policy if exists access_write on public.module_access;
create policy access_write on public.module_access for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- progress: mỗi người đọc/ghi tiến độ của mình; admin đọc tất cả
drop policy if exists progress_select on public.progress;
create policy progress_select on public.progress for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
drop policy if exists progress_insert on public.progress;
create policy progress_insert on public.progress for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists progress_update on public.progress;
create policy progress_update on public.progress for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- settings: ai đăng nhập cũng đọc; chỉ admin sửa
drop policy if exists settings_select on public.settings;
create policy settings_select on public.settings for select to authenticated using (true);
drop policy if exists settings_update on public.settings;
create policy settings_update on public.settings for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Quyền gọi hàm
revoke all on function public.grant_default_modules(uuid) from public, anon;
grant execute on function public.touch_last_seen() to authenticated;
grant execute on function public.is_admin() to authenticated;

-- ---------- 4. View báo cáo (dùng cho Power BI / xuất dữ liệu) ---------
create or replace view public.v_learner_report with (security_invoker = true) as
select p.full_name, p.email, p.emp_code, p.department, p.role, p.status,
       p.created_at, p.last_seen,
       coalesce(g.lessons_read,0)   as lessons_read,
       coalesce(g.lessons_total,0)  as lessons_total,
       coalesce(g.quizzes_passed,0) as quizzes_passed,
       coalesce(g.quizzes_total,0)  as quizzes_total,
       g.final_best,
       (select string_agg(a.module_id, ',' order by m.sort)
          from public.module_access a join public.modules m on m.id = a.module_id
         where a.user_id = p.id) as modules_granted,
       g.updated_at as progress_updated_at
from public.profiles p left join public.progress g on g.user_id = p.id;

-- ---------- 5. Siết quyền (khuyến nghị bảo mật Supabase) -----------------
-- Hàm trigger không cần ai gọi trực tiếp
revoke all on function public.handle_new_user()       from public, anon, authenticated;
revoke all on function public.guard_profile_update()  from public, anon, authenticated;
-- Khách chưa đăng nhập không gọi được hàm nào
revoke all on function public.is_admin()        from public, anon;
revoke all on function public.touch_last_seen() from public, anon;
grant execute on function public.is_admin()        to authenticated;
grant execute on function public.touch_last_seen() to authenticated;
-- Cấp quyền bảng rõ ràng cho người đã đăng nhập (RLS vẫn quyết định từng dòng)
revoke all on public.profiles, public.modules, public.module_access, public.progress, public.settings from anon;
revoke all on public.v_learner_report from anon;
grant select, update, delete on public.profiles      to authenticated;
grant select, insert, update, delete on public.modules       to authenticated;
grant select, insert, update, delete on public.module_access to authenticated;
grant select, insert, update on public.progress      to authenticated;
grant select, update on public.settings      to authenticated;
grant select on public.v_learner_report to authenticated;

-- =====================================================================
--  SAU KHI ĐĂNG KÝ TÀI KHOẢN CỦA BẠN TRÊN PORTAL, chạy 1 lần để thành admin:
--  update public.profiles set role = 'admin', status = 'active'
--   where email = 'caobinh1206@gmail.com';
-- =====================================================================

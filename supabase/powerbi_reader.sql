-- =====================================================================
--  (Tùy chọn) Tài khoản chỉ-đọc cho Power BI
--  Chạy sau schema.sql. Đổi mật khẩu trước khi chạy.
-- =====================================================================

-- View báo cáo đầy đủ cho Power BI (không dùng được từ portal)
create or replace view public.v_learner_report_bi as
select p.id as user_id, p.full_name, p.email, p.emp_code, p.department, p.role, p.status,
       p.created_at, p.last_seen,
       coalesce(g.lessons_read,0) as lessons_read, coalesce(g.lessons_total,0) as lessons_total,
       coalesce(g.quizzes_passed,0) as quizzes_passed, coalesce(g.quizzes_total,0) as quizzes_total,
       g.final_best, g.updated_at as progress_updated_at,
       (select string_agg(a.module_id, ',' order by m.sort) from public.module_access a
          join public.modules m on m.id = a.module_id where a.user_id = p.id) as modules_granted
from public.profiles p left join public.progress g on g.user_id = p.id;

-- Không cho portal (anon / authenticated) đọc view này
revoke all on public.v_learner_report_bi from public, anon, authenticated;

-- Tài khoản đăng nhập riêng cho Power BI, chỉ đọc được view trên
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'powerbi_reader') then
    create role powerbi_reader login password 'DOI_MAT_KHAU_MANH_TAI_DAY';
  end if;
end $$;
grant usage on schema public to powerbi_reader;
grant select on public.v_learner_report_bi, public.modules to powerbi_reader;

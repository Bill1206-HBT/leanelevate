-- LeanElevate: access levels (public / member / granted) for modules and games. Run after schema.sql.
alter table public.modules
  add column if not exists kind   text not null default 'module' check (kind in ('module','game')),
  add column if not exists access text not null default 'granted' check (access in ('public','member','granted'));
update public.modules set access = 'public' where id in ('intro','waste');
update public.modules set is_default = false;
insert into public.modules (id, sort, code, title_en, title_vi, kind, access, is_open, is_default) values
  ('g_s5',    20, null, '5S Workbench',                'Bàn làm việc 5S',              'game', 'public', true, false),
  ('g_pf',    21, null, 'Batch or Flow?',              'Lô hay Dòng chảy?',            'game', 'public', true, false),
  ('g_lb',    22, null, 'Time study & line balancing', 'Bấm giờ & Cân bằng chuyền',    'game', 'public', true, false),
  ('g_sm',    23, null, 'Cut the changeover',          'Cắt giảm thời gian đổi mẫu',   'game', 'member', true, false),
  ('g_blast', 24, null, 'Blast',                       'Bắn thiên thạch',              'game', 'public', true, false),
  ('g_match', 25, null, 'Match',                       'Ghép thẻ',                     'game', 'public', true, false),
  ('g_cards', 26, null, 'Flashcards',                  'Thẻ ghi nhớ',                  'game', 'public', true, false)
on conflict (id) do nothing;
grant select on public.modules to anon;
drop policy if exists modules_select_anon on public.modules;
create policy modules_select_anon on public.modules for select to anon using (true);
update public.settings set approval_mode = 'auto', updated_at = now() where id = 1;

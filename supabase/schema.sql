-- 이력서 사이트 (myresume) · Supabase 스키마
-- Supabase 대시보드 > SQL Editor 에 통째로 붙여 넣고 Run 하세요. 여러 번 실행해도 됩니다.
-- 로그인 방식: 아이디 + 비밀번호. 아이디는 내부적으로 "<아이디>@<EMAIL_DOMAIN>" 이메일로 저장됩니다 (메일은 보내지 않음).
-- 관리자: 아이디 dnjdrud 로 가입한 계정 하나만 자동으로 관리자 + 승인 상태가 됩니다.
-- 주소: 가입한 아이디가 페이지 주소가 됩니다. 예) myresume.vercel.app/dnjdrud

-- 1. 회원 (가입하면 자동 생성, 기본은 승인 대기)
create table if not exists public.profiles (
  id          uuid primary key references auth.users on delete cascade,
  username    text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  display_name text,
  status      text not null default 'pending' check (status in ('pending','approved','rejected')),
  is_admin    boolean not null default false,
  created_at  timestamptz not null default now(),
  decided_at  timestamptz
);

-- 2. 이력서 (한 사람당 하나, 한국어/영어 내용이 doc 안에 {ko:{...}, en:{...}} 로 들어감)
create table if not exists public.resumes (
  user_id    uuid primary key references public.profiles(id) on delete cascade,
  username   text not null unique,
  doc        jsonb not null default '{}'::jsonb,
  published  boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.resumes  enable row level security;

-- 3. 도우미 함수
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
$$;

create or replace function public.is_approved(uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select status = 'approved' from public.profiles where id = uid), false)
$$;

-- 아이디로 쓸 수 없는 이름 (사이트 페이지 주소와 겹침)
create or replace function public.reserved_name(s text) returns boolean
language sql immutable as $$
  select lower(s) = any (array['admin','api','app','assets','demo','edit','login','logout','manage','signup','supabase',
    'index','about','help','settings','account','static','www','root','null','undefined'])
$$;

-- 가입 전에 아이디가 비었는지 확인 (누구나 호출 가능, 있음/없음만 알려 줌)
create or replace function public.username_available(u text) returns boolean
language sql stable security definer set search_path = public as $$
  select not public.reserved_name(u) and not exists (select 1 from public.profiles where username = lower(u))
$$;

-- 가입하면 회원 행 자동 생성. dnjdrud 만 관리자 + 승인.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  u text := lower(coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)));
begin
  if public.reserved_name(u) then raise exception 'reserved username'; end if;
  insert into public.profiles (id, username, display_name, status, is_admin, decided_at)
  values (new.id, u, nullif(new.raw_user_meta_data->>'display_name', ''),
          case when u = 'dnjdrud' then 'approved' else 'pending' end,
          u = 'dnjdrud',
          case when u = 'dnjdrud' then now() end);
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 관리자만: 승인 / 거절 / 대기로 되돌리기
create or replace function public.set_member_status(uid uuid, new_status text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'admin only'; end if;
  if new_status not in ('pending','approved','rejected') then raise exception 'bad status'; end if;
  if uid = auth.uid() then raise exception 'cannot change own status'; end if;
  update public.profiles set status = new_status, decided_at = now() where id = uid;
end $$;

-- 관리자만: 회원 목록 (아이디, 이름, 상태, 가입일, 이력서 저장 여부)
create or replace function public.list_members() returns table (
  id uuid, username text, display_name text, status text, is_admin boolean,
  created_at timestamptz, decided_at timestamptz, has_resume boolean, resume_updated timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'admin only'; end if;
  return query
    select p.id, p.username, p.display_name, p.status, p.is_admin, p.created_at, p.decided_at,
           r.user_id is not null, r.updated_at
    from public.profiles p left join public.resumes r on r.user_id = p.id
    order by (p.status = 'pending') desc, p.created_at desc;
end $$;

revoke all on function public.set_member_status(uuid, text) from public, anon;
revoke all on function public.list_members() from public, anon;
grant execute on function public.set_member_status(uuid, text) to authenticated;
grant execute on function public.list_members() to authenticated;
grant execute on function public.username_available(text) to anon, authenticated;

-- 4. 권한 규칙 (RLS)
drop policy if exists "profiles: self or admin read" on public.profiles;
create policy "profiles: self or admin read" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
-- 회원 행은 직접 수정 불가 (상태 변경은 set_member_status 로만)

drop policy if exists "resumes: public read approved" on public.resumes;
create policy "resumes: public read approved" on public.resumes
  for select using ((published and public.is_approved(user_id)) or user_id = auth.uid() or public.is_admin());

drop policy if exists "resumes: approved owner insert" on public.resumes;
create policy "resumes: approved owner insert" on public.resumes
  for insert with check (
    user_id = auth.uid() and public.is_approved(auth.uid())
    and username = (select username from public.profiles where id = auth.uid()));

drop policy if exists "resumes: approved owner update" on public.resumes;
create policy "resumes: approved owner update" on public.resumes
  for update using (user_id = auth.uid() and public.is_approved(auth.uid()))
  with check (user_id = auth.uid()
    and username = (select username from public.profiles where id = auth.uid()));

drop policy if exists "resumes: owner or admin delete" on public.resumes;
create policy "resumes: owner or admin delete" on public.resumes
  for delete using (user_id = auth.uid() or public.is_admin());

-- 5. 프로필 사진 저장소 (공개 읽기, 승인된 본인만 자기 폴더에 올리기)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 2097152,
  allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "photos: public read" on storage.objects;
create policy "photos: public read" on storage.objects
  for select using (bucket_id = 'photos');

drop policy if exists "photos: owner write" on storage.objects;
create policy "photos: owner write" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text
    and public.is_approved(auth.uid()));

drop policy if exists "photos: owner update" on storage.objects;
create policy "photos: owner update" on storage.objects
  for update to authenticated using (
    bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "photos: owner delete" on storage.objects;
create policy "photos: owner delete" on storage.objects
  for delete to authenticated using (
    bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);

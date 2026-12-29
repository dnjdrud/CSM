-- 이력서 사이트 · 추가 스키마 2 (기술 스택 사전, 데모 요청)
-- schema.sql 을 실행한 뒤 이 파일을 SQL Editor 에 통째로 붙여 넣고 Run 하세요. 여러 번 실행해도 됩니다.

-- 1. 기술 스택 사전: 모든 사람이 입력한 단어를 모아 자동완성에 씀
create table if not exists public.tech_terms (
  key        text primary key,            -- 소문자 (react, react 는 같은 단어)
  label      text not null,               -- 처음 입력된 모양 그대로 (React)
  uses       integer not null default 1,
  created_at timestamptz not null default now()
);
alter table public.tech_terms enable row level security;
drop policy if exists "tech_terms: public read" on public.tech_terms;
create policy "tech_terms: public read" on public.tech_terms for select using (true);

-- 승인된 회원이 저장할 때 단어를 추가 (직접 쓰기는 막고 이 함수로만)
create or replace function public.add_terms(terms text[]) returns void
language plpgsql security definer set search_path = public as $$
declare t text;
begin
  if not public.is_approved(auth.uid()) then return; end if;
  foreach t in array coalesce(terms, '{}') loop
    t := regexp_replace(btrim(t), '\s+', ' ', 'g');
    if length(t) between 1 and 40 then
      insert into public.tech_terms (key, label) values (lower(t), t)
      on conflict (key) do update set uses = public.tech_terms.uses + 1;
    end if;
  end loop;
end $$;
revoke all on function public.add_terms(text[]) from public, anon;
grant execute on function public.add_terms(text[]) to authenticated;

-- 처음 쓸 단어 몇 개 (이미 있으면 그대로)
insert into public.tech_terms (key, label, uses)
select lower(x), x, 0 from unnest(array[
  'Python','Java','JavaScript','TypeScript','Kotlin','Swift','Go','C','C++','C#','Rust','PHP','Ruby','Dart','SQL',
  'React','Next.js','Vue.js','Nuxt','Angular','Svelte','React Native','Flutter','HTML','CSS','Tailwind CSS','Redux','Zustand','Vite','Webpack',
  'Node.js','Express','NestJS','Spring','Spring Boot','JPA','MyBatis','Django','Flask','FastAPI','Celery','GraphQL','REST API','WebSocket','gRPC',
  'PostgreSQL','MySQL','MariaDB','Oracle','MSSQL','MongoDB','Redis','Elasticsearch','Kafka','RabbitMQ','SQLAlchemy','Prisma','Alembic',
  'Docker','Kubernetes','AWS','GCP','Azure','Nginx','Linux','Git','GitHub','GitHub Actions','Jenkins','Terraform','Vercel','Supabase','Firebase',
  'Prometheus','Grafana','Sentry','Datadog',
  'OpenAI API','LangChain','LangGraph','LlamaIndex','RAG','Milvus','Pinecone','Chroma','Hugging Face','PyTorch','TensorFlow','scikit-learn','Pandas','NumPy','Langfuse','faster-whisper',
  'pytest','JUnit','Jest','Playwright','Cypress','Figma','Jira','Notion','Slack','Postman','Swagger'
]) as x
on conflict (key) do nothing;

-- 2. 데모 요청: 회원이 데모 파일을 올리면 관리자가 확인해 사이트에 올리고 주소를 등록
create table if not exists public.demo_requests (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  username   text not null,
  file_path  text,
  file_name  text,
  file_size  bigint,
  note       text,
  status     text not null default 'pending' check (status in ('pending','live','rejected','replaced')),
  demo_url   text,
  demo_title text,
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
alter table public.demo_requests enable row level security;

drop policy if exists "demo_requests: own or admin read" on public.demo_requests;
create policy "demo_requests: own or admin read" on public.demo_requests
  for select using (user_id = auth.uid() or public.is_admin());

drop policy if exists "demo_requests: approved owner insert" on public.demo_requests;
create policy "demo_requests: approved owner insert" on public.demo_requests
  for insert with check (
    user_id = auth.uid() and public.is_approved(auth.uid()) and status = 'pending' and demo_url is null
    and username = (select username from public.profiles where id = auth.uid()));

-- 누구나: 그 사람의 공개된 데모 주소 (승인된 회원, 상태 live 인 가장 최근 것)
create or replace function public.public_demo(u text) returns table (url text, title text)
language sql stable security definer set search_path = public as $$
  select d.demo_url, d.demo_title from public.demo_requests d join public.profiles p on p.id = d.user_id
  where p.username = lower(u) and p.status = 'approved' and d.status = 'live' and d.demo_url is not null
  order by d.decided_at desc nulls last limit 1
$$;
grant execute on function public.public_demo(text) to anon, authenticated;

-- 관리자만: 요청 처리 (live 로 올리면 그 사람의 예전 live 는 replaced)
create or replace function public.admin_set_demo(req uuid, new_status text, url text, title text) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  if not public.is_admin() then raise exception 'admin only'; end if;
  if new_status not in ('pending','live','rejected') then raise exception 'bad status'; end if;
  select user_id into uid from public.demo_requests where id = req;
  if uid is null then raise exception 'not found'; end if;
  if new_status = 'live' then
    if coalesce(btrim(url), '') = '' then raise exception 'url required'; end if;
    update public.demo_requests set status = 'replaced' where user_id = uid and status = 'live' and id <> req;
  end if;
  update public.demo_requests set status = new_status, decided_at = now(),
    demo_url = case when new_status = 'live' then btrim(url) else demo_url end,
    demo_title = case when new_status = 'live' then nullif(btrim(title), '') else demo_title end
  where id = req;
end $$;

-- 관리자만: 파일 없이 주소를 바로 등록 (관리자 본인 데모 등)
create or replace function public.admin_add_demo(u text, url text, title text) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  if not public.is_admin() then raise exception 'admin only'; end if;
  select id into uid from public.profiles where username = lower(u);
  if uid is null then raise exception 'no such user'; end if;
  update public.demo_requests set status = 'replaced' where user_id = uid and status = 'live';
  insert into public.demo_requests (user_id, username, status, demo_url, demo_title, decided_at)
  values (uid, lower(u), 'live', btrim(url), nullif(btrim(title), ''), now());
end $$;

revoke all on function public.admin_set_demo(uuid, text, text, text) from public, anon;
revoke all on function public.admin_add_demo(text, text, text) from public, anon;
grant execute on function public.admin_set_demo(uuid, text, text, text) to authenticated;
grant execute on function public.admin_add_demo(text, text, text) to authenticated;

-- 관리자(dnjdrud) 데모 주소 등록 (이미 있으면 건너뜀)
insert into public.demo_requests (user_id, username, status, demo_url, demo_title, decided_at)
select p.id, p.username, 'live', '/demo.html', 'AI Officer 데모', now()
from public.profiles p
where p.username = 'dnjdrud'
  and not exists (select 1 from public.demo_requests d where d.user_id = p.id and d.status = 'live');

-- 3. 데모 파일 저장소 (비공개: 올린 본인과 관리자만 받기)
insert into storage.buckets (id, name, public, file_size_limit)
values ('demos', 'demos', false, 52428800)
on conflict (id) do update set public = false, file_size_limit = 52428800;

drop policy if exists "demos: owner upload" on storage.objects;
create policy "demos: owner upload" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'demos' and (storage.foldername(name))[1] = auth.uid()::text and public.is_approved(auth.uid()));

drop policy if exists "demos: owner or admin read" on storage.objects;
create policy "demos: owner or admin read" on storage.objects
  for select to authenticated using (
    bucket_id = 'demos' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- nonamed · 4단계: 운영자·감사 기록·업종 템플릿·개인 설정 (schema.sql, step3.sql 다음에 실행)
-- 여러 번 실행해도 안전합니다.

-- ── 운영자 (고객 계정과 분리) ─────────────────────────────
create table if not exists public.nm_staff (
  user_id uuid primary key references auth.users on delete cascade,
  email text not null,
  role text not null check (role in ('owner','ops','support','sales')),
  active boolean not null default true,
  created_at timestamptz default now()
);
alter table public.nm_staff enable row level security;

-- 운영자 역할: 등록돼 있고, 활성이고, 2단계 인증(aal2)을 마친 로그인일 때만 돌려줌
create or replace function public.nm_staff_role() returns text
language sql stable security definer set search_path = public as $$
  select s.role from nm_staff s
  where s.user_id = auth.uid() and s.active
    and coalesce(auth.jwt()->>'aal', 'aal1') = 'aal2';
$$;

-- 운영자 계정인지 (2단계 인증과 상관없이) — 고객 회사 가입을 막을 때 씀
create or replace function public.nm_is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from nm_staff where user_id = auth.uid());
$$;

drop policy if exists "nm staff read" on public.nm_staff;
create policy "nm staff read" on public.nm_staff for select using (nm_staff_role() is not null);
drop policy if exists "nm staff owner write" on public.nm_staff;
create policy "nm staff owner write" on public.nm_staff for all
  using (nm_staff_role() = 'owner') with check (nm_staff_role() = 'owner');

-- ── 감사 기록 (추가만, 수정·삭제 불가) ─────────────────────
create table if not exists public.nm_audit_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor uuid,
  actor_email text,
  action text not null,
  company_id uuid,
  detail jsonb
);
alter table public.nm_audit_log enable row level security;
drop policy if exists "nm audit read" on public.nm_audit_log;
create policy "nm audit read" on public.nm_audit_log for select using (nm_staff_role() = 'owner');
-- 추가·수정·삭제 정책 없음 = 화면에서는 못 씀. 아래 함수(서버 안)만 기록함

create or replace function public.nm_audit(p_action text, p_company uuid, p_detail jsonb default null) returns void
language sql security definer set search_path = public as $$
  insert into nm_audit_log (actor, actor_email, action, company_id, detail)
  values (auth.uid(), auth.jwt()->>'email', p_action, p_company, p_detail);
$$;
revoke execute on function public.nm_audit(text, uuid, jsonb) from public, anon, authenticated;

-- ── 업종 템플릿 (화면 설정만, 버전 관리) ───────────────────
-- key: mfg 제조 · mold 부품·금형 · food 식품 · dist 유통 · svc 서비스 · food2 외식 · build 건설 · default 기본(직접 입력)
create table if not exists public.nm_templates (
  key text not null,
  version int not null,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  config jsonb not null default '{}'::jsonb,  -- nm_settings 와 같은 모양 { "nav": …, "cols.sales": …, "dash": … }
  note text,
  created_by uuid default auth.uid(),
  created_at timestamptz default now(),
  published_by uuid,
  published_at timestamptz,
  primary key (key, version)
);
alter table public.nm_templates enable row level security;
drop policy if exists "nm templates read" on public.nm_templates;
create policy "nm templates read" on public.nm_templates for select using (nm_staff_role() is not null);
drop policy if exists "nm templates draft insert" on public.nm_templates;
create policy "nm templates draft insert" on public.nm_templates for insert
  with check (nm_staff_role() in ('owner','ops') and status = 'draft');
drop policy if exists "nm templates draft update" on public.nm_templates;
create policy "nm templates draft update" on public.nm_templates for update
  using (nm_staff_role() in ('owner','ops') and status = 'draft')
  with check (nm_staff_role() in ('owner','ops') and status = 'draft');

-- 발행: 최고관리자만. 같은 업종의 이전 발행본은 보관으로
create or replace function public.nm_publish_template(p_key text, p_version int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if nm_staff_role() is distinct from 'owner' then raise exception '권한이 없습니다'; end if;
  if not exists (select 1 from nm_templates where key = p_key and version = p_version) then raise exception '템플릿이 없습니다'; end if;
  update nm_templates set status = 'archived' where key = p_key and status = 'published';
  update nm_templates set status = 'published', published_by = auth.uid(), published_at = now()
    where key = p_key and version = p_version;
  perform nm_audit('template.publish', null, jsonb_build_object('key', p_key, 'version', p_version));
end $$;

-- ── 회사에 어떤 템플릿을 받았는지 ──────────────────────────
alter table public.nm_companies add column if not exists template_key text;
alter table public.nm_companies add column if not exists template_version int;

-- ── 사람별 설정 (대시보드 배치 등) ─────────────────────────
create table if not exists public.nm_user_settings (
  user_id uuid not null references auth.users on delete cascade,
  company_id uuid not null references public.nm_companies on delete cascade,
  key text not null,
  value jsonb,
  updated_at timestamptz default now(),
  primary key (user_id, company_id, key)
);
alter table public.nm_user_settings enable row level security;
drop policy if exists "nm user settings self" on public.nm_user_settings;
create policy "nm user settings self" on public.nm_user_settings for all
  using (user_id = auth.uid() and nm_is_member(company_id))
  with check (user_id = auth.uid() and nm_is_member(company_id));

-- ── 회사 만들기: 운영자 계정 차단 + 업종 템플릿 복사 ─────────
drop function if exists public.nm_create_company(text, text, text, text);
create or replace function public.nm_create_company(p_name text, p_ceo text default null, p_biz text default null, p_phone text default null, p_kind text default null)
returns public.nm_companies language plpgsql security definer set search_path = public as $$
declare c nm_companies; t nm_templates;
begin
  if nm_is_staff() then raise exception '운영자 계정은 고객 회사를 만들 수 없습니다'; end if;
  select * into t from nm_templates where key = coalesce(nullif(p_kind, ''), 'default') and status = 'published' order by version desc limit 1;
  if t.key is null then
    select * into t from nm_templates where key = 'default' and status = 'published' order by version desc limit 1;
  end if;
  insert into nm_companies (name, ceo, biz, phone, owner, template_key, template_version)
    values (p_name, p_ceo, p_biz, p_phone, auth.uid(), t.key, t.version) returning * into c;
  insert into nm_members (company_id, user_id, name, email, role)
    values (c.id, auth.uid(), coalesce((select name from nm_profiles where id = auth.uid()), p_ceo), auth.jwt()->>'email', '관리자');
  if t.key is not null then
    insert into nm_settings (company_id, key, value)
      select c.id, e.key, e.value from jsonb_each(t.config) e
      on conflict (company_id, key) do update set value = excluded.value, updated_at = now();
  end if;
  perform nm_audit('company.create', c.id, jsonb_build_object('kind', p_kind, 'template', t.key, 'version', t.version));
  return c;
end $$;

-- ── 회사 코드 합류: 운영자 계정 차단 (나머지는 step3 와 같음) ──
create or replace function public.nm_join_company(p_code text)
returns public.nm_companies language plpgsql security definer set search_path = public as $$
declare c nm_companies;
begin
  if nm_is_staff() then raise exception '운영자 계정은 고객 회사에 들어갈 수 없습니다'; end if;
  if (select count(*) from nm_join_fails where user_id = auth.uid() and at > now() - interval '10 minutes') >= 5 then
    raise exception 'NM_JOIN_LOCKED';
  end if;
  select * into c from nm_companies where invite = regexp_replace(coalesce(p_code, ''), '[^0-9]', '', 'g');
  if c.id is null then
    insert into nm_join_fails (user_id) values (auth.uid());
    return null;
  end if;
  insert into nm_members (company_id, user_id, name, email, role)
    values (c.id, auth.uid(), (select name from nm_profiles where id = auth.uid()), auth.jwt()->>'email', '일반')
    on conflict do nothing;
  perform nm_audit('company.join', c.id, null);
  return c;
end $$;

-- ── 운영자 등록 ──────────────────────────────────────────
-- 먼저 Authentication › Users › Add user › Create new user 로 아래 이메일을 만든 뒤(Auto Confirm 체크) 실행.
-- 이 이메일로는 고객 앱에서 가입·회사 만들기·합류가 막힙니다.
insert into public.nm_staff (user_id, email, role)
select id, email, 'owner' from auth.users where lower(email) = 'dbsgksmf0806@gmail.com'
on conflict (user_id) do update set role = 'owner', active = true;

-- 확인: 운영자로 등록된 계정 (1줄 나와야 함)
select email, role, active from public.nm_staff;

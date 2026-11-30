-- nonamed · 서울 새 프로젝트 전체 설정 (schema → step3 → step4 순서로 합친 파일). SQL Editor 에 통째로 붙여넣고 Run.

-- nonamed · Supabase 스키마 (2단계) — 기존 trade-system 프로젝트에 함께 올리는 버전
-- 모든 표·함수·트리거 이름에 nm_ 접두어를 붙여 기존 표(profiles, companies 등)와 겹치지 않게 했습니다.
-- 기존 표·함수·트리거는 건드리지 않습니다. 여러 번 실행해도 안전합니다.
-- Supabase 대시보드 › SQL Editor › New query 에 전체 붙여넣고 Run.

-- ── 회사·구성원 ─────────────────────────────────────────
create table if not exists public.nm_profiles (
  id uuid primary key references auth.users on delete cascade,
  name text,
  phone text,
  created_at timestamptz default now()
);

create table if not exists public.nm_companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  ceo text, biz text, phone text,
  owner uuid not null references auth.users,
  invite text unique not null default upper(substr(md5(random()::text), 1, 4) || '-' || substr(md5(random()::text), 1, 4)),
  trial_end timestamptz not null default now() + interval '7 days',
  billing jsonb,                       -- { status, card:{brand,last4}, next_bill } — 5단계에서 서버만 기록
  created_at timestamptz default now()
);

create table if not exists public.nm_members (
  company_id uuid references public.nm_companies on delete cascade,
  user_id uuid references auth.users on delete cascade,
  name text,
  role text not null default '일반' check (role in ('관리자','일반','조회전용')),
  perms jsonb default '{}'::jsonb,     -- 메뉴별 { "purchase":"조회", "tax":"숨김", ... }
  joined_at timestamptz default now(),
  primary key (company_id, user_id)
);

-- ── 업무 데이터 (회사 단위) ───────────────────────────────
create table if not exists public.nm_records (
  id text not null,                    -- 화면에서 쓰는 코드 (P-001, I-0001, P-26-0142 …)
  company_id uuid not null references public.nm_companies on delete cascade,
  kind text not null check (kind in ('partner','item','purchase','sales','adjust','cash','tax','activity')),
  data jsonb not null,
  updated_by uuid references auth.users,
  updated_at timestamptz default now(),
  deleted boolean default false,
  primary key (company_id, kind, id)
);
create index if not exists nm_records_company_kind on public.nm_records (company_id, kind) where not deleted;

create table if not exists public.nm_settings (
  company_id uuid not null references public.nm_companies on delete cascade,
  key text not null,
  value jsonb,
  updated_at timestamptz default now(),
  primary key (company_id, key)
);

-- ── 헬퍼 함수 ──────────────────────────────────────────
create or replace function public.nm_is_member(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from nm_members where company_id = cid and user_id = auth.uid());
$$;

create or replace function public.nm_my_role(cid uuid) returns text
language sql stable security definer set search_path = public as $$
  select role from nm_members where company_id = cid and user_id = auth.uid();
$$;

-- 쓰기 가능 여부: 조회전용 아님 + 트라이얼 중이거나 결제 활성
create or replace function public.nm_can_write(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from nm_members m join nm_companies c on c.id = m.company_id
    where m.company_id = cid and m.user_id = auth.uid()
      and m.role <> '조회전용'
      and (c.trial_end > now() or (c.billing->>'status') = 'active')
  );
$$;

-- 회사 만들기 (만든 사람 = 관리자)
create or replace function public.nm_create_company(p_name text, p_ceo text default null, p_biz text default null, p_phone text default null)
returns public.nm_companies language plpgsql security definer set search_path = public as $$
declare c nm_companies;
begin
  insert into nm_companies (name, ceo, biz, phone, owner) values (p_name, p_ceo, p_biz, p_phone, auth.uid()) returning * into c;
  insert into nm_members (company_id, user_id, name, role)
    values (c.id, auth.uid(), coalesce((select name from nm_profiles where id = auth.uid()), p_ceo), '관리자');
  return c;
end $$;

-- 초대코드로 합류 (일반 권한)
create or replace function public.nm_join_company(p_code text)
returns public.nm_companies language plpgsql security definer set search_path = public as $$
declare c nm_companies;
begin
  select * into c from nm_companies where replace(invite, '-', '') = upper(regexp_replace(p_code, '[^A-Za-z0-9]', '', 'g'));
  if c.id is null then raise exception '일치하는 회사가 없습니다'; end if;
  insert into nm_members (company_id, user_id, name, role)
    values (c.id, auth.uid(), (select name from nm_profiles where id = auth.uid()), '일반')
    on conflict do nothing;
  return c;
end $$;

-- 가입 시 nm_profiles 자동 생성 (기존 trade-system 트리거와 별개로 동작)
-- 오류가 나도 가입 자체는 막지 않도록 예외를 삼킵니다 (trade-system 가입에 영향 없게).
create or replace function public.nm_handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  begin
    insert into nm_profiles (id, name, phone) values (new.id, new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'phone')
    on conflict (id) do nothing;
  exception when others then null;
  end;
  return new;
end $$;
drop trigger if exists nm_on_auth_user_created on auth.users;
create trigger nm_on_auth_user_created after insert on auth.users for each row execute function public.nm_handle_new_user();

-- 이미 가입된 계정도 nm_profiles 채우기
insert into public.nm_profiles (id, name, phone)
select id, raw_user_meta_data->>'name', raw_user_meta_data->>'phone' from auth.users
on conflict (id) do nothing;

-- ── 보안 규칙 (RLS) — 회사끼리 데이터가 절대 섞이지 않게 ─────
alter table public.nm_profiles  enable row level security;
alter table public.nm_companies enable row level security;
alter table public.nm_members   enable row level security;
alter table public.nm_records   enable row level security;
alter table public.nm_settings  enable row level security;

drop policy if exists "nm profile self" on public.nm_profiles;
create policy "nm profile self" on public.nm_profiles for all using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "nm profile co-members read" on public.nm_profiles;
create policy "nm profile co-members read" on public.nm_profiles for select using (
  exists (select 1 from nm_members a join nm_members b on a.company_id = b.company_id where a.user_id = auth.uid() and b.user_id = nm_profiles.id));

drop policy if exists "nm company read" on public.nm_companies;
create policy "nm company read" on public.nm_companies for select using (nm_is_member(id));
drop policy if exists "nm company admin update" on public.nm_companies;
create policy "nm company admin update" on public.nm_companies for update using (nm_my_role(id) = '관리자') with check (nm_my_role(id) = '관리자');
-- billing·trial_end·owner 는 화면에서 못 바꾸게: 표 전체 수정권한을 빼고 허용할 열만 다시 줌
revoke update on public.nm_companies from authenticated, anon;
grant update (name, ceo, biz, phone, invite) on public.nm_companies to authenticated;

drop policy if exists "nm members read" on public.nm_members;
create policy "nm members read" on public.nm_members for select using (nm_is_member(company_id));
drop policy if exists "nm members admin write" on public.nm_members;
create policy "nm members admin write" on public.nm_members for update using (nm_my_role(company_id) = '관리자') with check (nm_my_role(company_id) = '관리자');
drop policy if exists "nm members admin delete" on public.nm_members;
create policy "nm members admin delete" on public.nm_members for delete using (
  nm_my_role(company_id) = '관리자'
  and user_id <> (select c.owner from public.nm_companies c where c.id = nm_members.company_id));

drop policy if exists "nm records read" on public.nm_records;
create policy "nm records read" on public.nm_records for select using (nm_is_member(company_id));
drop policy if exists "nm records write" on public.nm_records;
create policy "nm records write" on public.nm_records for insert with check (nm_can_write(company_id));
drop policy if exists "nm records update" on public.nm_records;
create policy "nm records update" on public.nm_records for update using (nm_can_write(company_id)) with check (nm_can_write(company_id));

drop policy if exists "nm settings read" on public.nm_settings;
create policy "nm settings read" on public.nm_settings for select using (nm_is_member(company_id));
drop policy if exists "nm settings write" on public.nm_settings;
create policy "nm settings write" on public.nm_settings for all using (nm_can_write(company_id)) with check (nm_can_write(company_id));

-- 실시간 반영 (다른 직원이 입력하면 바로 보이게)
do $$ begin
  begin alter publication supabase_realtime add table public.nm_records; exception when others then null; end;
  begin alter publication supabase_realtime add table public.nm_members; exception when others then null; end;
end $$;

-- nonamed · 3단계 추가 SQL (로그인 연동) — schema.sql 실행 후 한 번 실행. 여러 번 실행해도 안전합니다.

-- 회사별 메뉴 권한(일반/조회전용) 저장 칸
alter table public.nm_companies add column if not exists perms jsonb;
grant update (perms) on public.nm_companies to authenticated;

-- 회사 코드: 6자리 숫자 (겹치지 않게 새로 뽑음). 기존 회사 코드도 6자리 숫자로 바꿈
create or replace function public.nm_new_invite() returns text
language plpgsql volatile set search_path = public as $$
declare s text;
begin
  loop
    s := lpad((floor(random() * 1000000))::int::text, 6, '0');
    exit when not exists (select 1 from nm_companies where invite = s);
  end loop;
  return s;
end $$;
alter table public.nm_companies alter column invite set default public.nm_new_invite();
update public.nm_companies set invite = public.nm_new_invite() where invite !~ '^[0-9]{6}$';

-- 회사 정보 추가 칸 (신청자·업태/종목·설립일자·주소)
alter table public.nm_companies add column if not exists applicant text;
alter table public.nm_companies add column if not exists biz_type text;
alter table public.nm_companies add column if not exists biz_item text;
alter table public.nm_companies add column if not exists founded date;
alter table public.nm_companies add column if not exists addr text;
alter table public.nm_companies add column if not exists addr2 text;
grant update (applicant, biz_type, biz_item, founded, addr, addr2) on public.nm_companies to authenticated;

-- 구성원 목록에 이메일 표시
alter table public.nm_members add column if not exists email text;
update public.nm_members m set email = u.email from auth.users u where u.id = m.user_id and m.email is null;

create or replace function public.nm_create_company(p_name text, p_ceo text default null, p_biz text default null, p_phone text default null)
returns public.nm_companies language plpgsql security definer set search_path = public as $$
declare c nm_companies;
begin
  insert into nm_companies (name, ceo, biz, phone, owner) values (p_name, p_ceo, p_biz, p_phone, auth.uid()) returning * into c;
  insert into nm_members (company_id, user_id, name, email, role)
    values (c.id, auth.uid(), coalesce((select name from nm_profiles where id = auth.uid()), p_ceo), auth.jwt()->>'email', '관리자');
  return c;
end $$;

-- 회사 코드 합류: 10분 안에 5번 틀리면 10분 동안 막음 (6자리 숫자를 마구 넣어 보는 것 방지)
create table if not exists public.nm_join_fails (
  user_id uuid not null references auth.users on delete cascade,
  at timestamptz not null default now()
);
create index if not exists nm_join_fails_user_at on public.nm_join_fails (user_id, at);
alter table public.nm_join_fails enable row level security;  -- 정책 없음 = 화면에서 직접 못 봄 (함수만 기록)

create or replace function public.nm_join_company(p_code text)
returns public.nm_companies language plpgsql security definer set search_path = public as $$
declare c nm_companies;
begin
  if (select count(*) from nm_join_fails where user_id = auth.uid() and at > now() - interval '10 minutes') >= 5 then
    raise exception 'NM_JOIN_LOCKED';
  end if;
  select * into c from nm_companies where invite = regexp_replace(coalesce(p_code, ''), '[^0-9]', '', 'g');
  if c.id is null then
    insert into nm_join_fails (user_id) values (auth.uid());  -- 틀린 기록은 남기고 빈 값 반환 (화면에서 "일치하는 회사가 없습니다")
    return null;
  end if;
  insert into nm_members (company_id, user_id, name, email, role)
    values (c.id, auth.uid(), (select name from nm_profiles where id = auth.uid()), auth.jwt()->>'email', '일반')
    on conflict do nothing;
  return c;
end $$;

-- ── 아이디 로그인 (이메일 또는 아이디로 로그인) ─────────────────
alter table public.nm_profiles add column if not exists username text;
create unique index if not exists nm_profiles_username_key on public.nm_profiles (lower(username));

-- 가입 시 nm_profiles 에 아이디도 기록
create or replace function public.nm_handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  begin
    insert into nm_profiles (id, name, phone, username)
    values (new.id, new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'phone', nullif(lower(new.raw_user_meta_data->>'username'), ''))
    on conflict (id) do nothing;
  exception when others then null;
  end;
  return new;
end $$;

-- 가입 화면: 아이디 중복 확인
create or replace function public.nm_username_taken(p text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from nm_profiles where lower(username) = lower(trim(p)));
$$;

-- 로그인 화면: 아이디 → 가입 이메일
create or replace function public.nm_login_email(p text) returns text
language sql stable security definer set search_path = public, auth as $$
  select u.email from nm_profiles pr join auth.users u on u.id = pr.id where lower(pr.username) = lower(trim(p)) limit 1;
$$;

grant execute on function public.nm_username_taken(text) to anon, authenticated;
grant execute on function public.nm_login_email(text) to anon, authenticated;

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

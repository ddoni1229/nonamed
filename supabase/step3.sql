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

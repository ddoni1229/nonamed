-- nonamed · 13단계: AI 키 연결 (기본 → 회사 키 → 개인 키)
-- AI를 부를 때 쓰는 키: 내 키 > 회사 키 > nonamed 기본(하루 한도). 키는 Vault 에 암호화 보관, 화면에는 끝 4자리만.
create table if not exists public.nm_ai_keys (
  company_id uuid not null references public.nm_companies on delete cascade,
  user_id uuid,                                  -- null = 회사 키
  provider text not null default 'anthropic',
  secret_id uuid not null,                       -- vault.secrets.id
  hint text not null,
  set_by uuid,
  set_at timestamptz not null default now()
);
create unique index if not exists nm_ai_keys_one on public.nm_ai_keys (company_id, coalesce(user_id, '00000000-0000-0000-0000-000000000000'::uuid));
alter table public.nm_ai_keys enable row level security;   -- 정책 없음: 아래 함수로만

-- 키 넣기: p_scope 'company'(관리자만) | 'user'(본인)
create or replace function public.nm_ai_key_set(p_cid uuid, p_scope text, p_key text) returns text
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); target uuid; old uuid; sid uuid; k text := btrim(coalesce(p_key, ''));
begin
  if uid is null or not exists (select 1 from nm_members m where m.company_id = p_cid and m.user_id = uid) then raise exception 'NM_NOT_MEMBER'; end if;
  if p_scope = 'company' then
    if not exists (select 1 from nm_members m where m.company_id = p_cid and m.user_id = uid and m.role = '관리자') then raise exception 'NM_ADMIN_ONLY'; end if;
    target := null;
  elsif p_scope = 'user' then target := uid;
  else raise exception 'NM_BAD_SCOPE'; end if;
  if k !~ '^sk-ant-[A-Za-z0-9_-]{20,}$' or length(k) > 300 then raise exception 'NM_BAD_KEY'; end if;
  select secret_id into old from nm_ai_keys where company_id = p_cid and user_id is not distinct from target;
  if old is not null then
    delete from nm_ai_keys where company_id = p_cid and user_id is not distinct from target;
    delete from vault.secrets where id = old;
  end if;
  sid := vault.create_secret(k, 'nm_ai_' || p_cid::text || '_' || coalesce(target::text, 'co') || '_' || floor(extract(epoch from now()))::text, 'nonamed AI key');
  insert into nm_ai_keys (company_id, user_id, provider, secret_id, hint, set_by) values (p_cid, target, 'anthropic', sid, right(k, 4), uid);
  return right(k, 4);
end $$;

-- 키 빼기
create or replace function public.nm_ai_key_clear(p_cid uuid, p_scope text) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); target uuid; old uuid;
begin
  if uid is null or not exists (select 1 from nm_members m where m.company_id = p_cid and m.user_id = uid) then raise exception 'NM_NOT_MEMBER'; end if;
  if p_scope = 'company' then
    if not exists (select 1 from nm_members m where m.company_id = p_cid and m.user_id = uid and m.role = '관리자') then raise exception 'NM_ADMIN_ONLY'; end if;
    target := null;
  else target := uid; end if;
  select secret_id into old from nm_ai_keys where company_id = p_cid and user_id is not distinct from target;
  delete from nm_ai_keys where company_id = p_cid and user_id is not distinct from target;
  if old is not null then delete from vault.secrets where id = old; end if;
end $$;

-- 상태: 끝 4자리만 {company, mine, admin, left(오늘 기본 AI 남은 횟수: 위젯)}
create or replace function public.nm_ai_key_status(p_cid uuid) returns json
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null or not exists (select 1 from nm_members m where m.company_id = p_cid and m.user_id = uid) then raise exception 'NM_NOT_MEMBER'; end if;
  return json_build_object(
    'company', (select hint from nm_ai_keys where company_id = p_cid and user_id is null),
    'mine', (select hint from nm_ai_keys where company_id = p_cid and user_id = uid),
    'admin', exists (select 1 from nm_members m where m.company_id = p_cid and m.user_id = uid and m.role = '관리자'));
end $$;

-- AI 서버 함수만: 이 사람이 쓸 키 (내 키 > 회사 키). 없으면 빈 결과
create or replace function public.nm_ai_key_pick(p_cid uuid, p_uid uuid) returns table (key text, src text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not exists (select 1 from nm_members m where m.company_id = p_cid and m.user_id = p_uid) then return; end if;
  return query
    select d.decrypted_secret::text, case when k.user_id is null then 'company' else 'user' end
    from nm_ai_keys k join vault.decrypted_secrets d on d.id = k.secret_id
    where k.company_id = p_cid and (k.user_id = p_uid or k.user_id is null)
    order by (k.user_id is null) limit 1;
end $$;

-- 사용 횟수: p_own = 회사·개인 키로 부른 것(한도 없이 기록만)
create or replace function public.nm_ai_take(p_company uuid, p_kind text, p_own boolean) returns int
language plpgsql security definer set search_path = public as $$
declare lim int := 30; used int; d date := (now() at time zone 'Asia/Seoul')::date; kd text := coalesce(p_kind, 'widget') || case when p_own then ':own' else '' end;
begin
  if p_company is null or not nm_is_member(p_company) then raise exception 'NM_NOT_MEMBER'; end if;
  insert into nm_ai_usage (company_id, day, kind, n) values (p_company, d, kd, 1)
    on conflict (company_id, day, kind) do update set n = nm_ai_usage.n + 1
    returning n into used;
  if not p_own and used > lim then raise exception 'NM_AI_LIMIT'; end if;
  return case when p_own then -1 else lim - used end;
end $$;

revoke all on function public.nm_ai_key_set(uuid, text, text) from public, anon;
revoke all on function public.nm_ai_key_clear(uuid, text) from public, anon;
revoke all on function public.nm_ai_key_status(uuid) from public, anon;
revoke all on function public.nm_ai_key_pick(uuid, uuid) from public, anon, authenticated;
revoke all on function public.nm_ai_take(uuid, text, boolean) from public, anon;
grant execute on function public.nm_ai_key_set(uuid, text, text) to authenticated;
grant execute on function public.nm_ai_key_clear(uuid, text) to authenticated;
grant execute on function public.nm_ai_key_status(uuid) to authenticated;
grant execute on function public.nm_ai_key_pick(uuid, uuid) to service_role;
grant execute on function public.nm_ai_take(uuid, text, boolean) to authenticated;

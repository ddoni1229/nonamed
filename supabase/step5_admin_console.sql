-- nonamed · 5단계: 운영자 화면(admin.html)용 함수 (step4_admin.sql 다음에 실행)
-- 여러 번 실행해도 안전합니다.
-- 모든 함수는 "운영자 + 2단계 인증(aal2)" 로그인일 때만 동작합니다 (nm_staff_role()).

-- 운영자 화면 들어올 때: 역할 확인 + 접속 기록
create or replace function public.nm_admin_hello() returns text
language plpgsql security definer set search_path = public as $$
declare r text := nm_staff_role();
begin
  if r is null then raise exception 'NM_NOT_STAFF'; end if;
  perform nm_audit('staff.login', null, jsonb_build_object('role', r));
  return r;
end $$;

-- 회사 목록 (고객 거래 데이터는 보이지 않음 — 회사 기본 정보와 구성원 수만)
drop function if exists public.nm_admin_companies();
create or replace function public.nm_admin_companies()
returns table (id uuid, name text, ceo text, biz text, biz_type text, template_key text, template_version int,
               members int, created_at timestamptz, trial_end timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if nm_staff_role() is null then raise exception 'NM_NOT_STAFF'; end if;
  return query
    select c.id, c.name, c.ceo, c.biz, c.biz_type, c.template_key, c.template_version,
           (select count(*)::int from nm_members m where m.company_id = c.id), c.created_at, c.trial_end
    from nm_companies c order by c.created_at desc limit 1000;
end $$;

-- 새 버전(초안) 만들기: 같은 업종의 다음 번호로, 고른 버전 내용을 복사
create or replace function public.nm_admin_new_draft(p_key text, p_from int default null) returns int
language plpgsql security definer set search_path = public as $$
declare v int; cfg jsonb := '{}'::jsonb;
begin
  if coalesce(nm_staff_role(), '') not in ('owner','ops') then raise exception '권한이 없습니다'; end if;
  if coalesce(p_key, '') !~ '^[a-z0-9_]{1,20}$' then raise exception '업종 키가 올바르지 않습니다'; end if;
  if p_from is not null then
    select t.config into cfg from nm_templates t where t.key = p_key and t.version = p_from;
  end if;
  select coalesce(max(version), 0) + 1 into v from nm_templates where key = p_key;
  insert into nm_templates (key, version, status, config, note, created_by)
    values (p_key, v, 'draft', coalesce(cfg, '{}'::jsonb), null, auth.uid());
  perform nm_audit('template.draft', null, jsonb_build_object('key', p_key, 'version', v, 'from', p_from));
  return v;
end $$;

-- 초안 저장
create or replace function public.nm_admin_save_draft(p_key text, p_version int, p_config jsonb, p_note text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(nm_staff_role(), '') not in ('owner','ops') then raise exception '권한이 없습니다'; end if;
  if jsonb_typeof(p_config) is distinct from 'object' then raise exception '설정은 { } 모양이어야 합니다'; end if;
  update nm_templates set config = p_config, note = p_note
    where key = p_key and version = p_version and status = 'draft';
  if not found then raise exception '초안만 고칠 수 있습니다'; end if;
  perform nm_audit('template.save', null, jsonb_build_object('key', p_key, 'version', p_version));
end $$;

-- 초안 지우기
create or replace function public.nm_admin_delete_draft(p_key text, p_version int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(nm_staff_role(), '') not in ('owner','ops') then raise exception '권한이 없습니다'; end if;
  delete from nm_templates where key = p_key and version = p_version and status = 'draft';
  if not found then raise exception '초안만 지울 수 있습니다'; end if;
  perform nm_audit('template.delete', null, jsonb_build_object('key', p_key, 'version', p_version));
end $$;

revoke execute on function public.nm_admin_hello() from public, anon;
revoke execute on function public.nm_admin_companies() from public, anon;
revoke execute on function public.nm_admin_new_draft(text, int) from public, anon;
revoke execute on function public.nm_admin_save_draft(text, int, jsonb, text) from public, anon;
revoke execute on function public.nm_admin_delete_draft(text, int) from public, anon;
grant execute on function public.nm_admin_hello() to authenticated;
grant execute on function public.nm_admin_companies() to authenticated;
grant execute on function public.nm_admin_new_draft(text, int) to authenticated;
grant execute on function public.nm_admin_save_draft(text, int, jsonb, text) to authenticated;
grant execute on function public.nm_admin_delete_draft(text, int) to authenticated;

-- 회사의 화면 설정 읽기 (템플릿 만들 때 "이 회사 화면처럼"으로 가져오기) — 최고관리자·운영만, 기록 남김
-- 화면 설정(메뉴·열·입력칸)만 읽고, 거래 데이터(nm_records)는 읽지 않습니다.
create or replace function public.nm_admin_company_settings(p_company uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r jsonb;
begin
  if coalesce(nm_staff_role(), '') not in ('owner','ops') then raise exception '권한이 없습니다'; end if;
  -- 회사 설정 + 회사 만든 사람(견본 계정)의 개인 설정(메뉴 위치 등) → 새 회사의 기본값으로 쓰임
  select coalesce(jsonb_object_agg(k, v), '{}'::jsonb) into r from (
    select s.key as k, s.value as v from nm_settings s where s.company_id = p_company
    union all
    select u.key, u.value from nm_user_settings u join nm_companies c on c.id = u.company_id
     where u.company_id = p_company and u.user_id = c.owner
       and not exists (select 1 from nm_settings s2 where s2.company_id = p_company and s2.key = u.key)
  ) t;
  perform nm_audit('company.settings.read', p_company, null);
  return r;
end $$;
revoke execute on function public.nm_admin_company_settings(uuid) from public, anon;
grant execute on function public.nm_admin_company_settings(uuid) to authenticated;

-- ══════════════════════════════════════════════════════════════
-- step10: 기기 출입증 (nm_devices) — nonamed 앱이 로그인 토큰 없이 받은 주문함에 넣기
--   앱 안에서 로그인하면 웹이 nm_device_register() 로 그 폰 전용 출입증(비밀값)을 받아 앱에 넘김.
--   앱은 문자·카톡을 받으면 nm_inbox_push(비밀값, …) 로 바로 넣음 (공개키로 호출, 토큰 필요 없음).
--   서버에는 비밀값의 SHA-256 만 저장. 출입증으로 할 수 있는 일 = 받은 주문함에 넣기 하나.
--   로그아웃·회사 바꾸기 → nm_device_revoke(). 구성원에서 빠지거나 조회전용이면 넣기 거부.
-- ══════════════════════════════════════════════════════════════

create table if not exists public.nm_devices (
  id            uuid primary key default gen_random_uuid(),
  company_id    uuid not null references public.nm_companies on delete cascade,
  user_id       uuid not null references auth.users on delete cascade,
  secret_hash   text not null unique,
  label         text,
  created_at    timestamptz not null default now(),
  last_used_at  timestamptz,
  revoked_at    timestamptz
);
create index if not exists nm_devices_company on public.nm_devices (company_id) where revoked_at is null;

alter table public.nm_devices enable row level security;
drop policy if exists "nm devices read" on public.nm_devices;
create policy "nm devices read" on public.nm_devices for select using (nm_is_member(company_id));
-- 추가·수정은 아래 함수로만

-- 출입증 발급 (로그인한 사람, 그 회사에 쓸 수 있는 구성원만)
create or replace function public.nm_device_register(p_cid uuid, p_label text default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare s text;
begin
  if auth.uid() is null or not nm_can_write(p_cid) then raise exception 'not allowed'; end if;
  s := encode(gen_random_bytes(24), 'hex');
  insert into nm_devices (company_id, user_id, secret_hash, label)
  values (p_cid, auth.uid(), encode(digest(s, 'sha256'), 'hex'), left(coalesce(p_label, ''), 60));
  return s;
end $$;
revoke all on function public.nm_device_register(uuid, text) from public, anon;
grant execute on function public.nm_device_register(uuid, text) to authenticated;

-- 출입증 폐기 (비밀값을 가진 쪽이)
create or replace function public.nm_device_revoke(p_secret text)
returns void language sql security definer set search_path = public, extensions as $$
  update nm_devices set revoked_at = now()
   where secret_hash = encode(digest(coalesce(p_secret, ''), 'sha256'), 'hex') and revoked_at is null;
$$;
grant execute on function public.nm_device_revoke(text) to anon, authenticated;

-- 출입증으로 받은 주문함에 넣기
create or replace function public.nm_inbox_push(
  p_secret text, p_source text, p_sender text, p_sender_name text, p_body text,
  p_received_at timestamptz default now(), p_dedup text default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare d nm_devices;
begin
  select * into d from nm_devices
   where secret_hash = encode(digest(coalesce(p_secret, ''), 'sha256'), 'hex') and revoked_at is null;
  if d.id is null then return 'revoked'; end if;
  if not exists (select 1 from nm_members m where m.company_id = d.company_id and m.user_id = d.user_id and m.role <> '조회전용') then
    update nm_devices set revoked_at = now() where id = d.id;
    return 'revoked';
  end if;
  if coalesce(trim(p_body), '') = '' then return 'empty'; end if;
  insert into nm_inbox (company_id, kind, source, sender, sender_name, body, received_at, dedup_key, created_by)
  values (d.company_id, 'sales',
          case when p_source in ('sms', 'kakao', 'photo', 'other') then p_source else 'other' end,
          left(p_sender, 40), left(p_sender_name, 120), left(p_body, 4000),
          coalesce(p_received_at, now()), left(p_dedup, 200), d.user_id)
  on conflict (company_id, dedup_key) where dedup_key is not null do nothing;
  update nm_devices set last_used_at = now() where id = d.id;
  return 'ok';
end $$;
grant execute on function public.nm_inbox_push(text, text, text, text, text, timestamptz, text) to anon, authenticated;

-- step11: 구성원 관리 › 연결된 폰 [끊기] (본인 폰 또는 관리자)
create or replace function public.nm_device_revoke_id(p_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare d nm_devices;
begin
  select * into d from nm_devices where id = p_id;
  if d.id is null or auth.uid() is null then return false; end if;
  if d.user_id <> auth.uid() and not exists (select 1 from nm_members m where m.company_id = d.company_id and m.user_id = auth.uid() and m.role = '관리자') then
    raise exception 'not allowed';
  end if;
  update nm_devices set revoked_at = now() where id = p_id and revoked_at is null;
  return true;
end $$;
revoke all on function public.nm_device_revoke_id(uuid) from public, anon;
grant execute on function public.nm_device_revoke_id(uuid) to authenticated;

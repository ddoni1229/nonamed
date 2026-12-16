-- ══════════════════════════════════════════════════════════════
-- step7: 받은 주문함 (nm_inbox)
--   nonamed 안드로이드 앱이 문자·카톡 알림에서 주문으로 보이는 글을 원문 그대로 넣고,
--   웹 매출 화면이 열릴 때 nm_inbox_take() 로 가져가 '확인필요' 전표로 만든다.
--   (전표 자체는 아직 브라우저 저장 → 폰이 전표를 직접 만들지 않고 이 함을 거친다)
-- Supabase › SQL Editor 에서 한 번 실행
-- ══════════════════════════════════════════════════════════════

create table if not exists public.nm_inbox (
  id           uuid primary key default gen_random_uuid(),
  company_id   uuid not null references public.nm_companies on delete cascade,
  kind         text not null default 'sales' check (kind in ('sales', 'purchase')),
  source       text not null default 'sms'   check (source in ('sms', 'kakao', 'photo', 'other')),
  sender       text,                      -- 보낸 번호 (거래처 전화·휴대전화와 맞춰 거래처 코드를 찾음)
  sender_name  text,                      -- 폰 연락처 이름 / 카톡 대화방 이름
  body         text not null,             -- 원문
  received_at  timestamptz not null default now(),
  dedup_key    text,                      -- 같은 알림이 두 번 들어와도 한 번만 (앱이 만든 값)
  created_by   uuid references auth.users default auth.uid(),
  created_at   timestamptz not null default now(),
  taken_at     timestamptz,               -- 웹이 가져간 시각 (null = 아직 안 가져감)
  taken_by     uuid references auth.users
);
create index if not exists nm_inbox_open on public.nm_inbox (company_id, kind, received_at) where taken_at is null;
create unique index if not exists nm_inbox_dedup on public.nm_inbox (company_id, dedup_key) where dedup_key is not null;

alter table public.nm_inbox enable row level security;
drop policy if exists "nm inbox read" on public.nm_inbox;
drop policy if exists "nm inbox insert" on public.nm_inbox;
create policy "nm inbox read"   on public.nm_inbox for select using (nm_is_member(company_id));
create policy "nm inbox insert" on public.nm_inbox for insert with check (nm_can_write(company_id) and created_by = auth.uid());
-- 수정·삭제 정책 없음 → 가져가기는 아래 함수로만

-- 아직 안 가져간 주문을 가져가며 '가져감' 표시 (여러 사람이 동시에 열어도 한 번만)
create or replace function public.nm_inbox_take(p_cid uuid, p_kind text default 'sales')
returns setof public.nm_inbox
language plpgsql security definer set search_path = public as $$
begin
  if not nm_can_write(p_cid) then raise exception 'not allowed'; end if;
  return query
    update nm_inbox set taken_at = now(), taken_by = auth.uid()
     where id in (select id from nm_inbox
                   where company_id = p_cid and kind = p_kind and taken_at is null
                   order by received_at
                   limit 200
                   for update skip locked)
    returning *;
end $$;
grant execute on function public.nm_inbox_take(uuid, text) to authenticated;

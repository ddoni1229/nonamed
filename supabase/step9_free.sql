-- step9_free.sql — 정식 결제 연동 전까지 모든 회사 무료·제한 없음 (2026-12-22)
-- 서버 저장 권한에서 '무료 체험 기간 / 결제 상태' 조건을 뺌. 조회전용 역할만 막음.
-- 화면 쪽은 이미 서버 모드에서 체험 만료 잠금이 꺼져 있음(account.jsx acBilling → "beta").
-- ※ 실제 결제를 켤 때: 아래 주석의 trial/billing 조건을 되살리고, supabase-config.js 에 billing:true.
create or replace function public.nm_can_write(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from nm_members m
    where m.company_id = cid and m.user_id = auth.uid()
      and m.role <> '조회전용'
      -- 결제 켤 때 되살림: and exists (select 1 from nm_companies c where c.id = cid and (c.trial_end > now() or (c.billing->>'status') = 'active'))
  );
$$;

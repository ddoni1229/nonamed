-- step8_data.sql — 업무 자료(거래처·품목·계좌·사원·매출·매입·세금·재고조정·입출금·활동)를 서버에 저장
-- nm_records 는 서울 설정(nonamed_seoul_setup.sql)에서 이미 만들어져 있음 → 종류 추가 + 순서 칸 + 시각 자동 기록
-- Supabase › SQL Editor 에 붙여 넣고 Run. 여러 번 실행해도 됩니다.

-- 1) 자료 종류 제한 없앰 — 나중에 메뉴(자료 종류)가 늘어도 SQL 다시 안 돌려도 됨
alter table public.nm_records drop constraint if exists nm_records_kind_check;

-- 2) 목록 순서
alter table public.nm_records add column if not exists pos double precision;

-- 3) 저장할 때마다 서버 시각·저장한 사람 자동 기록 (기기 시계와 상관없이 '바뀐 것만 받아오기' 기준)
create or replace function public.nm_records_touch() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end $$;
drop trigger if exists nm_records_touch on public.nm_records;
create trigger nm_records_touch before insert or update on public.nm_records
  for each row execute function public.nm_records_touch();

-- 4) 바뀐 것만 받아오기용 색인
create index if not exists nm_records_company_updated on public.nm_records (company_id, updated_at);

-- 확인: 아래가 0 이상 숫자로 나오면 끝
select count(*) as nm_records_rows from public.nm_records;

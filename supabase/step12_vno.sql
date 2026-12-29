-- 전표 번호표: 회사·글자(메뉴)·날짜별 마지막 번호. 번호 = 글자-YYYYMMDD-순번 (예: a-20260101-1)
-- 화면은 nm_vno_take 로 번호를 받음 (여러 기기가 동시에 만들어도 겹치지 않음)
create table if not exists public.nm_vno (
  company_id uuid not null,
  prefix text not null,
  day text not null,
  last int not null default 0,
  primary key (company_id, prefix, day)
);
alter table public.nm_vno enable row level security;   -- 정책 없음: 아래 함수로만 씀

-- p_count 개를 한 번에 받음(엑셀 일괄 등록). p_min = 이 기기에 이미 있는 가장 큰 순번(서버보다 크면 거기서 이어감). 돌려주는 값 = 첫 순번
create or replace function public.nm_vno_take(p_cid uuid, p_prefix text, p_day text, p_count int default 1, p_min int default 0)
returns int language plpgsql security definer set search_path = public as $$
declare v int;
begin
  if not public.nm_can_write(p_cid) then raise exception 'no permission'; end if;
  if p_prefix !~ '^[a-z]$' or p_day !~ '^[0-9]{8}$' or p_count < 1 or p_count > 5000 then raise exception 'bad input'; end if;
  insert into public.nm_vno (company_id, prefix, day, last) values (p_cid, p_prefix, p_day, greatest(coalesce(p_min, 0), 0) + p_count)
  on conflict (company_id, prefix, day) do update set last = greatest(public.nm_vno.last, greatest(coalesce(p_min, 0), 0)) + p_count
  returning last into v;
  return v - p_count + 1;
end $$;
revoke all on function public.nm_vno_take(uuid, text, text, int, int) from public, anon;
grant execute on function public.nm_vno_take(uuid, text, text, int, int) to authenticated;

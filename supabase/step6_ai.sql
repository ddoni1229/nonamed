-- nonamed · 6단계: AI 사용 횟수 (회사별 하루 한도) — step5 다음에 실행. 여러 번 실행해도 안전.
create table if not exists public.nm_ai_usage (
  company_id uuid not null references public.nm_companies on delete cascade,
  day date not null,
  kind text not null,
  n int not null default 0,
  primary key (company_id, day, kind)
);
alter table public.nm_ai_usage enable row level security;
drop policy if exists "nm ai usage read" on public.nm_ai_usage;
create policy "nm ai usage read" on public.nm_ai_usage for select using (nm_is_member(company_id));
-- 쓰기는 아래 함수만

-- 한 번 쓸 때마다 1 차감. 한도를 넘으면 NM_AI_LIMIT (그 호출은 차감되지 않음). 남은 횟수를 돌려줌.
create or replace function public.nm_ai_take(p_company uuid, p_kind text default 'widget') returns int
language plpgsql security definer set search_path = public as $$
declare lim int := 30; used int; d date := (now() at time zone 'Asia/Seoul')::date;
begin
  if p_company is null or not nm_is_member(p_company) then raise exception 'NM_NOT_MEMBER'; end if;
  insert into nm_ai_usage (company_id, day, kind, n) values (p_company, d, coalesce(p_kind, 'widget'), 1)
    on conflict (company_id, day, kind) do update set n = nm_ai_usage.n + 1
    returning n into used;
  if used > lim then raise exception 'NM_AI_LIMIT'; end if;
  return lim - used;
end $$;
revoke execute on function public.nm_ai_take(uuid, text) from public, anon;
grant execute on function public.nm_ai_take(uuid, text) to authenticated;

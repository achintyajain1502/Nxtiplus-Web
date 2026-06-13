create table if not exists public.site_visitors (
  id text primary key,
  count bigint not null default 999,
  updated_at timestamptz not null default now()
);

insert into public.site_visitors (id, count)
values ('nxtiplus', 999)
on conflict (id) do nothing;

alter table public.site_visitors enable row level security;

create or replace function public.get_visitor_count()
returns bigint
language sql
security definer
set search_path = public
as $$
  select count
  from public.site_visitors
  where id = 'nxtiplus';
$$;

create or replace function public.increment_visitor_count()
returns bigint
language sql
security definer
set search_path = public
as $$
  update public.site_visitors
  set count = count + 1,
      updated_at = now()
  where id = 'nxtiplus'
  returning count;
$$;

grant execute on function public.get_visitor_count() to anon, authenticated;
grant execute on function public.increment_visitor_count() to anon, authenticated;

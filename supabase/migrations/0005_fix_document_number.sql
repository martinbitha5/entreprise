-- Correctif : le paramètre « kind » portait le même nom que la colonne de « counters ».
create or replace function public.next_document_number(kind text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  y integer := extract(year from current_date)::integer;
  v integer;
  prefix text := case $1 when 'quote' then 'DEV' when 'invoice' then 'FAC' else null end;
begin
  if prefix is null then raise exception 'unknown document kind %', $1; end if;
  if not public.has_role(array['admin', 'sales']) then raise exception 'not allowed'; end if;
  insert into public.counters as c (kind, year, value) values ($1, y, 1)
  on conflict on constraint counters_pkey do update set value = c.value + 1
  returning c.value into v;
  return prefix || '-' || y || '-' || lpad(v::text, 4, '0');
end;
$$;

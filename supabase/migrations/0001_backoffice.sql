-- Backoffice GOBLAIRE GROUP : équipe, messages, contenus du site, clients, devis et factures.
-- Toutes les tables ont la sécurité par ligne (RLS) : rien n'est lisible sans règle explicite.

-- ---------------------------------------------------------------------------
-- Équipe
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  role text not null default 'editor' check (role in ('admin', 'editor', 'sales')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

-- Rôle de la personne connectée (null si inconnue ou désactivée).
create or replace function public.current_app_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select p.role from public.profiles p where p.id = auth.uid() and p.active
$$;

create or replace function public.has_role(roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_app_role() = any (roles), false)
$$;

-- Chaque nouveau compte reçoit un profil. Le tout premier compte devient administrateur ;
-- les suivants prennent le rôle donné à l'invitation (éditeur par défaut).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  wanted text := coalesce(new.raw_user_meta_data ->> 'role', 'editor');
begin
  if not exists (select 1 from public.profiles where role = 'admin') then
    wanted := 'admin';
  elsif wanted not in ('admin', 'editor', 'sales') then
    wanted := 'editor';
  end if;
  insert into public.profiles (id, email, full_name, role)
  values (new.id, coalesce(new.email, ''), coalesce(new.raw_user_meta_data ->> 'full_name', ''), wanted);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create policy "profiles: chacun lit son profil, l'admin lit tout"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or public.has_role(array['admin']));
create policy "profiles: l'admin modifie"
  on public.profiles for update to authenticated
  using (public.has_role(array['admin']))
  with check (public.has_role(array['admin']));

-- Mise à jour automatique de updated_at
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Messages du formulaire de contact
-- ---------------------------------------------------------------------------
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  topic text not null,
  division text not null default '',
  product text not null default '',
  first_name text not null,
  last_name text not null,
  email text not null,
  company text not null default '',
  phone text not null default '',
  message text not null,
  locale text not null default 'fr',
  status text not null default 'new' check (status in ('new', 'in_progress', 'done', 'archived')),
  assigned_to uuid references public.profiles (id) on delete set null,
  notes text not null default ''
);
alter table public.messages enable row level security;
create index messages_status_idx on public.messages (status, created_at desc);
create trigger messages_touch before update on public.messages
  for each row execute function public.touch_updated_at();

-- Le site public peut déposer un message, sans pouvoir en lire aucun.
create policy "messages: dépôt depuis le site"
  on public.messages for insert to anon, authenticated
  with check (status = 'new' and assigned_to is null and notes = '');
create policy "messages: lecture équipe"
  on public.messages for select to authenticated
  using (public.has_role(array['admin', 'sales']));
create policy "messages: traitement équipe"
  on public.messages for update to authenticated
  using (public.has_role(array['admin', 'sales']))
  with check (public.has_role(array['admin', 'sales']));
create policy "messages: suppression admin"
  on public.messages for delete to authenticated
  using (public.has_role(array['admin']));

-- ---------------------------------------------------------------------------
-- Contenus du site
-- ---------------------------------------------------------------------------
create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  published_on date not null default current_date,
  category text not null default 'groupe' check (category in ('groupe', 'produits', 'perspectives')),
  title text not null,
  excerpt text not null default '',
  body text[] not null default '{}',
  image text not null default '/images/office-bright.jpg',
  image_alt text not null default '',
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  division text not null default 'group' check (division in ('group', 'tech', 'travel', 'trading')),
  team text not null default '',
  location text not null default '',
  contract text not null default '',
  summary text not null default '',
  description text[] not null default '{}',
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.leaders (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  role text not null,
  photo text not null default '',
  photo_alt text not null default '',
  bio text[] not null default '{}',
  social jsonb not null default '[]',
  position integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

do $$
declare t text;
begin
  foreach t in array array['articles', 'jobs', 'leaders'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create trigger %I before update on public.%I for each row execute function public.touch_updated_at()', t || '_touch', t);
    execute format('create policy %I on public.%I for select to anon, authenticated using (published)', t || ': lecture publique', t);
    execute format('create policy %I on public.%I for select to authenticated using (public.has_role(array[''admin'', ''editor'']))', t || ': lecture équipe', t);
    execute format('create policy %I on public.%I for insert to authenticated with check (public.has_role(array[''admin'', ''editor'']))', t || ': création', t);
    execute format('create policy %I on public.%I for update to authenticated using (public.has_role(array[''admin'', ''editor''])) with check (public.has_role(array[''admin'', ''editor'']))', t || ': modification', t);
    execute format('create policy %I on public.%I for delete to authenticated using (public.has_role(array[''admin'', ''editor'']))', t || ': suppression', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------------
-- Clients, devis et factures
-- ---------------------------------------------------------------------------
create table public.clients (
  id uuid primary key default gen_random_uuid(),
  division text not null check (division in ('tech', 'travel', 'trading')),
  name text not null,
  contact_name text not null default '',
  email text not null default '',
  phone text not null default '',
  address text not null default '',
  tax_id text not null default '',
  notes text not null default '',
  created_by uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Numérotation annuelle : DEV-2026-0001, FAC-2026-0001
create table public.counters (
  kind text not null,
  year integer not null,
  value integer not null default 0,
  primary key (kind, year)
);

create or replace function public.next_document_number(kind text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  y integer := extract(year from current_date)::integer;
  v integer;
  prefix text := case kind when 'quote' then 'DEV' when 'invoice' then 'FAC' else null end;
begin
  if prefix is null then raise exception 'unknown document kind %', kind; end if;
  if not public.has_role(array['admin', 'sales']) then raise exception 'not allowed'; end if;
  insert into public.counters (kind, year, value) values (kind, y, 1)
  on conflict (kind, year) do update set value = public.counters.value + 1
  returning value into v;
  return prefix || '-' || y || '-' || lpad(v::text, 4, '0');
end;
$$;

create table public.quotes (
  id uuid primary key default gen_random_uuid(),
  number text not null unique,
  client_id uuid not null references public.clients (id) on delete restrict,
  division text not null check (division in ('tech', 'travel', 'trading')),
  title text not null default '',
  status text not null default 'draft' check (status in ('draft', 'sent', 'accepted', 'refused')),
  currency text not null default 'USD' check (currency in ('USD', 'CDF', 'EUR')),
  issue_date date not null default current_date,
  valid_until date,
  tax_rate numeric(5, 2) not null default 16 check (tax_rate >= 0 and tax_rate <= 100),
  notes text not null default '',
  created_by uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  number text not null unique,
  client_id uuid not null references public.clients (id) on delete restrict,
  quote_id uuid references public.quotes (id) on delete set null,
  division text not null check (division in ('tech', 'travel', 'trading')),
  title text not null default '',
  status text not null default 'draft' check (status in ('draft', 'sent', 'paid', 'cancelled')),
  currency text not null default 'USD' check (currency in ('USD', 'CDF', 'EUR')),
  issue_date date not null default current_date,
  due_date date,
  paid_on date,
  tax_rate numeric(5, 2) not null default 16 check (tax_rate >= 0 and tax_rate <= 100),
  notes text not null default '',
  created_by uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.quote_lines (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.quotes (id) on delete cascade,
  position integer not null default 0,
  description text not null,
  quantity numeric(12, 2) not null default 1 check (quantity >= 0),
  unit_price numeric(14, 2) not null default 0 check (unit_price >= 0)
);

create table public.invoice_lines (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices (id) on delete cascade,
  position integer not null default 0,
  description text not null,
  quantity numeric(12, 2) not null default 1 check (quantity >= 0),
  unit_price numeric(14, 2) not null default 0 check (unit_price >= 0)
);

create index quotes_client_idx on public.quotes (client_id);
create index invoices_client_idx on public.invoices (client_id);
create index invoices_quote_idx on public.invoices (quote_id);
create index quote_lines_quote_idx on public.quote_lines (quote_id, position);
create index invoice_lines_invoice_idx on public.invoice_lines (invoice_id, position);
create index clients_created_by_idx on public.clients (created_by);
create index quotes_created_by_idx on public.quotes (created_by);
create index invoices_created_by_idx on public.invoices (created_by);
create index messages_assigned_idx on public.messages (assigned_to);

alter table public.counters enable row level security;

do $$
declare t text;
begin
  foreach t in array array['clients', 'quotes', 'invoices'] loop
    execute format('create trigger %I before update on public.%I for each row execute function public.touch_updated_at()', t || '_touch', t);
  end loop;
  foreach t in array array['clients', 'quotes', 'invoices', 'quote_lines', 'invoice_lines'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy %I on public.%I for all to authenticated using (public.has_role(array[''admin'', ''sales''])) with check (public.has_role(array[''admin'', ''sales'']))', t || ': équipe commerciale', t);
  end loop;
end $$;

-- Les fonctions internes ne sont pas appelables depuis l'API publique.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.next_document_number(text) from public, anon;
revoke execute on function public.current_app_role() from public, anon;
revoke execute on function public.has_role(text[]) from public, anon;
grant execute on function public.has_role(text[]), public.current_app_role(), public.next_document_number(text) to authenticated;

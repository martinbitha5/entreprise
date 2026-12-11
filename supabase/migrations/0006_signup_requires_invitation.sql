-- Sécurité : le rôle demandé dans les métadonnées n'est accepté que pour un compte invité
-- par un administrateur (invited_at renseigné). Une inscription directe par l'API publique
-- crée un profil désactivé, sans aucun accès.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  wanted text := coalesce(new.raw_user_meta_data ->> 'role', 'editor');
  is_active boolean := true;
begin
  if not exists (select 1 from public.profiles where role = 'admin' and active) then
    -- Tout premier compte : il devient administrateur.
    wanted := 'admin';
  elsif new.invited_at is null then
    wanted := 'editor';
    is_active := false;
  elsif wanted not in ('admin', 'editor', 'sales') then
    wanted := 'editor';
  end if;
  insert into public.profiles (id, email, full_name, role, active)
  values (new.id, coalesce(new.email, ''), coalesce(new.raw_user_meta_data ->> 'full_name', ''), wanted, is_active);
  return new;
end;
$$;

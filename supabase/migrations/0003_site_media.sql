-- Images envoyées depuis le backoffice (actualités, direction).
-- Lecture publique ; ajout, remplacement et suppression réservés aux éditeurs et administrateurs.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "site-media: ajout par l'équipe contenu"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'site-media' and public.has_role(array['admin', 'editor']));

create policy "site-media: modification par l'équipe contenu"
  on storage.objects for update to authenticated
  using (bucket_id = 'site-media' and public.has_role(array['admin', 'editor']));

create policy "site-media: suppression par l'équipe contenu"
  on storage.objects for delete to authenticated
  using (bucket_id = 'site-media' and public.has_role(array['admin', 'editor']));

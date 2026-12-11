-- Toute l'équipe peut voir la liste des collègues (pour attribuer un message ou un dossier).
create policy "profiles: l'équipe voit les collègues"
  on public.profiles for select to authenticated
  using (public.has_role(array['admin', 'editor', 'sales']));

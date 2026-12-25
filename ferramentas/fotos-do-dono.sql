-- O dono lê (e pede endereços assinados de) suas fotos. Rodar antes de publicar a v95: não fecha nada.
create policy "owner reads midia" on storage.objects for select to authenticated using (bucket_id = 'midia' and (select public.is_owner()));

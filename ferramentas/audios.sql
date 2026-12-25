-- Músicas do dono: arquivos privados, um por disco. O nome do arquivo é o id da publicação.
-- Bucket fechado: visitante não lê, não lista e não tem endereço público. Só o dono lê, guarda, troca e apaga.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('audios', 'audios', false, 31457280, array['audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/aac', 'audio/ogg']);
create policy "owner reads audios" on storage.objects for select to authenticated using (bucket_id = 'audios' and (select public.is_owner()));
create policy "owner uploads audios" on storage.objects for insert to authenticated with check (bucket_id = 'audios' and (select public.is_owner()));
create policy "owner updates audios" on storage.objects for update to authenticated using (bucket_id = 'audios' and (select public.is_owner())) with check (bucket_id = 'audios' and (select public.is_owner()));
create policy "owner deletes audios" on storage.objects for delete to authenticated using (bucket_id = 'audios' and (select public.is_owner()));

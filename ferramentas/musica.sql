-- Coleção Músicas: aceita o tipo "musica" nas publicações e na lista "Quero ouvir". Só amplia o que já é aceito.
-- Aplicado no Supabase em 24/12/2026 (migração "musica"), com a versão 77.
alter table public.posts drop constraint posts_kind_check, add constraint posts_kind_check check (kind in ('foto','livro','filme','musica','feito','ideia'));
alter table public.posts drop constraint posts_media_check, add constraint posts_media_check check (media in ('','filme','serie','novela','anime','documentario','minisserie','desenho','reality','outro','musica','album'));
alter table public.wishlist drop constraint wishlist_kind_check, add constraint wishlist_kind_check check (kind in ('livro','filme','musica'));
alter table public.wishlist drop constraint wishlist_media_check, add constraint wishlist_media_check check (media in ('','filme','serie','novela','anime','documentario','minisserie','desenho','reality','outro','musica','album'));

-- Acervo todo privado (v95): só a conta do dono lê publicações, álbuns, citações, listas, perfil e fotos.
-- Rodar depois de publicar a v95. A leitura das fotos pelo dono entra primeiro, em separado (fotos_do_dono).
drop policy if exists "posts readable" on public.posts;
create policy "owner reads posts" on public.posts for select to authenticated using ((select public.is_owner()));
drop policy if exists "albums readable" on public.albums;
create policy "owner reads albums" on public.albums for select to authenticated using ((select public.is_owner()));
drop policy if exists "quotes readable" on public.quotes;
create policy "owner reads quotes" on public.quotes for select to authenticated using ((select public.is_owner()));
drop policy if exists "wishlist readable" on public.wishlist;
create policy "owner reads wishlist" on public.wishlist for select to authenticated using ((select public.is_owner()));
drop policy if exists "profile readable" on public.profile;
create policy "owner reads profile" on public.profile for select to authenticated using ((select public.is_owner()));
drop policy if exists "owner readable" on public.owner;
create policy "owner reads itself" on public.owner for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.posts, public.albums, public.quotes, public.wishlist, public.profile, public.owner,
  public.creatures, public.daily_goals, public.events, public.finances, public.goal_checks, public.gym_exercises,
  public.gym_sessions, public.push_config, public.push_sent, public.push_subs, public.reading_log from anon;
update storage.buckets set public = false where id = 'midia';

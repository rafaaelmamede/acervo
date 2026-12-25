-- Citações dos livros (todos leem, só o dono escreve) e criaturas que nasceram dos ovos (só o dono).
create table public.quotes(
 id uuid primary key default gen_random_uuid(),
 body text not null check(char_length(body) between 1 and 600),
 book text not null check(char_length(book) between 1 and 140),
 author text not null default '' check(char_length(author)<=120),
 page integer check(page between 1 and 20000),
 created_at timestamptz not null default now());
alter table public.quotes enable row level security;
create policy "quotes readable" on public.quotes for select to anon,authenticated using(true);
create policy "owner inserts quotes" on public.quotes for insert to authenticated with check((select is_owner()));
create policy "owner updates quotes" on public.quotes for update to authenticated using((select is_owner())) with check((select is_owner()));
create policy "owner deletes quotes" on public.quotes for delete to authenticated using((select is_owner()));

create table public.creatures(
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 sp text not null check(sp in('folheta','livrusco','tinteu','tracola','pesado','rochedo','tourinho','faisca','cuca','lume','axol','micra')),
 rare boolean not null default false,
 name text not null default '' check(char_length(name)<=24),
 hatched_at timestamptz not null default now(),
 unique(user_id,sp,rare));
alter table public.creatures enable row level security;
create policy "own creatures read" on public.creatures for select to authenticated using(user_id=(select auth.uid()) and (select is_owner()));
create policy "own creatures insert" on public.creatures for insert to authenticated with check(user_id=(select auth.uid()) and (select is_owner()));
create policy "own creatures update" on public.creatures for update to authenticated using(user_id=(select auth.uid()) and (select is_owner())) with check(user_id=(select auth.uid()) and (select is_owner()));
grant select on public.quotes to anon,authenticated;
grant insert,update,delete on public.quotes to authenticated;
grant select,insert,update on public.creatures to authenticated;

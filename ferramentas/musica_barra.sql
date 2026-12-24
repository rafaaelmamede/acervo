-- Toca-discos da barra: porta que só acrescenta música ao Acervo, com chave própria. Não lê, não edita e não apaga nada.
-- Só o resumo (sha-256) da chave fica aqui; sem políticas de propósito: ninguém lê pela API.
create table public.player_key (id int primary key default 1 check (id = 1), hash text not null);
alter table public.player_key enable row level security;
revoke all on public.player_key from anon, authenticated;

create function public.musica_da_barra(p_chave text, p_titulo text, p_artista text, p_nota int, p_texto text, p_data date, p_capa text default '', p_itf text default '', p_ita text default '')
returns text language plpgsql security definer set search_path = '' as $$
declare t text := left(btrim(coalesce(p_titulo, '')), 140); a text := left(btrim(coalesce(p_artista, '')), 120); l jsonb := '{}'::jsonb;
begin
  if p_chave is null or not exists (select 1 from public.player_key k where k.hash = encode(sha256(convert_to(p_chave, 'UTF8')), 'hex')) then
    raise exception 'recusado' using errcode = '42501';
  end if;
  if t = '' then raise exception 'sem titulo' using errcode = '22023'; end if;
  if (select count(*) from public.posts where kind = 'musica' and created_at > now() - interval '1 day') >= 100 then
    raise exception 'muitas hoje' using errcode = '54000';
  end if;
  if exists (select 1 from public.posts where kind = 'musica' and lower(title) = lower(t) and lower(regexp_replace(meta, ', \d{4}$', '')) = lower(regexp_replace(a, ', \d{4}$', ''))) then return 'repetida'; end if;
  if p_itf ~ '^\d{1,12}$' then l := l || jsonb_build_object('itf', p_itf); end if;
  if p_ita ~ '^\d{1,12}$' then l := l || jsonb_build_object('ita', p_ita); end if;
  insert into public.posts (kind, title, meta, date, body, rating, img, media, links)
  values ('musica', t, a, case when p_data between current_date - 60 and current_date + 1 then p_data else current_date end, left(btrim(coalesce(p_texto, '')), 2000), greatest(0, least(5, coalesce(p_nota, 0))),
    case when p_capa ~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.jpg$' or length(p_capa) <= 400 and p_capa ~ '^https://is\d-ssl\.mzstatic\.com/[A-Za-z0-9_./%?=&:+,~()-]+$' then p_capa else '' end, 'musica', l);
  return 'foi';
end $$;
revoke all on function public.musica_da_barra(text, text, text, int, text, date, text, text, text) from public;
grant execute on function public.musica_da_barra(text, text, text, int, text, date, text, text, text) to anon, authenticated;

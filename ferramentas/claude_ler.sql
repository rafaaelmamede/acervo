-- Janelinha da Casa: lê a atividade sem login, com uma chave que só serve para isso (não grava nada).
alter table public.claude_key add column leitura text; -- resumo (sha-256) da chave de leitura
create function public.claude_ler(p_chave text) returns table (activity text, started_at timestamptz, updated_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select s.activity, s.started_at, s.updated_at from public.claude_status s
  where exists (select 1 from public.claude_key k where k.leitura = encode(sha256(convert_to(p_chave, 'UTF8')), 'hex'));
$$;
revoke all on function public.claude_ler(text) from public;
grant execute on function public.claude_ler(text) to anon, authenticated;

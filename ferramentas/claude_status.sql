-- Casa do Claude: atividade de agora (uma linha só). Só o dono lê; só quem tem a senha do aviso grava.
create table public.claude_status (
  id int primary key default 1 check (id = 1),
  activity text not null default 'descansando' check (activity in ('recebendo','pensando','lendo','pesquisando','escrevendo','executando','testando','esperando','pronto','descansando')),
  started_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.claude_status enable row level security;
create policy "dono le" on public.claude_status for select to authenticated using (public.is_owner());
revoke all on public.claude_status from anon, authenticated;
grant select on public.claude_status to authenticated;
insert into public.claude_status default values;

-- só o resumo (sha-256) da senha do aviso; sem políticas de propósito: ninguém lê pela API
create table public.claude_key (id int primary key default 1 check (id = 1), hash text not null);
alter table public.claude_key enable row level security;
revoke all on public.claude_key from anon, authenticated;

create function public.claude_ping(p_chave text, p_atividade text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_chave is null or not exists (select 1 from public.claude_key k where k.hash = encode(sha256(convert_to(p_chave, 'UTF8')), 'hex')) then
    raise exception 'recusado' using errcode = '42501';
  end if;
  update public.claude_status set activity = p_atividade, updated_at = now(),
    started_at = case when p_atividade = 'recebendo' then now() else started_at end where id = 1;
end $$;
revoke all on function public.claude_ping(text, text) from public;
grant execute on function public.claude_ping(text, text) to anon, authenticated;

-- Rotina: guarda a evolução já conquistada quando uma meta que contava como obrigação é apagada.
-- evo = {"d": último dia contado, "p": pontos, "m": maior pontuação, "s": sequência}. As regras de acesso continuam as mesmas.
alter table public.study_plan add column if not exists evo jsonb;

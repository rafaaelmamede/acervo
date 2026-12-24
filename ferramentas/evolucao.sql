-- Estudos: guarda a evolução dos cientistas quando os dias do plano mudam.
-- evo = {"d": último dia contado, "p": pontos, "m": maior pontuação}. As regras de acesso da tabela continuam as mesmas.
alter table public.study_plan add column if not exists evo jsonb;

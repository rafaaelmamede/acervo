/* Materiais de estudo para o ENARE (Nutrição). Só links e descrições curtas; nada é copiado.
 * Cada endereço foi aberto e conferido em 23/12/2026.
 * Cada material: [tipo, matérias, título, fonte e ano, endereço]. Matérias pelo número da ordem em LISTA (estudos.js), * = todas.
 */
export const TIPOS=[['prova','Provas'],['questao','Questões'],['guia','Guias e manuais'],['lei','Leis e normas'],['diretriz','Diretrizes'],['aula','Aulas e cursos'],['base','Bases de dados']];
const FGV='https://enare2026.conhecimento.fgv.br/',FGV24='https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/multiuni/';
const HU='https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare',BVS='https://bvsms.saude.gov.br/bvs/',PUB=BVS+'publicacoes/',LEG=BVS+'saudelegis/';
const PLAN='https://www.planalto.gov.br/ccivil_03/',PCDT='https://www.gov.br/saude/pt-br/assuntos/pcdt/',BJ='https://braspenjournal.org/article/',YT='https://www.youtube.com/watch?v=',CFN='https://sisnormas.cfn.org.br/viewPage.html?id=';
const SUS=0,COL=1,PUBL=2,AVA=3,BAS=4,CIC=5,CLI=6,TN=7,UAN=8,TEC=9;
export const MATERIAIS=[
 ['prova','*','ENARE 2026/2027: prova de Nutrição','FGV, 13/09/2026',FGV+'docs/32fa57ca8c688181b6f3f0055ba2b988.pdf?v=b9a5b590'],
 ['prova','*','ENARE 2026/2027: gabarito definitivo','FGV. Nutrição, tipo 1, na página 6',FGV+'docs/2362157cb66683f18d4a01d7cb30d878-definitivo.pdf?v=0fe19b86'],
 ['prova','*','ENARE 2025/2026: prova de Nutrição e gabarito','FGV, no PCI Concursos','https://www.pciconcursos.com.br/provas/download/residencia-multiprofissional-nutricao-enare-fgv-2025'],
 ['prova','*','ENARE 2024/2025: prova de Nutrição','FGV',FGV24+'Provas/NUTRICAO%20(NUTRICT01).pdf'],
 ['prova','*','ENARE 2024/2025: gabarito definitivo','FGV',FGV24+'ENARE2024%20Gabarito%20Definitivo%20-%20Multi_Uniprofissional.pdf'],
 ['prova','*','ENARE 2023/2024: prova de Nutrição','AOCP, 60 questões','https://arquivos.qconcursos.com/prova/arquivo_prova/146533/instituto-aocp-2023-ebserh-residencia-multiprofisisonal-e-em-area-profissional-da-saude-nutricao-prova.pdf'],
 ['prova','*','Programa oficial da prova (Anexo III)','Edital 04/2026. Nutrição é o item 11',FGV+'docs/36fa57ca8c6880cbb9cdca4ab9636daf.pdf?v=363f342b'],
 ['prova','*','Edital do ENARE 2026/2027','HU Brasil, 29/05/2026',FGV+'docs/36fa57ca8c68805fad82fce1d233592a.pdf?v=bf2fe672'],
 ['prova','*','Página oficial do ENARE','Onde sai o próximo edital',HU],
 ['prova','*','Edições anteriores do ENARE','HU Brasil, desde 2020',HU+'/edicoes-anteriores'],
 ['prova','*','USP 2025: prova de Nutrição','Fuvest','https://fuvest.br/wp-content/uploads/rp_2025_k.pdf'],
 ['prova','*','USP 2019: prova de Nutrição','Fuvest','https://www.fuvest.br/wp-content/uploads/residencia_2019_nutricao_fase_1.pdf'],
 ['prova','*','UFG 2024: prova de Nutrição','Instituto Verbena','https://sistemas.institutoverbena.ufg.br/2024/coremu/sistema/provas_gabaritos/provas/Caderno%20de%20Prova_Nutricao_COREMU.pdf'],
 ['prova','*','UFPA 2022: prova de Nutrição','CEPS','https://www.ceps.ufpa.br/images/conteudo/residencia/Multiprofissional%202022/provas%20gabaritos/PROVA%20NUTRICAO%20FINAL.pdf'],
 ['prova','*','HU-UFPI: prova de Nutrição','Residência do hospital em Teresina','https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-nordeste/hu-ufpi/ensino-e-pesquisa/residencias-multiprofissional-e-uniprofissional/19_nutricao.pdf'],

 ['questao','*','ENARE 2025: questões de Nutrição','Gran Questões. Pode pedir cadastro','https://questoes.grancursosonline.com.br/prova/enare-2025-fgv-residencia-em-nutricao'],
 ['questao','*','Provas de residência em Nutrição','Gran Questões. Pode pedir cadastro','https://questoes.grancursosonline.com.br/concursos/residencia-em-nutricao'],
 ['questao','*','Simulado ENARE Nutrição, outubro de 2025','Estratégia, em PDF','https://dhg1h5j42swfq.cloudfront.net/2025/10/10165834/sem_comentario_enare_nutricao_11-10.pdf'],
 ['questao','*','Simulado ENARE Nutrição, agosto de 2025','Estratégia, em PDF','https://dhg1h5j42swfq.cloudfront.net/2025/08/08162545/sem_comentario_enare_nutricao_09-08.pdf'],
 ['questao','*','Simulado de Nutrição do ENARE 2026','Gran Cursos','https://concursos.grancursosonline.com.br/residencia-enare-2026-1-simulado-nutricao-pos-edital/'],
 ['questao','*','Curso gratuito de questões da FGV','Gran Cursos, Nutrição','https://www.grancursosonline.com.br/cursos/por-concurso/curso-gratuito-de-resolucao-de-questoes-enare-fgv-nutricao-professoras-beatriz-abu-ali-e-lucas-guimaraes'],

 ['guia',[SUS],'HumanizaSUS: documento base','Ministério da Saúde, 2010',PUB+'humanizasus_documento_gestores_trabalhadores_sus.pdf'],
 ['guia',[SUS],'Política Nacional de Humanização','Ministério da Saúde, 2013. Folheto',PUB+'politica_nacional_humanizacao_pnh_folheto.pdf'],
 ['guia',[SUS],'Clínica ampliada e compartilhada','Ministério da Saúde, 2009',PUB+'clinica_ampliada_compartilhada.pdf'],
 ['guia',[SUS],'Programa Nacional de Segurança do Paciente','Ministério da Saúde. Documento de referência',PUB+'documento_referencia_programa_nacional_seguranca.pdf'],
 ['guia',[SUS],'Política Nacional de Educação Permanente','Ministério da Saúde',PUB+'politica_nacional_educacao_permanente_saude.pdf'],
 ['guia',[SUS],'Política Nacional de Promoção da Saúde','Ministério da Saúde',PUB+'politica_nacional_promocao_saude.pdf'],
 ['guia',[SUS],'Saúde integral da população negra','Ministério da Saúde, 2017',PUB+'politica_nacional_saude_populacao_negra_3d.pdf'],
 ['guia',[SUS],'Saúde integral LGBT','Ministério da Saúde, 2013',PUB+'politica_nacional_saude_lesbicas_gays.pdf'],
 ['guia',[SUS],'Saúde dos povos indígenas','Ministério da Saúde',PUB+'politica_saude_indigena.pdf'],
 ['guia',[SUS],'Cuidado à população em situação de rua','Ministério da Saúde, 2012',PUB+'manual_cuidado_populalcao_rua.pdf'],
 ['guia',[SUS,COL],'Biblioteca digital do Conass','Livros gratuitos sobre o SUS','https://www.conass.org.br/biblioteca/'],
 ['guia',[COL],'Guia de Vigilância em Saúde, volume 1','Ministério da Saúde, 2023',PUB+'guia_vigilancia_saude_6ed_v1.pdf'],
 ['guia',[COL],'Epidemiologia, serviços e tecnologias em saúde','Editora Fiocruz. Livro no SciELO','https://doi.org/10.7476/9788575412626'],
 ['guia',[PUBL],'Guia Alimentar para a População Brasileira','Ministério da Saúde, 2014',PUB+'guia_alimentar_populacao_brasileira_2ed.pdf'],
 ['guia',[PUBL,CIC],'Guia para crianças menores de 2 anos','Ministério da Saúde, 2019','https://portaldeboaspraticas.iff.fiocruz.br/wp-content/uploads/2019/11/guia_da_crianca_2019.pdf'],
 ['guia',[PUBL],'Política Nacional de Alimentação e Nutrição','Ministério da Saúde, 2013',PUB+'politica_nacional_alimentacao_nutricao.pdf'],
 ['guia',[PUBL],'Uso do Guia Alimentar: adultos','Ministério da Saúde e USP. Fascículo 1',PUB+'protocolos_guia_alimentar_fasciculo1.pdf'],
 ['guia',[PUBL,CIC],'Uso do Guia Alimentar: pessoa idosa','Ministério da Saúde e USP. Fascículo 2',PUB+'protocolos_guia_alimentar_fasciculo2.pdf'],
 ['guia',[PUBL,CIC],'Uso do Guia Alimentar: gestante','Ministério da Saúde e USP. Fascículo 3',PUB+'protocolos_guia_alimentar_fasciculo3.pdf'],
 ['guia',[PUBL],'Marco de Educação Alimentar e Nutricional','MDS, 2012','https://nutritotal.com.br/pro/wp-content/uploads/2012/12/281-marco_EAN_visualizacao.pdf'],
 ['guia',[PUBL],'Suplementação de micronutrientes','Ministério da Saúde, 2022','https://docs.bvsalud.org/biblioref/2022/05/1370222/caderno_suplementacao_micronutrientes_compressed.pdf'],
 ['guia',[PUBL],'Cartilha do nutricionista no PNAE','FNDE, 2022','https://www.gov.br/fnde/pt-br/acesso-a-informacao/acoes-e-programas/programas/pnae/manuais-e-cartilhas/Cartilha_Nutricionistas_PNAE_2022v1.21.pdf'],
 ['guia',[PUBL,AVA],'Vigilância alimentar e nutricional na atenção primária','Ministério da Saúde, 2022','https://docs.bvsalud.org/biblioref/2022/12/1401909/livro_saps_guia_organizacao_vigilancia_alimentar_nutricional_2022.pdf'],
 ['guia',[PUBL,AVA],'Marco da Vigilância Alimentar e Nutricional','Ministério da Saúde, 2015',PUB+'marco_referencia_vigilancia_alimentar.pdf'],
 ['guia',[AVA],'Coleta e análise de dados antropométricos','Ministério da Saúde. Norma do SISVAN',PUB+'orientacoes_coleta_analise_dados_antropometricos.pdf'],
 ['guia',[AVA],'Curvas de crescimento','OMS, em inglês','https://www.who.int/tools/child-growth-standards/standards'],
 ['guia',[AVA,CLI],'Sistematização do cuidado de nutrição','Asbran','https://www.asbran.org.br/storage/arquivos/PRONUTRI-SICNUT-VD.pdf'],
 ['guia',[CIC],'Aleitamento e alimentação complementar','Ministério da Saúde. Caderno 23',PUB+'saude_crianca_aleitamento_materno_cab23.pdf'],
 ['guia',[CIC],'Pré-natal de baixo risco','Ministério da Saúde, 2013. Caderno 32',PUB+'atencao_pre_natal_baixo_risco.pdf'],
 ['guia',[CIC],'Envelhecimento e saúde da pessoa idosa','Ministério da Saúde, 2007',PUB+'envelhecimento_saude_pessoa_idosa.pdf'],
 ['guia',[CIC],'Manual de alimentação da criança e do adolescente','SBP, 2024','https://www.sbp.com.br/fileadmin/user_upload/24607c-ManAlim-OrientAlim_Lactente_ao_adl_na_escola-gest.pdf'],
 ['guia',[CIC,CLI],'Nutrição pediátrica em situações especiais','SBP, 2024','https://www.sbp.com.br/fileadmin/user_upload/24504e-Man_AspecNutric_em_Sit_Especiais_Inf_e_adl.pdf'],
 ['guia',[CLI],'Cuidado da pessoa com obesidade','Ministério da Saúde, 2014. Caderno 38',PUB+'estrategias_cuidado_doenca_cronica_obesidade_cab38.pdf'],
 ['guia',[CLI],'Cuidado da pessoa com diabetes','Ministério da Saúde. Caderno 36',PUB+'estrategias_cuidado_pessoa_diabetes_mellitus_cab36.pdf'],
 ['guia',[TN],'Terapia nutricional na atenção especializada','Ministério da Saúde',PUB+'manual_terapia_nutricional_atencao_especializada.pdf'],
 ['guia',[UAN],'Boas práticas para serviços de alimentação','Anvisa. Cartilha','https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/alimentos/manuais-guias-e-orientacoes/cartilha-boas-praticas-para-servicos-de-alimentacao.pdf'],
 ['guia',[UAN],'Doenças transmitidas por alimentos','Ministério da Saúde, 2010',PUB+'manual_integrado_vigilancia_doencas_alimentos.pdf'],
 ['guia',[TEC],'Rotulagem nutricional: perguntas e respostas','Anvisa','https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/alimentos/perguntas-e-respostas-arquivos/rotulagem-nutricional_2a-edicao.pdf'],

 ['lei',[SUS],'Constituição, artigos 196 a 200','Saúde',PLAN+'constituicao/constituicao.htm'],
 ['lei',[SUS],'Lei 8.080/1990','Organização do SUS',PLAN+'leis/l8080.htm'],
 ['lei',[SUS],'Lei 8.142/1990','Controle social e repasses',PLAN+'leis/l8142.htm'],
 ['lei',[SUS],'Decreto 7.508/2011','Regiões de saúde',PLAN+'_ato2011-2014/2011/decreto/d7508.htm'],
 ['lei',[SUS],'Portaria 2.436/2017','Política Nacional de Atenção Básica',LEG+'gm/2017/prt2436_22_09_2017.html'],
 ['lei',[SUS],'Portaria 635/2023','Equipes eMulti',LEG+'gm/2023/prt0635_22_05_2023.html'],
 ['lei',[SUS],'Portaria de Consolidação 3/2017','Redes de Atenção à Saúde',LEG+'gm/2017/prc0003_03_10_2017.html'],
 ['lei',[SUS],'Portaria 529/2013','Programa Nacional de Segurança do Paciente',LEG+'gm/2013/prt0529_01_04_2013.html'],
 ['lei',[SUS],'RDC 36/2013','Segurança do paciente nos serviços',LEG+'anvisa/2013/rdc0036_25_07_2013.html'],
 ['lei',[SUS],'NR 32','Segurança no trabalho em saúde','https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-32-nr-32'],
 ['lei',[SUS],'Resolução CNS 466/2012','Bioética e pesquisa com pessoas',LEG+'cns/2013/res0466_12_12_2012.html'],
 ['lei',[COL,SUS],'Resolução CNS 588/2018','Política Nacional de Vigilância em Saúde',LEG+'cns/2018/res0588_13_08_2018.html'],
 ['lei',[PUBL],'Lei 11.346/2006','Segurança alimentar (LOSAN)',PLAN+'_ato2004-2006/2006/lei/l11346.htm'],
 ['lei',[PUBL],'Lei 11.947/2009','Alimentação escolar',PLAN+'_ato2007-2010/2009/lei/l11947.htm'],
 ['lei',[TN],'RDC 503/2021','Nutrição enteral','https://ses.sp.bvs.br/wp-content/uploads/2021/07/U_RS-MS-ANVISA-RDC-503-REP_270521.pdf'],
 ['lei',[TN],'Portaria 272/1998','Nutrição parenteral',LEG+'svs1/1998/prt0272_08_04_1998.html'],
 ['lei',[UAN],'RDC 216/2004','Boas práticas em serviços de alimentação',LEG+'anvisa/2004/res0216_15_09_2004.html'],
 ['lei',[UAN],'RDC 275/2002','Procedimentos e lista de verificação',LEG+'anvisa/2002/rdc0275_21_10_2002.html'],
 ['lei',[TEC],'RDC 429/2020','Rotulagem nutricional',LEG+'anvisa/2020/RDC_429_2020_.pdf'],
 ['lei',[TEC],'Novo Código de Ética: Resolução CFN 856/2026','Passa a valer em 23/01/2027',CFN+'856'],
 ['lei',[TEC],'Código de Ética anterior: Resolução CFN 599/2018','Vale até 22/01/2027',CFN+'599'],
 ['lei',[TEC],'Resolução CFN 600/2018','Áreas de atuação e atribuições',CFN+'600'],
 ['lei',[TEC],'Resolução CFN 656/2020','Prescrição de suplementos','https://cfn.org.br/wp-content/uploads/resolucoes/Res_656_2020.html'],
 ['lei',[TEC],'Lei 8.234/1991','Profissão de nutricionista',PLAN+'leis/1989_1994/l8234.htm'],
 ['lei',[TEC],'Diretrizes curriculares de Nutrição','Resolução CNE/CES 2/2025','https://www.gov.br/mec/pt-br/cne/pdf/normas-classificadas-por-assunto/diretrizes-curriculares-cursos-de-graduacao/rces002_25.pdf'],

 ['diretriz',[TN],'Paciente grave','BRASPEN, 2023',BJ+'10.37111/braspenj.diretrizDOENTEGRAVE/pdf/braspen-38-2,+Supl+2-6537d6b0a953950ad57860b3.pdf'],
 ['diretriz',[TN,CLI],'Doença renal','BRASPEN, 2021',BJ+'10.37111/braspenj.diretrizRENAL/pdf/braspen-36-2,+Supl+2-6537d3eba9539508c618e9b2.pdf'],
 ['diretriz',[TN,CLI],'Doenças neurodegenerativas','BRASPEN, 2022',BJ+'10.37111/braspenj.diretrizNEURO2022/pdf/braspen-37-2,+Supl+2-2.pdf'],
 ['diretriz',[TN,CLI],'Diabetes na terapia nutricional','BRASPEN, 2020',BJ+'doi/10.37111/braspenj.diretrizDM2020'],
 ['diretriz',[TN,CLI],'Câncer','BRASPEN, 2019','https://www.braspenjournal.org/ed/6537cf86a95395074446fd74'],
 ['diretriz',[TN,CIC],'Envelhecimento','BRASPEN, 2019',BJ+'6537a02ca953957386453947'],
 ['diretriz',[CLI],'Consenso de Nutrição Oncológica','INCA, 2015 e 2016','https://ninho.inca.gov.br/jspui/handle/123456789/14553'],
 ['diretriz',[CLI],'Diabetes','Sociedade Brasileira de Diabetes, 2026','https://diretriz.diabetes.org.br/'],
 ['diretriz',[CLI],'Hipertensão arterial','SBC, 2025','https://journals.cardiol.br/article/diretriz-brasileira-de-hipertensao-arterial-2025/'],
 ['diretriz',[CLI],'Dislipidemias e aterosclerose','SBC, 2025','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12674852/'],
 ['diretriz',[CLI],'Obesidade','Abeso','https://abeso.org.br/diretrizes/'],
 ['diretriz',[CLI],'Sobrepeso e obesidade em adultos','Protocolo do SUS, 2020',PCDT+'s/sobrepeso-e-obesidade-em-adultos'],
 ['diretriz',[CLI],'Doença renal crônica','Protocolo do SUS',PCDT+'e/estrategias-para-atenuar-a-progressao-da-doenca-renal-cronica'],
 ['diretriz',[CLI],'Doença celíaca','Protocolo do SUS, 2025',PCDT+'d/doenca-celiaca'],
 ['diretriz',[CLI],'Todos os protocolos do SUS','Ministério da Saúde','https://www.gov.br/saude/pt-br/assuntos/pcdt'],
 ['diretriz',[CLI],'Transtornos alimentares: tratamento nutricional','Artigo na SciELO','https://www.scielo.br/j/rpc/a/d43SGw4CMDcSzvG7sJGWPZm/?format=html&lang=pt'],
 ['diretriz',[CLI],'Saúde mental e transtornos alimentares','Revista de Nutrição, 2025','https://www.scielo.br/j/rn/a/ZymhxPp8npBDZxnXJYchCFS/?format=html&lang=pt'],

 ['aula','*','Correção da prova do ENARE 2025/2026','Gran Cursos, 1h07',YT+'rtPaDDSPShE'],
 ['aula','*','Revisão de véspera do ENARE','Gran Cursos, 2h39',YT+'INW9xS03AtM'],
 ['aula',[AVA],'Avaliação nutricional para o ENARE','Gran Cursos, 59 min',YT+'gg4U7iPBmGc'],
 ['aula',[TN],'Resumão de nutrição enteral','Gran Cursos, 52 min',YT+'19mX6lq_xNU'],
 ['aula',[TN],'Nutrição enteral e parenteral em provas','ISAX, 1h22',YT+'W4a-LjCphZM'],
 ['aula',[CLI],'Nutrição clínica para concurso','Curso MS, 51 min',YT+'ti5SOTygXzY'],
 ['aula','*','Canal Nutricionista Concurseira','YouTube','https://www.youtube.com/channel/UChw6y2hCZbmVqmJHwKG97bQ'],
 ['aula',[CLI,PUBL],'Sobrepeso e obesidade na atenção primária','UNA-SUS e UFSC, 30h','https://www.unasus.gov.br/cursos/curso/45782'],
 ['aula',[CIC,CLI],'Desnutrição em crianças e gestantes no SUS','UNA-SUS e UFSC, 45h','https://www.unasus.gov.br/cursos/curso/47100'],
 ['aula',[CIC],'Síndromes geriátricas e cuidados paliativos','UNA-SUS e Fiocruz, 12h','https://www.unasus.gov.br/cursos/curso/46624'],
 ['aula','*','Cursos abertos da UNA-SUS','Gratuitos, com certificado','https://www.unasus.gov.br/cursos/busca?busca=nutri%C3%A7%C3%A3o'],
 ['aula','*','Cursos do AVASUS','UFRN, gratuitos','https://avasus.ufrn.br/'],
 ['aula','*','Campus Virtual Fiocruz','Cursos gratuitos','https://campusvirtual.fiocruz.br/portal/'],

 ['base','*','BVS','Saúde na América Latina, com a LILACS','https://bvsalud.org/'],
 ['base','*','BVS do Ministério da Saúde','Manuais e legislação','https://bvsms.saude.gov.br/'],
 ['base','*','SciELO','Artigos abertos','https://www.scielo.br/'],
 ['base','*','PubMed','Artigos, em inglês','https://pubmed.ncbi.nlm.nih.gov/'],
 ['base','*','Periódicos CAPES','Entre com o acesso da UFPI','https://www.periodicos.capes.gov.br/'],
 ['base','*','Arca','Repositório da Fiocruz','https://www.arca.fiocruz.br/'],
 ['base',[TN,CLI],'BRASPEN Journal','Terapia nutricional','https://braspenjournal.org/'],
 ['base','*','Revista de Nutrição','SciELO','https://www.scielo.br/j/rn/'],
 ['base',[SUS,COL],'SciELO Livros','Muitos títulos gratuitos','https://books.scielo.org/'],
 ['base',[CIC],'Portal de Boas Práticas','Fiocruz. Mulher, criança e adolescente','https://portaldeboaspraticas.iff.fiocruz.br/'],
 ['base',[SUS],'Proqualis','Fiocruz. Segurança do paciente','https://proqualis.fiocruz.br/'],
 ['base',[AVA,BAS,TEC],'TBCA','Composição de alimentos, USP','https://www.tbca.net.br/'],
 ['base',[PUBL,AVA],'Vigilância Alimentar e Nutricional','Ministério da Saúde. Página do SISVAN','https://www.gov.br/saude/pt-br/composicao/saps/vigilancia-alimentar-e-nutricional'],
 ['base',[COL],'TabNet','Dados do DATASUS','https://datasus.saude.gov.br/informacoes-de-saude-tabnet/'],
 ['base',[COL],'Vigitel','Fatores de risco nas capitais','https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/vigitel']
];
/* Contagem própria, aproximada, das questões de Nutrição (21 a 100) nas provas da FGV de 2024 e 2026 */
export const CAIU=[['Digestório, fígado e microbiota',21],['Diabetes e obesidade',18],['Rim e coração',16],['Terapia nutricional e UTI',15],['Câncer',14],['Ciclos da vida',13],['Transtornos alimentares',7],['Nutrição esportiva',7],['Ética e atribuições',6],['Alimentação coletiva',0]];

/* O que ler em cada assunto da lista geral, pelo título do material. Quem não está aqui não tem material próprio. */
export const LER={
 'SUS na Constituição (arts. 196 a 200)':['Constituição, artigos 196 a 200'],
 'Lei 8.080/1990':['Lei 8.080/1990'],
 'Lei 8.142/1990 e controle social':['Lei 8.142/1990'],
 'Decreto 7.508/2011 e regiões de saúde':['Decreto 7.508/2011'],
 'Política Nacional de Atenção Básica':['Portaria 2.436/2017'],
 'Estratégia Saúde da Família e eMulti':['Portaria 635/2023','Portaria 2.436/2017'],
 'Redes de Atenção à Saúde':['Portaria de Consolidação 3/2017'],
 'Humanização e clínica ampliada':['Política Nacional de Humanização','Clínica ampliada e compartilhada','HumanizaSUS: documento base'],
 'Promoção da saúde e educação popular':['Política Nacional de Promoção da Saúde'],
 'Segurança do paciente':['Programa Nacional de Segurança do Paciente','Portaria 529/2013','RDC 36/2013'],
 'Equidade e populações vulnerabilizadas':['Saúde integral da população negra','Saúde dos povos indígenas','Cuidado à população em situação de rua'],
 'Educação permanente em saúde':['Política Nacional de Educação Permanente'],
 'Bioética':['Resolução CNS 466/2012'],
 'NR 32 e biossegurança':['NR 32'],
 'Trabalho em equipe multiprofissional':['Clínica ampliada e compartilhada'],
 'Tipos de estudo epidemiológico':['Epidemiologia, serviços e tecnologias em saúde'],
 'Vigilância em saúde e notificação':['Guia de Vigilância em Saúde, volume 1','Resolução CNS 588/2018'],
 'Política Nacional de Alimentação e Nutrição':['Política Nacional de Alimentação e Nutrição'],
 'Segurança alimentar e nutricional (LOSAN e SISAN)':['Lei 11.346/2006'],
 'Guia Alimentar para a População Brasileira':['Guia Alimentar para a População Brasileira','Uso do Guia Alimentar: adultos'],
 'Guia para crianças menores de 2 anos':['Guia para crianças menores de 2 anos'],
 'Vigilância alimentar e nutricional (SISVAN)':['Vigilância alimentar e nutricional na atenção primária','Marco da Vigilância Alimentar e Nutricional'],
 'Programas de suplementação e carências nutricionais':['Suplementação de micronutrientes'],
 'Alimentação escolar (PNAE)':['Lei 11.947/2009','Cartilha do nutricionista no PNAE'],
 'Educação alimentar e nutricional':['Marco de Educação Alimentar e Nutricional'],
 'Antropometria do adulto e do idoso':['Coleta e análise de dados antropométricos'],
 'Curvas de crescimento de crianças e adolescentes':['Curvas de crescimento'],
 'Avaliação da gestante':['Vigilância alimentar e nutricional na atenção primária'],
 'Triagem e avaliação subjetiva (NRS 2002, ASG, MAN, GLIM)':['Avaliação nutricional para o ENARE'],
 'Gestação e lactação':['Pré-natal de baixo risco','Uso do Guia Alimentar: gestante'],
 'Aleitamento materno e introdução alimentar':['Aleitamento e alimentação complementar','Guia para crianças menores de 2 anos'],
 'Criança e adolescente':['Manual de alimentação da criança e do adolescente'],
 'Idoso':['Envelhecimento e saúde da pessoa idosa','Uso do Guia Alimentar: pessoa idosa','Envelhecimento'],
 'Diabetes':['Diabetes','Cuidado da pessoa com diabetes','Diabetes na terapia nutricional'],
 'Obesidade e cirurgia bariátrica':['Obesidade','Cuidado da pessoa com obesidade','Sobrepeso e obesidade em adultos'],
 'Hipertensão, dislipidemia e insuficiência cardíaca':['Hipertensão arterial','Dislipidemias e aterosclerose'],
 'Doença renal aguda e crônica':['Doença renal','Doença renal crônica'],
 'Câncer':['Consenso de Nutrição Oncológica','Câncer'],
 'HIV e tuberculose':['Todos os protocolos do SUS'],
 'Desnutrição e síndrome de realimentação':['Desnutrição em crianças e gestantes no SUS'],
 'Alergias, intolerâncias e doença celíaca':['Doença celíaca'],
 'Doenças neurológicas e disfagia':['Doenças neurodegenerativas'],
 'Transtornos alimentares':['Transtornos alimentares: tratamento nutricional','Saúde mental e transtornos alimentares'],
 'Remédios para obesidade e diabetes':['Obesidade','Diabetes'],
 'Doenças da criança':['Nutrição pediátrica em situações especiais'],
 'Doenças autoimunes':['Todos os protocolos do SUS'],
 'Nutrição enteral: indicação, vias e fórmulas':['Resumão de nutrição enteral','Terapia nutricional na atenção especializada'],
 'Nutrição parenteral':['Portaria 272/1998','Nutrição enteral e parenteral em provas'],
 'Paciente crítico, sepse e trauma':['Paciente grave'],
 'Normas da terapia nutricional e equipe multiprofissional':['RDC 503/2021','Portaria 272/1998'],
 'Boas práticas (RDC 216/2004 e RDC 275/2002)':['RDC 216/2004','RDC 275/2002','Boas práticas para serviços de alimentação'],
 'Doenças transmitidas por alimentos':['Doenças transmitidas por alimentos'],
 'Rotulagem nutricional':['RDC 429/2020','Rotulagem nutricional: perguntas e respostas'],
 'Código de ética do nutricionista':['Novo Código de Ética: Resolução CFN 856/2026'],
 'Lei 8.234/1991 e atribuições profissionais':['Lei 8.234/1991','Resolução CFN 600/2018']
};
export const indicados=nome=>(LER[nome]||[]).map(t=>MATERIAIS.find(x=>x[2]===t)).filter(Boolean);
export const temMaterial=i=>i>=0&&MATERIAIS.some(x=>x[1]!=='*'&&x[1].includes(i));

const PASSO=8;
export function criaMateriais({esc,render,materias}){
 const M={tipo:'prova',mat:'',todos:false};
 const da=(x,i)=>i<0||x[1]==='*'||x[1].includes(i);
 M.view=()=>{
  const i=M.mat?materias.indexOf(M.mat):-1;
  const l=MATERIAIS.filter(x=>(!M.tipo||x[0]===M.tipo)&&(i<0||(M.tipo?da(x,i):x[1]!=='*'&&x[1].includes(i))));
  const ver=M.todos?l:l.slice(0,PASSO),max=Math.max(...CAIU.map(c=>c[1]));
  return`<div class="fx-row" id="estMateriais">
   <section class="fx-card fx-wide"><header><h3>Materiais</h3></header>
    <div class="mat-filtro"><div class="mat-tipos" role="group" aria-label="Tipo de material">${[['','Todos'],...TIPOS].map(([k,n])=>`<button type="button" data-mattipo="${k}" aria-pressed="${M.tipo===k}">${n}</button>`).join('')}</div>
     <select data-matmat aria-label="Matéria"><option value="">Todas as matérias</option>${materias.map(m=>`<option${m===M.mat?' selected':''}>${esc(m)}</option>`).join('')}</select></div>
    ${l.length?`<ul class="mat-lista">${ver.map(x=>`<li><a href="${esc(x[4])}" target="_blank" rel="noopener noreferrer"><b>${esc(x[2])}</b><span>${esc(x[3])}</span></a></li>`).join('')}</ul>`:'<p class="note">Nada deste tipo para esta matéria.</p>'}
    ${l.length>ver.length?`<button type="button" class="btn mat-mais" data-matmais>Ver mais ${l.length-ver.length}</button>`:''}
   </section>
   <section class="fx-card"><header><h3>O que mais caiu</h3></header>
    <p class="mat-nota">Questões de Nutrição no ENARE de 2024 e de 2026. Contagem aproximada.</p>
    <ul class="mat-caiu">${CAIU.map(([n,v])=>`<li><span>${n}</span><em>${v}</em><i class="fx-track"><b style="width:${v/max*100}%;background:#6B4C8A"></b></i></li>`).join('')}</ul>
   </section></div>`;
 };
 M.click=b=>{
  if(b.dataset.mattipo!==undefined){M.tipo=b.dataset.mattipo;M.todos=false;render();return true}
  if(b.dataset.matmais!==undefined){M.todos=true;render();return true}
  if(b.dataset.matver){M.mat=b.dataset.matver;M.tipo='';M.todos=false;render();document.getElementById('estMateriais')?.scrollIntoView({block:'start'});return true}
  return false;
 };
 M.abre=t=>{M.tipo=t;M.mat='';M.todos=false};
 M.change=s=>{if(s.dataset.matmat===undefined)return false;M.mat=s.value;M.todos=false;render();return true};
 return M;
}

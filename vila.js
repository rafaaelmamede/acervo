/* Os moradores da vila: quem são, o que dizem e o que trocam. O desenho deles fica no vila3d.js e as regras, no missoes.js.
 *
 * Conversa: lista de falas. '>' = o mago fala. A última pode ser uma escolha: [['o que o mago diz', 'resposta', ...], [...]].
 * Troca: [o que você dá, o que recebe], no formato { item: quantidade }.
 * dom: a troca especial de cada um, uma vez só, liberada com 3 corações.
 */
export const ITENS_VILA = { // nome, lugar, ponto na vila, desenho, cores
  lenha: ['Lenha', 'vila', [-3, 34, 304], 'tora', '#a8703f', '#e0b478'], minerio: ['Minério azul', 'vila', [-62, 32, 250], 'gema', '#5f8fd8', '#bcd8ff'], trigo: ['Trigo', 'vila', [124, 30, 326], 'palha', '#f4d069', '#c99a3f'],
  amora: ['Amoras', 'vila', [128, 28, 290], 'fruta', '#7a2a6a', '#4f8a3f'], mel: ['Mel', 'vila', [58, 38, 342], 'frasco', '#f0a92f', '#fff2b0'], pescado: ['Peixe fresco', 'pesca', [1, 26, 120], 'peixe', '#9fc4d8', '#5f86a0'],
  ferramenta: ['Ferramenta', 'troca', [0, 0, 0], 'martelo', '#9aa4b6', '#a3683a'], tabua: ['Tábua', 'troca', [0, 0, 0], 'tabua', '#c98a4f', '#8a5a34'], torta: ['Torta', 'troca', [0, 0, 0], 'torta', '#d99a4a', '#8f2f5a'],
  buque: ['Buquê', 'troca', [0, 0, 0], 'flor', '#e88fd0', '#4f9a3f'], tecido: ['Tecido', 'troca', [0, 0, 0], 'pano', '#7a4aa8', '#f6d35a'],
  moido: ['Farinha do moinho', 'vila', [286, 72, 146], 'saco', '#e9dcc0', '#b98a4a'], ovo: ['Ovos', 'vila', [355, 34, 306], 'ovo', '#fff3dc', '#d9b98a'], leite: ['Leite', 'vila', [278, 40, 304], 'frasco', '#fbf8f0', '#e9f0f8'], alga: ['Algas', 'vila', [-118, 26, 324], 'alga', '#3f8a5a', '#7ac08a'], nuvem: ['Flor-de-nuvem', 'vila', [-130, 60, 188], 'flor', '#f4ecfb', '#8fd8c0'],
  broa: ['Broa', 'troca', [0, 0, 0], 'pao', '#d99a4a', '#f4d8a0'], coalho: ['Queijo da serra', 'troca', [0, 0, 0], 'queijo', '#f4c84f', '#d99a2f'], quadro: ['Quadro', 'troca', [0, 0, 0], 'quadro', '#b5703f', '#7fc0e0']
};
export const COLHE = { lenha: ['bate', 'Rache a lenha'], minerio: ['bate', 'Quebre o minério'], trigo: ['puxa', 'Puxe o trigo'], amora: ['puxa', 'Puxe as amoras'], mel: ['segura', 'Segure: recolher o mel'], moido: ['segura', 'Segure: encher de farinha'], ovo: ['puxa', 'Puxe: pegar os ovos'], leite: ['segura', 'Segure: ordenhar a Mimosa'], alga: ['puxa', 'Puxe as algas'], nuvem: ['puxa', 'Puxe a flor-de-nuvem'] }, VOLTA = 5; // minutos até nascer de novo
export const DO_DIA = [[{ mel: 2 }, { orvalho: 1 }], [{ torta: 1 }, { sol: 1 }], [{ pescado: 2 }, { perola: 1 }], [{ lenha: 3 }, { trovao: 1 }], [{ minerio: 2 }, { raio: 1 }], [{ amora: 2 }, { chuva: 1 }], [{ tabua: 2 }, { dragao: 1 }]]; // oferta da Odete, uma por dia

export const MORADORES = {
  bigorna: {
    nome: 'Bigorna', quem: 'Ferreiro', cor: '#c4552a', pele: '#d99a72', ola: ['Entra! Só não encosta em nada vermelho.', 'Opa! Chegou na hora do martelo.', 'Oi. Quer dizer... OI! Desculpa, é o barulho.'],
    trocas: [[{ minerio: 2, lenha: 1 }, { ferramenta: 1 }], [{ torta: 1 }, { minerio: 3 }], [{ trovao: 1 }, { ferramenta: 3 }]],
    dom: ['anzol', 'Anzol de estrela', 'Os peixes mordem duas vezes mais rápido', { ferramenta: 2, pescado: 2 }],
    papos: [
      ['>Bigorna, por que cada martelo tem um nome?', 'Porque cada um tem um gênio. Aquele ali é o Trovoada. Só serve para coisa grande.', '>E esse pequeninho?', 'É a Dona Cotinha. Com ela eu fiz a dobradiça da sua porta.', '>A que range?', 'Ela não range. Ela canta. Desafina um pouco no inverno.',
        [['Posso usar o Trovoada?', 'Pode. Se conseguir levantar.', '>Hmpf... hmmmpf...', 'Quer que eu chame a Dona Cotinha?'], ['Que tal um martelo com o meu nome?', 'Já fiz. Ele some toda hora e aparece no lugar errado.', '>É igualzinho a mim.', 'Por isso o nome.']]],
      ['Sabe a espada mais difícil que eu já fiz?', '>A do rei?', 'A de um rato.', '>Um rato encomendou uma espada?', 'Do tamanho de um alfinete. Trabalhei três noites com uma lupa. Ele pagou com um botão.', '>E ficou boa?', 'O gato da taberna mudou de cidade.',
        [['E o que você fez com o botão?', 'Está na minha camisa. O do meio. É o único que nunca caiu.'], ['Por que não cobrou mais?', 'Quem tem coragem de enfrentar um gato com um alfinete já pagou.', '>Isso foi bonito.', 'Não conta para ninguém. Ferreiro tem fama a zelar.']]],
      ['>Você parece quieto hoje.', 'É que eu tenho medo de uma coisa, e hoje ela veio.', '>Dragão?', 'Borboleta.', '>Borboleta?', 'Você nunca sabe para onde ela vai! Dragão vem reto. Dragão é honesto.',
        [['Quer que eu fique até ela ir embora?', 'Quero. Fala baixo. Ela está no balde.', '>Está dormindo, coitada.', 'Dormindo? Então... deixa ela ficar. Só hoje.'], ['Ela também deve ter medo de você.', 'De mim? Eu sou um doce!', '>Com um martelo do tamanho de uma ovelha.', 'Vou esconder o Trovoada. Volta aqui, borboleta. Desculpa.']]]
    ]
  },
  jacira: {
    nome: 'Jacira', quem: 'Lenhadora', cor: '#c4402f', pele: '#a8683f', ola: ['Bom te ver! Cuidado com o pé do pinheiro.', 'Chegou visita. Os pinheiros já tinham me avisado.', 'Opa, mago! Veio pela lenha ou pela prosa?'],
    trocas: [[{ ferramenta: 1 }, { tabua: 2 }], [{ torta: 1 }, { lenha: 3 }], [{ mel: 1 }, { lenha: 2 }]],
    dom: ['botas', 'Botas de trilha', 'O mago anda bem mais rápido', { tabua: 2, buque: 1 }],
    papos: [
      ['Antes de cortar, eu sempre converso com a árvore.', '>E ela responde?', 'Umas respondem. Aquela torta ali só reclama do vento.', '>E se ela disser que não quer?', 'Aí eu almoço na sombra dela e procuro outra. Já almocei muito nesta vida.',
        [['E as que dizem sim?', 'Planto três no lugar. A primeira que eu cortei já tem dezoito netas.', '>Você sabe o nome de todas?', 'Só não confundo a Margarida com a Margarete.'], ['A torta falou de mim?', 'Falou. Disse que o seu chapéu faz sombra errada.', '>Que audácia!', 'Ela é velha. Fala o que pensa.']]],
      ['Ontem achei uma porta no meio do mato.', '>Uma porta sem casa?', 'Sem casa. Com capacho e tudo. Estava escrito "limpe os pés".', '>Você limpou?', 'Claro. Minha mãe me criou direito.', '>E o que tinha do outro lado?', 'O mesmo mato. Mas o meu pé ficou limpo.',
        [['Você entrou de novo?', 'Entrei de costas. Aí saí no meu quintal, na hora do café.', '>Isso economiza uma caminhada!', 'Economiza. Só que toda vez some uma colher minha.'], ['Pode ser coisa do Nilo.', 'O das ruínas? Faz sentido. Ele perde porta como a gente perde guarda-chuva.']]],
      ['>Essa trança tem quantos anos?', 'Vinte e dois. Cada nó é uma tempestade que eu peguei no mato.', '>São muitos nós.', 'E um deles nem foi chuva. Foi um urso.', '>Você lutou com um urso?', 'Dançamos. Ele estava num galho, eu embaixo, o galho quebrou. Alguém tinha que levar o passo.',
        [['Quem dançou melhor?', 'Ele. Urso tem quadril.', '>Vocês ainda se veem?', 'Todo outono. Eu levo mel, ele leva a música.'], ['E o nó mais novo?', 'É de semana passada. Garoa fina, dessas que não molha e não vai embora.', '>Essa contou como tempestade?', 'Conta quando a gente está triste. Já passou.']]]
    ]
  },
  fuba: {
    nome: 'Seu Fubá', quem: 'Cozinheiro', cor: '#f6f2e8', pele: '#efc09a', ola: ['Senta, senta! A sopa está quase falando!', 'Que cara de fome! Ou é a barba?', 'Bem-vindo à Panela Torta! Ela é torta mesmo.'],
    trocas: [[{ trigo: 2, amora: 1 }, { torta: 1 }], [{ pescado: 1, lenha: 1 }, { torta: 1 }], [{ dragao: 1 }, { torta: 3 }]],
    dom: ['cesto', 'Cesto sem fundo', 'Você colhe em dobro na vila', { torta: 2, mel: 1 }],
    papos: [
      ['Mago, provei uma sopa em sonho e não lembro a receita!', '>O que você lembra?', 'Era azul. Tinha gosto de domingo.', '>Domingo de manhã ou de noite?', 'De manhã! Você entende de sopa!', '>Eu entendo de domingo.', 'Serve! Então me ajuda a achar essa sopa.',
        [['Bota amora e paciência.', 'Quanto de paciência?', '>Até a sopa parar de perguntar.', 'Genial. Vou anotar na parede, que papel eu perco.'], ['Deixa a sopa no sonho.', 'Mas aí ninguém prova!', '>Você provou.', '...Está bem. Hoje o prato do dia é saudade. Com pão.']]],
      ['Hoje veio um cliente que pediu "o de sempre".', '>E o que era?', 'Aí é que está. Eu nunca tinha visto aquele homem!', '>E o que você serviu?', 'Um ensopado, com toda a confiança do mundo. Ele chorou.', '>De ruim?', 'De bom! Disse que era igual ao de sempre.',
        [['Você é um artista, Fubá.', 'Eu sou! Alguém tem que dizer isso em voz alta de vez em quando.', '>Você é um artista!', 'Mais alto. A cozinha é barulhenta.'], ['Ele pagou?', 'Pagou "o de sempre".', '>E quanto era?', 'Duas moedas e um abraço. Fiquei com o abraço, a gaveta estava cheia.']]],
      ['>Por que a panela é torta?', 'Caiu de um telhado. Comigo dentro.', '>Dentro da panela?', 'Era uma panela grande e eu era um menino pequeno. Estava fugindo de um banho.', '>E o banho?', 'A panela caiu no rio. Tomei o banho do mesmo jeito.',
        [['E por que não trocou por uma nova?', 'Ela me segurou. A gente não troca quem segura a gente.', '>Nem amassado?', 'Principalmente amassado.'], ['Ela muda o gosto da comida?', 'Muda! Tudo escorre para o lado bom.', '>Qual é o lado bom?', 'O que fica mais perto de quem está com fome.']]]
    ]
  },
  lia: {
    nome: 'Lia Setevidas', quem: 'Aventureira da guilda', cor: '#3f7a55', pele: '#f0c4a0', ola: ['Chegou reforço! Ou é visita?', 'Shh. Estou ouvindo o mapa.', 'Ei! Hoje eu só caí duas vezes!'],
    trocas: [[{ ferramenta: 1, torta: 1 }, { perola: 1 }], [{ tecido: 1 }, { escama: 2 }], [{ buque: 1 }, { raio: 1 }]],
    dom: ['mapa', 'Mapa da vila', 'O que você colhe na vila volta na metade do tempo', { tecido: 1, torta: 1 }],
    papos: [
      ['>Setevidas é sobrenome?', 'É contagem. Já usei quatro.', '>Quatro!', 'Uma num poço, uma numa ponte, uma num casamento.', '>E a quarta?', 'No mesmo casamento. A noiva era uma esfinge e eu errei o enigma do bolo.',
        [['Qual era o enigma?', '"O que quanto mais se tira, maior fica?"', '>Um buraco!', 'Eu respondi "a vontade de bolo". Ainda acho que estou certa.'], ['Guarda as outras três.', 'Estou guardando. Uma é para quando eu for velhinha.', '>E as outras duas?', 'Uma para emprestar. A última eu nem conto que tenho.']]],
      ['Aqui na guilda a gente tem uma regra só.', '>Voltar vivo?', 'Voltar para o jantar. Vivo é consequência.', '>E a Isolda, o Nilo e os outros cumprem?', 'A Isolda chega cedo e afia os garfos. O Nilo chega amanhã, porque segue o relógio de uma pirâmide.', '>E o Pix-9?', 'Não come. Mas põe a mesa para sete, sem errar um copo.',
        [['Vocês parecem uma família.', 'Pior. Família a gente não escolhe. Aqui todo mundo fez prova.', '>E você passou?', 'Fiquei em segundo. Só tinha eu.'], ['Cabe mais um no jantar?', 'Cabe. Mas quem chega por último conta uma história.', '>A minha tem um gnomo, um vento e um lampião.', 'Já quero dois pratos.']]],
      ['Eu tenho um mapa que muda toda noite.', '>Muda como?', 'Ontem mostrava uma montanha. Hoje mostra a minha cozinha, com um X na caixa de gelo.', '>E o que tinha lá?', 'Um pedaço de torta que eu escondi de mim mesma.', '>É um mapa do tesouro, então.', 'É um mapa do que eu esqueci. Assusta um pouco.',
        [['O que você queria que ele mostrasse?', 'A casa da minha avó. Mudei tanto de estrada que perdi o caminho.', '>Pergunta para ele com jeitinho.', 'Vou perguntar. Se aparecer, você vem? Ela faz doce de abóbora.'], ['Posso olhar o mapa?', 'Pode. Que estranho... está mostrando a sua torre.', '>Com um X?', 'Com um X e uma nota: "chá às cinco". Então vamos!']]]
    ]
  },
  nana: {
    nome: 'Vó Nana', quem: 'Jardineira', cor: '#e6c06a', pele: '#e8bd9c', ola: ['Pisa leve, meu bem. As margaridas cochilam.', 'Ah, é você! O tomilho disse que vinha.', 'Chega mais. Isso, sem espantar a abelha.'],
    trocas: [[{ tabua: 1 }, { buque: 1 }], [{ pescado: 1 }, { amora: 2 }], [{ mel: 1, amora: 1 }, { cometa: 1 }]],
    dom: ['regador', 'Regador de orvalho', 'O seu canteiro cresce duas vezes mais rápido', { ferramenta: 1, buque: 1 }],
    papos: [
      ['As minhas plantas andam fofocando.', '>Sobre quem?', 'Sobre você. Dizem que você fala com o caldeirão.', '>Falo. Ele é tímido.', 'Foi o que eu disse! Mas a samambaia aumenta tudo.', '>Samambaia é terrível.', 'Nem me fale. Ontem inventou que eu danço.',
        [['O que mais elas contam?', 'Que o Bigorna canta de madrugada. Bonito, viu? A roseira até chora.', '>Alguém contou para ele?', 'Nunca! Aí ele para.'], ['Diga a elas que eu mando um beijo.', 'Já ouviram. Olha a petúnia, toda vermelha.', '>Ela era vermelha antes.', 'Era rosa, meu bem. Era rosa.']]],
      ['Sabe quantos anos eu tenho?', '>Jamais me atreveria.', 'Eu também não sei. Conto em primaveras, e teve um ano que veio duas vezes.', '>Duas primaveras no mesmo ano?', 'O inverno perdeu a hora. Foi o ano mais florido e mais confuso da vila.', '>E as abelhas?', 'Pediram férias. Por escrito.',
        [['Eu tenho uns quatrocentos.', 'Tão novinho! Na sua idade eu ainda errava a poda.', '>Eu ainda erro o feitiço do chá.', 'Chá não tem feitiço, meu bem. Tem que esperar.'], ['Qual foi a melhor primavera?', 'A que vem.', '>Sempre?', 'Sempre. Senão, para que semente?']]],
      ['Plantei uma coisa e não lembro o que era.', '>Já brotou?', 'Brotou. É alto, faz cócegas e acende de noite.', '>Pode ser uma lanterna.', 'Eu reguei uma lanterna?', '>Já vi gente regar coisa pior.', 'E agora, meu bem? Ela já está desse tamanho.',
        [['Vamos cuidar dela mesmo assim.', 'Isso. Tudo que a gente rega acaba virando alguma coisa.', '>Até lanterna?', 'Já deu duas lampadinhas, olha que graça.'], ['O chapéu do Bartô sumiu?', 'Sumiu, faz um mês! Aquele de engrenagem...', '>Vó Nana...', 'Ai, meu bem. Vou colher com muito cuidado e devolver com um laço.']]]
    ]
  },
  odete: {
    nome: 'Odete', quem: 'Mercadora', cor: '#7a4aa8', pele: '#7a4a30', ola: ['Freguês bonito não paga! Paga, sim, mas sorrindo.', 'Olha a oferta de hoje, que amanhã ela muda!', 'Tenho tudo. O que não tenho, já vendi.'],
    trocas: [[{ buque: 1 }, { tecido: 1 }], [{ tabua: 1, mel: 1 }, { tecido: 1 }], 'dia'],
    dom: ['festa', 'Festa na praça', 'Bandeirinhas e luzes em volta da fonte', { tecido: 2, tabua: 2, torta: 1 }],
    papos: [
      ['>Odete, de onde vem tanta coisa?', 'De longe. Aquele pano azul veio de um lugar onde o céu é vendido em rolo.', '>E ninguém reclama da falta de céu?', 'Eles cortam das beiradas. Ninguém olha as beiradas.', '>Eu olho.', 'Eu sei. Por isso você eu não consigo enganar no troco.',
        [['Você já tentou?', 'Uma vez. Você me devolveu uma moeda a mais e disse "para a viagem".', '>Você gastou?', 'Nunca. Está na sola do sapato. Dá sorte e faz barulho.'], ['Qual é a coisa mais rara que você tem?', 'Um silêncio, dentro de um vidro. Comprei num mosteiro.', '>Posso ouvir?', 'Pode. Pronto. Bonito, não é?']]],
      ['Hoje vendi um guarda-chuva para um peixe.', '>Um peixe não precisa disso.', 'Foi o que eu falei! Ele disse que era para o caso de fazer sol.', '>Faz sentido.', 'Faz, não faz? Fiquei até com vergonha de cobrar.', '>Mas cobrou.', 'Metade. A outra metade ele paga em conselhos.',
        [['E o primeiro conselho?', '"Nade em frente, mas olhe para os lados."', '>Isso vale três guarda-chuvas.', 'Foi o que eu pensei. Agora estou devendo a ele.'], ['Me vende um também?', 'Para você tenho um que abre sozinho quando alguém vai chorar.', '>E funciona?', 'Está abrindo, olha. Mas acho que é de rir.']]],
      ['Todo mundo pergunta o preço. Ninguém pergunta a história.', '>Então me conta a daquela xícara.', 'Era de um capitão. Ele bebia o café e lia o fundo para achar o rumo.', '>E achava?', 'Achava sempre a mesma ilha. Um dia trocou de xícara e foi parar em casa.', '>E por que vendeu esta?', 'Porque já tinha chegado.',
        [['Quanto custa a história?', 'Já está paga. Você ficou até o fim.', '>Então volto amanhã.', 'Traz biscoito. A de amanhã é comprida.'], ['A Capitã Maré conhece essa xícara?', 'Era do avô dela. Ela vem olhar todo mês e nunca pede.', '>Dá de presente, Odete.', 'Já embrulhei. Estou só esperando ela perguntar o preço.']]]
    ]
  },
  ze: {
    nome: 'Zé do Vento', quem: 'Moleiro', cor: '#f0e6d2', pele: '#f0c6a4', ola: ['Sobe, sobe! Cuidado com a pá, que ela não olha.', 'Atchim! Desculpa. É a farinha.', 'Hoje o vento acordou de bom humor.'],
    trocas: [[{ trigo: 2 }, { moido: 2 }], [{ moido: 2, ovo: 1 }, { broa: 2 }], [{ broa: 1, coalho: 1 }, { raio: 1 }]],
    dom: ['adubo', 'Adubo do moinho', 'O seu canteiro rende o dobro na colheita', { broa: 2, moido: 3 }],
    papos: [
      ['O vento do norte está me devendo três dias.', '>Devendo como?', 'Combinamos: ele sopra de segunda a sábado. Faltou quarta, quinta e sexta.', '>E o que ele alegou?', 'Que passou numa aldeia com pipas e perdeu a noção do tempo.', '>Eu também perderia.', 'Eu sei. Por isso só descontei dois.',
        [['Como se cobra uma dívida do vento?', 'Deixo a janela fechada. Ele não aguenta não saber o que tem dentro.', '>E funciona?', 'Ontem me trouxe uma brisa extra e um chapéu que não é meu.'], ['Posso conversar com ele por você?', 'Pode. Mas fala de perfil, senão ele leva a sua barba.', '>Já levou uma vez.', 'Então é por isso que vocês se conhecem!']]],
      ['>Zé, por que o moinho fica tão alto?', 'Meu bisavô construiu lá embaixo. O morro é que foi crescendo.', '>Morro não cresce.', 'Este cresce. Um dedo por ano, quando ninguém está olhando.', '>E vocês nunca desceram?', 'Para quê? Cada ano a vista fica melhor e as visitas, mais sinceras.',
        [['Mais sinceras por quê?', 'Depois de tanta escada, ninguém tem fôlego para mentir.', '>Uf... é verdade.', 'Viu? Senta um pouco.'], ['Então daqui a cem anos ele encosta na lua.', 'É o plano da família. Já guardei farinha para o bolo.', '>Lua gosta de bolo?', 'Você já viu ela minguar? É fome.']]],
      ['Escuta. Ouviu esse rangido?', '>Ouvi. Precisa de óleo.', 'Óleo nada, é a pá do sul cantando. As outras três só acompanham.', '>E que música é essa?', 'A que minha mãe assobiava. O moinho aprendeu antes de mim.', '>Vocês cantam juntos?', 'Todo fim de tarde. Eu esqueço a letra, ele esquece o tom.',
        [['Posso cantar também?', 'Deve! Está faltando uma voz grave desde que o bode se mudou.', '>Eu substituo um bode?', 'Com essa barba? Ninguém vai notar.'], ['Um dia ele vai parar de cantar?', 'Só se faltar trigo. Ou se alguém passar óleo.', '>Vou esconder o meu.', 'Obrigado. O Bigorna vive oferecendo.']]]
    ]
  },
  filo: {
    nome: 'Dona Filó', quem: 'Fazendeira', cor: '#c9382f', pele: '#c98a62', ola: ['Limpa o pé! Aqui é terra limpa, mas é terra.', 'Chegou na hora do milho. Das galinhas, não o seu.', 'Bom dia! Já é de tarde? Bom dia mesmo assim.'],
    trocas: [[{ moido: 1 }, { ovo: 3 }], [{ broa: 1 }, { leite: 2 }], [{ ovo: 2, leite: 1, moido: 1 }, { torta: 1 }]],
    dom: ['pinto', 'Pintinho', 'Um pintinho que segue o mago por toda parte', { ovo: 3, torta: 1 }],
    papos: [
      ['As galinhas fizeram uma reunião hoje cedo.', '>Sobre o quê?', 'Não me deixaram entrar. Mas saiu fumaça.', '>Fumaça branca ou preta?', 'Branca. Acho que elegeram a Genoveva.', '>Ela é boa líder?', 'É a única que sabe contar até quatro. Isso, em galinha, é um império.',
        [['O que muda com a Genoveva?', 'Ovo só depois das nove. E ninguém mais corre atrás do galo.', '>Vocês têm galo?', 'Tínhamos. Ele corria de volta.'], ['Leve os meus parabéns a ela.', 'Leva você. Faz reverência, mas não muito baixa.', '>Por quê?', 'Ela bica chapéu. O da vizinha tinha uma cereja e não tem mais.']]],
      ['Esse celeiro vermelho eu pintei sozinha.', '>Ficou lindo. Por que vermelho?', 'Porque sobrou tinta de uma briga.', '>Vocês brigaram com tinta?', 'Eu e a minha irmã. Ela queria azul. Fizemos uma guerra de pincel e choveu no meio.', '>E quem ganhou?', 'A vaca. Ficou roxa duas semanas. Nunca foi tão elogiada.',
        [['E a sua irmã?', 'Tem um celeiro azul do outro lado da serra. A gente se escreve pela cor do telhado.', '>Como assim?', 'Se ela pinta de amarelo, eu faço bolo. Quer dizer que está vindo.'], ['Eu pintaria de roxo.', 'Então a vaca votaria em você.', '>É uma honra.', 'É mesmo. Ela não vota em qualquer um.']]],
      ['Vou te contar o segredo de uma boa horta.', '>Estou ouvindo.', 'Elogio. De manhã eu digo para cada abóbora que ela está enorme.', '>E elas crescem?', 'Crescem de vaidade. Uma já pediu espelho.', '>Você deu?', 'Dei. Agora ela não cabe na porteira e só quer sair de perfil.',
        [['E se você contasse a verdade?', 'Para abóbora, não. Verdade a gente conta para pepino, que é fresco e aguenta.', '>Anotado.', 'E para nabo não conta nada. Nabo espalha.'], ['Eu elogio o meu caldeirão.', 'E ele rende mais?', '>Transborda.', 'É o que eu digo. Todo mundo é um pouco abóbora.']]]
    ]
  },
  tonico: {
    nome: 'Tonico', quem: 'Vaqueiro', cor: '#4f8f5a', pele: '#d9a274', ola: ['Opa, seu mago! Fala baixo que a Mimosa cochilou.', 'Eita! Pensei que era a ovelha voltando.', 'Viu um laço por aí? Estou amarrado nele.'],
    trocas: [[{ trigo: 2 }, { leite: 2 }], [{ leite: 2 }, { coalho: 1 }], [{ torta: 1 }, { coalho: 2 }]],
    dom: ['ferradura', 'Ferraduras de vento', 'O mago atravessa a vila num galope', { coalho: 2, ferramenta: 1 }],
    papos: [
      ['Seu mago, o senhor sabe contar ovelha?', '>Sei. Uma, duas...', 'Pois é. Eu sempre durmo na três.', '>É para isso que serve.', 'Mas eu sou o vigia! Ontem acordei com a ovelha me contando.', '>Até quanto ela chegou?', 'Até um. E ficou orgulhosa.',
        [['Experimente contar de trás para a frente.', 'Tentei. Comecei no zero e fiquei sem ovelha nenhuma.', '>Que susto.', 'Procurei até de noite. Estavam todas atrás de mim.'], ['Quer uma poção para ficar acordado?', 'Tem sabor de quê?', '>De manhã de segunda-feira.', 'Prefiro a ovelha.']]],
      ['Quando eu crescer, vou ser herói igual ao Bravo.', '>E quem cuida da Mimosa?', 'Vai comigo! Vaca de batalha.', '>Ela concordou?', 'Eu perguntei e ela mastigou. Duas vezes. É sim.', '>E o que uma vaca de batalha faz?', 'Fica parada no meio do caminho. Nenhum dragão passa.',
        [['É uma ótima estratégia.', 'Já testei com o carteiro. As cartas estão aqui desde junho.', '>Tonico!', 'Eu entrego hoje. Assim que ela levantar.'], ['Heróis também tiram leite.', 'Sério? Isso ninguém canta nas histórias.', '>Porque eles bebem antes do final.', 'Então eu já estou na metade do caminho.']]],
      ['Eu inventei um queijo novo.', '>Que gosto ele tem?', 'De saudade.', '>Como se faz um queijo de saudade?', 'Esqueci um na prateleira e viajei uma semana. Quando voltei, ele estava assim.', '>Assim como?', 'Meio duro por fora. Mas quando a gente chega perto, amolece.',
        [['Posso provar um pedaço?', 'Pode. Mas pensa em alguém enquanto mastiga.', '>Hum. Lembrei da minha avó.', 'Funciona com todo mundo. O Rato chorou e pediu mais.'], ['Você sentiu saudade dele também?', 'Do queijo? Senti. E da Mimosa, e da cama, e do barulho da porteira.', '>Então não viaje tanto.', 'Eu vou. Mas agora sei o que levar no bolso.']]]
    ]
  },
  bento: {
    nome: 'Seu Bento', quem: 'Peixeiro', cor: '#f0b82f', pele: '#b97a55', ola: ['Olha o peixe! Fresco, brilhante e meio convencido.', 'Pisa no meio da tábua. A da ponta é brincalhona.', 'Maré boa, mago bom. Encosta aí.'],
    trocas: [[{ alga: 2 }, { pescado: 1 }], [{ broa: 1 }, { pescado: 3 }], [{ pescado: 1, coalho: 1 }, { perola: 1 }]],
    dom: ['rede', 'Rede de duas bocas', 'Cada peixe fresco pescado vale por dois', { tecido: 1, pescado: 3 }],
    papos: [
      ['Está vendo aquele peixe pendurado ali?', '>O turquesa? É enorme.', 'É de cobre. O de verdade era maior.', '>Quanto maior?', 'Olha... quando eu puxei a linha, foi o lago que veio.', '>E você soltou?', 'Soltei. O pessoal da outra margem estava reclamando.',
        [['Ninguém acredita nessa história, não é?', 'Ninguém. Só o peixe, que conta igualzinho do lado dele.', '>E o que ele diz?', 'Que pescou um velho de chapéu amarelo e devolveu porque era pequeno.'], ['Eu acredito em você.', 'Acredita? Então fico sem graça de aumentar.', '>Pode aumentar um pouco.', 'Ele tinha bigode. Pronto, falei.']]],
      ['>Bento, por que a casa fica em cima da água?', 'Porque eu ronco.', '>E o que tem a ver?', 'Em terra, ninguém dormia. Aqui, os peixes acham que é trovão e vêm ver a chuva.', '>Então você pesca dormindo?', 'Os melhores! Acordo e a rede já está cheia de curiosos.',
        [['E eles não ficam bravos?', 'Ficam. Por isso eu solto os que fazem cara de quem ia perguntar alguma coisa.', '>E são muitos?', 'Quase todos. Sou um peixeiro muito pobre e muito querido.'], ['O meu caldeirão também ronca.', 'Traz ele aqui uma noite. A gente faz um dueto.', '>E se vier peixe demais?', 'Aí cozinha. Ele já está aqui mesmo.']]],
      ['Achei uma garrafa com um bilhete dentro.', '>O que dizia?', '"Socorro, estou preso numa ilha." Fui lá correndo.', '>E quem era?', 'Um caranguejo. Preso, nada! Queria companhia para jogar dama.', '>E você jogou?', 'Três dias. Ele anda de lado, mas a dama dele vem de frente.',
        [['Quem ganhou?', 'Ele. Agora toda quinta eu levo a revanche e um pão.', '>E ele divide o pão?', 'Corta certinho no meio. Com aquelas mãos, também, pudera.'], ['Que letra bonita para um caranguejo.', 'Foi a gaivota que escreveu. Ele ditou.', '>E ela não quis jogar?', 'Gaivota rouba. No jogo e no lanche.']]]
    ]
  },
  iris: {
    nome: 'Íris', quem: 'Guardiã do jardim', cor: '#b795e0', pele: '#c08a68', ola: ['Você subiu! As nuvens fizeram cócegas?', 'Shh. Uma borboleta está decidindo onde pousar.', 'Fica à vontade. A ilha aguenta. Eu acho.'],
    trocas: [[{ nuvem: 2 }, { buque: 1 }], [{ nuvem: 1, leite: 1 }, { orvalho: 1 }], [{ quadro: 1 }, { cometa: 1 }]],
    dom: ['lume', 'Noite das lanternas', 'Lanternas de papel flutuam no céu da vila', { nuvem: 3, mel: 1, tecido: 1 }],
    papos: [
      ['>Íris, o que segura esta ilha no ar?', 'Ninguém contou para ela que é pesada.', '>Só isso?', 'Só. Por isso, por favor, fala baixo. Um engenheiro veio aqui e ela desceu dois palmos.', '>E como você consertou?', 'Li poesia até ela esquecer os números.',
        [['Que poesia você leu?', 'Uma sobre uma pedra que sonhava ser pipa. Ela pediu bis.', '>E a pedra conseguiu?', 'Olha para baixo, mago. O que você acha?'], ['Prometo não falar de peso.', 'Obrigada. Pode falar de chapéu, de chuva, de sopa...', '>De sopa grossa?', 'Rala. Só por garantia.']]],
      ['A água desta cascata nunca acaba. Quer saber por quê?', '>É mágica?', 'É teimosa. Cai, vira neblina, sobe de fininho e se joga outra vez.', '>Ela gosta de cair?', 'Adora! Diz que o meio é a melhor parte.', '>O meio da queda?', 'Quando já não dá para voltar e ainda não chegou. Ela chama isso de férias.',
        [['Eu costumo sentir medo nessa parte.', 'Ela também sente. Só que grita, e a gente acha que é barulho de água.', '>Então é por isso que é tão alto.', 'Grita com ela um dia. Alivia.'], ['A Helena dança desse jeito.', 'A bailarina? Ela ensaiou aqui. A cascata copiou um giro dela.', '>Qual deles?', 'Aquele ali, no finzinho, que levanta espuma.']]],
      ['Hoje nasceu uma flor que ninguém conhece.', '>Como ela é?', 'Tímida. Abre quando eu viro de costas.', '>Então como você sabe a cor?', 'Pelo cheiro. Tem cheiro de lilás com vontade de ser amarelo.', '>E que nome você deu?', 'Nenhum ainda. Estou esperando ela se apresentar.',
        [['Vamos virar de costas juntos.', 'Um, dois... sentiu? Ela abriu.', '>Senti. É bem amarela.', 'Que coragem! Vou contar para as outras.'], ['Quem sabe ela tenha medo do nome.', 'Você acha? Nome fica para sempre, não é?', '>Diga que ela pode trocar.', 'Ela ouviu. Olha, mexeu uma folhinha.']]]
    ]
  },
  aurelio: {
    nome: 'Mestre Aurélio', quem: 'Pintor', cor: '#6f9fd0', pele: '#6d4329', ola: ['Não se mexa! Não, pode se mexer. Já passou.', 'Esse chapéu é azul ou é saudade do azul?', 'Cuidado, tinta fresca. Em tudo.'],
    trocas: [[{ nuvem: 1, ovo: 1 }, { quadro: 1 }], [{ alga: 1, amora: 1 }, { quadro: 1 }], [{ tecido: 1 }, { quadro: 2 }]],
    dom: ['retrato', 'O seu retrato', 'Um retrato do mago exposto na praça', { quadro: 2, tabua: 1 }],
    papos: [
      ['Estou pintando o mesmo lago há onze anos.', '>E ainda não acabou?', 'Toda vez que eu acerto a água, ela muda.', '>Pinte mais rápido.', 'Tentei. O lago achou graça e acelerou.', '>Então pinte de memória.', 'Aí quem muda sou eu.',
        [['Talvez o quadro seja sobre você.', 'Você acha? Eu apareço pouco. Ali, no reflexo, meio torto.', '>É onde está mais parecido.', 'Droga. Agora vou ter que assinar.'], ['E se você deixar inacabado?', 'Minha mãe dizia que o inacabado é só um convite.', '>Para quem?', 'Para voltar amanhã. Eu sempre aceito.']]],
      ['Preciso de um azul que não existe.', '>Como você sabe que precisa, se não existe?', 'Porque sobrou um buraco no quadro exatamente do tamanho dele.', '>Já tentou misturar?', 'Céu com amora. Alga com madrugada. Saiu verde, mas um verde muito educado.', '>E onde você viu esse azul?', 'Num sonho. Era a cor da voz de alguém me chamando para jantar.',
        [['Eu tenho uma poção dessa cor.', 'Não brinca. Ela mancha?', '>Só a memória.', 'Perfeito. Traz um pingo, e traz fome também.'], ['Deixe o buraco no quadro.', 'Vazio?', '>Cada um põe o azul que lembrar.', 'Mago... você nunca pense em largar o chapéu e virar pintor. Eu perderia o emprego.']]],
      ['Pintei o retrato do Bigorna. Ele detestou.', '>Não ficou parecido?', 'Ficou parecido demais. Eu pintei ele sorrindo.', '>Ele não sorri.', 'Sorri, sim! Para o martelo, quando acha que está sozinho.', '>E onde está o quadro?', 'Ele levou embora, resmungando. Pendurou ao lado da cama.',
        [['Então ele gostou.', 'Foi a melhor crítica que eu já recebi: três resmungos e um prego.', '>O prego foi ele que fez?', 'Com a Dona Cotinha. Isso é amor, em língua de ferreiro.'], ['Como você me pintaria?', 'De costas, saindo, com a porta aberta e a luz acesa.', '>Por que saindo?', 'Porque todo mundo gosta de quem deixa a luz acesa para voltar.']]]
    ]
  }
};

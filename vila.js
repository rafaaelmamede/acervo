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
  buque: ['Buquê', 'troca', [0, 0, 0], 'flor', '#e88fd0', '#4f9a3f'], tecido: ['Tecido', 'troca', [0, 0, 0], 'pano', '#7a4aa8', '#f6d35a']
};
export const COLHE = { lenha: ['bate', 'Rache a lenha'], minerio: ['bate', 'Quebre o minério'], trigo: ['puxa', 'Puxe o trigo'], amora: ['puxa', 'Puxe as amoras'], mel: ['segura', 'Segure: recolher o mel'] }, VOLTA = 5; // minutos até nascer de novo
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
  }
};

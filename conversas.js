/* Conversas das criaturas com o mago, na Casa do Claude.
 * Cada conversa é uma lista de falas, na ordem. Começo da fala:
 *   nada = a criatura fala      > = o mago fala      * = a criatura fala dando um pulo
 * Momentos: grito (chegando ao portão), oi (na sala), cha (de folga, na cozinha), noite (chá depois das 18h),
 * pocao (o mago está no caldeirão), trabalho (ele está em outra tarefa), sai (chegou um pedido no meio do chá), tchau.
 * Para criar outra, basta acrescentar uma lista no momento certo.
 */
import { HISTORIAS } from './historias.js?v=79';
export const CONVERSAS = {
  /* velho resmungão de 300 anos, que no fundo gosta do mago */
  gnomo: {
    grito: ['Ô de casa! Minhas costas não esperam.', 'Quem pôs tanta pedra neste caminho?', 'Abre logo, que eu vim a pé!'],
    oi: [['Demorou, hein? Na minha época a porta abria antes.', '>Na sua época não havia porta, Gnomo.'], ['Vim só ver se você ainda está vivo.', '>Também senti a sua falta.'], ['Esse tapete é novo? Não gostei.', '>Você que me deu.', 'Então tem bom gosto.']],
    cha: [
      ['Tenho 300 anos e nunca tomei um chá tão ralo.', '>Você disse isso na semana passada.', 'E voltei, não voltei?', '>Voltou. Quer mais?', 'Enche até a borda.'],
      ['No meu tempo, livro era de pedra.', '>E como você virava a página?', 'Com dois primos e uma alavanca.', '>Devia ser difícil ler na cama.', '*Por isso que eu tenho essa coluna!'],
      ['Sabe qual é o segredo da minha idade?', '>Magia antiga?', 'Dez páginas por dia e resmungar em jejum.', '>A segunda parte é obrigatória?', 'É a que mais funciona.'],
      ['Meu chapéu encolheu.', '>Ou a sua cabeça cresceu de tanto ler.', 'Isso foi um elogio?', '>Foi.', 'Hum. Não gosto. Fala outro.'],
      ['Os jovens de hoje não param quietos.', '>De quem você está falando?', 'Do duende. Tem só 140 anos, um bebê.', '>Ele corre para bater as metas.', 'Eu também corro. Só que devagar.'],
      ['Plantei uma cenoura no seu jardim.', '>Que gentileza!', 'Plantei em 1890. Vim ver se nasceu.', '>Acho que virou aquela árvore.', '*Eu sabia que era cenoura boa!']
    ],
    noite: [['Isso são horas de estar acordado?', '>Você também está.', 'Eu sou velho, durmo em prestações.', '>E quantas faltam hoje?', 'Três. Vou tirar uma aqui nesta cadeira.'], ['Essa coruja me chamou de baixinho.', '>Ela só disse "uh".', 'Eu conheço aquele tom.']],
    pocao: [
      ['Isso aí está com cheiro de meia.', '>É raiz de valeriana.', 'Então a minha meia é medicinal.', '>Por favor, fique com ela no pé.'],
      ['Mexe para a esquerda. Sempre para a esquerda.', '>A receita diz direita.', 'Quem escreveu essa receita?', '>Você, em 1804.', 'Eu era muito novo. Mexe para a esquerda.'],
      ['Tem poção para dor nas costas?', '>Tem. Chama-se alongamento.', 'Que remédio amargo.'],
      ['Precisa de barba de gnomo na receita?', '>Um fiozinho só ajudaria.', '*Nem um! Levou dois séculos para crescer!', '>Então vai de orégano.']
    ],
    trabalho: [
      ['Pode trabalhar. Eu resmungo baixinho.', '>Obrigado, isso me ajuda a pensar.', 'Sério?', '>Não. Mas eu gosto da companhia.'],
      ['Tanto botão nesse computador. Falta uma alavanca.', '>Para que serviria?', 'Para eu puxar.'],
      ['Já fez uma pausa hoje?', '>Daqui a pouco eu faço.', 'Foi o que o meu avô disse em 1702.'],
      ['No meu tempo se fazia isso na mão.', '>E demorava quanto?', 'Quarenta anos. Mas ficava bonito.']
    ],
    sai: [['>Chegou um pedido! Preciso ir.', 'Vai, vai. Eu guardo o chá. Dentro de mim.'], ['>Estão me chamando!', 'Sempre na melhor parte da reclamação.']],
    tchau: ['Volto amanhã. Ou daqui a cem anos.', 'O chá estava ralo. Até a próxima!', 'Agora são três dias até o portão.']
  },

  /* dramático e vaidoso, 95% água */
  tomate: {
    grito: ['Cheguei! Podem suspirar.', 'Alguém segura o sol, que eu amoleço!', 'Abram caminho para o vermelhinho!'],
    oi: [['Notou alguma coisa diferente em mim?', '>O chapéu está mais torto?', 'É charme, querido.'], ['Quase morri no caminho!', '>O que houve?', 'Passei por uma salada.'], ['Estou murcho? Seja sincero.', '>Você está radiante.', '*Eu sabia!']],
    cha: [
      ['Chá de quê? Só para eu saber se é parente.', '>Camomila.', 'Ufa. Conhecida, mas não íntima.', '>Pode beber tranquilo.', 'Com licença, Camomila.'],
      ['Hoje um homem me olhou no mercado.', '>E você?', 'Fingi que era um pimentão.', '>Funcionou?', 'Ele levou o pimentão. Não durmo desde então.'],
      ['Eu sou 95% água. Sabia?', '>E os outros 5%?', 'Drama.', '>Achei que fosse mais.', '*Como ousa! Está bem, são oito.'],
      ['Afinal, eu sou fruta ou legume?', '>Fruta, pela ciência.', 'E pelo coração?', '>Estrela.', 'Mago, eu vou chorar. E eu não posso perder água.'],
      ['Escrevi a minha biografia.', '>Como se chama?', '"Maduro Demais".', '>Quantas páginas?', 'Uma. Mas o retrato é lindo.'],
      ['Tive um pesadelo horrível.', '>Conte.', 'Tinha macarrão. Tinha manjericão. E uma panela me chamando.', '>Já passou. Aqui só tem bolinho.', 'De quê?', '>De cenoura.', '*Pobre Carlos!']
    ],
    noite: [['À noite a minha pele descansa.', '>Você passa alguma coisa?', 'Orvalho. Direto da folha.', '>E funciona?', 'Olha este brilho e me responde.'], ['Não me deixe dormir na cozinha.', '>Por quê?', 'Ontem acordei ao lado do queijo ralado. Ele sorriu.']],
    pocao: [
      ['Me afasta desse caldeirão!', '>É só uma poção de foco.', 'É assim que começa o molho.', '>Prometo que não leva tomate.', 'Jura pelo chapéu?', '>Juro pelo chapéu.'],
      ['Tem poção de beleza?', '>Você precisa?', 'Claro que não. É para um amigo.', '>O pepino?', 'Coitado, ele se esforça tanto.'],
      ['Esse vapor vai me desidratar!', '>Há um copo d\u2019água atrás de você.', 'Você acaba de salvar uma vida.'],
      ['Que cor linda essa poção.', '>É verde.', 'Verde é tão... imaturo.']
    ],
    trabalho: [
      ['Finge que eu não estou aqui.', '>Está bem.', 'Mas nem uma olhadinha?', '>Você está ótimo.', 'Obrigado. Pode continuar.'],
      ['Seu trabalho é tão estressante.', '>Eu até gosto.', 'Respira. Tomate estressado vira molho.', '>E mago estressado?', 'Vira meme.'],
      ['Já bebeu água hoje?', '>Ainda não.', '*Então eu desmaio! Olha, estou desmaiando!', '>Bebi! Pronto, bebi.'],
      ['Se precisar de uma foto minha para o projeto...', '>É uma planilha.', 'Ficaria mais bonita comigo.']
    ],
    sai: [['>Chegou um pedido! Já volto.', 'Me abandonou no auge da minha história!'], ['>Preciso atender. Desculpe!', 'Vai. Eu sofro em silêncio. Bem alto.']],
    tchau: ['Não chore. Eu volto mais maduro.', 'Vou pela sombra, que a pele agradece.', 'Lembrem de mim assim: firme e vermelho!']
  },

  /* passante agitado, vive de passagem */
  goblin: {
    grito: ['Tô só passando! Mas vou entrar.', 'Contei: 8.432 passos até aqui!', 'Oi, oi, oi! Tem alguém? Oi!'],
    oi: [['Não posso ficar! Tem chá?', '>Tem.', 'Então posso ficar.'], ['Vim correndo!', '>De onde?', 'Do portão. Foram quatro segundos.'], ['Você ainda nessa poltrona?', '>Eu estava meditando.', 'De boca aberta?']],
    cha: [
      ['Bebi! Acabou! Vamos dar uma volta?', '>Eu nem servi ainda.', 'Ah. Por isso tava com gosto de nada.', '>Senta um minuto.', 'Um minuto? Tá. Já foi?'],
      ['Sabe quantos passos eu dei hoje?', '>Dez mil?', 'Vinte! Dez indo e dez porque esqueci o que fui buscar.', '>E lembrou?', '*Não! Tenho que voltar!'],
      ['Tentei meditar.', '>E como foi?', 'Meditei em três segundos. Recorde!', '>Acho que não é uma corrida.', 'Tudo é uma corrida, se você acreditar.'],
      ['Meu nariz chega antes de mim nos lugares.', '>Deve ser útil.', 'Já ganhei quatro corridas por causa dele.', '>E os outros reclamam?', 'Reclamam, mas de longe. Lá atrás.'],
      ['Comecei a ler um livro!', '>Que bom! Está gostando?', 'Li andando. Bati em cinco árvores.', '>E a história?', 'Muito boa. Tinha uma árvore também.'],
      ['Se eu parar, eu durmo.', '>E isso é ruim?', 'Não sei, nunca fiquei acordado pra ver.', '>Então hoje descanse um pouquinho.', 'Tá. Mas mexendo o pé.']
    ],
    noite: [['Passeio noturno é o melhor!', '>Não tem medo do escuro?', 'O escuro é que não me alcança.', '>Mas dormir também recupera as pernas.', 'Sério? Elas nunca me contaram isso.'], ['Vi três vaga-lumes e um gnomo.', '>O gnomo estava dormindo?', 'Resmungando. Mas de olho fechado.']],
    pocao: [
      ['O que é isso? E isso? E aquilo? Posso mexer?', '>Não, não, não e não.', 'Já mexi.', '>...Por isso ficou azul.'],
      ['Tem poção pra correr mais rápido?', '>Para você? Seria perigoso.', 'Pra quem?', '>Para os móveis.'],
      ['Quanto tempo falta?', '>Vinte segundos.', 'Que eternidade! Vou dar três voltas na casa.', '>Dá tempo.', '*Voltei!'],
      ['Se eu pular, a poção ferve mais rápido?', '>Não.', '*E assim?', '>Também não, mas está divertido.']
    ],
    trabalho: [
      ['Você tá sentado há quanto tempo?', '>Uma hora.', 'Uma HORA? Levanta! Estica! Vai!', '>Termino esta linha e levanto.', 'Vou contar: um, dois...'],
      ['Posso ajudar? Sou rápido!', '>Precisa ser com cuidado.', 'Ah. Então não posso ajudar.'],
      ['Quer que eu corra buscar alguma coisa?', '>Um lápis, por favor.', '*Trouxe sete! E uma pinha!'],
      ['Aposto que termino antes de você!', '>Termina o quê?', 'Não sei! Já comecei!']
    ],
    sai: [['>Chegou um pedido!', 'Corre! Isso! É disso que eu tô falando!'], ['>Tenho que ir trabalhar.', 'Vai pela direita, que é mais curto!']],
    tchau: ['Fui! Já tô com saudade! Fui!', 'Mais oito mil passos até em casa. Oba!', 'Tchau! Esqueci alguma coisa? Fui!']
  },

  /* cavaleira heroica, honra acima de tudo */
  raposa: {
    grito: ['Quem guarda este portão? Sou eu, de Rubra Capa!', 'Pela honra do Acervo, peço passagem!', 'O caminho está seguro. Venci dois patos.'],
    oi: [['Salve, velho mago!', '>Salve, valente raposa! A espada fica no porta-guarda-chuva.', 'Ela prefere ficar comigo.'], ['Trago notícias do reino!', '>Boas ou más?', 'O jardim está em paz. O espantalho rendeu-se.'], ['Venho em missão.', '>Que missão?', 'Bolinhos.']],
    cha: [
      ['Enfrentei um dragão esta manhã.', '>Um dragão? Neste jardim?', 'Era verde, tinha escamas e me encarou.', '>Aquilo é a mangueira, minha amiga.', 'Pois agora ela sabe quem manda.'],
      ['Um cavaleiro lê um capítulo por dia.', '>E qual é o de hoje?', 'Aquele em que o herói para e toma chá.', '>Esse livro existe?', 'Estamos nele, mago.'],
      ['Qual é a sua maior batalha?', '>Os dias em que nada dá certo.', 'E como você os vence?', '>Uma coisa pequena de cada vez.', 'Digno de um brasão. Vou mandar bordar.'],
      ['Minha capa foi ferida em combate.', '>Contra quem?', 'A maçaneta. Lutou sem honra.', '>Posso costurar.', 'Deixe a marca. Toda capa precisa de história.'],
      ['Jurei nunca recuar.', '>E se a porta abrir para dentro?', '...', 'Dou um passo atrás, com muita dignidade.'],
      ['Você nunca quis uma espada?', '>Tenho um cajado.', 'E ele corta?', '>Ele ilumina.', 'Hum. À noite deve ser mais útil mesmo.']
    ],
    noite: [['A noite pede uma sentinela. Eu fico.', '>Guerreiro descansado luta melhor.', 'Isso está no código da cavalaria?', '>Está na página 12.', 'Então durmo. Por dever.'], ['Veja quantas estrelas.', '>Cada uma é um dia bem vivido.', 'Então amanhã eu ponho mais uma lá.']],
    pocao: [
      ['Essa poção dá coragem?', '>Não. Coragem você já traz.', 'E o que ela dá?', '>Soluço, se beber rápido.'],
      ['Aponte o inimigo e eu o derroto!', '>É só espuma.', 'Espuma! Rendam-se, bolhas!', '>Uma estourou. Muito bem.'],
      ['Precisa que eu corte os ingredientes?', '>Só a salsinha.', '*Pela salsinha! E pela glória!', '>...Era só picar.'],
      ['O caldeirão borbulha como um exército.', '>Está quase pronto.', 'Ficarei em guarda até o fim.']
    ],
    trabalho: [
      ['Continue, mago. Eu vigio a porta.', '>De quem?', 'Das distrações. São ligeiras.', '>Obrigado, fico mais tranquilo.'],
      ['Qual é a missão de hoje?', '>Terminar o que me pediram.', 'Nobre! E a recompensa?', '>Ver funcionando.', 'Você tem alma de cavaleiro.'],
      ['Esse erro o ameaça?', '>Um pouco.', 'Quer que eu fale com ele?', '>Deixe comigo. Já sei onde ele mora.'],
      ['Uma jornada longa se vence passo a passo.', '>E com pausas.', 'E com bolinhos.']
    ],
    sai: [['>Um pedido me chama!', 'O dever o convoca! Vá, eu defendo os bolinhos.'], ['>Preciso ir ao trabalho.', 'Avante, mago! O chá será lembrado.']],
    tchau: ['Até a próxima aventura!', 'O reino me chama. Ou foi o pato.', 'Que a sua jornada seja calma e o seu chá, quente.']
  },

  /* profético e enigmático, termina em Croac */
  sapo: {
    grito: ['As estrelas me trouxeram. E a trilha. Croac.', 'Previ que a porta estaria aberta.', 'Sinto uma presença... é o espantalho. Croac.'],
    oi: [['Eu sabia que você estaria aqui.', '>Eu moro aqui.', 'A profecia era fácil. Croac.'], ['Colega de chapéu!', '>Colega de cajado!', 'O universo combina as roupas.'], ['Vi este encontro na bola de cristal.', '>E como termina?', 'Com chá. Sempre com chá.']],
    cha: [
      ['Leio o futuro na borra do chá.', '>E o que diz a minha?', 'Que você precisa lavar a xícara.', '>Certeiro como sempre.', 'Croac.'],
      ['O que vem primeiro: a dúvida ou a resposta?', '>A dúvida, quase sempre.', 'E se a resposta chegar antes?', '>Aí eu desconfio dela.', 'Sábio. Muito sábio. Croac.'],
      ['Uma mosca pousou no seu bolinho.', '>Que pena.', 'Pena? Era ela que eu ia pedir.', '>Então pode ficar com os dois.', 'Os astros sorriem.'],
      ['Tentei transformar um sapo em príncipe.', '>E conseguiu?', 'Ele pediu para voltar. Muita reunião.', '>Dá para entender.', 'Hoje mora no seu lago. Feliz. Croac.'],
      ['Quem lê hoje sabe amanhã.', '>E quem lê amanhã?', 'Sabe depois de amanhã.', '>É uma profecia ou uma conta?', 'Toda profecia é uma conta com chapéu.'],
      ['Meu cajado anda calado.', '>O meu também tem dias assim.', 'Eu pergunto e ele só me olha.', '>É que ele é uma caveira, amigo.', 'Isso explica o silêncio. Croac.']
    ],
    noite: [['A lua hoje está a nosso favor.', '>Para fazer o quê?', 'Dormir cedo.', '>Só isso?', 'É o feitiço mais forte que eu conheço. Croac.'], ['Ouça os grilos.', '>O que eles dizem?', 'Que eu não devo comê-los. Eles insistem.']],
    pocao: [
      ['Falta uma pitada de silêncio.', '>Isso se compra onde?', '...', '>Ah. Obrigado. Ficou perfeito.'],
      ['Verde. Minha cor. É uma homenagem?', '>É coincidência.', 'Coincidências são homenagens tímidas.'],
      ['Leva perna de sapo?', '>Nunca! Uso pé de moleque.', 'Eu sabia que você era do bem. Croac.'],
      ['Vejo algo surgindo na espuma...', '>O quê?', 'Uma tarefa. Pequena. Fácil de terminar hoje.', '>Gostei dessa previsão.']
    ],
    trabalho: [
      ['Vejo que você vai terminar.', '>Quando?', 'Depois do meio e antes do fim. Croac.'],
      ['O foco é um feitiço frágil.', '>E o que o quebra?', 'Visitas.', '>...', 'Croac. Fico quietinho.'],
      ['As runas dizem que falta um ponto e vírgula.', '>Onde?', 'As runas não dão o número da linha.', '>Nunca dão.'],
      ['Respire como um sapo.', '>Como é?', 'Enche. Segura. Croac.', '>Funcionou, sabia?']
    ],
    sai: [['>Chegou um pedido!', 'Eu já sabia. Por isso bebi depressa. Croac.'], ['>Estão me chamando.', 'O destino não gosta de chá frio. Vá.']],
    tchau: ['Voltarei quando a lua mandar. Ou na quinta.', 'O futuro é logo ali, depois do lago. Croac.', 'Previ esta despedida. Mesmo assim, dói.']
  },

  /* só pensa em comida */
  garfo: {
    grito: ['Senti cheiro de bolinho lá da estrada!', 'Trouxe o garfo. Falta o resto.', 'Tem gente? E tem lanche?'],
    oi: [['O que tem pra comer?', '>Olá para você também.', 'Olá. O que tem pra comer?'], ['Vim pela amizade.', '>E pelo bolinho?', 'A amizade é com o bolinho.'], ['Limpei os óculos pra ver melhor a mesa.', '>Está tudo em cima dela.', '*Eu vi! É lindo!']],
    cha: [
      ['Chá é sopa?', '>Não exatamente.', 'Água quente com folha. É sopa.', '>Quer com biscoito?', 'Agora é sopa com pão. Obrigado.'],
      ['Fiz uma lista das melhores comidas.', '>E qual é a primeira?', 'A próxima.', '>E a segunda?', 'A que vem depois. É uma lista bem justa.'],
      ['Já comeu um livro?', '>Dizem que se devora, mas é jeito de falar.', 'Ah.', '>Garfo... cadê o meu livro de receitas?', 'Capítulo três estava uma delícia.'],
      ['Treinei hoje!', '>Parabéns! O que você fez?', 'Dez levantamentos de garfo.', '>Com peso?', 'Com macarrão.'],
      ['Seu bolinho está triste aí sozinho.', '>Você acha?', 'Ele me disse. Eu falo bolinhês.', '>E o que mais ele falou?', '"Nhac". Aí ficou quieto.'],
      ['Qual é a comida mais sábia?', '>O pão. Ele sabe esperar.', 'E a mais corajosa?', '>A pipoca. Ela pula.', '*Nunca mais vou comer sem pensar nisso.']
    ],
    noite: [['O lanche da madrugada é uma refeição?', '>É um hábito perigoso.', 'Eu vivo perigosamente.', '>Então que seja uma fruta.', 'Fruta. Tá. Uma torta de fruta.'], ['Sonhei com um queijo gigante.', '>Era a lua.', 'Eu mordi a lua?', '>Isso explica ela estar minguante.']],
    pocao: [
      ['Tá pronto? Parece sopa.', '>Não é sopa.', 'Tudo é sopa se você acreditar.', '>Esta deixa a língua roxa.', 'Sopa com surpresa!'],
      ['Falta sal.', '>Você provou?', '...', '>Garfo, você está brilhando.', 'E tô com gosto de menta.'],
      ['Põe batata.', '>É uma poção de memória.', 'Então põe batata pra eu lembrar da batata.'],
      ['Se sobrar, eu levo num potinho.', '>É poção, não marmita.', 'Trouxe o potinho mesmo assim.']
    ],
    trabalho: [
      ['Trabalhar dá fome, né?', '>Em quem trabalha, sim.', 'Eu trabalho muito em ter fome.'],
      ['Já almoçou?', '>Ainda não parei.', '*Como assim? Larga isso! Comida de verdade, agora!', '>Só termino isto e vou.', 'Vou ficar te olhando. Com o garfo.'],
      ['Que cheirinho é esse no computador?', '>Está um pouco quente.', 'Dá pra fazer um misto?', '>Não dá para fazer um misto.'],
      ['Posso comer os cookies do navegador?', '>Esses não são de comer.', 'Que mundo cruel.']
    ],
    sai: [['>Chegou um pedido!', 'De comida?', '>De trabalho.', 'Que susto bom que seria.'], ['>Preciso ir. Cuida da mesa?', '*Pior ideia da sua vida. Aceito!']],
    tchau: ['Levei só um bolinho. Ou seis.', 'Volto no jantar. E no café.', 'A conversa estava deliciosa. O bolo também.']
  }
};

/* sorteia sem repetir até acabarem todas (lembra neste aparelho). Na maioria das vezes sai uma história longa; as curtas entram de vez em quando.
 * História interrompida por um pedido fica guardada, e a criatura continua de onde parou na próxima folga. */
const le = (k, p) => { try { return JSON.parse(localStorage.getItem(k)) || p; } catch (_) { return p; } }, grava = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { } };
let vistas = le('casaPapo', []); const pausa = le('casaPausa', {});
export function guarda(nome, papo) { const n = Math.max(0, (papo.parou || 0) - 1); if (papo.titulo && papo.length - n > 3) { pausa[nome] = { titulo: papo.titulo, falas: papo.slice(n) }; grava('casaPausa', pausa); } }
export function sorteiaConversa(nome, momento) {
  const h = new Date().getHours(), noite = h >= 18 || h < 6; if (!CONVERSAS[nome]) return [];
  if (momento === 'cha' && pausa[nome]) { const p = pausa[nome]; delete pausa[nome]; grava('casaPausa', pausa); return Object.assign(['Onde foi que a gente parou? Ah, já sei!', ...p.falas], { titulo: p.titulo }); }
  if (momento === 'cha' && noite && Math.random() < .3) momento = 'noite';
  const longa = HISTORIAS[nome]?.[momento], usa = longa && Math.random() < .9, L = usa ? longa : CONVERSAS[nome][momento] || [], p = (usa ? 'h.' : 'c.') + nome + '.' + momento + '.';
  let novas = L.map((_, i) => i).filter(i => !vistas.includes(p + i)); if (!novas.length) { const ult = vistas.filter(v => v.startsWith(p)).pop(); vistas = vistas.filter(v => !v.startsWith(p)); novas = L.map((_, i) => i).filter(i => L.length < 2 || p + i !== ult); }
  const i = novas[Math.floor(Math.random() * novas.length)]; vistas.push(p + i); grava('casaPapo', vistas); return Object.assign([].concat(L[i]), { titulo: L[i]?.titulo });
}

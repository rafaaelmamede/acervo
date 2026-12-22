/* Histórias longas das criaturas com o mago (as conversas curtas ficam em conversas.js).
 * Uma linha por fala, na ordem.  "== momento: título" começa uma história.
 *   sem sinal = a criatura fala    > = o mago fala    * = a criatura fala dando um pulo
 * Momentos: cha, noite (chá depois das 18h), pocao e trabalho.
 *
 * Fatos que valem para todas, para as versões combinarem:
 * A Noite do Grande Vento: o vento apagou o lampião do portão e o pato Almirante sumiu. O gnomo segurou a porta com as costas.
 * O chapéu do tomate voou e caiu no espantalho. A raposa duelou com o espantalho no escuro. O duende correu para buscar fogo.
 * O sapo previu o vento depois que ele começou. O goblin do garfo achou o pato dormindo no cesto de pão.
 */
const TEXTO = {
gnomo: `
== cha: O mapa do avô
Já te contei do mapa do meu avô?
> O do tesouro? Você sempre para no meio.
Porque sempre falta chá. Hoje tem bastante, então eu conto.
> Sou todo ouvidos.
Eu tinha 80 anos. Um menino. Achei o mapa dentro de uma bota.
> E de quem era a bota?
Do meu avô. O pé também, ele estava dormindo.
Andei nove dias. Atravessei o Pico do Resmungo debaixo de chuva.
> Por que esse nome?
Porque eu passei por lá.
No fim havia uma porta de pedra com uma pergunta escrita: "O que você veio buscar?"
> E o que você respondeu?
Respondi: "Uma cadeira. Estou andando há nove dias."
> E a porta?
*Abriu! E lá dentro só tinha uma cadeira!
> Então o tesouro era a cadeira.
Era do meu avô. Ele ia lá para descansar da família.
> E você nunca trouxe para casa?
Está no mesmo lugar. Vou uma vez por ano. Hoje eu entendo o velho.

== cha: Perguntas de um velho para outro
Mago, posso perguntar uma coisa séria?
> Pode. Quer que eu ponha os óculos?
Você tem medo de esquecer as coisas?
> Às vezes. Por isso eu anoto.
E se perder a anotação?
> Aí eu pergunto a um amigo de boa memória.
Hum. Eu lembro de tudo. Lembro até do que não aconteceu.
> Isso também tem o seu valor. E você, tem medo de quê?
Eu? De nada. Sou gnomo.
> Gnomo...
Está bem. De chegar aqui um dia e a porta não abrir.
> Então olhe naquele prego, ao lado da lareira.
Tem uma chave pequena. Bem do meu tamanho.
> Está ali desde o inverno passado. Eu esperava você perguntar.
Entrou um cisco no meu olho. Nos dois.
> É a fumaça da lareira.
Isso. Lareira malfeita. Põe mais chá aí.

== cha: A guerra das meias
Você acha que a vida de gnomo é calma? Eu lutei numa guerra.
> Eu não sabia! Qual?
A Guerra das Meias, 1790. Meu clã contra os gnomos do outro lado do riacho.
> E como ela começou?
Sumiu uma meia do varal da minha tia Berta. Acusaram os vizinhos.
> E eram eles?
Eles juraram que não. Por isso mesmo nós desconfiamos.
Ficamos onze anos sem falar com eles. Onze! Só fazendo careta por cima da água.
> E teve batalha?
Uma. Jogamos nabos. Eles jogaram de volta. Fizemos sopa.
> Os dois lados?
Era muito nabo. Ninguém dava conta sozinho.
No meio da sopa, a tia Berta tirou o sapato e deu um grito.
> Não me diga...
*Estava com duas meias no mesmo pé! Onze anos!
> E o que vocês aprenderam com isso?
A conferir o pé antes de declarar guerra. Está no brasão da família.

== cha: A Noite do Grande Vento, contada pelo gnomo
O pessoal anda contando errado a Noite do Grande Vento.
> Cada um me contou de um jeito. Qual é o seu?
O certo. O vento veio do norte, com raiva, e apagou o lampião do portão.
> Disso eu lembro. Ficou um breu.
A sua porta ia voar. Quem foi que segurou?
> Pelo que ouvi, foi a raposa.
*A raposa! A raposa estava brigando com o jardim! Fui eu, com estas costas!
> Quanto tempo você ficou ali?
A noite inteira. Com o tomate chorando por um chapéu e o duende passando de dois em dois minutos.
> E você não pediu ajuda?
Pedi. O sapo veio e disse que ia ventar.
> Foi muita coragem sua, Gnomo.
Coragem nada. É que eu tinha deixado o meu cachimbo aqui dentro.
> Você não fuma.
...
> Obrigado por segurar a minha porta.
Era uma boa porta. Seria uma pena.

== noite: O gnomo que não dorme
Mago, por que o céu tem tanta estrela e a minha rua só tem um poste?
> Talvez o poste seja uma estrela que resolveu trabalhar.
Gostei. Vou contar para ele.
> Você conversa com o poste?
Ele escuta melhor que o meu sobrinho.
> Não vem o sono hoje?
Vem. Mas eu mando esperar. Na minha idade, o dia passa num piscar.
> E o que você queria ter feito hoje que não deu tempo?
Dizer para a minha irmã que a torta dela é boa.
> Ainda dá.
Olha a hora, homem!
> Ela também não pega no sono cedo, pega?
...Não. Somos farinha do mesmo saco.
> Leve estes bolinhos. É uma boa desculpa.
Desculpa nada. É um pretexto. Eu sou um gnomo de classe.

== pocao: A receita que ele errou de propósito
Essa receita é a do caderno verde?
> É. A letra é horrível.
A letra é minha. Eu ditei com um esquilo nas costas.
> Aqui está escrito "mexer até cansar". Até quem cansar?
O esquilo.
> E este borrão no fim?
Ah. Esse passo eu escondi. Não queria que copiassem.
> E você ainda se lembra?
"Pôr de lado e ir ver a rua." A poção termina sozinha quando a gente para de olhar.
> Isso não parece magia.
É a mais difícil. Tem mago de duzentos anos que não consegue.
> Vou tentar. Você olha comigo pela janela?
Olho. Mas vou falar mal da paisagem.

== pocao: Cem anos de colher
Você segura essa colher errado.
> Eu seguro assim há cem anos.
Então são cem anos errando.
> Mostre como é.
Dedo em cima, cotovelo para fora, cara de quem não gostou.
> A cara também conta?
É metade da receita. A poção sente quando a gente está animado demais.
> E quem ensinou você?
A minha avó. Ela fazia uma sopa que curava tristeza.
> O que ia nela?
Batata, sal e ela ficar sentada do lado até a gente terminar.
> Acho que sei qual era o ingrediente.
Era a batata, mago. Não estraga.

== trabalho: O relojoeiro
Eu já trabalhei, sabia? Fui relojoeiro.
> E por que parou?
Fiz um relógio perfeito. Não atrasava nunca.
> Isso é ruim?
As pessoas ficaram com raiva. Chegavam na hora e não tinha ninguém.
> E o que você fez?
Um segundo relógio. Esse atrasa quatro minutos todo dia.
> De propósito?
Quatro minutos para um café. Vendeu que nem pão.
> Quer dizer que eu devia parar um pouco?
Eu não disse nada. O relógio é que está dizendo.
> Só mais esta parte e eu paro.
Quatro minutos. Estou contando. Devagar.

== trabalho: O muro torto
Está desmanchando o que já tinha feito?
> Ficou torto. Vou refazer.
Meu primo Osvaldo levantou um muro torto uma vez.
> E desmanchou?
Não. Disse que era o mundo que estava torto.
> E o que aconteceu?
As ovelhas passavam por cima. Todas. Em fila, com cara de deboche.
> Então ele devia ter refeito.
Refez no ano seguinte. Levou meia tarde. O orgulho é que levou um ano.
> É por isso que eu desmancho logo.
Você é teimoso, mas é um teimoso que presta.
> Vindo de você, é quase um abraço.
É quase. Não chega perto.

== trabalho: Para que serve isso?
O que é que você está fazendo aí, afinal?
> Uma coisa que me pediram. Alguém teve uma ideia e eu ajudo a pôr de pé.
E a pessoa fica olhando?
> Às vezes. Às vezes vai tomar um café e volta.
E se ela mudar de ideia no meio?
> Eu mudo junto.
Que paciência! Eu já tinha jogado um nabo.
> Mudar de ideia não é defeito. É a ideia crescendo.
Hum. No meu tempo a gente chamava isso de "ora, decida-se".
> E as coisas ficavam melhores?
...Ficavam prontas. Melhores, não sei.
Continue aí. Vou resmungar para o outro lado.
`,
tomate: `
== cha: Fuga da feira
Mago, hoje eu vou contar a história da minha fuga.
> Nunca soube que você tinha fugido.
Toda estrela tem um passado. O meu custava cinco reais o quilo.
> Você estava à venda?
Numa banca, entre o chuchu e a abobrinha. A luz era péssima.
Uma senhora chegou, me pegou e... apertou. A minha bochecha.
> Que horror. E você?
Olhei nos olhos dela e sussurrei: "Hoje não, meu amor."
> O que ela fez?
Gritou, me jogou para cima e desmaiou no quiabo.
> E você caiu onde?
Num chapéu de palha. Este chapéu! Rolei a ladeira inteira dentro dele.
> Sem ver nada?
Só via céu, chão, céu, chão. Pensei: se eu sobreviver, nunca mais tiro este chapéu.
> E parou onde?
Aqui. No seu portão. Você abriu e disse: "Está com fome?"
> Lembro! E você quase desmaiou.
*Era a pior pergunta possível para um tomate!
> Eu estava oferecendo, não pedindo.
Hoje eu sei. Foi a primeira vez que me ofereceram um prato vazio.

== cha: A entrevista
Vamos fazer de conta que eu tenho um programa de entrevistas.
> Está bem. Quem é o convidado?
Você. Mas não me ofusque. Primeira pergunta: por que esse chapéu tão pontudo?
> Para as ideias escorrerem até a ponta e não saírem todas de uma vez.
Poético. Segunda: já chorou por causa de uma cebola?
> Já.
Eu também. Namoramos dois verões.
> Sinto muito. O que houve?
Ela tinha muitas camadas e eu sou de uma pele só. Próxima pergunta!
> Pode fazer.
Se a sua casa pegasse fogo, o que você salvaria primeiro?
> Quem estivesse dentro.
E depois?
> O caderno de receitas e a poltrona.
*Ele nem piscou, senhoras e senhores! Última: o que você vê quando olha para mim?
> Um amigo que chega fazendo barulho para ninguém perceber que é gentil.
...Cortem. Preciso de um minuto. E de um lencinho.

== cha: O retrato
Fui posar para um pintor famoso.
> Que honra! E como foi?
Ele pediu para eu ficar parado ao lado de uma garrafa e de um pão.
> Isso se chama natureza-morta.
*MORTA! Foi o que eu disse! Levantei na mesma hora!
> É só o nome do tipo de quadro.
Nome é destino, mago. A pera ao meu lado já nem respondia.
> E ele terminou o quadro?
Terminou sem mim. Pôs uma maçã no meu lugar. Uma maçã!
> E você viu como ficou?
Fui à exposição disfarçado de caqui.
> E então?
Todos olhavam para a maçã. Aí uma menina disse: "Mãe, parece que está faltando alguém ali."
> Ela sentiu a sua falta.
Sem nunca ter me visto. Mago, isso é que é presença.
> Quer que eu pinte o seu retrato?
Quero. Mas de pé, vivo, e com vento no lenço.
> Você não usa lenço.
Então temos muito trabalho pela frente.

== cha: A Noite do Grande Vento, contada pelo tomate
Preciso falar da Noite do Grande Vento. A minha tragédia.
> A noite em que o Almirante sumiu?
O pato? O pato foi um detalhe. Eu perdi o meu chapéu!
> É verdade. Ele voou bem no começo.
Subiu girando, lindo, dourado. Parecia que o sol tinha pedido demissão.
> E você foi atrás?
Eu rolei atrás. É o meu jeito de correr. Rolei pela horta gritando o nome dele.
> O chapéu tem nome?
Fernando.
No escuro, vi o Fernando parado, no alto, na cabeça de um vulto de braços abertos!
> O espantalho.
*Eu não sabia! E ainda chegou a raposa e atacou o vulto! Com o Fernando em cima!
> E o que você fez?
Me joguei no meio e gritei: "Leve a mim, mas poupe a palha!"
> Isso foi muito corajoso.
Foi, não foi? Aí caí sentado num repolho e perdi a pose.
> Mas recuperou o chapéu.
Sim. Só que o espantalho ficou com uma cara tão triste...
> Por isso ele usa um igual hoje?
Mandei fazer. Ninguém merece ficar sem um Fernando.

== noite: Medo de escuro
Mago, deixa a luzinha acesa enquanto eu estiver aqui?
> Claro. Você tem medo do escuro?
Medo é uma palavra forte. Eu tenho discordâncias com o escuro.
> Que tipo de discordância?
Lá na geladeira era assim. A porta fechava e a gente não sabia quem estava do lado.
> Você já morou numa geladeira?
Três noites. Tinha um limão que contava histórias de terror.
> Qual foi a pior?
"O Liquidificador". Não me peça detalhes.
> E como você conseguia dormir?
Um brócolis velho cantava baixinho. Ele dizia que toda porta abre de manhã.
> E abria?
Abria. E vinha aquela luz enorme, e todo mundo suspirava junto.
> Esta casa não tem porta de geladeira. Pode ficar tranquilo.
Eu sei. Mas canta alguma coisa? Baixinho, estilo brócolis.
> Hmm, hmm, hmmm...
Desafinado. Perfeito.

== pocao: O tomate e o caldeirão
Mago, eu e esse caldeirão precisamos conversar.
> Ele só ferve. Não guarda mágoa.
Ele me olha. Está vendo? Fez uma bolha na minha direção.
> Bolhas vão para todos os lados.
O meu primo Rodolfo confiou numa panela. Hoje ele é uma lembrança com orégano.
> Eu nunca poria você aqui dentro.
Nem um pouquinho? Nem se faltasse cor?
> Uso beterraba.
*A Beatriz? Ela sabe disso?
> Ela me vende a tinta. É um negócio dela.
Que mulher. Sempre foi mais esperta que eu.
> Quer jogar um ingrediente? Assim vocês fazem as pazes.
Posso? Está bem. Lá vai... uma folhinha. Com carinho.
> Viu? Ele até mudou de cor.
Corou. Tenho esse efeito.

== pocao: Poção de coragem
Existe poção para falar em público?
> Você tem vergonha? Você?
Chama-se nervosismo de estrela. Vou recitar na festa da colheita.
> O que você vai recitar?
Um poema meu. "Ode ao Regador".
> Quer ensaiar aqui?
"Ó regador, que choras por mim, sem que eu precise pedir..."
> Continue.
"...tu te esvazias, eu fico de pé. Que nome se dá a isso?"
> É lindo. De verdade.
Sério? Não está me poupando?
> Se quiser, eu ponho a poção num frasquinho e você leva no bolso.
E ela funciona?
> Só de estar no bolso.
Você acabou de me dar um frasco de água, não foi?
> Para um tomate, existe coisa melhor?

== trabalho: O crítico de arte
O que você está fazendo? Posso dar palpite?
> Estou escolhendo cores.
*Vermelho.
> Eu nem disse para quê.
Não importa. Vermelho.
> É para um botão de cancelar.
Ah. Então... é uma honra e uma ofensa.
> E para o fundo, o que você sugere?
Bege. Discreto, elegante, me valoriza.
> Curioso. Foi o que me pediram.
Quem pediu tem bom gosto. Mande lembranças minhas.
> E menos texto na tela, também.
Concordo. Quem é bonito não precisa se explicar.
> Vou anotar essa.
Anote com a minha assinatura. Tem um tomatinho no "o".

== trabalho: Dia ruim
Hoje eu acordei com uma manchinha.
> Onde?
Aqui. Não olhe! Olhe. É grande?
> Mal dá para ver.
Então dá para ver!
> Eu também tenho as minhas. Olhe este código: três erros só nesta página.
E você não chora?
> Conserto um, depois o outro. Quando vejo, a página ficou boa.
E se aparecer mais um?
> Aparece sempre. Faz parte de estar vivo e de estar trabalhando.
Que frase bonita. É sua?
> É de um brócolis que você me apresentou.
*Aquele danado! Fazia sucesso e nem me contou!
> Já está melhor?
Já. Acho até que a manchinha me dá mistério.

== trabalho: O assistente
Decidi que hoje sou o seu assistente.
> Que surpresa boa. Por onde você quer começar?
Pela pausa.
> Mas nem começamos.
Então já estamos adiantados! Viu como eu sou eficiente?
> Pode ler esta lista para mim?
"Um: arrumar a margem." Que tédio. "Dois: testar no celular." Hum. "Três..." Não tem o meu nome!
> É uma lista de tarefas.
Ponha aí: "Quatro: elogiar o tomate."
> Pronto. Está escrito.
E então? Vai deixar pendente?
> Você é o melhor assistente vermelho que já tive.
Marque como feita. Viu? Uma tarefa por minuto. Imagine um dia inteiro comigo!
`,
goblin: `
== cha: A corrida contra o trem
Mago, já corri contra um trem. Quer ouvir? Vou contar rápido.
> Conte devagar, para variar.
Tá. Devagar. Era. Uma. Vez. Não dá, não consigo!
> Então no seu ritmo.
O trem saiu da estação e apitou pra mim. Eu entendi como desafio.
> Podia ser só um aviso.
Podia! Mas eu já tava correndo! Passei o vagão três, o dois, o um!
> Você passou o trem?
Passei! Aí olhei pra trás pra comemorar.
> E o que você viu?
Uma velhinha na janela me dando tchau. Dei tchau também. Fiquei dando tchau.
> E o trem?
Foi embora. Eu parei pra dar tchau e perdi a corrida.
> Ficou triste?
Fiquei até ela jogar uma bala pela janela. De hortelã.
> Então valeu a pena perder.
*Foi a melhor derrota da minha vida! Todo dia eu passo lá na mesma hora.
> Para correr?
Não. Pra dar tchau. Mas não conta pra ninguém que eu fico parado.

== cha: Vinte perguntas
Vamos brincar de perguntas? Eu faço, você responde sem pensar!
> Sem pensar é difícil para mim.
Vai! Doce ou salgado?
> Doce.
Subir ou descer?
> Subir. A vista é melhor.
Chuva ou sol?
> Chuva, se eu estiver em casa.
Passado ou futuro?
> Hum...
*Pensou! Tá proibido pensar!
> Agora é a minha vez. Por que você corre tanto?
Porque é legal.
> Sem pensar!
Porque se eu paro, fica quieto. E se fica quieto, eu escuto que tô sozinho.
...Ih. Saiu sem querer.
> Foi uma boa resposta. A melhor de hoje.
Aqui não fica quieto. Tem o fogo, tem a chaleira, tem você mexendo o chá.
> Então pare aqui sempre que quiser.
Tá. Vou ficar mais três minutos. Quatro. Cinco! Recorde!

== cha: O carteiro da montanha
Eu já fui carteiro! Durante um dia inteiro!
> O que aconteceu no fim desse dia?
Acabaram as cartas. Entreguei todas as do mês.
> Todas?
Menos uma. Era pra uma casa lá no alto, na neve. Ninguém ia lá fazia anos.
> E você foi.
Claro! Subi, escorreguei, subi, briguei com um bode, subi de novo.
> Com um bode?
Ele tava no caminho. Ele achava que eu é que tava. Os dois tinham razão.
> E quem morava lá em cima?
Um velhinho. Abriu a carta e ficou quieto um tempão. Eu quase explodi de curiosidade!
> O que dizia?
"Desculpa a demora. Sim, eu quero ser seu amigo." Era de quarenta anos atrás!
> Quarenta! E a pessoa que escreveu?
Morava na casa do lado do correio! Eu tinha passado por ela de manhã!
> E o que você fez?
*Desci, peguei ela no colo e subi tudo de novo! O bode até saiu da frente!
> Essa é a melhor história de correio que já ouvi.
Eles jogam dominó toda terça. Eu não jogo, demora demais.

== cha: A Noite do Grande Vento, contada pelo duende
Na Noite do Grande Vento eu dei quarenta e sete voltas na casa!
> Quarenta e sete? Para quê?
Pra buscar fogo! O lampião do portão apagou e você falou: "Alguém traga uma brasa!"
> E você trouxe na primeira volta?
Trouxe! Aí o vento apagou. Aí eu voltei. Aí apagou de novo.
> Quarenta e sete vezes.
Na volta vinte eu já sabia o nome de todos os cachorros da rua.
> E como você resolveu?
Na quarenta e seis eu passei pelo gnomo, que tava segurando a porta. Ele gritou:
"Corre MENOS, criatura! É você que tá fazendo o vento que apaga!"
> Ele tinha razão?
*Tinha! Era eu! Eu corria tanto que apagava a minha própria brasa!
> E então?
Então eu vim andando. Um pé. Outro pé. Foi a coisa mais difícil que eu já fiz.
> E ela chegou acesa.
Chegou. Acendi o portão e todo mundo se achou. A raposa, o tomate, o sapo...
> Só faltava o pato.
É! Eu ia sair correndo atrás do pato. Mas aí eu já tava dormindo em pé.

== noite: Quando o duende para
Tá vendo aquele vaga-lume? Eu apostei corrida com ele.
> Quem ganhou?
Ele não sabia que era corrida. Então ganhou.
> E não quis revanche?
Eu ia pedir. Mas ele pousou no meu nariz.
> Dá para pousar bem aí.
É uma pista de pouso, né? Ele ficou lá, acendendo e apagando.
> E você ficou parado?
Fiquei. Uma hora inteira. Nem espirrei.
> Uma hora! E o que você pensou nesse tempo?
Que o mundo faz um barulhinho quando a gente para. Você já ouviu?
> Já. É por ele que eu fico na varanda.
Ah! Eu achava que você só tava com preguiça.
> Um pouco também.
Mago, posso ficar na varanda com você um dia? Prometo mexer só um pé.

== pocao: Ajudante relâmpago
Deixa eu ajudar! Deixa! Eu busco os ingredientes!
> Está bem. Preciso de um cogumelo azul.
*Pronto!
> Isto é uma pedra.
É azul!
> Vamos de novo. Um cogumelo. Azul. Atrás do poço.
Voltei! Trouxe três, e o balde do poço, e um sapo.
> Devolva o sapo, por favor.
Ele disse que já sabia que eu ia trazer ele.
> Claro que disse. Agora, a parte mais importante: mexer bem devagar.
Devagar quanto?
> Como quem embala um bebê.
Assim?
> Isso. Viu? Não derramou nada.
Mago... eu tô fazendo devagar. Alguém tá vendo isso? Alguém anota!

== pocao: A poção do tempo
Se você fizesse uma poção pra parar o tempo, eu ia poder correr no mundo todo parado!
> E o que você faria primeiro?
Dava uma volta na lua!
> E depois?
Depois eu arrumava o chapéu do tomate, que vive torto.
> Que gentil. E depois?
Punha um cobertor no gnomo. Fazia cócegas na raposa. Trocava o bolo do garfo por alface.
> Ele não perdoaria.
Aí eu ia voltar aqui pra te contar tudo.
> Mas eu estaria parado também.
Ah. É mesmo.
Então não faz essa poção não. Ia ser muito chato sem ninguém pra perguntar "e depois?".

== trabalho: O estagiário veloz
Mago, me dá uma tarefa! Qualquer uma!
> Conte quantos livros há na estante.
Cento e doze!
> Já? Tem certeza?
Não! Eu chutei! Foi rápido, né?
> Rápido e errado.
Mas RÁPIDO!
> Sabe o que é mais demorado do que fazer com calma?
Fazer com calma duas vezes?
> Fazer com pressa e ter que refazer.
Ooooh. Faz sentido. Vou contar de novo. Um... dois... três...
> Isso. Assim mesmo.
Quatro... mago, esse aqui é sobre o quê?
> Sobre uma viagem.
*Vou ler esse! Os outros que esperem! Quer dizer... quatro. Parei no quatro.

== trabalho: O alongamento
Mago, há quanto tempo a sua coluna tá em formato de vírgula?
> Desde hoje cedo.
Levanta! Vou ser o seu treinador. Primeiro: braços pro alto!
> Assim?
Mais! Pega aquela estrela!
> É uma teia de aranha.
Pega a teia! Agora gira o pescoço. Devagar, que nem coruja.
> Estalou alguma coisa.
Era pra estalar! Agora corre no lugar!
> Isso eu não faço.
Só três passinhos.
> Um, dois, três. Pronto.
*ELE CORREU! Eu vi! Todo mundo viu! O mago correu!
> Foram três passos.
É assim que começa. Amanhã, quatro. Ano que vem, o trem!

== trabalho: Para onde vai a pressa
O que acontece quando você termina?
> Aviso quem pediu, e a pessoa olha.
E depois?
> Às vezes ela gosta. Às vezes pede para mudar alguma coisa.
E você não fica com raiva?
> Não. É assim que a coisa fica do jeito dela.
Eu ia ficar com pressa de acabar logo.
> A pressa olha só para a chegada. Eu gosto do caminho também.
Eu gosto do caminho! Só que ele passa tão rápido...
> Quem passa rápido é você.
Uau.
Vou voltar pra casa andando hoje. Só pra ver o que tem lá.
> Depois me conte.
Vou contar tudo! Vai ter "e depois" até amanhã!
`,
raposa: `
== cha: O dragão que tossia
Sente-se, mago. Trago o relato da Serra do Dragão.
> Já estou sentado e com bolinhos.
Toda noite, um rugido fazia tremer a aldeia. O rei ofereceu ouro. Eu recusei.
> Por honra?
Pesava muito. Pedi só um mapa e um sanduíche.
Subi três dias. Na caverna, dois olhos do tamanho de luas se abriram.
> E você sacou a espada.
Saquei! E gritei: "Fera, renda-se!" E a fera respondeu... "Cof."
> Cof?
O dragão estava resfriado, mago. O rugido era tosse.
> Coitado! Há quanto tempo?
Quarenta anos. Ninguém nunca chegou perto o bastante para perguntar.
> E o que você fez?
Embainhei a espada, desci a serra e voltei com mel, limão e a minha capa.
> A sua capa?
Ele tinha frio no pescoço. Ficou pequena, parecia um lacinho.
> E esta que você está usando?
Foi ele que mandou fazer. Repare na barra: está um pouco chamuscada.
> Então a sua maior vitória foi sem luta.
A minha maior vitória, mago, foi ter ouvido o "cof".

== cha: O código da cavalaria
Mago, estou revendo o código da cavalaria. Preciso do seu conselho.
> Com prazer. Qual é a primeira regra?
"Nunca fugir."
> Nunca? Nem de uma abelha?
Hum. Vou anotar: "exceto abelhas".
> E a segunda?
"Defender os fracos."
> E quando o fraco for você?
Um cavaleiro não... isso não está previsto.
> Todo mundo tem um dia assim. O que o código diria a um amigo seu?
Que descansasse. Que eu ficaria de guarda na porta dele.
> Então escreva: "Nos dias ruins, deixar que guardem a sua porta."
E quem guardaria a minha?
> Eu. O gnomo, resmungando. O tomate, fazendo escândalo. O duende, dando voltas.
O sapo diria que já sabia. E o garfo guardaria a despensa.
> Está vendo? É um exército.
*Terceira regra! "Todo cavaleiro tem um exército, mesmo que ele seja ridículo!"
> Esse código está ficando muito bom.

== cha: O torneio de Pedra Alta
Já lhe contei do torneio de Pedra Alta?
> Aquele em que você ganhou o escudo?
Aquele em que eu perdi o escudo. A história é melhor.
Cheguei à final. Do outro lado estava o Cavaleiro de Ferro: dois metros, armadura preta, nenhuma palavra.
> Dava medo?
A plateia tremia. Eu também, mas com elegância.
Lutamos uma hora. No último golpe, o elmo dele caiu.
> E quem era?
Uma menina. Doze anos. De pé em cima de dois irmãos menores.
> Dentro da armadura?
Todos os três! O do meio fazia os braços. O prêmio era um saco de trigo, e a mãe deles estava doente.
> E o que você fez?
Tropecei.
> Você não tropeça.
Naquele dia tropecei muito. Três vezes. Caí de costas e gritei: "Que força descomunal!"
> E eles ganharam o trigo.
E o meu escudo, de quebra. Dizem que virou uma ótima bandeja.
> Você sente falta dele?
Um escudo serve para proteger alguém. Ele nunca trabalhou tão bem.

== cha: A Noite do Grande Vento, contada pela raposa
Vou lhe contar da Noite do Grande Vento, e peço discrição.
> Tem a minha palavra.
O lampião apagou. O pato Almirante estava desaparecido. Jurei encontrá-lo.
> E entrou na horta sozinha.
No escuro total. Então eu o vi: um gigante, braços abertos, chapéu largo. Imóvel.
> Hum. Continue.
Gritei: "Onde está o pato, patife?" E ele... não respondeu.
> Muito suspeito.
Foi o que pensei! Duelamos por meia hora. Ele não recuou um passo. Nunca vi tamanha bravura.
> E como terminou?
O duende chegou com a brasa e iluminou o rosto do inimigo.
> Era o espantalho.
Era o espantalho. Com o chapéu do tomate. E o tomate estava agarrado à minha perna, aos gritos.
> Alguém mais viu?
Todos, mago. Todos.
> E o que você disse a eles?
*"Parabéns, soldado! Você passou no teste!" E apertei a mão de palha.
> Que saída magnífica.
Hoje ele é o meu sargento. E é o único que nunca contou esta história a ninguém.

== noite: A guarda da madrugada
Mago, por que os heróis das histórias nunca têm saudade?
> Talvez tenham, e o contador é que não conta.
Então conte você, se um dia escrever a minha.
> De quem você tem saudade?
Da minha mestra. Uma texuga velha, cega de um olho. Ensinou-me a segurar a espada.
> Ela era severa?
Mandou-me varrer o pátio por um ano. Eu perguntava: "E a luta?" Ela dizia: "Você já está lutando."
> Contra quem?
Contra a preguiça de varrer. Só entendi muito depois.
> E ela viu você virar cavaleira?
Não. Mas naquele dia, antes de receber a capa, eu varri o salão inteiro.
> Ela teria gostado.
Teria dito que ficou um cisco no canto.
> Olhe só. Aquela estrela, sobre a chaminé, está piscando.
Só com um olho.
É ela, mago. Boa noite, mestra. Hoje eu varri tudo.

== pocao: Um juramento diante do caldeirão
Mago, essa poção tem inimigos?
> Só um: deixar ferver demais.
Então eu serei a sentinela da fervura!
> Ótimo. Quando a espuma subir até a borda, avise.
Está subindo.
> Ainda falta.
Está subindo com más intenções!
> Calma. Respire com ela.
Inspira... expira... Mago, ela desceu.
> Porque você não a atacou.
Quer dizer que posso vencer coisas apenas ficando calma?
> A maior parte delas.
Hum. Isso vai deixar a minha espada sem emprego.
> Ela pode cortar o pão.
*Às ordens! Em fatias iguais! Pela justiça!

== pocao: A pergunta da espada
Mago, você poderia encantar a minha espada?
> Com que feitiço?
Que ela nunca erre.
> Isso eu não aconselho.
Por quê? Seria invencível!
> Você ainda treinaria toda manhã?
Bem... não precisaria.
> Ainda conversaria antes de lutar?
...Talvez não.
> A sua espada erra, e por isso você pensa antes de usá-la.
Está dizendo que o defeito é a melhor parte?
> Estou dizendo que quem acerta é você.
Então encante outra coisa. A capa, que ela não prenda mais nas portas.
> Isso é urgente. Vou começar agora mesmo.

== trabalho: Estratégia de batalha
Mostre-me o campo de batalha, mago.
> É só uma lista com sete tarefas.
Sete inimigos! Qual é o mais perigoso?
> O terceiro. Venho fugindo dele desde cedo.
Então é por ele que se começa.
> Eu ia deixar para o fim.
E carregá-lo nas costas o dia inteiro? Um cavaleiro larga primeiro o peso maior.
> Você tem razão. Vamos a ele.
O que ele faz?
> Aparece um erro toda vez que eu aperto aqui.
Aperte de novo. Quero olhar nos olhos dele.
> Espere... eu escrevi uma letra trocada.
*VITÓRIA! O gigante era uma letrinha!
> Quase sempre é.
Quase sempre é um espantalho. Digo... enfim. Próximo!

== trabalho: O brasão do mago
Toda casa nobre tem um brasão. Qual é o seu?
> Nunca pensei nisso.
Pois eu pensei. No centro, uma xícara.
> Gostei. E em volta?
À esquerda, um caldeirão. À direita, um ponto de interrogação.
> Por que o ponto de interrogação?
Porque você sempre pergunta antes de responder. É a sua espada.
> E o lema?
"Primeiro, um chá."
> Perfeito. E quem fica embaixo, segurando o escudo?
De um lado, uma raposa heroica e belíssima. Do outro, um pato.
> O Almirante?
Ele exigiu. As negociações foram duras.
> Diga a ele que aceito.
Direi. Mas me faça um favor: ponha a raposa um pouquinho maior.

== trabalho: Quando pedir ajuda
Você está há muito tempo na mesma linha, mago.
> Não entendo por que não funciona.
Já pediu ajuda?
> Ainda não. Achei que eu devia conseguir sozinho.
Eu pensava assim. Passei dois dias presa numa ponte quebrada.
> E como saiu?
Uma velha passou e perguntou: "Por que não dá a volta?" Havia outra ponte a vinte passos.
> E você não tinha visto?
Eu estava ocupada demais sendo valente.
> Então vou perguntar. Raposa, o que você vê nesta linha?
Não entendo nada disso. Mas esta aqui termina com um risquinho, e aquela não.
> ...Falta o ponto e vírgula.
Era a outra ponte?
> Era a outra ponte. Obrigado, minha amiga.
`,
sapo: `
== cha: A bola de cristal emprestada
Preciso confessar algo sobre a minha bola de cristal.
> Estou ouvindo.
Ela não é de cristal. É de vidro. Croac.
> Muitas são.
E não é minha. Peguei emprestada de uma vidente, há sessenta anos.
> E não devolveu?
Eu a procurei. Mas ela é vidente. Sempre sabia que eu ia chegar e saía antes.
> Que situação! E por que ela fugia?
Foi o que perguntei à bola. Ela mostrou uma casa azul, à beira de um rio.
> E você foi até lá?
Fui. Na porta havia um bilhete: "Sapo, fique com ela. Eu já vi tudo que queria ver."
> E o que havia no resto da casa?
Uma cadeira virada para o rio. E ela, sentada, olhando a água de verdade.
> Então ela não tinha fugido de você.
Tinha fugido do futuro. Tomamos um chá. Ela não adivinhou nem o sabor.
> E parecia feliz?
Nunca vi ninguém tão surpreso com camomila.
> Por isso você quase não usa a bola?
Uso para apoiar o chapéu. Fica ótimo. Croac.

== cha: Três enigmas
Hoje eu trago três enigmas. Quem errar lava a louça.
> Aceito. Estou com as mangas arregaçadas.
O que quanto mais se tira, maior fica?
> O buraco.
Hum. Esse era o fácil. Segundo: o que anda pela casa inteira e dorme em pé, num canto?
> O duende?
*Quase! A vassoura. Mas eu aceito duende.
> Então está um a um. E o terceiro?
O que é seu, mas os outros usam mais do que você?
> Esse eu conheço. O meu nome.
Correto. E quando foi a última vez que alguém o disse com carinho?
> Isso ainda é o enigma?
É a parte que ninguém responde de primeira. Croac.
> Foi hoje. No portão. Você gritou lá de fora.
Eu gritei "as estrelas me trouxeram".
> Mas era o meu nome que você queria dizer.
...Os astros se calam. Você venceu.
> Lavamos juntos?
Você lava. Eu prevejo onde vão os pratos.

== cha: O príncipe que virou sapo
Você sabe que me confundem com um príncipe.
> Por causa da história do beijo?
Uma princesa veio ao brejo. Olhou para mim e suspirou: "É você?"
> E o que você respondeu?
"Depende. Quem está perguntando?" Croac.
Ela explicou que procurava um príncipe enfeitiçado, para casar no sábado.
> Com tanta pressa?
Os convites já estavam na rua. Perguntei: "E você quer se casar?"
> E ela?
Ficou calada um bom tempo. Disse que ninguém tinha feito essa pergunta.
> E afinal, ela queria?
Queria estudar os astros. Sentou-se numa pedra e passou a noite apontando estrelas.
> E o casamento?
No sábado houve festa, mas de despedida. Ela foi morar num observatório.
> E o beijo?
Deu-me um na testa. Eu continuei sapo.
> Decepcionado?
Aliviado! Já pensou, eu, de meia-calça?
> E ela escreve para você?
Toda primavera. Deu o meu nome a um cometa. Ele passa e faz... croac.

== cha: A Noite do Grande Vento, contada pelo sapo
Falemos da Noite do Grande Vento. Eu a previ.
> O gnomo diz que você avisou depois que começou.
Detalhes. Uma profecia atrasada ainda é uma profecia.
> E onde você estava quando o lampião apagou?
No lago. E vi o que ninguém viu.
> O pato?
O Almirante saiu da água, sacudiu as penas e marchou para dentro da casa. Muito digno.
> Você sabia onde ele estava o tempo todo?
Sabia. Croac.
> E não contou a ninguém?
Tentei. O gnomo gritava com a porta. O tomate gritava por um tal Fernando.
A raposa gritava com o jardim. E o duende só me ouvia por meio segundo de cada vez.
> Você podia ter gritado também.
Refleti sobre isso. Já havia gente demais gritando.
> E o que você fez?
Sentei no meio da tempestade e esperei que alguém ficasse quieto para ouvir.
> E quem ficou?
O garfo. Parou para mastigar. Eu disse: "Cesto de pão." Ele correu.
> Então foi você quem salvou o pato.
O pato não corria perigo, mago. Quem precisava ser encontrado eram vocês.

== noite: O tamanho do céu
Mago, qual é o tamanho do céu?
> Maior do que qualquer medida que eu tenha.
Do fundo do poço, ele é do tamanho de uma moeda.
> Você já morou num poço?
Nos primeiros anos. Eu achava que conhecia o céu inteiro. Croac.
> E quando saiu?
Fiquei tonto. Quis voltar. Era céu demais para um sapo só.
> E o que fez você ficar?
Vi outro sapo, também tonto, olhando para o mesmo lado.
> E isso ajudou?
O céu continuou enorme. Mas passou a ser enorme para dois.
> Ainda sinto essa tontura quando começo algo novo.
Todos sentem. Os que dizem que não ainda estão no poço.
> Vou me lembrar disso amanhã cedo.
Eu sei. Eu vi. Você vai anotar no lugar errado e achar em março.

== pocao: A poção da verdade
Essa é a famosa poção da verdade?
> É. Só preciso testar. Quer provar uma gota?
Um sapo sábio não teme a verdade. Glup.
> Como se sente?
Normal. Croac. As minhas profecias são quase todas sobre o tempo.
> Está funcionando.
Eu digo "os astros revelam" quando não faço ideia. O meu cajado foi comprado numa feira.
> Tudo bem, meu amigo.
*Eu tenho medo de mosca grande! Por que eu não paro de falar?
> Passa em um minuto. Quer que eu tome também, para ficar justo?
Quero.
> Pronto. Às vezes eu não sei a resposta e fico mexendo o caldeirão para ganhar tempo.
Eu desconfiava.
> E gosto muito quando você aparece.
Isso eu já tinha previsto. Esse, juro, eu previ de verdade.

== pocao: Diálogo com o vapor
Silêncio. O vapor está falando.
> O que ele diz?
"Mmmmsss."
> E isso significa...?
Pode ser "grande mudança" ou "abaixe o fogo".
> Vou abaixar o fogo, por garantia.
Sábio. Quase toda profecia melhora com o fogo mais baixo.
> Sapo, como você aprendeu a ler sinais?
Errando. Uma vez vi três corvos e anunciei uma desgraça.
> E o que aconteceu?
Uma festa. Eles eram os músicos. Croac.
> E você não perdeu a fama?
Disse que a desgraça era o violino. Todos concordaram.
> O vapor mudou de som.
Agora ele diz: "Está pronto, e o sapo merece uma colherada de geleia."
> Ele disse tudo isso?
O vapor é muito resumido. Eu traduzo.

== trabalho: O oráculo do erro
Mago, vejo uma sombra na sua tela.
> É uma mensagem de erro.
O que ela diz?
> "Não definido".
Que profundo. Quem de nós está definido? Croac.
> É só uma palavra que eu usei antes de explicar o que era.
Fazemos isso o tempo todo. "Amor". "Depois". "Já estou chegando".
> E como você resolveria?
Eu voltaria ao começo e diria o que a coisa é, antes de pedir algo a ela.
> É exatamente isso que se faz.
Então o computador é um filósofo impaciente.
> E muito literal.
Os piores são. Consertou?
> Consertei. Sumiu.
Nada some, mago. Só passa a ficar definido. Croac.

== trabalho: O conselho da pedra
Conheço uma pedra que é a melhor conselheira do vale.
> O que ela diz?
Nada. Por isso.
> E as pessoas vão até ela?
Todos os dias. Contam o problema inteiro, do começo ao fim.
> E a pedra calada.
No meio da explicação, elas param, dizem "ah!" e vão embora felizes.
> Conheço um truque assim. Eu explico o problema para um patinho.
O Almirante sabe disso?
> Ele cobra em pão.
Então explique para mim. Prometo ser tão inútil quanto uma pedra.
> Está bem. Eu pego a lista, separo por data, e depois... ah!
Croac.
> A data está vindo ao contrário!
Não precisa agradecer. A pedra também nunca aceita.

== trabalho: O fim das coisas
Como você sabe que uma obra terminou?
> Boa pergunta. Quando faz o que devia fazer e não sobra nada para tirar.
E se alguém quiser acrescentar?
> Aí começou outra obra.
O gnomo diz que nada fica pronto. O duende diz que tudo já devia estar.
> E o que diz o sapo?
Que o lago nunca terminou, e mesmo assim todo mundo nada nele.
> Então dá para usar uma coisa enquanto ela cresce.
Como esta casa. Ontem não havia segundo andar. Croac.
> E amanhã, o que vai haver?
Quer que eu consulte os astros?
> Não. Prefiro esperar o próximo pedido.
Bela resposta. É a primeira vez que alguém recusa o futuro de graça.
`,
garfo: `
== cha: O bolo perdido de Montefofo
Mago, senta que lá vem aventura. E passa o açúcar.
> Aqui está. Conte.
Existe uma cidade embaixo da terra chamada Montefofo. Lá fizeram o maior bolo do mundo.
> De que sabor?
Ninguém lembra! Por isso eu fui. Dava pra sentir o cheiro num mapa velho.
> E como era o caminho?
Primeiro, a Ponte de Biscoito. Regra: não comer a ponte.
> E você resistiu?
Resisti até a metade. Aí ela ficou mais curta.
> Garfo!
*Pulei! Caí no Rio de Calda! Nadei de boca aberta, que é o meu estilo!
> E chegou à cidade?
Cheguei. Tudo vazio. No meio da praça, o bolo. Do tamanho desta casa. E duro que nem pedra.
> Que tristeza.
Aí apareceu uma velhinha e disse: "Fizeram tão grande que ninguém quis cortar. Ficaram só olhando."
> E ele estragou.
Estragou de tanto ser especial. Eu sentei e chorei. De óculos embaçado e tudo.
> E o que você aprendeu?
Que bolo é pra comer no dia. E com gente junto.
> Então corte mais um pedaço. E um para mim.
Por isso eu gosto de você, mago. Você não fica só olhando.

== cha: O julgamento do garfo
Mago, preciso de um advogado. Sumiu um bolinho da raposa.
> E foi você?
Eu me declaro... com fome.
> Isso não é uma defesa. Onde você estava na hora do crime?
Perto do bolinho.
> A que distância?
Mastigável.
> Alguma testemunha?
O bolinho. Mas ele não pode mais falar.
> Você sabe que isso piora a situação.
Eu ia só cheirar! Aí o cheiro entrou. E o bolinho veio atrás.
> E como a raposa ficou?
Quieta. Não gritou nem puxou a espada. Disse que tinha guardado pra dividir comigo.
> Ai.
É. Desceu quadrado, mago. O primeiro bolinho da minha vida que desceu quadrado.
> E a sentença, qual você acha justa?
Fazer uma fornada pra ela. Com as minhas mãos. Sem provar a massa.
> Sem provar nada? Você consegue?
*Consigo! Já fiz! Tá aqui no potinho! Provei só uma vez! Duas!
> O tribunal está comovido. Vá entregar antes que vire três.

== cha: Perguntas de sobremesa
Se você fosse uma comida, que comida seria?
> Acho que uma sopa. Quente, demorada, com um pouco de tudo.
Boa. Eu seria um pão de queijo.
> Por quê?
Porque ninguém fica triste quando chega um pão de queijo.
> E o gnomo?
Rapadura. Dura que só, mas doce se tiver paciência.
> E o tomate?
Ele mandou dizer que não participa dessa brincadeira.
> Justo. E a raposa?
Pimenta com mel. O sapo é chá de folha que ninguém conhece.
> E o duende?
Pipoca! Já saiu da panela faz tempo!
> Você entende muito das pessoas, Garfo.
Eu presto atenção no que elas repetem. Quem repete o prato tá contando alguma coisa.
> E o que eu repito?
Você sempre põe uma xícara a mais na mesa. Antes de saber se vem alguém.
> ...É verdade. Nunca tinha reparado.
Eu reparei. É por isso que eu venho.

== cha: A Noite do Grande Vento, contada pelo goblin do garfo
Todo mundo fala da Noite do Grande Vento, mas quem achou o pato fui eu.
> Conte. Sem pular a parte da despensa.
Tava tudo escuro. Todo mundo gritando. Eu pensei: "Nesta crise, alguém tem que cuidar da comida."
> Que nobreza.
Entrei na despensa tateando. Achei o queijo. Achei a geleia. Fiz um inventário. Com a boca.
> E então?
O sapo tava na porta, molhado, me olhando. Ele falou só duas palavras: "Cesto de pão."
> E você foi procurar o pato?
Eu fui procurar o PÃO! Enfiei a mão no cesto e o pão fez "quac".
> E o que você pensou?
*Que era o melhor pão do mundo! Pão que fala!
> Mas era o Almirante.
Dormindo. Quentinho. Com farelo no bico. Ele tinha comido o pão francês inteiro.
> E você não ficou bravo?
Fiquei uns três segundos. Aí ele encostou a cabeça na minha mão.
> E você?
Eu tava com muita fome, mago. Mas fiquei ali parado, a noite toda, pra não acordar ele.
> Você nunca me contou essa parte.
Não conta pra ninguém. Eu tenho uma fama a zelar.

== noite: A sopa da madrugada
Tá acordado? Eu ouvi a sua barriga lá do portão.
> Tem certeza de que não era a sua?
Elas tavam conversando.
> Acho que dá tempo de uma sopa. Você corta e eu mexo.
Batata em cubo ou em rodela?
> O que você prefere?
A minha mãe fazia em estrelinha. Dizia que era pra gente jantar o céu.
> Então em estrelinha.
Demora mais.
> Temos a noite inteira.
Mago, por que comida de madrugada é mais gostosa?
> Porque ninguém está com pressa de ir a lugar nenhum.
Uma vez éramos sete em volta da panela. Só tinha uma colher.
> E como vocês faziam?
Rodava. Ninguém pegava duas vezes seguidas. Nunca vi uma sopa durar tanto.
> Hoje temos duas colheres.
Posso pedir uma coisa? Vamos usar uma só. Só hoje.

== pocao: O degustador oficial
Todo grande cozinheiro tem um degustador. Oi. Sou eu.
> Isto é uma poção, Garfo. Tem efeito.
Qual efeito?
> Quem bebe fala rimando.
Rimando? Imagina, que besteira... Já provei da frigideira.
> Era do caldeirão.
Ai, meu coração!
> Eu avisei.
Mago, me ajuda, por favor... tem algum bolo sem sabor?
> Você está pedindo bolo sem sabor?
Não era isso que eu queria! A rima manda na poesia!
> Passa em meia hora. Quer um pão enquanto espera?
*Quero dois, e uma pera!
> Está ficando bom nisso.
Vou embora se for preciso... mas levo junto este guiso.

== pocao: O ingrediente que faltava
Tá faltando alguma coisa nessa panela.
> Segui a receita à risca.
Receita é que nem mapa. Mostra a estrada, não mostra a fome.
> Que bonito! Onde você ouviu isso?
Na barriga. Deixa eu cheirar... Hum. Tem raiz, tem flor, tem pó de estrela.
> Tudo certo, então.
Tem todo mundo e ninguém se conhece. Falta apresentar.
> Como se apresentam ingredientes?
Devagar. Primeiro a raiz, que é tímida. Depois a flor. O pó por último, que ele é exibido.
> Eu joguei tudo de uma vez.
Então agora é a festa. Mexe com carinho que eles se entendem.
> Está mudando de cor!
Viu? Já tão dançando.
> Garfo, você seria um grande mago.
Magia não enche barriga. Mas obrigado.

== trabalho: O lanche estratégico
Vim fiscalizar. Quando foi a sua última refeição?
> Tomei um café de manhã.
Café não é refeição. Café é uma promessa.
> Preciso terminar isto antes.
Tá vendo este garfo? Ele é a balança da justiça. De um lado, o trabalho.
> E do outro?
Do outro, nada. Tá vazio. Olha como fica torto.
> E o que você propõe?
Um sanduíche. Três mordidas. Entre uma e outra você aperta as suas teclinhas.
> E se cair farelo no teclado?
Eu sou especialista em farelo. Deixa comigo.
> Está bem. Uma mordida.
*Ele comeu! Ele comeu! Olha a cor voltando!
> Garfo... de repente entendi o que estava errado aqui.
Não era o código, mago. Era fome. Quase tudo é.

== trabalho: A receita do programa
Isso aí que você escreve é receita?
> É bem parecido. Uma lista de passos, na ordem certa.
Então tem ingrediente?
> Tem. Aqui em cima eu digo o que vai usar.
E tem fogo?
> Tem esta parte que repete até ficar pronto.
Que nem mexer brigadeiro!
> Igualzinho. E se eu esquecer de dizer quando parar...
Queima!
> Queima. O computador fica mexendo para sempre.
Coitado. Com o braço doendo.
> E no fim eu provo, para ver se deu certo.
*VOCÊ PROVA? Isso é o meu trabalho! Me contrata!
> Pode provar este botão. Aperte.
Hum. Faz "clique". Meio seco. Mas tá no ponto.

== trabalho: Uma pergunta séria de boca cheia
Mago, por que você ajuda todo mundo?
> Porque gosto de ver a cara das pessoas quando a coisa funciona.
E não cansa?
> Às vezes. Aí eu sento na poltrona e fecho os olhos.
Eu ajudo também. Do meu jeito.
> Eu sei. Quem deixou aquela cesta na porta do gnomo, no inverno?
Que cesta? Não sei de cesta nenhuma.
> Tinha uma mordida no pão.
...Ele tava quase inteiro.
> O gnomo achou que tinha sido eu.
Deixa ele achar. Se souber que fui eu, vai querer agradecer. Vai ser horrível pros dois.
> Seu segredo está seguro.
Agora esquece isso e come. Eu fiz pensando em... ninguém. Fiz sobrando.
`
};

export const HISTORIAS = {};
for (const nome in TEXTO) { const o = HISTORIAS[nome] = {}; for (const b of TEXTO[nome].split(/^== /m).slice(1)) { const [t, ...f] = b.trim().split('\n'), i = t.indexOf(':'); (o[t.slice(0, i)] ||= []).push(Object.assign(f.map(x => x.trim().replace(/^([>*])\s+/, '$1')).filter(Boolean), { titulo: t.slice(i + 1).trim() })); } }

/* Evolução por cientistas: 25 cientistas, 4 descobertas cada, guiada pelos dias da Rotina com pelo menos duas obrigações (estudar, academia, ler).
   [arquivo, nome, vida, cor, [[agora você…, quando, a descoberta, curiosidade] x4]] */
export const CIENT=[
['hipocrates','Hipócrates','c. 460–370 a.C.','#3E6FB0',[
 ['aprendeu a observar o doente','século V a.C.','Você passou a anotar sinais, evolução e desfecho de cada doença, em vez de adivinhar.','Segundo o biógrafo Sorano, seu pai, Heráclides, também era médico.'],
 ['separou a doença da superstição','século V a.C.','Doenças têm causa natural, não são castigo dos deuses.','O texto "Da doença sagrada", ligado à sua escola, trata da epilepsia como uma doença igual às outras.'],
 ['criou a teoria dos quatro humores','século V a.C.','Sangue, fleuma, bile amarela e bile negra: a saúde seria o equilíbrio entre os quatro.','A ideia estava errada, mas guiou a medicina por séculos.'],
 ['deixou o juramento dos médicos','Grécia antiga','Seu nome virou símbolo da ética na medicina.','Os estudiosos de hoje acham que o juramento não foi escrito por ele.']]],
['arquimedes','Arquimedes','c. 287–212 a.C.','#A63D40',[
 ['cercou o número pi','século III a.C.','Com polígonos de 96 lados, você mostrou que pi fica entre 3,1408 e 3,1428.','Seu pai, Fídias, era astrônomo.'],
 ['descobriu o empuxo','século III a.C.','Todo corpo mergulhado recebe para cima uma força igual ao peso do líquido que desloca.','A história do "Eureca!" foi contada por Vitrúvio cerca de dois séculos depois. Pode ser só lenda.'],
 ['provou a lei da alavanca','século III a.C.','Uma força pequena, longe do apoio, move um peso enorme.','É dele a frase famosa: com um ponto de apoio, moveria a Terra.'],
 ['uniu a esfera e o cilindro','século III a.C.','A esfera ocupa dois terços do cilindro que a envolve.','Você gostou tanto dessa descoberta que pediu as duas formas no seu túmulo. Cícero contou que o visitou.']]],
['avicena','Avicena','c. 980–1037','#1F7A80',[
 ['começou o Cânone da Medicina','início do século XI','Você decidiu organizar em uma só obra tudo o que se sabia de medicina.','A escrita começou em Gorganj, passou por Rey e terminou em Hamadã.'],
 ['reuniu o saber de vários povos','início do século XI','Medicina grega, persa, chinesa e indiana foram parar no mesmo livro.','Aos 17 anos, você já era médico do governante Nuh II, em Bucara.'],
 ['terminou o Cânone da Medicina','1025','São cinco livros, dos princípios do corpo aos remédios compostos.','Além de médico, você foi vizir, um cargo alto de governo.'],
 ['ensinou medicina por séculos','a partir do século XII','Traduzido para o latim em Toledo, seu livro virou texto das escolas da Europa.','O Cânone foi usado como livro-texto na Europa até o século XVIII.']]],
['leonardo','Leonardo da Vinci','1452–1519','#9C3548',[
 ['virou aprendiz em Florença','década de 1460','Na oficina de Verrocchio, você aprendeu a pintar e a observar a natureza.','Você escrevia da direita para a esquerda, em letra espelhada.'],
 ['desenhou máquinas de voar','por volta de 1505','Do voo dos pássaros saíram asas que batem e uma máquina de rotor giratório.','Seu caderno sobre o assunto se chama Códice sobre o voo dos pássaros.'],
 ['desenhou o corpo por dentro','1510–1511','Músculos, ossos e coração saíram do seu lápis com precisão inédita.','Ao longo da vida, você dissecou cerca de 30 corpos.'],
 ['pintou a Mona Lisa','início do século XVI','Ciência da luz e da anatomia no sorriso mais famoso do mundo.','Você passou os três últimos anos na França, a convite do rei Francisco I.']]],
['galileu','Galileu Galilei','1564–1642','#B0562A',[
 ['percebeu o ritmo do pêndulo','por volta de 1581','O vaivém parecia durar o mesmo tempo, fosse largo ou curto.','Você era estudante de medicina e comparou o balanço de um lustre com o próprio pulso.'],
 ['mediu a queda dos corpos','por volta de 1600','Com rampas, você deixou a queda lenta o bastante para ser medida.','Seu pai queria um filho médico, porque médicos ganhavam mais que matemáticos.'],
 ['descobriu as luas de Júpiter','janeiro de 1610','Quatro luas girando em torno de Júpiter: nem tudo girava em torno da Terra.','Você as chamou de estrelas Mediceias, em homenagem a um futuro patrono.'],
 ['defendeu que a Terra se move','1633','A Inquisição condenou você por defender o Sol no centro.','Em 1992, o papa João Paulo II reconheceu o erro da condenação.']]],
['newton','Isaac Newton','1642–1727','#7A3B2E',[
 ['separou a luz em cores','1666','O prisma mostrou que a luz branca é a mistura de todas as cores.','Suas pesquisas sobre a luz só viraram livro em 1704.'],
 ['construiu o telescópio de espelho','1668','No lugar da lente, um espelho: a imagem ficou mais nítida.','O primeiro tinha cerca de 20 centímetros. O espelho foi polido por você.'],
 ['descobriu a gravitação universal','1687','A mesma força que derruba a maçã segura a Lua no céu.','A maçã existiu, segundo amigos seus. Só não caiu na sua cabeça.'],
 ['virou guardião da Casa da Moeda','1696','Você reformou o dinheiro inglês e perseguiu falsificadores.','Para juntar provas, você se disfarçava e frequentava tavernas.']]],
['lavoisier','Antoine Lavoisier','1743–1794','#2F62B0',[
 ['explicou o fogo','1778','Queimar é combinar com um gás do ar, que você chamou de oxigênio.','Até então, muita gente achava que o fogo soltava uma substância chamada flogisto.'],
 ['provou que a massa se conserva','década de 1780','A matéria muda de forma, mas o total pesa sempre o mesmo.','Seu segredo era pesar tudo com muita precisão, antes e depois.'],
 ['descobriu que respirar é queimar','1782–1783','O corpo gasta oxigênio e solta calor, como uma vela lenta. Aqui nasce o estudo da energia dos alimentos.','A prova veio de um porquinho-da-índia dentro de um calorímetro de gelo.'],
 ['organizou os elementos','1789','Seu tratado listou 33 substâncias que ninguém conseguia dividir.','Marie-Anne, sua esposa, traduzia os textos e desenhou os aparelhos do livro.']]],
['ada','Ada Lovelace','1815–1852','#7A4F9E',[
 ['planejou uma máquina de voar','1828','Aos 12 anos, você estudou o corpo das aves para calcular o tamanho das asas.','Você até deu nome ao livro que ia escrever: Flyology.'],
 ['conheceu as máquinas de Babbage','1833','Aos 17 anos, você viu engrenagens que faziam contas sozinhas.','Babbage chamava você de Encantadora dos Números.'],
 ['escreveu o primeiro programa','1843','Suas notas ensinavam a máquina a calcular os números de Bernoulli.','É considerado por muitos o primeiro programa de computador publicado.'],
 ['imaginou o computador com música','1843','Você viu que a máquina poderia lidar com mais do que números.','A linguagem de programação Ada tem esse nome por sua causa.']]],
['darwin','Charles Darwin','1809–1882','#4F7A46',[
 ['embarcou no Beagle','1831','Uma viagem de quase cinco anos ao redor do mundo.','O navio parou em Salvador e no Rio. Você se encantou com a mata e se revoltou com a escravidão.'],
 ['trouxe as aves de Galápagos','1837','Cada ilha tinha aves parecidas, mas diferentes entre si.','Você achou que eram melros e outros pássaros. Foi John Gould quem viu que eram tentilhões.'],
 ['publicou A Origem das Espécies','1859','A seleção natural explicou a variedade da vida.','Os 1.250 exemplares da primeira edição foram todos pedidos no lançamento.'],
 ['estudou as minhocas','1881','Elas revolvem a terra e ajudam a formar o solo.','Foi o tema do seu último livro, depois de décadas de observação.']]],
['nightingale','Florence Nightingale','1820–1910','#3B6E73',[
 ['escolheu a enfermagem','1850','Em Kaiserswerth, na Alemanha, você viu como cuidar com método.','Seu nome vem da cidade onde nasceu: Florença.'],
 ['levou a lâmpada à guerra','1854','Com 38 enfermeiras, você partiu para cuidar dos feridos da Crimeia.','As rondas noturnas renderam o apelido de Dama da Lâmpada.'],
 ['transformou mortes em gráfico','década de 1850','Seu diagrama em rosa mostrou de que os soldados morriam.','Em 1859, você foi a primeira mulher da Sociedade Real de Estatística.'],
 ['abriu a escola de enfermagem','1860','No Hospital St. Thomas, em Londres, a enfermagem virou profissão.','Seu livro Notas sobre Enfermagem tem capítulos sobre a comida do doente. E 12 de maio, seu aniversário, é o Dia Internacional da Enfermagem.']]],
['mendel','Gregor Mendel','1822–1884','#6B5B3A',[
 ['entrou no mosteiro','1843','Em Brno, você encontrou tempo, livros e uma horta.','Você foi reprovado duas vezes na prova oral para professor.'],
 ['cultivou milhares de ervilhas','1856–1863','Cor, forma e altura: você cruzou plantas e contou tudo.','Foram cerca de 28 mil plantas em sete anos.'],
 ['descobriu as leis da herança','1866','Uma característica pode sumir em uma geração e voltar na outra, na conta de 3 para 1.','As palavras dominante e recessivo, nesse sentido, são suas.'],
 ['esperou o mundo entender','1900','Três cientistas chegaram aos seus resultados mais de 30 anos depois.','Você também criava abelhas e estudava o clima.']]],
['pasteur','Louis Pasteur','1822–1895','#35527A',[
 ['viu que moléculas têm lado','1848','Dois cristais iguais, mas espelhados, desviavam a luz para lados opostos.','Quando jovem, você fazia retratos em pastel da família e dos vizinhos.'],
 ['derrubou a geração espontânea','década de 1860','No frasco de pescoço de cisne, o caldo só estraga se a poeira entrar.','Você também levou frascos às montanhas, onde o ar tem menos poeira.'],
 ['criou a pasteurização','década de 1860','Um aquecimento controlado impede que os micróbios estraguem a bebida.','Hoje lembramos do leite, mas tudo começou com vinho e cerveja.'],
 ['venceu a raiva','6 de julho de 1885','Sua vacina salvou Joseph Meister, de 9 anos, mordido por um cão raivoso.','Foram 13 doses em 11 dias. Antes, a vacina tinha sido testada em 50 cães.']]],
['mendeleev','Dmitri Mendeleev','1834–1907','#5A6B8C',[
 ['cruzou a Rússia para estudar','1850','Sua mãe levou você até São Petersburgo para conseguir uma vaga.','Você era o caçula de uma família enorme. A mãe sustentava a casa com uma fábrica de vidro.'],
 ['organizou a tabela periódica','6 de março de 1869','Em ordem de peso, os elementos repetiam propriedades.','Conta-se que você viu a tabela pronta em um sonho.'],
 ['previu elementos desconhecidos','1871','Você deixou espaços vazios e descreveu o que caberia neles.','Gálio, escândio e germânio foram achados depois, bem parecidos com a sua previsão.'],
 ['cuidou dos pesos e medidas','1893','Você dirigiu o órgão russo de pesos e medidas até o fim da vida.','O elemento 101 se chama mendelévio em sua homenagem.']]],
['tesla','Nikola Tesla','1856–1943','#2F7FA8',[
 ['imaginou o campo que gira','1882','Correntes em ritmos diferentes criam um campo magnético giratório.','Você trabalhava em uma companhia telefônica, em Budapeste.'],
 ['fez a corrente alternada mover motores','1888','Seu motor não soltava faíscas e quase não pedia manutenção.','A Westinghouse comprou o direito de usar suas patentes e espalhou o sistema.'],
 ['criou a bobina de Tesla','1891','Ela gera tensões altíssimas e raios de laboratório.','No mesmo ano, você virou cidadão dos Estados Unidos.'],
 ['comandou um barco pelo rádio','1898','O público de Nova York viu um barquinho obedecer sem nenhum fio.','Você alimentava os pombos do parque todos os dias e gastou uma fortuna cuidando de uma pomba branca.']]],
['curie','Marie Curie','1867–1934','#3E7C59',[
 ['estudou em segredo','década de 1880','Em Varsóvia, mulheres não entravam na universidade. Você foi para uma clandestina.','Era a Universidade Volante. Em 1891, você seguiu para Paris.'],
 ['descobriu os raios da radiação','1898','A energia vinha do próprio átomo de urânio, e não de uma reação.','A palavra radioatividade foi criada por você e Pierre.'],
 ['descobriu o polônio e o rádio','1898','Dois elementos novos, escondidos em um minério chamado pechblenda.','Polônio homenageia a Polônia. Seus papéis ainda são radioativos e ficam em caixas de chumbo.'],
 ['levou o raio X à guerra','Primeira Guerra Mundial','Carros com raio X ajudavam a achar balas e fraturas perto do campo de batalha.','Eles ganharam o apelido de pequenas Curies. Você é a única pessoa com Nobel em duas ciências: Física e Química.']]],
['oswaldo','Oswaldo Cruz','1872–1917','#2F6B4F',[
 ['entrou em medicina aos 15 anos','1887','No Rio de Janeiro, você se encantou pelos micróbios.','Sua tese, de 1892, já falava dos micróbios levados pela água.'],
 ['aprendeu a fazer soros em Paris','fim do século XIX','No Instituto Pasteur, você estudou micróbios, soros e defesas do corpo.','De volta, ajudou a investigar a peste bubônica em Santos.'],
 ['combateu a febre amarela no Rio','1903','Brigadas foram de casa em casa atrás dos focos de mosquito.','A campanha irritou muita gente. Em 1904, a vacina obrigatória contra a varíola acabou em revolta.'],
 ['conquistou o ouro em Berlim','1907','O saneamento do Rio foi premiado em um congresso internacional.','O instituto que você dirigiu hoje faz parte da Fiocruz.']]],
['chagas','Carlos Chagas','1878–1934','#7A6336',[
 ['controlou a malária em Itatinga','1905','A doença atingia a maioria dos trabalhadores de uma companhia de docas.','Antes, você tinha recusado um cargo no instituto para trabalhar como clínico.'],
 ['encontrou o parasita no barbeiro','1908','Dentro do inseto que picava à noite havia um parasita desconhecido.','Seu laboratório era um vagão de trem, em Lassance, Minas Gerais.'],
 ['descreveu a doença por inteiro','abril de 1909','Parasita, inseto, hospedeiro e doença: tudo descoberto pela mesma pessoa.','A primeira paciente foi Berenice, de 2 anos. O parasita, Trypanosoma cruzi, homenageia Oswaldo Cruz.'],
 ['assumiu o Instituto Oswaldo Cruz','1917','Você ficou no lugar do mestre três dias depois da morte dele.','Você foi indicado duas vezes ao Nobel, em 1913 e 1921.']]],
['einstein','Albert Einstein','1879–1955','#85573D',[
 ['pensou no escritório de patentes','1902','De dia, você avaliava invenções. No resto do tempo, repensava a física.','Aos 5 anos, uma bússola dada pelo pai despertou sua curiosidade.'],
 ['escreveu E = mc²','1905','Massa e energia são a mesma coisa em formas diferentes.','Foi seu ano milagroso: quatro artigos que mudaram a física.'],
 ['curvou o espaço e o tempo','1915','A gravidade é a curva que a massa faz no espaço.','A prova veio de um eclipse, em 1919, observado também em Sobral, no Ceará.'],
 ['recebeu o Nobel de Física','1921','O prêmio foi pelo efeito fotoelétrico, e não pela relatividade.','Em 1952, você recebeu o convite para ser presidente de Israel e recusou.']]],
['funk','Casimir Funk','1884–1967','#B0641E',[
 ['virou doutor aos 20 anos','1904','Você saiu de Varsóvia e se formou em química em Berna, na Suíça.','No começo da carreira, você passou pelo Instituto Pasteur.'],
 ['procurou a cura no farelo de arroz','1911','Quem comia arroz integral adoecia menos de beribéri. A resposta estava na casca.','A pista veio de um artigo do médico Christiaan Eijkman.'],
 ['criou a palavra vitamina','1912','Veio de vital amine, amina essencial à vida.','Depois se viu que nem toda vitamina é uma amina, mas o nome ficou.'],
 ['ligou doença à falta de nutriente','1912','Beribéri, escorbuto, pelagra e raquitismo: para cada um, faltaria uma vitamina.','Essa ideia mudou a nutrição: a doença também pode vir do que falta no prato.']]],
['fleming','Alexander Fleming','1881–1955','#3F68C4',[
 ['viu o antisséptico falhar','Primeira Guerra Mundial','Em feridas profundas, ele matava as defesas do corpo e poupava as bactérias.','Você soprava o próprio vidro para montar os experimentos.'],
 ['descobriu a lisozima','1922','Uma enzima das secreções do corpo que destrói bactérias.','Ela apareceu quando você pôs muco do próprio nariz em uma placa.'],
 ['descobriu a penicilina','setembro de 1928','Na volta das férias, um mofo tinha matado as bactérias em volta dele.','Antes do nome penicilina, você a chamava de suco de mofo.'],
 ['ganhou o Nobel e fez um alerta','1945','O prêmio foi dividido com Florey e Chain, que transformaram a descoberta em remédio.','Você já avisava: dose baixa ou tratamento curto cria bactérias resistentes.']]],
['josue','Josué de Castro','1908–1973','#2E7A4A',[
 ['investigou a mesa do operário','década de 1930','No Recife, você ligou a falta de comida à produtividade e à doença.','Esse inquérito foi uma das bases do salário mínimo.'],
 ['levou comida ao trabalhador','a partir de 1940','Você ajudou a implantar os primeiros restaurantes populares do país.','Você também fundou o Instituto de Nutrição da atual UFRJ.'],
 ['publicou Geografia da Fome','1946','O mapa mostrou que a fome no Brasil era social, e não um azar do clima.','Você também escreveu sobre os mangues e os caranguejos do Recife.'],
 ['levou a luta à FAO','década de 1950','Você presidiu o conselho da agência da ONU para a alimentação.','Você foi indicado várias vezes ao Nobel da Paz. Cassado em 1964, morreu no exílio, em Paris.']]],
['turing','Alan Turing','1912–1954','#1F6270',[
 ['imaginou a máquina universal','1936','Uma fita, uma cabeça de leitura e regras simples bastam para calcular qualquer algoritmo.','Todo computador de hoje segue essa ideia.'],
 ['ajudou a quebrar a Enigma','Segunda Guerra Mundial','Sua máquina, a bombe, acelerou a leitura das mensagens alemãs.','Em Bletchley Park, você prendia a caneca com corrente e pedalava de máscara de gás por causa da alergia.'],
 ['perguntou se máquinas pensam','1950','Se na conversa não dá para saber quem é a máquina, ela passou no teste.','Você criou um programa de xadrez antes de existir computador para rodá-lo.'],
 ['explicou as manchas dos animais','1952','Substâncias que se espalham e reagem podem formar pintas e listras.','Condenado por ser homossexual, você só recebeu o perdão oficial em 2013.']]],
['franklin','Rosalind Franklin','1920–1958','#8C3A5C',[
 ['mediu os poros do carvão','1945','Você mostrou por que certos carvões filtram gases melhor que outros.','A pesquisa ajudou nas máscaras de gás e virou seu doutorado.'],
 ['dominou o raio X em Paris','1947','Você aprendeu a ver a posição dos átomos pelo desvio dos raios.','Uma refugiada francesa, ex-aluna de Marie Curie, influenciou muito a sua carreira.'],
 ['revelou o DNA na Foto 51','1952','O X da imagem indicava uma hélice.','A foto foi tirada por Raymond Gosling, seu aluno, e mostrada a Watson sem a sua permissão.'],
 ['desvendou a forma dos vírus','década de 1950','Você mapeou o vírus do mosaico do tabaco.','Seu colega Aaron Klug continuou o trabalho e ganhou o Nobel em 1982.']]],
['johnson','Katherine Johnson','1918–2020','#A0651F',[
 ['terminou a faculdade aos 18 anos','1937','Matemática e francês, com distinção máxima.','Você entrou na escola secundária aos 10 anos.'],
 ['virou computadora humana','1953','Na agência que viraria a NASA, as contas eram feitas por pessoas.','Você entrava em reuniões onde nenhuma mulher tinha ido e dizia que ali era o seu lugar.'],
 ['conferiu a órbita de John Glenn','1962','Antes de voar, ele pediu que você checasse os números do computador.','Glenn foi o primeiro americano a dar a volta na Terra.'],
 ['ajudou a chegar à Lua','1969','Seus cálculos entraram na trajetória da Apollo 11.','Sua história está no filme Estrelas Além do Tempo, de 2016.']]],
['hawking','Stephen Hawking','1942–2018','#25344F',[
 ['desafiou o diagnóstico','1963','Aos 21 anos, os médicos deram dois anos de vida. Você viveu mais de 50.','Você seguiu no doutorado e estudou o começo do universo.'],
 ['mostrou que buracos negros brilham','1974','Eles soltam radiação e podem desaparecer aos poucos.','Quanto menor o buraco negro, mais quente ele é.'],
 ['publicou Uma Breve História do Tempo','1988','O universo explicado para quem não é físico.','Avisaram que cada equação cortaria os leitores pela metade. Você deixou só uma: E = mc².'],
 ['flutuou sem gravidade','2007','Um avião especial tirou você da cadeira por alguns instantes.','Em 2009, você deu uma festa para viajantes do tempo e só avisou depois. Ninguém apareceu.']]]
];
const N=CIENT.length*4;
/* dia em que cada nível abre: o primeiro cientista sobe todo dia, os três seguintes a cada 2 dias e os demais a cada 3 */
export const LIMIAR=[];{let d=1;for(let i=0;i<N;i++){if(i)d+=i<4?1:i<16?2:3;LIMIAR.push(d)}}
const nivelDe=p=>{let i=-1;while(i+1<N&&LIMIAR[i+1]<=p)i++;return i};
/* soma os dias cumpridos (pelo menos duas obrigações); um dia sem cumprir volta ao primeiro nível do cientista atual.
   base={d,p,m,s}: o que já estava conquistado até o dia d, gravado quando uma meta que contava é apagada. fechado: o último dia já acabou */
export const evolucao=({datas,hoje,mais,base,fechado})=>{
 const ds=new Set(datas);let pri=[...ds].sort()[0],p=0,m=0;
 if(base&&base.d){p=base.p;m=base.m;pri=mais(base.d,1)}
 if(pri)for(let d=pri;d<=hoje;d=mais(d,1)){if(ds.has(d)){p++;m=Math.max(m,p)}else if((fechado||d!==hoje)&&p){const i=nivelDe(p);p=LIMIAR[i-i%4]}}
 const i=nivelDe(p);return{pontos:p,i,max:nivelDe(m),pico:m,falta:i+1<N?LIMIAR[i+1]-p:0}};
const V='?v=95',de=i=>{const c=CIENT[i>>2];return{id:c[0],nome:c[1],vida:c[2],cor:c[3],n:i%4,frase:c[4][i%4][0],ano:c[4][i%4][1],fez:c[4][i%4][2],curio:c[4][i%4][3]}};
export{de as CIENTISTA};
const dias=n=>n===1?'1 dia':n+' dias';
/* o cientista com os poderes: 12 quadros + piscada na horizontal, 4 níveis na vertical (o poder cresce a cada nível) */
export const poder=(i,cl='')=>{const c=de(i);return`<span class="cie-po ${cl}" style="--n:${c.n};background-image:url(img/cientistas/poder/${c.id}.png${V})" aria-hidden="true"></span>`};
export const boneco=(i,cl='')=>{const c=de(i);return`<span class="cie-px ${cl}" style="--n:${c.n};background-image:url(img/cientistas/${c.id}.png${V})" aria-hidden="true"></span>`};

export function criaCientistas({esc}){
 let d=null,ev=null,volta=null;
 const pontos=(i,at)=>`<span class="cie-niv" role="img" aria-label="Descoberta ${at+1} de 4">${[0,1,2,3].map(k=>`<i class="${k<=at?'on':''}"></i>`).join('')}</span>`;
 const porc=e=>{const a=e.i<0?0:LIMIAR[e.i];return e.i+1<N?Math.round((e.pontos-a)/(LIMIAR[e.i+1]-a)*100):100};
 /* nível no topo do menu lateral */
 const cracha=e=>{ev=e;const c=e.i<0?null:de(e.i),pc=porc(e);return`<button type="button" class="lat-n" data-cie="${c?e.i:'lista'}" style="--cie:${c?c.cor:'#8D97A0'}" title="${c?'Ver curiosidades':'Ver os cientistas'}">${boneco(c?e.i:0,c?'':'sombra')}<span class="lat-nt"><b>Nível ${e.i+1}</b><span>${c?esc(c.nome):'Quem é?'}</span></span><span class="lat-b" role="img" aria-label="${pc}% até o próximo nível"><i style="width:${pc}%"></i></span></button>`};
 /* faixa no topo da Rotina. r={seq, feitas:[[nome,link,feito]x3], dias7:[[feito,hoje]x7]} */
 const faixa=(e,r)=>{ev=e;const ini=e.i<0,c=de(ini?0:e.i),px=e.i+1<N?de(e.i+1):null,pc=porc(e),n=r.feitas.filter(f=>f[2]).length;
  return`<section class="evo" style="--cie:${c.cor}" aria-label="Evolução da rotina">
   ${ini?`<span class="cie-cena">${boneco(0,'sombra')}</span>`:`<button type="button" class="cie-cena" data-cie="${e.i}" aria-label="Ver curiosidades de ${esc(c.nome)}">${poder(e.i)}</button>`}
   <div class="evo-t"><b>${ini?'Quem é?':esc(c.nome)}</b>${ini?'':`<span class="evo-nv">Nível ${e.i+1}${pontos(e.i,c.n)}</span>`}<p>${ini?'Cumpra duas obrigações hoje para descobrir.':`Agora você ${esc(c.frase)}.`}</p>
    ${ini?'':`<span class="cie-barra" role="img" aria-label="${pc}% até o próximo nível"><i style="width:${Math.max(4,pc)}%"></i></span><span class="fx-d">${px?`${e.falta===1?'Falta':'Faltam'} ${dias(e.falta)} para ${px.n?'a próxima descoberta':'virar '+esc(px.nome)}`:'Você chegou ao último cientista'}</span>`}
    <button type="button" class="evo-l" data-cie="lista">Ver todos</button></div>
   <div class="evo-s"><div class="evo-n"><span class="fx-k">Sequência</span><b>${dias(r.seq)}</b><span class="est-7" role="img" aria-label="Últimos 7 dias: ${r.dias7.filter(d=>d[0]).length} cumpridos">${r.dias7.map(([f,h])=>`<i class="${f?'on':''}${h?' hj':''}"></i>`).join('')}</span></div>
    <div class="evo-o"><span class="fx-d">${n>=2?'Dia cumprido':`Hoje: ${n} de 2`}</span><div>${r.feitas.map(([t,h,f])=>`<a href="#${h}" class="${f?'on':''}">${f?'<i aria-hidden="true">✓</i>':''}${t}${f?'<span class="sr"> feito</span>':''}</a>`).join('')}</div></div></div></section>`};
 const caixa=()=>{if(!d){d=document.createElement('dialog');d.className='cie-dlg';d.setAttribute('aria-labelledby','cieT');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d)return d.close();const b=e.target.closest('button');if(!b)return;if(b.dataset.ciefecha!==undefined)return d.close();if(b.dataset.cie)abre(b.dataset.cie,b.closest('.cie-lista')?'lista':volta)});d.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const b=d.querySelector(e.key==='ArrowRight'?'.cie-prox':'.cie-ant');if(b&&!b.disabled){e.preventDefault();b.click()}}})}
  if(!d.open)d.showModal();return d};
 const nivel=(i,novo)=>{const c=de(i),troca=novo&&!c.n&&i>0;
  caixa().innerHTML=`<article class="cie-nivel${novo?' novo':''}" style="--cie:${c.cor}"><button type="button" class="cie-x" data-ciefecha aria-label="Fechar">×</button>
   <div class="cie-palco">${novo?'<span class="cie-luz" aria-hidden="true"></span>':''}${poder(i,'g')}</div>
   <div class="cie-corpo"><p class="cie-sub">${novo?(troca||!i?'Novo cientista!':'Você evoluiu!'):esc(c.vida)}</p><h3 id="cieT" tabindex="-1">${esc(c.nome)}, agora você ${esc(c.frase)}</h3>${pontos(i,c.n)}
   <div class="cie-cards"><section><h4>${esc(c.ano)}</h4><p>${esc(c.fez)}</p></section><section><h4>Curiosidade</h4><p>${esc(c.curio)}</p></section></div>
   <div class="cie-nav"><button type="button" class="btn cie-ant" data-cie="${i-1}" ${i?'':'disabled'} aria-label="Descoberta anterior">←</button>${novo?'<button type="button" class="btn hot" data-ciefecha>Continuar</button>':'<button type="button" class="btn" data-cie="lista">Ver todos</button>'}<button type="button" class="btn cie-prox" data-cie="${i+1}" ${i<ev.max?'':'disabled'} aria-label="Próxima descoberta">→</button></div></div></article>`;
  d.scrollTop=0;d.querySelector('#cieT').focus({preventScroll:true})};
 const lista=()=>{const m=ev.max,qt=m<0?0:(m>>2)+1;
  caixa().innerHTML=`<article class="cie-lista"><button type="button" class="cie-x" data-ciefecha aria-label="Fechar">×</button><h3 id="cieT" tabindex="-1">Cientistas</h3><p class="cie-sub">${qt} de ${CIENT.length}. Conta o dia com pelo menos duas obrigações: estudar, academia ou ler. Se a sequência quebrar, você volta ao primeiro nível do cientista atual.</p>
   <ol>${CIENT.map((c,k)=>{const ab=k*4<=m,n=ab?Math.min(3,m-k*4):0,i=k*4+n,at=ev.i>=0&&ev.i>>2===k;return`<li class="${ab?'':'fech'}${at?' atual':''}" style="--cie:${c[3]}">${ab?`<button type="button" data-cie="${at?ev.i:i}">`:'<div>'}${boneco(at?ev.i:i,'p'+(ab?'':' sombra'))}<b>${esc(c[1])}</b>${ab?pontos(i,n):`<small>dia ${LIMIAR[k*4]}</small>`}${ab?'</button>':'</div>'}</li>`}).join('')}</ol></article>`;
  d.scrollTop=0;d.querySelector('#cieT').focus({preventScroll:true})};
 const abre=(q,de_)=>{volta=de_||null;if(q==='lista')return lista();const i=+q;if(i>=0&&i<=ev.max)nivel(i)};
 return{faixa,cracha,abre,subiu:e=>{ev=e;nivel(e.max,true)}};
}

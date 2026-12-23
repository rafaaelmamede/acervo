/* Missões da Casa: nas folgas do Claude, aventureiros pedem poções.
 * O jogador guia o mago pela casa (setas, WASD, alavanca ou toque no chão), colhe os ingredientes, prepara no caldeirão seguindo a receita e guarda no grimório.
 * Quando o Claude começa a trabalhar, a missão fica em pausa. O progresso fica só neste aparelho (localStorage).
 *
 * Para criar uma poção: acrescente um item em MISSOES. Receita, um passo por ponto e vírgula:
 *   (o último passo, encher o frasco, entra sozinho)
 *   moe X · poe X · fogo baixo|medio|alto · mexe N direita|esquerda · ponto TEXTO (tirar na hora certa) · palavra X
 * Todo ingrediente usado precisa estar em ITENS e em `leva` (com a quantidade).
 */

/* ---------- lugares e ingredientes (p: ponto na casa, em cubinhos; nv: andar) ---------- */
const LUGARES = { sala: 'Sala', cozinha: 'Cozinha', lab: 'Laboratório', quarto: 'Quarto', horta: 'Horta', lago: 'Lago', quintal: 'Quintal' };
const ITENS = {
  cogumelo: ['Cogumelo vermelho', 'lago', [-18, 28, 99], 'cogu', '#c23b3b', '#f3e8d2'],
  ninfeia: ['Flor do lago', 'lago', [-14, 24, 125], 'flor', '#f0a3cf', '#5fae4a'],
  pato: ['Pena de pato', 'lago', [-9, 29, 117], 'pena', '#f6f3ea', '#c9c3b4'],
  gaivota: ['Pena de gaivota', 'lago', [-47, 41, 61], 'pena', '#c3cbd8', '#7f8aa0'],
  agua: ['Água do poço', 'horta', [90, 31, 126], 'gota', '#58b4e8', '#d8f1ff'],
  flor: ['Flor da porta', 'horta', [86, 28, 109], 'flor', '#f6d35a', '#5fae4a'],
  abobora: ['Abóbora', 'horta', [128, 29, 113], 'abob', '#e8812b', '#5f8f3f'],
  repolho: ['Repolho', 'horta', [122, 27, 119], 'folha', '#8fce6a', '#4f9a3f'],
  cenoura: ['Cenoura', 'horta', [122, 28, 125], 'raiz', '#e8812b', '#5fae4a'],
  pimenta: ['Pimentinha', 'horta', [158, 28, 131], 'raiz', '#d9342b', '#4f9a3f'],
  palha: ['Palha dourada', 'quintal', [200, 27, 68], 'palha', '#e6b64e', '#b98a34'],
  fruto: ['Fruto da árvore torta', 'quintal', [212, 58, 31], 'fruta', '#b8304f', '#5a56a0'],
  brasa: ['Brasa da lareira', 'sala', [54, 33, 31], 'fogo', '#ff8a2b', '#ffd75e'],
  ferro: ['Limalha de ferro', 'sala', [87, 41, 82], 'po', '#7d86a0', '#c3ccd9'],
  folha: ['Folha da planta', 'sala', [48, 41, 74], 'folha', '#5fae4a', '#3f7a35'],
  cera: ['Cera de vela', 'sala', [61, 52, 27], 'vela', '#e9b86a', '#ff8a2b'],
  brilho: ['Brilho da bola de cristal', 'sala', [116, 45, 86], 'estrela', '#c9a9ff', '#9fd6ff'],
  cristal: ['Cristal roxo', 'lab', [30, 37, 74], 'gema', '#9d7bff', '#e0d3ff'],
  coruja: ['Pena de coruja', 'lab', [29, 49, 44], 'pena', '#8a6242', '#e8d3a8'],
  essencia: ['Essência lilás', 'lab', [10, 39, 79], 'frasco', '#b58cff', '#f3e8d2'],
  tempero: ['Especiarias', 'cozinha', [157, 48, 31], 'po', '#c4702d', '#f0b45e'],
  maca: ['Maçã', 'cozinha', [169, 42, 32], 'fruta', '#d23b3b', '#6d4a30'],
  queijo: ['Queijo', 'cozinha', [169, 40, 45], 'queijo', '#f4c84f', '#d99a2b'],
  pao: ['Pão', 'cozinha', [150, 41, 32], 'pao', '#c98a45', '#f0d6a0'],
  farinha: ['Farinha', 'cozinha', [178, 32, 82], 'po', '#efe6d2', '#ffffff'],
  luar: ['Luz da luneta', 'quarto', [110, 81, 97], 'lua', '#ffe9a0', '#b9c8ff'],
  pluma: ['Pluma do travesseiro', 'quarto', [122, 74, 61], 'pena', '#ffffff', '#cdd6ea']
};
/* desenhos de 8 × 8: a = cor principal, b = segunda cor, k = sombra */
const DESENHOS = {
  cogu: '..aaaa..|.abaaba.|aaaaaaaa|abaabaaa|..bbbb..|..bbkb..|..bbkb..|........', flor: '..aaaa..|.aakkaa.|.akaaka.|.aakkaa.|..aaaa..|...bb...|.bbbb...|...bbb..',
  pena: '......aa|....aaab|...aaba.|..aabaa.|..abaa..|.abaa...|.kb.....|k.......', gota: '...aa...|...aa...|..aaaa..|..aaaa..|.abaaaa.|.abaaaa.|.aabaak.|..aaak..',
  abob: '....bb..|...b....|.aakaka.|aakaakaa|aakaakaa|aakaakaa|.akaaka.|..aaaa..', folha: '.....aa.|...aaaab|..aaaba.|.aaabaa.|.aabaaa.|.abaaa..|.b......|b.......',
  raiz: '..b.b.b.|...bbb..|..aaaa..|..akaa..|...aaa..|...aka..|....a...|....a...', palha: 'a..a..a.|.a.a.a..|.aaaaa..|..kbk...|..aaa...|.aabaa..|.abaab..|aab.baa.',
  fruta: '....b...|...b....|.aa.aaa.|aaaaaaaa|abaaaaaa|aaaaaaak|.aaaaak.|..aakk..', fogo: '...a....|...aa...|.a.aaa..|.aaaaaa.|aaabbaaa|aabbbbaa|.abbbba.|..aaaa..',
  po: '........|...b....|..bab...|..aaab..|.abaaab.|.aaabaa.|aabaaaaa|kaaakaak', vela: '...b....|...bb...|...k....|..aaaa..|..aaka..|..aaaa..|..akaa..|.kkkkkk.',
  estrela: '...a....|...a....|..aba...|aabbbaa.|..aba...|...a....|...a..b.|......b.', gema: '...aa...|..abba..|.abaaka.|.abaaka.|.abaaka.|.aaaaka.|..aaka..|...ak...',
  frasco: '...kk...|...bb...|...bb...|..baab..|.baaaab.|.bababb.|.baaaab.|..bbbb..', queijo: '........|.....aa.|...aaaa.|.aaaaaa.|bbbbbbbb|aabaaaka|akaaabaa|aaaaaaaa',
  pao: '........|..aaaa..|.abaabaa|aabaabaa|aaaaaaaa|aaaaaaaa|kaaaaaak|.kkkkkk.', lua: '...aaa..|..aa....|.aa...b.|.aa.....|.aa.....|.aaa..a.|..aaaaa.|...aaa..',
  pocao: '..kkkk..|...bb...|...bb...|..baab..|.baaaab.|baaaabab|baaaaaab|.bbbbbb.'
};
const cache = {};
function icone(k, tam = 32) { // vira imagem uma vez só
  const [, , , d, a, b] = ITENS[k] || [0, 0, 0, 'pocao', k, '#8ea6bd'], id = d + a + b;
  if (!cache[id]) { const c = document.createElement('canvas'); c.width = c.height = 8; const g = c.getContext('2d'); DESENHOS[d].split('|').forEach((l, y) => [...l].forEach((q, x) => { if (q === '.') return; g.fillStyle = q === 'a' ? a : q === 'b' ? b : '#3a2f38'; g.fillRect(x, y, 1, 1); })); cache[id] = c.toDataURL(); }
  return `<img src="${cache[id]}" width="${tam}" height="${tam}" alt="" draggable="false">`;
}

/* ---------- quem pede ---------- */
const GENTE = {
  isolda: { nome: 'Isolda', quem: 'Cavaleira medieval', grito: ['Alto! Quem guarda este portão?', 'Venho em nome da Távola Torta!'], oi: ['Mestre mago, a minha espada precisa de um favor.', '>O favor é da espada ou seu?', 'Da espada. Eu só carrego.', '>Quem cuida das poções hoje é a pessoa do outro lado do vidro.'], obrigado: [['*Pela Távola Torta, que beleza!', '>Bom trabalho o de quem mexeu o caldeirão.', 'Vou contar esta história em três tavernas.']], tchau: ['Honra e boa estrada!', 'Ao galope! Assim que eu achar o cavalo.'] },
  vega: { nome: 'Vega', quem: 'Astronauta perdida', grito: ['Câmbio! Tem alguém nesse planetinha?', 'Pouso suave. Quase. Desculpa a cerca!'], oi: ['A minha nave parou aqui em cima. Vocês têm peças?', '>Temos cogumelos.', 'Serve. Já consertei motor com chiclete.', '>Então chame a pessoa certa. Está olhando para nós agora mesmo.'], obrigado: [['*Todos os sistemas verdes!', '>Verdes de bom ou verdes de enjoo?', 'De bom! Obrigada, equipe de terra.']], tchau: ['Câmbio, desligo. Mando um cartão de Saturno!', 'Contagem regressiva: três, dois... tchau!'] },
  barto: { nome: 'Bartô Engrenagem', quem: 'Inventor a vapor', grito: ['Cuidado! A mochila está sob pressão!', 'Boa tarde, bom vapor!'], oi: ['Mago, a minha invenção quase funciona.', '>O que ela faz?', 'Quase tudo. Falta uma poção para o resto.', '>Isso é com a pessoa ali fora. Eu só emprestei o caldeirão.'], obrigado: [['*Está girando! Está girando!', '>Era para girar?', 'Agora é!']], tchau: ['Até a próxima explosão controlada!', 'Vou soltando fumaça. É assim que eu ando.'] },
  mare: { nome: 'Capitã Maré', quem: 'Pirata dos sete mares', grito: ['Terra à vista! E é uma casa!', 'Ó de terra! Baixem a prancha!'], oi: ['Mago, troco um mapa por uma poção.', '>O mapa é do tesouro?', 'É do caminho até aqui.', '>Então fale com quem está no leme: a pessoa do outro lado.'], obrigado: [['*Com mil caravelas! Ficou perfeita!', '>O papagaio aprovou?', 'Ele pediu a receita. Eu disse que é segredo.']], tchau: ['Vento em popa, marujada!', 'Levanta âncora! Onde eu deixei o barco?'] },
  nilo: { nome: 'Nilo', quem: 'Explorador de ruínas', grito: ['Olá! Esta ruína está habitada?', 'Segui três mapas e um pato até aqui.'], oi: ['Mago, achei uma porta que não abre.', '>Tentou bater?', 'Bati. Responderam. Por isso vim buscar uma poção.', '>Sensato. Peça a quem está cuidando do caldeirão hoje.'], obrigado: [['*Isto vale mais que um sarcófago!', '>Você tem um sarcófago?', 'Tinha. Era de alguém.']], tchau: ['Se eu não voltar, sigam o pato!', 'De volta às escadas. São sempre escadas.'] },
  pix: { nome: 'Pix-9', quem: 'Robô do futuro', grito: ['Bip. Local encontrado: casa, século confuso.', 'Bip. Não sou uma torradeira. Aviso padrão.'], oi: ['Mago, no meu tempo não existem mais poções.', '>E o que existe?', 'Atualizações. Não têm gosto de nada.', '>Que tristeza. A pessoa aí fora resolve isso.'], obrigado: [['*Alegria detectada! Cem por cento!', '>E cabe mais?', 'Bip. Cento e um.']], tchau: ['Voltando para o ano 3021. Lá é terça-feira.', 'Bip. Saudade instalada com sucesso.'] }
};

/* ---------- as poções ---------- */
const MISSOES = [
  { id: 'antiferrugem', de: 'isolda', nome: 'Poção Antiferrugem', cor: '#8fc7e8', pede: 'A minha armadura range tanto que o dragão me ouviu do outro lado do morro. Preciso de silêncio.', leva: { ferro: 1, agua: 1, cera: 1 },
    passos: 'fogo baixo; poe agua; moe ferro; poe ferro; mexe 3 direita; poe cera; ponto a cera derreter' },
  { id: 'coragem', de: 'isolda', nome: 'Coragem de Bolso', cor: '#ff6a4a', pede: 'Tenho um torneio amanhã e os joelhos já estão tremendo. Um vidrinho de coragem, por favor.', leva: { pimenta: 1, brasa: 1, flor: 1, agua: 1 },
    passos: 'poe agua; fogo alto; poe brasa; moe pimenta; poe pimenta; mexe 4 esquerda; poe flor; palavra VALENTIA' },
  { id: 'cavalo', de: 'isolda', nome: 'Bálsamo do Cavalo Cansado', cor: '#f0b45e', pede: 'O Trovão carregou a mim, a armadura e um piano. Merece um agrado.', leva: { cenoura: 2, maca: 1, palha: 1, agua: 1 },
    passos: 'fogo medio; poe agua; moe cenoura; poe cenoura; poe maca; mexe 4 direita; poe palha; ponto cheirar a pasto; mexe 2 esquerda; poe cenoura' },
  { id: 'gravidade', de: 'vega', nome: 'Gravidade Engarrafada', cor: '#7a6cf0', pede: 'Na minha nave tudo flutua, até a sopa. Quero um pouco de chão num frasco.', leva: { ferro: 1, cristal: 1, agua: 1 },
    passos: 'poe agua; moe cristal; poe cristal; fogo medio; mexe 3 esquerda; poe ferro; ponto as bolhas caírem para baixo' },
  { id: 'cafe', de: 'vega', nome: 'Café de Supernova', cor: '#c47a35', pede: 'Faltam nove anos-luz para casa e eu já bocejei duas vezes. Preciso de algo bem forte.', leva: { brasa: 1, tempero: 1, luar: 1, agua: 1 },
    passos: 'poe agua; fogo alto; moe tempero; poe tempero; mexe 3 direita; poe brasa; ponto subir a espuma; fogo baixo; poe luar' },
  { id: 'tradutor', de: 'vega', nome: 'Tradutor Universal', cor: '#58d6b8', pede: 'Encontrei uns alienígenas simpáticos. Ou bravos. Não sei, não entendo nada do que dizem.', leva: { coruja: 1, essencia: 1, folha: 2, brilho: 1 },
    passos: 'fogo baixo; poe essencia; moe folha; poe folha; mexe 2 direita; mexe 2 esquerda; poe coruja; palavra BLORP; poe brilho; poe folha; ponto a poção dizer oi' },
  { id: 'vapor', de: 'barto', nome: 'Vapor Concentrado', cor: '#dfe9f0', pede: 'O meu balão só sobe até o segundo andar. Quero chegar ao terceiro!', leva: { agua: 2, brasa: 1, essencia: 1 },
    passos: 'poe agua; fogo alto; poe brasa; mexe 3 direita; poe agua; poe essencia; ponto o vapor assobiar' },
  { id: 'oleo', de: 'barto', nome: 'Óleo de Engrenagem Feliz', cor: '#e6a53a', pede: 'As minhas engrenagens estão emburradas. Uma delas parou de falar comigo.', leva: { cera: 1, abobora: 1, ferro: 1, flor: 1 },
    passos: 'fogo medio; moe abobora; poe abobora; poe cera; mexe 4 direita; moe ferro; poe ferro; palavra GIRAGIRA; poe flor' },
  { id: 'relampago', de: 'barto', nome: 'Relâmpago em Conserva', cor: '#f6e84a', pede: 'Vou acender a cidade inteira. Ou só a minha sobrancelha, como da última vez.', leva: { cristal: 2, gaivota: 1, pimenta: 1, agua: 1 },
    passos: 'poe agua; moe cristal; poe cristal; poe gaivota; fogo alto; mexe 5 esquerda; moe pimenta; poe pimenta; ponto estalar três vezes; fogo baixo; poe cristal' },
  { id: 'vento', de: 'mare', nome: 'Vento na Garrafa', cor: '#a7e0ef', pede: 'O mar está liso como sopa fria. Sem vento, sem aventura!', leva: { gaivota: 1, palha: 1, agua: 1 },
    passos: 'poe agua; fogo baixo; poe palha; mexe 4 direita; poe gaivota; palavra SOPRAVÊ; ponto a tampa tremer' },
  { id: 'enjoo', de: 'mare', nome: 'Antienjoo dos Sete Mares', cor: '#7fd68a', pede: 'Uma pirata que enjoa no mar. Se contar para alguém, vai para a prancha.', leva: { ninfeia: 1, fruto: 1, folha: 1, agua: 1 },
    passos: 'fogo baixo; poe agua; moe folha; poe folha; mexe 2 direita; moe fruto; poe fruto; mexe 2 direita; poe ninfeia; ponto parar de balançar' },
  { id: 'bussola', de: 'mare', nome: 'Bússola Líquida', cor: '#4a7fd8', pede: 'A minha bússola aponta sempre para a cozinha. Preciso de uma que ache o norte.', leva: { ferro: 2, luar: 1, pato: 1, agua: 1 },
    passos: 'poe agua; moe ferro; poe ferro; fogo medio; mexe 3 direita; poe pato; mexe 3 esquerda; poe luar; palavra NORTE; ponto a agulha parar; poe ferro' },
  { id: 'tumba', de: 'nilo', nome: 'Luz de Tumba', cor: '#b9ff7a', pede: 'Lá embaixo é escuro, e o meu lampião tem medo. Quero algo que brilhe sozinho.', leva: { cogumelo: 1, brilho: 1, cera: 1 },
    passos: 'fogo baixo; poe cera; moe cogumelo; poe cogumelo; mexe 3 esquerda; poe brilho; ponto brilhar no escuro' },
  { id: 'mumia', de: 'nilo', nome: 'Repelente de Múmia', cor: '#a8b84a', pede: 'Ela só quer conversar, mas faz isso há quatro mil anos e não sabe parar.', leva: { tempero: 1, queijo: 1, repolho: 1, agua: 1 },
    passos: 'poe agua; fogo alto; poe repolho; moe tempero; poe tempero; mexe 4 direita; poe queijo; ponto o cheiro ficar terrível' },
  { id: 'pedra', de: 'nilo', nome: 'Memória de Pedra', cor: '#c9b8a0', pede: 'As ruínas lembram de tudo. Eu esqueço onde pus o chapéu. Está na minha cabeça, não está?', leva: { cristal: 1, farinha: 1, folha: 1, coruja: 1, agua: 1 },
    passos: 'fogo medio; poe agua; poe farinha; mexe 3 direita; moe cristal; poe cristal; moe folha; poe folha; mexe 3 esquerda; poe coruja; palavra LEMBRADEMIM; ponto a pedra cochichar' },
  { id: 'sonho', de: 'pix', nome: 'Sonho Elétrico', cor: '#ff7fd0', pede: 'Bip. Quando desligo, não vejo nada. Humanos veem ovelhas. Quero ovelhas.', leva: { pluma: 1, brilho: 1, essencia: 1 },
    passos: 'fogo baixo; poe essencia; mexe 3 direita; poe pluma; poe brilho; palavra BÉÉÉ; ponto a poção bocejar' },
  { id: 'sabor', de: 'pix', nome: 'Sabor de Pão Quentinho', cor: '#f0c98a', pede: 'Bip. Li sobre pão. Quarenta mil páginas. Nenhuma explica o cheiro.', leva: { pao: 1, farinha: 1, queijo: 1, agua: 1 },
    passos: 'poe agua; fogo medio; poe farinha; mexe 4 direita; moe pao; poe pao; poe queijo; ponto a casa inteira cheirar' },
  { id: 'firewall', de: 'pix', nome: 'Firewall Líquido', cor: '#ff5a3a', pede: 'Bip. Um vírus me fez cantar por três dias. Preciso de proteção. E de silêncio.', leva: { brasa: 1, pimenta: 2, cristal: 1, agua: 1 },
    passos: 'poe agua; fogo alto; moe pimenta; poe pimenta; poe brasa; mexe 5 esquerda; moe cristal; poe cristal; palavra BLOQUEIO; poe pimenta; ponto a chama ficar azul' }
];
for (const m of MISSOES) m.P = m.passos.split(';').map(s => { const [t, a, ...r] = s.trim().split(' '); return t === 'mexe' ? { t, n: +a, lado: r[0] } : t === 'ponto' ? { t, x: [a, ...r].join(' ') } : { t, x: a }; }).concat({ t: 'frasco' });
const FOGOS = { baixo: 'Baixo', medio: 'Médio', alto: 'Alto' }, NIVEIS = [[0, 'Aprendiz'], [3, 'Ajudante de caldeirão'], [7, 'Alquimista'], [12, 'Mestre das poções'], [18, 'Grão-mestre']];
const nomeDe = k => ITENS[k][0];
const oQue = p => p.t === 'frasco' ? 'Encha o frasco' : p.t === 'poe' ? `Coloque ${artigo(p.x)}` : p.t === 'moe' ? `Moa ${artigo(p.x)}` : p.t === 'fogo' ? `Deixe o fogo ${FOGOS[p.x].toLowerCase()}` : p.t === 'mexe' ? `Mexa ${p.n} vezes para a ${p.lado}` : p.t === 'ponto' ? `Espere ${p.x} e tire do fogo` : `Diga “${p.x}”`;
const MASC = ['cogumelo', 'repolho', 'fruto', 'brilho', 'cristal', 'queijo', 'pao'];
function artigo(k) { const n = nomeDe(k), s = n[0].toLowerCase() + n.slice(1); return (k === 'tempero' ? 'as ' : MASC.includes(k) ? 'o ' : 'a ') + s; }
/* gesto de cada coleta; o que não está aqui é só pegar */
const JEITO = {
  agua: ['segura', 'Segure: puxar a água'], brasa: ['segura', 'Segure: apanhar a brasa'], essencia: ['segura', 'Segure: encher de essência'], luar: ['segura', 'Segure: guardar a luz'], brilho: ['segura', 'Segure: captar o brilho'],
  cenoura: ['puxa', 'Puxe a cenoura'], repolho: ['puxa', 'Puxe o repolho'], abobora: ['puxa', 'Puxe a abóbora'], pimenta: ['puxa', 'Puxe a pimentinha'], cogumelo: ['puxa', 'Puxe o cogumelo'], flor: ['puxa', 'Puxe a flor'], ninfeia: ['puxa', 'Puxe a flor do lago'], palha: ['puxa', 'Puxe a palha'], folha: ['puxa', 'Puxe a folha'], fruto: ['puxa', 'Puxe o fruto'],
  cera: ['esfrega', 'Raspe a cera'], ferro: ['esfrega', 'Raspe a limalha'], queijo: ['esfrega', 'Corte o queijo'], pao: ['esfrega', 'Corte o pão'], tempero: ['esfrega', 'Sacuda as especiarias'], farinha: ['esfrega', 'Sacuda a farinha'], cristal: ['bate', 'Quebre o cristal']
}, SINAL = { segura: '●', puxa: '↑', esfrega: '↔', bate: '×4' };
const FAIXA = { baixo: [22, 42], medio: [48, 68], alto: [74, 94] }, CALD = [-1.5, 37, 52.5];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const embaralha = L => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
const estrelas = n => `<span class="jg-e" role="img" aria-label="${n} de 3 estrelas">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;

/* ---------- o jogo ---------- */
export function criaJogo({ casa, entra, LS }) {
  const S = Object.assign({ feitas: {}, atual: null }, LS('jogo') || {}); if (S.atual && !MISSOES.some(m => m.id === S.atual.id)) S.atual = null;
  let raiz = null, tela = null, oferta = null, folga = true, recado = '', ruim = false, prog = 0, ponto = null, receita = null, ultimo = null, tic = 0; // tela: null, 'convite', 'missao', 'fim', 'grimorio' ou 'receita'
  const salva = () => LS('jogo', S), M = id => MISSOES.find(m => m.id === id), total = () => Object.keys(S.feitas).length, nivel = () => NIVEIS.filter(n => total() >= n[0]).pop()[1];
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const tem = () => { const a = S.atual, m = M(a.id); return Object.entries(m.leva).every(([k, n]) => (a.tem[k] || 0) >= n); };
  const escolhe = quem => { const L = MISSOES.filter(m => m.de === quem), n = L.filter(m => !S.feitas[m.id]); return (n[0] || L[Math.floor(Math.random() * L.length)]).id; };
  const alguem = () => { const L = Object.keys(GENTE), n = L.filter(q => MISSOES.some(m => m.de === q && !S.feitas[m.id])); const P = (n.length ? n : L).filter(q => q !== ultimo); const q = (P.length ? P : L)[Math.floor(Math.random() * (P.length || L.length))]; ultimo = q; return q; };
  const distrai = m => { const L = embaralha(Object.keys(ITENS).filter(k => !m.leva[k])), um = Object.keys(LUGARES).map(l => L.find(k => ITENS[k][1] === l)).filter(Boolean); return [...new Set([...um, ...L.slice(0, 5)])]; }; // coisas que também brilham, mas não entram na receita: pelo menos uma em cada lugar
  const jogando = () => tela === 'missao' && S.atual;

  /* o que a casa em 3D mostra: câmera, marcas dos ingredientes e cor do caldeirão */
  function cena() {
    const c = casa(); if (!c || !raiz) return; const a = S.atual, on = jogando() && folga;
    raiz.querySelector('.jg-marcas').innerHTML = ''; let L = [];
    const anda = on && a.fase !== 'preparo';
    if (anda) {
      const m = M(a.id), marca = (k, nome, ic, q) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'jg-marca'; b.dataset.j = 'anda:' + k; b.setAttribute('aria-label', 'Ir até: ' + nome); b.innerHTML = `<span>${ic}</span>`; raiz.querySelector('.jg-marcas').append(b); return { k, el: b, nv: 1, falta: true, ...q }; };
      if (a.fase === 'entrega') L = [marca('entrega', GENTE[m.de].nome, icone(m.cor, 24), { p: [64, 58, 62], vai: [76, 67], lugar: 'sala' })];
      else if (tem()) L = [marca('caldeirao', 'caldeirão', icone('#7dff9a', 24), { p: [-1.5, 46, 52.5], vai: [10, 54], lugar: 'lab' })];
      else { const falta = Object.keys(m.leva).filter(k => (a.tem[k] || 0) < m.leva[k]); L = [...a.outros.filter(k => !m.leva[k]), ...falta].map(k => marca(k, nomeDe(k), icone(k, 24), { p: ITENS[k][2], lugar: ITENS[k][1], nv: ITENS[k][1] === 'quarto' ? 2 : 1, falta: falta.includes(k) })); }
    }
    raiz.querySelector('.jg-ctl').hidden = !anda; if (!anda) { paraTudo(); perto(null); }
    c.marcas(L); c.guia(anda ? L : null); if (!anda) c.foco(on ? 'caldeirao' : null);
    if (on && a.fase === 'preparo') c.caldo(mistura(a, M(a.id)));
    mede();
  }
  /* guiar o mago: teclado, alavanca na tela ou toque no chão (este fica no casa3d.js) */
  const teclas = new Set(), alav = { id: null, x: 0, y: 0 }; let aqui = null;
  const TECLA = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] };
  const guiando = () => jogando() && folga && S.atual.fase !== 'preparo' && raiz && !document.querySelector('dialog[open]');
  function manda() { let x = alav.x, y = alav.y; for (const t of teclas) { x += TECLA[t][0]; y += TECLA[t][1]; } const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } casa()?.direcao(x, y); }
  function paraTudo() { teclas.clear(); alav.id = null; alav.x = alav.y = 0; const b = raiz?.querySelector('.jg-alav i'); if (b) b.style.transform = ''; casa()?.direcao(0, 0); }
  function perto(k) { // o que dá para fazer onde o mago está
    if (k !== aqui) { larga(); if (k && ruim && jogando()) avisa(''); } aqui = k; esf = 0; const b = raiz?.querySelector('.jg-col'); if (!b) return; b.hidden = !k; b.style.transform = ''; delete b.dataset.j; delete b.dataset.g; if (!k) return;
    const m = M(S.atual.id), [g, txt] = k === 'caldeirao' ? [null, 'Usar o caldeirão'] : k === 'entrega' ? [null, 'Entregar para ' + GENTE[m.de].nome] : JEITO[k] || [null, 'Coletar ' + nomeDe(k).toLowerCase()];
    if (g) b.dataset.g = 'col'; else b.dataset.j = k === 'caldeirao' ? 'prepara' : k === 'entrega' ? 'entrega' : 'pega:' + k;
    b.innerHTML = `<em></em><i>${icone(k === 'caldeirao' ? '#7dff9a' : k === 'entrega' ? m.cor : k, 24)}</i><span>${txt}</span>${g ? `<u class="${g}" aria-hidden="true">${SINAL[g]}</u>` : ''}`;
  }
  const avisa = (t, r = false) => { diz(t, r); const m = raiz?.querySelector('.jg-m'); if (m) { m.textContent = t; m.classList.toggle('ruim', r); } }; // muda o recado sem redesenhar o painel

  /* ---------- gestos: puxar, segurar, esfregar, bater, arrastar, girar ---------- */
  let ges = null, esf = 0, volta = 0, ang = 0, calor = 0, dentro = 0, nivelF = 0, baixou = false, relogio = 0, tTecla = -1e4, fagulha = 0; // ges: gesto em curso { t, id, el, x, y, ... }
  function larga() { if (!ges) return; ges.fant?.remove(); ges = null; raiz?.querySelector('.jg-cald')?.classList.remove('pega'); const b = raiz?.querySelector('.jg-col'); if (b) b.style.transform = ''; }
  function esforco(n) { // progresso da coleta, de 0 a 1
    if (!aqui || !ITENS[aqui]) return; esf = Math.max(0, Math.min(1, n)); const e = raiz.querySelector('.jg-col em'); if (e) e.style.width = esf * 100 + '%'; const t = performance.now(); if (esf && t - fagulha > 160) { fagulha = t; casa()?.respinga(ITENS[aqui][4], 3, ITENS[aqui][2]); }
    if (esf >= 1) { const k = aqui; larga(); casa()?.respinga(ITENS[k][4], 14, ITENS[k][2]); ACOES.pega(k); }
  }
  const serve = () => { if (M(S.atual.id).leva[aqui]) return true; ACOES.pega(aqui); return false; }; // o que não é da receita avisa logo, sem esforço à toa
  function gira(d) { // d em radianos, positivo para a direita
    const p = passo('mexe'); if (!p) return; ang += d; volta += p.lado === 'direita' ? d : -d; const c = raiz.querySelector('.jg-cald i'); if (c) c.style.transform = `rotate(${ang}rad)`;
    if (volta < -1.9) { volta = prog = 0; larga(); erra('Lado errado! A poção espirrou. Comece as voltas de novo.'); return; }
    const t = performance.now(); if (t - fagulha > 220) { fagulha = t; casa()?.respinga(mistura(S.atual, M(S.atual.id)), 3); }
    const n = Math.max(0, Math.floor(volta / (Math.PI * 2) + .02)); if (n > prog) { prog = n; if (prog >= p.n) { larga(); avanca('Bem mexido.'); } else mostraBarra(p.n); }
  }
  function soca() { const p = passo('moe'); if (!p) return; prog++; casa()?.respinga(ITENS[p.x][4], 4, [10, 40, 79]); if (prog >= 6) { larga(); avanca('Moído.'); } else mostraBarra(6); }
  function sopra() { const p = passo('fogo'); if (!p) return; calor += 9; casa()?.respinga('#ff8a2b', 3, [-2, 28, 52]); if (calor >= 100) { calor = dentro = 0; erra('Fogo demais! Deixe baixar e bombeie com calma.'); } }
  const mostraBarra = t => { const b = raiz.querySelector('.jg-pr'); if (b) b.outerHTML = barra(prog, t); };
  function tique() { // 25 vezes por segundo, só com a missão aberta
    if (!raiz || !jogando() || !folga) return; const t = performance.now(), dt = Math.min(.1, (t - relogio) / 1000), a = S.atual; relogio = t;
    if (a.fase !== 'preparo') { if (ges?.t === 'segura') esforco(esf + dt / 1.3); else if (esf > 0 && !ges && JEITO[aqui]?.[0] !== 'bate') esforco(esf - dt * .35); return; }
    const p = M(a.id).P[a.passo], q = s => raiz.querySelector(s); if (!p) return;
    if (p.t === 'mexe' || p.t === 'poe') { const o = q('.jg-cald'), c = casa()?.tela(CALD), e = casa()?.tela([CALD[0] + 9, CALD[1], CALD[2]]); if (c) { const r = Math.max(62, Math.hypot(e[0] - c[0], e[1] - c[1]) * 1.25); o.style.cssText = `left:${c[0] - r}px;top:${c[1] - r}px;width:${r * 2}px;height:${r * 2}px`; } }
    else if (p.t === 'ponto') { const b = q('.jg-ponto b'); if (b) b.style.left = onde() + '%'; }
    else if (p.t === 'fogo' && !calmo()) { calor = Math.max(0, calor - dt * 15); const [x, y] = FAIXA[p.x], bom = calor >= x && calor <= y; dentro = bom ? dentro + dt : Math.max(0, dentro - dt); const b = q('.jg-termo b'); if (b) { b.style.left = calor + '%'; q('.jg-termo').classList.toggle('bom', bom); q('.jg-termo u').style.width = Math.min(1, dentro / 1.4) * 100 + '%'; } if (dentro >= 1.4) avanca('Fogo no ponto.'); }
    else if (p.t === 'frasco') { if (ges?.t === 'enche') { nivelF += dt * 42; if (nivelF >= 100) { nivelF = 0; larga(); erra('Transbordou! Encha de novo, com calma.'); return; } } const b = q('.jg-frasco i'); if (b) b.style.height = nivelF + '%'; }
  }
  function soltaFrasco() { if (!passo('frasco')) return; if (nivelF >= 70 && nivelF <= 92) { nivelF = 0; avanca(''); } else if (nivelF > 92) { nivelF = 0; erra('Cheio demais! A rolha não entra.'); } else avisa('Falta um pouco. Encha até a marca.'); }
  function comeca(e, el) {
    const g = el.dataset.g, base = { id: e.pointerId, el, x: e.clientX, y: e.clientY, ux: e.clientX, uy: e.clientY }; larga();
    if (g === 'col') { if (!guiando() || !JEITO[aqui] || !serve()) return; const t = JEITO[aqui][0]; if (t === 'bate') { esforco(esf + .25); return; } ges = { t, ...base }; }
    else if (g === 'poe') { const f = el.querySelector('img').cloneNode(); f.className = 'jg-fant'; f.style.left = e.clientX + 'px'; f.style.top = e.clientY + 'px'; document.body.append(f); raiz.querySelector('.jg-cald').classList.add('pega'); ges = { t: g, ...base, k: el.dataset.item, fant: f }; }
    else if (g === 'mexe') { const q = el.getBoundingClientRect(); ges = { t: g, ...base, cx: q.x + q.width / 2, cy: q.y + q.height / 2, a: null }; move(e); }
    else if (g === 'fole') { sopra(); return; } else ges = { t: g, ...base };
    try { el.setPointerCapture(e.pointerId); } catch (_) { }
  }
  function move(e) {
    const g = ges; if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.ux, dy = e.clientY - g.uy; g.ux = e.clientX; g.uy = e.clientY;
    if (g.t === 'puxa') { const d = Math.max(0, g.y - e.clientY); g.el.style.transform = `translate(var(--cx),${-Math.min(26, d * .3)}px)`; esforco(d / 95); }
    else if (g.t === 'esfrega') { g.el.style.transform = `translate(calc(var(--cx) + ${Math.max(-14, Math.min(14, (e.clientX - g.x) * .2))}px),0)`; esforco(esf + Math.abs(dx) / 460); }
    else if (g.t === 'poe') { g.fant.style.left = e.clientX + 'px'; g.fant.style.top = e.clientY + 'px'; raiz.querySelector('.jg-cald').classList.toggle('em', noCald(e)); }
    else if (g.t === 'mexe') { const x = e.clientX - g.cx, y = e.clientY - g.cy; if (Math.hypot(x, y) < 14) { g.a = null; return; } const a = Math.atan2(y, x); if (g.a === null) { ang = a; g.a = a; gira(0); return; } const d = Math.atan2(Math.sin(a - g.a), Math.cos(a - g.a)); g.a = a; gira(d); }
    else if (g.t === 'moe') { g.v = Math.max(0, Math.min(44, (g.v || 0) + dy)); g.el.querySelector('b').style.transform = `translateY(${g.v}px)`; if (g.v < 12) baixou = false; if (g.v > 36 && !baixou) { baixou = true; soca(); } }
  }
  const noCald = e => { const q = raiz.querySelector('.jg-cald').getBoundingClientRect(); return Math.hypot(e.clientX - q.x - q.width / 2, e.clientY - q.y - q.height / 2) < q.width / 2 + 14; };
  function termo(e) { const g = ges; if (!g || e.pointerId !== g.id) return; const em = g.t === 'poe' && e.type === 'pointerup' && noCald(e); larga(); if (g.t === 'poe') { if (em) ACOES.poe(g.k); else avisa('Arraste até o caldeirão.'); } else if (g.t === 'puxa') esforco(0); else if (g.t === 'enche') soltaFrasco(); else if (g.t === 'moe') { g.el.querySelector('b').style.transform = ''; baixou = false; } }
  function teclaPreparo(e) { // as mesmas ações pelo teclado
    const p = M(S.atual.id).P[S.atual.passo]; if (!p || e.target.closest?.('button:not([data-g]),a,summary')) { if (!(p?.t === 'palavra' && e.key.length === 1 && e.key !== ' ')) return; }
    const esp = e.code === 'Space' || e.code === 'Enter'; let ok = true;
    if (p.t === 'mexe' && (e.code === 'ArrowRight' || e.code === 'ArrowLeft')) gira(e.code === 'ArrowRight' ? Math.PI / 2 : -Math.PI / 2);
    else if (p.t === 'moe' && esp) { if (!e.repeat) soca(); } else if (p.t === 'fogo' && esp && !calmo()) { if (!e.repeat) sopra(); }
    else if (p.t === 'frasco' && esp) { if (!e.repeat) ges = { t: 'enche', id: 'tecla' }; }
    else if (p.t === 'palavra' && /^\p{L}$/u.test(e.key)) { const n = ponto.op.findIndex((l, i) => !ponto.ja.includes(i) && l === e.key.toUpperCase()); ACOES.letra(n); } else ok = false;
    if (ok) { e.preventDefault(); tTecla = performance.now(); }
  }
  function puxa(e) { const a = raiz.querySelector('.jg-alav'), q = a.getBoundingClientRect(), R = q.width / 2; let x = (e.clientX - q.left - R) / (R * .7), y = (e.clientY - q.top - R) / (R * .7); const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } a.firstElementChild.style.transform = `translate(${x * R * .5}px,${y * R * .5}px)`; [alav.x, alav.y] = m < .18 ? [0, 0] : [x, y]; manda(); }
  function mistura(a, m) { const k = a.passo / m.P.length, h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h('#7dff9a'), B = h(m.cor); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); }
  function mede() { // o painel empurra a cena para o lado (ou para cima, no celular)
    const c = casa(), p = raiz?.querySelector('.jg-p'), s = raiz?.parentElement; if (!c || !s) return; if (!p || !tela) { c.desvio(0, 0); return; } raiz.style.setProperty('--pb', p.offsetHeight + 'px'); const largo = s.clientWidth > 760; c.desvio(largo ? (p.offsetWidth + 24) / 2 : 0, largo ? 0 : p.offsetHeight / 2);
  }

  /* ---------- telas ---------- */
  const cab = (t, sub, fecha = 'Fechar') => `<div class="jg-h"><div><h3 tabindex="-1">${t}</h3>${sub ? `<p>${sub}</p>` : ''}</div><button type="button" class="jg-x" data-j="fecha" aria-label="${fecha}" title="${fecha}">×</button></div>`;
  const lista = (m, passo = -1) => `<ol class="jg-r">${m.P.map((p, i) => `<li${i < passo ? ' class="ok"' : i === passo ? ' class="ja" aria-current="step"' : ''}>${oQue(p)}</li>`).join('')}</ol>`;
  const T = {
    convite() { const m = M(oferta.id), g = GENTE[m.de]; return cab(g.nome, g.quem, 'Decidir depois') + `<p class="jg-fala">${m.pede}</p><p class="jg-pocao">${icone(m.cor, 40)}<b>${m.nome}</b></p><div class="jg-b"><button type="button" class="btn" data-j="aceita">Aceitar missão</button><button type="button" class="jg-l" data-j="recusa">Agora não</button></div>`; },
    missao() {
      const a = S.atual, m = M(a.id), g = GENTE[m.de]; if (!folga) return cab(m.nome, 'Em pausa') + `<p>O Claude começou a trabalhar e precisa do caldeirão. A missão continua daqui quando ele descansar.</p>`;
      if (a.fase === 'entrega') return cab(m.nome, 'Pronta no frasco') + `<p class="jg-pocao">${icone(m.cor, 48)}<b>Entregue para ${g.nome}</b></p>`;
      if (a.fase === 'coleta') {
        const K = Object.keys(m.leva);
        return cab(m.nome, 'Para ' + g.nome) + `<h4>1. Junte os ingredientes</h4><ul class="jg-i">${K.map(k => { const n = a.tem[k] || 0, ok = n >= m.leva[k]; return `<li${ok ? ' class="ok"' : ''}>${icone(k)}<span>${nomeDe(k)}<small>${ok ? 'Guardado' : LUGARES[ITENS[k][1]]}</small></span><b>${n}/${m.leva[k]}</b></li>`; }).join('')}</ul>`;
      }
      const p = m.P[a.passo]; return cab(m.nome, `Passo ${a.passo + 1} de ${m.P.length}`) + `<h4 class="jg-agora">${oQue(p)}</h4>${controle(p, a, m)}<details${receita ? ' open' : ''}><summary>Receita completa</summary>${lista(m, a.passo)}</details>`;
    },
    fim() { const f = S.fim, m = M(f.id), g = GENTE[m.de]; return cab('Poção pronta!', m.nome) + `<p class="jg-pocao g">${icone(m.cor, 72)}${estrelas(f.n)}</p><p class="jg-fala">${f.n === 3 ? 'Perfeita! Nem o mago faria melhor.' : f.n === 2 ? 'Muito boa. Um tiquinho torta, mas funciona!' : 'Está... viva. Mas funciona!'}</p><p class="jg-n">${total()} de ${MISSOES.length} poções · ${nivel()}</p><div class="jg-b"><button type="button" class="btn" data-j="grimorio">Ver no grimório</button></div>`; },
    grimorio() {
      const a = S.atual, soma = Object.values(S.feitas).reduce((x, y) => x + y, 0); return cab('Grimório', `${nivel()} · ${total()} de ${MISSOES.length} · ${soma} ★`)
        + `<div class="jg-b">${a ? `<button type="button" class="btn" data-j="continua">Continuar: ${M(a.id).nome}</button><button type="button" class="jg-l" data-j="larga">Desistir da missão</button>` : folga ? `<button type="button" class="btn" data-j="chama">Chamar um aventureiro</button>` : `<p>O Claude está trabalhando. Os aventureiros vêm quando ele descansa.</p>`}</div>`
        + `<ul class="jg-g">${MISSOES.map(m => { const n = S.feitas[m.id]; return n ? `<li><button type="button" data-j="receita:${m.id}">${icone(m.cor, 40)}<span>${m.nome}</span>${estrelas(n)}</button></li>` : `<li class="nao">${icone('#4a5270', 40)}<span>${GENTE[m.de].quem}</span></li>`; }).join('')}</ul>`;
    },
    receita() { const m = M(receita); return cab(m.nome, 'Receita de ' + GENTE[m.de].nome) + `<ul class="jg-q">${Object.entries(m.leva).map(([k, n]) => `<li>${icone(k, 24)}${n > 1 ? n + '× ' : ''}${nomeDe(k)}</li>`).join('')}</ul>${lista(m)}<div class="jg-b"><button type="button" class="jg-l" data-j="grimorio">Voltar ao grimório</button></div>`; }
  };
  function controle(p, a, m) {
    if (p.t === 'fogo') return calmo() ? `<div class="jg-op">${Object.entries(FOGOS).map(([k, n]) => `<button type="button" data-j="fogo:${k}"><i class="f-${k}" aria-hidden="true"></i>${n}</button>`).join('')}</div>`
      : `<div class="jg-termo">${Object.entries(FAIXA).map(([k, [x, y]]) => `<i style="left:${x}%;width:${y - x}%">${FOGOS[k]}</i>`).join('')}<b></b><u></u></div><button type="button" class="jg-pilao" data-g="fole"><i class="f-medio" aria-hidden="true"></i><span>Bombear o fole</span></button>`;
    if (p.t === 'mexe') return `<p class="jg-dica"><span aria-hidden="true">${p.lado === 'direita' ? '↻' : '↺'}</span>Gire a colher no caldeirão</p>${barra(prog, p.n)}`;
    if (p.t === 'moe') return `<button type="button" class="jg-pilao soca" data-g="moe"><b aria-hidden="true"></b>${icone(p.x, 40)}<span>Soque para cima e para baixo</span></button>${barra(prog, 6)}`;
    if (p.t === 'poe') return `<div class="jg-op i">${a.ordem.filter(k => resta(a, m, k) > 0).map(k => `<button type="button" data-g="poe" data-item="${k}">${icone(k)}${nomeDe(k)}</button>`).join('')}</div>`;
    if (p.t === 'palavra') return `<p class="jg-pal" aria-hidden="true">${[...p.x].map((l, i) => `<b${i < prog ? ' class="ok"' : ''}>${l}</b>`).join('')}</p><div class="jg-op l">${ponto.op.map((l, i) => `<button type="button" data-j="letra:${i}"${ponto.ja.includes(i) ? ' disabled' : ''}>${l}</button>`).join('')}</div>`;
    if (p.t === 'frasco') return `<div class="jg-enche"><div class="jg-frasco"><i style="height:${nivelF}%;background:${m.cor}"></i><b></b></div><button type="button" class="jg-pilao" data-g="enche"><span>Segure para encher</span></button></div>`;
    return calmo() ? `<div class="jg-b"><button type="button" class="btn" data-j="tira">Tirar do fogo</button></div>` : `<div class="jg-ponto" style="--a:${ponto.a}%;--l:${ponto.l}%"><i></i><b></b></div><div class="jg-b"><button type="button" class="btn" data-j="tira">Tirar do fogo</button></div>`;
  }
  const barra = (n, t) => `<div class="jg-pr" role="img" aria-label="${n} de ${t}">${Array.from({ length: t }, (_, i) => `<i${i < n ? ' class="ok"' : ''}></i>`).join('')}</div>`;
  const resta = (a, m, k) => m.leva[k] - m.P.slice(0, a.passo).filter(p => p.t === 'poe' && p.x === k).length;
  function arma() { // prepara o passo atual
    prog = volta = ang = calor = dentro = nivelF = 0; baixou = false; const a = S.atual, p = a && M(a.id).P[a.passo]; ponto = null; if (!p) return;
    if (p.t === 'ponto') ponto = { a: 30 + Math.random() * 42, l: 22, t0: performance.now() };
    if (p.t === 'palavra') { let op; do op = embaralha([...p.x]); while (op.join('') === p.x); ponto = { op, ja: [] }; }
  }
  function desenha(foca) {
    if (!raiz) return; larga(); const p = raiz.querySelector('.jg-p'), av = raiz.querySelector('.jg-av'), rolou = p.scrollTop; clearInterval(tic); raiz.parentElement.classList.toggle('jogando', !!tela);
    p.hidden = !tela; if (tela) { const ativo = p.contains(document.activeElement) && document.activeElement.dataset.j; p.innerHTML = T[tela]() + `<p class="jg-m${ruim ? ' ruim' : ''}" role="status">${esc(recado)}</p>`; p.dataset.t = tela; if (foca) { p.scrollTop = 0; p.querySelector('h3').focus({ preventScroll: true }); } else { p.scrollTop = rolou; if (ativo) (p.querySelector(`[data-j="${CSS.escape(ativo)}"]:not(:disabled)`) || p.querySelector('h3')).focus({ preventScroll: true }); } }
    p.querySelector('details')?.addEventListener('toggle', e => { receita = e.target.open || null; mede(); });
    const pa = jogando() && folga && S.atual.fase === 'preparo' ? M(S.atual.id).P[S.atual.passo] : null, o = raiz.querySelector('.jg-cald'); o.hidden = !(pa?.t === 'mexe' || pa?.t === 'poe'); o.className = 'jg-cald ' + (pa?.t || '') + ' ' + (pa?.lado || ''); if (pa?.t === 'mexe') o.dataset.g = 'mexe'; else delete o.dataset.g;
    if (jogando() && folga) { relogio = performance.now(); tic = setInterval(tique, 40); tique(); }
    av.hidden = !!tela || !(oferta || S.atual) || !folga; if (!av.hidden) av.innerHTML = oferta ? `<b>!</b>${GENTE[M(oferta.id).de].nome} tem uma missão` : `<b>…</b>Continuar a missão`;
    cena();
  }
  const faseC = () => S.atual.fase === 'entrega' ? 'coleta' : S.atual.fase; // na entrega, o aventureiro espera na sala
  const onde = () => { const k = ((performance.now() - ponto.t0) / 1500) % 2; return (k > 1 ? 2 - k : k) * 100; };
  const diz = (t, r = false) => { recado = t; ruim = r; };
  function erra(t) { S.atual.erros++; salva(); diz(t, true); desenha(); }
  function avanca(t) { const a = S.atual, m = M(a.id); a.passo++; salva(); receita = receita && raiz.querySelector('details')?.open; if (a.passo >= m.P.length) { a.fase = 'entrega'; salva(); casa()?.respinga(m.cor, 20); casa()?.fase('coleta'); diz(''); desenha(true); return; } arma(); diz(t); desenha(); }
  function termina() { const a = S.atual, m = M(a.id), n = a.erros === 0 ? 3 : a.erros < 3 ? 2 : 1; S.feitas[m.id] = Math.max(n, S.feitas[m.id] || 0); S.fim = { id: m.id, n }; S.atual = null; salva(); for (const k of [0, 250, 500]) setTimeout(() => casa()?.respinga(m.cor, 22, [64, 58, 62]), k); casa()?.fase('fim'); tela = 'fim'; receita = null; diz(''); desenha(true); }
  function abreMissao() { const a = S.atual; if (a.fase === 'preparo') arma(); tela = 'missao'; entra(); if (folga) casa()?.fase(faseC()); desenha(true); }

  const ACOES = {
    abre() { diz(''); if (oferta) { tela = 'convite'; entra(); } else if (S.atual) { ACOES.continua(); return; } else tela = 'grimorio'; desenha(true); },
    grimorio() { diz(''); receita = null; tela = 'grimorio'; desenha(true); }, receita(id) { receita = id; tela = 'receita'; desenha(true); },
    fecha() { tela = null; receita = null; diz(''); desenha(); raiz.parentElement.querySelector('#casaM')?.focus({ preventScroll: true }); },
    chama() { const q = alguem(); tela = null; diz(''); casa()?.convoca(q); desenha(); },
    aceita() { const m = M(oferta.id), K = Object.keys(m.leva); S.atual = { id: m.id, fase: 'coleta', tem: {}, passo: 0, erros: 0, outros: distrai(m), ordem: embaralha(K) }; oferta = null; salva(); diz(matchMedia('(pointer:coarse)').matches ? 'Leve o mago até os ingredientes.' : 'Leve o mago até os ingredientes: setas ou clique no chão.'); abreMissao(); },
    recusa() { oferta = null; tela = null; casa()?.fase('fora'); desenha(); },
    larga() { S.atual = null; salva(); casa()?.fase('fora'); diz('Missão encerrada.'); desenha(true); },
    continua() { const q = M(S.atual.id).de, i = casa()?.info(); if (folga && !i?.avF) casa()?.convoca(q, faseC()); abreMissao(); },
    anda(k) { casa()?.ate(k); },
    pega(k) { if (!guiando() || k !== aqui) return; const a = S.atual, m = M(a.id); if (!m.leva[k]) { diz(`${nomeDe(k)}: não está na receita.`, true); desenha(); return; } a.tem[k] = Math.min(m.leva[k], (a.tem[k] || 0) + 1); salva(); diz(tem() ? 'Tudo pronto! Leve o mago ao caldeirão.' : `${nomeDe(k)}: guardado.`); desenha(); },
    entrega() { if (guiando() && S.atual.fase === 'entrega' && aqui === 'entrega') termina(); },
    prepara() { const a = S.atual; if (!guiando() || aqui !== 'caldeirao') return; a.fase = 'preparo'; a.passo = 0; salva(); casa()?.fase('preparo'); arma(); diz(''); desenha(true); },
    fogo(k) { const p = passo('fogo'); if (!p) return; if (p.x !== k) { erra('Não é esse fogo. Olhe a receita.'); return; } casa()?.respinga('#ff8a2b', 10); avanca('Fogo no ponto.'); },
    poe(k) { const p = passo('poe'); if (!p) return; if (p.x !== k) { erra('Ainda não é a hora desse. Olhe a receita.'); return; } casa()?.respinga(ITENS[k][4], 18); avanca(''); },
    letra(n) { const p = passo('palavra'); if (!p) return; n = +n; if (n < 0 || ponto.op[n] !== p.x[prog]) { prog = 0; ponto.ja = []; erra('O caldeirão não entendeu. Comece a palavra de novo.'); return; } ponto.ja.push(n); casa()?.respinga('#ffd75e', 4); if (++prog >= p.x.length) { casa()?.respinga('#ffd75e', 24); avanca('O caldeirão ouviu!'); } else { diz(''); desenha(); } },
    tira() { const p = passo('ponto'); if (!p) return; const x = onde(); if (!calmo() && (x < ponto.a - 1 || x > ponto.a + ponto.l + 1)) { const cedo = x < ponto.a; ponto.l = Math.min(40, ponto.l + 6); erra(cedo ? 'Cedo demais! Espere a parte clara.' : 'Passou do ponto! Tente de novo.'); return; } casa()?.respinga(M(S.atual.id).cor, 20); avanca('No ponto!'); }
  };
  const passo = t => { const a = S.atual, p = a?.fase === 'preparo' && M(a.id).P[a.passo]; return p && p.t === t ? p : null; };
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-j]'); if (!b || !raiz?.parentElement.contains(b)) return; const [k, ...r] = b.dataset.j.split(':'); if (!folga && ['aceita', 'pega', 'prepara', 'entrega', 'chama'].includes(k)) return; ACOES[k]?.(r.join(':')); });
  document.addEventListener('pointerdown', e => { const el = e.target.closest?.('[data-g]'); if (!el || e.button || !folga || !raiz?.contains(el)) return; if (el.dataset.g !== 'fole') e.preventDefault(); comeca(e, el); });
  document.addEventListener('pointermove', move); for (const n of ['pointerup', 'pointercancel']) document.addEventListener(n, termo);
  document.addEventListener('click', e => { // leitor de tela ou teclado, sem arrastar
    const el = e.target.closest?.('[data-g]'); if (!el || e.detail || !folga || !raiz?.contains(el) || performance.now() - tTecla < 700) return; const g = el.dataset.g;
    if (g === 'col') ACOES.pega(aqui); else if (g === 'poe') ACOES.poe(el.dataset.item); else if (g === 'moe') soca(); else if (g === 'fole') sopra(); else if (g === 'mexe') gira(passo('mexe')?.lado === 'direita' ? Math.PI : -Math.PI); else if (g === 'enche') { nivelF = 80; soltaFrasco(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && tela && raiz?.contains(document.activeElement)) ACOES.fecha(); });
  document.addEventListener('keydown', e => {
    if (!jogando() || !folga || !raiz || document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input,textarea,select,[contenteditable]')) return;
    if (S.atual.fase === 'preparo') { teclaPreparo(e); return; }
    if (TECLA[e.code]) { e.preventDefault(); teclas.add(e.code); manda(); return; }
    if (!aqui || !(e.code === 'KeyE' || ((e.code === 'Enter' || e.code === 'Space') && !e.target.closest?.('button:not([data-g]),a,summary')))) return;
    e.preventDefault(); tTecla = performance.now(); if (e.repeat) return; const t = JEITO[aqui]?.[0];
    if (!t) (aqui === 'caldeirao' ? ACOES.prepara : aqui === 'entrega' ? ACOES.entrega : ACOES.pega)(aqui); else if (serve()) { if (t === 'segura') ges = { t, id: 'tecla' }; else esforco(esf + .26); }
  });
  document.addEventListener('keyup', e => { if (teclas.delete(e.code)) manda(); if (ges?.id === 'tecla' && ['KeyE', 'Space', 'Enter'].includes(e.code)) { const t = ges.t; tTecla = performance.now(); larga(); if (t === 'enche') soltaFrasco(); } }); addEventListener('blur', () => { larga(); if (teclas.size || alav.id !== null) paraTudo(); });
  addEventListener('resize', () => mede());

  return {
    monta(sec) { if (raiz?.parentElement === sec) return; raiz = document.createElement('div'); raiz.className = 'jg'; raiz.innerHTML = '<div class="jg-marcas"></div><div class="jg-cald" role="button" tabindex="-1" aria-label="Caldeirão: gire a colher com as setas" hidden><i></i><span aria-hidden="true"></span></div><div class="jg-ctl" hidden><div class="jg-alav" aria-hidden="true"><i></i></div><button type="button" class="jg-col" hidden></button></div><button type="button" class="jg-av" data-j="abre" hidden></button><section class="jg-p" aria-label="Missão" hidden></section>'; sec.append(raiz); tela = null; aqui = null;
      const v = raiz.querySelector('.jg-alav'); v.addEventListener('pointerdown', e => { e.preventDefault(); alav.id = e.pointerId; try { v.setPointerCapture(e.pointerId); } catch (_) { } puxa(e); }); v.addEventListener('pointermove', e => { if (e.pointerId === alav.id) puxa(e); });
      for (const n of ['pointerup', 'pointercancel']) v.addEventListener(n, e => { if (e.pointerId === alav.id) { alav.id = null; alav.x = alav.y = 0; v.firstElementChild.style.transform = ''; manda(); } }); desenha(); },
    perto, solta() { larga(); paraTudo(); casa()?.guia(null); raiz = null; clearInterval(tic); },
    nomeDe: k => GENTE[k]?.nome, tem: k => !!GENTE[k],
    aventura(q) { if (S.atual) { casa()?.fase(faseC()); return M(S.atual.id).de; } return GENTE[q] ? q : Math.random() < .55 ? alguem() : null; },
    fala(k, momento) { const g = GENTE[k]; if (!g) return null; const v = g[momento] || []; return momento === 'oi' ? v : [].concat(v[Math.floor(Math.random() * v.length)] || []); },
    chegou(k) { if (S.atual) { desenha(); return; } oferta = { id: escolhe(k) }; diz(''); if (calmo()) { tela = 'convite'; entra(); } desenha(!!tela); },
    foi() { oferta = null; if (tela === 'convite') tela = null; desenha(); },
    folga(b) { if (b === folga) return; folga = b; if (!b && tela === 'convite') tela = null; if (!b && oferta) { oferta = null; casa()?.fase('fora'); } if (b && jogando()) { if (S.atual.fase === 'preparo') arma(); casa()?.fase(faseC()); } diz(''); desenha(); },
    MISSOES, ITENS
  };
}
export { MISSOES, ITENS };

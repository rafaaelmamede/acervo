/* Missões da Casa: nas folgas do Claude, aventureiros pedem poções.
 * O jogador guia o mago pela casa (setas, WASD, alavanca ou toque no chão), colhe os ingredientes, prepara no caldeirão seguindo a receita e guarda no grimório.
 * No passeio, ele cuida do canteiro, pesca, junta ingredientes de hora certa e inventa poções no caldeirão livre.
 * Na vila, ele conversa com os moradores, faz amizade e troca o que colheu (textos e trocas no vila.js).
 * Quando o Claude começa a trabalhar, a missão fica em pausa. O progresso fica no aparelho (localStorage) e, para o dono com a conta aberta, também na conta (tabela game_saves).
 *
 * Para criar uma poção: acrescente um item em MISSOES. Receita, um passo por ponto e vírgula:
 *   (o último passo, encher o frasco, entra sozinho)
 *   moe X · poe X · fogo baixo|medio|alto · mexe N direita|esquerda · ponto TEXTO (tirar na hora certa) · palavra X
 * Todo ingrediente usado precisa estar em ITENS e em `leva` (com a quantidade).
 */

import { som, liga as ligaSom, laço } from './sons.js?v=69';
import { MORADORES, ITENS_VILA, COLHE, VOLTA, DO_DIA } from './vila.js?v=69';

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
  pluma: ['Pluma do travesseiro', 'quarto', [122, 74, 61], 'pena', '#ffffff', '#cdd6ea'],
  /* do cesto: não nascem na casa, o jogador planta, pesca ou encontra na hora certa */
  cometa: ['Hortelã-cometa', 'canteiro', [85, 34, 149], 'folha', '#7fe8d0', '#3f8a6a'],
  trovao: ['Rosa-trovão', 'canteiro', [95, 34, 149], 'flor', '#8a7bff', '#4f9a3f'],
  dragao: ['Melancia-dragão', 'canteiro', [105, 34, 149], 'abob', '#2f9a55', '#e0453a'],
  escama: ['Escama dourada', 'pesca', [1, 26, 120], 'gema', '#f4c84f', '#fff2b0'],
  perola: ['Pérola', 'pesca', [1, 26, 120], 'lua', '#f3ecff', '#c9a9ff'],
  orvalho: ['Orvalho da manhã', 'tempo', [104, 27, 112], 'gota', '#bff3ff', '#ffffff'],
  sol: ['Gota de sol', 'tempo', [176, 30, 118], 'estrela', '#ffd23f', '#fff2b0'],
  raio: ['Raio de lua cheia', 'tempo', [31, 31, 121], 'estrela', '#cfe0ff', '#9d7bff'],
  chuva: ['Cogumelo da chuva', 'tempo', [44, 27, 134], 'cogu', '#58a4e8', '#f3e8d2']
};
Object.assign(ITENS, ITENS_VILA);
const DO_CESTO = Object.keys(ITENS).filter(k => !LUGARES[ITENS[k][1]]);
/* sementes: minutos até colher */
const SEMENTES = { cometa: 10, trovao: 60, dragao: 240 };
/* só aparecem na hora certa (ou na chuva); depois de colhidos, voltam em uma hora */
const TEMPOS = { orvalho: h => h >= 5 && h < 11, sol: h => h >= 11 && h < 18, raio: h => h >= 18 || h < 5, chuva: (h, c) => c };
const VASOS = [85, 95, 105, 115];
/* chance, quando aparece, ingrediente que rende e a chance de render */
const PEIXES = {
  lambari: ['Lambari', 30, null, 'escama', .25, '#b9c8d8', '#7f8aa0'], carpa: ['Carpa dourada', 16, null, 'escama', 1, '#f4b03f', '#e8702b'], baiacu: ['Baiacu ofendido', 12, null, 'escama', .4, '#f0d98a', '#a8843a'],
  lua: ['Peixe-lua', 14, 'noite', 'escama', .6, '#cfd8ff', '#8a7bff'], enguia: ['Enguia-trovão', 22, 'chuva', 'escama', .8, '#58c4ff', '#f6e84a'], concha: ['Concha com pérola', 11, null, 'perola', 1, '#f0b8c8', '#f3ecff'],
  bota: ['Bota do avô do gnomo', 8, null, null, 0, '#8a5a34', '#3a2418'], bilhete: ['Garrafa com bilhete', 9, null, null, 0, '#7fc9a8', '#f6f1e2']
};
const BILHETES = ['“O vento volta quando seis amigos se juntarem.”', '“Se achar o pato Almirante, diga que o pão era meu.”', '“Penas de três donos, uma só nuvem.”', '“Quem planta trovão colhe sopa brilhante.”', '“O garfo sabe onde eu dormi. Ass.: Almirante.”'];
/* caldeirão livre: três ingredientes, em qualquer ordem */
const SEGREDOS = [
  ['penas', 'pato gaivota coruja', 'Assembleia das Penas', '#eef1f6', 'vento', 'Três penas de donos diferentes'], ['piquenique', 'maca queijo pao', 'Piquenique Instantâneo', '#e8b04a', 'sabor', 'Tudo o que cabe numa cesta da cozinha'],
  ['sopa', 'cenoura repolho abobora', 'Sopa que se Mexe Sozinha', '#e8812b', 'oleo', 'A horta inteira numa panela'], ['bafo', 'brasa pimenta tempero', 'Bafo de Dragão', '#ff5a2a', 'firewall', 'O que arde, queima e tempera'],
  ['noite', 'raio brilho cristal', 'Noite de Bolso', '#5a56a0', 'tumba', 'Um raio que só cai à noite e dois brilhos da casa'], ['nevoa', 'agua brasa essencia', 'Névoa Lilás', '#c9b0ff', 'vapor', 'Fogo e água brigam, a essência perdoa'],
  ['primavera', 'flor ninfeia palha', 'Primavera Engarrafada', '#f0a3cf', 'oasis', 'Uma flor seca, uma molhada e uma cama'], ['ima', 'ferro cristal luar', 'Ímã de Estrelas', '#8fb8ff', 'cometa', 'Metal, pedra roxa e um pouco de céu'],
  ['nuvem', 'cogumelo pluma farinha', 'Nuvem Comestível', '#ffffff', 'gravidade', 'Fofo, mais fofo e branco'], ['arco', 'chuva sol brilho', 'Arco-íris Engarrafado', '#7fd68a', 'arcoiris', 'Chuva e sol, com um pouco de cristal mágico'],
  ['mare', 'perola escama agua', 'Maré Cheia', '#3fa0d8', 'enjoo', 'O lago inteiro, com joias'], ['festa', 'dragao trovao cometa', 'Festa de Dragão', '#ff7fd0', 'festa', 'Uma colheita completa do canteiro'],
  ['inverno', 'lenha torta brasa', 'Noite de Inverno', '#e8843a', 'sabor', 'O que aquece por fora, por dentro e no meio'], ['quermesse', 'mel trigo flor', 'Quermesse de Bolso', '#f0b83a', 'festa', 'O doce da abelha, o dourado do campo e um enfeite da porta']
].map(([id, i, nome, cor, ef, dica]) => ({ id, leva: i.split(' '), nome, cor, ef, dica }));
const FRACASSOS = ['Virou sopa. Uma sopa que olha de volta.', 'A colher se recusa a sair do caldeirão.', 'Cheira a meia de gigante. Meia nova, pelo menos.', 'Fez “ploc” e pediu desculpas.', 'O mago provou. Agora ele só fala em rima.', 'Ficou cinza. O cinza mais triste do reino.', 'A coruja mudou de lugar.', 'É água morna. Muito, muito cara.'];
const FIGS = { mago: ['mago', '#4a43b0', '#f0b83a'], d_anzol: ['anzol', '#8ea6bd', '#c98a45'], d_botas: ['bota', '#8a5a34', '#3a2418'], d_cesto: ['cesto', '#c98a45', '#7a4a2c'], d_mapa: ['mapa', '#c99a5a', '#f0dcae'], d_regador: ['gota', '#58b4e8', '#d8f1ff'], d_festa: ['estrela', '#e88fd0', '#f6e27a'], d_adubo: ['saco', '#8a6242', '#5fae4a'], d_pinto: ['pinto', '#f4cc3a', '#f0902f'], d_ferradura: ['ferradura', '#7f8aa0', '#e3e8f0'], d_rede: ['rede', '#5f9ab0', '#8a5a34'], d_lume: ['lume', '#e8703a', '#ffd97a'], d_retrato: ['quadro', '#d9a23a', '#7fc0e0'], vila: ['casa', '#c96a34', '#f3e8d2'], ...Object.fromEntries(Object.entries(MORADORES).map(([k, m]) => ['v_' + k, ['gente', m.cor, m.pele]])), peixe: ['peixe', '#8fd0f0', '#2f7fb5'], semente: ['semente', '#c98a45', '#f0d6a0'], cesto: ['cesto', '#c98a45', '#7a4a2c'], ...Object.fromEntries(Object.entries(PEIXES).map(([k, p]) => ['p_' + k, [k === 'bota' ? 'bota' : k === 'bilhete' ? 'pocao' : k === 'concha' ? 'concha' : 'peixe', p[5], p[6]]])) };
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
  pocao: '..kkkk..|...bb...|...bb...|..baab..|.baaaab.|baaaabab|baaaaaab|.bbbbbb.', peixe: '........|...aa..a|.aaaaaba|abaaaabb|aaaaaaba|.aaaa..a|...b....|........', semente: '........|...bb...|..abba..|.aabaaa.|.aaaaaa.|..aaaa..|...aa...|........',
  cesto: '..bbbb..|.b....b.|b......b|aaaaaaaa|abababab|.bababa.|.ababab.|..aaaa..', bota: '..aaa...|..aaa...|..bbb...|..aaa...|..aaaa..|..aaaaaa|..aaaaaa|..bbbbbb', tora: '........|.aaaaa..|aakaabb.|akaaabkb|aaaaabbb|.aakabb.|........|........', martelo: '.aaaaaa.|.aaaaaaa|.aaaaaa.|...bb...|...bb...|...bb...|...bb...|...bb...', tabua: '......aa|.....aba|....abaa|...aaba.|..abaa..|.aabk...|abak....|aak.....', torta: '........|..b..b..|...bb...|.aababa.|aabaabaa|kkkkkkkk|.aaaaaa.|..kkkk..', pano: '.aaaaaa.|bbbbbbbb|aaaaaaaa|aababbaa|aaaaaaaa|bbbbbbbb|.aaaaaka|..aaaak.',
  saco: '..bbbb..|...bb...|..aaaa..|.aaaaaa.|aaabbaaa|aaabbaaa|aaaaaaaa|.aaaaaa.', ovo: '........|...aa...|..aaaa..|..aaaab.|.aaaaab.|.aaaaab.|..aaab..|........', alga: '.a....b.|.aa...b.|..a..bb.|.aa..b..|.a...bb.|.aa.a.b.|..aaabb.|..aaab..', quadro: 'aaaaaaaa|abbbbbba|abbabbba|abaaabba|aaaaaaaa|aaaaaaaa|aaaaaaaa|.a....a.',
  anzol: '....bb..|....b...|....a...|....a...|.a..a...|aa..a...|.a..a...|..aaa...', mapa: '........|aabbaabb|abbbabbb|abkbabbb|abbkkabb|abbbabkb|aabbaabb|........', pinto: '..aaa...|.akaa...|bbaaa...|..aaaaa.|..aaaaaa|..aaaaa.|...aaa..|...b.b..', ferradura: '.aa..aa.|aba..aba|aa....aa|aba..aba|aa....aa|aab..baa|.aaaaaa.|..aaaa..', rede: 'bbbbbbbb|a.a.a.a.|.a.a.a.a|a.a.a.a.|.a.a.a.a|..a.a.a.|...a.a..|....a...', lume: '...bb...|..aaaa..|.aabbaa.|.abbbba.|.abbbba.|.aabbaa.|..aaaa..|...bb...', mago: '....a...|...aa...|..aaaa..|.bbbbbb.|..kddk..|..dddd..|..cccc..|...cc...',
  gente: '..aaaa..|.aaaaaa.|.abbbba.|.bkbbkb.|.bbbbbb.|..bbbb..|.aaaaaa.|aaaaaaaa', casa: '...aa...|..aaaa..|.aaaaaa.|aaaaaaaa|.bbbbbb.|.bkbbkb.|.bbkkbb.|.bbkkbb.', concha: '........|..aaaa..|.akakaa.|akaakaka|akabbaka|.aabbaa.|..aaaa..|........'
};
const cache = {};
function icone(k, tam = 32) { // vira imagem uma vez só
  const [, , , d, a, b] = FIGS[k] ? [0, 0, 0, ...FIGS[k]] : ITENS[k] || [0, 0, 0, 'pocao', k, '#8ea6bd'], id = d + a + b;
  if (!cache[id]) { const c = document.createElement('canvas'); c.width = c.height = 8; const g = c.getContext('2d'); DESENHOS[d].split('|').forEach((l, y) => [...l].forEach((q, x) => { if (q === '.') return; g.fillStyle = q === 'a' ? a : q === 'b' ? b : q === 'c' ? '#f6f4ef' : q === 'd' ? '#f0c4a0' : '#3a2f38'; g.fillRect(x, y, 1, 1); })); cache[id] = c.toDataURL(); }
  return `<img src="${cache[id]}" width="${tam}" height="${tam}" alt="" draggable="false">`;
}

/* ---------- quem pede ---------- */
const GENTE = {
  isolda: { nome: 'Isolda', quem: 'Cavaleira medieval', grito: ['Alto! Quem guarda este portão?', 'Venho em nome da Távola Torta!'], oi: ['Mestre mago, a minha espada precisa de um favor.', '>O favor é da espada ou seu?', 'Da espada. Eu só carrego.', '>Quem cuida das poções hoje é a pessoa do outro lado do vidro.'], obrigado: [['*Pela Távola Torta, que beleza!', '>Bom trabalho o de quem mexeu o caldeirão.', 'Vou contar esta história em três tavernas.']], tchau: ['Honra e boa estrada!', 'Ao galope! Assim que eu achar o cavalo.'] },
  vega: { nome: 'Vega', quem: 'Astronauta perdido', grito: ['Câmbio! Tem alguém nesse planetinha?', 'Pouso suave. Quase. Desculpa a cerca!'], oi: ['A minha nave parou aqui em cima. Vocês têm peças?', '>Temos cogumelos.', 'Serve. Já consertei motor com chiclete.', '>Então chame a pessoa certa. Está olhando para nós agora mesmo.'], obrigado: [['*Todos os sistemas verdes!', '>Verdes de bom ou verdes de enjoo?', 'De bom! Obrigado, equipe de terra.']], tchau: ['Câmbio, desligo. Mando um cartão de Saturno!', 'Contagem regressiva: três, dois... tchau!'] },
  barto: { nome: 'Bartô Engrenagem', quem: 'Inventor a vapor', grito: ['Cuidado! A mochila está sob pressão!', 'Boa tarde, bom vapor!'], oi: ['Mago, a minha invenção quase funciona.', '>O que ela faz?', 'Quase tudo. Falta uma poção para o resto.', '>Isso é com a pessoa ali fora. Eu só emprestei o caldeirão.'], obrigado: [['*Está girando! Está girando!', '>Era para girar?', 'Agora é!']], tchau: ['Até a próxima explosão controlada!', 'Vou soltando fumaça. É assim que eu ando.'] },
  mare: { nome: 'Capitã Maré', quem: 'Pirata dos sete mares', grito: ['Terra à vista! E é uma casa!', 'Ó de terra! Baixem a prancha!'], oi: ['Mago, troco um mapa por uma poção.', '>O mapa é do tesouro?', 'É do caminho até aqui.', '>Então fale com quem está no leme: a pessoa do outro lado.'], obrigado: [['*Com mil caravelas! Ficou perfeita!', '>O papagaio aprovou?', 'Ele pediu a receita. Eu disse que é segredo.']], tchau: ['Vento em popa, marujada!', 'Levanta âncora! Onde eu deixei o barco?'] },
  nilo: { nome: 'Nilo', quem: 'Explorador de ruínas', grito: ['Olá! Esta ruína está habitada?', 'Segui três mapas e um pato até aqui.'], oi: ['Mago, achei uma porta que não abre.', '>Tentou bater?', 'Bati. Responderam. Por isso vim buscar uma poção.', '>Sensato. Peça a quem está cuidando do caldeirão hoje.'], obrigado: [['*Isto vale mais que um sarcófago!', '>Você tem um sarcófago?', 'Tinha. Era de alguém.']], tchau: ['Se eu não voltar, sigam o pato!', 'De volta às escadas. São sempre escadas.'] },
  pix: { nome: 'Pix-9', quem: 'Robô explorador', grito: ['Bip. Local encontrado: casa, século confuso.', 'Bip. Não sou uma torradeira. Aviso padrão.'], oi: ['Mago, de onde eu venho não existem poções.', '>E o que existe?', 'Atualizações. Não têm gosto de nada.', '>Que tristeza. A pessoa aí fora resolve isso.'], obrigado: [['*Alegria detectada! Cem por cento!', '>E cabe mais?', 'Bip. Cento e um.']], tchau: ['Hora de ir. Alguém me dá corda?', 'Bip. Saudade instalada com sucesso.'] }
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
    passos: 'poe agua; fogo alto; moe pimenta; poe pimenta; poe brasa; mexe 5 esquerda; moe cristal; poe cristal; palavra BLOQUEIO; poe pimenta; ponto a chama ficar azul' },
  /* encomendas especiais: só são pedidas quando o cesto já tem o ingrediente raro */
  { id: 'escudodragao', de: 'isolda', nome: 'Escudo de Dragão', cor: '#4fc46a', raro: 'dragao', pede: 'Você plantou uma melancia que morde? Perfeito. O próximo dragão vai achar que eu sou da família.', leva: { dragao: 1, ferro: 1, agua: 1 },
    passos: 'poe agua; fogo alto; moe ferro; poe ferro; mexe 3 esquerda; poe dragao; palavra ROAAR; ponto criar escamas' },
  { id: 'rastro', de: 'vega', nome: 'Rastro de Cometa', cor: '#7fe8d0', raro: 'cometa', pede: 'Sinto cheiro de hortelã-cometa! Com ela, a minha nave deixa um risco no céu que dá para ver de Saturno.', leva: { cometa: 1, brilho: 1, agua: 1 },
    passos: 'fogo medio; poe agua; moe cometa; poe cometa; mexe 4 direita; poe brilho; ponto a cauda aparecer' },
  { id: 'maquinasol', de: 'barto', nome: 'Máquina de Sol', cor: '#ffd23f', raro: 'sol', pede: 'Guardaram uma gota de sol? Vou construir um verão portátil. Com alça!', leva: { sol: 1, cristal: 1, ferro: 1 },
    passos: 'fogo alto; moe cristal; poe cristal; poe ferro; mexe 3 direita; poe sol; palavra VERÃO; ponto precisar de óculos escuros' },
  { id: 'sereia', de: 'mare', nome: 'Canto da Sereia', cor: '#8fb8ff', raro: 'perola', pede: 'Essa pérola canta, sabia? Só falta alguém afinar. O papagaio não conta.', leva: { perola: 1, ninfeia: 1, agua: 1 },
    passos: 'poe agua; fogo baixo; poe ninfeia; mexe 3 esquerda; moe perola; poe perola; palavra LARILÁ; ponto a colher dançar' },
  { id: 'oasis', de: 'nilo', nome: 'Oásis de Bolso', cor: '#6fd6a0', raro: 'orvalho', pede: 'No deserto, uma gota de orvalho vale um camelo. O camelo discorda.', leva: { orvalho: 1, folha: 1, agua: 1 },
    passos: 'fogo baixo; poe agua; moe folha; poe folha; mexe 4 direita; poe orvalho; ponto nascer uma palmeirinha' },
  { id: 'bateria', de: 'pix', nome: 'Bateria Infinita', cor: '#a99bff', raro: 'trovao', pede: 'Bip. Corda em dois por cento há seis séculos. Aquela rosa faz barulho de tomada.', leva: { trovao: 1, cristal: 1, agua: 1 },
    passos: 'poe agua; moe cristal; poe cristal; fogo medio; mexe 3 direita; moe trovao; poe trovao; palavra TOMADA; ponto apitar cem por cento' },
  /* missão final: liberada no nível Grão-mestre */
  { id: 'final', de: 'isolda', nome: 'Calmaria do Grande Vento', cor: '#ffe9a0', final: true, pede: 'O Grande Vento está voltando. O mesmo que apagou o lampião e levou o pato Almirante. Viemos os seis. Sozinho, ninguém segura essa porta.', leva: { ferro: 1, luar: 1, brasa: 1, gaivota: 1, essencia: 1, pao: 1, agua: 1 },
    passos: 'poe agua; fogo alto; moe ferro; poe ferro; poe brasa; mexe 5 direita; fogo medio; poe luar; poe gaivota; mexe 5 esquerda; palavra ALMIRANTE; poe essencia; moe pao; poe pao; fogo baixo; ponto o vento prender a respiração' }
];
/* o que acontece quando a poção é entregue: [efeito no efeitos3d.js, frase] */
const EFEITO = {
  antiferrugem: ['antiferrugem', 'A armadura brilha e não faz mais nem um rangido.'], coragem: ['coragem', 'Isolda cresce de tanta coragem.'], cavalo: ['cavalo', 'Trovão dá voltas no tapete de tão descansado.'], gravidade: ['gravidade', 'Ops. O frasco abriu, e o chão foi embora.'],
  cafe: ['cafe', 'Vega não vai dormir até quinta-feira.'], tradutor: ['tradutor', '“Blorp” quer dizer “gosto de você”.'], vapor: ['vapor', 'O balão chegou ao terceiro andar. Que não existe.'], oleo: ['oleo', 'As engrenagens fizeram as pazes.'], relampago: ['relampago', 'A sobrancelha escapou. Por pouco.'],
  vento: ['vento', 'Segurem os chapéus!'], enjoo: ['enjoo', 'A casa balança uma última vez e sossega.'], bussola: ['bussola', 'Depois de muito pensar, ela achou o norte.'], tumba: ['tumba', 'Apaguem as luzes. Ela brilha sozinha.'], mumia: ['mumia', 'Funcionou: a múmia lembrou que deixou o forno ligado.'],
  pedra: ['pedra', 'As pedras contam o que viram, todas juntas.'], sonho: ['sonho', 'Pix-9 viu quatro ovelhas. Contou cinco.'], sabor: ['sabor', 'Agora ele sabe: o cheiro é de casa.'], firewall: ['firewall', 'Nenhum vírus passa. Nem visita.'],
  escudodragao: ['escudo', 'O próximo dragão vai pedir licença.'], rastro: ['cometa', 'Três cometas dão a volta na sala.'], maquinasol: ['sol', 'É verão. Só aqui dentro.'], sereia: ['sereia', 'A casa inteira ouve o mar.'], oasis: ['oasis', 'Brotou um jardim no tapete.'], bateria: ['relampago', 'Pix-9 está em cem por cento. Talvez cento e dez.'],
  final: ['calmaria', 'O vento parou para ouvir. E ficou.']
};
const PRESENTE = { isolda: ['O escudo da estrela', 'Trovão em miniatura'], vega: ['Um foguete de estante', 'Um planeta com anel'], barto: ['Um relógio de engrenagens', 'Um balão que não desce'], mare: ['Um baú do tesouro', 'Um navio na garrafa'], nilo: ['Um ídolo dourado', 'Uma pedra que cochicha'], pix: ['Um robozinho', 'Um coração de neon'] };
for (const m of MISSOES) m.P = m.passos.split(';').map(s => { const [t, a, ...r] = s.trim().split(' '); return t === 'mexe' ? { t, n: +a, lado: r[0] } : t === 'ponto' ? { t, x: [a, ...r].join(' ') } : { t, x: a }; }).concat({ t: 'frasco' });
const FOGOS = { baixo: 'Baixo', medio: 'Médio', alto: 'Alto' }, NIVEIS = [[0, 'Aprendiz'], [3, 'Ajudante de caldeirão'], [7, 'Alquimista'], [12, 'Mestre das poções'], [18, 'Grão-mestre']];
const ALTO = m => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>${m ? '<path d="m16 9.5 5 5m0-5-5 5"/>' : '<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'}</svg>`;
const nomeDe = k => ITENS[k][0];
const oQue = p => p.t === 'frasco' ? 'Encha o frasco' : p.t === 'poe' ? `Coloque ${artigo(p.x)}` : p.t === 'moe' ? `Moa ${artigo(p.x)}` : p.t === 'fogo' ? `Deixe o fogo ${FOGOS[p.x].toLowerCase()}` : p.t === 'mexe' ? `Mexa ${p.n} vezes para a ${p.lado}` : p.t === 'ponto' ? `Espere ${p.x} e tire do fogo` : `Diga “${p.x}”`;
const FRESCO = ['lambari', 'carpa', 'baiacu', 'lua', 'enguia'], MASC = ['mel', 'cogumelo', 'repolho', 'fruto', 'brilho', 'cristal', 'queijo', 'pao'];
function artigo(k) { const n = nomeDe(k), s = n[0].toLowerCase() + n.slice(1); return (k === 'tempero' ? 'as ' : MASC.includes(k) ? 'o ' : 'a ') + s; }
/* gesto de cada coleta; o que não está aqui é só pegar */
const JEITO = {
  agua: ['segura', 'Segure: puxar a água'], brasa: ['segura', 'Segure: apanhar a brasa'], essencia: ['segura', 'Segure: encher de essência'], luar: ['segura', 'Segure: guardar a luz'], brilho: ['segura', 'Segure: captar o brilho'],
  cenoura: ['puxa', 'Puxe a cenoura'], repolho: ['puxa', 'Puxe o repolho'], abobora: ['puxa', 'Puxe a abóbora'], pimenta: ['puxa', 'Puxe a pimentinha'], cogumelo: ['puxa', 'Puxe o cogumelo'], flor: ['puxa', 'Puxe a flor'], ninfeia: ['puxa', 'Puxe a flor do lago'], palha: ['puxa', 'Puxe a palha'], folha: ['puxa', 'Puxe a folha'], fruto: ['puxa', 'Puxe o fruto'],
  cera: ['esfrega', 'Raspe a cera'], ferro: ['esfrega', 'Raspe a limalha'], queijo: ['esfrega', 'Corte o queijo'], pao: ['esfrega', 'Corte o pão'], tempero: ['esfrega', 'Sacuda as especiarias'], farinha: ['esfrega', 'Sacuda a farinha'], cristal: ['bate', 'Quebre o cristal'], ...COLHE
}, SINAL = { segura: '●', puxa: '↑', esfrega: '↔', bate: '×4' };
const FAIXA = { baixo: [22, 42], medio: [48, 68], alto: [74, 94] }, CALD = [-1.5, 37, 52.5];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const embaralha = L => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
const estrelas = n => `<span class="jg-e" role="img" aria-label="${n} de 3 estrelas">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;

/* ---------- o jogo ---------- */
export function criaJogo({ casa, entra, LS, nuvem }) {
  const CQ = new URLSearchParams(location.search), S = {}; carrega(LS('jogo') || {});
  function carrega(o) { const r = Object.assign({ feitas: {}, atual: null, cesto: {}, horta: [], peixes: {}, segredos: [], visto: {}, vila: {}, em: 0 }, o); for (const k of ['feitas', 'cesto', 'peixes', 'visto', 'vila']) if (!r[k] || typeof r[k] !== 'object') r[k] = {}; if (!Array.isArray(r.segredos)) r.segredos = []; for (const k of ['amigo', 'dia', 'papo', 'dom']) r.vila = { ...r.vila, [k]: { ...r.vila[k] } }; r.horta = VASOS.map((_, i) => SEMENTES[r.horta?.[i]?.k] ? r.horta[i] : null); if (r.atual && !MISSOES.some(m => m.id === r.atual.id)) r.atual = null; Object.assign(S, r); }
  let raiz = null, tela = null, oferta = null, folga = true, recado = '', ruim = false, prog = 0, ponto = null, receita = null, ultimo = null, tic = 0; // tela: null, 'convite', 'missao', 'fim', 'grimorio', 'receita', 'inventario', 'passeio', 'livre', 'pesca', 'vila' ou 'vizinho'
  let viz = null, livre = null, pesca = null, levou = null, ladrao = null, ajudaEm = 0, lugares = {}, sinalH = '', passoEm = [0, 0, 0], envioT = 0, ligada = false, chamada = null, mudo = LS('jogoMudo') === true; ligaSom(!mudo); // livre: caldeirão livre; pesca: { f, ... }; levou: ingrediente nas mãos de uma criatura
  const salva = () => { S.em = Date.now(); LS('jogo', S); if (ligada) { clearTimeout(envioT); envioT = setTimeout(envia, 1500); } };
  async function envia() { if (!nuvem?.pode()) return; const { fim, ...d } = S; try { await nuvem.grava(d); } catch (e) { console.warn('jogo: não gravou na conta', e?.message || e); } }
  async function sincroniza() { // junta o que está na conta com o que está no aparelho: conquistas nunca se perdem; missão, cesto e canteiro valem os mais novos
    if (!nuvem?.pode()) return; let r; try { r = await nuvem.le(); } catch (e) { console.warn('jogo: não leu a conta', e?.message || e); return; }
    if (r) { for (const c of ['feitas', 'peixes']) { S[c] = { ...S[c] }; for (const k in r[c] || {}) S[c][k] = Math.max(S[c][k] || 0, r[c][k]); } const V = S.vila, R = r.vila || {}; for (const c of ['amigo', 'papo', 'dom']) for (const k in R[c] || {}) V[c][k] = Math.max(V[c][k] || 0, R[c][k]); for (const k in R.dia || {}) if (R.dia[k] > (V.dia[k] || '')) V.dia[k] = R.dia[k]; S.segredos = [...new Set([...S.segredos, ...(r.segredos || [])])]; if ((r.em || 0) > S.em && !(tela && tela !== 'grimorio')) carrega({ ...S, atual: r.atual, cesto: r.cesto, horta: r.horta, visto: r.visto, em: r.em }); LS('jogo', S); }
    ligada = true; envia(); if (raiz && (!tela || tela === 'grimorio')) desenha();
  }
  const M = id => MISSOES.find(m => m.id === id), total = () => Object.keys(S.feitas).length, nivel = () => NIVEIS.filter(n => total() >= n[0]).pop()[1];
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const tem = () => { const a = S.atual, m = M(a.id); return Object.entries(m.leva).every(([k, n]) => (a.tem[k] || 0) >= n); };
  const temRaro = m => m.raro && !S.feitas[m.id] && (S.cesto[m.raro] || 0) > 0, pedivel = m => !m.final && (!m.raro || temRaro(m)), poeCesto = (k, n = 1) => { S.cesto[k] = Math.max(0, (S.cesto[k] || 0) + n); if (!S.cesto[k]) delete S.cesto[k]; };
  const escolhe = quem => { const L = MISSOES.filter(m => m.de === quem && pedivel(m)).sort((a, b) => !!b.raro - !!a.raro), n = L.filter(m => !S.feitas[m.id]); return (n[0] || L[Math.floor(Math.random() * L.length)]).id; };
  const alguem = () => { const L = Object.keys(GENTE), r = L.filter(q => MISSOES.some(m => m.de === q && temRaro(m))), n = r.length ? r : L.filter(q => MISSOES.some(m => m.de === q && pedivel(m) && !S.feitas[m.id])); const P = (n.length ? n : L).filter(q => q !== ultimo); const q = (P.length ? P : L)[Math.floor(Math.random() * (P.length || L.length))]; ultimo = q; return q; };
  const distrai = m => { const L = embaralha(Object.keys(ITENS).filter(k => !m.leva[k] && !DO_CESTO.includes(k))), um = Object.keys(LUGARES).map(l => L.find(k => ITENS[k][1] === l)).filter(Boolean); return [...new Set([...um, ...L.slice(0, 5)])]; }; // coisas que também brilham, mas não entram na receita: pelo menos uma em cada lugar
  /* quem joga tem prioridade: o trabalho do Claude só toma o mago depois de um minuto sem mexer */
  let mexeu = -1e6, chamou = false; for (const n of ['pointerdown', 'pointermove', 'keydown']) document.addEventListener(n, () => { mexeu = performance.now(); }, { passive: true, capture: true });
  const comMago = () => chamou || ativo() || tela === 'convite' || (tela === 'inventario' && !!inv.volta), assume = () => { mexeu = performance.now(); folga = true; };
  const jogando = () => tela === 'missao' && S.atual, ativo = () => jogando() || tela === 'vizinho' || ['passeio', 'livre', 'pesca'].includes(tela), andando = () => folga && (tela === 'passeio' || (jogando() && S.atual.fase !== 'preparo'));
  /* passo em curso: da receita, do caldeirão livre ou da pesca */
  const emP = () => !folga ? null : tela === 'livre' ? livre.f === 'poe' ? { t: 'poe' } : livre.f === 'mexe' ? { t: 'mexe', n: 3, lado: 'direita' } : null : tela === 'pesca' ? pesca.f === 'puxa' ? { t: 'manivela', n: pesca.voltas } : { t: pesca.f } : jogando() && S.atual.fase === 'preparo' ? M(S.atual.id).P[S.atual.passo] : null;
  const corAgora = () => tela === 'livre' ? livre.i.length ? ITENS[livre.i[livre.i.length - 1]][4] : '#7dff9a' : mistura(S.atual, M(S.atual.id));
  /* tempo: a hora é a do aparelho; a chuva vem em blocos de meia hora, igual para todos os aparelhos (teste: ?hora=22 e ?chuva=1) */
  const hora = () => CQ.has('hora') ? +CQ.get('hora') : new Date().getHours(), chove = () => { if (CQ.has('chuva')) return CQ.get('chuva') === '1'; const b = Math.floor(Date.now() / 18e5), x = Math.sin(b * 12.9898) * 43758.5453; return x - Math.floor(x) < .24; };
  const noTempo = k => TEMPOS[k](hora(), chove()) && Date.now() - (S.visto[k] || 0) > 36e5, noite = () => hora() >= 18 || hora() < 5;
  /* canteiro: { k: semente, t: quando foi regada (0 = seca) } */
  const ritmo = () => S.vila.dom.regador ? .5 : 1, cresc = v => v && v.t ? Math.min(1, (Date.now() - v.t) / (SEMENTES[v.k] * ritmo() * 6e4)) : 0, falta = v => { const m = Math.ceil(SEMENTES[v.k] * ritmo() * (1 - cresc(v))); return m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + m % 60 + ' min' : ''}` : `${m} min`; };
  const dura = k => { const m = SEMENTES[k] * ritmo(); return m >= 60 ? m / 60 + ' h' : m + ' min'; }, brotou = k => Date.now() - (S.visto[k] || 0) > VOLTA * (S.vila.dom.mapa ? 30e3 : 6e4);
  function regaChuva() { if (!chove()) return; let n = 0; for (const v of S.horta) if (v && !v.t) { v.t = Date.now(); n++; } if (n) salva(); }
  const ganhos = () => { const L = []; for (const q of Object.keys(GENTE)) { const n = MISSOES.filter(m => m.de === q && !m.final && S.feitas[m.id]).length; if (n > 0) L.push(q + '1'); if (n > 2) L.push(q + '2'); } if (S.feitas.final) L.push('final1'); return L; };
  const nomeGanho = k => k === 'final1' ? 'A Estrela da Calmaria' : PRESENTE[k.slice(0, -1)][k.slice(-1) - 1];

  /* o que a casa em 3D mostra: câmera, marcas dos ingredientes e cor do caldeirão */
  function cena() {
    const c = casa(); if (!c || !raiz) return; c.jogador(folga && comMago()); const a = S.atual, on = jogando() && folga;
    const x = c.x, painel = raiz.querySelector('.jg-marcas'); painel.innerHTML = ''; let L = []; const anda = andando();
    const marca = (k, nome, ic, q) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'jg-marca'; b.dataset.j = 'anda:' + k; b.setAttribute('aria-label', 'Ir até: ' + nome); b.innerHTML = `<span>${ic}</span>`; painel.append(b); return { k, el: b, nv: 1, falta: true, ...q }; };
    if (anda && tela === 'passeio') {
      const urgente = S.horta.findIndex(v => !v || !v.t || cresc(v) >= 1), W = c.vila, V = W ? [marca('praca', 'vila', icone('vila', 24), { p: [61, 34, 160], vai: [64, 190] }), ...[marca('lar', 'casa do mago', icone('vila', 24), { p: [61, 44, 168], vai: [60, 126] }), ...Object.keys(MORADORES).map(k => marca('viz:' + k, MORADORES[k].nome, icone('v_' + k, 24), { p: W.onde(k), vivo: k })), ...Object.keys(COLHE).filter(brotou).map(k => marca(k, nomeDe(k), icone(k, 24), { p: ITENS[k][2], falta: false }))].map(q => ({ ...q, vila: true }))] : [];
      L = [marca('caldeirao', 'caldeirão', icone('#7dff9a', 24), { p: [-1.5, 46, 52.5], vai: [10, 54], lugar: 'lab' }), marca('pesca', 'píer', icone('peixe', 24), { p: [1, 32, 114], vai: [1, 110] }),
        ...S.horta.map((v, i) => marca('vaso' + i, 'canteiro ' + (i + 1), icone(!v ? 'semente' : !v.t ? 'agua' : v.k, 24), { p: [VASOS[i], 34, 149], vai: [VASOS[i], 140], falta: i === urgente })),
        ...Object.keys(TEMPOS).filter(noTempo).map(k => marca(k, nomeDe(k), icone(k, 24), { p: ITENS[k][2] })), ...V];
    } else if (anda) {
      const m = M(a.id);
      if (a.fase === 'entrega') L = [marca('entrega', GENTE[m.de].nome, icone(m.cor, 24), { p: [64, 58, 62], vai: [76, 67], lugar: 'sala' })];
      else if (tem()) L = [marca('caldeirao', 'caldeirão', icone('#7dff9a', 24), { p: [-1.5, 46, 52.5], vai: [10, 54], lugar: 'lab' })];
      else { const falta = Object.keys(m.leva).filter(k => (a.tem[k] || 0) < m.leva[k]); L = [...a.outros.filter(k => !m.leva[k]), ...falta].filter(k => k !== levou).map(k => marca(k, nomeDe(k), icone(k, 24), { p: ITENS[k][2], lugar: ITENS[k][1], nv: ITENS[k][1] === 'quarto' ? 2 : 1, falta: falta.includes(k) })); if (ladrao) L.push(marca('ladrao', nomeDe(ladrao.k), icone(ladrao.k, 24), { p: ladrao.p })); }
    }
    if (tela === 'passeio') L.forEach(q => { q.passeio = true; }); lugares = Object.fromEntries(L.map(q => [q.k, q.p]));
    raiz.querySelector('.jg-ctl').hidden = !anda; if (!anda) { paraTudo(); perto(null); } if (!(jogando() && folga && a.fase === 'coleta')) x?.some(), levou = ladrao = null;
    const pescando = (tela === 'pesca' || tela === 'vizinho' || (tela === 'inventario' && inv.volta && !(inv.volta === 'missao' && a?.fase === 'preparo'))) && folga, mexendo = tela === 'livre' && folga; c.marcas(L); c.guia(anda ? L : pescando ? [] : null); c.mexendo(mexendo); c.conversa(tela === 'vizinho' && folga ? viz.q : null); c.botas(S.vila.dom.botas, S.vila.dom.ferradura); c.vila?.enfeita(S.vila.dom); c.vila?.festa(!!S.vila.dom.festa); vizFala();
    if (!anda && !pescando) c.foco((tela === 'fim' || (mexendo && livre.f === 'fim' && livre.r)) && !calmo() ? 'sala' : (on && a.fase === 'preparo') || mexendo ? 'caldeirao' : null);
    if (on && a.fase === 'preparo') c.caldo(mistura(a, M(a.id))); if (mexendo) c.caldo(corAgora());
    if (x) { x.presentes(ganhos()); mostraHorta(true); x.chuva(chove()); x.vara(tela === 'pesca' && folga && pesca.f !== 'fim' ? pesca.f : null); x.turma((a?.id === 'final' && folga) || (tela === 'fim' && S.fim?.id === 'final') || oferta?.id === 'final'); }
    mede();
  }
  function mostraHorta(ja) { const s = S.horta.map(v => v ? v.k + (v.t ? Math.floor(cresc(v) * 8) : '-') : '0').join(); if (!ja && s === sinalH) return false; const mudou = s !== sinalH; sinalH = s; if (mudou || ja) casa()?.x?.horta(S.horta.map(v => v && { k: v.k, f: cresc(v) })); return mudou; }
  /* guiar o mago: teclado, alavanca na tela ou toque no chão (este fica no casa3d.js) */
  const teclas = new Set(), alav = { id: null, x: 0, y: 0 }; let aqui = null;
  const TECLA = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] };
  const guiando = () => andando() && raiz && !document.querySelector('dialog[open]');
  function manda() { let x = alav.x, y = alav.y; for (const t of teclas) { x += TECLA[t][0]; y += TECLA[t][1]; } const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } casa()?.direcao(x, y); }
  function paraTudo() { teclas.clear(); alav.id = null; alav.x = alav.y = 0; const b = raiz?.querySelector('.jg-alav i'); if (b) b.style.transform = ''; casa()?.direcao(0, 0); }
  /* o que dá para fazer em cada ponto: [gesto ou null, texto, desenho, ação] */
  function oFazer(k) {
    if (k === 'caldeirao') return tela === 'passeio' ? [null, 'Inventar uma poção', '#7dff9a', 'livre'] : [null, 'Usar o caldeirão', '#7dff9a', 'prepara'];
    if (k === 'entrega') { const m = M(S.atual.id); return [null, 'Entregar para ' + GENTE[m.de].nome, m.cor, 'entrega']; }
    if (k === 'ladrao') return [null, 'Pegar de volta', ladrao?.k || 'cesto', 'recupera']; if (k === 'pesca') return [null, 'Pescar', 'peixe', 'pesca'];
    if (k.startsWith('viz:')) { const q = k.slice(4); return [null, 'Falar com ' + MORADORES[q].nome, 'v_' + q, 'vizinho:' + q]; } if (k === 'praca') return [null, 'Descer para a vila', 'vila', 'anda:praca']; if (k === 'lar') return [null, 'Voltar para casa', 'vila', 'anda:lar'];
    if (k.startsWith('vaso')) { const n = k.slice(4), v = S.horta[n]; return !v ? [null, 'Escolha uma semente', 'semente', 'nada'] : !v.t ? ['segura', 'Segure: regar', 'agua', 'rega:' + n] : cresc(v) >= 1 ? ['puxa', 'Colha: ' + nomeDe(v.k).toLowerCase(), v.k, 'colhe:' + n] : [null, 'Pronta em ' + falta(v), v.k, 'nada']; }
    if (TEMPOS[k]) return [k === 'chuva' ? 'puxa' : 'segura', (k === 'chuva' ? 'Puxe: ' : 'Segure: ') + nomeDe(k).toLowerCase(), k, 'pega:' + k];
    const [g, txt] = JEITO[k] || [null, 'Coletar ' + nomeDe(k).toLowerCase()]; return [g, txt, k, 'pega:' + k];
  }
  const faz = t => { const [k, ...r] = t.split(':'); ACOES[k]?.(r.join(':')); };
  function perto(k) { // o que dá para fazer onde o mago está
    const mudou = k !== aqui, vaso = q => tela === 'passeio' && q?.startsWith('vaso'), refaz = mudou && (vaso(k) || vaso(aqui)); if (mudou) { larga(); if (k && ruim && jogando()) avisa(''); } aqui = k; esf = 0; const b = raiz?.querySelector('.jg-col'); if (!b) return; b.hidden = !k; b.style.transform = ''; delete b.dataset.j; delete b.dataset.g;
    if (k) { const [g, txt, ic, acao] = oFazer(k); if (g) b.dataset.g = 'col'; else b.dataset.j = acao; b.classList.toggle('so', acao === 'nada'); b.innerHTML = `<em></em><i>${icone(ic, 24)}</i><span>${txt}</span>${g ? `<u class="${g}" aria-hidden="true">${SINAL[g]}</u>` : ''}`; }
    if (refaz) pinta(); // o painel mostra as sementes do vaso
  }
  const avisa = (t, r = false) => { diz(t, r); const m = raiz?.querySelector('.jg-m'); if (m) { m.textContent = t; m.classList.toggle('ruim', r); } }; // muda o recado sem redesenhar o painel

  /* ---------- gestos: puxar, segurar, esfregar, bater, arrastar, girar ---------- */
  let ges = null, esf = 0, volta = 0, ang = 0, calor = 0, dentro = 0, nivelF = 0, baixou = false, relogio = 0, tTecla = -1e4, fagulha = 0; // ges: gesto em curso { t, id, el, x, y, ... }
  function larga() { if (!ges) return; ges.fant?.remove(); ges = null; raiz?.querySelector('.jg-cald')?.classList.remove('pega'); const b = raiz?.querySelector('.jg-col'); if (b) b.style.transform = ''; }
  function esforco(n) { // progresso da coleta, de 0 a 1
    if (!aqui || !oFazer(aqui)[0]) return; const [gg, , ic, acao] = oFazer(aqui), corI = ITENS[ic]?.[4] || '#ffe08a', onde3 = lugares[aqui]; esf = Math.max(0, Math.min(1, n)); const e = raiz.querySelector('.jg-col em'); if (e) e.style.width = esf * 100 + '%'; const t = performance.now(); if (esf && t - fagulha > 160) { fagulha = t; casa()?.respinga(corI, 3, onde3); som(gg === 'segura' ? 'agua' : gg); }
    if (esf >= 1) { larga(); casa()?.respinga(corI, 14, onde3); esf = 0; faz(acao); }
  }
  const serve = () => { if (!jogando() || !ITENS[aqui]) return true; if (M(S.atual.id).leva[aqui]) return true; ACOES.pega(aqui); return false; }; // o que não é da receita avisa logo, sem esforço à toa
  function gira(d) { // d em radianos, positivo para a direita
    const w = passo('manivela'), p = w || passo('mexe'); if (!p) return; ang += d; volta += w ? Math.abs(d) : p.lado === 'direita' ? d : -d; const c = raiz.querySelector(w ? '.jg-roda i' : '.jg-cald i'); if (c) c.style.transform = `rotate(${ang}rad)`;
    if (volta < -1.9) { volta = prog = 0; larga(); erra('Lado errado! A poção espirrou. Comece as voltas de novo.'); return; }
    const t = performance.now(); if (t - fagulha > 220 && Math.abs(d) > .01) { fagulha = t; if (w) som('manivela'); else { casa()?.respinga(corAgora(), 3); som('bolha'); } }
    const n = Math.max(0, Math.floor(volta / (Math.PI * 2) + .02)); if (n > prog) { prog = n; if (prog >= p.n) { larga(); avanca('Bem mexido.'); } else mostraBarra(p.n); }
  }
  function soca() { const p = passo('moe'); if (!p) return; prog++; som('pilao'); casa()?.respinga(ITENS[p.x][4], 4, [10, 40, 79]); if (prog >= 6) { larga(); avanca('Moído.'); } else mostraBarra(6); }
  function sopra() { const p = passo('fogo'); if (!p) return; calor += 9; som('fole'); casa()?.respinga('#ff8a2b', 3, [-2, 28, 52]); if (calor >= 100) { calor = dentro = 0; erra('Fogo demais! Deixe baixar e bombeie com calma.'); } }
  const mostraBarra = t => { const b = raiz.querySelector('.jg-pr'); if (b) b.outerHTML = barra(prog, t); };
  function rabo() { // o bico do balão aponta para quem fala
    const c = casa(), r = raiz.querySelector('.jg-rabo'), l = viz?.f === 'papo' ? viz.L[viz.i] : null, eu = typeof l === 'string' && l[0] === '>', P = c?.info().pos; if (!P || !c.vila) return; const p = eu ? [P.x, P.y, P.z] : [...c.vila.onde(viz.q)]; if (!eu) p[1] = P.y;
    const b = raiz.querySelector('.jg-p'), x = b.offsetLeft, m = Math.max(x + 34, Math.min(x + b.offsetWidth - 34, c.tela(p)[0])); r.style.left = m + 'px'; r.classList.toggle('eu', eu);
  }
  function tique() { // 25 vezes por segundo, só com a missão aberta
    if (!raiz || !ativo() || !folga) return; const t = performance.now(), dt = Math.min(.1, (t - relogio) / 1000), a = S.atual; relogio = t; laço('chuva', chove() ? .12 : 0);
    if (andando()) { const i = casa()?.info().pos; if (i && Math.hypot(i.x - passoEm[0], i.z - passoEm[1]) > 11) { if (passoEm[2]) som('passo'); passoEm = [i.x, i.z, 1]; } }
    if (jogando() && a.fase === 'coleta' && ajudaEm && t > ajudaEm) { ajudaEm = 0; ajudante(); }
    if (tela === 'vizinho') { rabo(); return; }
    if (tela === 'passeio' && mostraHorta()) { regaChuva(); cena(); if (aqui) perto(aqui); }
    if (andando()) { if (ges?.t === 'segura') esforco(esf + dt / 1.3); else if (esf > 0 && !ges && (!aqui || oFazer(aqui)[0] !== 'bate')) esforco(esf - dt * .35); return; }
    const p = emP(), q = s => raiz.querySelector(s); if (!p) return;
    if (p.t === 'lanca') { if (ges?.t === 'lanca') { pesca.forca = Math.min(100, pesca.forca + dt * 75); const b = q('.jg-forca b'); if (b) b.style.width = pesca.forca + '%'; } }
    else if (p.t === 'espera') { if (t > pesca.ate) { pesca.f = 'fisga'; pesca.ate = t + (calmo() ? 5000 : 1700); som('fisga'); desenha(); } }
    else if (p.t === 'fisga') { if (t > pesca.ate) { pesca = novaPesca(); diz('Escapou! Tente de novo.', true); desenha(); } }
    if (p.t === 'mexe' || p.t === 'poe') { const o = q('.jg-cald'), c = casa()?.tela(CALD), e = casa()?.tela([CALD[0] + 9, CALD[1], CALD[2]]); if (c) { const r = Math.max(62, Math.hypot(e[0] - c[0], e[1] - c[1]) * 1.25); o.style.cssText = `left:${c[0] - r}px;top:${c[1] - r}px;width:${r * 2}px;height:${r * 2}px`; } }
    else if (p.t === 'ponto') { const b = q('.jg-ponto b'); if (b) b.style.left = onde() + '%'; }
    else if (p.t === 'fogo' && !calmo()) { calor = Math.max(0, calor - dt * 15); const [x, y] = FAIXA[p.x], bom = calor >= x && calor <= y; dentro = bom ? dentro + dt : Math.max(0, dentro - dt); const b = q('.jg-termo b'); if (b) { b.style.left = calor + '%'; q('.jg-termo').classList.toggle('bom', bom); q('.jg-termo u').style.width = Math.min(1, dentro / 1.4) * 100 + '%'; } if (dentro >= 1.4) avanca('Fogo no ponto.'); }
    else if (p.t === 'frasco') { if (ges?.t === 'enche') { nivelF += dt * 42; if (t - fagulha > 130) { fagulha = t; som('agua'); } if (nivelF >= 100) { nivelF = 0; larga(); erra('Transbordou! Encha de novo, com calma.'); return; } } const b = q('.jg-frasco i'); if (b) b.style.height = nivelF + '%'; }
  }
  function soltaFrasco() { if (!passo('frasco')) return; if (nivelF >= 70 && nivelF <= 92) { nivelF = 0; avanca(''); } else if (nivelF > 92) { nivelF = 0; erra('Cheio demais! A rolha não entra.'); } else avisa('Falta um pouco. Encha até a marca.'); }
  function comeca(e, el) {
    const g = el.dataset.g, base = { id: e.pointerId, el, x: e.clientX, y: e.clientY, ux: e.clientX, uy: e.clientY }; larga();
    if (g === 'col') { const t = aqui && oFazer(aqui)[0]; if (!guiando() || !t || !serve()) return; if (t === 'bate') { esforco(esf + .25); return; } ges = { t, ...base }; }
    else if (g === 'poe') { const f = el.querySelector('img').cloneNode(); f.className = 'jg-fant'; f.style.left = e.clientX + 'px'; f.style.top = e.clientY + 'px'; document.body.append(f); raiz.querySelector('.jg-cald').classList.add('pega'); ges = { t: g, ...base, k: el.dataset.item, fant: f }; }
    else if (g === 'mexe' || g === 'manivela') { const q = el.getBoundingClientRect(); ges = { t: g, ...base, cx: q.x + q.width / 2, cy: q.y + q.height / 2, a: null }; move(e); }
    else if (g === 'fole') { sopra(); return; } else ges = { t: g, ...base };
    try { el.setPointerCapture(e.pointerId); } catch (_) { }
  }
  function move(e) {
    const g = ges; if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.ux, dy = e.clientY - g.uy; g.ux = e.clientX; g.uy = e.clientY;
    if (g.t === 'puxa') { const d = Math.max(0, g.y - e.clientY); g.el.style.transform = `translate(var(--cx),${-Math.min(26, d * .3)}px)`; esforco(d / 95); }
    else if (g.t === 'esfrega') { g.el.style.transform = `translate(calc(var(--cx) + ${Math.max(-14, Math.min(14, (e.clientX - g.x) * .2))}px),0)`; esforco(esf + Math.abs(dx) / 460); }
    else if (g.t === 'poe') { g.fant.style.left = e.clientX + 'px'; g.fant.style.top = e.clientY + 'px'; raiz.querySelector('.jg-cald').classList.toggle('em', noCald(e)); }
    else if (g.t === 'mexe' || g.t === 'manivela') { const x = e.clientX - g.cx, y = e.clientY - g.cy; if (Math.hypot(x, y) < 14) { g.a = null; return; } const a = Math.atan2(y, x); if (g.a === null) { ang = a; g.a = a; gira(0); return; } const d = Math.atan2(Math.sin(a - g.a), Math.cos(a - g.a)); g.a = a; gira(d); }
    else if (g.t === 'moe') { g.v = Math.max(0, Math.min(44, (g.v || 0) + dy)); g.el.querySelector('b').style.transform = `translateY(${g.v}px)`; if (g.v < 12) baixou = false; if (g.v > 36 && !baixou) { baixou = true; soca(); } }
  }
  const noCald = e => { const q = raiz.querySelector('.jg-cald').getBoundingClientRect(); return Math.hypot(e.clientX - q.x - q.width / 2, e.clientY - q.y - q.height / 2) < q.width / 2 + 14; };
  function termo(e) { const g = ges; if (!g || e.pointerId !== g.id) return; const em = g.t === 'poe' && e.type === 'pointerup' && noCald(e); larga(); if (g.t === 'poe') { if (em) ACOES.poe(g.k); else avisa('Arraste até o caldeirão.'); } else if (g.t === 'puxa') esforco(0); else if (g.t === 'enche') soltaFrasco(); else if (g.t === 'lanca') lancou(); else if (g.t === 'moe') { g.el.querySelector('b').style.transform = ''; baixou = false; } }
  /* ---------- pesca ---------- */
  const novaPesca = () => ({ f: 'lanca', forca: 0 });
  function lancou() { if (!passo('lanca')) return; if (pesca.forca < 20) { pesca.forca = 0; avisa('Segure um pouco mais e solte.'); return; } som('joga'); pesca = { f: 'espera', forca: pesca.forca, ate: performance.now() + (2200 + Math.random() * 4500) * (chove() ? .6 : 1) * (S.vila.dom.anzol ? .5 : 1) }; diz(''); desenha(); }
  function pescou() { const L = Object.entries(PEIXES).filter(([, p]) => !p[2] || (p[2] === 'noite' ? noite() : chove())), peso = ([k, p]) => p[1] * (['concha', 'carpa'].includes(k) ? .6 + pesca.forca / 80 : 1); let x = Math.random() * L.reduce((s, q) => s + peso(q), 0), r = L[0]; for (const q of L) if ((x -= peso(q)) <= 0) { r = q; break; }
    const [k, p] = r, nova = !S.peixes[k], ganha = p[3] && Math.random() < p[4] ? p[3] : null; S.peixes[k] = (S.peixes[k] || 0) + 1; if (ganha) poeCesto(ganha); if (FRESCO.includes(k)) poeCesto('pescado', S.vila.dom.rede ? 2 : 1); salva(); som('certo'); pesca = { f: 'fim', k, nova, ganha, b: k === 'bilhete' ? BILHETES[Math.floor(Math.random() * BILHETES.length)] : '' }; diz(''); desenha(); }
  /* ---------- vila: amizade, conversa e troca ---------- */
  const hoje = () => new Date().toLocaleDateString('sv'), amigo = q => S.vila.amigo[q] || 0, trocasDe = q => MORADORES[q].trocas.map(t => t === 'dia' ? DO_DIA[Math.floor((Date.now() / 6e4 - new Date().getTimezoneOffset()) / 1440) % DO_DIA.length] : t);
  const paga = d => Object.entries(d).every(([k, n]) => (S.cesto[k] || 0) >= n), coracoes = n => `<span class="jg-c" role="img" aria-label="Amizade: ${n} de 5">${'♥'.repeat(n)}<i>${'♥'.repeat(5 - n)}</i></span>`;
  function gosta(q) { if (amigo(q) >= 5) return ''; const n = S.vila.amigo[q] = amigo(q) + 1; som('chega'); return n === 3 && !S.vila.dom[MORADORES[q].dom[0]] ? ' Você liberou uma troca especial!' : ' A amizade cresceu.'; }
  const vizFala = () => { const l = tela === 'vizinho' && viz.f === 'papo' && typeof viz.L[viz.i] === 'string' ? viz.L[viz.i] : null; casa()?.vila?.fala(l ? l[0] === '>' ? 'mago' : viz.q : null); };
  function fimPapo() { const q = viz.q, D = S.vila.dia[q] !== hoje(); S.vila.papo[q] = (S.vila.papo[q] || 0) + 1; let t = ''; if (D) { S.vila.dia[q] = hoje(); t = gosta(q).trim(); } salva(); viz.f = 'oi'; diz(t); desenha(); }
  /* ---------- caldeirão livre ---------- */
  function provou() { const s = [...livre.i].sort().join(), r = SEGREDOS.find(q => [...q.leva].sort().join() === s), perto2 = !r && SEGREDOS.some(q => q.leva.filter(k => livre.i.includes(k)).length === 2); for (const k of livre.i) if (DO_CESTO.includes(k)) poeCesto(k, -1);
    const nova = r && !S.segredos.includes(r.id); if (nova) S.segredos.push(r.id); salva(); livre = { ...livre, f: 'fim', r, nova, t: r ? '' : FRACASSOS[Math.floor(Math.random() * FRACASSOS.length)], perto2 }; som(r ? 'vitoria' : 'erro'); casa()?.respinga(r ? r.cor : '#6f7789', 26); if (r) efeito(r.ef); diz(''); desenha(); }
  const efeito = id => { casa()?.x?.efeito(id); som('efeito'); };
  /* ---------- criaturas ajudantes (e arteiras) ---------- */
  const CRIAS = { gnomo: 'O gnomo', tomate: 'O tomate', goblin: 'O duende', raposa: 'A raposa', sapo: 'O sapo mago', garfo: 'O goblin do garfo' };
  function ajudante() {
    const a = S.atual, m = M(a.id), F = Object.keys(m.leva).filter(k => (a.tem[k] || 0) < m.leva[k] && k !== aqui && !DO_CESTO.includes(k)); if (F.length < 2 || !casa()?.x || calmo()) return;
    const k = F[Math.floor(Math.random() * F.length)], L = Object.keys(CRIAS), f = CQ.get('ajuda'), q = L[Math.floor(Math.random() * L.length)], apronta = f ? f === 'esconde' : Math.random() < .35, [x, , z] = ITENS[k][2], item = nomeDe(k).toLowerCase(), vale = () => S.atual === a && a.fase === 'coleta' && jogando();
    casa().x.ajudante(q, { x, z, nv: ITENS[k][1] === 'quarto' ? 2 : 1 }, apronta, (o, onde) => {
      if (!vale()) return false;
      if (o === 'pegou') { if ((a.tem[k] || 0) >= m.leva[k]) return false; levou = k; som('chega'); avisa(apronta ? `${CRIAS[q]} pegou: ${item}. E saiu correndo!` : `${CRIAS[q]} achou: ${item}. Já está trazendo.`); cena(); }
      if (o === 'trouxe') { levou = null; a.tem[k] = Math.min(m.leva[k], (a.tem[k] || 0) + 1); salva(); som('coleta'); diz(tem() ? 'Tudo pronto! Leve o mago ao caldeirão.' : `${CRIAS[q]} entregou: ${item}.`); desenha(); }
      if (o === 'escondeu') { ladrao = { k, q, p: onde }; casa().esquece('ladrao'); avisa(`${CRIAS[q]} se escondeu com: ${item}. Vá buscar!`); cena(); }
    });
  }
  function teclaPreparo(e) { // as mesmas ações pelo teclado
    const p = emP(); if (!p || e.target.closest?.('button:not([data-g]),a,summary')) { if (!(p?.t === 'palavra' && e.key.length === 1 && e.key !== ' ')) return; }
    const esp = e.code === 'Space' || e.code === 'Enter'; let ok = true;
    if (p.t === 'lanca' && esp) { if (!e.repeat) ges = { t: 'lanca', id: 'tecla' }; } else if (p.t === 'fisga' && esp) ACOES.fisga(); else if (p.t === 'manivela' && (e.code === 'ArrowRight' || e.code === 'ArrowLeft')) gira(Math.PI / 2);
    else if (p.t === 'mexe' && (e.code === 'ArrowRight' || e.code === 'ArrowLeft')) gira(e.code === 'ArrowRight' ? Math.PI / 2 : -Math.PI / 2);
    else if (p.t === 'moe' && esp) { if (!e.repeat) soca(); } else if (p.t === 'fogo' && esp && !calmo()) { if (!e.repeat) sopra(); }
    else if (p.t === 'frasco' && esp) { if (!e.repeat) ges = { t: 'enche', id: 'tecla' }; }
    else if (p.t === 'palavra' && /^\p{L}$/u.test(e.key)) { const n = ponto.op.findIndex((l, i) => !ponto.ja.includes(i) && l === e.key.toUpperCase()); ACOES.letra(n); } else ok = false;
    if (ok) { e.preventDefault(); tTecla = performance.now(); }
  }
  function puxa(e) { const a = raiz.querySelector('.jg-alav'), q = a.getBoundingClientRect(), R = q.width / 2; let x = (e.clientX - q.left - R) / (R * .7), y = (e.clientY - q.top - R) / (R * .7); const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } a.firstElementChild.style.transform = `translate(${x * R * .5}px,${y * R * .5}px)`; [alav.x, alav.y] = m < .18 ? [0, 0] : [x, y]; manda(); }
  function mistura(a, m) { const k = a.passo / m.P.length, h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h('#7dff9a'), B = h(m.cor); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); }
  function mede() { if (tela === 'inventario') { casa()?.desvio(0, 0); return; } // o painel empurra a cena para o lado (ou para cima, no celular e nas conversas da vila)
    const c = casa(), p = raiz?.querySelector('.jg-p'), s = raiz?.parentElement; if (!c || !s) return; if (!p || !tela) { c.desvio(0, 0); return; } raiz.style.setProperty('--pb', p.offsetHeight + 'px'); const largo = s.clientWidth > 760 && tela !== 'vizinho'; c.desvio(largo ? (p.offsetWidth + 24) / 2 : 0, largo ? 0 : p.offsetHeight / 2);
  }

  /* ---------- inventário do mago ---------- */
  let inv = { aba: 'mochila', lado: 'mago', k: null, volta: null }, retrato = ''; // volta: a tela de onde o jogador veio ('passeio' ou 'missao'); lado: metade à mostra no celular; k: item, ou 'd_' + equipamento
  const juntos = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' e ' + L[L.length - 1], VIZ = Object.entries(MORADORES), QUANDO = { orvalho: 'aparece de manhã', sol: 'aparece à tarde', raio: 'aparece à noite', chuva: 'aparece quando chove' };
  function vemDe(k) { const l = ITENS[k][1], L = VIZ.filter(([q]) => trocasDe(q).some(t => t[1][k])).map(([, m]) => m.nome), a = LUGARES[l] ? 'fica em: ' + LUGARES[l].toLowerCase() : l === 'vila' ? 'colha na vila' : l === 'pesca' ? 'pesque no lago' : l === 'canteiro' ? 'plante no canteiro' : QUANDO[k], t = L.length ? 'troque com ' + juntos(L) : ''; const s = [a, t].filter(Boolean).join(' ou '); return s[0].toUpperCase() + s.slice(1) + '.'; }
  function serveA(k) { if (LUGARES[ITENS[k][1]]) return 'Guardado para a missão.'; const L = VIZ.filter(([q, m]) => trocasDe(q).some(t => t[0][k]) || (!S.vila.dom[m.dom[0]] && m.dom[3][k])).map(([, m]) => m.nome), P = MISSOES.filter(m => m.leva[k] && !S.feitas[m.id]).length, s = [L.length ? 'troca com ' + juntos(L) : '', P ? P > 1 ? `${P} poções raras` : 'uma poção rara' : ''].filter(Boolean); return 'Serve para ' + (s.length ? juntos(s) : 'inventar no caldeirão livre') + '.'; }
  const soma = o => Object.values(o).reduce((s, n) => s + n, 0), temItem = k => S.cesto[k] || 0, daMissao = () => S.atual ? Object.entries(S.atual.tem).filter(([, n]) => n > 0) : [];
  const poder = () => soma(S.feitas) * 100 + soma(S.vila.amigo) * 50 + soma(S.vila.dom) * 250 + S.segredos.length * 150 + Object.keys(S.peixes).length * 80;
  const barraS = (t, cor, a, b) => `<li><span>${t}</span><i class="${cor}"><u style="width:${Math.min(100, a / b * 100)}%"></u><b>${a} / ${b}</b></i></li>`;
  function detalhe() {
    const k = inv.k, m = k?.startsWith('d_') && VIZ.find(([, x]) => 'd_' + x.dom[0] === k); if (!k) return `<div class="rpg-d vazio"><p>Toque num item ou equipamento.</p></div>`;
    if (!m) return `<div class="rpg-d">${icone(k, 40)}<p><b>${nomeDe(k)}</b>${vemDe(k)} ${serveA(k)}</p></div>`;
    const [q, { nome, dom: [id, titulo, faz2, custo] }] = m, n = amigo(q); return `<div class="rpg-d">${icone(k, 40)}<p><b>${titulo}</b>${faz2}. ${S.vila.dom[id] ? 'Já é seu.' : n < 3 ? `Junte 3 ♥ com ${nome} (tem ${n}).` : `${nome} troca por ${juntos(Object.entries(custo).map(([c, x]) => `${x}× ${nomeDe(c).toLowerCase()}`))}.`}</p></div>`;
  }
  const casinha = (k, n, cls = '') => `<li><button type="button" data-j="item:${k}" class="${n ? '' : 'nao '}${cls}" aria-pressed="${inv.k === k}" aria-label="${nomeDe(k)}: ${n || 'nenhum'}${cls ? ', da missão' : ''}">${icone(k, 32)}${n ? `<b>${n}</b>` : ''}</button></li>`;
  function ladoMago() {
    const n = total(), i = NIVEIS.filter(q => n >= q[0]).length, prox = NIVEIS[i], de = NIVEIS[i - 1][0];
    return `<section class="rpg-m" aria-label="Mago"><div class="rpg-n"><b>Nível ${i}</b><span>${nivel()}</span><small>${prox ? `Faltam ${prox[0] - n} ${prox[0] - n > 1 ? 'poções' : 'poção'}` : 'Nível máximo'}</small><i><u style="width:${prox ? (n - de) / (prox[0] - de) * 100 : 100}%"></u></i></div>`
      + `<div class="rpg-e"><div class="rpg-f">${retrato ? `<img src="${retrato}" alt="O mago">` : icone('mago', 96)}</div>${VIZ.map(([, m]) => { const id = m.dom[0], ok = S.vila.dom[id]; return `<button type="button" data-j="item:d_${id}" class="${ok ? 'ok' : 'nao'}" aria-pressed="${inv.k === 'd_' + id}" aria-label="${m.dom[1]}: ${ok ? 'equipado' : 'falta ganhar'}">${icone('d_' + id, 32)}</button>`; }).join('')}</div>`
      + `<p class="rpg-p"><span>Poder</span><b>${poder()}</b></p><ul class="rpg-s">${barraS('Poções', 'lar', n, MISSOES.length)}${barraS('Amizade', 'ver', soma(S.vila.amigo), VIZ.length * 5)}${barraS('Estrelas', 'our', soma(S.feitas), MISSOES.length * 3)}${barraS('Peixes', 'azu', Object.keys(S.peixes).length, Object.keys(PEIXES).length)}${barraS('Receitas', 'rox', S.segredos.length, SEGREDOS.length)}${barraS('Presentes', 'vrd', ganhos().length, 13)}</ul></section>`;
  }
  function ladoBolsa() {
    const G = daMissao(), M2 = Object.keys(S.cesto), tudo = inv.aba === 'colecao', L = tudo ? DO_CESTO.map(k => casinha(k, temItem(k))) : [...G.map(([k, n]) => casinha(k, n, 'mis')), ...M2.map(k => casinha(k, temItem(k)))], vagas = Math.max(30, Math.ceil(L.length / 6) * 6) - L.length;
    return `<section class="rpg-b" aria-label="Mochila"><div class="rpg-a" role="group" aria-label="O que mostrar">${[['mochila', 'Mochila'], ['colecao', 'Coleção']].map(([k, n]) => `<button type="button" data-j="abaInv:${k}" aria-pressed="${inv.aba === k}">${n}</button>`).join('')}</div><ul class="rpg-g">${L.join('')}${'<li class="vaga" aria-hidden="true"></li>'.repeat(vagas)}</ul><p class="rpg-c"><span>${icone('cesto', 24)}<b>${soma(S.cesto)}</b> ${soma(S.cesto) === 1 ? 'item' : 'itens'}</span><span>★ <b>${M2.length} / ${DO_CESTO.length}</b> tipos</span></p></section>`;
  }

  /* ---------- telas ---------- */
  const cab = (t, sub, fecha = 'Fechar') => `<div class="jg-h"><div><h3 tabindex="-1">${t}</h3>${sub ? `<p>${sub}</p>` : ''}</div><button type="button" class="jg-x s" data-j="mudo" aria-label="${mudo ? 'Ligar o som' : 'Desligar o som'}" title="${mudo ? 'Ligar o som' : 'Desligar o som'}" aria-pressed="${!mudo}">${ALTO(mudo)}</button><button type="button" class="jg-x" data-j="fecha" aria-label="${fecha}" title="${fecha}">×</button></div>`;
  const IRG = '<div class="jg-b"><button type="button" class="jg-l" data-j="inventario">Inventário</button><button type="button" class="jg-l" data-j="grimorio">Grimório</button></div>'; // saída para o grimório, onde também se desiste da missão
  const minis = (L, vazio) => L.length ? `<ul class="jg-q">${L.map(([k, t]) => `<li>${icone(k, 24)}${t}</li>`).join('')}</ul>` : `<p class="jg-n">${vazio}</p>`;
  const lista = (m, passo = -1) => `<ol class="jg-r">${m.P.map((p, i) => `<li${i < passo ? ' class="ok"' : i === passo ? ' class="ja" aria-current="step"' : ''}>${oQue(p)}</li>`).join('')}</ol>`;
  const T = {
    convite() { const m = M(oferta.id), g = GENTE[m.de]; return cab(g.nome, g.quem, 'Decidir depois') + `<p class="jg-fala">${m.pede}</p><p class="jg-pocao">${icone(m.cor, 40)}<b>${m.nome}</b></p><div class="jg-b"><button type="button" class="btn" data-j="aceita">Aceitar missão</button><button type="button" class="jg-l" data-j="recusa">Agora não</button></div>`; },
    missao() {
      const a = S.atual, m = M(a.id), g = GENTE[m.de]; if (!folga) return cab(m.nome, 'Em pausa') + `<p>O Claude começou a trabalhar e precisa do caldeirão. A missão continua do mesmo ponto.</p><div class="jg-b"><button type="button" class="btn" data-j="continua">Continuar</button></div>${IRG}`;
      if (a.fase === 'entrega') return cab(m.nome, 'Pronta no frasco') + `<p class="jg-pocao">${icone(m.cor, 48)}<b>Entregue para ${g.nome}</b></p>${IRG}`;
      if (a.fase === 'coleta') {
        const K = Object.keys(m.leva);
        return cab(m.nome, 'Para ' + g.nome) + `<h4>1. Junte os ingredientes</h4><ul class="jg-i">${K.map(k => { const n = a.tem[k] || 0, ok = n >= m.leva[k]; return `<li${ok ? ' class="ok"' : ''}>${icone(k)}<span>${nomeDe(k)}<small>${ok ? 'Guardado' : LUGARES[ITENS[k][1]]}</small></span><b>${n}/${m.leva[k]}</b></li>`; }).join('')}</ul>${IRG}`;
      }
      const p = m.P[a.passo]; return cab(m.nome, `Passo ${a.passo + 1} de ${m.P.length}`) + `<h4 class="jg-agora">${oQue(p)}</h4>${controle(p, a, m)}<details${receita ? ' open' : ''}><summary>Receita completa</summary>${lista(m, a.passo)}</details>${IRG}`;
    },
    fim() { const f = S.fim, m = M(f.id); return cab(m.final ? 'O vento se acalmou' : 'Poção entregue!', m.nome) + `<p class="jg-pocao g">${icone(m.cor, 72)}${estrelas(f.n)}</p><p class="jg-fala">${EFEITO[m.id][1]}</p>${f.ganho ? `<p class="jg-ganho"><b>Presente na casa:</b> ${nomeGanho(f.ganho)}</p>` : ''}<p class="jg-n">${total()} de ${MISSOES.length} poções · ${nivel()}</p><div class="jg-b"><button type="button" class="btn" data-j="passeia">Passear pela casa</button><button type="button" class="jg-l" data-j="grimorio">Grimório</button></div>`; },
    passeio() {
      const v = aqui?.startsWith('vaso') && !S.horta[aqui.slice(4)], c = Object.entries(S.cesto);
      return cab(v ? 'Canteiro' : 'Passeio', `${String(hora()).padStart(2, '0')} h · ${chove() ? 'Chovendo' : noite() ? 'Noite limpa' : 'Tempo bom'}`) + (v ? `<div class="jg-op i">${Object.keys(SEMENTES).map(k => `<button type="button" data-j="planta:${k}">${icone(k)}<span>${nomeDe(k)}<small>${dura(k)}</small></span></button>`).join('')}</div>`
        : `<h4>Cesto</h4>${minis(c.map(([k, n]) => [k, `${n}× ${nomeDe(k)}`]), 'Vazio. Plante, pesque ou procure o que brilha.')}`) + IRG;
    },
    livre() {
      const L = livre; if (L.f === 'fim') return cab(L.r ? L.r.nome : 'Hum...', L.r ? L.nova ? 'Receita secreta descoberta!' : 'Você já conhecia esta' : 'Não é uma receita') + `<p class="jg-pocao g">${icone(L.r ? L.r.cor : '#8b8f9c', 72)}</p>${L.r ? '' : `<p class="jg-fala">${L.t}</p>`}${L.perto2 ? '<p class="jg-ganho"><b>Quase!</b> Dois desses combinam com outra coisa.</p>' : ''}<p class="jg-n">${S.segredos.length} de ${SEGREDOS.length} receitas secretas</p><div class="jg-b"><button type="button" class="btn" data-j="livre">Inventar outra</button><button type="button" class="jg-l" data-j="passeia">Passear</button></div>`;
      const tres = `<p class="jg-tres" aria-label="${L.i.length} de 3 ingredientes">${[0, 1, 2].map(i => `<span>${L.i[i] ? icone(L.i[i], 28) : ''}</span>`).join('')}</p>`; if (L.f === 'mexe') return cab('Caldeirão livre', 'Mexa para ver no que dá') + tres + controle({ t: 'mexe', n: 3, lado: 'direita' });
      const abas = [...Object.entries(LUGARES), ['cesto', 'Cesto']], K = L.aba === 'cesto' ? Object.keys(S.cesto) : Object.keys(ITENS).filter(k => ITENS[k][1] === L.aba), sobra = k => !L.i.includes(k);
      return cab('Caldeirão livre', 'Arraste três ingredientes') + tres + `<div class="jg-abas" role="group" aria-label="De onde vem">${abas.map(([k, n]) => `<button type="button" data-j="aba:${k}" aria-pressed="${L.aba === k}">${n}</button>`).join('')}</div><div class="jg-op i">${K.filter(sobra).map(k => `<button type="button" data-g="poe" data-item="${k}">${icone(k)}${nomeDe(k)}</button>`).join('') || '<p class="jg-n">Nada por aqui.</p>'}</div>`;
    },
    pesca() {
      const q = pesca, volta = '<button type="button" class="jg-l" data-j="passeia">Voltar ao passeio</button>'; if (q.f === 'fim') { const p = PEIXES[q.k]; return cab(p[0], q.nova ? 'Novo no álbum!' : `${S.peixes[q.k]} no total`) + `<p class="jg-pocao g">${icone('p_' + q.k, 72)}</p>${q.b ? `<p class="jg-fala">${q.b}</p>` : ''}${q.ganha || FRESCO.includes(q.k) ? `<p class="jg-ganho"><b>No cesto:</b> ${[FRESCO.includes(q.k) && 'pescado', q.ganha].filter(Boolean).map(k => nomeDe(k).toLowerCase()).join(' e ')}</p>` : ''}<div class="jg-b"><button type="button" class="btn" data-j="pesca">Pescar de novo</button>${volta}</div>`; }
      return cab('Pesca', chove() ? 'Chovendo: eles mordem mais' : noite() ? 'Noite no lago' : 'Dia no lago') + (q.f === 'lanca' ? `<div class="jg-forca"><b></b></div><button type="button" class="jg-pilao" data-g="lanca"><span>Segure e solte para lançar</span></button>` : q.f === 'puxa' ? `<div class="jg-roda" data-g="manivela" role="button" tabindex="0" aria-label="Manivela: gire com as setas"><i></i></div>${barra(prog, q.voltas)}` : `<button type="button" class="jg-pilao${q.f === 'fisga' ? ' ja' : ''}" data-j="fisga"><span>${q.f === 'fisga' ? 'Mordeu! Toque agora' : 'Espere a boia afundar'}</span></button>`) + `<div class="jg-b">${volta}</div>`;
    },
    vila() { return cab('Vila', `${Object.keys(MORADORES).reduce((s, k) => s + amigo(k), 0)} de ${Object.keys(MORADORES).length * 5} ♥`) + `<div class="jg-b" style="margin-top:0"><button type="button" class="btn" data-j="desce">Passear pela vila</button></div><ul class="jg-v">${Object.entries(MORADORES).map(([k, m]) => `<li><button type="button" data-j="visita:${k}">${icone('v_' + k, 40)}<span>${m.nome}<small>${m.quem}</small></span>${coracoes(amigo(k))}</button></li>`).join('')}</ul>`; },
    vizinho() {
      const m = MORADORES[viz.q], cor = coracoes(amigo(viz.q)), c0 = cab(m.nome, m.quem + ' · ' + cor), sai = '<button type="button" class="jg-l" data-j="passeia">Despedir-se</button>', l = viz.L?.[viz.i];
      if (viz.f === 'papo') return c0 + (Array.isArray(l) ? `<p class="jg-diz ele"><b>${m.nome}</b>${viz.L[viz.i - 1].replace(/^>/, '')}</p><div class="jg-esc">${l.map((o, i) => `<button type="button" data-j="responde:${i}">${o[0]}</button>`).join('')}</div>` : `<p class="jg-diz ${l[0] === '>' ? 'eu' : 'ele'}"><b>${l[0] === '>' ? 'Mago' : m.nome}</b>${l.replace(/^>/, '')}</p><div class="jg-b"><button type="button" class="btn" data-j="segue">${viz.i < viz.L.length - 1 ? 'Continuar' : 'Terminar'}</button></div>`);
      if (viz.f === 'troca') { const [id, nome, faz2, custo] = m.dom, tem2 = S.vila.dom[id], lado = o => Object.entries(o).map(([k, n]) => `<span title="${nomeDe(k)}">${n > 1 ? `<b>${n}×</b>` : ''}${icone(k, 28)}<small>${nomeDe(k)}</small></span>`).join(''), linha = (d, r, a) => `<li><button type="button" data-j="${a}"${paga(d) ? '' : ' disabled'}><i>${lado(d)}</i><em aria-label="por">→</em><i>${r}</i></button></li>`;
        return c0 + `<ul class="jg-t">${trocasDe(viz.q).map((t, i) => linha(t[0], lado(t[1]), 'troca:' + i)).join('')}</ul>` + (tem2 ? `<p class="jg-ganho"><b>${nome}:</b> ${faz2.toLowerCase()}.</p>` : amigo(viz.q) < 3 ? `<p class="jg-n">Com 3 ♥, ${m.nome} faz uma troca especial.</p>` : `<h4 class="jg-dom">${nome}<small>${faz2}</small></h4><ul class="jg-t">${linha(custo, '<span><small>Troca única</small></span>', 'dom')}</ul>`) + `<details class="jg-cesto"${receita ? ' open' : ''}><summary>Meu cesto</summary>${minis(Object.entries(S.cesto).map(([k, n]) => [k, `${n}× ${nomeDe(k)}`]), 'Vazio.')}</details><div class="jg-b"><button type="button" class="jg-l" data-j="conversa">Conversar</button>${sai}</div>`; }
      return c0 + `<p class="jg-fala">${viz.ola}</p><div class="jg-b"><button type="button" class="btn" data-j="conversa">Conversar</button><button type="button" class="btn" data-j="trocar">Trocar</button>${sai}</div>`;
    },
    grimorio() {
      const a = S.atual, soma = Object.values(S.feitas).reduce((x, y) => x + y, 0), pode = total() >= 18, P = ganhos(), gav = (id, t, n, d, x) => `<details class="jg-gav" data-gav="${id}"${gavetas.has(id) ? ' open' : ''}><summary>${t}<span>${n} de ${d}</span></summary>${x}</details>`; return cab('Grimório', `${nivel()} · ${soma} ★`)
        + `<div class="jg-b">${a ? `<button type="button" class="btn" data-j="continua">Continuar: ${M(a.id).nome}</button>` : ''}${a ? '' : `<button type="button" class="btn" data-j="chama">Chamar um aventureiro</button>`}<button type="button" class="${a ? 'jg-l' : 'btn'}" data-j="passeia">Passear pela casa</button>${a ? `<button type="button" class="jg-l" data-j="larga">Desistir da missão</button>` : pode && !S.feitas.final ? `<button type="button" class="btn f" data-j="final">Missão final: o Grande Vento</button>` : ''}</div>`
        + gav('p', 'Poções', total(), MISSOES.length, `<ul class="jg-g">${MISSOES.map(m => { const n = S.feitas[m.id]; return n ? `<li><button type="button" data-j="receita:${m.id}">${icone(m.cor, 40)}<span>${m.nome}</span>${estrelas(n)}</button></li>` : `<li class="nao">${icone('#4a5270', 40)}<span>${m.final ? 'Só para Grão-mestres' : GENTE[m.de].quem}${m.raro ? `<small>Pede: ${nomeDe(m.raro).toLowerCase()}</small>` : ''}</span></li>`; }).join('')}</ul>`)
        + gav('s', 'Receitas secretas', S.segredos.length, SEGREDOS.length, `<ul class="jg-s">${SEGREDOS.map(r => S.segredos.includes(r.id) ? `<li>${icone(r.cor, 28)}<span>${r.nome}<small>${r.leva.map(nomeDe).join(', ')}</small></span></li>` : `<li class="nao">${icone('#4a5270', 28)}<span>${r.dica}</span></li>`).join('')}</ul>`)
        + gav('x', 'Pesca', Object.keys(S.peixes).length, Object.keys(PEIXES).length, `<ul class="jg-s">${Object.entries(PEIXES).map(([k, p]) => S.peixes[k] ? `<li>${icone('p_' + k, 28)}<span>${p[0]}<small>${S.peixes[k]}×</small></span></li>` : `<li class="nao">${icone('p_' + k, 28)}<span>${p[2] === 'noite' ? 'Só à noite' : p[2] === 'chuva' ? 'Só na chuva' : '?'}</span></li>`).join('')}</ul>`)
        + gav('g', 'Presentes', P.length, 13, P.length ? `<ul class="jg-s">${P.map(k => `<li><span>${nomeGanho(k)}<small>${k === 'final1' ? 'Dos seis' : 'De ' + GENTE[k.slice(0, -1)].nome}</small></span></li>`).join('')}</ul>` : '<p class="jg-n">Entregue uma poção para ganhar o primeiro.</p>');
    },
    inventario() { return cab('Inventário', '', inv.volta ? 'Voltar' : 'Fechar') + `<div class="rpg-l" role="group" aria-label="Partes do inventário">${[['mago', 'Mago'], ['bolsa', 'Mochila']].map(([k, n]) => `<button type="button" data-j="ladoInv:${k}" aria-pressed="${inv.lado === k}">${n}</button>`).join('')}</div><div class="rpg" data-lado="${inv.lado}">${ladoMago()}${ladoBolsa()}</div>${detalhe()}`; },
    receita() { const m = M(receita); return cab(m.nome, 'Receita de ' + GENTE[m.de].nome) + `<ul class="jg-q">${Object.entries(m.leva).map(([k, n]) => `<li>${icone(k, 24)}${n > 1 ? n + '× ' : ''}${nomeDe(k)}</li>`).join('')}</ul>${lista(m)}<div class="jg-b">${folga && !calmo() ? `<button type="button" class="btn" data-j="revê:${m.id}">Ver o efeito</button>` : ''}<button type="button" class="jg-l" data-j="grimorio">Voltar ao grimório</button></div>`; }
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
    if (!raiz) return; larga(); pinta(foca); cena();
  }
  const gavetas = new Set(['p']); // gavetas abertas do grimório
  function pinta(foca) { // só o painel
    if (!raiz) return; const p = raiz.querySelector('.jg-p'), av = raiz.querySelector('.jg-av'), rolou = p.scrollTop; clearInterval(tic); raiz.parentElement.classList.toggle('jogando', !!tela);
    p.hidden = !tela; raiz.querySelector('.jg-rabo').hidden = tela !== 'vizinho'; if (tela) { const ativo = p.contains(document.activeElement) && document.activeElement.dataset.j; p.innerHTML = T[tela]() + `<p class="jg-m${ruim ? ' ruim' : ''}" role="status">${esc(recado)}</p>`; p.dataset.t = tela; if (foca) { p.scrollTop = 0; p.querySelector('h3').focus({ preventScroll: true }); } else { p.scrollTop = rolou; if (ativo) (p.querySelector(`[data-j="${CSS.escape(ativo)}"]:not(:disabled)`) || p.querySelector('h3')).focus({ preventScroll: true }); } }
    const ab = p.querySelector('.jg-abas [aria-pressed=true]'); if (ab) { const f = ab.parentElement, r = f.getBoundingClientRect(), q = ab.getBoundingClientRect(); f.scrollLeft += q.x + q.width / 2 - r.x - r.width / 2; }
    if (tela === 'missao') p.querySelector('details')?.addEventListener('toggle', e => { receita = e.target.open || null; mede(); }); for (const d of p.querySelectorAll('.jg-gav')) d.addEventListener('toggle', () => { gavetas[d.open ? 'add' : 'delete'](d.dataset.gav); mede(); });
    const pa = emP(), o = raiz.querySelector('.jg-cald'); o.hidden = !(pa?.t === 'mexe' || pa?.t === 'poe'); o.className = 'jg-cald ' + (pa?.t || '') + ' ' + (pa?.lado || ''); if (pa?.t === 'mexe') o.dataset.g = 'mexe'; else delete o.dataset.g;
    if (ativo() && folga) { relogio = performance.now(); tic = setInterval(tique, 40); tique(); }
    av.classList.toggle('topo', tela === 'passeio'); av.hidden = (!!tela && !(tela === 'passeio' && oferta)) || !(oferta || S.atual); if (!av.hidden) av.innerHTML = oferta ? `<b>!</b>${GENTE[M(oferta.id).de].nome} tem uma missão` : `<b>…</b>Continuar a missão`; mede();
  }
  const faseC = () => S.atual.fase === 'entrega' ? 'coleta' : S.atual.fase; // na entrega, o aventureiro espera na sala
  const onde = () => { const k = ((performance.now() - ponto.t0) / 1500) % 2; return (k > 1 ? 2 - k : k) * 100; };
  const diz = (t, r = false) => { recado = t; ruim = r; };
  function erra(t) { som('erro'); if (tela !== 'missao') { diz(t, true); desenha(); return; } S.atual.erros++; salva(); diz(t, true); desenha(); }
  function avanca(t) { if (tela === 'livre') { provou(); return; } if (tela === 'pesca') { pescou(); return; } som('certo'); const a = S.atual, m = M(a.id); a.passo++; salva(); receita = receita && raiz.querySelector('details')?.open; if (a.passo >= m.P.length) { a.fase = 'entrega'; salva(); casa()?.respinga(m.cor, 20); casa()?.fase('coleta'); diz(''); desenha(true); return; } arma(); diz(t); desenha(); }
  function termina() { const a = S.atual, m = M(a.id), n = a.erros === 0 ? 3 : a.erros < 3 ? 2 : 1, antes = ganhos(); S.feitas[m.id] = Math.max(n, S.feitas[m.id] || 0); S.fim = { id: m.id, n, ganho: ganhos().find(k => !antes.includes(k)) || null }; S.atual = null; salva(); casa()?.respinga(m.cor, 22, [64, 58, 62]); casa()?.fase('fim'); tela = 'fim'; receita = null; diz(''); desenha(true); som('vitoria'); efeito(EFEITO[m.id][0]); }
  function abreMissao() { const a = S.atual; levou = ladrao = null; ajudaEm = a.fase === 'coleta' && (CQ.has('ajuda') || Math.random() < .5) ? performance.now() + (CQ.has('ajuda') ? 2500 : 14e3 + Math.random() * 16e3) : 0; if (a.fase === 'preparo') arma(); tela = 'missao'; entra(); if (folga) casa()?.fase(faseC()); desenha(true); }

  const ACOES = {
    nada() { }, mudo() { mudo = !mudo; LS('jogoMudo', mudo); ligaSom(!mudo); pinta(); raiz.querySelector('[data-j=mudo]')?.focus({ preventScroll: true }); if (!mudo) som('certo'); },
    passeia() { assume(); diz(''); livre = pesca = null; regaChuva(); tela = 'passeio'; entra(); desenha(true); },
    planta(k) { const n = aqui?.startsWith('vaso') ? +aqui.slice(4) : -1; if (n < 0 || S.horta[n] || !SEMENTES[k]) return; S.horta[n] = { k, t: chove() ? Date.now() : 0 }; salva(); som('puxa'); casa()?.respinga('#6b4632', 10, [VASOS[n], 26, 149]); diz(chove() ? 'Plantada. A chuva já regou.' : 'Plantada. Agora é só regar.'); desenha(); },
    rega(n) { const v = S.horta[n]; if (!v || v.t) return; v.t = Date.now(); salva(); som('certo'); diz(`Pronta em ${dura(v.k)}. Ela cresce mesmo com o app fechado.`); desenha(); },
    colhe(n) { const v = S.horta[n]; if (!v || cresc(v) < 1) return; const q = S.vila.dom.adubo ? 2 : 1; poeCesto(v.k, q); S.horta[n] = null; salva(); som('coleta'); diz(`${nomeDe(v.k)}: ${q > 1 ? 'dois no cesto' : 'no cesto'}.`); desenha(); },
    livre() { diz(''); livre = { f: 'poe', i: [], aba: 'horta' }; prog = volta = ang = 0; tela = 'livre'; desenha(true); }, aba(k) { livre.aba = k; pinta(); raiz.querySelector(`[data-j="aba:${k}"]`)?.focus({ preventScroll: true }); },
    pesca() { diz(''); pesca = novaPesca(); prog = volta = ang = 0; casa()?.vira(0); tela = 'pesca'; desenha(true); },
    fisga() { if (!passo('fisga')) { if (passo('espera')) avisa('Ainda não. Olhe a boia.'); return; } prog = volta = ang = 0; pesca = { f: 'puxa', forca: pesca.forca, voltas: 3 + (Math.random() * 3 | 0) }; diz(''); desenha(); },
    recupera() { if (!ladrao || aqui !== 'ladrao') return; const a = S.atual, m = M(a.id), k = ladrao.k; a.tem[k] = Math.min(m.leva[k], (a.tem[k] || 0) + 1); ladrao = levou = null; casa()?.x?.solta(); salva(); som('coleta'); diz(tem() ? 'Tudo pronto! Leve o mago ao caldeirão.' : `${nomeDe(k)}: de volta!`); desenha(); },
    final() { if (total() < 18 || S.atual) return; chamada = 'final'; chamou = true; tela = null; diz(''); casa()?.convoca('isolda'); desenha(); },
    'revê'(id) { if (!S.feitas[id]) return; tela = null; entra(); desenha(); casa()?.foco('sala'); efeito(EFEITO[id][0]); setTimeout(() => { if (!tela) casa()?.foco(null); }, 10500); },
    vila() { if (!casa()?.vila) return; diz(''); viz = null; tela = 'vila'; desenha(true); }, desce() { ACOES.passeia(); casa()?.ate('praca'); }, visita(q) { if (!MORADORES[q]) return; ACOES.passeia(); casa()?.ate('viz:' + q); },
    vizinho(q) { if (!guiando() || aqui !== 'viz:' + q) return; const o = MORADORES[q].ola; viz = { q, f: 'oi', ola: o[Math.floor(Math.random() * o.length)] }; receita = null; diz(''); tela = 'vizinho'; desenha(true); },
    conversa() { if (!viz) return; const P = MORADORES[viz.q].papos; viz.L = P[(S.vila.papo[viz.q] || 0) % P.length]; viz.i = 0; viz.f = 'papo'; som('letra'); diz(''); desenha(true); },
    segue() { if (viz?.f !== 'papo') return; if (viz.i >= viz.L.length - 1) { fimPapo(); return; } viz.i++; som('letra'); desenha(); if (Array.isArray(viz.L[viz.i])) raiz.querySelector('.jg-esc button')?.focus({ preventScroll: true }); },
    responde(n) { const o = viz?.L?.[viz.i]?.[n]; if (!Array.isArray(viz?.L?.[viz.i]) || !o) return; viz.L = [...viz.L.slice(0, viz.i), '>' + o[0], ...o.slice(1)]; som('letra'); desenha(); raiz.querySelector('[data-j=segue]')?.focus({ preventScroll: true }); },
    trocar() { if (!viz) return; viz.f = 'troca'; diz(''); desenha(true); },
    troca(n) { const t = viz && trocasDe(viz.q)[n]; if (!t || !paga(t[0])) return; for (const k in t[0]) poeCesto(k, -t[0][k]); for (const k in t[1]) poeCesto(k, t[1][k]); som('coleta'); const g = gosta(viz.q); salva(); diz('Troca feita!' + g); desenha(); },
    dom() { const d = viz && MORADORES[viz.q].dom; if (!d || S.vila.dom[d[0]] || amigo(viz.q) < 3 || !paga(d[3])) return; for (const k in d[3]) poeCesto(k, -d[3][k]); S.vila.dom[d[0]] = 1; salva(); som('vitoria'); diz(d[1] + ': agora é seu.'); desenha(); casa()?.respinga('#ffe08a', 30, [...casa().vila.onde(viz.q)]); },
    abre() { diz(''); if (oferta) { tela = 'convite'; entra(); } else if (S.atual) { ACOES.continua(); return; } else tela = 'grimorio'; desenha(true); },
    inventario() { if (tela === 'inventario') { ACOES.fecha(); return; } diz(''); if (!retrato) try { retrato = casa()?.foto() || ''; } catch (e) { console.warn('inventário: sem retrato', e); } inv = { aba: 'mochila', lado: 'mago', k: null, volta: ['passeio', 'missao'].includes(tela) ? tela : null }; tela = 'inventario'; desenha(true); },
    abaInv(k) { inv.aba = k; pinta(); }, ladoInv(k) { inv.lado = k; pinta(); raiz.querySelector('.jg-p').scrollTop = 0; }, item(k) { if (!ITENS[k] && !FIGS[k]) return; inv.k = inv.k === k ? null : k; pinta(); },
    grimorio() { diz(''); livre = pesca = null; receita = null; tela = 'grimorio'; desenha(true); }, receita(id) { receita = id; tela = 'receita'; desenha(true); },
    fecha() { if (tela === 'vizinho') { ACOES.passeia(); return; } const doInv = tela === 'inventario'; if (doInv && inv.volta === 'passeio' && folga) { ACOES.passeia(); return; } if (doInv && inv.volta === 'missao' && S.atual) { if (S.atual.fase === 'preparo') arma(); tela = 'missao'; desenha(true); return; } tela = null; livre = pesca = null; receita = null; diz(''); desenha(); raiz.parentElement.querySelector(doInv ? '#casaI' : '#casaM')?.focus({ preventScroll: true }); },
    chama() { const q = alguem(); chamou = true; tela = null; diz(''); casa()?.convoca(q); desenha(); },
    aceita() { chamou = false; som('certo'); const m = M(oferta.id), tenho = {}; for (const k in m.leva) if (DO_CESTO.includes(k)) { if ((S.cesto[k] || 0) < m.leva[k]) { diz('Falta no cesto: ' + nomeDe(k).toLowerCase() + '.', true); desenha(); return; } tenho[k] = m.leva[k]; } for (const k in tenho) poeCesto(k, -tenho[k]); const K = Object.keys(m.leva); S.atual = { id: m.id, fase: 'coleta', tem: tenho, passo: 0, erros: 0, outros: distrai(m), ordem: embaralha(K) }; oferta = null; salva(); diz(matchMedia('(pointer:coarse)').matches ? 'Leve o mago até os ingredientes.' : 'Leve o mago até os ingredientes: setas ou clique no chão.'); abreMissao(); },
    recusa() { oferta = null; chamou = false; tela = null; casa()?.fase('fora'); desenha(); },
    larga() { const m = M(S.atual.id); if (S.atual.fase === 'coleta') for (const k in m.leva) if (DO_CESTO.includes(k)) poeCesto(k, m.leva[k]); S.atual = null; salva(); casa()?.fase('fora'); diz('Missão encerrada.'); desenha(true); },
    continua() { assume(); const q = M(S.atual.id).de, i = casa()?.info(); if (folga && !i?.avF) casa()?.convoca(q, faseC()); abreMissao(); },
    anda(k) { casa()?.ate(k); },
    pega(k) { if (!guiando() || k !== aqui) return; if (tela === 'passeio' && COLHE[k]) { if (!brotou(k)) return; const n = S.vila.dom.cesto ? 2 : 1; S.visto[k] = Date.now(); poeCesto(k, n); salva(); som('coleta'); diz(`${nomeDe(k)}: ${n > 1 ? 'dois no cesto' : 'no cesto'}.`); desenha(); return; } if (tela === 'passeio') { if (!TEMPOS[k] || !noTempo(k)) return; S.visto[k] = Date.now(); poeCesto(k); salva(); som('coleta'); diz(`${nomeDe(k)}: no cesto.`); desenha(); return; } const a = S.atual, m = M(a.id); if (!m.leva[k]) { diz(`${nomeDe(k)}: não está na receita.`, true); som('erro'); desenha(); return; } som('coleta'); a.tem[k] = Math.min(m.leva[k], (a.tem[k] || 0) + 1); salva(); diz(tem() ? 'Tudo pronto! Leve o mago ao caldeirão.' : `${nomeDe(k)}: guardado.`); desenha(); },
    entrega() { if (guiando() && S.atual.fase === 'entrega' && aqui === 'entrega') termina(); },
    prepara() { const a = S.atual; if (!guiando() || aqui !== 'caldeirao') return; a.fase = 'preparo'; a.passo = 0; salva(); casa()?.fase('preparo'); arma(); diz(''); desenha(true); },
    fogo(k) { const p = passo('fogo'); if (!p) return; if (p.x !== k) { erra('Não é esse fogo. Olhe a receita.'); return; } casa()?.respinga('#ff8a2b', 10); avanca('Fogo no ponto.'); },
    poe(k) { const p = passo('poe'); if (!p) return; if (tela === 'livre') { if (livre.i.includes(k) || livre.i.length > 2) return; livre.i.push(k); som('poe'); casa()?.respinga(ITENS[k][4], 18); if (livre.i.length === 3) { livre.f = 'mexe'; prog = volta = ang = 0; } desenha(); return; } if (p.x !== k) { erra('Ainda não é a hora desse. Olhe a receita.'); return; } som('poe'); casa()?.respinga(ITENS[k][4], 18); avanca(''); },
    letra(n) { const p = passo('palavra'); if (!p) return; n = +n; if (n < 0 || ponto.op[n] !== p.x[prog]) { prog = 0; ponto.ja = []; erra('O caldeirão não entendeu. Comece a palavra de novo.'); return; } ponto.ja.push(n); casa()?.respinga('#ffd75e', 4); if (++prog >= p.x.length) { casa()?.respinga('#ffd75e', 24); avanca('O caldeirão ouviu!'); } else { som('letra'); diz(''); desenha(); } },
    tira() { const p = passo('ponto'); if (!p) return; const x = onde(); if (!calmo() && (x < ponto.a - 1 || x > ponto.a + ponto.l + 1)) { const cedo = x < ponto.a; ponto.l = Math.min(40, ponto.l + 6); erra(cedo ? 'Cedo demais! Espere a parte clara.' : 'Passou do ponto! Tente de novo.'); return; } casa()?.respinga(M(S.atual.id).cor, 20); avanca('No ponto!'); }
  };
  const passo = t => { const p = emP(); return p && p.t === t ? p : null; };
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-j]'); if (!b || !raiz?.parentElement.contains(b)) return; const [k, ...r] = b.dataset.j.split(':'); if (!folga && ['aceita', 'pega', 'prepara', 'entrega', 'chama', 'passeia', 'livre', 'pesca', 'planta', 'final', 'visita', 'desce', 'troca', 'dom'].includes(k)) assume(); ACOES[k]?.(r.join(':')); });
  document.addEventListener('pointerdown', e => { const el = e.target.closest?.('[data-g]'); if (!el || e.button || !folga || !raiz?.contains(el)) return; if (el.dataset.g !== 'fole') e.preventDefault(); comeca(e, el); });
  document.addEventListener('pointermove', move); for (const n of ['pointerup', 'pointercancel']) document.addEventListener(n, termo);
  document.addEventListener('click', e => { // leitor de tela ou teclado, sem arrastar
    const el = e.target.closest?.('[data-g]'); if (!el || e.detail || !folga || !raiz?.contains(el) || performance.now() - tTecla < 700) return; const g = el.dataset.g;
    if (g === 'col') { if (aqui && guiando()) faz(oFazer(aqui)[3]); } else if (g === 'lanca') { pesca.forca = 60; lancou(); } else if (g === 'manivela') gira(Math.PI); else if (g === 'poe') ACOES.poe(el.dataset.item); else if (g === 'moe') soca(); else if (g === 'fole') sopra(); else if (g === 'mexe') gira(passo('mexe')?.lado === 'direita' ? Math.PI : -Math.PI); else if (g === 'enche') { nivelF = 80; soltaFrasco(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && tela && raiz?.contains(document.activeElement)) ACOES.fecha(); });
  document.addEventListener('keydown', e => { // I abre e fecha o inventário
    if (e.code !== 'KeyI' || e.repeat || !raiz || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input,textarea,select,[contenteditable]') || !(tela === 'inventario' || guiando())) return; e.preventDefault(); ACOES.inventario();
  });
  document.addEventListener('keydown', e => {
    if (!ativo() || !folga || !raiz || document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input,textarea,select,[contenteditable]')) return;
    if (emP()) { teclaPreparo(e); return; } if (!guiando()) return;
    if (TECLA[e.code]) { e.preventDefault(); teclas.add(e.code); manda(); return; }
    if (!aqui || !(e.code === 'KeyE' || ((e.code === 'Enter' || e.code === 'Space') && !e.target.closest?.('button:not([data-g]),a,summary')))) return;
    e.preventDefault(); tTecla = performance.now(); if (e.repeat) return; const [t, , , acao] = oFazer(aqui);
    if (!t) faz(acao); else if (serve()) { if (t === 'segura') ges = { t, id: 'tecla' }; else esforco(esf + .26); }
  });
  document.addEventListener('keyup', e => { if (teclas.delete(e.code)) manda(); if (ges?.id === 'tecla' && ['KeyE', 'Space', 'Enter'].includes(e.code)) { const t = ges.t; tTecla = performance.now(); larga(); if (t === 'enche') soltaFrasco(); if (t === 'lanca') lancou(); } }); addEventListener('blur', () => { larga(); if (teclas.size || alav.id !== null) paraTudo(); });
  addEventListener('resize', () => mede());

  return {
    monta(sec) { if (raiz?.parentElement === sec) return; raiz = document.createElement('div'); raiz.className = 'jg'; raiz.innerHTML = '<div class="jg-marcas"></div><i class="jg-rabo" aria-hidden="true" hidden></i><div class="jg-cald" role="button" tabindex="-1" aria-label="Caldeirão: gire a colher com as setas" hidden><i></i><span aria-hidden="true"></span></div><div class="jg-ctl" hidden><div class="jg-alav" aria-hidden="true"><i></i></div><button type="button" class="jg-col" hidden></button></div><button type="button" class="jg-av" data-j="abre" hidden></button><section class="jg-p" aria-label="Missão" hidden></section>'; sec.append(raiz); tela = null; aqui = null;
      const v = raiz.querySelector('.jg-alav'); v.addEventListener('pointerdown', e => { e.preventDefault(); alav.id = e.pointerId; try { v.setPointerCapture(e.pointerId); } catch (_) { } puxa(e); }); v.addEventListener('pointermove', e => { if (e.pointerId === alav.id) puxa(e); });
      for (const n of ['pointerup', 'pointercancel']) v.addEventListener(n, e => { if (e.pointerId === alav.id) { alav.id = null; alav.x = alav.y = 0; v.firstElementChild.style.transform = ''; manda(); } }); desenha(); },
    perto, solta() { larga(); paraTudo(); chamou = false; casa()?.jogador(false); laço('chuva', 0); const c = casa(), x = c?.x; c?.mexendo(false); x?.some(); x?.vara(null); x?.turma(false); x?.chuva(false); if (['passeio', 'livre', 'pesca', 'vizinho', 'inventario'].includes(tela)) tela = null; livre = pesca = null; c?.conversa(null); casa()?.guia(null); raiz = null; clearInterval(tic); },
    nomeDe: k => GENTE[k]?.nome, tem: k => !!GENTE[k],
    aventura(q) { if (S.atual) { casa()?.fase(faseC()); return M(S.atual.id).de; } return GENTE[q] ? q : Math.random() < .55 ? alguem() : null; },
    fala(k, momento) { const g = GENTE[k]; if (!g) return null; const v = g[momento] || []; return momento === 'oi' ? v : [].concat(v[Math.floor(Math.random() * v.length)] || []); },
    chegou(k) { if (S.atual) { desenha(); return; } oferta = { id: chamada || escolhe(k) }; chamada = null; som('chega'); diz(''); if (calmo()) { tela = 'convite'; entra(); } desenha(!!tela && tela !== 'passeio'); },
    foi() { oferta = null; chamou = false; if (tela === 'convite') tela = null; desenha(); },
    folga(b) { if (b === folga || (!b && comMago() && performance.now() - mexeu < 6e4)) return; if (!b) chamou = false; folga = b; if (!b && inv.volta === 'passeio') inv.volta = null; if (!b && ['convite', 'passeio', 'livre', 'pesca', 'vizinho'].includes(tela)) { tela = null; livre = pesca = null; } if (!b) laço('chuva', 0); if (!b && oferta) { oferta = null; casa()?.fase('fora'); } if (b && jogando()) { if (S.atual.fase === 'preparo') arma(); casa()?.fase(faseC()); } diz(''); desenha(); },
    ola: q => tela === 'passeio' ? MORADORES[q].ola[Math.floor(Math.random() * MORADORES[q].ola.length)] : null, vila() { if (tela !== 'missao' || S.atual?.fase !== 'preparo') cena(); }, estado: () => ({ tela, aqui, viz, S }),
    sincroniza, MISSOES, ITENS
  };
}
export { MISSOES, ITENS, SEGREDOS, DO_CESTO, EFEITO, PEIXES, SEMENTES };

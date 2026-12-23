/* Dalva, piloto de cargueiro em pixel art sentado em cima da estante (página de Livros).
 * - Personagem original; desenho em img/leitor.png (camadas: pernas, corpo e mãos), feito por "Arte em pixels/leitor.py".
 * - Ele lê um livro da estante por vez e comenta o conteúdo. Os comentários são escritos à mão aqui embaixo:
 *   cada entrada tem palavras do título (e do autor, para não confundir obras de mesmo nome) e as opiniões.
 * - Livro sem comentário escrito: ele diz que ainda não leu, em vez de inventar.
 */
const OPINIOES = [
  [/demon haunted world|mundo assombrado pelos demonios/, /sagan/, [
    'Um dragão invisível na garagem, impossível de testar. Já me venderam peças de motor assim.',
    'O kit para detectar conversa fiada é a melhor parte. Uso em porto, em reunião e em família.',
    'Ele compara caça às bruxas com relato de abdução. Trocam o monstro, o medo é o mesmo.',
    'Disco voador demais no meio do livro. E olha que eu trabalho no espaço.',
    'Sagan discorda de você sem te chamar de idiota. Coisa rara. Anotei.']],
  [/cem anos de solidao/, /marquez/, [
    'Todo mundo se chama Aureliano ou José Arcadio. Não é preguiça: a família repete o nome e o erro.',
    'Uma peste de insônia que apaga a memória. Eles etiquetam tudo. Eu já faço isso com os cabos.',
    'Os homens arrumam guerra e mania. Úrsula arruma a casa. Adivinha quem segura o livro.',
    'O massacre da bananeira some da memória oficial. Teve um caso real em 1928. Essa parte não tem graça.',
    'Fantasma é rotina, gelo é milagre. Depois de cem páginas, você concorda.']],
  [/retrato de dorian gray/, /wilde/, [
    'Todo mundo lembra do quadro. O perigo mesmo é o amigo que fala bonito.',
    'Lorde Henry dá conselho ruim com frase boa. Conheço uns três assim.',
    'Tem um capítulo só de joia, perfume e tecido. Quase dormi. Acho que o tédio era o ponto.',
    'Basil é o único que gosta do Dorian de verdade. Claro que é ele quem sofre.',
    'Wilde dizia que arte não precisa de moral. Aí escreveu isto. Respeito a cara de pau.']],
  [/assassinato no expresso do oriente/, /christie/, [
    'Trem parado na neve, ninguém entra, ninguém sai. Meu pior turno, só que com um morto.',
    'É interrogatório atrás de interrogatório. Não pule: a pista está na parte chata.',
    'Não conto o final. Só digo que a pergunta deixa de ser quem foi.',
    'Poirot resolve tudo sentado. Finalmente um herói com método que eu consigo seguir.',
    'Cada passageiro parece um clichê ambulante. Desconfie disso.']],
  [/sociedade do anel|fellowship of the ring/, /tolkien/, [
    'Demora para sair do Condado. Eu também demoraria. Lá tem comida e ninguém atira.',
    'O Conselho de Elrond é uma reunião enorme. A diferença é que essa serve para alguma coisa.',
    'Boromir não é vilão. É um sujeito cansado tentando salvar a casa. O Anel percebe isso.',
    'Tom Bombadil não explica nada e vai embora cantando. Invejo.',
    'Moria: tambores no escuro. Li de luz acesa. Não comente.']],
  [/duas torres|two towers/, /tolkien/, [
    'Metade do livro sem notícia do Frodo. Tolkien te deixa em espera, sem musiquinha.',
    'Os ents levam uma eternidade para decidir. Depois ninguém segura. Bom modelo de gestão.',
    'Sméagol dá pena e medo na mesma página. O melhor personagem daqui, e eu não emprestaria nada a ele.',
    'Faramir pode ficar com o Anel e não quer. Gente assim não existe no meu ramo.',
    'Sam segue andando e ainda carrega as panelas. É ele quem eu contrataria.']],
  [/\bprofeta\b/, /gibran/, [
    'Curto. Dá para ler em uma hora, mas aí você não leu. Um tema por dia.',
    'Sobre casamento: juntos, mas com espaço no meio. Conselho útil para quem divide uma cabine.',
    'Sobre filhos: não são seus, só passam por você. Metade dos pais fecha o livro aqui.',
    'Às vezes é tão vago que serve para tudo. Funciona. Fiquei irritada por funcionar.',
    'O navio chegou, o homem quer partir, e a cidade inteira resolve fazer pergunta. Realista.']],
  [/confissoes|confessions/, /agostinho|augustine/, [
    'Páginas de culpa por umas peras roubadas. A pergunta é boa: por que fazer o mal sem nem ter fome?',
    'O livro XI tenta explicar o tempo. Reli dez vezes. Pelo menos o tempo passou.',
    'Mônica, a mãe, não desiste nunca. Se fosse cobradora, eu já teria pago tudo.',
    'Ele não está falando com você. Está falando com Deus, e você ouve do corredor.',
    'No fim ele larga a própria vida e vai comentar o Gênesis. Muita gente desce nessa estação.']],
  [/insustentavel leveza do ser|unbearable lightness/, /kundera/, [
    'Se a vida só acontece uma vez, ela pesa ou não pesa? Boa pergunta para as três da manhã. Obrigado, Kundera.',
    'O narrador para a história para filosofar. Na terceira vez irrita. Na décima você espera.',
    'Tomas chama de leveza. Tereza chama de peso. Os dois estão certos, e esse é o problema.',
    'Sabina foge de tudo que é bonito por obrigação. Eu entendo a Sabina.',
    'As páginas da cadela Karenin me pegaram. Entrou poeira no olho. Aqui em cima tem muita.']],
  [/hobbit/, /tolkien|dixon|deming|wenzel/, [
    'Bilbo queria ficar em casa com a despensa cheia. O personagem mais sensato da fantasia.',
    'O jogo de adivinhas no escuro é a melhor cena. Perder ali sai caro.',
    'Smaug estava ganhando até começar a se gabar. Anote: dragão rico, boca fechada.',
    'Treze anões. Decorei quatro. Thorin é o que estraga tudo por ouro, esse eu não esqueço.',
    'Quer começar Tolkien? Comece por este. Tem mais piada e menos árvore genealógica.']]
];
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const opinioesDe = b => { const t = norm(b.title), a = norm(b.meta); return OPINIOES.find(o => o[0].test(t) && (!a || o[1].test(a)))?.[2] || null; };

const W = 72, H = 92, LIVRO = [23, 46, 13, 16]; // meia capa: x, y, largura e altura
const PERNAS = [0, 1, 2, 1, 0, 3, 4, 3], calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

export async function criaLeitor() {
  const arte = await new Promise((ok, no) => { let vez = 0; const u = 'img/leitor.png?v=71', i = new Image(); i.onload = () => ok(i); i.onerror = () => ++vez > 4 ? no(new Error('imagem não carregou: ' + u)) : setTimeout(() => { i.src = u + '&r=' + vez; }, 400 * vez * vez); i.src = u; });
  const bot = document.createElement('button'), cv = document.createElement('canvas'), x = cv.getContext('2d'), fala = document.createElement('div');
  bot.type = 'button'; bot.className = 'lt-dalva'; bot.setAttribute('aria-label', 'Dalva, a piloto leitora: ouvir outra opinião'); cv.width = W; cv.height = H; bot.append(cv);
  fala.className = 'lt-fala'; fala.innerHTML = '<b></b><p></p>'; const tit = fala.firstChild, txt = fala.lastChild;
  let slot = null, lista = [], livro = null, fase = 'le', t = 0, ate = 7, antes = 0, relogio = 0, visto = false, desenhado = '';
  const usadas = new Map(), capas = new Map();

  function capa(b) {
    if (!b?.img) return null; let i = capas.get(b.img);
    if (!i) { i = new Image(); i.referrerPolicy = 'no-referrer'; i.onload = () => { desenhado = ''; pinta(); }; i.src = b.img; capas.set(b.img, i); }
    return i.complete && i.naturalWidth ? i : null;
  }
  function pinta() {
    const n = Math.floor(t * 5), pisca = t % 3.7 < .16; let p = PERNAS[Math.floor(t * 2.4) % 8], c, m = 0;
    if (fase === 'fala') { c = pisca ? 3 : t < ate * .62 ? [4, 5, 6, 5][n % 4] : 4; m = Math.floor(t / 1.6) % 3 === 1 ? 3 + (n & 1) : 0; if (t > ate - 1.4) c = 8; }
    else { c = pisca ? 3 : [0, 1, 2, 1][Math.floor(t * 1.1) % 4]; const f = t % 6; if (f > 5.2) m = f > 5.6 ? 2 : 1; else if (t % 12 > 8 && t % 12 < 10.5) { m = 5; c = pisca ? 3 : 1; } }
    if (calmo()) { p = 0; c = 4; m = 0; }
    const k = [p, c, m, livro?.id].join(); if (k === desenhado) return; desenhado = k;
    const cam = (i, l) => x.drawImage(arte, i * W, l * H, W, H, 0, 0, W, H);
    x.clearRect(0, 0, W, H); cam(p, 0); cam(c, 1);
    const [a, b, w, h] = LIVRO, i = capa(livro); x.fillStyle = '#0c0808'; x.fillRect(a - 1, b - 1, 2 * w + 2, h + 2); x.fillStyle = '#f5ecd2'; x.fillRect(a, b - 1, 2 * w, 1);
    x.fillStyle = livro?.cor || '#632024'; x.fillRect(a, b, 2 * w, h); x.fillStyle = '#0005'; x.fillRect(a, b, w, h);
    if (i) { x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(i, a + w, b, w, h); } else { x.fillStyle = '#d5b893'; x.fillRect(a + w + 3, b + 4, w - 6, 1); x.fillRect(a + w + 3, b + 6, w - 7, 1); }
    x.fillStyle = '#0c080899'; x.fillRect(a + w - 1, b, 1, h); x.fillStyle = '#fff3'; x.fillRect(a + w, b, 1, h);
    cam(m, 2);
  }
  /* escolhe uma opinião que ainda não saiu; quando acabam, recomeça */
  function opina(b) {
    const o = opinioesDe(b); if (!o) return 'Esse eu não li. Podia fingir, mas dá trabalho.';
    let u = usadas.get(b.id); if (!u || u.length >= o.length) { const ult = u ? o[u.at(-1)] : null; u = []; usadas.set(b.id, u); u.pulo = ult; }
    const livres = o.map((_, i) => i).filter(i => !u.includes(i) && (u.length || o[i] !== u.pulo)), i = livres[Math.floor(Math.random() * livres.length)] ?? 0; u.push(i); return o[i];
  }
  function fale(b) { livro = b; tit.textContent = b.title; txt.textContent = opina(b); fala.classList.remove('sai'); fala.style.animation = 'none'; void fala.offsetWidth; fala.style.animation = ''; fase = 'fala'; t = 0; ate = 6 + txt.textContent.length * .065; desenhado = ''; pinta(); }
  function proximo() { const com = lista.filter(b => b.id !== livro?.id && opinioesDe(b)), l = com.length ? com : lista.filter(b => b.id !== livro?.id); return l[Math.floor(Math.random() * l.length)] || lista[0]; }
  function passo() {
    if (!slot?.isConnected) { api.sai(); return; } if (!visto || document.hidden || calmo()) { antes = 0; return; }
    const agora = performance.now(); t += antes ? Math.min(.5, (agora - antes) / 1000) : 0; antes = agora;
    if (t >= ate) { if (fase === 'fala') { fase = 'le'; t = 0; ate = 9; livro = proximo(); fala.classList.add('sai'); desenhado = ''; } else { fale(livro || proximo()); return; } }
    pinta();
  }
  /* reserva a altura da maior opinião, para a estante não pular quando o texto muda */
  function mede() {
    if (!slot) return; const a = [tit.textContent, txt.textContent]; let h = 0; fala.style.minHeight = '';
    for (const b of lista) for (const o of opinioesDe(b) || ['']) { tit.textContent = b.title; txt.textContent = o; h = Math.max(h, fala.offsetHeight); }
    [tit.textContent, txt.textContent] = a; slot.style.height = Math.max(138, h + 26) + 'px';
  }
  bot.addEventListener('click', () => { if (lista.length) fale(fase === 'fala' && livro ? livro : livro || proximo()); });
  const io = new IntersectionObserver(es => { visto = es.at(-1).isIntersecting; }), ro = new ResizeObserver(() => { const w = slot?.clientWidth; if (w && w !== ro.w) { ro.w = w; mede(); } });

  const api = {
    entra(novo, livros) {
      lista = livros; if (livro) livro = lista.find(b => b.id === livro.id) || null;
      if (slot !== novo) { io.disconnect(); ro.disconnect(); ro.w = 0; slot = novo; slot.append(bot, fala); io.observe(slot); ro.observe(slot); }
      mede(); clearInterval(relogio); relogio = setInterval(passo, 125); if (!livro && lista.length) fale(proximo()); else { desenhado = ''; pinta(); }
    },
    comenta(id) { const b = lista.find(q => q.id === id); if (b) fale(b); }, // chamado quando alguém tira um livro da estante
    sai() { clearInterval(relogio); relogio = 0; io.disconnect(); ro.disconnect(); slot = null; }
  };
  return api;
}

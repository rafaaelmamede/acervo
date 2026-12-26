/* Tema Mar: mercearia de esquina à beira-mar em pixel art, com carros e motos passando na rua.
 * - Mundo de 1200 x 800 pixels, ampliado n vezes. Cada camada (céu, nuvens, prédios, veículos) é ampliada uma vez só e guardada; a cada quadro ela apenas muda de lugar, em frações de pixel, e o movimento fica contínuo. As nuvens não têm pontilhado (nuvens.py), que piscaria ao se mexer. Só o mar e o capim são redesenhados, 25 vezes por segundo.
 * - Peças em img/rua/, de "Arte em pixels/rua/" (fundo.py, loja.py, carros.py e motos.py). A mercearia é uma imagem enviada pelo usuário; o resto é desenhado em código.
 * - criaRua(capa, slot, noite) devolve { fecha(), noite(sim) }. Para fora da tela, com a aba escondida e com "menos movimento".
 */
const S = Math.sin, C = Math.cos, TAU = Math.PI * 2, chao = Math.floor, lim = (v, a, b) => Math.max(a, Math.min(b, v)), mod = (a, b) => ((a % b) + b) % b;
const hz = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const abre = u => new Promise((ok, no) => { let vez = 0; u = 'img/rua/' + u + '?v=96'; const i = new Image(); i.onload = () => ok(i); i.onerror = () => ++vez > 4 ? no(new Error('imagem não carregou: ' + i.src)) : setTimeout(() => { i.src = u + '&r=' + vez; }, 400 * vez * vez); i.src = u; }); // tenta de novo se a internet falhar
const tela = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) });
const LW = 1200, LH = 800, HZ = 486, BASE = 560, HELICES = [[658, 319], [752, 402], [822, 302], [880, 302], [1082, 302]];
const LX = 532.6, LY = 408.7, LE = .2125, LAMP = [436, 474, 532, 601, 663, 714, 770, 831, 890, 946, 1007, 1056]; // canto e escala da mercearia; lâmpadas dela
/* w, h: quadro do desenho; pe: linha do chão; q: quadros; rx, ry, d: centro das rodas e tamanho do quadro delas; tipo: linha em rodas.png; raio e raios da roda; far, tras, esc: farol, lanterna e escapamento.
   Os carros são desenhados olhando para a direita e as motos para a esquerda; na rua, os dois aparecem espelhados. */
const carro = (tipo, rx, far, tras) => ({ w: 184, h: 92, pe: 88, q: 2, rx, ry: 76, d: 28, tipo, raio: 12, raios: [4, 6, 5, 8][tipo], far, tras, esc: [12, 80] });
const moto = () => ({ moto: 1, w: 88, h: 95, pe: 91, q: 4, rx: [17, 67], ry: 82, d: 22, tipo: 0, raio: 9, raios: 5, far: [17, 46], tras: [81, 69], esc: [82, 84] });
const FROTA = { fusca: carro(0, [46, 140], [156, 63], [26, 67]), kombi: carro(1, [42, 136], [169, 62], [12, 60]), picape: carro(2, [38, 142], [171, 61], [8, 60]), seda: carro(3, [38, 142], [172, 61], [8, 63]), moto1: moto(), moto2: moto(), moto3: moto(), moto4: moto() };
const ORDEM = ['fusca', 'moto1', 'picape', 'moto4', 'kombi', 'moto2', 'seda', 'moto3']; const MH = 90, CY = 630, CH = 64; // altura da faixa do mar; começo e altura da faixa do capim

export async function criaRua(capa, slot, escuro) {
  const I = {}, busca = async s => { if (I['frente-' + s]) return; const l = ['ceu', 'nuvem', 'banco', 'mar', 'loja', 'frente'], r = await Promise.all(l.map(n => abre(`${n}-${s}.${n === 'loja' ? 'webp' : 'png'}`))); l.forEach((n, i) => { I[n + '-' + s] = r[i]; }); };
  const frota = () => Promise.all([...ORDEM.map(k => 'v-' + k), 'rodas', 'rodinhas'].map(async k => { I[k] = await abre(k + '.png'); }));
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches; cv.className = 'tema-cv'; cv.setAttribute('role', 'img');
  let x = null, solta = false, N = !!escuro, quer = N, W = 0, H = 0, n = 1, k = 1, ox = 0, oy = 0, topo = 0, quadro = 0, antes = 0, fundo = 0, t = 0, naTela = true, vivo = true, ceu = [], loja = null, fixo = null, na = 0, prox = .6, pronta = false, fila = []; const rua = [], fumaca = [], mb = tela(1, 1), mg = tela(1, 1), cb = tela(1, 1), cg = tela(1, 1), prontos = new Map();
  const nome = () => cv.setAttribute('aria-label', 'Mercearia de esquina à beira-mar em pixel art, ' + (N ? 'de noite, com as luzes acesas' : 'no fim da tarde') + '; carros e motos passam na rua');
  const roda = () => vivo && naTela && !document.hidden && W > 0, pede = () => { if (!quadro && roda()) quadro = requestAnimationFrame(anda); };
  /* n: tamanho de um pixel do mundo, em pixels do aparelho; k: n arredondado para cima; W, H: parte do mundo que aparece; ox, oy: canto do mundo nessa parte */
  function arruma() {
    const a = capa.getBoundingClientRect(), r = slot.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (!a.width || !r.width) { W = 0; return; }
    const largo = a.width > 820; cv.width = Math.round(a.width * d); cv.height = Math.round(a.height * d); n = largo ? cv.height / 424 : cv.width / (a.width < 560 ? 330 : 430); n = Math.max(n, cv.width / LW); k = Math.ceil(n - .01);
    W = Math.min(LW, Math.ceil(cv.width / n)); H = Math.ceil(cv.height / n); mb.width = cb.width = W; mb.height = MH; cb.height = CH; mg.width = cg.width = W * k; mg.height = MH * k; cg.height = CH * k;
    ox = Math.round(lim((r.left - a.left + r.width / 2) * d / n - (largo ? 680 : 662), W - LW, 0)); oy = Math.round(largo ? H - 657 : (r.bottom - a.top) * d / n - 652); topo = -oy;
    ceu = Array.from({ length: 110 }, (_, i) => ({ a: hz(i) * W, b: hz(i + 300) ** 1.3 * (HZ + oy - 40), f: hz(i + 70) * TAU, g: hz(i + 9) > .9 })); limpa(); if (calmo()) { t = 2; cena(); pinta(); } else cena(); pede();
  }
  // ret pinta no mundo: na faixa em uso (x) ou, com solta, direto na tela final, encaixado nos pixels dela
  const ret = (a, b, l, h, c) => { a = Math.round(a); b = Math.round(b); if (!solta) { x.fillStyle = c; x.fillRect(a, b, l, h); return; } const X = Math.round((a + ox) * n), Y = Math.round((b + oy) * n); g.fillStyle = c; g.fillRect(X, Y, Math.round((a + l + ox) * n) - X, Math.round((b + h + oy) * n) - Y); };
  function escala(i, sx, sy, w, h, vira) { // amplia um pedaço de desenho para o tamanho da tela
    const a = tela(w * k, h * k), c = a.getContext('2d'); c.imageSmoothingEnabled = false; if (vira) { c.translate(a.width, 0); c.scale(-1, 1); } c.drawImage(i, sx, sy, w, h, 0, 0, a.width, a.height); if (k - n < .01) return a;
    const o = tela(w * n, h * n), q = o.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(a, 0, 0, o.width, o.height); return o;
  }
  const guarda = (id, faz) => { let e = prontos.get(id); if (!e) prontos.set(id, e = faz()); return e; };
  const desenho = (id, w, h, faz) => guarda(id, () => { const a = tela(w, h), antes_ = x, s = solta; x = a.getContext('2d'); solta = false; faz(); x = antes_; solta = s; return escala(a, 0, 0, w, h); });
  function limpa() { prontos.clear(); loja = fixo = null; fila = pronta ? ORDEM.flatMap(q => { const f = FROTA[q]; return [...Array.from({ length: f.q }, (_, i) => () => lataria(q, i)), ...Array.from({ length: 6 }, (_, i) => () => pneu(f, i))]; }) : []; }
  const cor = (d, n) => N ? n : d, im = q => I[q + (N ? '-n' : '-d')];
  const corre = (q, y, v, w0) => { const m = im(q), w = m.width, i = guarda(q, () => { const a = tela(w + W + 2, m.height), c = a.getContext('2d'); c.drawImage(m, 0, 0); c.drawImage(m, w, 0); return escala(a, 0, 0, a.width, a.height); }); g.drawImage(i, -mod(t * v + w0 - ox, w) * n, Math.round((y + oy) * n)); }; // camada que emenda nas pontas e desliza em frações de pixel
  function gaivota(f) { let a = 10, b = 4; const c = cor('#fbf1e2', '#8f9cc0'), s = cor('#5f6f80', '#4a557c'), k = [[-2, 0, 2], [-1, 0, 1], [1, 0, -1], [0, 0, 0]][f]; a = Math.round(a); b = Math.round(b); for (const l of [-1, 1]) { ret(a + (l < 0 ? -4 : 2), b + (k[0] >> 1), 3, 1, c); ret(a + (l < 0 ? -7 : 5), b + k[0], 3, 1, c); ret(a + l * 7, b + k[0], 1, 1, s); } ret(a - 1, b, 3, 2, c); }
  function veleiro() { const a = 14, b = 20; ret(a - 6, b, 14, 2, cor('#8c2f22', '#2a1c2e')); ret(a - 5, b + 2, 12, 1, cor('#e9d7bb', '#48507a')); ret(a, b - 17, 1, 17, cor('#5a3b28', '#1d1a30')); for (let i = 0; i < 14; i++) { ret(a + 2, b - 16 + i, 1 + (i >> 1), 1, cor(i > 9 ? '#e8c6a4' : '#fff3de', '#5b6794')); if (i > 3) ret(a - 1 - (i - 3 >> 1), b - 16 + i, 1 + (i - 3 >> 1), 1, cor('#d9654a', '#4c3a5e')); } if (N) ret(a, b - 19, 1, 1, '#ffe9a8'); }
  function helice(a, b, i) { const g = t * (5 + i) + i, c = cor('#8d949f', '#3d4870'); for (let k = 0; k < 3; k++) for (let q = 2; q < 7; q++) ret(a + C(g + k * TAU / 3) * q, b + S(g + k * TAU / 3) * q, 1, 1, c); ret(a - 1, b - 1, 2, 2, cor('#c5cad1', '#5a6690')); }
  function agua() {
    for (let i = 0; i < 80; i++) { const q = hz(i + 40), y = HZ + 3 + chao(q * q * 66), k = (y - HZ) / 70, vida = 1.6 + hz(i) * 2.4, u = mod(t / vida + hz(i + 7), 1), a = mod(hz(i + chao(t / vida + hz(i + 7)) * 31) * LW + t * 3, LW), l = Math.round((3 + k * 12) * S(u * Math.PI)); if (l > 0) ret(a - l / 2, y, l, 1, k > .35 && i % 3 === 0 ? cor('#e8f6ec', '#7f9cc4') : cor(i & 1 ? '#5fb9b9' : '#2f93a3', i & 1 ? '#355a86' : '#24426c')); }
    for (let j = 0; j < 3; j++) { const u = mod(t / 9 + j / 3, 1), y = 531 + chao(u * 26), e = S(u * Math.PI); for (let i = 0; i < 46; i++) { const a = i * 12 + j * 5, l = chao(11 * e * hz(i + j * 60 + 3)); if (l > 1) ret(a, y + Math.round(S(i * .55 + j * 2 + t * .5) * 1.6), l, u > .55 ? 2 : 1, cor('#f1f7ea', '#6f8bb6')); } } // ondas que chegam na areia
    if (N) for (let y = HZ + 1; y < BASE - 2; y += 2) { const k = (y - HZ) / 74, l = 3 + k * 13; for (let q = 0; q < 2; q++) ret(MOON[0] - ox - l + hz(chao(t * 3) + y * 3 + q) * l * 2 - 3, y, 3 + chao(k * 6 * hz(y + chao(t * 2))), 1, '#c9d2ea'); }
  }
  const MOON = [0, 0];
  function lua() { MOON[0] = Math.round(W * (W > 500 ? .57 : .2)); MOON[1] = Math.round(Math.max(24, H * (W > 500 ? .1 : .06))); const [a, b] = MOON, r = 15; for (let y = -r; y <= r; y++) { const l = chao(Math.sqrt(r * r - y * y)); ret(a - l, b + y, l * 2 + 1, 1, '#f3ead0'); ret(a + chao(l * .45), b + y, l - chao(l * .45) + 1, 1, '#ddd2b8'); } for (const [i, j, q] of [[-6, -4, 3], [3, 5, 4], [-3, 7, 2], [5, -7, 2], [-9, 3, 2]]) { ret(a + i, b + j, q, q - 1, '#c9bda4'); ret(a + i + 1, b + j - 1, q - 1, 1, '#cfc4ab'); } }
  function capim() { const y0 = 664, v = S(t * .7) + S(t * 1.9) * .4; for (let i = 0; i < 260; i++) { const a = hz(i) * LW, h = 8 + hz(i + 500) * 20, y = y0 + hz(i + 900) * 22, c = [cor('#2a5236', '#0f1f30'), cor('#3f6c40', '#142a3a'), cor('#5f8a4a', '#1b3645'), cor('#8aa957', '#244750')][i & 3]; if (a + ox < -9 || a + ox > W + 9) continue; for (let k = 0; k < h; k += 2) ret(a + (v + S(t * 1.3 + a * .03) * .8) * (k / h) ** 2 * 4 + (hz(i + 60) - .5) * k * .5, y - k, 1, 2, c); if (i % 13 === 0) { const g = (v + S(t * 1.3 + a * .03) * .8) * 4 + (hz(i + 60) - .5) * h * .5; ret(a + g - 1, y - h - 2, 3, 3, cor(i % 2 ? '#f3b356' : '#f09672', '#4a4560')); } } }
  function parado() { // o que não se mexe: céu e lua atrás; prédios, rua e gramado na frente
    const faz = f => { const a = tela(W, H); x = a.getContext('2d'); solta = false; f(); return escala(a, 0, 0, W, H); }, s = im('frente');
    fixo = { ceu: faz(() => { const cu = im('ceu'); if (topo < 0) ret(0, 0, W, -topo, cor('#2f6e98', '#080d22')); for (let a = 0; a < W; a += 16) x.drawImage(cu, a, oy); }),
      frente: faz(() => { x.translate(ox, oy); x.drawImage(s, 0, 0); for (let y = LH, i = 0; y + oy < H && i < 6; y += 90, i++) x.drawImage(s, 0, 700, LW, 90, 0, y, LW, 90); }) }; // o gramado continua para baixo
    if (N) fixo.lua = faz(lua);
  }
  function cena() { // as duas faixas redesenhadas: mar e capim
    if (!im('frente') || !W) return; if (!fixo) parado(); solta = false;
    for (const [a, o, y, f] of [[mb, mg, HZ, () => { x.drawImage(im('mar'), 0, HZ); agua(); }], [cb, cg, CY, capim]]) { x = a.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, a.height); x.setTransform(1, 0, 0, 1, ox, -y); f(); const c = o.getContext('2d'); c.imageSmoothingEnabled = false; c.clearRect(0, 0, o.width, o.height); c.drawImage(a, 0, 0, o.width, o.height); }
  }
  const pele = (q, i) => { if (!N) return i; return guarda('n-' + q, () => { const e = tela(i.width, i.height), c = e.getContext('2d'); c.drawImage(i, 0, 0); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#626b98'; c.fillRect(0, 0, e.width, e.height); c.globalCompositeOperation = 'destination-in'; c.drawImage(i, 0, 0); return e; }); };
  const lataria = (q, i) => guarda(q + i, () => { const f = FROTA[q]; return escala(pele(q, I['v-' + q]), i * f.w, 0, f.w, f.h, true); });
  const pneu = (f, i) => { const m = f.moto ? 'rodinhas' : 'rodas'; return guarda(m + f.tipo + i, () => escala(pele(m, I[m]), i * f.d, f.tipo * f.d, f.d, f.d, true)); };
  const brilho = (a, y, rx, ry, c, f) => { const o = guarda('b' + rx + c, () => { const l = Math.ceil(rx * n), e = tela(l * 2, l * 2), q = e.getContext('2d'), d = q.createRadialGradient(l, l, 0, l, l, l); d.addColorStop(0, `rgba(${c},1)`); d.addColorStop(1, `rgba(${c},0)`); q.fillStyle = d; q.fillRect(0, 0, l * 2, l * 2); return e; }); g.globalCompositeOperation = 'lighter'; g.globalAlpha = f; g.drawImage(o, (a - rx + ox) * n, (y - ry + oy) * n, rx * 2 * n, ry * 2 * n); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
  const luz = (id, a, y, rr, c) => { const o = desenho(id, 17, 17, () => { for (const [q, f] of rr) { x.globalAlpha = f; for (let j = -q; j <= q; j++) { const l = Math.round(Math.sqrt(q * q - j * j)); ret(8 - l, 8 + j, l * 2 + 1, 1, c); } } }); g.drawImage(o, a - Math.round(8.5 * n), y - Math.round(8.5 * n)); }; // clarão em degraus, no tamanho do pixel
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], pontilha = (w, h, f) => { const c = tela(w, h), q = c.getContext('2d'); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = Math.floor(lim(f(x, y), 0, 1) * 4 + BAY[y % 4 * 4 + x % 4] / 16); if (v > 0) { q.fillStyle = `rgba(255,222,150,${v * .085})`; q.fillRect(x, y, 1, 1); } } return c; }; // luz que se desfaz em pontilhado
  const facho = pontilha(72, 32, (x, y) => (1 - x / 72) * lim(1.5 - Math.abs(y - 2 - x * .19) / (2 + x * .15) * 1.5, 0, 1)), poca = pontilha(84, 8, (x, y) => 1.5 * (1 - Math.hypot((x - 40) / 42, (y - 3.5) / 4)));
  function passa(v) { // as peças já estão espelhadas; X, Y: canto do veículo em pixels da tela
    const f = FROTA[v.q], X = (v.a + ox) * n, Y = Math.round((v.pe - f.pe + oy) * n), p = q => Math.round(q * n), g6 = 5 - chao(v.p / f.raio / (TAU / f.raios / 6)) % 6;
    const pulo = p(v.nariz + S(v.p * .1) * .35 + S(v.p * .043) * .45), quad = f.moto ? chao(v.vento) % 4 : chao(v.p / 34) % 2, fx = X + p(f.w - f.far[0]), tx = X + p(f.w - f.tras[0]);
    { const m = f.w / 2, l = (f.rx[1] - f.rx[0]) / 2 + f.raio + (f.moto ? 2 : 14); g.fillStyle = N ? 'rgba(3,4,14,.55)' : 'rgba(20,18,38,.5)'; for (const [e, y, h] of [[4, -3, 1], [0, -2, 3], [5, 1, 1]]) g.fillRect(X + p(m - l + e), Y + p(f.pe + y), p(l * 2 - e * 2), p(f.pe + y + h) - p(f.pe + y)); } // sombra
    if (N) { g.globalCompositeOperation = 'lighter'; const e = !f.moto, a = guarda('facho' + e, () => escala(facho, 0, 0, 72, 32, e)), b = guarda('poca' + e, () => escala(poca, 0, 0, 84, 8, e)); g.drawImage(a, e ? fx - a.width : fx, Y + p(f.far[1] - 2)); g.drawImage(b, e ? fx - p(4) - b.width : fx + p(4), Y + p(f.pe - 4)); g.globalCompositeOperation = 'source-over'; } // facho do farol
    const rodas = () => { for (const a of f.rx) g.drawImage(pneu(f, g6), X + p(f.w - a - f.d / 2), Y + p(f.ry - f.d / 2)); }, lata = () => g.drawImage(lataria(v.q, quad), X, Y + pulo);
    if (f.moto) { rodas(); lata(); } else { lata(); rodas(); }
    const ty = Y + p(f.tras[1]) + pulo; if (N) { g.globalCompositeOperation = 'lighter'; luz('farol', fx, Y + p(f.far[1]) + pulo, [[8, .16], [5, .28], [2, .8]], '#ffe9b0'); luz('lanterna' + !!v.freia, tx, ty, v.freia ? [[8, .22], [5, .4], [2, .9]] : [[5, .18], [2, .5]], '#ff4a30'); g.globalCompositeOperation = 'source-over'; }
    else if (v.freia) luz('freio', tx, ty, [[4, .35], [2, .9]], '#ff5a3c');
  }
  function trafego(dt) {
    prox -= dt; if (pronta && prox <= 0) { const q = ORDEM[na++ % ORDEM.length], f = FROTA[q], l = f.moto ? 1 : -1, c = (f.moto ? 58 : 76) * (.95 + Math.random() * .12); rua.push({ q, l, p: 0, a: l > 0 ? -ox - f.w - 4 : W - ox + 4, pe: f.moto ? 646 : 622, v: c, c, olha: Math.random() < .4, fum: 0, nariz: 0, vento: 0 }); prox = 3 + Math.random() * 3; }
    for (let i = rua.length; i--;) { const v = rua[i], f = FROTA[v.q], m = v.a + f.w / 2, falta = (690 - m) * v.l; // alguns reduzem para olhar a mercearia e depois aceleram
      const perto = v.olha && falta > -10 && falta < 170, alvo = perto ? v.c * .55 : v.c; v.v += lim((alvo - v.v) * 1.1, -26, 20) * dt; v.freia = alvo < v.v - 3; const acel = alvo > v.v + 3; v.nariz += ((v.freia ? 1 : 0) - v.nariz) * Math.min(1, dt * 5); v.vento += (2 + v.v * .09) * dt;
      v.a += v.l * v.v * dt; v.p += v.v * dt; v.fum -= dt; if (v.fum <= 0) { v.fum = acel ? .09 : .5; const e = f.w - f.esc[0]; fumaca.push({ a: v.a + e, b: v.pe - f.pe + f.esc[1], v: v.l * v.v * .25, i: 0, g: acel ? 1 : .5 }); }
      if (v.l > 0 ? v.a > W - ox + 90 : v.a < -ox - f.w - 90) rua.splice(i, 1); }
    for (let i = fumaca.length; i--;) { const q = fumaca[i]; q.i += dt; q.a += q.v * dt; q.b -= 9 * dt; if (q.i > (q.g < 1 ? .45 : .9)) fumaca.splice(i, 1); }
  }
  function transito() {
    for (const l of [-1, 1]) { for (const v of rua) if (v.l === l) passa(v); for (const q of fumaca) if ((q.b > 625) === (l > 0)) { const s = Math.round((2 + q.i * 5) * n), X = Math.round((q.a + ox) * n), Y = Math.round((q.b + oy) * n), e = Math.round(n); g.globalAlpha = .55 * (1 - q.i / (q.g < 1 ? .45 : .9)) * q.g; g.fillStyle = cor('#cbc2bc', '#7a80a4'); g.fillRect(X, Y, s, s); if (s > 3 * n) { g.fillRect(X + e, Y - e, s - e * 2, e); g.fillRect(X + e, Y + s, s - e * 2, e); } } g.globalAlpha = 1; }
  }
  const faixa = (o, y, h) => g.drawImage(o, 0, (y + oy) * n, W * n, h * n);
  function pinta() {
    if (!im('frente') || !W) return; if (!fixo) cena(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; solta = true; g.drawImage(fixo.ceu, 0, 0);
    if (N) { for (const e of ceu) { const q = .5 + S(t * 1.1 + e.f) * .5, a = e.a - ox, b = e.b - oy; g.globalAlpha = .25 + q * .75; ret(a, b, 1, 1, '#f4f0dc'); if (e.g) { g.globalAlpha = q * .7; ret(a - 1, b, 3, 1, '#b9c3e2'); ret(a, b - 1, 1, 3, '#b9c3e2'); } } g.globalAlpha = 1; g.drawImage(fixo.lua, 0, 0); }
    corre('nuvem', HZ - 380, 1.6, 240); corre('banco', HZ - 118, .7, 0); g.imageSmoothingEnabled = k - n > .01; faixa(mg, HZ, MH); g.imageSmoothingEnabled = true;
    const solto = (o, a, b) => g.drawImage(o, (a + ox) * n, (b + oy) * n); solto(desenho('veleiro', 32, 24, veleiro), LW - mod(t * 2.2 + 760, LW + 60) + 16, HZ - 19);
    if (!N) for (let i = 0; i < 4; i++) { const f = mod(t + i * 1.7, 5) < 2 ? 3 : chao(t * 7 + i) % 3; solto(desenho('gaivota' + f, 21, 9, () => gaivota(f)), mod(t * (15 + i * 3) + i * 330, LW + 260) - 70, 296 + i * 17 + S(t * .6 + i * 2) * 12); }
    g.imageSmoothingEnabled = k - n > .01; g.drawImage(fixo.frente, 0, 0); HELICES.forEach((q, i) => helice(q[0], q[1], i)); if (N) for (let i = 0; i < 5; i++) ret(469 + C(t * (2 + i * .3) + i * 2) * (6 + i * 2), 328 + S(t * (2.7 + i * .2) + i) * 6, 1, 1, '#ffeec0'); // mariposas na luz do poste
    if (!loja) { const i = im('loja'); loja = tela(i.width * LE * n, i.height * LE * n); const c = loja.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(i, 0, 0, loja.width, loja.height); }
    g.drawImage(loja, Math.round((LX + ox) * n), Math.round((LY + oy) * n));
    LAMP.forEach((a, i) => brilho(LX + a * LE, LY + 254 * LE, N ? 15 : 9, N ? 13 : 8, '255,176,70', (N ? .5 : .36) * (.85 + S(t * 1.3 + i * 1.7) * .15))); if (N) brilho(LX + 969 * LE, LY + 436 * LE, 34, 32, '255,250,235', .12 + S(t * 2.1) * .02);
    if (I.gato) { const q = mod(t, 6) < 3.4 ? chao(t * 2) & 3 : 0; g.drawImage(guarda('gato' + q, () => escala(pele('gato', I.gato), q * 16, 0, 16, 12)), Math.round((551 + ox) * n), Math.round((516 + oy) * n)); } // gato no banco
    faixa(cg, CY, CH); g.imageSmoothingEnabled = true; transito();
  }
  function anda(agora) { quadro = 0; if (!roda()) return; if (calmo()) { t = 2; cena(); pinta(); return; } const dt = lim((agora - antes) / 1000, 0, .1); t += dt; antes = agora; if (agora - fundo > 40) { fundo = agora; cena(); } else if (fila.length) fila.shift()(); trafego(dt); pinta(); pede(); }
  const acorda = () => { antes = performance.now(); pede(); }, ro = new ResizeObserver(arruma), io = new IntersectionObserver(es => { naTela = es[es.length - 1].isIntersecting; acorda(); });
  nome(); await busca(N ? 'n' : 'd'); abre('gato.png').then(i => { I.gato = i; pede(); }).catch(() => {});
  document.addEventListener('visibilitychange', acorda); ro.observe(capa); ro.observe(slot); io.observe(capa); capa.prepend(cv); arruma(); frota().then(() => { pronta = true; limpa(); }).catch(e => console.error(e));
  return {
    noite(sim) { if (!!sim === quer) return; quer = !!sim; busca(sim ? 'n' : 'd').then(() => { if (!vivo || quer !== !!sim) return; N = quer; nome(); limpa(); cena(); if (calmo()) pinta(); pede(); }).catch(er => console.error(er)); },
    fecha() { vivo = false; cancelAnimationFrame(quadro); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', acorda); cv.remove(); }
  };
}

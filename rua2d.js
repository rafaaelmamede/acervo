/* Tema Mar: mercearia de esquina à beira-mar em pixel art, com carros e motos passando na rua.
 * - Mundo de 1200 x 800 pixels. O fundo (céu, nuvens, mar, prédios, rua) é desenhado em pixels inteiros numa tela pequena e ampliado; a mercearia, mais detalhada, entra por cima; os carros e as motos vão numa segunda tela pequena, com os mesmos pixels do fundo.
 * - Peças em img/rua/, de "Arte em pixels/rua/" (fundo.py, loja.py, carros.py e motos.py). A mercearia é uma imagem enviada pelo usuário; o resto é desenhado em código.
 * - criaRua(capa, slot, noite) devolve { fecha(), noite(sim) }. Para fora da tela, com a aba escondida e com "menos movimento".
 */
const S = Math.sin, C = Math.cos, TAU = Math.PI * 2, chao = Math.floor, lim = (v, a, b) => Math.max(a, Math.min(b, v)), mod = (a, b) => ((a % b) + b) % b;
const hz = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const abre = u => new Promise((ok, no) => { let vez = 0; u = 'img/rua/' + u + '?v=92'; const i = new Image(); i.onload = () => ok(i); i.onerror = () => ++vez > 4 ? no(new Error('imagem não carregou: ' + i.src)) : setTimeout(() => { i.src = u + '&r=' + vez; }, 400 * vez * vez); i.src = u; }); // tenta de novo se a internet falhar
const tela = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) });
const LW = 1200, LH = 800, HZ = 486, BASE = 560, HELICES = [[658, 319], [752, 402], [822, 302], [880, 302], [1082, 302]];
const LX = 532.6, LY = 408.7, LE = .2125, LAMP = [436, 474, 532, 601, 663, 714, 770, 831, 890, 946, 1007, 1056]; // canto e escala da mercearia; lâmpadas dela
/* w, h: quadro do desenho; pe: linha do chão; q: quadros; rx, ry, d: centro das rodas e tamanho do quadro delas; tipo: linha em rodas.png; raio e raios da roda; far, tras, esc: farol, lanterna e escapamento.
   Os carros são desenhados olhando para a direita e as motos para a esquerda; na rua, os dois aparecem espelhados. */
const carro = (tipo, rx, far, tras) => ({ w: 184, h: 92, pe: 88, q: 2, rx, ry: 76, d: 28, tipo, raio: 12, raios: [4, 6, 5, 8][tipo], far, tras, esc: [12, 80] });
const moto = () => ({ moto: 1, w: 88, h: 95, pe: 91, q: 4, rx: [17, 67], ry: 82, d: 22, tipo: 0, raio: 9, raios: 5, far: [17, 46], tras: [81, 69], esc: [82, 84] });
const FROTA = { fusca: carro(0, [46, 140], [156, 63], [26, 67]), kombi: carro(1, [42, 136], [169, 62], [12, 60]), picape: carro(2, [38, 142], [171, 61], [8, 60]), seda: carro(3, [38, 142], [172, 61], [8, 63]), moto1: moto(), moto2: moto(), moto3: moto(), moto4: moto() };
const ORDEM = ['fusca', 'moto1', 'picape', 'moto4', 'kombi', 'moto2', 'seda', 'moto3'], VY = 520, VH = 134; // a tela dos veículos cobre as linhas 520 a 654 do mundo

export async function criaRua(capa, slot, escuro) {
  const I = {}, busca = async s => { if (I['frente-' + s]) return; const l = ['ceu', 'nuvem', 'banco', 'mar', 'loja', 'frente'], r = await Promise.all(l.map(n => abre(`${n}-${s}.${n === 'loja' ? 'webp' : 'png'}`))); l.forEach((n, i) => { I[n + '-' + s] = r[i]; }); };
  const frota = () => Promise.all([...ORDEM.map(k => 'v-' + k), 'rodas', 'rodinhas'].map(async k => { I[k] = await abre(k + '.png'); }));
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), b = document.createElement('canvas'), x = b.getContext('2d'), calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches; cv.className = 'tema-cv'; cv.setAttribute('role', 'img');
  let N = !!escuro, quer = N, W = 0, H = 0, n = 1, k = 1, ox = 0, oy = 0, topo = 0, quadro = 0, antes = 0, fundo = 0, t = 0, naTela = true, vivo = true, ceu = [], cheio = null, loja = null, na = 0, prox = .6, pronta = false; const rua = [], fumaca = [], vb = tela(1, 1), z = vb.getContext('2d'), vc = tela(1, 1), escuros = new Map();
  const nome = () => cv.setAttribute('aria-label', 'Mercearia de esquina à beira-mar em pixel art, ' + (N ? 'de noite, com as luzes acesas' : 'no fim da tarde') + '; carros e motos passam na rua');
  const roda = () => vivo && naTela && !document.hidden && W > 0, pede = () => { if (!quadro && roda()) quadro = requestAnimationFrame(anda); };
  /* n: tamanho de um pixel do mundo, em pixels do aparelho; W, H: parte do mundo que aparece; ox, oy: canto do mundo nessa parte */
  function arruma() {
    const a = capa.getBoundingClientRect(), r = slot.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (!a.width || !r.width) { W = 0; return; }
    const largo = a.width > 820; cv.width = Math.round(a.width * d); cv.height = Math.round(a.height * d); n = largo ? cv.height / 424 : cv.width / (a.width < 560 ? 330 : 430); n = Math.max(n, cv.width / LW); k = Math.ceil(n - .01);
    W = Math.min(LW, Math.ceil(cv.width / n)); H = Math.ceil(cv.height / n); b.width = W; b.height = H; cheio = Math.abs(k - n) < .01 ? null : tela(W * k, H * k); vb.width = W; vb.height = VH; vc.width = W * k; vc.height = VH * k;
    ox = Math.round(lim((r.left - a.left + r.width / 2) * d / n - (largo ? 680 : 662), W - LW, 0)); oy = Math.round(largo ? H - 657 : (r.bottom - a.top) * d / n - 652); topo = -oy;
    ceu = Array.from({ length: 110 }, (_, i) => ({ a: hz(i) * W, b: hz(i + 300) ** 1.3 * (HZ + oy - 40), f: hz(i + 70) * TAU, g: hz(i + 9) > .9 })); loja = null; if (calmo()) { t = 2; cena(); pinta(); } else cena(); pede();
  }
  const ret = (a, b, l, h, c) => { x.fillStyle = c; x.fillRect(Math.round(a), Math.round(b), l, h); };
  const cor = (d, n) => N ? n : d, im = q => I[q + (N ? '-n' : '-d')];
  const corre = (i, y, v, w0) => { const w = i.width; for (let a = -mod(chao(t * v) + w0, w); a < LW; a += w) x.drawImage(i, a, y); }; // camada que emenda nas pontas
  function gaivota(a, b, f) { const c = cor('#fbf1e2', '#8f9cc0'), s = cor('#5f6f80', '#4a557c'), k = [[-2, 0, 2], [-1, 0, 1], [1, 0, -1], [0, 0, 0]][f]; a = Math.round(a); b = Math.round(b); for (const l of [-1, 1]) { ret(a + (l < 0 ? -4 : 2), b + (k[0] >> 1), 3, 1, c); ret(a + (l < 0 ? -7 : 5), b + k[0], 3, 1, c); ret(a + l * 7, b + k[0], 1, 1, s); } ret(a - 1, b, 3, 2, c); }
  function veleiro(a) { const b = HZ + 1; ret(a - 6, b, 14, 2, cor('#8c2f22', '#2a1c2e')); ret(a - 5, b + 2, 12, 1, cor('#e9d7bb', '#48507a')); ret(a, b - 17, 1, 17, cor('#5a3b28', '#1d1a30')); for (let i = 0; i < 14; i++) { ret(a + 2, b - 16 + i, 1 + (i >> 1), 1, cor(i > 9 ? '#e8c6a4' : '#fff3de', '#5b6794')); if (i > 3) ret(a - 1 - (i - 3 >> 1), b - 16 + i, 1 + (i - 3 >> 1), 1, cor('#d9654a', '#4c3a5e')); } if (N) ret(a, b - 19, 1, 1, '#ffe9a8'); }
  function helice(a, b, i) { const g = t * (5 + i) + i, c = cor('#8d949f', '#3d4870'); for (let k = 0; k < 3; k++) for (let q = 2; q < 7; q++) ret(a + C(g + k * TAU / 3) * q, b + S(g + k * TAU / 3) * q, 1, 1, c); ret(a - 1, b - 1, 2, 2, cor('#c5cad1', '#5a6690')); }
  function agua() {
    for (let i = 0; i < 80; i++) { const q = hz(i + 40), y = HZ + 3 + chao(q * q * 66), k = (y - HZ) / 70, vida = 1.6 + hz(i) * 2.4, u = mod(t / vida + hz(i + 7), 1), a = mod(hz(i + chao(t / vida + hz(i + 7)) * 31) * LW + t * 3, LW), l = Math.round((3 + k * 12) * S(u * Math.PI)); if (l > 0) ret(a - l / 2, y, l, 1, k > .35 && i % 3 === 0 ? cor('#e8f6ec', '#7f9cc4') : cor(i & 1 ? '#5fb9b9' : '#2f93a3', i & 1 ? '#355a86' : '#24426c')); }
    for (let j = 0; j < 3; j++) { const u = mod(t / 9 + j / 3, 1), y = 531 + chao(u * 26), e = S(u * Math.PI); for (let i = 0; i < 46; i++) { const a = i * 12 + j * 5, l = chao(11 * e * hz(i + j * 60 + 3)); if (l > 1) ret(a, y + Math.round(S(i * .55 + j * 2 + t * .5) * 1.6), l, u > .55 ? 2 : 1, cor('#f1f7ea', '#6f8bb6')); } } // ondas que chegam na areia
    if (N) for (let y = HZ + 1; y < BASE - 2; y += 2) { const k = (y - HZ) / 74, l = 3 + k * 13; for (let q = 0; q < 2; q++) ret(MOON[0] - ox - l + hz(chao(t * 3) + y * 3 + q) * l * 2 - 3, y, 3 + chao(k * 6 * hz(y + chao(t * 2))), 1, '#c9d2ea'); }
  }
  const MOON = [0, 0];
  function lua() { MOON[0] = Math.round(W * (W > 500 ? .57 : .2)); MOON[1] = Math.round(Math.max(24, H * (W > 500 ? .1 : .06))); const [a, b] = MOON, r = 15; for (let y = -r; y <= r; y++) { const l = chao(Math.sqrt(r * r - y * y)); ret(a - l, b + y, l * 2 + 1, 1, '#f3ead0'); ret(a + chao(l * .45), b + y, l - chao(l * .45) + 1, 1, '#ddd2b8'); } for (const [i, j, q] of [[-6, -4, 3], [3, 5, 4], [-3, 7, 2], [5, -7, 2], [-9, 3, 2]]) { ret(a + i, b + j, q, q - 1, '#c9bda4'); ret(a + i + 1, b + j - 1, q - 1, 1, '#cfc4ab'); } }
  function capim() { const y0 = 664, v = S(t * .7) + S(t * 1.9) * .4; for (let i = 0; i < 260; i++) { const a = hz(i) * LW, h = 8 + hz(i + 500) * 20, y = y0 + hz(i + 900) * 22, c = [cor('#2a5236', '#0f1f30'), cor('#3f6c40', '#142a3a'), cor('#5f8a4a', '#1b3645'), cor('#8aa957', '#244750')][i & 3]; if (a + ox < -9 || a + ox > W + 9) continue; for (let k = 0; k < h; k += 2) ret(a + (v + S(t * 1.3 + a * .03) * .8) * (k / h) ** 2 * 4 + (hz(i + 60) - .5) * k * .5, y - k, 1, 2, c); if (i % 13 === 0) { const g = (v + S(t * 1.3 + a * .03) * .8) * 4 + (hz(i + 60) - .5) * h * .5; ret(a + g - 1, y - h - 2, 3, 3, cor(i % 2 ? '#f3b356' : '#f09672', '#4a4560')); } } }
  function cena() { // o fundo, em pixels inteiros
    const s = im('frente'); if (!s || !W) return; x.imageSmoothingEnabled = false; x.setTransform(1, 0, 0, 1, 0, 0); const cu = im('ceu'); if (topo < 0) ret(0, 0, W, -topo, cor('#2f6e98', '#080d22')); for (let a = 0; a < W; a += 16) x.drawImage(cu, a, oy);
    if (N) { for (const e of ceu) { const q = S(t * 1.6 + e.f); if (q < -.75) continue; ret(e.a, e.b, 1, 1, q > .3 ? '#f4f0dc' : '#8f9cc4'); if (e.g && q > .5) { ret(e.a - 1, e.b, 3, 1, '#b9c3e2'); ret(e.a, e.b - 1, 1, 3, '#b9c3e2'); } } lua(); }
    x.setTransform(1, 0, 0, 1, ox, oy); corre(im('nuvem'), HZ - 380, 1.6, 240); corre(im('banco'), HZ - 118, .7, 0); x.drawImage(im('mar'), 0, HZ); veleiro(LW - mod(t * 2.2 + 760, LW + 60) + 30); agua();
    if (!N) for (let i = 0; i < 4; i++) { const v = 15 + i * 3, a = mod(t * v + i * 330, LW + 260) - 60, y = 300 + i * 17 + S(t * .6 + i * 2) * 12, plana = mod(t + i * 1.7, 5) < 2; gaivota(a, y, plana ? 3 : chao(t * 7 + i) % 3); }
    x.drawImage(s, 0, 0); for (let y = LH, i = 0; y + oy < H && i < 6; y += 90, i++) x.drawImage(s, 0, 700, LW, 90, 0, y, LW, 90); // o gramado continua para baixo
    HELICES.forEach((q, i) => helice(q[0], q[1], i)); if (N) for (let i = 0; i < 5; i++) ret(469 + C(t * (2 + i * .3) + i * 2) * (6 + i * 2), 328 + S(t * (2.7 + i * .2) + i) * 6, 1, 1, '#ffeec0'); // mariposas na luz do poste
    capim(); x.setTransform(1, 0, 0, 1, 0, 0); if (cheio) { const c = cheio.getContext('2d'); c.imageSmoothingEnabled = false; c.drawImage(b, 0, 0, W * k, H * k); }
  }
  const figura = (q, i) => { if (!N) return i; let e = escuros.get(q); if (e) return e; e = tela(i.width, i.height); const c = e.getContext('2d'); c.drawImage(i, 0, 0); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#626b98'; c.fillRect(0, 0, e.width, e.height); c.globalCompositeOperation = 'destination-in'; c.drawImage(i, 0, 0); escuros.set(q, e); return e; };
  const brilho = (a, y, rx, ry, c, f) => { g.save(); g.globalCompositeOperation = 'lighter'; g.translate(a, y); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, `rgba(${c},${f})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); };
  const luz = (a, y, rr, c) => { z.fillStyle = c; for (const [q, f] of rr) { z.globalAlpha = f; for (let j = -q; j <= q; j++) { const l = Math.round(Math.sqrt(q * q - j * j)); z.fillRect(a - l, y + j, l * 2 + 1, 1); } } z.globalAlpha = 1; }; // clarão em degraus, no tamanho do pixel
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], pontilha = (w, h, f) => { const c = tela(w, h), q = c.getContext('2d'); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = Math.floor(lim(f(x, y), 0, 1) * 4 + BAY[y % 4 * 4 + x % 4] / 16); if (v > 0) { q.fillStyle = `rgba(255,222,150,${v * .085})`; q.fillRect(x, y, 1, 1); } } return c; }; // luz que se desfaz em pontilhado
  const facho = pontilha(72, 32, (x, y) => (1 - x / 72) * lim(1.5 - Math.abs(y - 2 - x * .19) / (2 + x * .15) * 1.5, 0, 1)), poca = pontilha(84, 8, (x, y) => 1.5 * (1 - Math.hypot((x - 40) / 42, (y - 3.5) / 4)));
  function passa(v) { // desenha com o veículo olhando para o lado do desenho original e espelha
    const f = FROTA[v.q], fig = figura(v.q, I['v-' + v.q]), rod = f.moto ? 'rodinhas' : 'rodas', fr = figura(rod, I[rod]), passo = TAU / f.raios / 6, g6 = 5 - chao(v.p / f.raio / passo) % 6, frente = f.moto ? -1 : 1;
    const pulo = v.freia ? 1 : (S(v.p * .21) + S(v.p * .083) * .8 > 1.15 ? -1 : 0), quad = f.moto ? chao(t * (2 + v.v * .09)) % 4 : (S(v.p * .21 - .9) + S(v.p * .083) * .8 > 1.15 ? 1 : 0), dy = v.pe - VY - f.pe;
    z.save(); z.translate(Math.round(v.a) + f.w, dy); z.scale(-1, 1); z.fillStyle = N ? 'rgba(3,4,14,.55)' : 'rgba(20,18,38,.5)'; { const m = f.w / 2, l = (f.rx[1] - f.rx[0]) / 2 + f.raio + (f.moto ? 2 : 14); z.fillRect(m - l + 4, f.pe - 3, l * 2 - 8, 1); z.fillRect(m - l, f.pe - 2, l * 2, 3); z.fillRect(m - l + 5, f.pe + 1, l * 2 - 10, 1); } // sombra
    if (N) { z.globalCompositeOperation = 'lighter'; const [a, y] = f.far; z.save(); z.translate(a, 0); z.scale(frente, 1); z.drawImage(facho, 0, y - 2); z.drawImage(poca, 4, f.pe - 4); z.restore(); z.globalAlpha = 1; z.globalCompositeOperation = 'source-over'; } // facho do farol
    const rodas = () => { for (const a of f.rx) z.drawImage(fr, g6 * f.d, f.tipo * f.d, f.d, f.d, a - f.d / 2, f.ry - f.d / 2, f.d, f.d); }, lata = () => z.drawImage(fig, quad * f.w, 0, f.w, f.h, 0, pulo, f.w, f.h);
    if (f.moto) { rodas(); lata(); } else { lata(); rodas(); }
    if (N) { z.globalCompositeOperation = 'lighter'; luz(f.far[0], f.far[1] + pulo, [[8, .16], [5, .28], [2, .8]], '#ffe9b0'); luz(f.tras[0], f.tras[1] + pulo, v.freia ? [[8, .22], [5, .4], [2, .9]] : [[5, .18], [2, .5]], '#ff4a30'); z.globalCompositeOperation = 'source-over'; }
    else if (v.freia) luz(f.tras[0], f.tras[1] + pulo, [[4, .35], [2, .9]], '#ff5a3c');
    z.restore();
  }
  function trafego(dt) {
    prox -= dt; if (pronta && prox <= 0) { const q = ORDEM[na++ % ORDEM.length], f = FROTA[q], l = f.moto ? 1 : -1, c = (f.moto ? 58 : 76) * (.9 + Math.random() * .25); rua.push({ q, l, p: 0, a: l > 0 ? -ox - f.w - 4 : W - ox + 4, pe: f.moto ? 646 : 622, v: c, c, olha: Math.random() < .6, fum: 0 }); prox = 3 + Math.random() * 3; }
    for (let i = rua.length; i--;) { const v = rua[i], f = FROTA[v.q], m = v.a + f.w / 2, falta = (690 - m) * v.l; // alguns reduzem para olhar a mercearia e depois aceleram
      const perto = v.olha && falta > -10 && falta < 120, alvo = perto ? v.c * .34 : v.c, antes_ = v.v; v.v += lim(alvo - v.v, -46 * dt, 30 * dt); v.freia = v.v < antes_ - .01; const acel = v.v > antes_ + .01;
      v.a += v.l * v.v * dt; v.p += v.v * dt; v.fum -= dt; if (v.fum <= 0) { v.fum = acel ? .09 : .5; const e = f.w - f.esc[0]; fumaca.push({ a: v.a + e, b: v.pe - f.pe + f.esc[1], v: v.l * v.v * .25, i: 0, g: acel ? 1 : .5 }); }
      if (v.l > 0 ? v.a > W - ox + 90 : v.a < -ox - f.w - 90) rua.splice(i, 1); }
    for (let i = fumaca.length; i--;) { const q = fumaca[i]; q.i += dt; q.a += q.v * dt; q.b -= 9 * dt; if (q.i > (q.g < 1 ? .45 : .9)) fumaca.splice(i, 1); }
  }
  function transito() {
    z.setTransform(1, 0, 0, 1, 0, 0); z.clearRect(0, 0, W, VH); z.imageSmoothingEnabled = false; z.setTransform(1, 0, 0, 1, ox, 0);
    for (const l of [-1, 1]) { for (const v of rua) if (v.l === l) passa(v); for (const q of fumaca) if ((q.b > 625) === (l > 0)) { const s = 2 + chao(q.i * 5); z.globalAlpha = [.55, .4, .26, .12][Math.min(3, chao(q.i * 4.4))] * q.g; z.fillStyle = cor(q.i < .3 ? '#d9cfc4' : '#b9b2b4', '#7a80a4'); z.fillRect(Math.round(q.a), Math.round(q.b - VY), s, s); if (s > 3) z.fillRect(Math.round(q.a) + 1, Math.round(q.b - VY) - 1, s - 2, s + 2); } z.globalAlpha = 1; }
    const c = vc.getContext('2d'); c.imageSmoothingEnabled = false; c.clearRect(0, 0, W * k, VH * k); c.drawImage(vb, 0, 0, W * k, VH * k);
  }
  function pinta() {
    if (!im('frente')) return; g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = !!cheio; g.imageSmoothingQuality = 'high'; g.drawImage(cheio || b, 0, 0, W * n, H * n); g.imageSmoothingEnabled = true;
    if (!loja) { const i = im('loja'); loja = tela(i.width * LE * n, i.height * LE * n); const c = loja.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(i, 0, 0, loja.width, loja.height); }
    g.drawImage(loja, Math.round((LX + ox) * n), Math.round((LY + oy) * n)); g.setTransform(n, 0, 0, n, ox * n, oy * n);
    LAMP.forEach((a, i) => { const f = hz(chao(t * 6) * 13 + i) > .985 ? .1 : .8 + S(t * 1.3 + i * 1.7) * .2; brilho(LX + a * LE, LY + 254 * LE, N ? 15 : 9, N ? 13 : 8, '255,176,70', (N ? .5 : .36) * f); }); if (N) brilho(LX + 969 * LE, LY + 436 * LE, 34, 32, '255,250,235', .12 + S(t * 2.1) * .02);
    { const q = mod(t, 6) < 3.4 ? chao(t * 2) & 3 : 0; g.imageSmoothingEnabled = false; if (I.gato) { if (N) g.filter = 'brightness(.5) saturate(.8)'; g.drawImage(I.gato, q * 16, 0, 16, 12, 551, 516, 16, 12); g.filter = 'none'; } g.imageSmoothingEnabled = true; } // gato no banco
    transito(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = !!cheio; g.drawImage(vc, 0, (VY + oy) * n, W * n, VH * n);
  }
  function anda(agora) { quadro = 0; if (!roda()) return; if (calmo()) { t = 2; cena(); pinta(); return; } if (agora - antes < 14) { pede(); return; } const dt = lim((agora - antes) / 1000, 0, .1); t += dt; antes = agora; if (agora - fundo > 40) { fundo = agora; cena(); } trafego(dt); pinta(); pede(); }
  const acorda = () => { antes = performance.now(); pede(); }, ro = new ResizeObserver(arruma), io = new IntersectionObserver(es => { naTela = es[es.length - 1].isIntersecting; acorda(); });
  nome(); await busca(N ? 'n' : 'd'); abre('gato.png').then(i => { I.gato = i; pede(); }).catch(() => {});
  document.addEventListener('visibilitychange', acorda); ro.observe(capa); ro.observe(slot); io.observe(capa); capa.prepend(cv); arruma(); frota().then(() => { pronta = true; }).catch(e => console.error(e));
  return {
    noite(sim) { if (!!sim === quer) return; quer = !!sim; busca(sim ? 'n' : 'd').then(() => { if (!vivo || quer !== !!sim) return; N = quer; nome(); loja = null; escuros.clear(); cena(); if (calmo()) pinta(); pede(); }).catch(er => console.error(er)); },
    fecha() { vivo = false; cancelAnimationFrame(quadro); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', acorda); cv.remove(); }
  };
}

/* Tema Steampunk: a oficina em pixel art (2D), com quatro operários e as máquinas a vapor.
 * - O cenário tem 1200 x 800 pixels (img/oficina/fundo.png), ampliado sem suavizar; tudo se move de pixel em pixel.
 * - Peças e operários são tiras de quadros; fogo, vapor, faíscas, ponteiros e biela são desenhados aqui.
 * - criaOficina(capa, slot) devolve { fecha() }. Para fora da tela, com a aba escondida e com "menos movimento".
 */
const S = Math.sin, C = Math.cos, PI = Math.PI, TAU = PI * 2, chao = Math.floor, lim = (v, a, b) => Math.max(a, Math.min(b, v)), mod = (a, b) => ((a % b) + b) % b;
const hz = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const abre = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok([n, i]); i.onerror = no; i.src = 'img/oficina/' + n + '.png'; });
const LW = 1200, LH = 800, CHAO = 532, MEZ = 380, ALTO = 236, FOGO = ['#7a1c04', '#b93a06', '#e86a10', '#fb9a24', '#ffc850', '#ffe998'];
const QUADROS = { volante: 8, 'eng-a': 6, 'eng-b': 6, 'eng-c': 6, 'eng-d': 6, 'eng-e': 6, 'eng-f': 6 }, GENTE = ['velho', 'rapaz', 'barbudo', 'robo'], CW = 88, CH = 92, OX = 44, OY = 86;

/* roteiros: trechos [segundos, desenho(k de 0 a 1, tempo) -> [quadro, x, y, espelhado]] */
const passo = (x0, x1, y0, y1, base) => { const d = Math.hypot(x1 - x0, y1 - y0); return [d / 28, k => [base + mod(chao(k * d / 4.5), 8), x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, x1 < x0]]; };
const fica = (s, x, y, f, esp) => [s, (k, t) => [f(t, k), x, y, esp]], degrau = (y0, y1) => { const d = Math.abs(y1 - y0); return [d / 30, k => [10 + mod(chao(k * d / 5), 4), 649, y0 + (y1 - y0) * k, false]]; };
const P1 = CHAO + 4, P2 = CHAO + 9, puxa = k => 14 + [0, 1, 2, 2, 2, 1, 0][Math.min(6, chao(k * 7))];
const ROTEIRO = {
  velho: [fica(6, 782, MEZ, t => [0, 1, 2, 3, 3, 2, 1, 0][mod(chao(t * 7), 8)]), passo(782, 905, MEZ, MEZ, 6), fica(4.5, 905, MEZ, t => 4 + (chao(t * 1.5) & 1)), passo(905, 782, MEZ, MEZ, 6)],
  rapaz: [fica(3, 712, P1, t => chao(t * 1.6) & 1, true), passo(712, 649, P1, P1, 2), degrau(CHAO, MEZ), passo(649, 684, MEZ, MEZ, 2), passo(684, 772, MEZ, ALTO, 2), passo(772, 814, ALTO, ALTO, 2), fica(2.2, 814, ALTO, (t, k) => puxa(k)), fica(2, 814, ALTO, t => chao(t * 1.6) & 1), passo(814, 772, ALTO, ALTO, 2), passo(772, 684, ALTO, MEZ, 2), passo(684, 649, MEZ, MEZ, 2), degrau(MEZ, CHAO), passo(649, 712, P1, P1, 2)],
  robo: [fica(1.6, 422, P2, t => 8 + mod(chao(t * 4), 4)), passo(422, 492, P2, P2, 0), fica(1.4, 492, P2, t => 8 + mod(chao(t * 5), 4)), passo(492, 716, P2, P2, 0), fica(3.2, 716, P2, t => 8 + mod(chao(t * 3), 4)), passo(716, 422, P2, P2, 0)]
};
const DURA = Object.fromEntries(Object.entries(ROTEIRO).map(([k, r]) => [k, r.reduce((s, q) => s + q[0], 0)]));
function onde(quem, t) { let c = mod(t, DURA[quem]), i = 0; const r = ROTEIRO[quem]; while (i < r.length - 1 && c >= r[i][0]) c -= r[i++][0]; return { i, k: lim(c / r[i][0], 0, 1), q: r[i][1](lim(c / r[i][0], 0, 1), t) }; }

export async function criaOficina(capa, slot) {
  const I = Object.fromEntries(await Promise.all(['fundo', 'frente', 'luz', 'carga', ...Object.keys(QUADROS), ...GENTE].map(abre)));
  const cv = document.createElement('canvas'), x = cv.getContext('2d'), calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches; cv.className = 'tema-cv pixels'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Oficina a vapor em pixel art, com um velho inventor, um rapaz, um ferreiro e um robô de corda trabalhando nas máquinas');
  let W = 0, H = 0, ox = 0, oy = 0, quadro = 0, antes = 0, t = 0, naTela = true, vivo = true, fole = 0, jato = 0, bateu = -1; const fumos = [], brasas = [];
  // nuvenzinhas de vapor: círculos pontilhados, de cheios a quase vazios
  const nuvem = Array.from({ length: 4 }, (_, d) => Array.from({ length: 15 }, (_, r) => { const q = document.createElement('canvas'), n = q.width = q.height = r * 2 + 1, c = q.getContext('2d'); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = Math.hypot(i - r, j - r); if (u > r + .3) continue; const m = [1, (i + j) % 2 === 0, (i + j) % 2 === 0 && i % 2 === 0, i % 4 === 0 && j % 4 === (i % 8 ? 0 : 2)][d]; if (m) { c.fillStyle = i + j < n * .8 ? '#e9dfcf' : i + j < n * 1.25 ? '#c3b5a4' : '#94867a'; c.fillRect(i, j, 1, 1); } } return q; }));
  const roda = () => vivo && naTela && !document.hidden && W > 0, pede = () => { if (!quadro && roda()) quadro = requestAnimationFrame(anda); };
  function arruma() {
    const a = capa.getBoundingClientRect(), r = slot.getBoundingClientRect(), d = devicePixelRatio || 1; if (!a.width || !r.width) { W = 0; return; }
    const largo = a.width > 820; let n = Math.max(1, largo ? Math.max(chao(a.height * d / 400), Math.round(d * 1.5)) : chao(r.width * d / 340)); n = Math.max(n, Math.ceil(a.width * d / LW)); const p = n / d; // cada pixel da arte ocupa um número inteiro de pixels do aparelho
    W = Math.min(LW, Math.ceil(a.width / p)); H = Math.ceil(a.height / p); cv.width = W; cv.height = H; cv.style.width = W * p + 'px'; cv.style.height = H * p + 'px';
    ox = Math.round(lim((r.left - a.left + r.width / 2) / p - 712, W - LW, 0)); oy = Math.round(lim(largo ? H - 566 : (r.top - a.top + r.height / 2) / p - 358, Math.min(0, H - LH), Math.max(0, H - LH))); if (calmo()) pinta(0); pede();
  }
  const ret = (a, b, l, h, c) => { x.fillStyle = c; x.fillRect(Math.round(a), Math.round(b), l, h); };
  const traco = (x0, y0, x1, y1, e, c) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) ret(x0 + (x1 - x0) * i / n - (e >> 1), y0 + (y1 - y0) * i / n - (e >> 1), e, e, c); };
  const peca = (n, cx, cy, f) => { const i = I[n], q = QUADROS[n] || 1, w = i.width / q; x.drawImage(i, mod(f, q) * w, 0, w, i.height, Math.round(cx - w / 2), Math.round(cy - i.height / 2), w, i.height); };
  const vapor = (a, b, vx, vy, r = 5, vida = 2) => { if (fumos.length < 90) fumos.push({ a, b, vx, vy, r, v: 0, d: vida }); };
  const faisca = (a, b, n) => { for (let i = 0; i < n; i++) brasas.push({ a, b, vx: (Math.random() - .5) * 90, vy: -30 - Math.random() * 70, v: .35 + Math.random() * .45 }); };
  function brilho(cx, cy, f) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = f; x.drawImage(I.luz, cx - 84, cy - 84); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; }
  function fogo(x0, x1, base, alto, forca) { const k = chao(t * 11); for (let a = x0; a < x1; a += 2) { const u = 1 - Math.abs((a - (x0 + x1) / 2) / ((x1 - x0) / 2)), h = (.35 + u * .5 + hz(a * 3 + k) * .5) * alto * forca; for (let j = 0; j < h; j += 2) ret(a, base - j - 2, 2, 2, FOGO[lim(5 - chao(j / h * 5 + hz(a + j + k) * 1.4), 0, 5)]); } }
  function ponteiro(a, b, r, v) { const w = PI * 1.25 - lim(v, 0, 1) * PI * 1.5; traco(a, b, a + C(w) * (r - 3), b - S(w) * (r - 3), 1, '#8f1f16'); ret(a - 1, b - 1, 2, 2, '#241405'); }
  function pessoa(n, q) { const [f, a, b, esp] = q, px = Math.round(a), py = Math.round(b); x.globalAlpha = .4; ret(px - 13, py - 1, 28, 2, '#000'); x.globalAlpha = 1; x.save(); x.translate(px, py); if (esp) x.scale(-1, 1); x.drawImage(I[n], f * CW, 0, CW, CH, -OX, -OY, CW, CH); x.restore(); }
  function pinta(dt) {
    const Z = onde('rapaz', t), V = onde('velho', t), B = onde('robo', t), giro = t * 2.1, dente = chao(t * 9); x.imageSmoothingEnabled = false; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#0a0605'; x.fillRect(0, 0, W, H); x.setTransform(1, 0, 0, 1, ox, oy); x.drawImage(I.fundo, 0, 0);
    // engrenagens (as vizinhas giram ao contrário, no mesmo passo de dentes)
    peca('eng-d', 150, 270, chao(t * 4)); peca('eng-e', 470, 330, -chao(t * 4)); peca('eng-a', 985, 160, dente); peca('eng-b', 1030, 190, -dente); peca('eng-b', 738, 330, dente); peca('eng-c', 762, 308, -dente); peca('eng-f', 1052, 470, dente);
    // ponte rolante: vai e volta com o caixote na frente do janelão
    { const a = 640 + S(t * .16) * 88, m = S(t * 1.1) * 1.4 * C(t * .16); ret(a - 14, 108, 28, 6, '#50505a'); ret(a - 14, 108, 28, 1, '#8d909b'); ret(a - 11, 114, 5, 4, '#28272c'); ret(a + 6, 114, 5, 4, '#28272c'); peca('carga', a + m, 156, 0); }
    // fornalha e forja
    if (B.i === 2) { if (B.k > .3 && B.k < .6) fole = 1; } fole = Math.max(0, fole - dt * .35); fogo(520, 546, 505, 26, .75 + fole * .75); for (let a = 522; a < 546; a += 5) ret(a, 494, 2, 12, '#1a191d'); fogo(922, 968, 487, 18, .7 + S(t * 1.7) * .25); for (let i = 0; i < 12; i++) ret(920 + i * 4, 484 + (i % 2), 4, 3, FOGO[1 + chao(hz(i + chao(t * 4)) * 4)]);
    // motor: volante, manivela, biela e cruzeta
    { const c = C(giro) * 14, s = S(giro) * 14, cz = 762 + c - Math.sqrt(36 * 36 - s * s); peca('volante', 762, 474, chao(giro / (PI / 3) * 8)); ret(708, 477, Math.max(1, cz - 708), 4, '#b5bac2'); ret(708, 480, Math.max(1, cz - 708), 1, '#50505a'); ret(cz - 4, 473, 9, 13, '#6c6d78'); ret(cz - 4, 473, 9, 2, '#b5bac2'); traco(cz, 479, 762 + c, 476 + s, 5, '#28272c'); traco(cz, 478, 762 + c, 475 + s, 3, '#b5bac2'); ret(760 + c, 473 + s, 5, 5, '#f2cf66'); ret(761 + c, 474 + s, 2, 2, '#fff0ac'); }
    // ponteiros, visor do alambique, alavanca
    [[814, 305, 11, .5 + S(t * .9) * .2], [843, 303, 8, .3 + S(t * 1.7) * .1], [863, 303, 7, .7 + S(t * 6) * .06], [812, 337, 8, .5 + S(t * .5) * .4], [533, 446, 6, .45 + fole * .5], [716, 440, 7, .5 + S(giro) * .12], [255, 392, 10, .4], [333, 366, 10, .6 + S(t * .7) * .1], [415, 410, 10, .5 + S(t * 1.1) * .1], [956, 330, 11, .55 + S(t * .6) * .15], [910, 206, 9, .4 + jato * .5]].forEach(q => ponteiro(...q));
    for (let i = 0; i < 4; i++) { const k = (t * .9 + i * .27) % 1; ret(600 + i * 3, 357 - k * 3, 1, 1, k > .5 ? '#bdf4fb' : '#2fbcd4'); if (S(t * (2 + i) + i * 2) > 0) ret(833 + i * 10, 329, 3, 3, ['#ff6a4a', '#8af07a', '#ffe08a', '#74def0'][i]); }
    { const u = Z.i === 6 ? [0, .5, 1, 1, 1, .5, 0][Math.min(6, chao(Z.k * 7))] : 0, a = 832 + u * 5, b = 192 + u * 14; traco(841, 218, a, b, 3, '#28272c'); traco(840, 218, a - 1, b, 1, '#b5bac2'); ret(a - 2, b - 3, 5, 5, '#c94f39'); ret(a - 1, b - 3, 2, 1, '#f6b196'); if (u === 1) jato = 1; } jato = Math.max(0, jato - dt * .5);
    // operários: primeiro os de cima, depois os do chão
    pessoa('velho', V.q); if (Z.q[2] < CHAO) pessoa('rapaz', Z.q); x.drawImage(I.frente, 0, 0); if (Z.q[2] >= CHAO) pessoa('rapaz', Z.q);
    { const c = mod(t, 12), bate = c < 9, u = mod(c, 1.5) / 1.5, f = bate ? (u < .3 ? 0 : u < .55 ? 1 : u < .62 ? 2 : u < .68 ? 3 : u < .84 ? 4 : 5) : 6 + (chao(t * 1.5) & 1), n = chao(t / 1.5), q = lim(c / 9, 0, 1); // ferreiro: seis marteladas e um descanso; a peça esfria aos poucos
      if (bate) { ret(858, 499, 17, 4, FOGO[5 - chao(q * 4.2)]); ret(858, 499, 17, 1, FOGO[Math.min(5, 6 - chao(q * 4))]); } pessoa('barbudo', [f, 836, CHAO + 4, false]); if (f === 4 && n !== bateu && dt) { bateu = n; faisca(866, 498, 14); } if (f === 4) brilho(866, 498, .7); }
    pessoa('robo', B.q);
    // vapor, faíscas e o clarão do fogo
    if (dt) {
      const sorte = q => Math.random() < q * dt; if (sorte(5 + fole * 16)) vapor(597, 403, (Math.random() - .5) * 8, -26, 3, 1.9); if (C(giro) > .9 && sorte(16)) vapor(683, 428, 10, -20, 3, 1.4); if (jato > 0 && sorte(60 * jato)) vapor(837, 187, (Math.random() - .5) * 50, 16, 4, 1.3); if (sorte(2.4)) vapor(632, 372, 6, -10, 2, 1.5); if (sorte(2)) vapor(470 + Math.random() * 6, 250, 12, -12, 5, 2.4); if (sorte(2)) vapor(255, 318, -14, -8, 5, 2.6); if (sorte(2.6)) vapor(956, 292, 4, -18, 4, 2); if (sorte(3)) vapor(604 + chao(Math.random() * 2) * 168, 570, 0, 14, 5, 2.4); if (sorte(5)) brasas.push({ a: 925 + Math.random() * 40, b: 482, vx: (Math.random() - .5) * 14, vy: -40, v: .8 }); if (fole > .7 && sorte(30)) faisca(533, 490, 1);
    }
    for (let i = fumos.length; i--;) { const q = fumos[i]; q.v += dt; if (q.v >= q.d) { fumos.splice(i, 1); continue; } q.a += q.vx * dt; q.b += q.vy * dt; const k = q.v / q.d, r = Math.min(14, Math.round(q.r * (.6 + k * 1.7))); x.drawImage(nuvem[Math.min(3, chao(k * 4))][r], Math.round(q.a - r), Math.round(q.b - r)); }
    for (let i = brasas.length; i--;) { const q = brasas[i]; q.v -= dt; if (q.v <= 0) { brasas.splice(i, 1); continue; } q.vy += 190 * dt; if (q.b > CHAO && q.vy > 0) { q.vy *= -.35; } q.a += q.vx * dt; q.b += q.vy * dt; ret(q.a, q.b, q.v > .4 ? 2 : 1, 1, FOGO[lim(chao(q.v * 9), 1, 5)]); }
    brilho(533, 492, .75 + hz(chao(t * 9)) * .2 + fole * .35 > 1 ? 1 : .75 + hz(chao(t * 9)) * .2); brilho(944, 480, .6 + hz(chao(t * 8) + 50) * .2);
  }
  function anda(agora) { quadro = 0; if (!roda()) return; if (calmo()) { t = 3; pinta(0); return; } if (agora - antes < 30) { pede(); return; } const dt = lim((agora - antes) / 1000, 0, .1); t += dt; antes = agora; pinta(dt); pede(); }
  const acorda = () => { antes = performance.now(); pede(); }, ro = new ResizeObserver(arruma), io = new IntersectionObserver(es => { naTela = es[es.length - 1].isIntersecting; acorda(); });
  document.addEventListener('visibilitychange', acorda); ro.observe(capa); ro.observe(slot); io.observe(capa); capa.prepend(cv); arruma();
  return { fecha() { vivo = false; cancelAnimationFrame(quadro); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', acorda); cv.remove(); }, tempo(v) { t = v; pinta(0); } };
}

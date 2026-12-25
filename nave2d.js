/* Tema Espaço: a nave em pixel art (2D) vagando entre as estrelas.
 * - A cena é uma tela pequena, ampliada sem suavizar: todo movimento anda de pixel em pixel.
 * - img/nave-px.png é a nave de perto e img/nave-px-longe.png, a de longe; a chama e as estrelas são desenhadas aqui.
 * - criaNave(capa, slot) devolve { fecha() }. Para fora da tela, com a aba escondida e com "menos movimento".
 */
const S = Math.sin, TAU = Math.PI * 2, lim = (v, a, b) => Math.max(a, Math.min(b, v)), macio = t => t * t * (3 - 2 * t);
const hz = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const abre = u => new Promise((ok, no) => { let vez = 0; const i = new Image(); i.onload = () => ok(i); i.onerror = () => ++vez > 4 ? no(new Error('imagem não carregou: ' + i.src)) : setTimeout(() => { i.src = u + '&r=' + vez; }, 400 * vez * vez); i.src = u; }); // tenta de novo se a internet falhar
const FICA = 16, SAI = 3.2, LONGE = 11, VOLTA = 3.6, CICLO = FICA + SAI + LONGE + VOLTA, FOGO = ['#1d3f8f', '#2f7be0', '#7cc8ff', '#eafaff'];

export async function criaNave(capa, slot) {
  const [perto, longe] = await Promise.all([abre('img/nave-px.png?v=89'), abre('img/nave-px-longe.png?v=89')]);
  const cv = document.createElement('canvas'), x = cv.getContext('2d'), calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches; cv.className = 'tema-cv pixels'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Nave vermelha em pixel art vagando pelo espaço');
  let W = 0, H = 0, cx = 0, cy = 0, quadro = 0, antes = 0, t = 0, naTela = true, vivo = true, ceu = [];
  const roda = () => vivo && naTela && !document.hidden && W > 0, pede = () => { if (!quadro && roda()) quadro = requestAnimationFrame(anda); };
  function arruma() {
    const a = capa.getBoundingClientRect(), r = slot.getBoundingClientRect(), d = devicePixelRatio || 1; if (!a.width || !r.width) { W = 0; return; }
    const alvo = Math.min(r.width * 1.02, r.height * 1.5), cabe = Math.min(a.width * .97, r.width * 1.25), p = Math.max(1, Math.min(Math.round(alvo * d / perto.width), Math.floor(cabe * d / perto.width))) / d; // cada pixel da arte ocupa um número inteiro de pixels do aparelho
    W = Math.ceil(a.width / p); H = Math.ceil(a.height / p); cv.width = W; cv.height = H; cv.style.width = W * p + 'px'; cv.style.height = H * p + 'px'; cx = (r.left - a.left + r.width / 2) / p; cy = (r.top - a.top + r.height / 2) / p;
    ceu = Array.from({ length: Math.round(W * H / 620) }, (_, i) => { const c = hz(i + 9e3), g = hz(i + 5); return { x: hz(i) * W, y: Math.floor(hz(i + 5e3) * H), v: [1.2, 2.6, 6][i % 3], c: c > .95 ? '#e0705c' : c > .88 ? '#6fc9c9' : ['#5b6068', '#9a9fa6', '#f4f4ec'][i % 3], n: g > .985 ? 4 : g > .955 ? 2 : g > .9 ? 1 : 0, f: hz(i + 70) * TAU }; }); pede(); if (calmo()) pinta();
  }
  const ret = (a, b, l, h, c) => { x.fillStyle = c; x.fillRect(Math.round(a), Math.round(b), l, h); };
  function chama(a, b, f, e, dir) { // tiras de 1 pixel que encurtam da boca da turbina até a ponta; e = tamanho
    const L = Math.round((16 + f * 62 + S(t * 37) * 3) * e), Q = 15 * e; for (let i = 0; i < L; i++) { const k = i / L, h = Q * (1 - k) ** .7 * (.86 + .14 * S(i * .9 - t * 40)); FOGO.forEach((c, j) => { const q = Math.round(h * (1 - j * .24) - k * j * 3 * e); if (q > 0 && !(j < 2 && (i + Math.floor(t * 24)) % 3 === 0 && k > .55)) ret(a + i * dir, b - q, 1, q * 2, c); }); }
  }
  function nave(a, b, f) {
    a = Math.round(a); b = Math.round(b); if (a > W || a + perto.width + 90 < 0) return; chama(a + 346, b + 72, f, 1, 1); x.drawImage(perto, a, b);
    if (t % 1.6 < .16) { ret(a + 343, b + 38, 3, 3, '#fff6c8'); ret(a + 342, b + 39, 5, 1, '#ffe98a'); } if ((t + .8) % 1.6 < .16) ret(a + 344, b + 131, 3, 3, '#ffb0a0'); // luzes das pontas
    const g = t % 7; if (g < .7) { const u = Math.round(g / .7 * 32); x.save(); x.beginPath(); x.ellipse(a + 258, b + 54, 14, 6, .15, 0, TAU); x.clip(); for (let i = 0; i < 14; i++) ret(a + 240 + u - i * .5, b + 46 + i, 3, 1, '#fffbe0'); x.restore(); } // reflexo que corre no vidro
  }
  function pinta() {
    x.imageSmoothingEnabled = false; x.fillStyle = '#000'; x.fillRect(0, 0, W, H); const c = t % CICLO, L = perto.width, A = perto.height, bx = cx - L / 2 + S(t * .43) * 5, by = cy - A / 2 + S(t * .8) * 5, corre = c > FICA && c < FICA + SAI ? (c - FICA) / SAI : 0;
    for (const e of ceu) { const px = Math.floor((e.x + t * e.v) % W), b = S(t * 1.7 + e.f), n = e.n && b > .2 ? e.n : e.n >> 1; ret(px, e.y, 1, 1, e.c); if (n) { const cor = b > .75 ? '#f4f4ec' : '#8fa5a8'; ret(px - n, e.y, n * 2 + 1, 1, cor); ret(px, e.y - n, 1, n * 2 + 1, cor); if (e.n > 1) ret(px - 1, e.y - 1, 3, 3, '#f4f4ec'); } }
    const m = t % 13; if (m < .6) { const k = m / .6, i = Math.floor(t / 13), ax = (hz(i) * .7 + .25) * W - k * 90, ay = hz(i + 40) * H * .35 + k * 38; for (let q = 0; q < 18; q++) ret(ax + q * 2, ay - q * .84, 2, 1, q < 5 ? '#f4f4ec' : q < 11 ? '#8fa5a8' : '#3b464c'); } // estrela cadente
    if (c < FICA) { const e = t < CICLO ? Math.min(1, t / 2) : 1; nave(bx + (1 - macio(e)) * (W - bx + 20), by, .12 + (1 - e) * .8); }
    else if (corre) nave(bx - corre ** 3 * (bx + L + 110), by - corre ** 2 * 22, Math.min(1, corre * 3)); // acelera e sai pela esquerda
    else if (c < FICA + SAI + LONGE) { const k = (c - FICA - SAI) / LONGE, l = longe.width, a = Math.round(-l - 40 + k * (W + l + 80)), b = Math.round(H * (W < H ? .33 : .15) + S(k * 5) * H * .04); chama(a + 8, b + 22, .55, .3, -1); x.save(); x.translate(a + l, b); x.scale(-1, 1); x.drawImage(longe, 0, 0); x.restore(); } // passa ao fundo, para a direita
    else { const k = macio(lim((c - FICA - SAI - LONGE) / VOLTA, 0, 1)); nave(bx + (1 - k) * (W - bx + 20), by + (1 - k) * 18, .12 + (1 - k) * .8); }
  }
  function anda(agora) { quadro = 0; if (!roda()) return; if (calmo()) { t = 3; pinta(); return; } if (agora - antes < 30) { pede(); return; } t += lim((agora - antes) / 1000, 0, .1); antes = agora; pinta(); pede(); }
  const acorda = () => { antes = performance.now(); pede(); }, ro = new ResizeObserver(arruma), io = new IntersectionObserver(es => { naTela = es[es.length - 1].isIntersecting; acorda(); });
  document.addEventListener('visibilitychange', acorda); ro.observe(capa); ro.observe(slot); io.observe(capa); capa.prepend(cv); arruma();
  return { fecha() { vivo = false; cancelAnimationFrame(quadro); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', acorda); cv.remove(); } };
}

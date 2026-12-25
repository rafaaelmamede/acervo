/* Toca-discos em pixel art da página Músicas.
 * - Desenho de 288 x 192, em peças de img/toca/ feitas por "Arte em pixels/toca-discos/desenha.py". O braço tem um quadro por grau (2 a 54).
 * - Este arquivo só desenha e lê o dedo; o som e a lista ficam em musica.js.
 *   estado(): {liga, toca, fr (0 a 1 do trecho), vivo, disco:{id,img,nome,cor} ou null, rot45, vol}
 *   acoes: liga(), poe(fr) com a agulha solta sobre o disco, para(), volume(0 a 1), rotacao()
 */
const V = '?v=93', CX = 103, CY = 96, PX = 240, PY = 40, L = 139.2, FW = 166, FH = 190, INI = 35.9, FIM = 52.9, BORDA = 32;
const PECAS = ['base', 'disco', 'marcas', 'braco', 'volume'];
const DIG = { 3: ['111', '001', '011', '001', '111'], 4: ['101', '101', '111', '001', '001'], 5: ['111', '100', '111', '001', '111'] };
const tela = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

export function criaToca({ estado, acoes }) {
  const I = {}; let pronto = null, cv = null, c = null, quadro = 0, antes = 0;
  let velo = 0, giro = 0, ang = 4, mao = null, atual = null, velho = null, sai = 1, desce = 1; const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches, selos = new Map();
  const carrega = () => pronto = pronto || Promise.all(PECAS.map(n => { const i = I[n] = new Image(); i.src = new URL(`img/toca/${n}.png${V}`, import.meta.url).href; return i.decode(); })).catch(e => { pronto = null; throw e; });
  /* recorte redondo do selo, sem suavizar a borda */
  const mk = tela(70, 70), s = tela(70, 70).getContext('2d'); { const m = mk.getContext('2d'); for (let y = 0; y < 70; y++) { const w = Math.floor(Math.sqrt(Math.max(0, 34.6 ** 2 - (y - 34.5) ** 2))); m.fillRect(35 - w, y, w * 2, 1); } }

  /* a capa vira um desenho de 72 x 72; sem capa (ou se ela não abrir), fica o nome */
  function selo(d) {
    let q = selos.get(d.id + d.img); if (q) return q; q = tela(72, 72); selos.set(d.id + d.img, q); const g = q.getContext('2d');
    g.fillStyle = d.cor; g.fillRect(0, 0, 72, 72); g.fillStyle = '#fffaf0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '13px "Jersey 15",monospace';
    const l = []; for (const p of d.nome.split(/\s+/)) { const u = l.length - 1; if (l.length && g.measureText(l[u] + ' ' + p).width < 54) l[u] += ' ' + p; else l.push(p); } l.length = Math.min(l.length, 3); l.forEach((t, i) => g.fillText(t, 36, (l.length === 1 ? 24 : 36 - (l.length - 1) * 6.5) + i * 13, 58));
    if (d.img) { const i = new Image(); i.referrerPolicy = 'no-referrer'; i.onload = () => { const w = i.naturalWidth || 1, h = i.naturalHeight || 1; g.imageSmoothingQuality = 'high'; if (d.vivo) { const k = Math.min(46 / w, 46 / h); g.fillStyle = '#fff'; g.fillRect(0, 0, 72, 72); g.drawImage(i, 36 - w * k / 2, 36 - h * k / 2, w * k, h * k); } else { const m = Math.min(w, h); g.drawImage(i, (w - m) / 2, (h - m) / 2, m, m, 0, 0, 72, 72); } pede(); }; i.src = d.img; }
    return q;
  }
  function num(t, x, y, cor) { c.fillStyle = cor; for (const n of t) { DIG[n].forEach((l, j) => [...l].forEach((k, i) => k === '1' && c.fillRect(x + i, y + j, 1, 1))); x += 4; } }
  function disco(d, dy) {
    if (!d || dy < -190) return; s.globalCompositeOperation = 'source-over'; s.imageSmoothingEnabled = false; s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, 70, 70); s.translate(35, 35); s.rotate(Math.round(giro * 40) / 40 * Math.PI * 2); s.drawImage(selo(d), -36, -36); s.setTransform(1, 0, 0, 1, 0, 0); s.globalCompositeOperation = 'destination-in'; s.drawImage(mk, 0, 0);
    c.drawImage(I.disco, CX - 82, CY - 82 + dy); c.drawImage(s.canvas, CX - 35, CY - 35 + dy);
    if (!dy) for (const [q, x, y, w, h] of [['#08070b', -2, -1, 5, 3], ['#08070b', -1, -2, 3, 5], ['#c5c9cf', -1, -1, 3, 3], ['#fbfbf5', -1, -1, 1, 1]]) { c.fillStyle = q; c.fillRect(CX + x, CY + y, w, h); }
  }
  function pinta(e) {
    c.drawImage(I.base, 0, 0); c.drawImage(I.marcas, Math.floor(giro * 240) % 4 * 176, 0, 176, 176, CX - 88, CY - 88, 176, 176);
    if (sai < 1) disco(velho, -Math.round(sai * sai * 200)); else disco(atual, desce < 1 ? -Math.round((1 - desce) ** 2 * 200) : 0);
    if (e.liga) for (const [q, x, y, w, h] of [['#ec6f4c', 197, 154, 5, 3], ['#ec6f4c', 198, 153, 3, 5], ['#ffd0a8', 198, 154, 2, 1]]) { c.fillStyle = q; c.fillRect(x, y, w, h); }
    num('33', 188, 167, e.rot45 ? '#6d6672' : '#ffb35c'); num('45', 204, 167, e.rot45 ? '#ffb35c' : '#6d6672');
    c.drawImage(I.volume, 263, Math.round(168 - e.vol * 80)); const f = lim(Math.round(ang) - 2, 0, 52); c.drawImage(I.braco, f % 9 * FW, Math.floor(f / 9) * FH, FW, FH, 112, 0, FW, FH);
  }
  const lim = (v, a, b) => Math.max(a, Math.min(b, v)), alvo = e => mao ?? (!e.toca ? 4 : e.vivo ? 42 : INI + (FIM - INI) * lim(e.fr || 0, 0, 1));
  /* só trabalha enquanto algo se mexe: parado, o desenho não gasta bateria */
  function anda(t) {
    quadro = 0; if (!cv?.isConnected) { velo = 0; return; } if (t - antes < 45) { quadro = requestAnimationFrame(anda); return; }
    const e = estado(), d = Math.min(.12, (t - antes) / 1000); antes = t; velo = e.liga ? Math.min(1, velo + d / .7) : Math.max(0, velo - d / 1.3); if (!calmo()) giro = (giro + d * velo * (e.rot45 ? 45 : 33.333) / 60) % 1;
    if (e.disco?.id !== atual?.id) { velho = atual; atual = e.disco; sai = velho && !calmo() ? 0 : 1; desce = calmo() ? 1 : 0; } else atual = e.disco;
    const a = alvo(e), v = mao != null || calmo() ? 999 : 75 * d; ang += lim(a - ang, -v, v); if (sai < 1) sai = Math.min(1, sai + d / .28); else if (desce < 1) desce = Math.min(1, desce + d / .32);
    pinta(e); if (e.liga || velo || sai < 1 || desce < 1 || Math.abs(a - ang) > .1) quadro = requestAnimationFrame(anda);
  }
  function pede() { if (!quadro && cv && I.base?.complete) quadro = requestAnimationFrame(anda); }

  const ponto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 288 / r.width, (e.clientY - r.top) * 192 / r.height]; };
  function onde(x, y) {
    const t = ang * Math.PI / 180, f = -(x - PX) * Math.sin(t) + (y - PY) * Math.cos(t), q = Math.abs((x - PX) * Math.cos(t) + (y - PY) * Math.sin(t));
    if (x > 258 && y > 68) return 'vol'; if (f > 8 && f < L + 12 && q < 15) return 'braco'; if (x > 178 && x < 220 && y > 146 && y < 184) return 'rot'; return Math.hypot(x - CX, y - CY) < 88 ? 'disco' : '';
  }
  function pega(e) {
    if (e.button || !estado().disco) return; const p = ponto(e), o = onde(...p); if (!o) return; const A = ([x, y]) => Math.atan2(PX - x, y - PY) * 180 / Math.PI, dif = ang - A(p), vol = v => { acoes.volume(lim((172 - ponto(v)[1]) / 80, 0, 1)); pede(); }; let andou = false; if (o === 'vol') vol(e); if (o === 'braco') cv.style.cursor = 'grabbing';
    const mv = v => { if (o === 'vol') return vol(v); if (!andou && Math.hypot(v.clientX - e.clientX, v.clientY - e.clientY) < 5) return; andou = true; if (o === 'braco') { mao = lim(dif + A(ponto(v)), 2, FIM); pede(); } };
    const fim = v => {
      removeEventListener('pointermove', mv); removeEventListener('pointerup', fim); removeEventListener('pointercancel', fim); const a = mao; mao = null; cv.style.cursor = ''; pede(); if (v.type === 'pointercancel') return;
      if (o === 'rot' && !andou) acoes.rotacao(); else if ((o === 'disco' || o === 'braco') && !andou) acoes.liga(); else if (o === 'braco' && a != null) { if (a < BORDA) acoes.para(); else acoes.poe(lim((a - INI) / (FIM - INI), 0, .96)); } pede();
    };
    addEventListener('pointermove', mv); addEventListener('pointerup', fim); addEventListener('pointercancel', fim);
  }
  return {
    pede,
    monta(el) {
      if (!el || el === cv) return pede(); cv = el; c = el.getContext('2d'); atual = estado().disco; sai = desce = 1;
      el.addEventListener('pointerdown', pega); el.addEventListener('touchstart', e => { const o = onde(...ponto(e.touches[0])); if (o === 'vol' || o === 'braco') e.preventDefault(); }, { passive: false });
      el.addEventListener('pointermove', e => { if (!e.buttons) { const o = onde(...ponto(e)); el.style.cursor = o === 'braco' ? 'grab' : o === 'vol' ? 'ns-resize' : o ? 'pointer' : ''; } });
      carrega().then(() => Promise.race([document.fonts?.load('13px "Jersey 15"').catch(() => {}), new Promise(r => setTimeout(r, 1200))])).then(pede, () => {});
    }
  };
}

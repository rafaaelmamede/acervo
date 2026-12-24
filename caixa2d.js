/* Caixa de discos em pixel art da página Músicas: folheia, puxa e escolhe.
 * - Desenho de 300 x 236; a madeira e a tela vêm de "Arte em pixels/toca-discos/caixa.py" (img/toca/caixa-*.png), com as mesmas medidas daqui.
 * - Cada disco fica em pé, com a lombada para a frente. O disco da vez sobe e vira a capa para quem olha.
 * - Cada caixa leva POR discos. Passando disso, as outras ficam guardadas na estante (ao lado no computador, em cima no celular); a escolhida é puxada para a frente e a anterior volta ao lugar.
 *   estado(): {l:[{id,img,nome,cor,album,ok}], busca, atual:id}; ok: combina com a busca   acoes: foca(disco), escolhe(id)
 */
const V = '?v=87', W = 300, X0 = 12, Y0 = 189, LF = 204, KF = .14, KL = -30 / 66, N = 96, SOBE = 86, POR = 20, ANDAR = 98, MW = 150, MH = 118, FUNDO = 40, RX = 6, RY = 32, VOLTA = .34, PUXA = .62;
const tela = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), lim = (v, a, b) => Math.max(a, Math.min(b, v)), suave = t => t * t * (3 - 2 * t);
const DIG = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001111' };

export function criaCaixa({ estado, acoes }) {
  const I = {}, capas = new Map(), pos = new Map(); let pronto = null, cv = null, c = null, quadro = 0, antes = 0, foco = null, tira = null, qual = -1, troca = null, em = -1, alt = 236, larg = W, G = null; const cheias = new Map(); // qual: caixa na frente; em: caixa sob o mouse
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const carrega = () => pronto = pronto || Promise.all(['caixa-fundo', 'caixa-frente', 'tabua-1', 'tabua-2', 'montante', 'vinil'].map(n => { const i = I[n] = new Image(); i.src = new URL(`img/toca/${n}.png${V}`, import.meta.url).href; return i.decode(); })).catch(e => { pronto = null; throw e; });
  function capa(d) { // a capa em 96 x 96; sem capa, a cor e o nome
    let q = capas.get(d.id + d.img); if (q) return q; q = tela(N, N); capas.set(d.id + d.img, q); const g = q.getContext('2d'); g.fillStyle = d.cor; g.fillRect(0, 0, N, N); g.fillStyle = '#fffaf0'; g.font = '16px "Jersey 15",monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const l = []; for (const p of d.nome.split(/\s+/)) { const u = l.length - 1; if (l.length && g.measureText(l[u] + ' ' + p).width < 84) l[u] += ' ' + p; else l.push(p); } l.length = Math.min(l.length, 5); l.forEach((t, i) => g.fillText(t, 48, 48 - (l.length - 1) * 8 + i * 16, 88));
    if (d.img) { const i = new Image(); i.referrerPolicy = 'no-referrer'; i.onload = () => { const m = Math.min(i.naturalWidth, i.naturalHeight) || 1; g.imageSmoothingQuality = 'high'; g.drawImage(i, (i.naturalWidth - m) / 2, (i.naturalHeight - m) / 2, m, m, 0, 0, N, N); cheias.clear(); pede(); }; i.src = d.img; } return q;
  }
  const doFoco = l => Math.floor(Math.max(0, l.findIndex(d => d.id === foco)) / POR), caixas = l => Math.ceil(l.length / POR), fatia = (l, k) => l.slice(k * POR, k * POR + POR), lista = () => fatia(estado().l, Math.max(0, qual));
  /* medidas da estante: colunas, andares e a quina da frente de cada tábua */
  function planta(n, largo) {
    if (n < 2) return { n, larg: W, alt: 236, ox: 0, oy: 0 }; const cols = largo && n < 5 ? 1 : 2, and = Math.max(largo ? 3 : 1, Math.ceil(n / cols)), L = cols === 1 ? 122 : 236, h = Math.ceil(RY + and * ANDAR + KF * L + 14), w = RX + L + FUNDO + 10;
    return largo ? { n, cols, and, L, larg: w + 8 + W, alt: Math.max(h, 250), ox: w + 8, oy: Math.max(h, 250) - 240 } : { n, cols, and, L, larg: W, alt: h + 236, ox: 0, oy: h };
  }
  const vaga = k => { const s = 9 + (k % G.cols) * 114, u = 4; return [Math.round(RX + s + u - 6), Math.round(RY + (Math.floor(k / G.cols) + 1) * ANDAR + KF * s + KL * u - 95)]; };
  const passo = n => Math.min(16, (LF - 22) / Math.max(1, n)), grossura = (d, n) => lim(Math.round(passo(n) * .34) + (d.album ? 1 : 0), 2, 6);
  /* f: 0 em pé na caixa, 1 fora dela e de frente */
  function disco(d, x, f, n) {
    const q = capa(d), e = suave(f), g = grossura(d, n), larg = Math.round(60 + (N - 60) * e), k = KL * (1 - e), y = Math.round(Y0 + KF * (x - X0)) - N - Math.round(SOBE * e), lom = Math.round(g * (1 - e)); let x0 = Math.round(x); x0 = Math.round(x0 + (lim(x0 - 26, 16, W - N - 12) - x0) * e);
    if (e > 0) { const t = tira?.id === d.id ? tira.t : 0; if (t > 0) { const lado = x0 + N + 62 > W ? -1 : 1, a = suave(lim(t / .45, 0, 1)), b = lim((t - .45) / .35, 0, 1); if (b < 1) c.drawImage(I.vinil, x0 + 3 + Math.round(lado * 56 * a), y + 3 - Math.round(b * b * 190)); } }
    for (let j = 0; j < lom; j++) { const yy = y + Math.round(KF * j); c.drawImage(q, 1, 0, 2, N, x0 + j, yy, 1, N); c.fillStyle = j ? 'rgba(6,4,10,.28)' : 'rgba(255,250,235,.22)'; c.fillRect(x0 + j, yy, 1, N); }
    if (lom > 2) { c.fillStyle = 'rgba(255,250,235,.75)'; let h = 7; for (const ch of d.nome) h = (h * 31 + ch.charCodeAt(0)) & 1023; for (let j = 14; j < 62; j++) if ((h >> (j % 10)) & 1) c.fillRect(x0 + 1 + (j & 1 && lom > 3 ? 1 : 0), y + j, 1, 1); }
    const x1 = x0 + lom, y1 = y + Math.round(KF * lom); for (let j = 0; j < larg; j++) { const yy = y1 + Math.round(k * j); c.drawImage(q, Math.floor(j * N / larg), 0, 1, N, x1 + j, yy, 1, N); if (e < 1) { c.fillStyle = `rgba(6,4,10,${.34 * (1 - e)})`; c.fillRect(x1 + j, yy, 1, N); c.fillStyle = '#e9dfc8'; for (let i = 0; i < lom; i++) c.fillRect(x1 + j - i, yy - Math.round(KF * i), 1, 1); } }
    if (e > .02) { c.fillStyle = 'rgba(8,5,9,.85)'; c.fillRect(x1 + larg, y1 + Math.round(k * larg), 1, N); if (e > .9) { c.fillRect(x1 - 1, y1, 1, N); c.fillRect(x1, y1 - 1, larg, 1); c.fillStyle = 'rgba(255,250,235,.35)'; c.fillRect(x1, y1, larg, 1); c.fillRect(x1, y1, 1, N); } }
    return [x1, y1, larg];
  }
  let cx = null;
  /* uma caixa inteira, com os discos em pé, para guardar e para puxar */
  function cheia(l) {
    const ch = l.map(d => d.id).join(); let q = cheias.get(ch); if (q) return q; if (cheias.size > 40) cheias.clear(); q = { g: tela(W, 236), m: tela(MW, MH) }; const antes = c; c = q.g.getContext('2d'); c.drawImage(I['caixa-fundo'], 0, 0); const ps = passo(l.length); l.forEach((d, i) => disco(d, X0 + 5 + i * ps, 0, l.length)); c.drawImage(I['caixa-frente'], 0, 0); c = antes;
    const b = q.m.getContext('2d'); b.imageSmoothingQuality = 'high'; b.drawImage(q.g, 0, 0, MW, MH); cheias.set(ch, q); return q;
  }
  function estante(l, n) {
    const { cols, and, L } = G, poste = (s, u) => { const x = Math.round(RX + s + u) - 5, y = Math.round(RY + KF * s + KL * u) - 12, h = and * ANDAR + 24; c.drawImage(I.montante, 0, 0, 10, h, x, y, 10, h); c.fillStyle = '#5f3a1b'; c.fillRect(x, y + h - 1, 10, 1); for (let a = 0; a <= and; a++) { c.fillStyle = '#2a1a0e'; c.fillRect(x + 2, y + 14 + a * ANDAR, 2, 2); } };
    poste(0, FUNDO); poste(L, FUNDO);
    for (let a = and; a >= 0; a--) { // de baixo para cima: a tábua de cima cobre a caixa de baixo
      c.drawImage(I['tabua-' + cols], RX - 4, RY + a * ANDAR - 20); if (!a) break;
      for (let k = (a - 1) * cols; k < Math.min(n, a * cols); k++) {
        const [x, y] = vaga(k), fora = k === qual || k === troca?.de && troca.t < VOLTA, f = fatia(l, k), serve = f.some(d => d.ok); if (!fora) { c.globalAlpha = serve ? 1 : .35; c.drawImage(cheia(f).m, x, y + (k === em && serve ? -2 : 0)); c.globalAlpha = 1; }
        const t = String(k + 1), lp = t.length * 4 + 7, px = Math.round(x + 57 - lp / 2), py = y + 104; c.fillStyle = '#2a1006'; c.fillRect(px, py, lp, 9); c.fillStyle = k === qual ? '#ffd873' : '#b98a35'; c.fillRect(px + 1, py + 1, lp - 2, 7); c.fillStyle = '#2a1006'; [...t].forEach((z, i) => [...DIG[z]].forEach((v, j) => v === '1' && c.fillRect(px + 4 + i * 4 + j % 3, py + 2 + (j / 3 | 0), 1, 1)));
      }
    }
    poste(0, 0); poste(L, 0);
  }
  /* t de 0 (guardada na prateleira) a 1 (na frente) */
  function viagem(l, k, t) { const { ox, oy } = G, [x, y] = vaga(k), e = 1 - (1 - t) ** 3, s = t > .7 ? Math.sin((t - .7) / .3 * Math.PI * 2) * 2 * (1 - t) / .3 : 0, w = Math.round(MW + (W - MW) * e); c.imageSmoothingEnabled = e < .97; c.drawImage(cheia(fatia(l, k)).g, Math.round(x + (ox - x) * e + s), Math.round(y + (oy - y) * e), w, Math.round(w * 236 / W)); c.imageSmoothingEnabled = true; }
  function pinta(l, tudo, n) {
    c.clearRect(0, 0, larg, alt); if (n > 1) estante(tudo, n); if (troca) { cx = null; if (troca.t < VOLTA) viagem(tudo, troca.de, 1 - troca.t / VOLTA); else viagem(tudo, qual, lim((troca.t - VOLTA) / PUXA, 0, 1)); return; }
    c.save(); c.translate(G.ox, G.oy); c.drawImage(I['caixa-fundo'], 0, 0); let ult = null; cx = null; const at = estado().atual;
    for (const d of l) { const p = pos.get(d.id); if (p.f > .001) { ult = d; if (d.id !== foco) disco(d, p.x, p.f, l.length); } else disco(d, p.x, d.id === at ? .035 : 0, l.length); }
    if (ult && pos.get(foco)?.f > .001) { const d = l.find(q => q.id === foco); if (d) cx = disco(d, pos.get(foco).x, pos.get(foco).f, l.length); }
    c.drawImage(I['caixa-frente'], 0, 0); c.restore();
  }
  function medida(n) {
    cv.closest('.cx')?.classList.toggle('est', n > 1); G = planta(n, cv.parentElement.clientWidth >= 560); if (G.larg !== cv.width || G.alt !== cv.height) { cv.width = G.larg; cv.height = G.alt; cv.style.aspectRatio = G.larg + '/' + G.alt; cv.style.maxWidth = G.larg * 2 + 'px'; } larg = G.larg; alt = G.alt;
  }
  function anda(t) {
    quadro = 0; if (!cv?.isConnected) return; if (t - antes < 33) { quadro = requestAnimationFrame(anda); return; } const d = calmo() ? 1 : Math.min(.08, (t - antes) / 1000); antes = t; const tudo = estado().l, nc = caixas(tudo), ki = doFoco(tudo); medida(nc); if (qual < 0 || qual >= nc || calmo()) { qual = ki; troca = null; }
    if (troca) { troca.t += d; if (troca.t < VOLTA + PUXA) { pinta(null, tudo, nc); return pede(); } troca = null; }
    if (ki !== qual && !fatia(tudo, qual).some(q => pos.get(q.id)?.f > .2)) { troca = { de: qual, t: 0 }; qual = ki; for (const q of fatia(tudo, ki)) pos.delete(q.id); pinta(null, tudo, nc); return pede(); }
    const l = lista(), n = l.length, fi = l.findIndex(q => q.id === foco), ps = passo(n), folga = Math.min(8, ps * .6 + 3), bu = estado().busca; let mexe = false;
    l.forEach((q, i) => { const alvo = X0 + 5 + i * ps + (fi >= 0 && i > fi ? folga : 0); let p = pos.get(q.id); if (!p) pos.set(q.id, p = { x: alvo, f: 0 }); const dx = alvo - p.x; p.x = Math.abs(dx) < .3 || calmo() ? alvo : p.x + dx * Math.min(1, d * 14); const a = i === fi && q.ok ? 1 : bu && q.ok ? .2 : 0, v = d / (a ? .3 : .2); p.f = lim(p.f + lim(a - p.f, -v, v), 0, 1); if (p.x !== alvo || p.f !== a) mexe = true; });
    if (tira) { tira.t += d; mexe = true; if (tira.t >= .8) { const id = tira.id; tira = null; acoes.escolhe(id); } } pinta(l, tudo, nc); if (mexe || ki !== qual) pede();
  }
  function pede() { if (!quadro && cv && I.vinil?.complete) quadro = requestAnimationFrame(anda); }
  function foca(id) { if (tira || !id || id === foco) return; foco = id; const d = estado().l.find(q => q.id === id); if (d) acoes.foca(d); pede(); }
  function puxa() { if (tira || !estado().l.find(d => d.id === foco)?.ok) return; if (calmo() || troca || doFoco(estado().l) !== qual) return acoes.escolhe(foco); tira = { id: foco, t: 0 }; pede(); }
  const ponto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * larg / r.width - G.ox, (e.clientY - r.top) * alt / r.height - G.oy]; };
  const naVaga = ([x, y]) => { if (G.n < 2) return -1; x += G.ox; y += G.oy; const l = estado().l; for (let k = 0; k < G.n; k++) { const [a, b] = vaga(k); if (x >= a + 2 && x < a + 114 && y >= b + 30 && y < b + 116) return fatia(l, k).some(d => d.ok) ? k : -1; } return -1; };
  function abre(k) { const f = fatia(estado().l, k), at = estado().atual; if (k !== qual) foca((f.find(d => d.ok && d.id === at) || f.find(d => d.ok))?.id); }
  const naCapa = ([x, y]) => cx && x >= cx[0] && x < cx[0] + cx[2] && y >= cx[1] && y < Math.min(cx[1] + N, 104 + KF * (x - X0));
  function perto([x, y]) { if (troca || x < -4 || y < 0 && G.n > 1) return null; const l = lista(), ps = passo(l.length); const fundo = Math.max(0, 104 + KF * (x - X0) - y), q = x - fundo * .9; let m = null, k = 1e9; l.forEach((d, i) => { const v = Math.abs(X0 + 9 + i * ps - q); if (d.ok && v < k) { k = v; m = d.id; } }); return m; }
  return {
    pede, puxa, foca, foco: () => foco,
    monta(el) {
      if (!el || el === cv) return pede(); cv = el; c = el.getContext('2d'); tira = troca = null; qual = em = -1; const e0 = estado(); if (!e0.l.some(d => d.id === foco)) foco = e0.l.some(d => d.id === e0.atual) ? e0.atual : e0.l[0]?.id ?? null; const d0 = e0.l.find(d => d.id === foco); if (d0) acoes.foca(d0); medida(caixas(e0.l));
      if (window.ResizeObserver) new ResizeObserver(() => { if (cv === el) pede(); }).observe(el.parentElement);
      let baixo = null, toque = -1;
      el.addEventListener('pointerdown', e => { if (e.button) return; const p = ponto(e), k = naVaga(p); if (k >= 0) { baixo = null; if (e.pointerType === 'mouse') abre(k); else toque = k; return; } baixo = { x: e.clientX, y: e.clientY, capa: naCapa(p), id: foco, andou: false }; if (!baixo.capa) foca(perto(p)); });
      el.addEventListener('pointermove', e => { const p = ponto(e); if (e.buttons || e.pointerType === 'touch') { if (!baixo) return; if (!baixo.andou && Math.abs(e.clientX - baixo.x) < 6) return; baixo.andou = true; foca(perto([p[0], Math.max(p[1], 104 + KF * (p[0] - X0))])); } else { const k = naVaga(p); if (k !== em) { em = k; pede(); } if (!naCapa(p) && p[0] > 0 && p[1] > 60 + KF * p[0]) foca(perto(p)); el.style.cursor = k >= 0 && k !== qual || naCapa(p) || p[0] > 0 && p[1] > 60 ? 'pointer' : ''; } });
      el.addEventListener('pointerleave', () => { if (em >= 0) { em = -1; pede(); } }); el.addEventListener('click', () => { if (toque >= 0) { abre(toque); toque = -1; return; } const b = baixo; baixo = null; if (b && !b.andou && (b.capa || b.id === foco)) puxa(); }); el.addEventListener('pointercancel', () => { baixo = null; toque = -1; });
      carrega().then(() => Promise.race([document.fonts?.load('16px "Jersey 15"').catch(() => {}), new Promise(r => setTimeout(r, 1200))])).then(pede, () => {});
    }
  };
}

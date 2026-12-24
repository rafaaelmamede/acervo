/* Caixa de discos em pixel art da página Músicas: folheia, puxa e escolhe.
 * - Desenho de 300 x 236; a madeira e a tela vêm de "Arte em pixels/toca-discos/caixa.py" (img/toca/caixa-*.png), com as mesmas medidas daqui.
 * - Cada disco fica em pé, com a lombada para a frente. O disco da vez sobe e vira a capa para quem olha.
 *   estado(): {l:[{id,img,nome,cor,album,ok}], busca, atual:id}; ok: combina com a busca   acoes: foca(disco), escolhe(id)
 */
const V = '?v=85', W = 300, X0 = 12, Y0 = 189, LF = 204, KF = .14, KL = -30 / 66, N = 96, SOBE = 86, POR = 80;
const tela = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), lim = (v, a, b) => Math.max(a, Math.min(b, v)), suave = t => t * t * (3 - 2 * t);

export function criaCaixa({ estado, acoes }) {
  const I = {}, capas = new Map(), pos = new Map(); let pronto = null, cv = null, c = null, quadro = 0, antes = 0, foco = null, tira = null;
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const carrega = () => pronto = pronto || Promise.all(['caixa-fundo', 'caixa-frente', 'vinil'].map(n => { const i = I[n] = new Image(); i.src = new URL(`img/toca/${n}.png${V}`, import.meta.url).href; return i.decode(); })).catch(e => { pronto = null; throw e; });
  function capa(d) { // a capa em 96 x 96; sem capa, a cor e o nome
    let q = capas.get(d.id + d.img); if (q) return q; q = tela(N, N); capas.set(d.id + d.img, q); const g = q.getContext('2d'); g.fillStyle = d.cor; g.fillRect(0, 0, N, N); g.fillStyle = '#fffaf0'; g.font = '16px "Jersey 15",monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const l = []; for (const p of d.nome.split(/\s+/)) { const u = l.length - 1; if (l.length && g.measureText(l[u] + ' ' + p).width < 84) l[u] += ' ' + p; else l.push(p); } l.length = Math.min(l.length, 5); l.forEach((t, i) => g.fillText(t, 48, 48 - (l.length - 1) * 8 + i * 16, 88));
    if (d.img) { const i = new Image(); i.referrerPolicy = 'no-referrer'; i.onload = () => { const m = Math.min(i.naturalWidth, i.naturalHeight) || 1; g.imageSmoothingQuality = 'high'; g.drawImage(i, (i.naturalWidth - m) / 2, (i.naturalHeight - m) / 2, m, m, 0, 0, N, N); pede(); }; i.src = d.img; } return q;
  }
  const lista = () => { const l = estado().l, i = Math.max(0, l.findIndex(d => d.id === foco)), k = Math.floor(i / POR); return l.slice(k * POR, k * POR + POR); };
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
  function pinta(l) {
    c.clearRect(0, 0, W, 236); c.drawImage(I['caixa-fundo'], 0, 0); let ult = null; cx = null; const at = estado().atual;
    for (const d of l) { const p = pos.get(d.id); if (p.f > .001) { ult = d; if (d.id !== foco) disco(d, p.x, p.f, l.length); } else disco(d, p.x, d.id === at ? .035 : 0, l.length); }
    if (ult && pos.get(foco)?.f > .001) { const d = l.find(q => q.id === foco); if (d) cx = disco(d, pos.get(foco).x, pos.get(foco).f, l.length); }
    c.drawImage(I['caixa-frente'], 0, 0);
  }
  function anda(t) {
    quadro = 0; if (!cv?.isConnected) return; if (t - antes < 33) { quadro = requestAnimationFrame(anda); return; } const d = calmo() ? 1 : Math.min(.08, (t - antes) / 1000); antes = t; const l = lista(), n = l.length, fi = l.findIndex(q => q.id === foco), ps = passo(n), folga = Math.min(8, ps * .6 + 3), bu = estado().busca; let mexe = false;
    l.forEach((q, i) => { const alvo = X0 + 5 + i * ps + (fi >= 0 && i > fi ? folga : 0); let p = pos.get(q.id); if (!p) pos.set(q.id, p = { x: alvo, f: 0 }); const dx = alvo - p.x; p.x = Math.abs(dx) < .3 || calmo() ? alvo : p.x + dx * Math.min(1, d * 14); const a = i === fi && q.ok ? 1 : bu && q.ok ? .2 : 0, v = d / (a ? .3 : .2); p.f = lim(p.f + lim(a - p.f, -v, v), 0, 1); if (p.x !== alvo || p.f !== a) mexe = true; });
    if (tira) { tira.t += d; mexe = true; if (tira.t >= .8) { const id = tira.id; tira = null; acoes.escolhe(id); } } pinta(l); if (mexe) pede();
  }
  function pede() { if (!quadro && cv && I.vinil?.complete) quadro = requestAnimationFrame(anda); }
  function foca(id) { if (tira || !id || id === foco) return; foco = id; const d = estado().l.find(q => q.id === id); if (d) acoes.foca(d); pede(); }
  function puxa() { if (tira || !estado().l.find(d => d.id === foco)?.ok) return; if (calmo()) return acoes.escolhe(foco); tira = { id: foco, t: 0 }; pede(); }
  const ponto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * 236 / r.height]; };
  const naCapa = ([x, y]) => cx && x >= cx[0] && x < cx[0] + cx[2] && y >= cx[1] && y < Math.min(cx[1] + N, 104 + KF * (x - X0));
  function perto([x, y]) { const l = lista(), ps = passo(l.length); const fundo = Math.max(0, 104 + KF * (x - X0) - y), q = x - fundo * .9; let m = null, k = 1e9; l.forEach((d, i) => { const v = Math.abs(X0 + 9 + i * ps - q); if (d.ok && v < k) { k = v; m = d.id; } }); return m; }
  return {
    pede, puxa, foca, foco: () => foco,
    monta(el) {
      if (!el || el === cv) return pede(); cv = el; c = el.getContext('2d'); tira = null; const e0 = estado(); if (!e0.l.some(d => d.id === foco)) foco = e0.l.some(d => d.id === e0.atual) ? e0.atual : e0.l[0]?.id ?? null; const d0 = e0.l.find(d => d.id === foco); if (d0) acoes.foca(d0);
      let baixo = null;
      el.addEventListener('pointerdown', e => { if (e.button) return; const p = ponto(e); baixo = { x: e.clientX, y: e.clientY, capa: naCapa(p), id: foco, andou: false }; if (!baixo.capa) foca(perto(p)); });
      el.addEventListener('pointermove', e => { const p = ponto(e); if (e.buttons || e.pointerType === 'touch') { if (!baixo) return; if (!baixo.andou && Math.abs(e.clientX - baixo.x) < 6) return; baixo.andou = true; foca(perto([p[0], Math.max(p[1], 104 + KF * (p[0] - X0))])); } else { if (!naCapa(p) && p[1] > 60 + KF * p[0]) foca(perto(p)); el.style.cursor = naCapa(p) || p[1] > 60 ? 'pointer' : ''; } });
      el.addEventListener('click', () => { const b = baixo; baixo = null; if (b && !b.andou && (b.capa || b.id === foco)) puxa(); }); el.addEventListener('pointercancel', () => { baixo = null; });
      carrega().then(() => Promise.race([document.fonts?.load('16px "Jersey 15"').catch(() => {}), new Promise(r => setTimeout(r, 1200))])).then(pede, () => {});
    }
  };
}

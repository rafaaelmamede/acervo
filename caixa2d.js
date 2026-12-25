/* Caixa de discos em pixel art da página Músicas: folheia, puxa e escolhe.
 * - Desenho de 300 x 236; a madeira e a tela vêm de "Arte em pixels/toca-discos/caixa.py" (img/toca/caixa-*.png), com as mesmas medidas daqui.
 * - Cada disco fica em pé, com a lombada para a frente. O disco da vez sobe e vira a capa para quem olha.
 * - Cada caixa leva POR discos. Passando disso, as outras ficam guardadas na estante (ao lado no computador, em cima no celular); a escolhida é puxada para a frente e a anterior volta ao lugar.
 * - Sem disco tocando, todas ficam na estante. Uma caixa sai quando um disco toca, ou quando é aberta por um clique, pela busca ou pelo teclado; sem uso, volta depois de ESPERA.
 * - A planta do topo (img/toca/planta.png, de planta.py) tem 8 quadros e balança devagar.
 * - Com mais de uma caixa, a estante fica num canto da sala (img/toca/sala.png, de sala.py), preso ao pé dela: quando ela anda para o lado, a sala anda junto.
 *   estado(): {l:[{id,img,nome,cor,album,ok}], busca, atual:id, toca}; ok: combina com a busca   acoes: foca(disco), escolhe(id)
 */
const V = '?v=93', W = 300, X0 = 12, Y0 = 189, LF = 204, KF = .14, KL = -30 / 66, N = 96, SOBE = 86, POR = 20, ANDAR = 98, MW = 150, MH = 118, FUNDO = 40, RX = 6, RY = 84, ESPERA = 25000, VOLTA = .34, PUXA = .62, SALA = [176, 600, 50];
const tela = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), lim = (v, a, b) => Math.max(a, Math.min(b, v)), suave = t => t * t * (3 - 2 * t);
const DIG = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001111' };

export function criaCaixa({ estado, acoes }) {
  const I = {}, capas = new Map(), pos = new Map(); let pronto = null, cv = null, c = null, quadro = 0, antes = 0, foco = null, tira = null, qual = -2, troca = null, em = -1, alt = 236, larg = W, G = null, aberta = 0, tocava = null, eraAtual = null, relogio = 0, ab = 0, bx = 0, vista = true, brisa = 0, tudoAqui = false; const cheias = new Map(); // qual: caixa na frente (-1: todas guardadas); aberta: hora do último uso; ab: 0 a 1, o espaço da caixa da frente; bx: quanto a estante anda para o meio; em: caixa sob o mouse
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const carrega = () => pronto = pronto || Promise.all(['caixa-fundo', 'caixa-frente', 'tabua-1', 'tabua-2', 'montante', 'vinil', 'planta'].map(async n => { for (let vez = 0; ; vez++) { const i = new Image(); i.src = new URL(`img/toca/${n}.png${V}${vez ? '&t=' + vez : ''}`, import.meta.url).href; try { await i.decode(); I[n] = i; return; } catch (e) { if (vez > 2) throw e; await new Promise(r => setTimeout(r, 500 * (vez + 1))); } } })).then(() => { tudoAqui = true; }).catch(e => { pronto = null; throw e; });
  /* o fundo vem à parte: se faltar, a estante aparece do mesmo jeito, sobre o verde da parede */
  function fundo(vez = 0) { if (I.pedida && !vez) return; I.pedida = true; const i = new Image(); i.onload = () => { I.sala = i; pede(); }; i.onerror = () => { if (vez < 3) setTimeout(() => fundo(vez + 1), 800 * (vez + 1)); }; i.src = new URL(`img/toca/sala.png${V}${vez ? '&t=' + vez : ''}`, import.meta.url).href; }
  function capa(d) { // a capa em 96 x 96; sem capa, a cor e o nome
    let q = capas.get(d.id + d.img); if (q) return q; q = tela(N, N); capas.set(d.id + d.img, q); const g = q.getContext('2d'); g.fillStyle = d.cor; g.fillRect(0, 0, N, N); g.fillStyle = '#fffaf0'; g.font = '16px "Jersey 15",monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const l = []; for (const p of d.nome.split(/\s+/)) { const u = l.length - 1; if (l.length && g.measureText(l[u] + ' ' + p).width < 84) l[u] += ' ' + p; else l.push(p); } l.length = Math.min(l.length, 5); l.forEach((t, i) => g.fillText(t, 48, 48 - (l.length - 1) * 8 + i * 16, 88));
    if (d.img) { const i = new Image(); i.referrerPolicy = 'no-referrer'; i.onload = () => { const m = Math.min(i.naturalWidth, i.naturalHeight) || 1; g.imageSmoothingQuality = 'high'; g.drawImage(i, (i.naturalWidth - m) / 2, (i.naturalHeight - m) / 2, m, m, 0, 0, N, N); cheias.clear(); pede(); }; i.src = d.img; } return q;
  }
  const doFoco = l => Math.floor(Math.max(0, l.findIndex(d => d.id === foco)) / POR), caixas = l => Math.ceil(l.length / POR), fatia = (l, k) => l.slice(k * POR, k * POR + POR), lista = () => qual < 0 ? [] : fatia(estado().l, qual);
  const mexeu = () => { aberta = Date.now(); clearTimeout(relogio); relogio = setTimeout(pede, ESPERA + 50); }; // alguém está usando a caixa
  /* a caixa que deve estar na frente agora */
  const quer = e => caixas(e.l) < 2 ? 0 : e.toca || e.busca || tira || Date.now() - aberta < ESPERA ? doFoco(e.l) : -1;
  /* medidas da estante: colunas, andares e a quina da frente de cada tábua */
  function planta(n, largo) {
    if (n < 2) return { n, larg: W, alt: 236, ox: 0, oy: 0 }; const cols = largo && n < 5 ? 1 : 2, and = Math.max(largo ? 3 : 1, Math.ceil(n / cols)), L = cols === 1 ? 122 : 236, h = Math.ceil(RY + and * ANDAR + KF * L + 26), w = RX + L + FUNDO + 10, mx = largo ? 20 : 4, ox = mx + w + 8, oy = Math.round(RY + and * ANDAR + 12 + KF * (ox + X0 - mx - RX + 26) - KL * 26) - 192;
    return largo ? { n, cols, and, L, mx, larg: ox + W, alt: oy + 238, ox, oy, meio: Math.round((W + 8 - mx) / 2) } : { n, cols, and, L, mx, larg: W, alt: Math.max(RY + 170, h + Math.round(236 * suave(ab))), ox: 0, oy: h, meio: 0 };
  }
  const vaga = k => { const s = 9 + (k % G.cols) * 114, u = 4; return [Math.round(bx + RX + s + u - 6), Math.round(RY + (Math.floor(k / G.cols) + 1) * ANDAR + KF * s + KL * u - 95)]; };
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
  /* o canto da sala e as sombras da estante na parede e no chão, coluna a coluna para não borrar o pixel */
  function sala() {
    const x0 = bx + RX, y0 = RY + G.and * ANDAR + 12, L = G.L, u1 = SALA[2]; if (!I.sala) { c.fillStyle = '#3f6852'; c.fillRect(0, 0, larg, alt); return; } c.drawImage(I.sala, x0 - SALA[0], y0 - SALA[1]);
    c.fillStyle = 'rgba(10,20,14,.26)'; for (let s = 12; s < L + 14; s++) { const y = Math.round(y0 + KF * s + KL * u1), h = G.and * ANDAR + 6; c.fillRect(x0 + s + u1, y - h, 1, h); }
    c.fillStyle = 'rgba(20,6,4,.4)'; for (let j = -5; j < L + u1 + 6; j++) { const a = Math.max(-4, j - L - 6), b = Math.min(u1, j + 5), y = u => Math.round(y0 + KF * (j - u) + KL * u); if (b > a) c.fillRect(x0 + j, y(b), 1, y(a) - y(b)); }
  }
  function estante(l, n) {
    const { cols, and, L } = G, poste = (s, u) => { const x = Math.round(bx + RX + s + u) - 5, y = Math.round(RY + KF * s + KL * u) - 12, h = and * ANDAR + 24; c.drawImage(I.montante, 0, 0, 10, h, x, y, 10, h); c.fillStyle = '#5f3a1b'; c.fillRect(x, y + h - 1, 10, 1); for (let a = 0; a <= and; a++) { c.fillStyle = '#2a1a0e'; c.fillRect(x + 2, y + 14 + a * ANDAR, 2, 2); } };
    poste(0, FUNDO); poste(L, FUNDO);
    for (let a = and; a >= 0; a--) { // de baixo para cima: a tábua de cima cobre a caixa de baixo
      c.drawImage(I['tabua-' + cols], bx + RX - 4, RY + a * ANDAR - 20); if (!a) break;
      for (let k = (a - 1) * cols; k < Math.min(n, a * cols); k++) {
        const [x, y] = vaga(k), fora = k === qual || k === troca?.de && troca.t < VOLTA, f = fatia(l, k), serve = f.some(d => d.ok); if (!fora) { c.globalAlpha = serve ? 1 : .35; c.drawImage(cheia(f).m, x, y + (k === em && serve ? -2 : 0)); c.globalAlpha = 1; }
        const t = String(k + 1), lp = t.length * 4 + 7, px = Math.round(x + 57 - lp / 2), py = y + 104; c.fillStyle = '#2a1006'; c.fillRect(px, py, lp, 9); c.fillStyle = k === qual ? '#ffd873' : '#b98a35'; c.fillRect(px + 1, py + 1, lp - 2, 7); c.fillStyle = '#2a1006'; [...t].forEach((z, i) => [...DIG[z]].forEach((v, j) => v === '1' && c.fillRect(px + 4 + i * 4 + j % 3, py + 2 + (j / 3 | 0), 1, 1)));
      }
    }
    poste(0, 0); poste(L, 0); const q = calmo() ? 0 : Math.floor(performance.now() / 260) % 8; c.drawImage(I.planta, q * 156, 0, 156, 236, bx + RX + L - 34 - 66, RY - 1 - 66, 156, 236);
  }
  /* t de 0 (guardada na prateleira) a 1 (na frente) */
  function viagem(l, k, t) { const { ox, oy } = G, [x, y] = vaga(k), e = 1 - (1 - t) ** 3, s = t > .7 ? Math.sin((t - .7) / .3 * Math.PI * 2) * 2 * (1 - t) / .3 : 0, w = Math.round(MW + (W - MW) * e); c.imageSmoothingEnabled = e < .97; c.drawImage(cheia(fatia(l, k)).g, Math.round(x + (ox - x) * e + s), Math.round(y + (oy - y) * e), w, Math.round(w * 236 / W)); c.imageSmoothingEnabled = true; }
  function pinta(l, tudo, n) {
    c.clearRect(0, 0, larg, alt); if (n > 1) { sala(); estante(tudo, n); } if (troca) { cx = null; if (troca.t < VOLTA) viagem(tudo, troca.de, 1 - troca.t / VOLTA); else if (qual >= 0) viagem(tudo, qual, lim((troca.t - VOLTA) / PUXA, 0, 1)); return; }
    if (qual < 0) { cx = null; return; } c.save(); c.translate(G.ox, G.oy); c.drawImage(I['caixa-fundo'], 0, 0); let ult = null; cx = null; const at = estado().atual;
    for (const d of l) { const p = pos.get(d.id); if (p.f > .001) { ult = d; if (d.id !== foco) disco(d, p.x, p.f, l.length); } else disco(d, p.x, d.id === at ? .035 : 0, l.length); }
    if (ult && pos.get(foco)?.f > .001) { const d = l.find(q => q.id === foco); if (d) cx = disco(d, pos.get(foco).x, pos.get(foco).f, l.length); }
    c.drawImage(I['caixa-frente'], 0, 0); c.restore();
  }
  function medida(n) {
    cv.closest('.cx')?.classList.toggle('est', n > 1); if (n > 1) fundo(); G = planta(n, cv.parentElement.clientWidth >= 560); if (G.larg !== cv.width || G.alt !== cv.height) { cv.width = G.larg; cv.height = G.alt; cv.style.aspectRatio = G.larg + '/' + G.alt; cv.style.maxWidth = G.larg * 2 + 'px'; } larg = G.larg; alt = G.alt;
  }
  function anda(t) {
    quadro = 0; if (!cv?.isConnected) return; if (t - antes < 33) { quadro = requestAnimationFrame(anda); return; } const d = calmo() ? 1 : Math.min(.08, (t - antes) / 1000); antes = t; const tudo = estado().l, nc = caixas(tudo), e0 = estado();
    if (tocava !== null && tocava !== e0.toca || e0.toca && eraAtual !== e0.atual) { if (!e0.toca) aberta = 0; else if (!tira && tudo.some(q => q.id === e0.atual) && foco !== e0.atual) { foco = e0.atual; acoes.foca(tudo.find(q => q.id === foco)); } } tocava = !!e0.toca; eraAtual = e0.atual; // parou: guarda; começou ou mudou: a caixa é a do disco que toca
    const ki = quer(e0), novo = qual === -2; if (novo || qual >= nc || calmo()) { qual = ki; troca = null; }
    const va = ki < 0 && qual < 0 && !troca ? 0 : 1; ab = novo || calmo() ? va : lim(ab + lim(va - ab, -d / .4, d / .4), 0, 1); medida(nc); bx = (G.mx || 0) + Math.round((G.meio || 0) * (1 - suave(ab)));
    if (troca) { troca.t += d; if (troca.t < VOLTA + (qual < 0 ? 0 : PUXA)) { pinta(null, tudo, nc); return pede(); } troca = null; }
    if (ki !== qual && !lista().some(q => pos.get(q.id)?.f > .2)) { troca = { de: qual, t: qual < 0 ? VOLTA : 0 }; qual = ki; if (ki >= 0) for (const q of fatia(tudo, ki)) pos.delete(q.id); pinta(null, tudo, nc); return pede(); }
    const l = lista(), n = l.length, fi = l.findIndex(q => q.id === foco), ps = passo(n), folga = Math.min(8, ps * .6 + 3), bu = estado().busca; let mexe = false;
    l.forEach((q, i) => { const alvo = X0 + 5 + i * ps + (fi >= 0 && i > fi ? folga : 0); let p = pos.get(q.id); if (!p) pos.set(q.id, p = { x: alvo, f: 0 }); const dx = alvo - p.x; p.x = Math.abs(dx) < .3 || calmo() ? alvo : p.x + dx * Math.min(1, d * 14); const a = ki !== qual ? 0 : i === fi && q.ok ? 1 : bu && q.ok ? .2 : 0, v = d / (a ? .3 : .2); p.f = lim(p.f + lim(a - p.f, -v, v), 0, 1); if (p.x !== alvo || p.f !== a) mexe = true; });
    if (tira) { tira.t += d; mexe = true; if (tira.t >= .8) { const id = tira.id; tira = null; acoes.escolhe(id); } } pinta(l, tudo, nc); if (mexe || ki !== qual || ab !== va) pede(); else if (nc > 1 && vista && !calmo()) { clearTimeout(brisa); brisa = setTimeout(pede, 260); } // só a planta balança
  }
  function pede() { if (!quadro && cv && tudoAqui) quadro = requestAnimationFrame(anda); }
  function foca(id) { if (tira || !id) return; mexeu(); if (id === foco) return pede(); foco = id; const d = estado().l.find(q => q.id === id); if (d) acoes.foca(d); pede(); }
  function puxa() { if (tira || !estado().l.find(d => d.id === foco)?.ok) return; mexeu(); if (calmo() || troca || doFoco(estado().l) !== qual) return acoes.escolhe(foco); tira = { id: foco, t: 0 }; pede(); }
  const ponto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * larg / r.width - G.ox, (e.clientY - r.top) * alt / r.height - G.oy]; };
  const naVaga = ([x, y]) => { if (G.n < 2) return -1; x += G.ox; y += G.oy; const l = estado().l; for (let k = 0; k < G.n; k++) { const [a, b] = vaga(k); if (x >= a + 2 && x < a + 114 && y >= b + 30 && y < b + 116) return fatia(l, k).some(d => d.ok) ? k : -1; } return -1; };
  function abre(k) { const e = estado(), f = fatia(e.l, k), at = e.atual; if (k === qual) { if (!e.toca && !e.busca) { aberta = 0; pede(); } return; } foca((f.find(d => d.ok && d.id === foco) || f.find(d => d.ok && d.id === at) || f.find(d => d.ok))?.id); } // tocar no lugar vazio guarda a caixa
  const naCapa = ([x, y]) => cx && x >= cx[0] && x < cx[0] + cx[2] && y >= cx[1] && y < Math.min(cx[1] + N, 104 + KF * (x - X0));
  function perto([x, y]) { if (troca || qual < 0 || x < -4 || y < 0 && G.n > 1) return null; const l = lista(), ps = passo(l.length); const fundo = Math.max(0, 104 + KF * (x - X0) - y), q = x - fundo * .9; let m = null, k = 1e9; l.forEach((d, i) => { const v = Math.abs(X0 + 9 + i * ps - q); if (d.ok && v < k) { k = v; m = d.id; } }); return m; }
  return {
    pede, puxa, foca, foco: () => foco,
    monta(el) {
      if (!el || el === cv) return pede(); cv = el; c = el.getContext('2d'); tira = troca = null; qual = -2; em = -1; tocava = null; const e0 = estado(); if (!e0.l.some(d => d.id === foco)) foco = e0.l.some(d => d.id === e0.atual) ? e0.atual : e0.l[0]?.id ?? null; const d0 = e0.l.find(d => d.id === foco); if (d0) acoes.foca(d0); ab = quer(e0) < 0 ? 0 : 1; medida(caixas(e0.l)); if (window.IntersectionObserver) new IntersectionObserver(v => { if (cv === el && (vista = v[v.length - 1].isIntersecting)) pede(); }).observe(el);
      if (window.ResizeObserver) new ResizeObserver(() => { if (cv === el) pede(); }).observe(el.parentElement);
      let baixo = null, toque = -1;
      el.addEventListener('pointerdown', e => { if (e.button) return; const p = ponto(e), k = naVaga(p); if (k >= 0) { baixo = null; if (e.pointerType === 'mouse') abre(k); else toque = k; return; } baixo = { x: e.clientX, y: e.clientY, capa: naCapa(p), id: foco, andou: false }; if (!baixo.capa) { const d = perto(p); baixo.dentro = !!d; foca(d); } });
      el.addEventListener('pointermove', e => { const p = ponto(e); if (e.buttons || e.pointerType === 'touch') { if (!baixo) return; if (!baixo.andou && Math.abs(e.clientX - baixo.x) < 6) return; baixo.andou = true; foca(perto([p[0], Math.max(p[1], 104 + KF * (p[0] - X0))])); } else { const k = naVaga(p); if (k !== em) { em = k; pede(); } if (!naCapa(p) && p[0] > 0 && p[1] > 60 + KF * p[0]) foca(perto(p)); el.style.cursor = k >= 0 || naCapa(p) || qual >= 0 && p[0] > 0 && p[1] > 60 ? 'pointer' : ''; } });
      el.addEventListener('pointerleave', () => { if (em >= 0) { em = -1; pede(); } }); el.addEventListener('click', () => { if (toque >= 0) { abre(toque); toque = -1; return; } const b = baixo; baixo = null; if (b && !b.andou && (b.capa || b.dentro && b.id === foco)) puxa(); }); el.addEventListener('pointercancel', () => { baixo = null; toque = -1; });
      carrega().then(() => Promise.race([document.fonts?.load('16px "Jersey 15"').catch(() => {}), new Promise(r => setTimeout(r, 1200))])).then(pede, () => {});
    }
  };
}

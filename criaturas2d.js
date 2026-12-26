/* Criaturas do Acervo em pixel art 2D: passeiam no pé da tela, acenam, pulam, sentam e falam.
 * - Desenhos em img/criaturas/<nome>.png, feitos por "Arte em pixels/criaturas/folha.py": 8 colunas x 5 linhas de 120 x 120.
 *   Linhas: anda (8), parada (6 + piscando), falando (6 + piscando), acenando (6 + piscando), agacha, sobe, desce, sentada (4 + piscando).
 * - Os desenhos olham para a direita; para a esquerda, são espelhados.
 */
const V = '?v=96', L = 120, lim = (v, a, b) => Math.max(a, Math.min(b, v));
/* alto: altura até o topo; passo: quanto anda por ciclo (em pixels do desenho); v: velocidade */
const BICHOS = { gnomo: { alto: 96, passo: 24, v: 1 }, tomate: { alto: 88, passo: 24, v: 1 }, goblin: { alto: 92, passo: 44, v: 1.25 }, raposa: { alto: 88, passo: 36, v: 1.1 }, sapo: { alto: 102, passo: 20, v: .75 }, garfo: { alto: 104, passo: 20, v: .85 } };
export const NOMES = Object.keys(BICHOS);
const url = n => new URL(`img/criaturas/${n}.png${V}`, import.meta.url).href;
const carrega = n => { const i = new Image(); i.src = url(n); return i.decode(); };

export function criaPalco({ fala, acabou }) {
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches, gente = []; let W = 0, z = 2, quadro = 0, antes = 0, t = 0, vez = 0;
  function arruma() { // z: tamanho de cada pixel do desenho; sempre um número inteiro de pixels do aparelho
    const d = devicePixelRatio || 1; W = document.documentElement.clientWidth - (parseFloat(getComputedStyle(document.body).paddingLeft) || 0); z = Math.max(1, Math.round((W < 600 ? 1.34 : 1.75) * d)) / d;
    for (const c of gente) { const b = BICHOS[c.nome]; c.el.style.cssText = `--z:${z}px;--w:${64 * z}px;height:${(b.alto + 2) * z}px`; }
  }
  function entra(nome, lado, encontro) {
    const el = document.createElement('div'); el.className = 'cria cria-2d'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<i class="cria-s"></i><i class="cria-d"></i><p class="fala" hidden></p>'; el.children[1].style.backgroundImage = `url("${url(nome)}")`;
    const m = 70 * z, c = { nome, el, d: el.children[1], x: lado > 0 ? -m : W + m, lado, v: 44 * z * BICHOS[nome].v, passo: Math.random(), pisca: 1 + Math.random() * 2, acoes: [], fuga: false }, pt = f => lado > 0 ? W * f : W * (1 - f), a = .16 + Math.random() * .2, b = .58 + Math.random() * .24;
    c.acoes = encontro ? [{ x: W / 2 - lado * 46 * z }, { modo: 'pula', s: 1.4 }, { modo: 'acena', s: 6.5, fala: lado > 0 }, { modo: 'acena', s: 6.5, fala: lado < 0 }, { x: lado > 0 ? W + m : -m }]
      : [{ x: pt(a) }, { modo: 'acena', s: 2 }, { s: 6, fala: true }, { x: pt(b) }, { modo: Math.random() < .5 ? 'pula' : 'senta', s: 3.8 }, { x: pt(a + .14) }, { s: 6.5, modo: 'acena', fala: true }, { x: lado > 0 ? W + m : -m }];
    el.addEventListener('click', () => { if (c.fuga) return; c.fuga = true; cala(c); c.acoes = [{ modo: 'pula', s: .8 }, { x: c.x > W / 2 ? W + m : -m }]; c.v *= 2.4; pede(); }); gente.push(c); return c;
  }
  const cala = c => { const f = c.el.lastChild; f.hidden = true; f.textContent = ''; }, diz = c => { const f = c.el.lastChild; f.className = 'fala ' + (c.x > W * .66 ? 'ad' : c.x < W * .34 ? 'ae' : ''); f.style.setProperty('--fd', '.1s'); f.innerHTML = fala(c.nome); f.hidden = false; };
  function sai(c) { c.el.remove(); gente.splice(gente.indexOf(c), 1); if (!gente.length) { cancelAnimationFrame(quadro); quadro = 0; acabou?.(); } }
  function mostra(c, col, lin, alto = 0) {
    const d = devicePixelRatio || 1, x = Math.round(c.x * d) / d, k = col + ',' + lin; if (c.px !== x) c.el.style.left = (c.px = x) + 'px';
    if (c.k !== k) { c.k = k; c.d.style.backgroundPosition = `${-col * L * z}px ${-lin * L * z}px`; } const h = Math.round(alto) * z; if (c.h !== h || c.l !== c.lado) { c.h = h; c.l = c.lado; c.d.style.transform = `translateY(${-h}px) scaleX(${c.lado})`; }
  }
  function pose(c, a, dt) { // escolhe o desenho do momento
    c.pisca -= dt; if (c.pisca < -.14) c.pisca = 1.6 + Math.random() * 2.6; const p = c.pisca < 0, i = Math.floor(t * 7) % 6;
    if (a.x != null) { c.passo += dt * Math.min(c.fuga ? 3.4 : 1.7, c.v / (BICHOS[c.nome].passo * z)); return mostra(c, Math.floor(c.passo * 8) % 8, 0); }
    if (a.modo === 'pula') { const u = (a.t / .7) % 1, k = (u - .2) / .8; return k < 0 ? mostra(c, 0, 4) : mostra(c, k < .5 ? 1 : 2, 4, 4 * k * (1 - k) * 18); }
    if (a.modo === 'senta') return a.t < .15 || a.t > a.s - .15 ? mostra(c, 0, 4) : mostra(c, p ? 7 : 3 + Math.floor(t * 4) % 4, 4);
    mostra(c, p ? 6 : i, a.modo === 'acena' ? 3 : a.fala && a.t < 3.6 ? 2 : 1);
  }
  const pede = () => { if (!quadro && gente.length && !document.hidden) quadro = requestAnimationFrame(anda); };
  function anda(agora) {
    quadro = 0; if (!gente.length) return; const dt = lim((agora - antes) / 1000, 0, .08); antes = agora; t += dt;
    for (const c of [...gente]) {
      const a = c.acoes[0]; if (!a) { sai(c); continue; }
      if (a.x != null) { const d = a.x - c.x, p = c.v * dt; if (d) c.lado = Math.sign(d); if (Math.abs(d) <= p) { c.x = a.x; c.acoes.shift(); } else c.x += Math.sign(d) * p; }
      else { if (a.t == null) { a.t = 0; if (a.fala) diz(c); } a.t += dt; if (a.t > a.s) { if (a.fala) cala(c); c.acoes.shift(); } }
      pose(c, a, dt);
    }
    pede();
  }
  addEventListener('resize', () => { if (gente.length) { arruma(); for (const c of gente) c.k = c.h = c.px = null; pede(); } }); document.addEventListener('visibilitychange', () => { antes = performance.now(); pede(); });
  function limpa() { vez++; for (const c of [...gente]) sai(c); }
  return {
    limpa, ocupado: () => gente.length > 0,
    async solta(nome, dupla) {
      if (gente.length) return; const eu = ++vez, lista = [NOMES.includes(nome) ? nome : NOMES[Math.floor(Math.random() * NOMES.length)]]; if (dupla) { const R = NOMES.filter(n => n !== lista[0]); lista.push(R[Math.floor(Math.random() * R.length)]); }
      try { await Promise.all(lista.map(carrega)); } catch (e) { return; } if (eu !== vez || gente.length) return; // a página mudou enquanto o desenho carregava
      arruma(); const lado = Math.random() < .5 ? 1 : -1;
      if (calmo()) { const c = entra(lista[0], 1); arruma(); c.x = W * .72; mostra(c, 0, 1); document.body.append(c.el); diz(c); setTimeout(() => { if (gente.includes(c)) sai(c); }, 8000); return; } // sem movimento: só aparece e fala
      if (dupla) { entra(lista[0], 1, true); entra(lista[1], -1, true); } else entra(lista[0], lado);
      arruma(); antes = performance.now(); for (const c of gente) { mostra(c, 0, 0); document.body.append(c.el); } pede();
    }
  };
}

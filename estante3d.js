/* Estante de livros em 3D (three.js, licença MIT: github.com/mrdoob/three.js).
 * - Só é baixado na página de Livros. Se algo falhar, a estante comum (HTML) continua no lugar.
 * - Tudo é feito em código: não há modelos 3D externos. 1 unidade da cena = 1 pixel no plano da frente do móvel.
 * - A cena só é desenhada quando algo muda, para não gastar bateria.
 */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

const PI = Math.PI, FUNDO = 160, REPOUSO = .42;
const lerp = (a, b, k) => a + (b - a) * k;
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const suave = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const OURO = '#d5b893', CREME = '#f3e8d2';

function tela(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }

/* ---------- texturas ---------- */
function madeira(base, veio) {
  const [c, x] = tela(512, 512); x.fillStyle = base; x.fillRect(0, 0, 512, 512);
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 210; i++) {
    const y = r() * 512, f = 1 + Math.floor(r() * 2), a = 2 + r() * 5, p = r() * 6.3;
    x.strokeStyle = veio; x.globalAlpha = .05 + r() * .22; x.lineWidth = .6 + r() * 2.2; x.beginPath();
    for (let i2 = 0; i2 <= 32; i2++) { const u = i2 / 32; x.lineTo(u * 512, y + Math.sin(u * 2 * PI * f + p) * a); }
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function folhas() {
  const [c, x] = tela(64, 64); x.fillStyle = '#efe5cd'; x.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 64; i += 2) { x.fillStyle = i % 6 ? '#dccfae' : '#c9ba95'; x.fillRect(i, 0, 1, 64); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/* quebra o texto em linhas; a última ganha reticências se não couber tudo */
function linhas(x, txt, larg, max) {
  const out = []; let l = '';
  for (const p of String(txt || '').split(/\s+/).filter(Boolean)) {
    const t = l ? l + ' ' + p : p;
    if (x.measureText(t).width <= larg || !l) { l = t; continue; }
    out.push(l); l = p;
    if (out.length === max) { l = ''; let u = out[max - 1]; while (u && x.measureText(u + '…').width > larg) u = u.slice(0, -1); out[max - 1] = u.trimEnd() + '…'; break; }
  }
  if (l) out.push(l);
  return out;
}
const estrelas = n => '★'.repeat(n) + '☆'.repeat(5 - n);
function texLombada(b, T, H) {
  const k = 3, w = Math.round(T * k), h = Math.round(H * k), [c, x] = tela(w, h);
  x.fillStyle = b.cor; x.fillRect(0, 0, w, h);
  if (b.foto) { // fatia da capa, desfocada (reduz e amplia: funciona em todo navegador)
    const [m, mx] = tela(10, 46), i = b.foto, sw = i.naturalHeight * T / H;
    mx.drawImage(i, lim(i.naturalWidth * .3 - sw / 2, 0, Math.max(0, i.naturalWidth - sw)), 0, sw, i.naturalHeight, 0, 0, 10, 46);
    x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, w, h); x.fillStyle = '#0004'; x.fillRect(0, 0, w, h);
  }
  x.fillStyle = OURO; x.globalAlpha = .85;
  if (b.deco === 1) { x.fillRect(0, 8 * k, w, 2 * k); x.fillRect(0, 13 * k, w, 2 * k); } else x.fillRect(0, 8 * k, w, 3 * k);
  x.fillRect(0, h - 10 * k, w, 3 * k); x.globalAlpha = 1;
  const pe = b.rating ? 56 * k : 18 * k;
  x.save(); x.translate(w / 2, 20 * k + (h - 20 * k - pe) / 2); x.rotate(PI / 2);
  const larg = h - 20 * k - pe; let tam = 14 * k, L;
  for (; ;) { x.font = `700 ${tam}px Fraunces, Georgia, serif`; L = linhas(x, b.title, larg, 2); if (tam <= 9 * k || (L.length === 1 || !L[1].endsWith('…'))) break; tam -= k; }
  x.fillStyle = CREME; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = '#000c'; x.shadowBlur = 3 * k;
  L.forEach((t, i) => x.fillText(t, 0, (i - (L.length - 1) / 2) * tam * 1.05)); x.restore();
  if (b.rating) { x.save(); x.translate(w / 2, h - 15 * k); x.rotate(PI / 2); x.font = `${8 * k}px Figtree, system-ui, sans-serif`; x.fillStyle = OURO; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText('★'.repeat(b.rating), 0, 0); x.restore(); }
  if (b.nova) { x.beginPath(); x.arc(w / 2, 5 * k, 4 * k, 0, 7); x.fillStyle = OURO; x.fill(); x.lineWidth = 2 * k; x.strokeStyle = '#632024'; x.stroke(); }
  return acabaTex(c);
}
function acabaTex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function texCapa(b, prop) {
  const h = 900, w = Math.round(h * prop), [c, x] = tela(w, h);
  if (b.foto) { x.imageSmoothingQuality = 'high'; x.drawImage(b.foto, 0, 0, w, h); }
  else {
    x.fillStyle = b.cor; x.fillRect(0, 0, w, h); x.strokeStyle = OURO; x.lineWidth = 4; x.strokeRect(44, 36, w - 80, h - 72);
    x.textAlign = 'center'; x.fillStyle = CREME; let tam = 84, L;
    for (; ;) { x.font = `900 ${tam}px Fraunces, Georgia, serif`; L = linhas(x, b.title, w - 150, 6); if (tam < 44 || L.every(t => x.measureText(t).width <= w - 150)) break; tam -= 6; }
    const y0 = h * .44 - (L.length - 1) * tam * .53; L.forEach((t, i) => x.fillText(t, w / 2 + 4, y0 + i * tam * 1.06));
    x.font = '500 34px Figtree, system-ui, sans-serif'; x.fillStyle = OURO; linhas(x, b.meta, w - 160, 2).forEach((t, i) => x.fillText(t, w / 2 + 4, h - 130 + i * 42));
  }
  const g = x.createLinearGradient(0, 0, w * .12, 0); g.addColorStop(0, '#0006'); g.addColorStop(.35, '#0001'); g.addColorStop(.5, '#0005'); g.addColorStop(.62, '#fff2'); g.addColorStop(1, '#0000');
  x.fillStyle = g; x.fillRect(0, 0, w * .12, h);
  return acabaTex(c);
}
function texVerso(b, prop) {
  const h = 900, w = Math.round(h * prop), m = 60, [c, x] = tela(w, h);
  x.fillStyle = b.cor; x.fillRect(0, 0, w, h); x.fillStyle = '#0003'; x.fillRect(0, 0, w, h);
  let y = 110; x.fillStyle = CREME; x.font = '800 48px Fraunces, Georgia, serif';
  for (const t of linhas(x, b.title, w - 2 * m, 3)) { x.fillText(t, m, y); y += 52; }
  if (b.rating) { x.font = '34px Figtree, system-ui, sans-serif'; x.fillStyle = OURO; x.fillText(estrelas(b.rating), m, y + 8); y += 56; }
  if (b.body) { y += 24; x.font = '400 33px Figtree, system-ui, sans-serif'; x.fillStyle = CREME; for (const t of linhas(x, b.body, w - 2 * m, Math.floor((h - 150 - y) / 46))) { x.fillText(t, m, y); y += 46; } }
  x.fillStyle = OURO; x.fillRect(m, h - 112, 60, 3); x.font = '500 27px Figtree, system-ui, sans-serif'; x.fillText(linhas(x, b.quando, w - 2 * m, 1)[0] || '', m, h - 62);
  return acabaTex(c);
}
function corMedia(img) {
  const [, x] = tela(1, 1); x.drawImage(img, 0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data;
  const k = Math.min(.8, 120 / Math.max(1, .3 * d[0] + .59 * d[1] + .11 * d[2])); // escurece capas muito claras: o texto é creme
  return `rgb(${d[0] * k | 0},${d[1] * k | 0},${d[2] * k | 0})`;
}

/* ---------- a estante ---------- */
export async function criaEstante(cb) {
  await Promise.race([Promise.all(['700 30px Fraunces', '900 60px Fraunces', '500 30px Figtree', '400 30px Figtree'].map(f => document.fonts.load(f))).catch(() => { }), new Promise(r => setTimeout(r, 2500))]);
  const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.setClearColor('#1d140e');
  const cv = R.domElement; cv.className = 'e3-cv'; cv.setAttribute('aria-hidden', 'true');
  const ui = document.createElement('div'); ui.className = 'e3-ui'; ui.hidden = true;
  ui.innerHTML = '<button type="button" class="btn" data-e3="virar">Virar</button><button type="button" class="btn hot" data-e3="devolver">Devolver à estante</button>';
  const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(), raio = new THREE.Raycaster();
  cena.add(new THREE.HemisphereLight('#fff4e2', '#6b5340', 2.25));
  const sol = new THREE.DirectionalLight('#fff0d8', 2.7); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0006; sol.shadow.normalBias = 1.2; sol.shadow.radius = 5;
  cena.add(sol, sol.target);
  const matMovel = new THREE.MeshStandardMaterial({ map: madeira('#7d5a42', '#3a2417'), roughness: .62 }),
    matFundo = new THREE.MeshStandardMaterial({ map: madeira('#4a3426', '#1d120b'), roughness: .85 }),
    matFolhas = new THREE.MeshStandardMaterial({ map: folhas(), roughness: .95 });
  const veu = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#0d0a08', transparent: true, opacity: 0, depthWrite: false })); veu.position.z = 4; veu.visible = false; cena.add(veu);
  const movel = new THREE.Group(); cena.add(movel);

  let slot = null, W = 0, H = 0, D = 1300, M = null, livros = new Map(), ordem = [], preso = null, sobre = null, vivo = true;
  let quadro = 0, antes = 0; const olho = { x: 0, y: 0, ax: 0, ay: 0 };
  const pede = () => { if (!quadro && vivo && slot) { quadro = requestAnimationFrame(anda); } };

  function caixa(w, h, d, x, y, z, mat, emPe) {
    const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dim = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let i = 0; i < 24; i++) { const [a, b] = dim[i >> 2], u = uv.getX(i) * a / 420, v = uv.getY(i) * b / 420; emPe ? uv.setXY(i, v, u) : uv.setXY(i, u + x / 97, v + y / 97); }
    const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; movel.add(m);
  }
  function medidas(w) { // as mesmas medidas da estante em HTML, para a troca não mexer na página
    const cel = matchMedia('(max-width:600px)').matches;
    const m = cel ? { fila: 210, borda: 10, topo: 10, rec: 10, T: 38, H: 172 } : { fila: 236, borda: 14, topo: 18, rec: 22, T: 42, H: 196 };
    m.porFila = Math.max(1, Math.floor((w - 2 * m.borda - 2 * m.rec) / m.T)); m.filas = Math.max(2, Math.ceil(ordem.length / m.porFila)); return m;
  }
  function arruma() {
    if (!slot) return; const w = Math.round(slot.clientWidth); if (!w) return;
    M = medidas(w); W = w; H = M.topo + M.borda + M.filas * M.fila; D = Math.max(1300, H * 1.2);
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 2, 4096 / Math.max(W, H))); R.setSize(W, H);
    movel.children.slice().forEach(m => { m.geometry.dispose(); movel.remove(m); });
    const b = M.borda, z = -FUNDO / 2;
    caixa(b, H, FUNDO, -W / 2 + b / 2, 0, z, matMovel, true); caixa(b, H, FUNDO, W / 2 - b / 2, 0, z, matMovel, true);
    caixa(W - 2 * b, M.topo, FUNDO, 0, H / 2 - M.topo / 2, z, matMovel);
    caixa(W, H, 6, 0, 0, -FUNDO - 3, matFundo, true);
    for (let i = 1; i <= M.filas; i++) caixa(W - 2 * b, i === M.filas ? 14 + b : 14, FUNDO - 2, 0, H / 2 - M.topo - i * M.fila + (i === M.filas ? (14 - b) / 2 : 7), z - 1, matMovel);
    const s = sol.shadow.camera, e = Math.max(W, H) * .62 + 160; s.left = -e; s.right = e; s.top = e; s.bottom = -e; s.near = 10; s.far = 3200; s.updateProjectionMatrix();
    sol.position.set(-W * .22, H * .5 + 420, 1150); sol.target.position.set(0, 0, -60);
    veu.scale.set(W * 2, H * 2, 1);
    ordem.forEach((id, i) => {
      const l = livros.get(id); l.fim = i === ordem.length - 1 || (i + 1) % M.porFila === 0;
      if (l.alt !== M.H) { l.alt = M.H; l.T = M.T - .8; monta(l); }
      l.x = -W / 2 + M.borda + M.rec + (i % M.porFila + .5) * M.T; l.y = H / 2 - M.topo - (Math.floor(i / M.porFila) + 1) * M.fila + 14 + M.H / 2; vesteCapa(l);
    });
    if (preso) mira(preso); pede();
  }
  /* livro: duas capas, miolo e lombada arredondada */
  function monta(l) {
    solta3d(l.g); l.g.clear(); const h = l.alt, T = l.T, w = l.larg = Math.min(h * l.prop, FUNDO - 20), e = 2.6;
    const cor = new THREE.MeshStandardMaterial({ color: l.b.cor, roughness: .7 });
    l.mCapa = new THREE.MeshStandardMaterial({ color: l.b.cor, roughness: .55 }); l.mVerso = new THREE.MeshStandardMaterial({ color: l.b.cor, roughness: .6 });
    const poe = (g, m, x, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, 0, z); o.castShadow = o.receiveShadow = true; l.g.add(o); return o; };
    const placa = () => new THREE.BoxGeometry(w, h, e);
    poe(placa(), [cor, cor, cor, cor, l.mCapa, cor], 0, T / 2 - e / 2); poe(placa(), [cor, cor, cor, cor, cor, l.mVerso], 0, -T / 2 + e / 2);
    poe(new THREE.BoxGeometry(w - 5, h - 7, T - 2 * e), matFolhas, -1.5, 0);
    const g = new THREE.PlaneGeometry(T, h, 14, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = 2 * p.getX(i) / T; p.setZ(i, 3.5 * (1 - u * u)); } g.computeVertexNormals();
    const lb = poe(g, new THREE.MeshStandardMaterial({ map: texLombada(l.b, T, h), roughness: .6, side: THREE.DoubleSide }), -w / 2, 0); lb.rotation.y = -PI / 2;
    l.vestido = false;
  }
  function solta3d(g) { g.traverse(o => { if (!o.isMesh) return; o.geometry.dispose(); [].concat(o.material).forEach(m => { if (m !== matFolhas) { m.map?.dispose(); m.dispose(); } }); }); }
  // a capa em alta só existe para quem aparece: o livro na mão e o último de cada prateleira
  function vesteCapa(l) {
    const quer = l.fim || l.t > 0 || l === preso; if (quer === l.vestido) return; l.vestido = quer; const prop = l.larg / l.alt;
    for (const [m, f] of [[l.mCapa, texCapa], [l.mVerso, texVerso]]) { m.map?.dispose(); m.map = quer ? f(l.b, prop) : null; m.color.set(quer ? '#fff' : l.b.cor); m.needsUpdate = true; }
  }
  function foto(l) {
    if (!l.b.img) return; const i = new Image(); i.crossOrigin = 'anonymous'; i.referrerPolicy = 'no-referrer'; i.decoding = 'async';
    // endereço próprio: a cópia que o navegador já guardou sem permissão de uso (CORS) não serve ao 3D
    const url = l.b.img;
    i.onload = () => { if (livros.get(l.b.id) !== l || l.b.img !== url) return; try { l.b.cor = corMedia(i); l.b.foto = i; l.prop = lim(i.naturalWidth / i.naturalHeight, .56, .78); if (l.alt) { monta(l); vesteCapa(l); if (l === preso) mira(l); } pede(); } catch (e) { l.b.foto = null; } };
    i.src = url + (url.includes('?') ? '&' : '?') + 'cors=1';
  }

  /* onde o livro fica quando está na mão: no meio da parte visível da estante */
  function mira(l) {
    const r = cv.getBoundingClientRect(), cima = Math.max(0, 76 - r.top), baixo = Math.min(H, innerHeight - (innerWidth <= 760 ? 84 : 12) - r.top), vis = Math.max(280, baixo - cima);
    const topo = lim(cima, 0, Math.max(0, H - vis)), livre = vis - 78, ht = Math.min((livre - 20) * .93, 400, W * .56 / (l.larg / l.alt));
    const cy = topo + 12 + livre / 2; l.za = 70 + l.larg * ht / l.alt * .75; l.s = ht / l.alt * (D - l.za) / D; l.ya = (H / 2 - cy) * (D - l.za) / D;
    ui.style.top = Math.min(H - 60, cy + ht / 2 + 22) + 'px';
  }
  function pega(id) {
    const l = livros.get(id); if (!l || l === preso) return; if (preso) preso.dir = -1; preso = l; l.dir = 1;
    if (l.t === 0) { l.yaw = l.yawA = REPOUSO; l.pit = l.pitA = .05; } else { l.yawA = REPOUSO; l.pitA = .05; }
    vesteCapa(l); mira(l); ui.hidden = false; slot.classList.add('na-mao'); sobre = null; pede();
  }
  function devolve() {
    if (!preso) return; const l = preso; preso = null; l.dir = -1;
    const v = 2 * PI, n = Math.round((l.yaw - PI / 2) / v) * v; l.yaw -= n; l.yawA = l.yaw;
    const f = ui.contains(document.activeElement); ui.hidden = true; slot?.classList.remove('na-mao'); if (f) cb.foco?.(l.b.id); cb.devolveu?.(l.b.id); pede();
  }
  function vira() {
    const l = preso; if (!l) return; const v = 2 * PI, frente = Math.cos(l.yawA) > 0, alvo = frente ? PI - REPOUSO : REPOUSO;
    let y = alvo + Math.round((l.yawA - alvo) / v) * v; if (y <= l.yawA + .3) y += v; l.yawA = y; l.pitA = .05; pede();
  }

  /* ---------- quadro a quadro ---------- */
  function anda(agora) {
    quadro = 0; if (!slot) return; const dt = lim((agora - antes) / 1000, 0, .04) || .016; antes = agora; let mexe = false, escuro = 0; const jr = calmo();
    const segue = (o, k, a, f) => { const d = o[a] - o[k]; if (jr || Math.abs(d) < .0008) o[k] = o[a]; else { o[k] += d * (1 - Math.exp(-dt * f)); mexe = true; } };
    segue(olho, 'x', 'ax', 5); segue(olho, 'y', 'ay', 5);
    for (const l of livros.values()) {
      const alvo = l.dir > 0 ? 1 : 0;
      if (l.t !== alvo) { l.t = jr ? alvo : lim(l.t + l.dir * dt / (l.dir > 0 ? 1.05 : .8), 0, 1); if (l.t !== alvo) mexe = true; else if (!alvo) { l.dir = 0; vesteCapa(l); } }
      l.sa = l === sobre && !preso ? 1 : 0; segue(l, 'sai', 'sa', 14); segue(l, 'yaw', 'yawA', 9); segue(l, 'pit', 'pitA', 9);
      const a = suave(lim(l.t / .42, 0, 1)), b = suave(lim((l.t - .3) / .7, 0, 1)); escuro = Math.max(escuro, b);
      const z0 = -14 - l.larg / 2, z1 = z0 + 16 * l.sai * (1 - a) + a * (l.larg + 26), arco = Math.sin(b * PI);
      l.g.position.set(lerp(l.x, 0, b), lerp(l.y, l.ya, b) + arco * 14, lerp(z1, l.za, b)); l.g.scale.setScalar(lerp(1, l.s, b));
      l.g.rotation.set(lerp(-.05 * Math.sin(a * PI) - .03 * l.sai, l.pit, b), lerp(PI / 2, l.yaw, b), arco * -.06);
    }
    veu.material.opacity = .62 * escuro; veu.visible = escuro > 0;
    const px = olho.x * W * .1, py = olho.y * Math.min(H, 700) * .12, n = 100, k = n / D; // a frente do móvel fica parada; só o fundo se desloca
    cam.position.set(px, py, D); cam.projectionMatrix.makePerspective((-W / 2 - px) * k, (W / 2 - px) * k, (H / 2 - py) * k, (-H / 2 - py) * k, n, D + 600); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld();
    R.render(cena, cam); if (mexe) pede();
  }

  /* ---------- dedo e mouse ---------- */
  let ini = null;
  function acha(e) {
    const r = cv.getBoundingClientRect(); raio.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
    const o = raio.intersectObjects(preso ? [preso.g] : [...livros.values()].map(l => l.g), true)[0]?.object; return o ? o.parent.userData.l : null;
  }
  cv.addEventListener('pointerdown', e => { if (e.button) return; ini = { x: e.clientX, y: e.clientY, ux: e.clientX, uy: e.clientY, tu: e.timeStamp, v: 0, moveu: false }; if (preso) try { cv.setPointerCapture(e.pointerId); } catch (_) { } });
  cv.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && !calmo()) { const r = cv.getBoundingClientRect(); olho.ax = lim((e.clientX - r.left) / r.width * 2 - 1, -1, 1); olho.ay = lim(1 - (e.clientY - r.top) / r.height * 2, -1, 1); pede(); }
    if (ini) {
      if (Math.hypot(e.clientX - ini.x, e.clientY - ini.y) > 7) ini.moveu = true;
      if (preso && ini.moveu) {
        const dx = e.clientX - ini.ux, dy = e.clientY - ini.uy, dt = Math.max(1, e.timeStamp - ini.tu); ini.v = lerp(ini.v, dx / dt, .5);
        preso.yawA += dx * .011; if (e.pointerType === 'mouse') preso.pitA = lim(preso.pitA + dy * .006, -.6, .6); pede();
      }
      ini.ux = e.clientX; ini.uy = e.clientY; ini.tu = e.timeStamp; if (preso) return;
    }
    if (e.pointerType === 'mouse') { const l = acha(e); cv.style.cursor = preso ? (l ? 'grab' : 'default') : l ? 'pointer' : 'default'; if (!preso && l !== sobre) { sobre = l; pede(); } }
  });
  cv.addEventListener('pointerup', e => {
    const i = ini; ini = null; if (!i) return;
    if (i.moveu) { if (preso && e.timeStamp - i.tu < 60 && !calmo()) { preso.yawA += lim(i.v * 1.4, -2.4, 2.4); pede(); } return; }
    const l = acha(e); if (preso) { l ? vira() : devolve(); } else if (l) cb.escolhe(l.b.id);
  });
  cv.addEventListener('pointercancel', () => { ini = null; });
  cv.addEventListener('pointerleave', () => { sobre = null; olho.ax = olho.ay = 0; pede(); });
  ui.addEventListener('click', e => { const b = e.target.closest('[data-e3]'); if (!b) return; e.stopPropagation(); b.dataset.e3 === 'virar' ? vira() : devolve(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && preso && !document.querySelector('dialog[open]')) devolve(); });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); api.sai(); vivo = false; cb.falhou?.(); });
  const ro = new ResizeObserver(() => { if (slot && Math.round(slot.clientWidth) !== W) arruma(); });

  const api = {
    /* coloca a estante na página (chamado a cada vez que a página é refeita) */
    entra(novo, lista) {
      if (!vivo) return false;
      const ids = new Set(lista.map(b => b.id));
      for (const [id, l] of livros) if (!ids.has(id)) { if (l === preso) devolve(); solta3d(l.g); cena.remove(l.g); livros.delete(id); if (l === sobre) sobre = null; }
      ordem = lista.map(b => b.id);
      for (const b of lista) {
        const chave = JSON.stringify([b.title, b.meta, b.rating, b.body, b.quando, b.img, b.nova]); let l = livros.get(b.id); if (l && l.chave === chave) continue;
        if (!l) { l = { g: new THREE.Group(), prop: .66, t: 0, dir: 0, sai: 0, yaw: REPOUSO, yawA: REPOUSO, pit: 0, pitA: 0, x: 0, y: 0, ya: 0, za: 200, s: 1 }; l.g.userData.l = l; cena.add(l.g); livros.set(b.id, l); }
        const velha = l.b; l.b = b; l.chave = chave; l.alt = 0;
        if (velha?.foto && velha.img === b.img) { b.foto = velha.foto; b.cor = velha.cor; } else foto(l);
      }
      if (slot !== novo) { ro.disconnect(); slot = novo; slot.append(cv, ui); ro.observe(slot); }
      slot.classList.add('on'); slot.classList.toggle('na-mao', !!preso); arruma(); return true;
    },
    sai() { if (preso) { preso = null; ui.hidden = true; } for (const l of livros.values()) { l.t = l.dir = l.sai = 0; l.yaw = l.yawA = REPOUSO; if (l.b && l.alt) vesteCapa(l); } sobre = null; slot?.classList.remove('on', 'na-mao'); ro.disconnect(); cv.remove(); ui.remove(); slot = null; },
    pega, devolve, vira, naMao: () => preso?.b.id || null, destaca(id) { sobre = livros.get(id) || null; pede(); }
  };
  return api;
}

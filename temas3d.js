/* Cena da capa para o tema Steampunk, em 3D (three.js, como o barco3d.js). O tema Espaço está no nave2d.js.
 * - Tudo é feito em código, com formas simples: não há modelos externos.
 * - A tela ocupa a capa inteira; o centro da cena acompanha o lugar do barco (#barco), que muda no celular.
 * - criaCena(capa, slot) devolve { fecha() }. Para de desenhar fora da tela, com a aba escondida e com "menos movimento".
 */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
import { monte } from './barco3d.js?v=65';

const PI = Math.PI, S = Math.sin, C = Math.cos, lim = (v, a, b) => Math.max(a, Math.min(b, v)), V = (x, y, z) => new THREE.Vector3(x, y, z);
const hz = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); }, macio = t => t * t * (3 - 2 * t);
const cil = (a, b, h, n = 12, aberto = false) => new THREE.CylinderGeometry(a, b, h, n, 1, aberto);

export function criaCena(capa, slot) {
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }), cv = R.domElement; cv.className = 'tema-cv'; cv.setAttribute('role', 'img');
  const cam = new THREE.PerspectiveCamera(26, 1, 1, 400), P = oficina(R); cv.setAttribute('aria-label', P.nome); R.autoClear = false;
  let W = 0, H = 0, quadro = 0, antes = 0, t = 0, naTela = true, vivo = true;
  const roda = () => vivo && naTela && !document.hidden && W > 0, pede = () => { if (!quadro && roda()) quadro = requestAnimationFrame(anda); };
  function arruma() {
    W = capa.clientWidth; H = capa.clientHeight; const a = capa.getBoundingClientRect(), r = slot.getBoundingClientRect(); if (!W || !H || !r.width) { W = 0; return; }
    R.setPixelRatio(Math.min(devicePixelRatio || 1, W > 1500 ? 1.5 : 2)); R.setSize(W, H, false); const cx = r.left - a.left + r.width / 2, cy = r.top - a.top + r.height / 2, u = Math.min(r.width / P.larg, r.height / P.alt), D = H / (2 * Math.tan(cam.fov * PI / 360) * u);
    cam.aspect = W / H; cam.near = Math.max(1, D - 40); cam.far = D + 160; cam.setViewOffset(W, H, W / 2 - cx, H / 2 - cy, W, H); P.camera(cam, D); cam.updateMatrixWorld(); P.mede?.({ W, H, cx, cy, u, D, cam }); pede();
  }
  function anda(agora) {
    quadro = 0; if (!roda()) return; const parado = calmo(); if (!parado && agora - antes < 30) { pede(); return; }
    const dt = lim((agora - antes) / 1000, 0, .1); antes = agora; if (!parado) t += dt; P.anda(parado ? Math.max(t, 3) : t, parado ? 0 : dt); R.clear(); P.desenha(R, cam); if (!parado) pede();
  }
  const acorda = () => { antes = performance.now(); pede(); }, ro = new ResizeObserver(arruma), io = new IntersectionObserver(es => { naTela = es[es.length - 1].isIntersecting; acorda(); });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vivo = false; }); cv.addEventListener('webglcontextrestored', () => { vivo = true; acorda(); });
  document.addEventListener('visibilitychange', acorda); ro.observe(capa); ro.observe(slot); io.observe(capa); capa.prepend(cv); arruma();
  return { fecha() { vivo = false; cancelAnimationFrame(quadro); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', acorda); cv.remove(); R.dispose(); R.forceContextLoss(); }, foto(w, h, em) { return foto(R, P, em, w, h, arruma); } };
}
/* retrato da cena num fundo transparente (usado para gerar os desenhos da abertura) */
function foto(R, P, em = 0, w = 900, h = 700, depois) {
  const k = new THREE.PerspectiveCamera(26, w / h, 1, 400), o = document.createElement('canvas'); o.width = w; o.height = h; P.pose(em); P.camera(k, P.alt * 1.02 / (2 * Math.tan(13 * PI / 180)) * Math.max(1, P.larg / P.alt * h / w)); R.setPixelRatio(1); R.setSize(w, h, false); R.clear(); P.desenha(R, k, true); o.getContext('2d').drawImage(R.domElement, 0, 0); depois(); return o.toDataURL('image/webp', .9);
}

const PRETO = 0x17181d;
/* ---------- Steampunk: o velho inventor e o painel ---------- */
const LATAO = 0xc8923a, LATAO_E = 0x8a5f22, COBRE = 0xb0623a, COBRE_E = 0x743c22, FERRO = 0x3b3a3d, FERRO_C = 0x6d6a68, NOGUEIRA = 0x4a2f1d, NOGUEIRA_E = 0x2c1b11, OSSO = 0xeadcb8, PELE = 0xe2a878, PELE_E = 0xc98a5e, COURO = 0x9d7c64, COURO_E = 0x7a5c48, COLETE = 0x40331f, LUVA = 0x2b2726, BRANCO = 0xf2f0ea, ACO = 0xb9c0c4;
function engrenagem(m, r, dentes, h, cor, eixo = LATAO_E) { // deitada no plano x-y, de frente para +z
  const s = new THREE.Shape(), n = dentes * 4; for (let i = 0; i <= n; i++) { const w = i / n * 2 * PI, q = i % 4 < 2 ? r : r * .86; s[i ? 'lineTo' : 'moveTo'](C(w) * q, S(w) * q); }
  const raios = r > .5 ? 5 : 0; for (let k = 0; k < raios; k++) { const a = k / raios * 2 * PI + .16, b = (k + 1) / raios * 2 * PI - .16, f = new THREE.Path(); for (let i = 0; i <= 5; i++) { const w = a + (b - a) * i / 5; f[i ? 'lineTo' : 'moveTo'](C(w) * r * .68, S(w) * r * .68); } for (let i = 5; i >= 0; i--) { const w = a + (b - a) * i / 5; f.lineTo(C(w) * r * .3, S(w) * r * .3); } s.holes.push(f); }
  m.geo(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }), cor, 0, 0, -h / 2); m.geo(cil(r * .2, r * .2, h * 1.7, 9), eixo, 0, 0, 0, PI / 2);
}
function velho() { // de frente para +z; os braços são duas peças cada, dobradas por conta em alcanca()
  const g = new THREE.Group(), mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), peca = (pai, f) => { const m = monte(); f(m); const q = new THREE.Mesh(m.fim(), mat); q.castShadow = q.receiveShadow = true; pai.add(q); return q; };
  const pes = [-1, 1].map(s => { const q = peca(g, m => { m.caixa(0, 0, .08, .4, .34, .74, LUVA, .85); m.geo(cil(.2, .22, .6, 8), 0x3a2a20, 0, .55, 0); }); q.position.set(s * .3, 0, 0); return q; });
  const tronco = new THREE.Group(); tronco.position.y = 1.75; g.add(tronco);
  peca(g, m => { const sa = cil(.62, .92, 1.35, 14, true); sa.scale(1, 1, .82); m.geo(sa, COURO, 0, 1.12, 0); for (const x of [-.32, .35]) m.vara(V(x * .8, 1.75, .5), V(x * 1.15, .48, .73), .022, COURO_E); });
  peca(tronco, m => {
    const t = cil(.76, .6, 1.25, 14); t.scale(1, 1, .72); m.geo(t, COLETE, 0, .68, 0); const om = cil(.4, .76, .3, 14); om.scale(1, 1, .72); m.geo(om, COLETE, 0, 1.45, 0); const ci = cil(.66, .66, .2, 14); ci.scale(1, 1, .8); m.geo(ci, 0x3a281d, 0, .04, 0); m.caixa(0, -.07, .54, .3, .22, .06, LATAO); m.caixa(0, -.02, .57, .17, .12, .05, 0x3a281d);
    m.caixa(0, .16, .47, .86, .62, .1, COURO); for (const s of [-1, 1]) { m.vara(V(s * .36, .72, .52), V(s * .38, 1.42, .33), .07, COURO_E); m.vara(V(s * .38, 1.42, .33), V(s * .3, 1.5, -.3), .07, COURO_E); m.vara(V(s * .3, 1.5, -.3), V(s * .2, .1, -.45), .07, COURO_E); m.geo(cil(.085, .085, .05, 10), LATAO, s * .36, .68, .56, PI / 2); }
    for (let i = 0; i < 3; i++) { m.vara(V(-.13, .92 + i * .15, .545 - i * .03), V(.13, 1.02 + i * .15, .525 - i * .03), .018, 0xb99b78); m.vara(V(.13, .92 + i * .15, .545 - i * .03), V(-.13, 1.02 + i * .15, .525 - i * .03), .018, 0xb99b78); }
    for (const s of [-1, 1]) { m.geo(new THREE.IcosahedronGeometry(.3, 1), PELE, s * .78, 1.22, 0); m.tri(V(s * .04, 1.5, .34), V(s * .3, 1.68, .2), V(s * .28, 1.36, .4), OSSO); }
    m.caixa(-.66, -.36, .12, .26, .4, .46, COURO_E); m.caixa(-.7, -.12, .12, .28, .17, .5, 0x5a3f2e); m.caixa(-.85, -.18, .12, .03, .1, .1, LATAO); m.vara(V(.62, .05, .3), V(.78, -.75, .36), .05, ACO); m.geo(new THREE.TorusGeometry(.09, .035, 5, 9), ACO, .79, -.82, .36);
  });
  const cabeca = new THREE.Group(); cabeca.position.set(0, 1.6, .1); tronco.add(cabeca);
  peca(cabeca, m => {
    m.geo(cil(.2, .25, .4, 9), PELE_E, 0, 0, -.04); const cr = new THREE.IcosahedronGeometry(.5, 3); cr.scale(.94, 1, 1.02); m.geo(cr, PELE, 0, .62, 0); const qx = new THREE.IcosahedronGeometry(.32, 2); qx.scale(1, .8, .95); m.geo(qx, PELE, 0, .28, .17);
    const nz = new THREE.IcosahedronGeometry(.13, 1); nz.scale(.85, 1.05, 1.35); m.geo(nz, PELE_E, 0, .45, .54); for (const s of [-1, 1]) {
      const or = new THREE.IcosahedronGeometry(.14, 1); or.scale(.5, 1.15, .8); m.geo(or, PELE_E, s * .48, .52, -.04);
      m.geo(cil(.175, .15, .24, 14, true), LATAO, s * .2, .64, .5, PI / 2); m.geo(new THREE.TorusGeometry(.172, .035, 6, 14), LATAO_E, s * .2, .64, .62); m.vara(V(s * .36, .64, .4), V(s * .5, .64, -.05), .055, 0x3a281d); m.vara(V(s * .5, .64, -.05), V(0, .68, -.52), .055, 0x3a281d);
      // bigode, sobrancelha e o cabelo branco arrepiado dos lados
      m.vara(V(s * .02, .33, .57), V(s * .32, .25, .5), .1, BRANCO, .09); m.vara(V(s * .32, .25, .5), V(s * .62, .24, .3), .09, BRANCO, .015); m.vara(V(s * .1, .86, .46), V(s * .36, .88, .34), .04, BRANCO, .015);
      for (let i = 0; i < 13; i++) { const a = hz(i + 3), b = hz(i + 31), o = V(s * (.44 - a * .12), .28 + b * .5, -.06 - a * .32); m.vara(o, o.clone().add(V(s * (.2 + b * .2), (b - .35) * .32, -.24 - a * .22)), .1, i % 4 ? BRANCO : 0xd9d8d2, .008); }
    } m.caixa(0, .61, .56, .1, .06, .1, LATAO_E); m.vara(V(-.2, .97, .32), V(.2, .98, .32), .012, PELE_E); m.vara(V(-.17, 1.03, .25), V(.17, 1.04, .25), .012, PELE_E);
  });
  const lente = new THREE.MeshLambertMaterial({ color: 0x57c4e0, emissive: 0x1d7f9c }); for (const s of [-1, 1]) { const q = new THREE.Mesh(new THREE.CircleGeometry(.155, 14), lente); q.position.set(s * .2, .64, .61); cabeca.add(q); const b = new THREE.Mesh(new THREE.CircleGeometry(.04, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); b.position.set(s * .2 - .05, .7, .615); cabeca.add(b); }
  const L1 = .72, L2 = .82, bracos = [-1, 1].map(s => {
    const cima = peca(tronco, m => { m.vara(V(0, 0, 0), V(0, -L1, 0), .19, PELE, .15); const bi = new THREE.IcosahedronGeometry(.2, 1); bi.scale(1, 1.5, 1); m.geo(bi, PELE, 0, -.36, .04); }), baixo = new THREE.Group(); tronco.add(baixo);
    peca(baixo, m => { m.geo(cil(.14, .14, .24, 8), PELE, 0, -.02, 0); m.geo(cil(.25, .15, .5, 10), LUVA, 0, -.36, 0); m.geo(new THREE.TorusGeometry(.235, .035, 5, 10), 0x4a4240, 0, -.12, 0, PI / 2); const mao = new THREE.IcosahedronGeometry(.17, 1); mao.scale(1, 1.1, .8); m.geo(mao, LUVA, 0, -L2 + .08, 0); m.vara(V(0, -L2 + .16, .08), V(-s * .06, -L2 - .02, .2), .05, LUVA); });
    return { s, o: V(s * .8, 1.2, 0), cima, baixo };
  });
  const chave = peca(bracos[1].baixo, m => { m.vara(V(0, 0, -.45), V(0, 0, .6), .055, ACO); m.geo(new THREE.TorusGeometry(.17, .07, 5, 9, PI * 1.45), ACO, 0, 0, .78, 0, PI / 2, PI * .28); m.caixa(0, -.1, .58, .1, .2, .16, 0x8b9398); }); chave.position.y = -L2;
  const ficha = peca(bracos[0].baixo, m => { m.caixa(0, 0, 0, .34, .24, .08, ACO); m.caixa(0, .04, .03, .24, .16, .06, COBRE); for (let i = -2; i <= 2; i++) m.caixa(i * .065, -.1, 0, .03, .12, .04, LATAO); }); ficha.position.set(0, -L2 - .2, .06); ficha.rotation.x = PI;
  const eixo = V(0, -1, 0), d = V(), pl = V(), cot = V();
  function alcanca(b, alvo) { // dois ossos: ombro, cotovelo e mão no alvo (coordenadas do tronco)
    d.copy(alvo).sub(b.o); const D = lim(d.length(), .25, L1 + L2 - .02); d.normalize(); const a = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)); pl.set(b.s * .55, -1, -.35).addScaledVector(d, -pl.dot(d)).normalize(); cot.copy(b.o).addScaledVector(d, a).addScaledVector(pl, h);
    b.cima.position.copy(b.o); b.cima.quaternion.setFromUnitVectors(eixo, pl.copy(cot).sub(b.o).normalize()); b.baixo.position.copy(cot); b.baixo.quaternion.setFromUnitVectors(eixo, pl.copy(b.o).addScaledVector(d, D).sub(cot).normalize());
  }
  return { g, tronco, cabeca, pes, bracos, chave, ficha, lente, alcanca };
}
function oficina(R) {
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; const cena = new THREE.Scene(), mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const malha = (f, pai = cena, som = true, ma = mat) => { const m = monte(); f(m); const q = new THREE.Mesh(m.fim(), ma); q.castShadow = som; q.receiveShadow = true; pai.add(q); return q; }, giro = (x, y, z, f, pai = cena) => { const g = new THREE.Group(); g.position.set(x, y, z); pai.add(g); malha(f, g); return g; };
  const ZP = -1.35, frente = new THREE.Group(); cena.add(frente);
  malha(m => { // painel de nogueira com moldura e rebites de latão
    m.caixa(0, .95, ZP - .3, 9.6, 5.7, .3, NOGUEIRA); for (let i = -4; i <= 4; i++) m.caixa(i * 1.06, 1, ZP - .14, .03, 5.6, .02, NOGUEIRA_E); for (const [x, y, l, h] of [[0, .85, 9.9, .22], [0, 6.55, 9.9, .22], [-4.85, .85, .22, 5.9], [4.85, .85, .22, 5.9]]) m.caixa(x, y, ZP - .1, l, h, .22, LATAO_E);
    for (let i = 0; i < 12; i++) for (const y of [.96, 6.66]) m.geo(new THREE.IcosahedronGeometry(.06, 0), LATAO, -4.6 + i * .836, y, ZP + .04); for (let i = 1; i < 7; i++) for (const x of [-4.85, 4.85]) m.geo(new THREE.IcosahedronGeometry(.06, 0), LATAO, x, .95 + i * .8, ZP + .04);
    for (const x of [-4.4, 4.4]) m.caixa(x, 0, ZP - .2, .4, .9, .5, FERRO);
  }, frente);
  malha(m => { // chão de tábuas e canos que atravessam a capa inteira
    m.caixa(0, -9, -1, 90, 9, 8, NOGUEIRA_E); for (let i = -30; i < 30; i++) m.caixa(i * 1.5, -.04, .2, 1.46, .05, 5.6, [0x5b3a24, 0x523320, 0x64412a][Math.floor(hz(i) * 3)]); m.caixa(0, -.32, 3.04, 90, .3, .1, LATAO_E); for (let i = -24; i < 24; i++) m.geo(new THREE.IcosahedronGeometry(.07, 0), LATAO, i * 1.9, -.17, 3.12);
    for (const [y, r, c, z] of [[7.35, .24, COBRE, -1.9], [8, .15, LATAO_E, -2.1], [8.5, .32, COBRE_E, -2.5]]) { m.geo(cil(r, r, 90, 10), c, 0, y, z, 0, 0, PI / 2); for (let i = -9; i <= 9; i++) m.geo(cil(r * 1.35, r * 1.35, .22, 10), LATAO_E, i * 4.6 + y, y, z, 0, 0, PI / 2); }
    for (const [x, y0, y1, r, c] of [[-4.1, 5.9, 7.35, .14, COBRE], [2.2, 5.9, 7.35, .17, COBRE], [5.6, 0, 7.35, .2, COBRE_E], [-5.7, 0, 8, .13, LATAO_E]]) m.vara(V(x, y0, ZP - .3), V(x, y1, -1.9), r, c);
  });
  // engrenagens grandes e escuras na parede do fundo
  const fundo = [[-9.5, 3.2, 2.6, 22], [-13.9, 5.6, 2.3, 20], [-6.7, 6.4, 1.5, 14], [8.4, 4.4, 2.4, 20], [12.4, 2.3, 2, 18]].map(([x, y, r, n], i) => { const q = giro(x, y, -4.2, m => engrenagem(m, r, n, .3, 0x4a321e, 0x5a3d22)); q.userData.v = (i % 2 ? -1 : 1) * .32 / r; return q; });
  const lamp = (x, y) => { const g = new THREE.Group(); g.position.set(x, y, ZP + .08); frente.add(g); malha(m => m.geo(cil(.15, .17, .12, 10), LATAO_E, 0, 0, 0, PI / 2), g); const b = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), new THREE.MeshBasicMaterial({ color: 0x4fd06a })); b.position.z = .08; g.add(b); return b.material; };
  const mostrador = (x, y, r) => { const g = new THREE.Group(); g.position.set(x, y, ZP + .05); frente.add(g); malha(m => { m.geo(cil(r, r, .2, 22), LATAO, 0, 0, 0, PI / 2); m.geo(cil(r * .85, r * .85, .05, 22), OSSO, 0, 0, .1, PI / 2); for (let i = 0; i <= 8; i++) { const w = PI * 1.25 - i / 8 * PI * 1.5; m.vara(V(C(w) * r * .62, S(w) * r * .62, .135), V(C(w) * r * .78, S(w) * r * .78, .135), r * .025, i > 5 ? 0xb3261e : 0x3a281d); } }, g); const p = new THREE.Group(); p.position.z = .15; g.add(p); malha(m => { m.vara(V(-r * .15, 0, 0), V(r * .62, 0, 0), r * .045, 0x8f1f16, r * .015); m.geo(cil(r * .09, r * .09, .05, 9), LATAO_E, 0, 0, 0, PI / 2); }, p); return a => { p.rotation.z = PI * 1.25 - lim(a, 0, 1) * PI * 1.5; }; };

  // as quatro máquinas que quebram: medidor, válvula, engrenagens e caixa de lâmpadas
  const EST = [-3.35, -1.15, 1.35, 3.55], luzes = [lamp(-3.35, 1.75), lamp(-1.15, 1.75), lamp(1.35, 1.75), lamp(3.55, 1.75)];
  const agulha = mostrador(EST[0], 3.3, .82), pq = [mostrador(-3.95, 5.35, .42), mostrador(-2.85, 5.35, .42), mostrador(3.6, 5.55, .5)];
  malha(m => { const x = EST[1]; m.vara(V(x, .95, ZP + .3), V(x, 5.1, ZP + .3), .2, COBRE); m.vara(V(x, 5.1, ZP + .3), V(-.1, 5.6, ZP + .3), .2, COBRE); m.vara(V(-.1, 5.6, ZP + .3), V(-.1, 6.9, ZP + .1), .2, COBRE); for (const y of [2.3, 3.9, 4.9]) m.geo(cil(.29, .29, .16, 10), LATAO_E, x, y, ZP + .3); m.geo(new THREE.IcosahedronGeometry(.36, 1), LATAO, x, 3.1, ZP + .3); m.vara(V(x, 3.1, ZP + .3), V(x, 3.1, ZP + .85), .07, FERRO); }, frente);
  const volante = giro(EST[1], 3.1, ZP + .85, m => { m.geo(new THREE.TorusGeometry(.5, .07, 7, 20), 0xa8321f, 0, 0, 0); for (let i = 0; i < 4; i++) m.vara(V(0, 0, 0), V(C(i * PI / 2) * .48, S(i * PI / 2) * .48, 0), .05, 0xa8321f); m.geo(cil(.12, .12, .14, 9), LATAO, 0, 0, 0, PI / 2); }, frente);
  malha(m => m.geo(cil(1.42, 1.42, .06, 26), NOGUEIRA_E, 1.35, 3.75, ZP + .02, PI / 2), frente);
  const rodas = [[1.05, 3.45, .72, 14, LATAO, 1], [2.02, 4.18, .46, 9, COBRE, -14 / 9], [1.45, 4.62, .38, 8, FERRO_C, 0]].map(([x, y, r, n, c, v], i) => { const q = giro(x, y, ZP + .2 + i * .02, m => engrenagem(m, r, n, .16, c), frente); q.userData = { v: v || 14 / 8 * -1, f: i ? .2 : 0 }; return q; });
  malha(m => { m.caixa(EST[3], 2.35, ZP, 1.7, 1.25, .42, FERRO); m.caixa(EST[3], 2.28, ZP + .05, 1.82, .12, .5, LATAO_E); m.caixa(EST[3], 3.55, ZP + .05, 1.82, .12, .5, LATAO_E); m.caixa(EST[3], 2.55, ZP + .2, .5, .34, .06, PRETO); for (let i = -1; i <= 1; i++) m.geo(cil(.15, .18, .16, 10), LATAO, EST[3] + i * .52, 3.74, ZP + .1); }, frente);
  const bulbos = [-1, 0, 1].map(i => { const q = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 10).scale(1, 1.3, 1), new THREE.MeshBasicMaterial({ color: 0xffc860 })); q.position.set(EST[3] + i * .52, 4.05, ZP + .1); frente.add(q); return q.material; });
  const claro = new THREE.PointLight(0xffb04a, 0, 9, 1.3); claro.position.set(EST[3], 4.2, ZP + 1.2); cena.add(claro);

  const H = velho(); H.g.scale.setScalar(1.08); H.g.position.set(-2, 0, -.15); cena.add(H.g);
  const sol = new THREE.DirectionalLight(0xffd9a0, 3); sol.position.set(-5, 10, 9); sol.target.position.set(0, 2.5, 0); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -.0015; sol.shadow.normalBias = .03; Object.assign(sol.shadow.camera, { left: -7, right: 7, top: 6.5, bottom: -5, near: 1, far: 30 }); const brasa = new THREE.PointLight(0xff7a2a, 26, 14, 1.5); brasa.position.set(-6, 2, 2.5); cena.add(sol, sol.target, brasa, new THREE.HemisphereLight(0xffe6c4, 0x3a2418, 1.15));
  const bola = new THREE.IcosahedronGeometry(1, 1), vapor = Array.from({ length: 10 }, (_, i) => { const q = new THREE.Mesh(bola, new THREE.MeshLambertMaterial({ color: 0xf1ece2, transparent: true, depthWrite: false })); q.userData.f = i / 10; q.visible = false; cena.add(q); return q; });
  const NF = 26, fp = new Float32Array(NF * 3).fill(-99), fv = Array.from({ length: NF }, () => [0, 0, 0, 0]), fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fp, 3)); const faiscas = new THREE.Points(fg, new THREE.PointsMaterial({ color: 0xffd070, size: .09, transparent: true })); faiscas.frustumCulled = false; cena.add(faiscas); let fi = 0;
  const solta = (x, y, z, n) => { for (let i = 0; i < n; i++) { const k = fi++ % NF; fp.set([x, y, z], k * 3); fv[k] = [(Math.random() - .5) * 3.4, 1 + Math.random() * 2.6, Math.random() * 2.2, .7]; } };

  /* roteiro: uma máquina quebra, ele anda até lá, conserta, a luz fica verde e outra quebra */
  const LADO = [1, 1, -1, -1], ALVO = [V(EST[0] + .55, 3.1, ZP + .35), V(EST[1], 3.1, ZP + .95), V(1.35, 3.3, ZP + .45), V(EST[3] - .25, 2.85, ZP + .4)], ANDA = 2.4, MEXE = 7.2, OLHA = 1.4, CICLO = ANDA + MEXE + OLHA;
  const lugar = i => EST[i] + LADO[i] * (i === 2 ? 1.45 : 1.3), alvo = V(), am = [V(), V()], quer = [V(), V()], giraV = { a: 0 }; let ang = 0, rodaA = 0, bateu = 0, t0 = -1, golpe = 0;
  function anda(t, dt, ja) {
    const n = Math.floor(t / CICLO), i = n % 4, de = n ? (n - 1) % 4 : 1, c = t - n * CICLO, e = macio(lim(c / ANDA, 0, 1)), x0 = n ? lugar(de) : -.2, x = x0 + (lugar(i) - x0) * e, andando = c < ANDA, f = lim((c - ANDA) / MEXE, 0, 1), feito = c > ANDA + MEXE, mexe = !andando && !feito, k = ja ? 1 : 1 - Math.exp(-dt * 7);
    const dir = andando ? Math.sign(lugar(i) - x0) || 1 : -LADO[i], alvoG = feito ? -LADO[i] * .35 : dir * (andando ? 1.25 : i === 1 ? 1.25 : .98); ang += (alvoG - ang) * k; H.g.position.x = x; H.g.rotation.y = ang; const p = c * 7.5, bal = andando ? S(p) : 0;
    H.g.position.y = andando ? Math.abs(S(p)) * .07 : 0; H.pes.forEach((q, j) => { const w = p + j * PI; q.position.z = andando ? S(w) * .36 : 0; q.position.y = andando ? Math.max(0, C(w)) * .18 : 0; });
    const incl = feito ? -.02 : andando ? .16 : .2 + S(t * 1.3) * .02; H.tronco.rotation.x += (incl - H.tronco.rotation.x) * k; H.tronco.rotation.z = bal * .03; H.tronco.scale.y = 1 + S(t * 2) * .006; const inspeciona = i === 3 && mexe && f < .5;
    H.cabeca.rotation.x += ((inspeciona ? .02 : feito ? .05 : andando ? -.1 : .06 + S(t * .9) * .05) - H.cabeca.rotation.x) * k; H.cabeca.rotation.y += ((feito ? S(c * 9) * .12 : mexe ? dir * -.12 + S(t * .7) * .1 : 0) - H.cabeca.rotation.y) * k; H.g.updateMatrixWorld(true);
    // mãos: a direita leva a chave inglesa, a esquerda ajuda (ou mostra a pecinha)
    quer[0].set(-.72, .05, .32 - bal * .35); quer[1].set(.8, .05, .35 + bal * .35); let forca = 0;
    if (mexe) {
      const A = alvo.copy(ALVO[i]); if (i === 0) { const w = S(c * 3.2); forca = w; quer[1].copy(H.tronco.worldToLocal(V(A.x + .2, A.y - .35 + w * .16, A.z + .35))); quer[0].copy(H.tronco.worldToLocal(V(A.x - .1, A.y + .5, A.z + .1))); }
      if (i === 1) { const w = -c * 1.7; giraV.a = w; [0, 1].forEach(j => { const q = S(w) * .32 * (j ? 1 : -1); quer[j].copy(H.tronco.worldToLocal(V(A.x + .28 + (j ? .06 : 0), A.y + q, A.z + (j ? .3 : 0)))); }); }
      if (i === 2) { golpe = (c * 1.45) % 1; const u = golpe < .6 ? macio(golpe / .6) : 1 - (golpe - .6) / .16; const h = Math.max(0, u); quer[1].copy(H.tronco.worldToLocal(V(A.x - .1 - h * .45, A.y + .1 + h * 1, A.z + .55 + h * .25))); quer[0].copy(H.tronco.worldToLocal(V(A.x - .2, A.y - .65, A.z + .1))); const nb = Math.floor(c * 1.45 + .24); if (nb !== bateu && !ja) { bateu = nb; solta(A.x + .1, A.y + .1, A.z + .1, 7); } }
      if (i === 3) { if (inspeciona) { quer[0].set(-.12 + S(t * 1.1) * .06, 1.72 + S(t * .8) * .04, 1.12); quer[1].set(.72, .1, -.15); } else { quer[0].copy(H.tronco.worldToLocal(V(A.x, A.y, A.z + .15 - S(c * 4) * .06))); quer[1].copy(H.tronco.worldToLocal(V(A.x - .25, A.y + .55, A.z + .3))); } }
    } else if (feito) { quer[1].set(.95, 2.05 + S(c * 10) * .1, .55); quer[0].set(-.55, .05, .45); }
    [0, 1].forEach(j => { am[j].lerp(quer[j], ja ? 1 : 1 - Math.exp(-dt * (i === 2 && mexe ? 22 : 9))); H.alcanca(H.bracos[j], am[j]); }); H.chave.visible = !(i === 3 && mexe) && !(i === 1 && mexe); H.chave.rotation.set(i === 2 && mexe ? .5 : forca * .35, 0, 0); H.ficha.visible = i === 3 && (andando || inspeciona || (mexe && f < .92));
    // máquinas: a da vez está quebrada até o fim do conserto
    const mal = j => j === i && !feito; luzes.forEach((q, j) => q.color.setHex(mal(j) ? (S(t * 9) > 0 ? 0xff3a22 : 0x5a130c) : 0x55d873)); agulha(mal(0) ? .84 + S(t * 23) * .1 * (1 - f * .7) - f * .3 : .45 + S(t * .8) * .04); pq.forEach((q, j) => q(.4 + S(t * (.5 + j * .2) + j * 2) * .16));
    volante.rotation.z = giraV.a; const v = mal(2) ? 0 : 1; rodaA += dt * v * .9; const trava = mal(2) ? S(t * 26) * .025 + (golpe > .74 ? .05 : 0) : 0; rodas.forEach(q => { q.rotation.z = (rodaA + trava) * q.userData.v + q.userData.f; }); fundo.forEach(q => { q.rotation.z += dt * q.userData.v; });
    const acesa = mal(3) ? (f > .5 ? .35 : .05) + (hz(Math.floor(t * 14)) > .72 ? .5 : 0) : 1; bulbos.forEach((q, j) => q.color.setRGB(.25 + .75 * acesa, .17 + .62 * acesa, .1 + .26 * acesa)); claro.intensity = acesa * 16; brasa.intensity = 24 + S(t * 7) * 2 + S(t * 11.3) * 2;
    const vaza = mal(1) ? 1 - f * .75 : 0; vapor.forEach((q, j) => { const w = (q.userData.f + t * .8) % 1, topo = j > 7; if (topo) { const y = (w + j * .3) % 1; q.visible = true; q.position.set(5.6 + S(y * 5) * .15, 7.6 + y * 1.6, -1.7); q.scale.setScalar(.12 + y * .34); q.material.opacity = S(y * PI) * .22; return; } q.visible = vaza > .03; q.position.set(EST[1] - .25 - w * 1.3, 3.95 + w * .85, ZP + .55 + w * .3); q.scale.setScalar(.08 + w * .34); q.material.opacity = (1 - w) * .6 * vaza; });
    for (let j = 0; j < NF; j++) { const q = fv[j]; if (q[3] <= 0) { fp[j * 3 + 1] = -99; continue; } q[3] -= dt; q[1] -= dt * 9; for (let a = 0; a < 3; a++) fp[j * 3 + a] += q[a] * dt; } fg.attributes.position.needsUpdate = true;
  }
  return { nome: 'Velho inventor em 3D consertando as máquinas de um painel a vapor', larg: 10.6, alt: 8.3, camera(c, D) { c.position.set(0, 3.35 + D * .06, D); c.lookAt(0, 3.35, 0); }, pose(t) { anda(t, 0, true); }, anda(t, dt) { anda(t, dt, !dt); }, desenha(R, c, so) { cena.children.forEach(q => { if (so && q !== frente && q !== H.g && !q.isLight) { q.userData.v0 = q.visible; q.visible = false; } }); R.render(cena, c); if (so) cena.children.forEach(q => { if ('v0' in q.userData) { q.visible = q.userData.v0; delete q.userData.v0; } }); } };
}

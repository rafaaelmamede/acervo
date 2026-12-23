/* Barco de pesca da capa em 3D (three.js, licença MIT: github.com/mrdoob/three.js).
 * - Tudo é feito em código, com formas simples e faces lisas: não há modelos externos.
 * - O céu e o mar são os da própria capa (CSS); aqui ficam o barco, o reflexo e a espuma. O nível da água é y = 0.
 * - De noite (classe .night na capa) as janelas e as lanternas acendem.
 * - Para de desenhar fora da tela, com a aba escondida e com "menos movimento" (aí fica parado).
 */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

const PI = Math.PI, lim = (v, a, b) => Math.max(a, Math.min(b, v)), V = (x, y, z) => new THREE.Vector3(x, y, z);
const hz = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const VINHO = 0x7c2a2c, VINHO_E = 0x54201f, CREME = 0xe9dcc0, MADEIRA = 0xa9794c, MADEIRA_E = 0x6f4a30, FERRO = 0x39404e, PNEU = 0x23262e, CORDA = 0x5b4534;

/* junta tudo em uma malha só, com a cor em cada face (e uma variação leve, como pincelada) */
export function monte() {
  const p = [], c = [], C = new THREE.Color(); let n = 0;
  const tri = (a, b, d, cor, v = .1) => { C.setHex(cor).multiplyScalar(1 - v / 2 + hz(n++) * v); for (const q of [a, b, d]) { p.push(q.x, q.y, q.z); c.push(C.r, C.g, C.b); } };
  const quad = (a, b, d, e, cor, v) => { tri(a, b, d, cor, v); tri(a, d, e, cor, v); };
  const geo = (g, cor, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    g = g.index ? g.toNonIndexed() : g; g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z)); const a = g.attributes.position;
    for (let i = 0; i < a.count; i += 3) tri(V().fromBufferAttribute(a, i), V().fromBufferAttribute(a, i + 1), V().fromBufferAttribute(a, i + 2), cor);
  };
  const caixa = (x, y, z, l, h, f, cor, topo = 1, ry = 0) => { const g = new THREE.BoxGeometry(l, h, f), a = g.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > 0) { a.setX(i, a.getX(i) * topo); a.setZ(i, a.getZ(i) * topo); } geo(g, cor, x, y + h / 2, z, 0, ry); }; // y = base; topo < 1 afina em cima
  const vara = (a, b, r, cor, r2 = r) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r2, r, d.length(), r < .04 ? 4 : 7); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); geo(g, cor, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); };
  const cabo = (a, b, cai = .25) => { let q = a; for (let i = 1; i <= 5; i++) { const t = i / 5, w = a.clone().lerp(b, t); w.y -= Math.sin(t * PI) * cai; vara(q, w, .022, CORDA); q = w; } };
  const fim = () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g; };
  return { tri, quad, geo, caixa, vara, cabo, fim };
}

/* casco: t vai da popa (0) à proa (1); a proa aponta para +x */
const larg = t => 1.95 * (1 - Math.pow(Math.max(0, (t - .42) / .58), 2.3)) * (.8 + .2 * Math.min(1, t / .25)) + .03;
const borda = t => 1.28 + 1.05 * Math.pow(Math.max(0, (t - .45) / .55), 1.8) + .22 * Math.pow(1 - t, 3);
const noX = (t, y) => -4.8 + 9.2 * t + (y - .2) * .42 * Math.pow(t, 5) - (1 - Math.min(1, t * 6)) * y * .1;
const conves = t => borda(t) - .5;
function casco(m) {
  const N = 14, L = t => { const b = borda(t), w = larg(t); return [[w, b], [w * .985, b - .24], [w * .93, .5], [w * .9, .24], [w * .5, -.9]]; }, cor = [MADEIRA, VINHO, CREME, VINHO_E];
  for (const s of [1, -1]) for (let i = 0; i < N; i++) {
    const a = L(i / N), b = L((i + 1) / N), P = (q, t) => V(noX(t, q[1]), q[1], q[0] * s);
    for (let k = 0; k < 4; k++) { const f = [P(a[k], i / N), P(a[k + 1], i / N), P(b[k + 1], (i + 1) / N), P(b[k], (i + 1) / N)]; if (s < 0) f.reverse(); m.quad(...f, cor[k], k === 1 ? .16 : .08); }
    const I = (t, y, d) => V(noX(t, y), y, Math.max(0, larg(t) - d) * s), t0 = i / N, t1 = (i + 1) / N, dentro = [[I(t0, borda(t0), 0), I(t1, borda(t1), 0), I(t1, borda(t1) + .03, .16), I(t0, borda(t0) + .03, .16), MADEIRA], [I(t0, borda(t0) + .03, .16), I(t1, borda(t1) + .03, .16), I(t1, conves(t1), .2), I(t0, conves(t0), .2), CREME], [I(t0, conves(t0), .2), I(t1, conves(t1), .2), V(noX(t1, conves(t1)), conves(t1), 0), V(noX(t0, conves(t0)), conves(t0), 0), 0x9a7452]];
    for (const [q, w, e, r, c] of dentro) s > 0 ? m.quad(q, w, e, r, c) : m.quad(r, e, w, q, c);
  }
  const e = L(0), P = (q, s) => V(noX(0, q[1]), q[1], q[0] * s); for (let k = 0; k < 4; k++) m.quad(P(e[k], -1), P(e[k + 1], -1), P(e[k + 1], 1), P(e[k], 1), cor[k]); // popa
}

function barco() {
  const m = monte(), luz = monte(), vid = monte(); casco(m); const cy = t => conves(t);
  // cabine: rodapé vinho, paredes creme, telhado com beiral
  const x0 = -1.75, y0 = cy(.35), H = 1.95; m.caixa(x0, y0, 0, 2.7, .62, 2.2, VINHO); m.caixa(x0, y0 + .6, 0, 2.6, H - .6, 2.1, CREME, .95); m.caixa(x0 + .1, y0 + H, 0, 3.25, .13, 2.65, VINHO_E); m.caixa(x0 + .05, y0 + H + .13, 0, 2.9, .16, 2.3, VINHO, .9);
  for (let i = -1; i <= 1; i++) { m.caixa(x0 + 1.27, y0 + 1.02, i * .64, .08, .66, .58, MADEIRA_E); vid.caixa(x0 + 1.3, y0 + 1.08, i * .64, .08, .54, .46, 0xffffff); }
  for (const s of [-1, 1]) {
    for (const x of [.55, -.12]) { m.caixa(x0 + x, y0 + 1.02, s * 1.02, .58, .66, .08, MADEIRA_E); vid.caixa(x0 + x, y0 + 1.08, s * 1.045, .46, .54, .08, 0xffffff); }
    m.caixa(x0 - .85, y0 + .05, s * 1.08, .6, 1.62, .08, MADEIRA); vid.caixa(x0 - .85, y0 + 1.1, s * 1.1, .34, .36, .08, 0xffffff); m.caixa(x0 - .64, y0 + .8, s * 1.14, .07, .07, .06, 0xd5a54a);
    // boia salva-vidas
    for (let i = 0; i < 8; i++) m.geo(new THREE.TorusGeometry(.27, .085, 5, 2, PI / 4), i % 2 ? 0xf3ead8 : 0xd9622b, x0 + .22, y0 + .5, s * 1.17, 0, 0, i * PI / 4);
    // pneus de defesa e as cordas que os seguram
    for (const t of [.12, .27, .42, .57]) { const x = noX(t, .8), z = s * (larg(t) + .1); m.geo(new THREE.TorusGeometry(.3, .125, 6, 11), PNEU, x, .74, z); m.vara(V(x, 1.02, z), V(x, borda(t) + .02, s * (larg(t) - .06)), .025, CORDA); }
    // corrimão da popa e balaústres da proa
    let q = null; for (const t of [0, .06, .12]) { const w = V(noX(t, 1.4) + .1, borda(t) + .55, s * (larg(t) - .1)); m.vara(V(w.x, borda(t), w.z), w, .035, FERRO); if (q) m.vara(q, w, .035, FERRO); q = w; }
    q = null; for (const t of [.74, .82, .9, .97]) { const w = V(noX(t, borda(t)), borda(t) + .5, s * Math.max(.05, larg(t) - .08)); m.vara(V(w.x, borda(t), w.z), w, .032, FERRO); if (q) m.vara(q, w, .032, FERRO); q = w; }
  }
  m.vara(V(noX(0, 1.4) + .1, borda(0) + .55, -larg(0) + .1), V(noX(0, 1.4) + .1, borda(0) + .55, larg(0) - .1), .035, FERRO);
  // em cima da cabine: chaminé, mastro com lanterna e radar, caixa
  const yt = y0 + H + .29; m.geo(new THREE.CylinderGeometry(.24, .29, .85, 9), VINHO, x0 - .85, yt + .4, .35); m.geo(new THREE.CylinderGeometry(.265, .27, .17, 9), CREME, x0 - .85, yt + .55, .35); m.geo(new THREE.CylinderGeometry(.27, .25, .1, 9), FERRO, x0 - .85, yt + .85, .35);
  m.caixa(x0 - .15, yt - .02, -.5, .7, .3, .5, MADEIRA); const topo = V(x0 + .5, yt + 2.15, 0); m.vara(V(x0 + .5, yt - .05, 0), topo, .07, MADEIRA_E, .045); m.vara(V(x0 + .5, yt + 1.45, -.62), V(x0 + .5, yt + 1.45, .62), .035, MADEIRA_E); m.caixa(x0 + .72, yt + .85, 0, .14, .13, .85, CREME); m.caixa(x0 + .58, yt + .8, 0, .3, .06, .2, FERRO);
  const lanterna = (x, y, z) => { m.geo(new THREE.ConeGeometry(.17, .14, 7), FERRO, x, y + .2, z); luz.geo(new THREE.CylinderGeometry(.09, .1, .2, 7), 0xffd27a, x, y + .04, z); m.geo(new THREE.CylinderGeometry(.12, .12, .05, 7), FERRO, x, y - .08, z); };
  lanterna(topo.x, topo.y + .08, 0); lanterna(x0 + 1.55, y0 + H - .22, -.85); lanterna(x0 + 1.55, y0 + H - .22, .85);
  // mastro da frente com pau de carga e cordas
  const xm = 1.75, ym = cy(.72), alto = V(xm, ym + 3.35, 0), ponta = V(xm - 1.9, ym + 2.75, -.75); m.vara(V(xm, ym, 0), alto, .1, MADEIRA_E, .06); m.vara(V(xm - .05, ym + .75, 0), ponta, .06, MADEIRA); m.cabo(alto, ponta, .05); m.cabo(alto, V(noX(.98, 2.2), borda(.98), 0), .18); m.cabo(alto, topo, .4);
  for (const s of [-1, 1]) m.cabo(alto, V(xm - .5, borda(.66), s * (larg(.66) - .05)), .03); m.vara(ponta, V(ponta.x, ponta.y - .75, ponta.z), .02, CORDA); m.geo(new THREE.TorusGeometry(.09, .03, 4, 7, PI * 1.4), FERRO, ponta.x, ponta.y - .83, ponta.z);
  // convés: caixotes, barril, rede e guincho
  const cx = (x, z, l, h, f, c, r) => { const y = cy(lim((x + 4.8) / 9.2, 0, 1)); m.caixa(x, y, z, l, h, f, c, 1, r); m.caixa(x, y + h - .09, z, l + .06, .09, f + .06, MADEIRA_E, 1, r); };
  cx(.45, -.85, .85, .5, .62, MADEIRA, .1); cx(.55, .8, .75, .62, .75, 0x5d7f86, -.12); m.caixa(.42, cy(.57) + .5, -.85, .6, .36, .5, 0xc98b4a, 1, -.2); cx(1.2, -.75, .5, .4, .55, 0x5d7f86, .25);
  m.geo(new THREE.CylinderGeometry(.27, .27, .68, 9), MADEIRA, 1.2, cy(.66) + .34, .72); for (const y of [.14, .54]) m.geo(new THREE.CylinderGeometry(.285, .285, .06, 9), FERRO, 1.2, cy(.66) + y, .72);
  const rede = new THREE.IcosahedronGeometry(.55, 1); rede.scale(1.15, .5, .85); m.geo(rede, 0xc7743a, -3.95, cy(.1) + .2, -.55); for (let i = 0; i < 4; i++) m.geo(new THREE.IcosahedronGeometry(.12, 0), i % 2 ? 0xf3ead8 : 0xd9622b, -4 + i * .22, cy(.1) + .48 - Math.abs(i - 1.5) * .06, -.55 + hz(i) * .5 - .2);
  m.geo(new THREE.CylinderGeometry(.2, .2, .7, 8), FERRO, 2.65, cy(.8) + .3, 0, PI / 2); for (const s of [-1, 1]) m.caixa(2.65, cy(.8), s * .4, .35, .5, .08, FERRO, .6);
  return { m: m.fim(), luz: luz.fim(), vid: vid.fim(), fumo: V(x0 - .85, yt + .95, .35), topo };
}

/* espuma em volta do casco, na altura da água */
function espuma(d0, d1, sem) {
  const p = [], N = 34, at = (i, d) => { const s = i < N ? 1 : -1, k = i % N, t = s > 0 ? k / N : 1 - k / N, r = d * (.7 + hz(i * 3.1 + sem) * .75) * (1.25 - t * .5), w = larg(t) * .9; return [noX(t, 0) + (t < .06 ? -r * 1.6 : t > .97 ? r * .5 : 0), s * (w + r)]; };
  for (let i = 0; i < N * 2; i++) { const j = (i + 1) % (N * 2), a = at(i, d0), b = at(j, d0), c = at(j, d1), d = at(i, d1); for (const q of [a, b, c, a, c, d]) p.push(q[0], 0, q[1]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return g;
}

export function criaBarco(slot, { falhou } = {}) {
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches, capa = slot.closest('.hero');
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }), cv = R.domElement; cv.className = 'barco-cv'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Barco de pesca em 3D balançando no mar');
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.localClippingEnabled = true;
  const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 1, 80), agua = new THREE.Plane(V(0, 1, 0), .02);
  const g = barco(), giro = new THREE.Group(), nau = new THREE.Group(); giro.add(nau); cena.add(giro);
  const casca = new THREE.Mesh(g.m, new THREE.MeshLambertMaterial({ vertexColors: true, clippingPlanes: [agua], side: THREE.DoubleSide })); casca.castShadow = casca.receiveShadow = true;
  const vidro = new THREE.MeshBasicMaterial({ color: 0x33506b }), lume = new THREE.MeshBasicMaterial({ color: 0xffd27a }); nau.add(casca, new THREE.Mesh(g.vid, vidro), new THREE.Mesh(g.luz, lume));

  // bandeirinha na popa
  const pano = new THREE.PlaneGeometry(.85, .5, 6, 1); pano.translate(.425, 0, 0); const base = pano.attributes.position.array.slice(), flam = new THREE.Mesh(pano, new THREE.MeshLambertMaterial({ color: 0xd5a54a, side: THREE.DoubleSide })), mastro = new THREE.Mesh(new THREE.CylinderGeometry(.025, .03, 1.5, 5), new THREE.MeshLambertMaterial({ color: MADEIRA_E })); mastro.position.set(-4.72, 2.35, 0); flam.position.set(-4.72, 2.8, 0); flam.rotation.y = PI - .5; nau.add(mastro, flam);

  // reflexo: o mesmo barco de cabeça para baixo, ondulando e sumindo com a distância
  const tempo = { value: 0 }, espelho = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, color: 0x8fa9b4 });
  espelho.onBeforeCompile = s => { s.uniforms.uT = tempo; s.vertexShader = 'uniform float uT;varying float vF;\n' + s.vertexShader.replace('#include <project_vertex>', 'vec4 mundo=modelMatrix*vec4(transformed,1.);vF=mundo.y;mundo.x+=sin(mundo.y*7.+uT*2.)*.07*min(1.,-mundo.y);vec4 mvPosition=viewMatrix*mundo;gl_Position=projectionMatrix*mvPosition;'); s.fragmentShader = 'varying float vF;\n' + s.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\nif(vF>-.02)discard;gl_FragColor.a=.4*smoothstep(-3.6,0.,vF);'); };
  const refl = new THREE.Mesh(g.m, espelho); refl.renderOrder = -1; const reflG = new THREE.Group(); reflG.scale.y = -1; reflG.add(refl); giro.add(reflG);

  // água mais clara em volta do barco, espuma e riscos que passam
  const N = 40, dp = [], dc = []; for (let i = 0; i < N; i++) for (const [r, a] of [[0, 0], [1, i], [1, i + 1]]) { dp.push(Math.cos(a / N * 2 * PI) * r * 5.7, -.03, Math.sin(a / N * 2 * PI) * r * 8); dc.push(1, 1, 1, r ? 0 : .42); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3)); dg.setAttribute('color', new THREE.Float32BufferAttribute(dc, 4)); const claro = new THREE.Mesh(dg, new THREE.MeshBasicMaterial({ color: 0x3f8d92, vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide })); claro.renderOrder = -2; cena.add(claro); // não gira com o barco, para nunca encostar na borda da tela
  const esp = [[-.12, .17, 1, .9], [.3, .4, 5, .4]].map(([a, b, s, o]) => { const e = new THREE.Mesh(espuma(a, b, s), new THREE.MeshBasicMaterial({ color: 0xf3efe0, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide })); giro.add(e); return e; });
  const riscos = Array.from({ length: 16 }, (_, i) => { const l = .25 + hz(i) * .5, q = new THREE.Mesh(new THREE.CircleGeometry(1, 6), new THREE.MeshBasicMaterial({ color: 0xf3efe0, transparent: true, depthWrite: false })); q.rotation.x = -PI / 2; q.scale.set(l, .045 + hz(i + 40) * .05, 1); q.userData = { f: hz(i + 9), z: (i % 2 ? 1 : -1) * (2.3 + hz(i + 70) * 1.6) }; giro.add(q); return q; });
  const fumo = Array.from({ length: 6 }, (_, i) => { const q = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ color: 0xd8d4cc, transparent: true, flatShading: true, depthWrite: false })); q.userData.f = i / 6; nau.add(q); return q; });

  const ceu = new THREE.HemisphereLight(0xffffff, 0x5a7080, 2), sol = new THREE.DirectionalLight(0xffe0b0, 2.8); sol.position.set(7, 8, 6); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -.001; sol.shadow.normalBias = .03; Object.assign(sol.shadow.camera, { left: -6.5, right: 6.5, top: 6, bottom: -5, near: 1, far: 26 }); const lamp = new THREE.PointLight(0xffb65a, 0, 9, 1.4); lamp.position.set(.1, 2.6, 0); nau.add(lamp); cena.add(ceu, sol);

  let W = 0, H = 0, quadro = 0, antes = 0, t = 3, noite = -1, naTela = true, vivo = true, gira = 0, giraA = 0, dedo = null;
  const roda = () => vivo && naTela && !document.hidden && W > 0 && !document.documentElement.dataset.tema, pede = () => { if (!quadro && roda()) quadro = requestAnimationFrame(anda); };
  function arruma() { W = slot.clientWidth; H = slot.clientHeight; if (!W || !H) return; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); pede(); }
  function anda(agora) {
    quadro = 0; if (!roda()) return; const parado = calmo(); if (!parado && agora - antes < 30) { pede(); return; }
    const dt = lim((agora - antes) / 1000, 0, .1), S = Math.sin; antes = agora; if (!parado) t += dt; tempo.value = t;
    const n = capa?.classList.contains('night') ? 1 : 0; if (noite < 0 || parado) noite = n; else noite += (n - noite) * Math.min(1, dt * 2);
    ceu.intensity = 2 - noite * 1.15; ceu.color.setHex(noite > .5 ? 0xaebfe6 : 0xffffff); sol.intensity = 2.8 - noite * 1.7; sol.color.setHex(noite > .5 ? 0xb9c8f0 : 0xffe0b0); lamp.intensity = noite * (26 + S(t * 9) * 1.5); vidro.color.setHex(0x33506b).lerp(new THREE.Color(0xffc56a), noite); lume.color.setHex(0xe8b45e).lerp(new THREE.Color(0xffe2a0), noite); espelho.color.setHex(noite > .5 ? 0x55647a : 0x8fa9b4); claro.material.color.setHex(noite > .5 ? 0x2f6470 : 0x3f8d92);
    // balanço do mar
    nau.position.y = S(t * 1.1) * .07; nau.rotation.set(S(t * .9 + 1) * .035, 0, S(t * .75) * .025); reflG.position.y = -nau.position.y * .4; esp.forEach((e, i) => { const k = 1 + S(t * 1.3 + i * 2) * .018; e.scale.set(k, 1, 1 + S(t * 1.3 + i * 2) * .05); });
    if (!dedo) giraA *= Math.exp(-dt * .7); gira += (giraA - gira) * Math.min(1, dt * 8 || 1); giro.rotation.y = PI + .52 + gira + S(t * .23) * .05;
    const a = pano.attributes.position; for (let i = 0; i < a.count; i++) { const x = base[i * 3]; a.setZ(i, S(x * 6 - t * 5) * .1 * x); a.setY(i, base[i * 3 + 1] * (1 - x * .55)); } a.needsUpdate = true; pano.computeVertexNormals();
    riscos.forEach(q => { const f = (q.userData.f + t * .035) % 1; q.position.set(6 - f * 12, .01, q.userData.z); q.material.opacity = S(f * PI) * .5; });
    fumo.forEach(q => { const f = (q.userData.f + t * .16) % 1; q.position.set(g.fumo.x - f * 1.1, g.fumo.y + f * 1.7, g.fumo.z + S(f * 5) * .1); q.scale.setScalar(.1 + f * .26); q.material.opacity = (1 - f) * .55 * Math.min(1, f * 8); });
    const largo = lim(W / H, .8, 1.4), D = 23.5 / Math.min(1, largo / 1.08); cam.position.set(0, 1.55 + D * .2, D); cam.lookAt(0, 1.55, 0); R.render(cena, cam); if (!parado) pede();
  }
  cv.addEventListener('pointerdown', e => { if (e.button) return; dedo = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (_) { } cv.classList.add('pega'); });
  cv.addEventListener('pointermove', e => { if (dedo === null) return; giraA += (e.clientX - dedo) * .01; dedo = e.clientX; pede(); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { dedo = null; cv.classList.remove('pega'); });
  // o aparelho pode interromper o 3D (comum no celular em segundo plano): espera voltar; se não voltar, entra a pintura
  let espera = 0; cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vivo = false; espera = setTimeout(() => { if (document.hidden) { document.addEventListener('visibilitychange', () => { espera = setTimeout(desiste, 4000); }, { once: true }); return; } desiste(); }, 4000); });
  const desiste = () => { if (vivo) return; cv.remove(); falhou?.(); };
  cv.addEventListener('webglcontextrestored', () => { clearTimeout(espera); vivo = true; antes = performance.now(); pede(); });
  document.addEventListener('visibilitychange', () => { antes = performance.now(); pede(); });
  new ResizeObserver(arruma).observe(slot); new IntersectionObserver(es => { naTela = es[es.length - 1].isIntersecting; antes = performance.now(); pede(); }).observe(slot); new MutationObserver(pede).observe(capa, { attributes: true, attributeFilter: ['class'] });
  slot.append(cv); arruma(); return { volta() { antes = performance.now(); arruma(); } };
}

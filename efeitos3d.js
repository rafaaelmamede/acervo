/* O que o jogo acrescenta à Casa em 3D: efeitos das poções, presentes dos aventureiros, canteiro, chuva, pesca e ajudantes.
 * Só é baixado na página Casa. A casa (casa3d.js) chama anda() a cada quadro; o jogo (missoes.js) manda o que mostrar.
 * Efeito novo: acrescentar em EFEITOS, com { ini(g), anda(g, u, t) } (u: segundos desde o começo; dura DURA). Tudo o que estiver em g some no fim.
 */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
import { FERR, malha, monta, mexe, descarta, ALTURA } from './criaturas3d.js?v=63';

const { P, bola, vara, tubo, tom, luz, hz, S, lerp } = FERR, PI = Math.PI, C = Math.cos, lim = (v, a, b) => Math.max(a, Math.min(b, v)), DURA = 10;
const suave = k => { k = lim(k, 0, 1); return k * k * (3 - 2 * k); };
const caixa = (x0, y0, z0, x1, y1, z1, c) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) P(x, y, z, c); };
const CORES = [0xff6a5a, 0xffb347, 0xf6e27a, 0x7fd68a, 0x58c4ff, 0xb79cf5];

/* ---------- modelos (base em y = 0) ---------- */
const MODELOS = {
  cavalo() { const M = tom(0x8a5a34), K = 0x3a2418; bola(0, 13, 0, 4.5, 5, 9, M); for (const x of [-3, 3]) for (const z of [-6, 6]) { vara([x, 10, z], [x, 2, z], 1.6, 1.2, M); caixa(x - 1, 0, z - 1, x + 1, 1, z + 1, K); } vara([0, 15, 7], [0, 24, 12], 3, 2.4, M); bola(0, 25, 14, 2.4, 2.6, 4.6, M); for (let k = 0; k < 11; k++) bola(0, 16 + k, 5 + k * .5, 1, 1.4, 1.6, K); vara([0, 15, -9], [0, 6, -12], 1.4, .8, K); for (const s of [-1, 1]) { P(s * 2, 26, 15, 0x17141c); vara([s * 1.5, 27, 12], [s * 2, 30, 12], .8, .6, M); } caixa(-4, 17, -3, 4, 18, 3, 0xa5302f); },
  ovelha() { const L = (x, y, z) => luz(0xf6f3ea, .86 + hz(x, y, z) * .18), K = 0x3a3440; bola(0, 9, 0, 6, 5.4, 7, L); for (const x of [-3, 3]) for (const z of [-4, 4]) caixa(x, 0, z, x + 1, 5, z + 1, K); bola(0, 11, 8, 3, 3.2, 3, tom(K)); bola(0, 14, 7, 3, 1.6, 2.4, L); for (const s of [-1, 1]) { P(s * 1.4, 12, 11, 0xffffff); vara([s * 3, 12, 7], [s * 5, 11, 7], .9, .7, K); } },
  mumia() { const F = (x, y, z) => luz(0xe6dcc0, (y % 3 ? 1 : .74) + hz(x, y, z) * .08); for (const s of [-1, 1]) vara([s * 2.4, 9, 0], [s * 2.4, 0, 0], 2, 1.9, F); bola(0, 14, 0, 5, 7, 3.6, F); bola(0, 25, 0, 4.6, 5, 4.4, F); for (const s of [-1, 1]) { vara([s * 5, 17, 0], [s * 4, 16, 11], 1.6, 1.4, F); P(s * 2, 25, 4, 0x2a1b18); P(s * 2, 26, 4, 0x7dff9a); } vara([4, 10, -2], [8, 3, -6], .8, .5, F); },
  roda() { const L = tom(0xd9a441, .2); for (let a = 0; a < 90; a++) { const g = a / 90 * PI * 2; for (let r = 5; r <= (a % 9 < 5 ? 11 : 9); r++) for (let z = -1; z <= 1; z++) P(C(g) * r, S(g) * r, z, L); } for (let k = 0; k < 6; k++) vara([0, 0, 0], [C(k * PI / 3) * 7, S(k * PI / 3) * 7, 0], 1, 1, tom(0xb5803a)); bola(0, 0, 0, 2.4, 2.4, 2, tom(0x8a5a34)); },
  balao() { bola(0, 26, 0, 10, 11, 10, (x, y, z) => luz(Math.floor((Math.atan2(z, x) + PI) / PI * 4) % 2 ? 0xc4552f : 0xf3e8d2, .92 + hz(x, y, z) * .1)); tubo(13, 16, t => 4 + t * 2, tom(0xd9a441)); for (const a of [-3, 3]) for (const b of [-3, 3]) vara([a, 5, b], [a * 1.3, 14, b * 1.3], .5, .5, 0x5a3a22); caixa(-4, 0, -4, 4, 5, 4, (x, y, z) => Math.abs(x) < 3 && Math.abs(z) < 3 && y > 1 ? null : luz(0x9a6a3a, y % 2 ? .85 : 1.05)); },
  raio() { const c = 0xfff06a; for (let z = -1; z <= 1; z++) { vara([4, 34, z], [-2, 20, z], 1.6, 1.8, c); vara([-2, 20, z], [4, 19, z], 1.8, 1.8, c); vara([4, 19, z], [-3, 0, z], 1.8, .6, c); } },
  agulha() { for (let x = -18; x <= 18; x++) { const w = 3.4 * (1 - Math.abs(x) / 18.5); for (let z = -4; z <= 4; z++) if (Math.abs(z) <= w) for (let y = 0; y < 2; y++) P(x, y, z, x > 0 ? 0xd9342b : 0xeef1f6); } bola(0, 1, 0, 2.4, 2.4, 2.4, tom(0xd9a441)); },
  runa() { bola(0, 8, 0, 5, 9, 3, (x, y, z) => luz(0x8b8fa0, .75 + hz(x, y, z) * .35)); for (const [x, y] of [[0, 4], [0, 5], [0, 6], [0, 7], [0, 8], [0, 9], [0, 10], [0, 11], [1, 10], [2, 9], [-1, 7], [-2, 6], [2, 12], [-2, 9]]) for (let z = 2; z <= 3; z++) P(x, y, z, 0x7dffd0); },
  pao() { bola(0, 6, 0, 13, 6, 6, (x, y, z) => luz(Math.abs(((x + 26) % 8) - 4) < 1 && y > 8 ? 0xf0d6a0 : 0xc98a45, .85 + hz(x, y, z) * .2)); },
  livro() { caixa(-5, 0, -4, 5, 0, 4, 0x632024); caixa(-5, 1, -4, 4, 2, 3, 0xf3e8d2); caixa(-5, 3, -4, 5, 3, 4, 0x632024); caixa(-1, 4, -1, 1, 4, 1, 0xd9a441); },
  caneca() { tubo(0, 7, () => 3.4, (x, y, z) => y > 5 && Math.hypot(x, z) < 2.4 ? 0x6b4226 : luz(0x3f7fb8, .9 + hz(x, y, z) * .14)); vara([4, 2, 0], [5, 4, 0], .7, .7, 0x3f7fb8); vara([5, 4, 0], [4, 6, 0], .7, .7, 0x3f7fb8); },
  foguete() { tubo(3, 13, t => 3.6 - t * .6, tom(0xeef1f6)); tubo(14, 19, t => 3 * (1 - t) + .3, tom(0xd9342b)); bola(0, 10, 3, 1.4, 1.4, .8, 0x58c4ff); for (let k = 0; k < 3; k++) { const a = k * 2.09 + PI / 2; vara([C(a) * 3, 6, S(a) * 3], [C(a) * 6, 0, S(a) * 6], 1, .8, tom(0xd9342b)); } bola(0, 1.6, 0, 1.6, 1.8, 1.6, 0xffb347); },
  planeta() { bola(0, 0, 0, 5.4, 5.4, 5.4, (x, y, z) => luz(y % 4 < 2 ? 0xe59a5a : 0xf0c98a, .9 + hz(x, y, z) * .12)); for (let a = 0; a < 130; a++) { const g = a / 130 * PI * 2; for (const r of [8, 9, 10]) P(C(g) * r, S(g) * r * .22, S(g) * r, r === 9 ? 0xb79cf5 : 0xd9c9ff); } },
  escudo() { for (let x = -8; x <= 8; x++) for (let y = -10; y <= 8; y++) { const l = 8 - Math.max(0, -y - 1) * .85; if (Math.abs(x) <= l) for (let z = 0; z < 2; z++) { const u = Math.abs(x), k = Math.abs(y); P(x, y, z, u >= l - 1.2 || y === 8 ? 0xc3ccd9 : u <= 3 * Math.max(0, 1 - k / 7.5) ** 2 || (!k && u < 6) ? 0xd9242b : tom(0x23304f)); } } },
  relogio() { caixa(-5, 0, -3, 5, 11, 3, tom(0x7d4f2d)); for (let k = 0; k < 6; k++) caixa(-6 + k, 12 + k, -3, 6 - k, 12 + k, 3, tom(0xc77b3f)); for (let a = 0; a < 40; a++) for (let r = 0; r <= 4; r++) P(C(a / 6.4) * r, 6 + S(a / 6.4) * r, 4, r === 4 ? 0xd9a441 : 0xf6f1e2); vara([0, 6, 5], [0, 9, 5], .4, .4, 0x25344f); vara([0, 6, 5], [2, 6, 5], .4, .4, 0x25344f); },
  bau() { const M = (x, y, z) => luz(0x8a5a34, (z % 3 ? .95 : .7) + hz(x, y >> 1, z) * .15), O = 0xe6b64e; caixa(-10, 0, -6, 10, 8, 6, (x, y, z) => Math.abs(x) > 8 || y === 8 ? O : y > 1 && Math.abs(x) < 8 && Math.abs(z) < 5 ? null : M(x, y, z)); for (let i = 0; i < 90; i++) bola(hz(i, 1) * 15 - 7.5, 7 + hz(i, 2) * 3, hz(i, 3) * 8 - 4, 1, .6, 1, i % 9 ? 0xffd75e : CORES[i % 6]); for (let a = 0; a <= 12; a++) { const g = a / 12 * PI * .5 + PI * .45; for (let x = -10; x <= 10; x++) P(x, 9 + S(g) * 8, -7 + C(g) * 5, Math.abs(x) > 8 ? O : M); } caixa(-1, 5, 7, 1, 8, 7, O); },
  navio() { bola(0, 5, 0, 9, 5, 5, (x, y, z) => Math.hypot(x / 9, (y - 5) / 5, z / 5) > .8 && y > 5 && (x * 3 + y) % 7 === 0 ? 0xd8f1ff : y < 4 ? 0x2f7fb5 : null); vara([-5, 5, 0], [5, 5, 0], 1.4, 1.4, tom(0x8a5a34)); vara([0, 5, 0], [0, 10, 0], .4, .4, 0x5a3a22); for (let y = 6; y <= 9; y++) for (let x = 1; x <= 5 - (y - 6); x++) P(x, y, 0, 0xf6f3ea); caixa(9, 4, -1, 12, 6, 1, 0xc98a45); caixa(-8, 0, -3, 8, 0, 3, tom(0x7a4a2c)); },
  idolo() { const O = tom(0xe6b64e, .2); caixa(-6, 0, -5, 6, 2, 5, tom(0x8b8fa0)); tubo(3, 13, t => 4.4 + S(t * PI) * 1.4, O); bola(0, 18, 0, 5, 5, 4.4, O); for (const s of [-1, 1]) { bola(s * 2, 19, 4, 1.2, 1.2, .8, 0x2fae7a); vara([s * 5, 11, 0], [s * 3, 7, 4], 1.2, 1.1, O); vara([s * 5, 18, 0], [s * 8, 22, 0], 1.2, .8, O); } caixa(-2, 15, 4, 2, 15, 5, 0x6b4226); },
  tabua() { caixa(-8, 0, -2, 8, 22, 1, (x, y, z) => Math.abs(x) + Math.max(0, y - 16) * 1.4 > 9 ? null : luz(0xb59d74, .8 + hz(x, y, z) * .26)); for (let l = 0; l < 5; l++) for (let x = -5; x <= 5; x++) if (hz(x, l, 7) < .55) { P(x, 4 + l * 3, 2, 0x7dffd0); if (hz(x, l, 8) < .4) P(x, 5 + l * 3, 2, 0x7dffd0); } },
  robo() { const L = tom(0xd2a03c), C = tom(0x7c606b); caixa(-3, 2, -2, 3, 7, 2, tom(0xd9ccb0)); caixa(-3, 3, -2, 3, 3, 2, 0x59434d); caixa(-5, 1, -6, 5, 9, -3, tom(0x3d2519)); for (let x = -8; x <= 8; x++) bola(x, 11, -5, 1, 1.8, 1.8, tom(0xb09a70)); for (const s of [-1, 1]) caixa(s * 2 - 1, 0, -2, s * 2, 1, 3, tom(0x3d2519)); caixa(-4, 7, -3, 4, 9, 3, tom(0x9c3a28)); caixa(-3, 10, -3, 3, 12, 3, 0x2b1b15); bola(1, 11, 4, 2, 2, 1, L); P(1, 11, 5, 0x35c8f5); tubo(13, 13, () => 6, C); tubo(14, 17, t => 4.6 - t * 1.8, C); bola(2, 15, 4, 1, 1, 1, 0xfff0b0); vara([0, 18, 0], [0, 20, 0], .6, .6, L); for (const s of [-1, 1]) for (let a = 0; a < 12; a++) P(s * 3 + Math.cos(a / 1.91) * 2, 20 + S(a / 1.91) * 2, 0, L); bola(-5, 4, 1, 2, 2, 2, L); vara([4, 7, 0], [5, 4, 1], .8, .8, 0x575058); },
  neon() { for (let a = 0; a < 90; a++) { const g = a / 90 * PI * 2, x = 16 * S(g) ** 3 * .55, y = (13 * C(g) - 5 * C(2 * g) - 2 * C(3 * g) - C(4 * g)) * .55; for (let z = 0; z < 2; z++) { P(x, y, z, 0xff4fa3); P(x * .6, y * .6, z, 0x3fe0ff); } } },
  estrela() { for (let x = -13; x <= 13; x++) for (let y = -13; y <= 13; y++) { const a = Math.atan2(x, y), r = Math.hypot(x, y), m = 6 + 7 * Math.max(0, C(a * 5)) ** 1.6; if (r <= m) for (let z = -2; z <= 2; z++) if (Math.abs(z) < 2 || r < m - 2.5) P(x, y, z, r < 4 ? 0xfff6cf : 0xffd75e); } },
  canteiro() { caixa(-20, 0, -5, 20, 4, 5, (x, y, z) => Math.abs(x) === 20 || Math.abs(z) === 5 || (x + 20) % 10 === 0 ? luz(0x9a6a3a, y % 2 ? .82 : 1) : y === 4 ? null : luz(0x5a3c2a, .8 + hz(x, y, z) * .35)); },
  cometa() { for (let i = 0; i < 26; i++) { const a = i * 2.4, h = 3 + i * .5, r = 6 * (1 - i / 30); bola(C(a) * r, h, S(a) * r, 2, .9, 2, luz(0x7fe8d0, .75 + hz(i, 1) * .4)); } vara([0, 0, 0], [0, 16, 0], .8, .6, 0x3f8a6a); for (let i = 0; i < 5; i++) P(hz(i, 4) * 10 - 5, 10 + hz(i, 5) * 8, hz(i, 6) * 10 - 5, 0xffffff); },
  trovao() { vara([0, 0, 0], [0, 15, 0], .8, .7, 0x3f7a35); for (const s of [-1, 1]) bola(s * 3, 6, 0, 3, .8, 1.6, tom(0x4f9a3f)); for (let k = 0; k < 7; k++) { const a = k * .9; bola(C(a) * 3, 18 + (k % 2), S(a) * 3, 2.6, 2.6, 2.6, luz(0x8a7bff, .8 + hz(k, 1) * .35)); } bola(0, 20, 0, 1.8, 1.8, 1.8, 0xf6e84a); },
  dragao() { bola(0, 7, 0, 8, 7, 8, (x, y, z) => luz(Math.floor((Math.atan2(z, x) + PI) * 3) % 2 ? 0x2f8a4a : 0x8fce6a, .86 + hz(x, y, z) * .2)); for (const s of [-1, 1]) { vara([s * 3, 13, 0], [s * 6, 19, 0], 1.6, .6, 0xe0453a); P(s * 3, 9, 8, 0xffd75e); P(s * 3, 8, 8, 0xffd75e); } for (let x = -3; x <= 3; x++) P(x, 5, 8, x % 2 ? 0xf6f3ea : 0x2a1b18); },
  boia() { bola(0, 0, 0, 2.4, 2.4, 2.4, (x, y) => y >= 0 ? 0xd9242b : 0xf6f3ea); P(0, 3, 0, 0x25344f); }
};
const BRILHAM = new Set(['raio', 'neon', 'estrela']);

/* ---------- presentes: onde cada um fica ---------- [modelo, x, y, z, giro, escala, flutua] */
export const PRESENTES = {
  isolda1: ['escudo', 54.5, 51, 28.2, 0, .5], isolda2: ['cavalo', 77, 54, 26, PI / 2, .24], vega1: ['foguete', 69, 54, 26, .3, .42], vega2: ['planeta', 86, 59, 27, 0, .42, 1],
  barto1: ['relogio', 63.2, 44, 28.5, 0, .36], barto2: ['balao', 104, 46, 88, 0, .42, 1], mare1: ['bau', 84, 24, 92.5, PI, .5], mare2: ['navio', 47, 32, 44, PI / 2, .42],
  nilo1: ['idolo', 100, 24, 92.5, PI, .5], nilo2: ['tabua', 72, 24, 92.5, PI, .5], pix1: ['robo', 124, 35, 43, -PI / 2, .45], pix2: ['neon', 124, 54, 49.5, -.6, .5, 1], final1: ['estrela', -14, 66, 122, .5, .24, 1]
};

export function criaExtras(K) { // K: o que a casa empresta (cena, mat, pos, bon, vis(), solta(), luzes, trajeto...)
  const { cena, solta } = K, claro = new THREE.MeshBasicMaterial({ vertexColors: true }), feitas = {}, geo = n => feitas[n] ||= malha(MODELOS[n]);
  const peca = (n, esc = .5, pai = cena) => { const m = new THREE.Mesh(geo(n), BRILHAM.has(n) ? claro : K.mat); m.scale.setScalar(esc); m.castShadow = m.receiveShadow = !BRILHAM.has(n); pai.add(m); return m; };
  const cor = i => CORES[((i % 6) + 6) % 6], az = (a, b) => a + Math.random() * (b - a), RUG = [82, 24, 63];
  const anel = (n, r, y, f) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2; f(RUG[0] + C(a) * r, y, RUG[2] + S(a) * r * .72, a, i); } };
  const chovePapel = (n = 2) => { for (let i = 0; i < n; i++) solta(az(56, 108), 58, az(44, 84), az(-5, 5), -3, az(-5, 5), 2.2, 1.3, cor(Math.random() * 6 | 0), 9); };
  const sobe = (c, n = 1, t = 1.4) => { for (let i = 0; i < n; i++) solta(az(60, 106), 25, az(48, 80), az(-1, 1), az(8, 16), az(-1, 1), 2.4, t, c); };
  const flutua = (g, u, t, h = 20) => { const k = suave(u / 1.5) * suave((DURA - u) / 1.5); g.children.forEach((m, i) => { m.position.y = m.userData.y + k * (h + S(t * 1.1 + i * 2) * 4); m.rotation.x = k * S(t * .7 + i) * .9; m.rotation.z = k * C(t * .6 + i * 1.7) * .9; }); return k; };
  const em = (m, x, y, z, g = 0) => { m.position.set(x, y, z); m.userData.y = y; m.rotation.y = g; return m; };
  const poeEmPe = (g, n, L, esc) => L.forEach(([x, z, r]) => em(peca(n, esc, g), x, 24, z, r || 0));
  let ef = null, tom_ = null; // efeito em curso: { id, u, g }

  const EFEITOS = {
    antiferrugem: { anda(g, u, t) { const v = K.vis(); if (v) v.g.rotation.y += suave(u / 2) * u * 3; if (Math.random() < .5) solta((v?.x ?? 82) + az(-8, 8), az(26, 54), (v?.z ?? 63) + az(-8, 8), 0, 3, 0, .7, 1.5, Math.random() < .5 ? 0xffffff : 0x8fc7e8); } },
    coragem: { anda(g, u) { const v = K.vis(), k = suave(u) * suave(DURA - u); (v ? v.g : K.bon).scale.multiplyScalar(1 + k * .4); if (Math.random() < .4) sobe(0xff6a4a); } },
    cavalo: { ini(g) { peca('cavalo', .62, g); }, anda(g, u, t) { const m = g.children[0], a = u * 1.25; m.position.set(82 + C(a) * 27, 24 + Math.abs(S(u * 7)) * 6, 63 + S(a) * 19); m.rotation.set(-C(u * 7) * .16, -a, 0); if (Math.random() < .4) solta(m.position.x, 25, m.position.z, az(-3, 3), 4, az(-3, 3), .6, 1.2, 0xd9c08a); } },
    gravidade: { ini(g) { for (const [n, x, z, e] of [['livro', 62, 70, .6], ['caneca', 74, 78, .5], ['pao', 98, 72, .35], ['livro', 92, 50, .5], ['foguete', 104, 60, .5], ['caneca', 86, 84, .4]]) em(peca(n, e, g), x, 24, z, x); }, anda(g, u, t) { const k = flutua(g, u, t); K.bon.position.y += k * (11 + S(t * 1.4) * 3); K.bon.rotation.z = k * S(t * .8) * .25; const v = K.vis(); if (v) { v.g.position.y += k * (14 + S(t * 1.2 + 1) * 3); v.g.rotation.z = k * S(t * .9 + 2) * .35; } } },
    cafe: { anda(g, u, t) { const v = K.vis(), k = suave(u) * suave(DURA - u); if (v) { v.g.position.x += S(t * 47) * k; v.g.position.y += Math.abs(S(t * 16)) * 6 * k; } K.bon.position.x += S(t * 53) * k * .7; if (Math.random() < .8) { const a = az(0, 6.3); solta(82, 40, 63, C(a) * 40, az(-6, 14), S(a) * 40, .8, 1.3, Math.random() < .5 ? 0xffd75e : 0xffffff); } } },
    tradutor: { ini(g) { poeEmPe(g, 'neon', [[62, 52], [98, 56], [82, 80]], .4); }, anda(g, u, t) { flutua(g, u, t, 26); if (Math.random() < .5) sobe([0x58d6b8, 0xb9ff7a, 0xff7fd0][Math.random() * 3 | 0]); } },
    vapor: { ini(g) { peca('balao', .7, g); }, anda(g, u, t) { const m = g.children[0]; m.position.set(88 + S(u * .6) * 12, 24 + suave(u / 9) * 58, 66 + C(u * .5) * 8); m.rotation.y = u * .4; for (let i = 0; i < 2; i++) sobe(0xe9f0f6, 1, 2.6); } },
    oleo: { ini(g) { for (const [x, y, z] of [[66, 42, 50], [79, 47, 50], [92, 41, 50], [103, 49, 50]]) em(peca('roda', .62, g), x, y, z); }, anda(g, u) { const k = suave(u) * suave(DURA - u); g.children.forEach((m, i) => { m.rotation.z = (i % 2 ? -1 : 1) * u * 2; m.scale.setScalar(.62 * k + .001); }); if (Math.random() < .2) sobe(0xe6a53a); } },
    relampago: { ini(g) { poeEmPe(g, 'raio', [[60, 48], [100, 50], [84, 80]], .8); }, anda(g, u) { const n = Math.floor(u / 2.2), k = lim(1 - (u % 2.2) / .9, 0, 1); K.luzes.ceu = .45 + k * .9; g.children.forEach((m, i) => { m.visible = n % 3 === i && k > .05 && u < 8.8; }); if (k > .8) for (let i = 0; i < 3; i++) { const m = g.children[n % 3]; solta(m.position.x, 26, m.position.z, az(-20, 20), az(5, 20), az(-20, 20), .7, 1.2, 0xfff06a, 40); } } },
    vento: { anda(g, u, t) { const k = suave(u) * suave(DURA - u); for (let i = 0; i < 3; i++) if (Math.random() < k) solta(30, az(26, 62), az(30, 96), az(50, 80), az(-3, 8), az(-10, 10), 1.7, 1.5, [0xd9792b, 0xf0b13a, 0xa8b84a, 0xeef6ff][i + (Math.random() * 2 | 0)]); K.bon.rotation.z = -.16 * k + S(t * 6) * .05 * k; const v = K.vis(); if (v) v.g.rotation.z = -.2 * k + S(t * 7) * .06 * k; } },
    enjoo: { anda(g, u, t) { cena.rotation.z = S(u * 1.5) * .045 * suave(u) * suave((DURA - 1 - u) / 5); if (Math.random() < .3) sobe(0x7fd6f0); } },
    bussola: { ini(g) { em(peca('agulha', 1.1, g), 82, 40, 63); }, anda(g, u, t) { const m = g.children[0], k = suave(u) * suave((DURA - u) * 1.4); m.scale.setScalar(1.1 * k + .001); m.rotation.y = PI / 2 + 26 * (1 - suave(u / 6)) + S(u * 5) * .3 * (1 - suave((u - 5) / 3)); m.position.y = 44 + S(t * 2); if (u > 6 && Math.random() < .4) solta(82, 44, 40, az(-6, 6), az(4, 12), az(-6, 6), 1, 1.4, 0x8fb8ff); } },
    tumba: { anda(g, u) { const k = suave(u) * suave(DURA - u); K.luzes.ceu = 1 - k * .82; K.luzes.fogo = 1 - k * .7; K.luzes.verde(k * (900 + S(u * 5) * 120)); if (Math.random() < .6) sobe(0xb9ff7a, 1, 1.2); } },
    mumia: { ini(g) { peca('mumia', .62, g); }, anda(g, u, t) { const m = g.children[0], foge = u > 4.6, x = foge ? 90 + (u - 4.6) * 24 : lerp(124, 90, suave(u / 3.6)); m.visible = x < 126; m.position.set(x, 24 + Math.abs(S(u * (foge ? 13 : 4))) * 2 + (u > 3.8 && !foge ? Math.abs(S(u * 12)) * 5 : 0), 66); m.rotation.y = foge ? PI / 2 : -PI / 2; if (Math.random() < .5) solta(66, 34, 63, az(4, 14), az(2, 8), az(-6, 6), 2, 2, 0xa8b84a); } },
    pedra: { ini(g) { for (let i = 0; i < 7; i++) peca('runa', .62, g); }, anda(g, u, t) { const k = suave(u / 2) * suave((DURA - u) / 1.5); g.children.forEach((m, i) => { const a = i / 7 * PI * 2 + u * .35; m.position.set(82 + C(a) * 27, 12 + k * 14 + S(t * 1.5 + i) * 1.5 * k, 63 + S(a) * 18); m.rotation.y = -a + PI / 2; }); if (Math.random() < .3) sobe(0x7dffd0); } },
    sonho: { ini(g) { for (let i = 0; i < 4; i++) peca('ovelha', .62, g); }, anda(g, u) { g.children.forEach((m, i) => { const q = u - i * 1.7, x = 50 + q * 14; m.visible = q > 0 && x < 118; const s = (q * 14 % 17) / 17; m.position.set(x, 24 + S(s * PI) * 13, 66 + (i % 2) * 5); m.rotation.set((s - .5) * .8, PI / 2, 0); }); K.luzes.ceu = 1 - .4 * suave(u) * suave(DURA - u); if (Math.random() < .3) sobe(0xc9a9ff); } },
    sabor: { ini(g) { em(peca('pao', 1.2, g), 82, 40, 63); }, anda(g, u, t) { const m = g.children[0], k = suave(u) * suave(DURA - u); m.scale.setScalar(1.2 * k + .001); m.position.y = 40 + S(t * 1.6) * 2; m.rotation.y = u * .7; if (Math.random() < .5) solta(82 + az(-12, 12), 52, 63 + az(-6, 6), S(u * 3) * 3, 9, 0, 1.8, 2, 0xfff2dc); } },
    firewall: { anda(g, u) { const k = suave(u) * suave(DURA - u); if (Math.random() < k) anel(12, 27, 25, (x, y, z, a, i) => solta(x + az(-1, 1), y, z, 0, az(14, 26), 0, .8, 2.4, i % 3 ? 0xff7a2b : 0xffd75e)); } },
    escudo: { anda(g, u) { EFEITOS.coragem.anda(g, u); const k = suave(u) * suave(DURA - u); if (Math.random() < k * .8) anel(10, 24, 25, (x, y, z, a, i) => solta(x, y, z, 0, az(12, 22), 0, .8, 2.2, i % 2 ? 0x4fc46a : 0xe0453a)); } },
    cometa: { anda(g, u) { for (let i = 0; i < 3; i++) { const a = u * 2.6 + i * 2.1, x = 82 + C(a) * 30, z = 63 + S(a) * 21, y = 42 + S(a * 1.5 + i) * 10; solta(x, y, z, 0, -1, 0, 1.1, 2.6, [0xffffff, 0x7fe8d0, 0x8fb8ff][i]); } } },
    sol: { anda(g, u) { const k = suave(u) * suave(DURA - u); K.luzes.ceu = 1 + k * .5; if (Math.random() < .8) { const a = az(0, 6.3); solta(82, 50, 60, C(a) * 26, S(a) * 26, 0, 1.1, 1.8, 0xffe08a); } } },
    sereia: { anda(g, u, t) { for (let i = 0; i < 2; i++) sobe([0x58c4ff, 0xd8f1ff, 0xf0a3cf][Math.random() * 3 | 0], 1, 2.2); cena.rotation.z = S(u * 1.1) * .018 * suave(u) * suave(DURA - u); } },
    oasis: { ini(g) { for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; em(peca(i % 2 ? 'cometa' : 'trovao', .6, g), 82 + C(a) * 26, 24, 63 + S(a) * 17); } }, anda(g, u) { g.children.forEach((m, i) => m.scale.setScalar(.6 * suave((u - i * .25) / 1.4) * suave((DURA - u) / 1.2) + .001)); for (let i = 0; i < 2; i++) solta(82, 26, 63, az(-9, 9), 30, az(-9, 9), 1.6, 1.5, 0x58b4e8, 38); } },
    arcoiris: { anda(g, u) { const k = suave(u / 3); for (let i = 0; i < 4; i++) { const f = Math.random() * k * PI, r = 24 + (Math.random() * 6 | 0) * 2; solta(82 - C(f) * r, 26 + S(f) * r, 58, 0, 0, 0, .9, 2.4, cor((r - 24) / 2)); } } },
    festa: { anda(g, u) { chovePapel(2); if (Math.floor(u * 1.4) !== g.userData.n) { g.userData.n = Math.floor(u * 1.4); const x = az(60, 104), y = az(44, 60), z = az(46, 74), c = cor(Math.random() * 6 | 0); for (let i = 0; i < 26; i++) { const a = az(0, 6.3), b = az(-1.5, 1.5); solta(x, y, z, C(a) * C(b) * 22, S(b) * 22, S(a) * C(b) * 22, 1.1, 1.7, c, 10); } } } },
    calmaria: { ini(g) { em(peca('estrela', .9, g), 82, 48, 58); }, anda(g, u, t) { if (u < 3.4) EFEITOS.vento.anda(g, u * 2.2, t); else EFEITOS.festa.anda(g, u); const k = suave((u - 3) / 1.5) * suave(DURA - u); g.children[0].scale.setScalar(.9 * k + .001); g.children[0].rotation.y = u; K.luzes.ceu = u < 3.4 ? .5 : 1 + k * .25; } }
  };
  function limpaEf() { if (!ef) return; ef.g.removeFromParent(); ef = null; cena.rotation.z = 0; K.luzes.verde(0); }

  /* ---------- presentes ---------- */
  const postos = {};
  function presentes(L) { for (const k in postos) if (!L.includes(k)) { postos[k].removeFromParent(); delete postos[k]; } for (const k of L) if (!postos[k] && PRESENTES[k]) { const [n, x, y, z, g, e, f] = PRESENTES[k], m = postos[k] = em(peca(n, e), x, y, z, g); m.userData.f = f; if (y === 24) K.bloqueia(x, z, 5, 3); if (k !== 'final1') m.userData.casa = 1; } K.sombra(); }

  /* ---------- canteiro ---------- */
  const cant = peca('canteiro', 1); cant.position.set(K.VASOS[0][0] + 15, 20, K.VASOS[0][1]); const mudas = [null, null, null, null];
  function horta(L) { L.forEach((v, i) => { const q = mudas[i], id = v && v.k; if (q && q.userData.id !== id) { q.removeFromParent(); mudas[i] = null; } if (!v) return; const m = mudas[i] ||= em(peca(v.k, .1), K.VASOS[i][0], 24, K.VASOS[i][1]); m.userData.id = id; m.scale.setScalar(.12 + .43 * v.f); m.userData.f = v.f; }); K.sombra(); }

  /* ---------- chuva: só do lado de fora ---------- */
  const NG = 170, pg = new Float32Array(NG * 6), gg = new THREE.BufferGeometry(), gotas = new THREE.LineSegments(gg, new THREE.LineBasicMaterial({ color: 0xa9d4ff, transparent: true, opacity: .6 })), dg = []; gg.setAttribute('position', new THREE.BufferAttribute(pg, 3)); gotas.frustumCulled = false; gotas.visible = false; cena.add(gotas);
  for (let i = 0; dg.length < NG && i < 4000; i++) { const x = az(-60, 225), z = az(-10, 165); if (!K.noTeto(x, z)) dg.push([x, az(20, 130), z]); }

  /* ---------- pesca ---------- */
  const boia = peca('boia', .8), varaP = new THREE.Mesh(new THREE.CylinderGeometry(.35, .7, 28, 6), new THREE.MeshLambertMaterial({ color: 0x9a6a3a })), fio = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)), new THREE.LineBasicMaterial({ color: 0xf6f3ea })); fio.frustumCulled = false; varaP.position.set(10, 38, 121); varaP.rotation.x = .75; cena.add(varaP, fio); let pesca = null; for (const o of [boia, varaP, fio]) o.visible = false;

  /* ---------- a turma toda (missão final) e o ajudante ---------- */
  let turma = [], querT = false, aju = null; const LUGS = [[96, 52, -.6], [104, 63, -1], [99, 76, -1.4], [70, 80, 2.4], [84, 46, -.1]];
  const lado = (m, q, dt, v) => { const [x, z, y] = q.r[0], dx = x - q.x, dz = z - q.z, d = Math.hypot(dx, dz), p = v * dt; if (d > .4) { let g = Math.atan2(dx, dz) - q.giro; g = Math.atan2(S(g), C(g)); q.giro += g * (1 - Math.exp(-dt * 10)); } if (d <= p) { q.x = x; q.z = z; q.y = y; q.r.shift(); } else { q.x += dx / d * p; q.z += dz / d * p; q.y += (y - q.y) * p / d; } };
  function some() { if (!aju) return; descarta(aju.g); aju = null; }

  return {
    efeito(id) { if (K.calmo() || !EFEITOS[id]) return; limpaEf(); ef = { id, u: 0, g: new THREE.Group() }; cena.add(ef.g); EFEITOS[id].ini?.(ef.g); K.pede(); },
    para: limpaEf, emEfeito: () => ef && ef.id, nomes: Object.keys(EFEITOS),
    presentes, horta, chuva(b) { gotas.visible = b && !K.calmo(); K.pede(); },
    vara(e) { pesca = e; boia.visible = !!e && e !== 'lanca'; varaP.visible = !!e; fio.visible = boia.visible; K.pede(); }, // null, 'lanca', 'espera', 'fisga' ou 'puxa'
    turma(b) { querT = b; if (b && !turma.length) K.gente().then(() => { if (!querT || turma.length) return; for (const [i, n] of ['vega', 'barto', 'mare', 'nilo', 'pix'].entries()) { try { const g = monta(n, K.mat); g.scale.setScalar(.5); g.position.set(LUGS[i][0], 24, LUGS[i][1]); g.rotation.y = LUGS[i][2]; cena.add(g); turma.push(g); } catch (e) { console.error(e); } } K.pede(); }).catch(e => console.error(e)); else if (!b && turma.length) { turma.forEach(descarta); turma = []; } K.pede(); },
    /* q: { p, nv, vai } do ingrediente; apronta: em vez de ajudar, esconde; avisa(o que aconteceu, onde) */
    ajudante(nome, q, apronta, avisa) { some(); if (!nome || K.calmo()) return; const g = monta(nome, K.mat); g.scale.setScalar(.45); cena.add(g); const r = K.rota(59, 148, 1, q.x, q.z, q.nv); if (!r) { descarta(g); return; } aju = { g, nome, x: 59, z: 148, y: 21, nv: 1, giro: PI, r, q, apronta, avisa, f: 'vai', t: 0 }; K.pede(); },
    solta() { if (aju?.f === 'esconde') { aju.f = 'foge'; aju.t = 1.4; } }, some,
    anda(dt, t, { a, nivel, dentro }) {
      const abre = dentro ? 1 : 0;
      if (ef) { ef.u += dt; if (ef.u >= DURA) limpaEf(); else EFEITOS[ef.id].anda(ef.g, ef.u, t); }
      for (const k in postos) { const m = postos[k], u = m.userData; m.visible = !u.casa || !dentro || nivel === 1; if (u.f) { m.position.y = u.y + S(t * 1.3 + u.y) * 1.1; if (k !== 'pix2') m.rotation.y = t * .5; } }
      mudas.forEach((m, i) => { if (m && m.userData.f >= 1) { m.rotation.y = S(t * 1.6 + i) * .2; if (Math.random() < .04) solta(m.position.x + az(-4, 4), 28, m.position.z + az(-3, 3), 0, 6, 0, 1.2, 1, 0xfff2b0); } });
      if (gotas.visible) { for (let i = 0; i < dg.length; i++) { const d = dg[i]; d[1] -= 150 * dt; if (d[1] < 21) d[1] += 110; const o = i * 6; pg[o] = pg[o + 3] = d[0]; pg[o + 1] = d[1]; pg[o + 4] = d[1] + 5; pg[o + 2] = pg[o + 5] = d[2]; } gg.attributes.position.needsUpdate = true; }
      if (pesca) { const b = boia.position; b.set(8 + (pesca === 'puxa' ? S(t * 9) * 2.5 : 0), 20.6 + S(t * 2) * .3 - (pesca === 'fisga' ? 1.8 + S(t * 16) * .8 : 0), 127); if (pesca === 'fisga' && Math.random() < .7) solta(b.x, 21, b.z, az(-9, 9), 12, az(-9, 9), .6, 1.1, 0xd8f1ff, 34); const f = fio.geometry.attributes.position; f.setXYZ(0, 10, 48.2, 130.5); f.setXYZ(1, b.x, b.y + 2, b.z); f.needsUpdate = true; varaP.rotation.x = .75 + (pesca === 'puxa' ? S(t * 8) * .05 : 0); }
      turma.forEach((g, i) => { g.visible = !abre || nivel === 1; mexe(g, t + i * 1.7, 0, ef ? 'pula' : Math.floor(t / 4 + i) % 5 ? null : 'acena'); });
      if (aju) {
        const q = aju; let anda = 0, modo = null; if (q.r.length) { anda = 1; lado(q.g, q, dt, q.f === 'foge' ? 90 : 50); }
        else if (q.f === 'vai') { q.f = 'pega'; q.t = 1.2; } else if (q.f === 'pega') { modo = 'pula'; if ((q.t -= dt) <= 0) { if (q.avisa('pegou') === false) { q.f = 'sai'; q.r = K.rota(q.x, q.z, q.q.nv, 59, 148, 1) || []; } else if (q.apronta) { const L = [[60, 128], [20, 128], [178, 112], [150, 142]].map(p => [Math.hypot(p[0] - K.pos.x, p[1] - K.pos.z), p]).filter(l => l[0] > 45), p = L[Math.random() * L.length | 0][1]; q.r = K.rota(q.x, q.z, q.q.nv, p[0], p[1], 1) || []; q.f = 'fugindo'; } else q.f = 'leva'; } }
        else if (q.f === 'fugindo') { q.f = 'esconde'; q.avisa('escondeu', [q.x, 40, q.z]); } else if (q.f === 'esconde') { modo = Math.floor(t / 2) % 3 ? 'senta' : 'acena'; }
        else if (q.f === 'leva') { if (Math.hypot(K.pos.x - q.x, K.pos.z - q.z) < 17) { q.f = 'deu'; q.t = 1.6; q.avisa('trouxe'); } else { const r = K.rota(q.x, q.z, q.y > 43 ? 2 : 1, K.pos.x, K.pos.z, K.nv()); q.r = r ? r.slice(1, 3) : []; if (!q.r.length) { q.f = 'deu'; q.t = 1.6; q.avisa('trouxe'); } } }
        else if (q.f === 'deu') { modo = 'pula'; if ((q.t -= dt) <= 0) { q.f = 'sai'; q.r = K.rota(q.x, q.z, q.y > 43 ? 2 : 1, 59, 148, 1) || []; } } else if (q.f === 'foge') { modo = 'pula'; if ((q.t -= dt) <= 0) { q.f = 'sai'; q.r = K.rota(q.x, q.z, 1, 59, 148, 1) || []; } } else if (q.f === 'sai') { some(); }
        if (aju) { q.g.visible = !dentro || nivel === (q.y > 43 ? 2 : 1); q.g.position.set(q.x, q.y, q.z); q.g.rotation.y = q.giro; mexe(q.g, t, anda, modo); }
      }
    },
    info: () => ({ ef: ef && [ef.id, ef.u], aju: aju && [aju.nome, aju.f, Math.round(aju.x), Math.round(aju.z)], postos: Object.keys(postos), turma: turma.length })
  };
}

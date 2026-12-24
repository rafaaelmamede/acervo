/* Criaturas do Acervo em 3D (three.js, licença MIT: github.com/mrdoob/three.js).
 * - monta(nome): o boneco em cubinhos, no mesmo jeito do mago da Casa. mexe(): anda, acena, pula, senta e pisca.
 * - criaPalco(): a faixa no pé da tela por onde elas passeiam. Um só desenho para todas; para quando não há ninguém.
 * - A Casa (casa3d.js) usa monta() e mexe() para as visitas.
 */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

const PI = Math.PI, S = Math.sin, lim = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
function hz(x, y = 0, z = 0) { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
const luz = (c, f) => { const g = s => lim(Math.round(((c >> s) & 255) * f), 0, 255); return g(16) << 16 | g(8) << 8 | g(0); };
const tom = (c, f = .13) => (x, y, z) => luz(c, 1 - f / 2 + hz(x, y, z) * f), pano = (c, f = .2) => (x, y, z) => luz(c, 1 - f / 2 + hz(x, y >> 2, z) * f);

/* ---------- cubinhos ---------- */
const N = 80, C = 40, ix = (x, y, z) => x + N * (y + N * z); let V = null, lx = null;
function P(x, y, z, c) { x = Math.round(x); y = Math.round(y); z = Math.round(z); if (typeof c === 'function') c = c(x, y, z); if (c == null) return; x += C; y += C; z += C; if (Math.min(x, y, z) < 1 || Math.max(x, y, z) > N - 2) return; V[ix(x, y, z)] = c | 1 << 24; for (let a = 0, q = [x, y, z]; a < 3; a++) { if (q[a] < lx[a]) lx[a] = q[a]; if (q[a] > lx[a + 3]) lx[a + 3] = q[a]; } }
function bola(cx, cy, cz, a, b, c, cor) { for (let x = -Math.ceil(a); x <= a + 1; x++) for (let y = -Math.ceil(b); y <= b + 1; y++) for (let z = -Math.ceil(c); z <= c + 1; z++) if ((x / a) ** 2 + (y / b) ** 2 + (z / c) ** 2 <= 1) P(cx + x, cy + y, cz + z, cor); }
function pupila(x, y, z, r, cor) { for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) if (a * a + b * b <= r * r) for (let e = 0; e < 2; e++) P(x + a, y + b, z - e, cor); }
function vara(a, b, r0, r1, cor) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * 1.4) || 1; for (let i = 0; i <= n; i++) { const t = i / n, r = lerp(r0, r1, t); bola(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), Math.max(.5, r), Math.max(.5, r), Math.max(.5, r), cor); } }
function tubo(y0, y1, raio, cor, ch = 1, torto) { for (let y = y0; y <= y1; y++) { const r = raio((y - y0) / (y1 - y0 || 1)), [ox, oz] = torto ? torto((y - y0) / (y1 - y0)) : [0, 0], R = Math.ceil(r); for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) if (Math.hypot(x, z / ch) <= r) P(x + ox, y, z + oz, cor); } }
const LIN = Array.from({ length: 256 }, (_, i) => Math.round(65535 * (i <= 10 ? i / 255 / 12.92 : ((i / 255 + .055) / 1.055) ** 2.4))), K = [[0, 0], [1, 0], [1, 1], [0, 1]], AO = [.5, .68, .85, 1];
function malha(f) {
  V = V || new Uint32Array(N * N * N); lx = [N, N, N, 0, 0, 0]; f(); const St = [1, N, N * N], p = [], n = [], c = [], I = []; let q = 0;
  for (let z = lx[2]; z <= lx[5]; z++) for (let y = lx[1]; y <= lx[4]; y++) for (let x = lx[0]; x <= lx[3]; x++) {
    const i = ix(x, y, z), v = V[i]; if (!v) continue;
    for (let a = 0; a < 3; a++) for (let s = -1; s <= 1; s += 2) {
      const o = i + s * St[a]; if (V[o]) continue; const u = (a + 1) % 3, w = (a + 2) % 3, ao = [];
      for (let k = 0; k < 4; k++) { const [cu, cv] = K[k], du = (cu ? 1 : -1) * St[u], dv = (cv ? 1 : -1) * St[w], o1 = V[o + du] ? 1 : 0, o2 = V[o + dv] ? 1 : 0; ao[k] = o1 && o2 ? 0 : 3 - o1 - o2 - (V[o + du + dv] ? 1 : 0); const l = AO[ao[k]], b = [x - C - .5, y - C - .5, z - C - .5]; b[a] += s > 0 ? 1 : 0; b[u] += cu; b[w] += cv; p.push(...b); n.push(a === 0 ? s : 0, a === 1 ? s : 0, a === 2 ? s : 0); c.push(LIN[v >> 16 & 255] * l, LIN[v >> 8 & 255] * l, LIN[v & 255] * l); }
      const e = q++ * 4, t = ao[0] + ao[2] < ao[1] + ao[3] ? [1, 2, 3, 1, 3, 0] : [0, 1, 2, 0, 2, 3]; if (s < 0) t.reverse(); for (const k of t) I.push(e + k);
    }
  }
  for (let z = lx[2]; z <= lx[5]; z++) for (let y = lx[1]; y <= lx[4]; y++) V.fill(0, ix(lx[0], y, z), ix(lx[3], y, z) + 1);
  const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); m.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(n), 3)); m.setAttribute('color', new THREE.BufferAttribute(new Uint16Array(c), 3, true)); m.setIndex(I); return m;
}

/* ---------- os bonecos: olham para +z, com os pés em y = 0 ---------- */
const NA_MAO = [-1.35, 0]; // braço erguido para a frente, segurando algo em pé
const BONECOS = {
  gnomo(b) {
    const V1 = 0x5f8a45, CREME = 0xe6d6b4, BOTA = 0x35261f; b.pernas(5, 4, () => { vara([0, 0, 0], [0, -4, 0], 1.6, 1.6, tom(0x2c2430)); bola(0, -4, 1.5, 2.6, 1.6, 3.8, tom(BOTA)); });
    b.corpo(() => { tubo(0, 13, t => lerp(8, 5.6, t), pano(V1), .9); tubo(4, 5, () => 7.9, tom(0x4a2f22), .9); for (let x = -1; x <= 1; x++) for (let y = 4; y <= 5; y++) P(x, y, 7, 0xe6b64e); });
    b.cabeca(14, () => { bola(0, 5, 0, 6.6, 6.4, 6, tom(0xe9b58c)); bola(0, 3, 8.4, 2, 2, 2, tom(0xe0935a)); // chapéu pontudo, barba e bigodão
      tubo(9, 35, t => 7.6 * (1 - t) + .5, (x, y, z) => luz(y < 11 ? 0x8f2f31 : 0xb8423f, .9 + hz(x, y >> 1, z) * .16), 1, t => [0, -t * t * 3]); bola(0, -5, 4, 7, 9.5, 4.4, pano(CREME, .22)); for (const s of [-1, 1]) vara([s, 0, 8.4], [s * 10, -4, 6.4], 2.2, 1.7, pano(0xf1e4c6)); });
    b.olhos([[-4.6, 7.4, 5.4], [4.6, 7.4, 5.4]], () => { bola(0, 0, 0, 4.4, 4.4, 3.4, tom(0xfbf8ef, .04)); pupila(0, 0, 4, 2.3, 0x17141c); P(-1, 1, 4, 0xffffff); });
    b.bracos(7, 11, () => { vara([0, 0, 0], [0, -8, 0], 2, 1.8, pano(V1)); bola(0, -10, 0, 2.6, 2.6, 2.6, tom(0xfbf3e4, .05)); });
  },
  tomate(b) {
    const T = 0xdb3a26, BOTA = 0xc9732e; b.pernas(9, 5, () => { vara([0, 0, 0], [0, -3, 0], 2, 2, tom(T)); tubo(-8, -3, () => 2.8, tom(BOTA)); bola(0, -8, 2, 2.6, 1.4, 4.2, tom(BOTA)); for (let x = -2; x <= 2; x++) P(x, -9, -2, 0x5a3420); P(0, -5, 3, 0xf6e27a); });
    b.corpo(() => { bola(0, 11, 0, 14, 12, 12.6, (x, y, z) => luz(T, .92 + hz(x, y, z) * .1 + (hz(x, z, y) < .02 ? .5 : 0) + (y - 11) * .006)); for (const s of [-1, 1]) for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (x * x + y * y < 6) P(s * 8 + x, 9 + y, 10.4 - Math.abs(s * 8 + x) * .18, 0xef5a4a); pupila(0, 13, 13, 1.5, 0xf6e6a0);
      for (let x = -3; x <= 3; x++) P(x, 8, 12.4, 0x2a1512); for (const s of [-1, 1]) for (const y of [7, 9]) P(s * 3, y, 12.2, 0x2a1512); });
    b.olhos([[-5, 13.5, 11.4], [5, 13.5, 11.4]], () => { pupila(0, 0, 2, 2.3, 0x1d1512); P(-1, 1, 2, 0xffffff); }, 'corpo');
    b.cabeca(21, () => { const H = 0xf0d878; bola(5, 0, 7, 6, 1.4, 4, tom(0x86b53a)); bola(-3, 0, 8, 4, 1.2, 3, tom(0x74a534)); // chapéu de vaqueiro com um tomatinho
      for (let x = -19; x <= 19; x++) for (let z = -13; z <= 13; z++) if ((x / 19) ** 2 + (z / 13) ** 2 <= 1) for (let e = 0; e < 2; e++) P(x, 1 + (Math.abs(x) / 19) ** 2.4 * 8 - (Math.abs(z) / 13) ** 2 * 1.4 + e, z, tom(e ? H : 0xd9b85a)); tubo(2, 14, t => 8.6 - t * 1.5, (x, y, z) => y < 4 ? 0x9a4a2a : y > 11 && Math.abs(x) < 2.2 && y > 12 ? null : luz(H, .94 + hz(x, y, z) * .1), .8); bola(0, 8, 6.8, 2.6, 2.4, 1.2, tom(T)); for (const [x, y] of [[0, 11], [-1, 10], [1, 10], [-2, 10], [2, 10]]) P(x, y, 7.6, 0x5f9a35); });
    b.bracos(13, 13, () => { vara([0, 0, 0], [1, -9, 1], 2, 1.7, tom(0xc93322)); bola(1, -10, 1, 2.2, 2, 2.2, tom(0xc93322)); });
  },
  goblin(b) {
    const G = 0x7fd13f, E = 0x5fae2e; b.pernas(14, 3.4, () => { vara([0, 0, 0], [0, -7, 2], 1.5, 1.3, tom(G)); vara([0, -7, 2], [0, -12, -1], 1.3, 1.2, tom(G)); bola(0, -13, 2, 2.2, 1.2, 5, tom(G)); for (const x of [-2, 0, 2]) P(x, -13, 7, E); });
    b.corpo(() => { vara([0, 0, 0], [0, 13, 4], 3.4, 4, tom(G)); tubo(-3, 3, t => 5 - t * .8, (x, y, z) => y < -1 && (x + z & 3) < 2 ? null : pano(0x8a5636)(x, y, z)); });
    b.cabeca(16, () => { bola(0, 4, 5, 6.2, 6.2, 7, tom(G)); vara([0, 3, 11], [0, -5, 18], 2.3, 3.4, tom(0x8ddb4d)); for (const s of [-1, 1]) { vara([s * 6, 5, 3], [s * 10, 15, 0], 2.6, .5, tom(G)); vara([s * 6.6, 6, 4.4], [s * 9, 11, 2.4], 1, .5, E); } for (const [x, z] of [[-2, 3], [0, 4], [2, 2]]) vara([x, 9, z], [x * 1.6, 13, z - 1], .5, .5, 0x2f4a1c); for (let x = -4; x <= 4; x++) P(x, -.4 + Math.abs(x) * .3, 11.6 - Math.abs(x) * .5, 0x2f4a1c); });
    b.olhos([[-3.8, 8, 10], [3.6, 7.6, 10]], i => { const r = i ? 3 : 3.9; bola(0, 0, 0, r, r, 2.6, tom(0xfbf8ef, .04)); pupila(i ? 0 : 1, 0, 3, i ? 1.5 : 2.3, 0x1b2210); });
    b.bracos(4, 12, () => { vara([0, 0, 0], [0, -8, 0], 1.3, 1.1, tom(G)); vara([0, -8, 0], [0, -14, 3], 1.1, 1.1, tom(G)); for (const x of [-2, 0, 2]) vara([x * .5, -14, 3], [x * 1.3, -18, 4.4], .7, .5, tom(G)); }, [[-.35, -.5], [-.35, .5]]);
  },
  raposa(b) {
    const L = 0xdd6a30, P0 = 0x2a2024, B = 0xfaf3e6, R = 0xb5302f; b.pernas(9, 4, () => { vara([0, 0, 0], [0, -5, 0], 2.8, 2, (x, y, z) => y > -2 ? tom(L)(x, y, z) : tom(P0)(x, y, z)); bola(0, -8, 1.4, 2.3, 1.4, 3.6, tom(P0)); vara([0, -5, 0], [0, -8, 0], 1.8, 1.8, tom(P0)); });
    b.corpo(() => { tubo(0, 17, t => lerp(7.4, 5, t), (x, y, z) => z > 1 && Math.abs(x) < 3.6 - y * .04 ? tom(B, .06)(x, y, z) : tom(L)(x, y, z), .85); tubo(16, 18, () => 6.4, tom(R), .95); bola(0, 16, 6, 1.4, 1.4, 1, 0xe6b64e); });
    b.cabeca(18, () => { bola(0, 6, 0, 8, 6.6, 6.6, (x, y, z) => y < 5 && z > 0 ? tom(B, .06)(x, y, z) : tom(L)(x, y, z)); for (const s of [-1, 1]) bola(s * 7.4, 3.4, 1.6, 3, 2.4, 3, tom(B, .06)); vara([0, 4, 5], [0, 3, 11], 3.2, 1.6, (x, y, z) => y > 4 ? tom(L)(x, y, z) : tom(B, .06)(x, y, z)); bola(0, 4.4, 12.2, 1.5, 1.2, 1.2, P0);
      for (const s of [-1, 1]) for (let y = 0; y <= 9; y++) { const w = 3.2 * (1 - y / 9.6); for (let x = -w; x <= w; x++) for (let z = -1; z <= 1; z++) P(s * 5 + x + s * y * .16, 11 + y, z - 1, y > 5 || z < 0 ? P0 : Math.abs(x) < w - 1 ? 0x5a2a22 : tom(L)); } });
    b.olhos([[-3.6, 7.4, 6], [3.6, 7.4, 6]], () => { pupila(0, 0, 1, 1.5, 0x1a1216); P(-1, 1, 1, 0xffffff); });
    b.bracos(6, 15, () => { vara([0, 0, 0], [0, -5, 0], 2, 1.7, tom(L)); vara([0, -5, 0], [0, -10, 0], 1.8, 1.9, tom(P0)); }, [[-.1, -.15], [-2.55, .25]]);
    b.naMao(1, () => { for (let y = 3; y <= 25; y++) for (let x = -1; x <= 1; x++) if (y < 24 || !x) P(x, y, 0, luz(x ? 0xb9c3d2 : 0xe6ecf4, .96 + hz(x, y) * .08)); for (let x = -4; x <= 4; x++) for (let z = 0; z <= 1; z++) P(x, 2, z, 0xd5a54a); vara([0, -3, 0], [0, 1, 0], .9, .9, 0x5a3420); }, .3);
    const capa = b.solto('corpo', () => { for (let y = 0; y <= 22; y++) { const w = 6 + y * .34; for (let x = -w; x <= w; x++) { const d = S(x * .9) * .7; for (let e = 0; e < 2; e++) if (y < 21 || (x & 3) < 2) P(x, -y, -e - d - y * .16, luz(R, .82 + S(x * .9) * .12 + hz(x, y >> 2) * .1)); } } }, 0, 17, -5), rabo = b.solto('corpo', () => { vara([0, 0, 0], [0, 3, -9], 2.2, 4.4, tom(L)); vara([0, 3, -9], [0, 9, -14], 4.4, 1, (x, y, z) => z < -12 || y > 7 ? tom(B, .06)(x, y, z) : tom(L)(x, y, z)); }, 0, 2, -5); b.extra = (t, a) => { capa.rotation.x = .1 + a * .28 + S(t * 3) * .05; rabo.rotation.y = S(t * 3.2) * .35; };
  },
  sapo(b) {
    const M = 0x86a45c, T = 0x80574f, R = 0x6a46a0; b.pernas(3, 5, () => { bola(0, -1.6, 2.4, 3.4, 1.4, 5, tom(M)); });
    b.corpo(() => { tubo(-1, 19, t => lerp(12, 7, t) + 0, (x, y, z) => { const a = Math.atan2(z, x); return y < 1 && S(a * 14) > .5 ? null : z > 0 && Math.abs(x) < 1 ? 0x4d302c : luz(T, .86 + S(a * 9) * .1 + hz(x, y >> 1, z) * .12); }, .9); tubo(17, 20, t => 8.6 - t * 1.4, tom(0x6a443f)); for (const s of [-1, 1]) { bola(s * 2.4, 17, 8, 2, 1.3, 1, 0x3d2522); vara([s, 16, 8], [s * 2, 12, 9], .5, .5, 0x3d2522); } });
    b.cabeca(19, () => { bola(0, 5, 1, 10.4, 6.6, 8, (x, y, z) => luz(y < 2 ? 0xa9bf7c : M, .93 + hz(x, y, z) * .12)); for (const s of [-1, 1]) { bola(s * 6, 10, 4, 4, 3.8, 3.8, tom(M)); P(s * 1.6, 6, 9, 0x35451f); } for (let x = -7; x <= 7; x++) P(x, 3 - (Math.abs(x) > 5 ? .6 : 0), 8.9 - (Math.abs(x) / 7) ** 2 * 2.6, 0x35451f);
      for (let x = -15; x <= 15; x++) for (let z = -13; z <= 13; z++) if (Math.hypot(x / 15, z / 13) <= 1) P(x, 13 + S(x * .3 + 1) * .8, z - 2, luz(R, Math.hypot(x / 15, z / 13) > .9 ? .72 : .9 + hz(x, z) * .12)); tubo(14, 32, t => 8 * (1 - t) ** .8 + .8, (x, y, z) => y < 17 ? 0xd9b45c : pano(R)(x, y, z), 1, t => [t > .7 ? (t - .7) * 18 : t * 1.5, -2 - t * 3]); });
    b.olhos([[-6.4, 10.4, 7], [6.4, 10.4, 7]], () => { bola(0, 0, 0, 2.7, 2.8, 1.4, 0x15161a); P(-1, 1.4, 1.4, 0xffffff); });
    b.bracos(8, 15, () => { tubo(-9, 0, t => 3.6 - t * 1.4, pano(T)); bola(0, -11, 0, 2, 2, 2, tom(M)); }, [NA_MAO, [-.1, .12]]);
    b.naMao(0, () => { for (let y = -13; y <= 20; y++) for (let x = 0; x <= 1; x++) P(x + S(y * .3) * .6, y, 0, luz(0x8a5a3c, .8 + hz(x, y) * .35)); bola(.5, 25, 0, 4, 4, 3.4, tom(0xe6e2d2)); bola(.5, 21, .6, 2.4, 2.6, 2, tom(0xe6e2d2)); for (const s of [-1, 1]) bola(.5 + s * 1.7, 25, 3, 1.1, 1.2, .9, 0x1d1a20); P(.5, 22, 2.6, 0x1d1a20); });
  },
  garfo(b) {
    const G = 0x6cb83c, O = 0x756b38, L = 0xd9782e; b.pernas(4, 4.4, () => { vara([0, 0, 0], [0, -2, 0], 1.6, 1.6, tom(G)); bola(0, -2.6, 2.4, 2.8, 1.4, 4.6, tom(G)); });
    b.corpo(() => { tubo(-1, 21, t => lerp(9, 7, t), (x, y, z) => { const a = Math.atan2(z, x), d = Math.abs(((a / PI * 7) % 1 + 1) % 1 - .5) * 8; return y < 3 && y < d ? null : y === 4 || Math.abs(y - 4 - d) < .6 && y < 7 ? luz(O, .6) : luz(O, .82 + hz(x >> 1, y >> 1, z >> 1) * .3); }, .9); });
    b.cabeca(20, () => { bola(0, 4, 0, 7.6, 6.4, 7, tom(G)); for (const s of [-1, 1]) for (let k = 0; k <= 13; k++) { const h = 3.4 * (1 - k / 13.6); for (let y = -h; y <= h; y++) for (let z = -1; z <= 0; z++) P(s * (7 + k), 5 + y + k * .16, z, Math.abs(y) < h - 1.2 && !z ? 0x4f8f2c : tom(G)); } vara([0, 2, 7], [2, -4, 17], 2.4, .6, tom(0x7cc94a)); for (let x = -4; x <= 3; x++) P(x, -1 + Math.abs(x) * .2, 6.6, 0x2c4a1a); // gorro torto e óculos
      tubo(8, 34, t => 7.8 * (1 - t) ** .7 + .7, (x, y, z) => luz(y < 11 ? 0x5a5228 : O, .82 + hz(x >> 1, y >> 1, z >> 1) * .3), 1, t => [t > .5 ? S((t - .5) * 5) * 7 : -t * 2, -t * 2]); for (const s of [-1, 1]) for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) { const d = Math.hypot(x, y); if (d <= 5 && d > 3.2) for (let z = 7; z <= 9; z++) P(s * 5 + x, 6 + y, z, tom(L)); } });
    b.olhos([[-5, 6, 7.6], [5, 6, 7.6]], () => { bola(0, 0, 0, 3.4, 3.4, 1, tom(0xf6f1e2, .04)); pupila(0, 0, 2, 1.5, 0x1b2210); });
    b.bracos(7.6, 15, () => { vara([0, 0, 0], [0, -9, 0], 1.7, 1.5, tom(G)); bola(0, -11, 0, 2.2, 2, 2.2, tom(G)); }, [[-.1, -.2], NA_MAO]);
    b.naMao(1, () => { const F = (x, y, z) => luz(0xb3b7bd, .85 + hz(x, y >> 1, z) * .25); vara([0, -14, 0], [0, 12, 0], 1.6, 1, F); bola(0, 14, 0, 3.6, 2, 1, F); for (const x of [-3.4, 0, 3.4]) vara([x, 14, 0], [x * 1.12, 23, 0], .9, .7, F); });
  }
};
export const NOMES = Object.keys(BONECOS), ALTURA = { gnomo: 56, tomate: 46, goblin: 46, raposa: 48, sapo: 55, garfo: 58 };
export { malha };
export const FERR = { P, bola, vara, tubo, pupila, tom, pano, luz, hz, S, lerp, NA_MAO }; // para outros arquivos desenharem bonecos (aventureiros.js)
export function acrescenta(bonecos, alturas) { Object.assign(BONECOS, bonecos); Object.assign(ALTURA, alturas); }

export function monta(nome, mat) {
  mat = mat || new THREE.MeshLambertMaterial({ vertexColors: true }); const g = new THREE.Group(), U = g.userData = { nome, corpo: new THREE.Group(), cabeca: new THREE.Group(), olhos: [], bracos: [], pes: [], pose: [[0, -.12], [0, .12]], h: 5 }; g.rotation.order = 'YXZ'; g.add(U.corpo); U.corpo.add(U.cabeca);
  const peca = (pai, f, x = 0, y = 0, z = 0) => { const q = new THREE.Group(); q.add(new THREE.Mesh(malha(f), mat)); q.position.set(x, y, z); pai.add(q); return q; };
  const b = {
    pernas(h, l, f) { U.h = h; U.corpo.position.y = h; U.pes = [-1, 1].map(s => peca(g, f, s * l, h, 0)); }, corpo(f) { peca(U.corpo, f); }, cabeca(y, f) { U.cabeca.position.y = y; peca(U.cabeca, f); },
    olhos(L, f, onde) { U.olhos = L.map((p, i) => peca(onde ? U.corpo : U.cabeca, () => f(i), ...p)); }, bracos(x, y, f, pose) { U.bracos = [-1, 1].map(s => peca(U.corpo, f, s * x, y, 0)); if (pose) U.pose = pose; },
    naMao(i, f, a = PI / 2) { U.ocupada = i; const q = peca(U.bracos[i], f, 0, -11, 1); q.rotation.x = a === PI / 2 ? a : PI - a; }, solto(onde, f, x, y, z) { return peca(U[onde], f, x, y, z); }
  };
  BONECOS[nome](b); U.extra = b.extra; return g;
}

/* t: relógio; anda: 0 ou 1; modo: null, 'acena', 'pula' ou 'senta'; olha: para que lado vira a cabeça */
export function mexe(g, t, anda, modo, olha = 0) {
  const U = g.userData, w = t * 10, livre = U.ocupada === 1 ? 0 : 1, salto = modo === 'pula' ? Math.abs(S(t * 6.5)) * 9 : 0, senta = modo === 'senta' ? 1 : 0;
  U.pes.forEach((q, i) => { q.rotation.x = senta ? -1.35 : anda ? S(w + i * PI) * (U.h > 8 ? .55 : .3) : 0; q.position.y = U.h + salto - senta * (U.h - 3) + (anda && U.h < 6 ? Math.max(0, Math.cos(w + i * PI)) * 2 : 0); q.position.z = anda && U.h < 6 ? S(w + i * PI) * -2.6 : 0; });
  U.corpo.position.y = U.h + salto - senta * (U.h - 2) + (anda ? Math.abs(S(w)) * 1.4 : S(t * 2) * .25); U.corpo.rotation.set(anda ? .07 : 0, 0, anda ? S(w) * .05 : S(t * 1.3) * .015);
  U.bracos.forEach((q, i) => { const [x, z] = U.pose[i], preso = i === U.ocupada; q.rotation.set(x + (anda ? S(w + (i ? 0 : PI)) * (preso ? .1 : .55) : S(t * 1.8 + i) * .04), 0, z); if (modo === 'pula' && !preso) q.rotation.set(0, 0, (i ? 1 : -1) * 2.4); });
  if (modo === 'acena') U.bracos[livre].rotation.set(-.2, 0, (livre ? 1 : -1) * (2.35 + S(t * 9) * .35));
  U.cabeca.rotation.set(S(t * 1.7) * .03, olha + (anda ? 0 : S(t * .8) * .14), S(t * 1.2) * .04); const p = (t + U.h) % 3.4 < .13 ? .12 : 1; U.olhos.forEach(o => { o.scale.y = p; }); U.extra?.(t, anda);
}
export function descarta(g) { g.removeFromParent(); g.traverse(o => o.geometry?.dispose()); }

/* ---------- passeio pelo site: uma faixa transparente no pé da tela ---------- */
export function criaPalco({ fala, acabou }) {
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }), cv = R.domElement; cv.className = 'cria-cv'; cv.setAttribute('aria-hidden', 'true');
  const cena = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 1, 1, 0, 1, 2000), mat = new THREE.MeshLambertMaterial({ vertexColors: true }), sol = new THREE.DirectionalLight(0xfff0d8, 2.2); sol.position.set(-.5, 1, 1.1); cena.add(new THREE.HemisphereLight(0xffffff, 0x9a8f9a, 1.9), sol);
  const FX = 260, calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches, gente = [], sombraG = new THREE.CircleGeometry(1, 24), sombraM = new THREE.MeshBasicMaterial({ color: 0x141d2c, transparent: true, opacity: .22, depthWrite: false }); let W = 0, quadro = 0, antes = 0, t = 0;
  function arruma() { W = document.documentElement.clientWidth - (parseFloat(getComputedStyle(document.body).paddingLeft) || 0); R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(W, FX, false); cam.right = W; cam.top = FX; cam.updateProjectionMatrix(); cam.position.set(0, 8, 600); }
  function entra(nome, lado, encontro) {
    const g = monta(nome, mat), k = (W < 600 ? 2 : 2.5) * (nome === 'tomate' ? .95 : 1), so = new THREE.Mesh(sombraG, sombraM), el = document.createElement('div'), h = ALTURA[nome] * k; g.scale.setScalar(k); g.rotation.x = .1; so.scale.set(13 * k, 3.4 * k, 1); cena.add(so, g);
    el.className = 'cria cria-3d'; el.setAttribute('aria-hidden', 'true'); el.style.cssText = `--w:${Math.round(34 * k)}px;height:${Math.round(h)}px`; el.innerHTML = '<p class="fala" hidden></p>'; document.body.append(el);
    const m = 40 * k, c = { nome, g, so, el, x: lado > 0 ? -m : W + m, giro: lado * 1.05, v: (W < 600 ? 62 : 88) * (nome === 'goblin' ? 1.25 : nome === 'sapo' ? .8 : 1), acoes: [], fuga: false }, pt = f => lado > 0 ? W * f : W * (1 - f), a = .14 + Math.random() * .2, b = .58 + Math.random() * .24;
    c.acoes = encontro ? [{ x: W / 2 - lado * 30 * k }, { modo: 'pula', s: 1.4, vira: lado * .9 }, { modo: lado > 0 ? 'acena' : null, s: lado > 0 ? 6.5 : 6.5, fala: lado > 0 }, { modo: lado > 0 ? null : 'acena', s: 6.5, fala: lado < 0 }, { x: lado > 0 ? W + m : -m }]
      : [{ x: pt(a) }, { modo: 'acena', s: 2 }, { s: 6, fala: true, junto: 1 }, { x: pt(b) }, { modo: Math.random() < .5 ? 'pula' : 'senta', s: 3.6 }, { x: pt(a + .14) }, { s: 6.5, modo: 'acena', fala: true }, { x: lado > 0 ? W + m : -m }];
    el.addEventListener('click', () => { if (c.fuga) return; c.fuga = true; cala(c); c.acoes = [{ modo: 'pula', s: .9 }, { x: c.x > W / 2 ? W + m : -m }]; c.v *= 2.4; pede(); }); gente.push(c); return c;
  }
  const cala = c => { const f = c.el.firstChild; f.hidden = true; f.textContent = ''; }, diz = c => { const f = c.el.firstChild; f.className = 'fala ' + (c.x > W * .66 ? 'ad' : c.x < W * .34 ? 'ae' : ''); f.style.setProperty('--fd', '.1s'); f.innerHTML = fala(c.nome); f.hidden = false; };
  function sai(c) { descarta(c.g); c.so.removeFromParent(); c.el.remove(); gente.splice(gente.indexOf(c), 1); if (!gente.length) { cancelAnimationFrame(quadro); quadro = 0; cv.remove(); acabou?.(); } }
  const poe = c => { c.g.position.set(c.x, 12, 0); c.so.position.set(c.x, 13, -200); c.g.rotation.y = c.giro; c.el.style.left = Math.round(c.x) + 'px'; }, pede = () => { if (!quadro && gente.length && !document.hidden) quadro = requestAnimationFrame(anda); };
  function anda(agora) {
    quadro = 0; if (!gente.length) return; if (agora - antes < 24) { pede(); return; } const dt = lim((agora - antes) / 1000, 0, .08); antes = agora; t += dt;
    for (const c of [...gente]) {
      const a = c.acoes[0]; if (!a) { sai(c); continue; } let andando = 0, alvo = 0;
      if (a.x != null) { const d = a.x - c.x, p = c.v * dt; andando = 1; alvo = Math.sign(d) * 1.05; if (Math.abs(d) <= p) { c.x = a.x; c.acoes.shift(); } else c.x += Math.sign(d) * p; }
      else { if (a.t == null) { a.t = 0; if (a.fala) diz(c); } a.t += dt; alvo = a.vira || (a.fala || a.modo ? 0 : c.giro > 0 ? .5 : -.5); if (a.t > a.s) { if (a.fala) cala(c); c.acoes.shift(); } }
      c.giro += (alvo - c.giro) * Math.min(1, dt * 9); mexe(c.g, t * (c.fuga ? 1.7 : 1), andando, a.modo); poe(c);
    }
    if (gente.length) R.render(cena, cam); pede();
  }
  addEventListener('resize', () => { if (gente.length) { arruma(); pede(); } }); document.addEventListener('visibilitychange', () => { antes = performance.now(); pede(); });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); limpa(); }); function limpa() { for (const c of [...gente]) sai(c); }
  return {
    limpa, ocupado: () => gente.length > 0,
    solta(nome, dupla) {
      if (gente.length) return; arruma(); document.body.append(cv); antes = performance.now(); nome = NOMES.includes(nome) ? nome : NOMES[Math.floor(Math.random() * NOMES.length)]; const lado = Math.random() < .5 ? 1 : -1;
      if (calmo()) { const c = entra(nome, 1); c.x = W * .72; c.giro = 0; mexe(c.g, 1, 0, null); poe(c); diz(c); R.render(cena, cam); setTimeout(limpa, 8000); return; } // sem movimento: só aparece e fala
      if (dupla) { const L = NOMES.filter(n => n !== nome); entra(nome, 1, true); entra(L[Math.floor(Math.random() * L.length)], -1, true); } else entra(nome, lado); pede();
    }
  };
}

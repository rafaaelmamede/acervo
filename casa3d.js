/* Casa do Claude em 3D (three.js, licença MIT: github.com/mrdoob/three.js).
 * - Só é baixada na página Casa. Tudo é feito em código, em cubinhos (voxels): não há modelos externos.
 * - Peças separadas (ilha, 4 paredes, telhado, porta) para abrir a casa e ver por dentro.
 * - O boneco vai ao lugar da casa que corresponde à atividade recebida em estado().
 * - A cena para quando a aba está escondida ou fora da tela.
 */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

const PI = Math.PI, NX = 154, NY = 140, NZ = 132, CX = 72, CZ = 60, PISO = 24;
const lerp = (a, b, k) => a + (b - a) * k, lim = (v, a, b) => Math.max(a, Math.min(b, v));
const suave = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const respira = () => new Promise(r => setTimeout(r, 0));

/* ---------- acaso repetível e cores ---------- */
function hz(x, y = 0, z = 0) { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function ruido(x, y, z = 0) { // ruído suave
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = t => t * t * (3 - 2 * t), a = f(x - X), b = f(y - Y), c = f(z - Z);
  const n = (i, j, k) => hz(X + i, Y + j, Z + k);
  return lerp(lerp(lerp(n(0, 0, 0), n(1, 0, 0), a), lerp(n(0, 1, 0), n(1, 1, 0), a), b), lerp(lerp(n(0, 0, 1), n(1, 0, 1), a), lerp(n(0, 1, 1), n(1, 1, 1), a), b), c);
}
const luz = (c, f) => { const g = s => lim(Math.round(((c >> s) & 255) * f), 0, 255); return g(16) << 16 | g(8) << 8 | g(0); };
const mist = (a, b, k) => { const g = s => Math.round(lerp((a >> s) & 255, (b >> s) & 255, k)); return g(16) << 16 | g(8) << 8 | g(0); };
const BRILHA = 1 << 25, CHEIO = 1 << 24;

/* ---------- a grade de cubinhos (uma só, reaproveitada por peça) ---------- */
let V = null, lx = [];
const ix = (x, y, z) => x + NX * (y + NY * z);
function zera() { V = V || new Uint32Array(NX * NY * NZ); V.fill(0); lx = [NX, NY, NZ, 0, 0, 0]; }
function poe(x, y, z, c, brilha) {
  x = Math.round(x); y = Math.round(y); z = Math.round(z);
  if (x < 1 || y < 1 || z < 1 || x >= NX - 1 || y >= NY - 1 || z >= NZ - 1) return;
  if (typeof c === 'function') c = c(x, y, z); if (c == null) return;
  V[ix(x, y, z)] = c | CHEIO | (brilha ? BRILHA : 0);
  if (x < lx[0]) lx[0] = x; if (y < lx[1]) lx[1] = y; if (z < lx[2]) lx[2] = z; if (x > lx[3]) lx[3] = x; if (y > lx[4]) lx[4] = y; if (z > lx[5]) lx[5] = z;
}
function tira(x, y, z) { V[ix(x, y, z)] = 0; }
function caixa(x0, y0, z0, x1, y1, z1, c, b) { for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) poe(x, y, z, c, b); }
function bola(cx, cy, cz, r, c, ach = 1) { const R = Math.ceil(r); for (let z = -R; z <= R; z++) for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (x * x + (y / ach) * (y / ach) + z * z <= r * r) poe(cx + x, cy + y, cz + z, c); }
function disco(cx, y0, cz, r, h, c, b) { const R = Math.ceil(r); for (let y = 0; y < h; y++) { const q = typeof r === 'function' ? r(y) : r, Q = Math.ceil(q); for (let z = -Q; z <= Q; z++) for (let x = -Q; x <= Q; x++) if (x * x + z * z <= q * q + .4) poe(cx + x, y0 + y, cz + z, c, b); } }

/* transforma a grade em malha: só as faces visíveis, com sombra de canto (AO) gravada na cor */
const LIN = new Uint16Array(256).map((_, i) => Math.round(65535 * (i <= 10 ? i / 255 / 12.92 : Math.pow((i / 255 + .055) / 1.055, 2.4))));
const SOMBRA = [.42, .62, .82, 1];
function malhas({ baixo = false } = {}) {
  const St = [1, NX, NX * NY], sai = [novo(), novo()];
  function novo() { return { p: [], n: [], c: [], i: [], q: 0 }; }
  const p = [0, 0, 0], ao = [0, 0, 0, 0], K = [[0, 0], [1, 0], [1, 1], [0, 1]];
  for (let z = lx[2]; z <= lx[5]; z++) for (let y = lx[1]; y <= lx[4]; y++) for (let x = lx[0]; x <= lx[3]; x++) {
    const i = ix(x, y, z), v = V[i]; if (!v) continue; const g = sai[v & BRILHA ? 1 : 0], r = LIN[(v >> 16) & 255], gg = LIN[(v >> 8) & 255], b = LIN[v & 255];
    p[0] = x; p[1] = y; p[2] = z;
    for (let a = 0; a < 3; a++) for (let s = -1; s <= 1; s += 2) {
      if (a === 1 && s < 0 && !baixo) continue; const q = i + s * St[a]; if (V[q]) continue;
      const u = (a + 1) % 3, w = (a + 2) % 3;
      for (let k = 0; k < 4; k++) {
        const cu = K[k][0], cv = K[k][1], du = (cu ? 1 : -1) * St[u], dv = (cv ? 1 : -1) * St[w], o1 = V[q + du] ? 1 : 0, o2 = V[q + dv] ? 1 : 0;
        ao[k] = o1 && o2 ? 0 : 3 - o1 - o2 - (V[q + du + dv] ? 1 : 0); const f = SOMBRA[ao[k]];
        const c = [p[0], p[1], p[2]]; c[a] += s > 0 ? 1 : 0; c[u] += cu; c[w] += cv; g.p.push(c[0], c[1], c[2], 0);
        g.n.push(a === 0 ? s * 127 : 0, a === 1 ? s * 127 : 0, a === 2 ? s * 127 : 0, 0); g.c.push(r * f, gg * f, b * f, 65535);
      }
      const o = g.q * 4, vira = ao[0] + ao[2] < ao[1] + ao[3], t = vira ? [1, 2, 3, 1, 3, 0] : [0, 1, 2, 0, 2, 3];
      if (s < 0) t.reverse(); for (const e of t) g.i.push(o + e); g.q++;
    }
  }
  return sai.map(g => {
    if (!g.q) return null; const m = new THREE.BufferGeometry();
    m.setAttribute('position', new THREE.BufferAttribute(new Uint8Array(g.p), 4)); m.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(g.n), 4, true));
    m.setAttribute('color', new THREE.BufferAttribute(new Uint16Array(g.c), 4, true)); m.setIndex(new THREE.BufferAttribute(new Uint32Array(g.i), 1));
    m.computeBoundingSphere(); return m;
  });
}

/* ---------- materiais ---------- */
const mad = (base, eixo = 0) => (x, y, z) => { // madeira com veio ao longo do eixo
  const a = eixo === 0 ? x : eixo === 1 ? y : z, b = eixo === 0 ? y : x, c = eixo === 2 ? y : z, v = ruido(a * .07, b * .9, c * .9);
  return luz(base, .78 + v * .42 + (hz(b * 3 + c * 7, a >> 3) < .1 ? -.2 : 0));
};
const VIGA = 0x9a5f38, VIGA_E = 0x6d4029, TABUA = 0xa67550;
const reboco = (x, y, z) => { const v = ruido(x * .13, y * .13, z * .13), h = hz(x, y, z); return luz(mist(0xe9e6f4, 0xb9b4d8, v > .62 ? .75 : v * .5), .95 + h * .07); };
const rebocoIn = (x, y, z) => luz(mist(0xf3e3c4, 0xdcc098, ruido(x * .12, y * .12, z * .12)), .95 + hz(x, y, z) * .06);
const pedra = (base, t = 6) => (x, y, z) => { // pedras irregulares
  let m = 9e9, m2 = 9e9, id = 0; const X = Math.floor(x / t), Y = Math.floor(y / t), Z = Math.floor(z / t);
  for (let k = -1; k <= 1; k++) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const a = X + i, b = Y + j, c = Z + k, dx = (a + hz(a, b, c)) * t - x, dy = (b + hz(b, c, a)) * t - y, dz = (c + hz(c, a, b)) * t - z, d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (d < m) { m2 = m; m = d; id = hz(a, b, c + 9); } else if (d < m2) m2 = d;
  }
  return m2 - m < .9 ? luz(base, .55) : luz(base, .82 + id * .34 + hz(x, y, z) * .06);
};
const PEDRA = pedra(0x8f93a8), CHAO = pedra(0xb9a98a, 8), LAREIRA = pedra(0x9a8f92, 5);
const palha = (x, y, z) => luz(mist(0xe0a52e, 0xf4d069, hz(x, y >> 1, z)), .8 + hz(z, x, y) * .3);

/* ---------- telhado de telhas tortas ----------
   ao: eixo da cumeeira (0 = x, 2 = z); c: centro; meia: meia largura; beiral: quanto passa da parede */
function telhado({ ao, c, meia, beiral, a0, a1, base, incl, curva = 0, dt = 0, tel = 7, grossa = 3 }) {
  const am = (a0 + a1) / 2, al = (a1 - a0) / 2, alt = (d, a) => (d <= meia ? base + (meia - d) * incl : base - (d - meia) * incl * .62) + curva * Math.pow((a - am) / al, 2);
  const p = (a, y, t, cor) => ao === 0 ? poe(a, y, t, cor) : poe(t, y, a, cor);
  for (let a = a0; a <= a1; a++) for (let t = c - meia - beiral; t <= c + meia + beiral; t++) {
    const d = Math.abs(t - c), lado = t < c ? 1 : 0, y = alt(d, a), s0 = d * Math.hypot(1, incl);
    let fila = Math.floor(s0 / tel), col = Math.floor((a + hz(fila, lado, 5 + dt) * 9) / 8), s = s0 + hz(col, fila, lado + dt) * 2.4 + ruido(a * .4, fila) * 1.2;
    fila = Math.floor(s / tel); col = Math.floor((a + hz(fila, lado, 5 + dt) * 9) / 8);
    const fr = s / tel - fila, vao = Math.floor(a + hz(fila, lado, 5 + dt) * 9) % 8 === 0, h = hz(col, fila, 31 + lado + dt), des = d / (meia + beiral);
    let cor = mist(h < .3 ? 0x4a55d6 : h < .7 ? 0x3478cf : 0x2f63c0, 0xa79ae6, Math.pow(des, 2.2) * .85 + (h > .86 ? .2 : 0));
    cor = luz(cor, .84 + ruido(a * .25, s * .25, dt) * .3 + (fr > .82 ? .28 : fr < .16 ? -.24 : 0)); if (vao) cor = luz(cor, .58);
    if (h > .9 && ruido(a * .5, s * .5) > .7) cor = luz(cor, .7);
    const topo = Math.round(y + (fr > .5 ? 1 : 0) - (vao ? 1 : 0) + (h > .8 ? .6 : 0)), fundo = Math.floor(y - grossa - incl);
    for (let k = fundo; k <= topo; k++) p(a, k, t, k < y - grossa + 1 ? luz(VIGA_E, .8) : cor);
    if (a <= a0 + 1 || a >= a1 - 1) for (let k = 0; k < 4; k++) p(a, fundo - k, t, mad(VIGA, ao === 0 ? 2 : 0)); // tábua da empena
  }
  const pico = base + meia * incl; // cumeeira com as pontas em chifre
  for (let a = a0 - 6; a <= a1 + 6; a++) { const e = Math.max(0, Math.abs(a - am) - al + 5), y = Math.round(pico + curva * Math.pow(lim((a - am) / al, -1.1, 1.1), 2) + e * e * .042), g = e > 7 ? 1 : 2; for (let t = -g; t <= g; t++) for (let k = 0; k < 5; k++) p(a, y + k, c + t, mad(VIGA, ao)); }
  return alt;
}

/* ---------- peças ---------- */
const chaoR = (x, z) => { const a = Math.atan2(z - 62, x - 74); return Math.hypot((x - 74) / 71, (z - 62) / 60) / (1 - .05 + .05 * Math.sin(a * 5 + 1) + .035 * Math.sin(a * 9)); };
const chaoY = (x, z) => { const r = chaoR(x, z); return r > 1 ? 0 : r > .84 ? 14 : 20; };
const trilha = (x, z) => z > 86 && Math.abs(x - 60 - Math.sin((z - 86) * .13) * 4) < 7;

function ilha() {
  zera();
  for (let z = 1; z < NZ - 1; z++) for (let x = 1; x < NX - 1; x++) {
    const r = chaoR(x, z); if (r > 1) continue; const h = chaoY(x, z), f = h - 3 - Math.round((1 - r * r) * 12 + ruido(x * .15, z * .15) * 6 * (1 - r * .6));
    const n = ruido(x * .09, z * .09), cam = trilha(x, z);
    for (let y = Math.max(1, f); y <= h; y++) {
      let c = luz(mist(0x5b4656, 0x7c6052, ruido(x * .16, y * .35, z * .16)), .8 + hz(x, y, z) * .22);
      if (y >= h - 1) c = cam ? CHAO(x, 3, z) : h === 20 ? luz(mist(0xc58a30, 0x87753e, n > .55 ? .8 : n * .6), .86 + hz(x, z) * .24) : luz(mist(0x8a6d58, 0x9c7a45, n), .82 + hz(x, z) * .22);
      poe(x, y, z, c);
    }
    if (h === 20 && !cam && !(x > 37 && x < 107 && z > 31 && z < 89)) { // capim, mais cheio na beira
      const beira = r > .775, ch = hz(x, z, 3); if (ch < (beira ? .62 : .05)) for (let k = 1, q = 1 + Math.floor(hz(x, z, 4) * (beira ? 4 : 3)); k <= q; k++) poe(x, 20 + k, z, palha);
    }
    if (h === 14 && chaoR(x, z) < .87 && !cam && hz(x, z, 8) < .55) for (let k = 0; k < 5; k++) poe(x, 20 - k, z, hz(x, k, z) < .75 ? palha : null);
  }
  // degraus e pedras do caminho
  for (let i = 0; i < 3; i++) caixa(54, 15, 107 + i * 3, 69, 19 - i * 2, 109 + i * 3, PEDRA);
  // raízes e pontas de pedra embaixo
  for (let i = 0; i < 26; i++) { const x = 30 + hz(i, 1) * 90, z = 25 + hz(i, 2) * 78; if (chaoR(x, z) < .8) for (let y = 7, q = 3 + hz(i, 3) * 6; y > 7 - q; y--) disco(Math.round(x), y, Math.round(z), Math.max(.5, (y - 7 + q) * .5), 1, 0x5b4656); }

  // piso e alicerce
  caixa(38, 20, 32, 106, 22, 88, PEDRA);
  caixa(40, 21, 34, 104, 23, 86, (x, y, z) => { const t = Math.floor(z / 5), j = (x + t * 17) % 26 === 0; return luz(0x8a6a58, z % 5 === 0 || j ? .52 : .78 + hz(t, Math.floor((x + t * 17) / 26)) * .3 + ruido(x * .08, z * 1.2) * .16); });
  for (let x = -17; x <= 17; x++) for (let z = -12; z <= 12; z++) { const r = Math.hypot(x / 17, z / 12); if (r <= 1) poe(72 + x, 23, 60 + z, r > .92 ? 0xe6c88f : r > .82 ? 0x632024 : r > .72 ? 0xe6c88f : (Math.abs(x) + Math.abs(z)) % 9 < 2 ? 0xc98b5a : 0x8a2f35); }
  caixa(54, 21, 89, 66, 21, 91, PEDRA); caixa(55, 22, 87, 65, 22, 89, mad(VIGA_E));

  moveis(); fora();
  return malhas();
}

function moveis() {
  const E = 0x7a4a2c;
  // estante de livros
  caixa(45, 24, 37, 67, 52, 42, mad(E, 1)); for (let p = 0; p < 4; p++) {
    const y0 = 26 + p * 7; for (let x = 47; x <= 65; x++) for (let y = y0; y < y0 + 6; y++) for (let z = 39; z <= 42; z++) tira(x, y, z);
    let x = 47; while (x <= 65) { const l = 1 + Math.floor(hz(x, p) * 3), a = 3 + Math.floor(hz(x, p, 2) * 3), c = [0x632024, 0x2f5d8a, 0xd5b893, 0x3f7a55, 0x8a4f9e, 0xc4702d, 0x25344f][Math.floor(hz(x, p, 3) * 7)]; if (hz(x, p, 4) > .1) for (let i = x; i < Math.min(66, x + l); i++) for (let y = 0; y < a; y++) caixa(i, y0 + y, 39, i, y0 + y, 41, luz(c, y === a - 2 ? 1.4 : i === x ? 1.1 : .92)); x += l; }
  }
  caixa(44, 53, 37, 68, 53, 43, mad(VIGA));
  // lareira
  caixa(82, 24, 37, 99, 44, 43, LAREIRA); caixa(85, 45, 37, 96, 55, 41, LAREIRA); caixa(80, 42, 37, 101, 43, 45, mad(VIGA));
  for (let x = 86; x <= 95; x++) for (let y = 25; y <= 37; y++) if (y < 34 || Math.hypot(x - 90.5, y - 33) < 5) for (let z = 39; z <= 43; z++) tira(x, y, z);
  caixa(86, 24, 38, 95, 38, 38, 0x2a1a1c); caixa(87, 25, 40, 94, 26, 42, mad(0x5a3422)); caixa(88, 27, 41, 93, 27, 41, 0xff8a2b, true);
  caixa(84, 44, 39, 86, 48, 41, 0x3f7a55); caixa(97, 44, 40, 97, 47, 40, 0xf3e8d2); poe(97, 48, 40, 0xffc861, true); // vaso e vela
  // poltrona
  caixa(70, 24, 41, 80, 29, 51, 0x7b2a30); caixa(70, 30, 41, 80, 41, 43, 0x8a3238); caixa(69, 30, 43, 71, 34, 51, 0x8a3238); caixa(79, 30, 43, 81, 34, 51, 0x8a3238); caixa(72, 30, 44, 78, 30, 51, 0xa5474a); caixa(74, 36, 43, 76, 38, 44, 0xd5b893);
  // mesa com computador (encostada na parede da direita)
  caixa(91, 33, 55, 101, 34, 73, mad(TABUA, 2)); for (const [x, z] of [[91, 55], [91, 72], [100, 55], [100, 72]]) caixa(x, 24, z, x + 1, 32, z + 1, mad(E, 1));
  caixa(92, 27, 67, 100, 32, 72, mad(E, 2)); caixa(97, 35, 62, 99, 35, 66, 0x3a4152); caixa(98, 36, 63, 99, 37, 65, 0x3a4152); caixa(97, 38, 57, 99, 49, 71, 0x2b3142);
  caixa(92, 35, 60, 94, 35, 68, 0x3a4152); for (let z = 61; z <= 67; z++) for (let x = 92; x <= 94; x++) if ((x + z) % 2) poe(x, 35, z, 0x7f8aa6);
  disco(95, 35, 71, 1.4, 3, 0xf3e8d2); caixa(93, 35, 56, 96, 36, 58, 0x632024); caixa(93, 37, 56, 96, 37, 58, 0xd5b893);
  // globo
  disco(48, 24, 62, 3, 1, mad(E)); caixa(48, 25, 62, 48, 29, 62, mad(VIGA, 1)); caixa(43, 30, 62, 53, 30, 62, 0xd5a54a);
  bola(48, 35, 62, 5.4, (x, y, z) => ruido(x * .3, y * .3, z * .3 + 4) > .53 ? luz(0x6fa35a, .9 + hz(x, y, z) * .2) : luz(0x3f7fb8, .9 + hz(x, y, z) * .15));
  for (let a = 0; a < 64; a++) { const t = a / 64 * 2 * PI; poe(48, 35 + Math.sin(t) * 7, 62 + Math.cos(t) * 7, 0xd5a54a); }
  // mapa e quadros ficam nas paredes; bigorna no toco
  disco(74, 24, 79, 4.4, 5, (x, y, z) => luz(0x8a5a38, .8 + hz(x, z) * .3)); caixa(72, 29, 78, 76, 30, 80, 0x4a5064); caixa(73, 31, 78, 75, 32, 80, 0x4a5064); caixa(69, 33, 77, 78, 35, 81, (x, y) => luz(0x687089, y === 35 ? 1.3 : .95)); caixa(67, 34, 78, 68, 35, 80, 0x7d86a0);
  // bola de cristal na mesinha redonda
  disco(94, 24, 79, 1.6, 7, mad(E, 1)); disco(94, 31, 79, 5, 2, mad(TABUA)); disco(94, 33, 79, 5, 1, 0x4d3a7e); disco(94, 34, 79, 2.4, 1, 0xd5a54a); bola(94, 38, 79, 3.6, (x, y, z) => mist(0x9fd6ff, 0xc9a9ff, ruido(x * .4, y * .4, z * .4)));
  // baú e planta
  caixa(44, 24, 47, 50, 29, 54, mad(TABUA, 2)); caixa(44, 30, 47, 50, 31, 54, mad(VIGA, 2)); caixa(51, 28, 50, 51, 30, 51, 0xd5a54a);
  disco(47, 24, 79, 2.6, 5, 0xb5603c); for (let i = 0; i < 90; i++) { const a = hz(i, 1) * 6.3, r = hz(i, 2) * 4.2; poe(47 + Math.cos(a) * r * .8, 29 + hz(i, 3) * 10, 79 + Math.sin(a) * r * .8, luz(0x5fae4a, .7 + hz(i, 4) * .6)); }
}

function fora() {
  // lampião no poste
  caixa(43, 20, 97, 44, 47, 98, mad(VIGA, 1)); caixa(43, 45, 97, 51, 46, 98, mad(VIGA)); for (let i = 0; i < 4; i++) caixa(45 + i, 44 - 3 + i, 97, 45 + i, 44 - 3 + i, 98, mad(VIGA_E));
  caixa(50, 43, 97, 50, 44, 97, 0x3a3f4e); disco(50, 42, 97, 2, 1, 0x3a3f4e); disco(50, 41, 97, 3, 1, 0x3a3f4e); disco(50, 36, 97, 2, 5, 0xffc457, true); disco(50, 35, 97, 3, 1, 0x3a3f4e); for (const [a, b] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) caixa(50 + a, 36, 97 + b, 50 + a, 40, 97 + b, 0x3a3f4e);
  // barris, palha e caixotes
  const barril = (cx, y, cz) => disco(cx, y, cz, k => 4.6 + Math.sin(k / 12 * PI) * 1.4, 13, (x, yy, z) => (yy - y) % 9 === 2 ? 0x565c70 : luz(0x9a5a30, .75 + hz(Math.round(Math.atan2(z - cz, x - cx) * 3), 2) * .45));
  const pilha = (cx, cz, r, h) => { for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) { const d = Math.hypot(x, z) / r; if (d < 1) for (let y = 0, t = (1 - d * d) * h + hz(x + cx, z + cz) * 2; y <= t; y++) poe(cx + x, 20 + y, cz + z, palha); } };
  pilha(118, 74, 9, 7); pilha(112, 88, 7, 4); barril(114, 21, 63); barril(123, 21, 68);
  for (let k = 0; k < 13; k++) { const r = 4 + Math.sin(k / 12 * PI) * 1.3; for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) if (a * a + b * b <= r * r) poe(110 + k, 31 + a, 77 + b, k % 9 === 2 ? 0x565c70 : luz(0x6d4a7c, .8 + hz(a, b) * .4)); }
  const caixote = (x, y, z, s) => caixa(x, y, z, x + s, y + s, z + s, (a, b, c) => { const q = [a - x, b - y, c - z].filter(t => t === 0 || t === s).length; return luz(q > 1 ? 0x6d7a3e : 0x9aa35a, .85 + hz(a, b >> 1, c) * .25); });
  caixote(24, 21, 62, 9); caixote(26, 21, 74, 7); caixote(26, 31, 64, 6);
  // cerca
  let ant = null; for (let i = 0; i < 8; i++) { const a = 2.62 + i * .16, x = Math.round(74 + Math.cos(a) * 55), z = Math.round(62 + Math.sin(a) * 46), h = 11 + Math.round(hz(i, 7) * 3); caixa(x, 20, z, x + 1, 20 + h, z + 1, mad(0x8d7763, 1)); if (ant) for (let k = 0; k <= 24; k++) for (const y of [24, 28]) poe(lerp(ant[0], x, k / 24), y + Math.round(Math.sin(i * 2 + k * .1)), lerp(ant[1], z, k / 24), mad(0x9d8670)); ant = [x, z]; }
  // flores junto à porta, moita e cogumelos
  for (let i = 0; i < 9; i++) { const x = 70 + i * 3 + Math.round(hz(i, 5)), z = 91 + Math.round(hz(i, 6) * 3), c = [0xe88fd0, 0xf6e27a, 0xff8f6b, 0xb79cf5][i % 4]; caixa(x, 21, z, x, 23, z, 0x5fae4a); poe(x + 1, 22, z, 0x79c25c); for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) poe(x + a, 24 + (a || b ? 0 : 1), z + b, a || b ? c : 0xfff2b0); }
  for (let i = 0; i < 130; i++) { const a = hz(i, 11) * 6.3, r = hz(i, 12) * 5; poe(84 + Math.cos(a) * r, 21 + hz(i, 13) * (7 - r), 100 + Math.sin(a) * r, luz(0x86cf3e, .7 + hz(i, 14) * .6)); }
  for (const [x, z, h] of [[33, 88, 4], [36, 90, 3], [31, 91, 2]]) { caixa(x, 21, z, x, 20 + h, z, 0xf3e8d2); disco(x, 21 + h, z, 2, 1, 0xc23b3b); disco(x, 22 + h, z, 1, 1, 0xe35a4f); poe(x + 1, 22 + h, z, 0xf3e8d2); }
  // árvore torta
  const casca = (x, y, z) => luz(mist(0x5a56a0, 0x7f86c9, ruido(x * .3, y * .12, z * .3)), .78 + hz(x, y >> 1, z) * .3);
  const galho = (x, y, z, dx, dy, dz, r, n, s) => {
    for (let i = 0; i < n; i++) {
      const w = i * .16 + s; dx += Math.sin(w * 1.7) * .1; dz += Math.cos(w * 1.3 + s) * .09; dy += (hz(i, s * 10 | 0) - .42) * .12; const m = Math.hypot(dx, dy, dz) || 1; dx /= m; dy /= m; dz /= m; x += dx; y += dy; z += dz;
      const q = r * (1 - i / n * .62); bola(Math.round(x), Math.round(y), Math.round(z), Math.max(.6, q), casca);
      if (r > 1 && i > n * .3 && hz(i, s * 31 | 0, 2) < (r > 3 ? .1 : .13)) { const g = hz(i, s * 17 | 0, 5) * 6.3; galho(x, y, z, dx * .4 + Math.cos(g), .55, dz * .4 + Math.sin(g) * .8, q * .58, Math.round(n * .56), s + i * 1.37); }
      if (r <= 1.5 && i > n * .5 && hz(i, s * 13 | 0, 9) < .22) for (let k = 0; k < 7; k++) poe(x + hz(k, i) * 4 - 2, y + hz(k, i, 2) * 4 - 2, z + hz(k, i, 3) * 4 - 2, luz(0xb8304f, .7 + hz(k, i, 4) * .6));
    }
  };
  const tx = 130, tz = 50; galho(tx, 13, tz, .05, 1, 0, 6.2, 58, 1.2); galho(tx, 40, tz, -.5, .8, .2, 3.2, 44, 4.4); galho(tx + 1, 46, tz, .3, .9, -.3, 3, 46, 7.1);
  for (let i = 0; i < 6; i++) { const a = i * 1.05; galho(tx, 16, tz, Math.cos(a), -.18, Math.sin(a), 2.4, 12, i); }
  // gaivota pousada na cerca (a mesma do Acervo)
  caixa(18, 33, 57, 22, 35, 60, 0xf6f3ea); caixa(17, 34, 57, 19, 35, 60, 0x9aa3b4); caixa(22, 35, 58, 24, 38, 60, 0xf6f3ea); caixa(25, 36, 59, 26, 36, 59, 0xf0a63a); poe(24, 37, 60, 0x1b2333); poe(24, 37, 58, 0x1b2333);
}

/* parede em enxaimel. lado 0 frente, 1 direita, 2 fundo, 3 esquerda */
const COMP = [65, 47, 65, 47];
const JAN = [[{ u: 45, v: 17, l: 6, h: 7 }], [{ u: 9, v: 19, l: 5, h: 6 }, { u: 37, v: 17, l: 5, h: 7 }], [{ u: 33, v: 20, l: 4, h: 6 }], [{ u: 23, v: 21, l: 6, h: 6, redonda: true }]];
function parede(lado) {
  zera(); const L = COMP[lado], A = 32, js = JAN[lado], vert = lado % 2 ? 2 : 0;
  const p = (u, v, w, c, b) => lado === 0 ? poe(40 + u, 24 + v, 84 + w, c, b) : lado === 1 ? poe(102 + w, 24 + v, 37 + u, c, b) : lado === 2 ? poe(40 + u, 24 + v, 36 - w, c, b) : poe(42 - w, 24 + v, 37 + u, c, b);
  const n = Math.round(L / 16), passo = (L - 3) / n;
  const naJan = (u, v, f = 0) => js.find(j => j.redonda ? Math.hypot(u - j.u, v - j.v) <= j.l + f : Math.abs(u - j.u) <= j.l + f && v >= j.v - j.h - f && (v <= j.v + j.h - 3 || Math.hypot((u - j.u), (v - (j.v + j.h - 3)) * 1.25) <= j.l + f));
  for (let u = 0; u < L; u++) for (let v = 0; v < A; v++) {
    if (lado === 0 && u >= 15 && u <= 25 && (v <= 17 || Math.hypot(u - 20, v - 17) <= 5.4)) continue; // vão da porta
    const post = u % passo < 3 || u >= L - 3, viga = v < 3 || v > A - 4 || (v >= 14 && v < 16), cel = Math.floor(u / passo), fu = (u % passo - 3) / (passo - 3), fv = v < 14 ? (v - 3) / 11 : (v - 16) / 12;
    const diag = (cel + (v < 14 ? 0 : 1) + lado) % 2 === 0 && Math.abs((hz(cel, lado, v < 14 ? 1 : 2) < .5 ? fu : 1 - fu) - fv) < .13, porta = lado === 0 && Math.abs(u - 20) <= 8 && v <= 25 && (Math.abs(u - 20) > 5.4 || v > 17) && Math.hypot(u - 20, Math.max(0, v - 17)) < 8.2;
    const j = naJan(u, v), mold = !j && naJan(u, v, 1.6);
    if (j) { const cruz = Math.abs(u - j.u) < 1 || Math.abs(v - j.v) < 1; p(u, v, 0, cruz ? mad(VIGA, 1) : hz(u, v, lado) > .96 ? 0xdfe8ff : 0x2c3c66); p(u, v, 1, cruz ? mad(VIGA, 1) : mist(0xffd778, 0xff9f3d, lim((j.v + j.h - v) / 14, 0, 1)), !cruz); continue; }
    const m = post || viga || diag || mold || porta, cor = post ? mad(luz(VIGA, .86), 1) : mold || porta ? mad(TABUA, 1) : viga ? mad(VIGA, vert) : diag ? mad(luz(VIGA, .92), 1) : null;
    p(u, v, 0, m && !diag ? cor : rebocoIn); p(u, v, 1, m ? cor : v < 6 && ruido(u * .3, v * .4, lado) > .5 ? PEDRA : reboco); if (m) p(u, v, 2, cor); if (mold || porta) p(u, v, 3, cor);
  }
  for (const j of js) if (!j.redonda && lado !== 2) { // venezianas verdes e floreira
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) for (let v = -j.h; v <= j.h - 2; v++) { const u = j.u + s * (j.l + 2 + k), rip = (v + 20) % 4 === 0; p(u, j.v + v, 3, luz(0x58b768, (rip ? .68 : .95) + hz(u, v >> 1) * .16)); if (k === 0 || k === 5 || Math.abs(v) === j.h) p(u, j.v + v, 4, 0x6fd07c); }
    for (let u = -j.l - 1; u <= j.l + 1; u++) { for (let w = 3; w < 7; w++) for (let v = 0; v < 3; v++) p(j.u + u, j.v - j.h - 4 + v, w, mad(VIGA, vert)); for (let w = 3; w < 7; w++) if (hz(u, w, lado) < .7) { p(j.u + u, j.v - j.h - 1, w, 0x5fae4a); if (hz(u, w, 4) < .5) p(j.u + u, j.v - j.h, w, [0xe88fd0, 0xf6e27a, 0xb79cf5][(u + 40) % 3]); } }
  }
  if (lado === 3) { for (let u = 4; u < 14; u++) for (let v = 17; v < 25; v++) p(u, v, -1, u === 4 || u === 13 || v === 17 || v === 24 ? 0xd5a54a : mist(0x3f7fb8, 0xf3c58a, (v - 17) / 7)); } // quadro
  if (lado === 1) for (let u = 20; u < 34; u++) for (let v = 27; v < 29; v++) p(u, v, -1, mad(TABUA, 2));
  if (lado === 2) for (let u = 30; u < 43; u++) for (let v = 27; v < 28; v++) p(u, v, -1, 0xd5a54a);
  return malhas();
}

function porta() { // articulada na esquerda; a origem é a dobradiça
  zera(); for (let u = 0; u <= 10; u++) for (let v = 0; v < 23; v++) if (v <= 17 || Math.hypot(u - 5, v - 17) <= 5.4) for (let w = 0; w < 2; w++) poe(1 + u, 1 + v, 1 + w, (v === 4 || v === 16) && w ? 0x4a5064 : luz(0x7d4a2a, (u % 3 === 0 ? .62 : .95) + hz(u, v >> 2) * .22));
  caixa(9, 10, 3, 9, 12, 3, 0xd5a54a); return malhas({ baixo: true });
}

function cobertura() {
  zera(); const base = { ao: 0, c: 60, meia: 26, beiral: 8, a0: 34, a1: 110, base: 56, incl: 1.12, curva: 5 }, am = 72, al = 38;
  const alt = (z, x) => 56 + (26 - Math.abs(z - 60)) * 1.12 + 5 * Math.pow((x - am) / al, 2);
  for (const [x0, x1, s] of [[40, 42, -1], [102, 104, 1]]) for (let x = x0; x <= x1; x++) for (let z = 34; z <= 86; z++) for (let y = 55, t = alt(z, x) - 3; y <= t; y++) { // empenas
    const f = s < 0 ? x === x0 : x === x1, d = Math.abs(z - 60), r = Math.hypot(d, y - 68), jan = r < 4.6, mold = r < 6.6, t2 = d < 2 || y < 58 || Math.abs(d - (t - y) * .62 - 1) < 1.6 || y > t - 4;
    if (jan) { poe(x, y, z, d < 1 || Math.abs(y - 68) < 1 ? mad(VIGA) : 0xffbe55, !(d < 1 || Math.abs(y - 68) < 1)); continue; } poe(x, y, z, mold ? mad(TABUA) : t2 ? mad(VIGA, 1) : reboco); if ((mold || t2) && f) poe(x + s, y, z, mold ? mad(TABUA) : mad(VIGA, 1));
  }
  telhado(base);
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const x = 40 + i * 10.6; for (let k = 0; k < 9; k++) { const z = 60 + s * (27 + k); caixa(Math.round(x), Math.round(50 - k * .7), z, Math.round(x) + 2, Math.round(52 - k * .7), z, mad(VIGA_E, 2)); } } // caibros
  // torre
  const casaco = (x0, x1, z0, z1, y0, y1, js) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
    const bx = x === x0 || x === x1, bz = z === z0 || z === z1; if (!bx && !bz) continue; const cx = Math.min(x - x0, x1 - x), cz = Math.min(z - z0, z1 - z), canto = cx < 3 && cz < 3, vg = y > y1 - 3 || (y - y0) % 13 < 2;
    const m = canto || vg, c = canto ? mad(VIGA, 1) : vg ? mad(VIGA, bx ? 2 : 0) : reboco; poe(x, y, z, c); if (m) { if (bx) poe(x + (x === x0 ? -1 : 1), y, z, c); if (bz) poe(x, y, z + (z === z0 ? -1 : 1), c); }
  } for (const f of js) f(); };
  const janF = (cx, cy, z, l, h) => { for (let u = -l - 2; u <= l + 2; u++) for (let v = -h - 2; v <= h + 2; v++) { const fora = Math.abs(u) > l || v < -h || (v > h - l && Math.hypot(u, v - h + l) > l + .4); if (fora && v > h - l && Math.hypot(u, v - h + l) > l + 2.4) continue; const g = u === 0 || v === -1; poe(cx + u, cy + v, z, fora ? mad(TABUA, 1) : g ? 0x58b768 : 0xffc861, !fora && !g); if (fora) poe(cx + u, cy + v, z + 1, mad(TABUA, 1)); }
    for (let u = -l - 1; u <= l + 1; u++) for (let v = 0; v < 6; v++) { const c = v % 3 === 1 ? 0x3f8f50 : 0x67c776; poe(cx + u, cy - h - 1 + v, z + 2 + (v > 4 ? 1 : 0), (u + l + 1) % 4 === 0 || v % 3 !== 1 ? c : null); } };
  casaco(45, 63, 50, 68, 62, 101, [() => janF(54, 93, 68, 4, 7), () => { for (let z = -6; z <= 6; z++) for (let y = -6; y <= 6; y++) { const r = Math.hypot(z, y); if (r <= 6) { const g = z === 0 || y === 0; poe(45, 92 + y, 59 + z, r > 4 ? mad(TABUA) : g ? mad(VIGA) : 0xffb347, r <= 4 && !g); if (r > 4) poe(44, 92 + y, 59 + z, mad(TABUA)); } } }]);
  for (let x = 46; x <= 62; x++) for (const z of [50, 51, 67, 68]) for (let y = 101, t = 103 + (9 - Math.abs(x - 54)) * 1.25 - 3; y <= t; y++) poe(x, y, z, reboco);
  telhado({ ao: 2, c: 54, meia: 9, beiral: 6, a0: 45, a1: 73, base: 103, incl: 1.25, curva: 3, dt: 40, tel: 6 });
  // água-furtada
  casaco(79, 97, 66, 90, 58, 76, [() => janF(88, 68, 90, 5, 6)]);
  for (let x = 80; x <= 96; x++) for (let y = 76, t = 77 + (9 - Math.abs(x - 88)) * 1.1 - 3; y <= t; y++) { poe(x, y, 89, reboco); poe(x, y, 90, Math.abs(x - 88) < 2 ? mad(VIGA, 1) : reboco); }
  telhado({ ao: 2, c: 88, meia: 9, beiral: 5, a0: 62, a1: 95, base: 77, incl: 1.1, curva: 3, dt: 80, tel: 6 });
  // chaminé de metal
  const ferro = (x, y, z) => luz(0x7b8092, .72 + ruido(x * .3, y * .2, z * .3) * .5 + (y % 11 === 0 ? -.25 : 0)); disco(92, 66, 44, 6, 8, PEDRA); disco(92, 74, 44, 4, 20, ferro); disco(92, 92, 44, 5, 2, ferro); for (const [a, b] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) caixa(92 + a, 94, 44 + b, 92 + a, 97, 44 + b, 0x4a5064); disco(92, 98, 44, k => 7.4 - k * .52, 14, ferro);
  return malhas({ baixo: true });
}

/* ---------- o boneco ---------- */
const BARRO = 0xef8a66;
function pecaBoneco(f) { zera(); f(); return malhas({ baixo: true })[0]; }
function boneco(mat) {
  const cor = (x, y, z) => luz(BARRO, (y < 3 ? .84 : y > 10 ? 1.1 : 1) * (.97 + hz(x, y, z) * .06)), g = new THREE.Group(), corpo = new THREE.Group(), e = .82;
  const add = (pai, geo, ox, oy, oz) => { const q = new THREE.Group(), m = new THREE.Mesh(geo, mat); m.position.set(ox, oy, oz); m.receiveShadow = true; q.add(m); pai.add(q); return q; };
  const cp = pecaBoneco(() => { for (let x = 1; x <= 16; x++) for (let y = 1; y <= 11; y++) for (let z = 1; z <= 10; z++) { const q = (x === 1 || x === 16) + (y === 11 || y === 1) + (z === 1 || z === 10); if (q < 2) poe(x, y, z, cor); } });
  add(corpo, cp, -9, -1, -6); corpo.position.y = 4;
  const olho = pecaBoneco(() => caixa(1, 1, 1, 2, 3, 1, 0x1d1512)), olhos = [-4.5, 2.5].map(x => { const o = add(corpo, olho, -1, -2.5, -1); o.position.set(x, 7, 5.05); return o; });
  const br = pecaBoneco(() => caixa(1, 1, 1, 3, 4, 4, cor)), bracos = [-1, 1].map(s => { const b = add(corpo, br, s < 0 ? -4 : -1, -4.5, -3); b.position.set(s * 8, 6.5, 0); return b; });
  const pe = pecaBoneco(() => caixa(1, 1, 1, 2, 4, 2, x => luz(BARRO, .82))), pes = [[-6, 2], [-3, -2], [3, 2], [6, -2]].map(([x, z]) => { const p = add(g, pe, -2, -5, -2); p.position.set(x, 4, z); return p; });
  // objetos que ele segura
  const coisa = (f, ox, oy, oz) => { const q = add(corpo, pecaBoneco(f), ox, oy, oz); q.visible = false; return q; };
  const livro = coisa(() => { caixa(1, 1, 1, 13, 1, 9, 0x632024); caixa(2, 2, 2, 6, 2, 8, 0xfff6dd); caixa(8, 2, 2, 12, 2, 8, 0xfff6dd); for (let z = 3; z < 8; z += 2) { caixa(3, 2, z, 5, 2, z, 0xb9a888); caixa(9, 2, z, 11, 2, z, 0xb9a888); } }, -8, 0, -1); livro.position.set(0, 2.5, 7.5); livro.rotation.x = .5;
  const carta = coisa(() => { caixa(1, 1, 1, 12, 8, 1, 0xfff6dd); for (let i = 0; i < 6; i++) { poe(1 + i, 8 - i, 1, 0xcbb68f); poe(12 - i, 8 - i, 1, 0xcbb68f); } caixa(6, 3, 1, 7, 4, 2, 0xa8323a); }, -7, -1, -1); carta.position.set(0, 14, 2);
  const mao = (f, ox, oy, oz) => { const q = add(bracos[1], pecaBoneco(f), ox, oy, oz); q.visible = false; return q; };
  const martelo = mao(() => { caixa(3, 1, 2, 4, 10, 3, 0x9a5f38); caixa(1, 10, 1, 6, 13, 4, 0x7d86a0); }, -2, -1, -3); martelo.position.set(1, 0, 2); martelo.rotation.x = .9;
  const lupa = mao(() => { caixa(4, 1, 1, 5, 5, 1, 0x7a4a2c); for (let a = 0; a < 40; a++) poe(5 + Math.cos(a / 6.4) * 3.4, 9 + Math.sin(a / 6.4) * 3.4, 1, 0xd5a54a); for (let x = 3; x <= 7; x++) for (let y = 7; y <= 11; y++) if (!V[ix(x, y, 1)]) poe(x, y, 1, 0xcfe9ff); }, -5, -2, -1); lupa.position.set(1, 0, 3); lupa.rotation.x = .5;
  g.add(corpo); g.scale.setScalar(e); g.userData = { corpo, olhos, bracos, pes, livro, carta, martelo, lupa }; return g;
}

/* balão em pixels acima da cabeça */
const LETRA = { '!': ['..##..', '..##..', '..##..', '..##..', '......', '..##..'], '?': ['.####.', '##..##', '...##.', '..##..', '......', '..##..'], '…': ['......', '......', '......', '##.##.', '##.##.', '......'], z: ['......', '#####.', '...#..', '..#...', '#####.', '......'], v: ['.....#', '....##', '#..##.', '####..', '.##...', '......'] };
function balao(k) {
  const c = document.createElement('canvas'); c.width = c.height = 14; const x = c.getContext('2d');
  if (k !== 'z') { x.fillStyle = '#fffdf8'; x.fillRect(1, 0, 12, 11); x.fillRect(0, 1, 14, 9); x.fillRect(6, 11, 3, 1); x.fillRect(7, 12, 1, 1); }
  x.fillStyle = k === '!' ? '#a8323a' : k === 'v' ? '#3f8f50' : k === 'z' ? '#dfe4ff' : '#25344f'; LETRA[k].forEach((l, j) => [...l].forEach((p, i) => p === '#' && x.fillRect(4 + i, 3 + j, 1, 1)));
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); s.scale.setScalar(12); s.visible = false; s.renderOrder = 9; return s;
}

/* onde ele fica e para onde olha em cada atividade (x, z, giro, altura) */
const LUGAR = {
  recebendo: [60, 76, 0], pensando: [72, 61, -.4], lendo: [61, 51, -.3], pesquisando: [59, 61, -1.1], escrevendo: [83, 61, .5], executando: [74, 69, 0],
  testando: [85, 74, .5], esperando: [60, 97, 0], pronto: [72, 61, -.5], descansando: [75, 48, -.25, 7]
};
const FALA = { esperando: '!', pensando: '…', descansando: 'z', pronto: 'v' };

export async function criaCasa(cb = {}) {
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }), cv = R.domElement; cv.className = 'casa-cv'; cv.tabIndex = 0; cv.setAttribute('role', 'img');
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.localClippingEnabled = true; R.toneMapping = THREE.NoToneMapping;
  const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 20, 1600), corte = new THREE.Plane(new THREE.Vector3(0, 1, 0), -PISO);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), acesa = new THREE.MeshBasicMaterial({ vertexColors: true });
  const matP = new THREE.MeshLambertMaterial({ vertexColors: true, clippingPlanes: [corte], clipShadows: true }), acesaP = new THREE.MeshBasicMaterial({ vertexColors: true, clippingPlanes: [corte] });
  const peca = ([a, b], m = mat, n = acesa) => { const g = new THREE.Group(); if (a) { const x = new THREE.Mesh(a, m); x.castShadow = x.receiveShadow = true; g.add(x); } if (b) g.add(new THREE.Mesh(b, n)); cena.add(g); return g; };

  peca(ilha()); await respira();
  const paredes = []; for (let i = 0; i < 4; i++) { paredes.push(peca(parede(i), matP, acesaP)); await respira(); }
  const teto = peca(cobertura()); await respira();
  const folha = peca(porta(), matP, acesaP); folha.children[0].position.set(-1, -1, -1); folha.position.set(55, PISO, 85);
  const bon = boneco(mat); cena.add(bon); const B = bon.userData; V = null;

  // luzes: lua fria, preenchimento lilás, fogo e lampião
  cena.add(new THREE.HemisphereLight(0xcfd4ff, 0x6a4a3a, 1.5));
  const lua = new THREE.DirectionalLight(0xfff1dc, 2.5); lua.position.set(-60, 190, 190); lua.target.position.set(72, 40, 60); cena.add(lua, lua.target); lua.castShadow = true; lua.shadow.mapSize.set(2048, 2048); lua.shadow.bias = -.0006; lua.shadow.normalBias = 1; Object.assign(lua.shadow.camera, { left: -95, right: 95, top: 95, bottom: -95, near: 60, far: 420 }); lua.shadow.radius = 2;
  const fogo = new THREE.PointLight(0xff8a3c, 0, 70, 1.4); fogo.position.set(90, 33, 50); const lamp = new THREE.PointLight(0xffb04a, 900, 60, 1.6); lamp.position.set(50, 36, 101); cena.add(fogo, lamp);

  // chamas, tela do computador, sombra do boneco, balões
  const cubo = new THREE.BoxGeometry(1, 1, 1); cubo.translate(0, .5, 0);
  const chamas = [0, 1, 2, 3, 4].map(i => { const m = new THREE.Mesh(cubo, new THREE.MeshBasicMaterial({ color: [0xff6a1f, 0xffa62b, 0xffd75e][i % 3] })); m.position.set(88 + i * 1.3, 27, 41 + (i % 2)); cena.add(m); return m; });
  const tc = document.createElement('canvas'); tc.width = 40; tc.height = 32; const tx = tc.getContext('2d'), tt = new THREE.CanvasTexture(tc); tt.magFilter = tt.minFilter = THREE.NearestFilter; tt.generateMipmaps = false; tt.colorSpace = THREE.SRGBColorSpace;
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(13, 10), new THREE.MeshBasicMaterial({ map: tt })); tela.position.set(96.9, 44, 64.5); tela.rotation.y = -PI / 2; cena.add(tela);
  function pintaTela(n, on) { tx.fillStyle = on ? '#16203a' : '#10151f'; tx.fillRect(0, 0, 40, 32); if (!on) { tx.fillStyle = '#d97757'; tx.fillRect(18, 14, 4, 3); tt.needsUpdate = true; return; } for (let l = 0; l < 9; l++) { const k = l + (n >> 3), rec = Math.floor(hz(k, 1) * 4) * 3; let x = 3 + rec; for (let p = 0; p < 3; p++) { let w = 3 + Math.floor(hz(k, p, 2) * 8); if (l === 8) w = Math.max(0, Math.min(w, (n % 8) * 4 + 3 - x)); if (w <= 0 || x + w > 38) break; tx.fillStyle = ['#7fd1a0', '#f0a585', '#8fb8ff', '#f3e8d2'][Math.floor(hz(k, p, 3) * 4)]; tx.fillRect(x, 3 + l * 3, w, 2); x += w + 1; } } tt.needsUpdate = true; }
  const pe = new THREE.Mesh(new THREE.CircleGeometry(8, 20), new THREE.MeshBasicMaterial({ color: 0x1a0f18, transparent: true, opacity: .32, depthWrite: false })); pe.rotation.x = -PI / 2; cena.add(pe);
  const baloes = {}; for (const k of ['!', '?', '…', 'z', 'v']) { baloes[k] = balao(k); cena.add(baloes[k]); }
  // faíscas, vagalumes, fumaça e papel picado: um só conjunto de cubinhos
  const NP = 90, po = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ transparent: true, opacity: .92 }), NP), graos = [], M = new THREE.Matrix4(), C = new THREE.Color(); po.frustumCulled = false; cena.add(po);
  const solta = (x, y, z, vx, vy, vz, vida, t, cor, g = 0) => { if (graos.length < NP) graos.push({ x, y, z, vx, vy, vz, vida, v0: vida, t, cor, g }); };

  /* ---------- estado ---------- */
  let lento = 34, nitidez = 2, slot = null, W = 0, H = 0, vivo = true, quadro = 0, antes = 0, tempo = 0, naTela = true, dentro = false, ab = 0, atv = 'descansando', desde = 0, rota = [], passo = 0, ultTela = -1, suja = 3;
  const desce = [0, 0, 0, 0], v3 = { az: -.5, azA: -.5, el: .36, elA: .36 }, alvo = new THREE.Vector3(), pos = { x: LUGAR.descansando[0], z: LUGAR.descansando[1], y: 7, giro: LUGAR.descansando[2] }; let abrePorta = 0;
  const piso = z => z > 88 ? 21 : PISO;
  function vai(k, ja) {
    const L = LUGAR[k]; const fora = z => z > 84; rota = []; const meio = [[60, 76], [60, 90]];
    if (ja || calmo()) { pos.x = L[0]; pos.z = L[1]; pos.giro = L[2]; pos.y = L[3] || 0; return; }
    if (fora(pos.z) && !fora(L[1])) rota.push(meio[1], meio[0]);
    if (Math.hypot(pos.x - L[0], pos.z - L[1]) > 14 && k !== 'recebendo') rota.push([70, 62]);
    if (!fora(pos.z) && fora(L[1])) rota.push(meio[0], meio[1]);
    rota.push([L[0], L[1]]);
  }

  function arruma() {
    W = Math.max(280, slot.clientWidth); H = slot.clientHeight || 480; const cel = W < 700;
    R.setPixelRatio(Math.min(devicePixelRatio || 1, cel ? 1.75 : 2, nitidez)); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); pede();
  }
  const roda = () => slot && vivo && naTela && !document.hidden;
  function pede() { if (!quadro && roda()) quadro = requestAnimationFrame(anda); }

  function anda(agora) {
    quadro = 0; if (!roda()) return; const parado = calmo();
    if (!parado && agora - antes < 30) { pede(); return; } // cerca de 30 quadros por segundo
    const real = agora - antes, dt = lim(real / 1000, 0, .12); antes = agora; if (!parado && real < 400) { lento = lerp(lento, real, .04); if (lento > 58 && nitidez > 1) { nitidez = Math.max(1, nitidez - .4); lento = 34; arruma(); } } // aparelho fraco: menos nitidez, mesma cena
    if (!parado) tempo += dt; const t = tempo, f = k => parado ? 1 : 1 - Math.exp(-dt * k);

    // abrir e fechar a casa
    const ma = dentro ? 1 : 0; let mexe = false;
    if (ab !== ma) { ab = parado ? ma : lim(ab + Math.sign(ma - ab) * dt / 1.3, 0, 1); mexe = true; }
    const a = suave(ab); teto.position.y = a * 150; teto.visible = ab < 1;
    v3.az += (v3.azA - v3.az) * f(9); v3.el += (v3.elA - v3.el) * f(9);
    [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([x, z], i) => { const d = dentro && Math.sin(v3.az) * x + Math.cos(v3.az) * z > .12 ? 1 : 0; if (Math.abs(desce[i] - d) > .002) { desce[i] = parado ? d : lim(desce[i] + Math.sign(d - desce[i]) * dt * 1.5, 0, 1); mexe = true; } paredes[i].position.y = -29 * suave(desce[i]); });
    folha.position.y = PISO - 29 * suave(desce[0]); folha.visible = desce[0] < .95;
    if (mexe || suja > 0) { R.shadowMap.needsUpdate = true; suja--; }

    // andar
    let anda = 0; if (rota.length) {
      const [x, z] = rota[0], dx = x - pos.x, dz = z - pos.z, d = Math.hypot(dx, dz), v = 40 * dt; if (d <= v) { pos.x = x; pos.z = z; rota.shift(); if (!rota.length) desde = t; } else { pos.x += dx / d * v; pos.z += dz / d * v; anda = 1; }
      if (d > .5) viraPara(Math.atan2(dx, dz), 12); passo += dt * 13; pos.y += (0 - pos.y) * f(10);
    } else { viraPara(LUGAR[atv][2] + (atv === 'pensando' ? Math.sin(t * .7) * .7 : 0), 8); pos.y += ((LUGAR[atv][3] || 0) - pos.y) * f(8); }
    function viraPara(g, k) { let d = g - pos.giro; d = Math.atan2(Math.sin(d), Math.cos(d)); pos.giro += d * f(k); }
    const perto = pos.z > 74 && pos.x < 68 && pos.x > 52 && (rota.length || pos.z > 86); abrePorta += ((perto ? 1 : 0) - abrePorta) * f(7); folha.rotation.y = -abrePorta * 1.9; if (Math.abs((perto ? 1 : 0) - abrePorta) > .01 && desce[0] < .95) R.shadowMap.needsUpdate = true;

    // pose
    const at = anda || rota.length ? null : atv, p = t - desde, [be, bd] = B.bracos, S = Math.sin; let pulo = 0, inc = 0, tomba = 0; be.rotation.set(0, 0, 0); bd.rotation.set(0, 0, 0);
    B.livro.visible = at === 'lendo'; B.martelo.visible = at === 'executando'; B.lupa.visible = at === 'pesquisando'; B.carta.visible = atv === 'recebendo';
    B.pes.forEach((q, i) => { q.rotation.x = anda ? S(passo + i * PI / 2 * (i % 2 ? 1 : 3)) * .7 : 0; q.visible = at !== 'descansando' || i % 2 === 0; if (at === 'descansando') q.rotation.x = -1.3; });
    if (anda) { pulo = Math.abs(S(passo)) * 1.1; be.rotation.x = S(passo) * .5; bd.rotation.x = -S(passo) * .5; }
    else if (at === 'escrevendo') { be.rotation.x = -.9 + S(t * 19) * .28; bd.rotation.x = -.9 + S(t * 23 + 1) * .28; pulo = Math.abs(S(t * 9)) * .3; inc = .06; }
    else if (at === 'executando') { const m = (t * 1.5) % 1, g = m < .55 ? -2.1 * suave(m / .55) : -2.1 + 2.5 * Math.min(1, (m - .55) / .12); bd.rotation.x = Math.min(g, .15) - .35; inc = m > .6 && m < .85 ? .12 : 0; if (m > .66 && passo !== Math.floor(t * 1.5) + .5) { passo = Math.floor(t * 1.5) + .5; for (let i = 0; i < 9; i++) solta(74, 37, 78, (hz(i, passo * 2) - .5) * 34, 12 + hz(i, passo * 2, 1) * 22, (hz(i, passo * 2, 2) - .3) * 26, .55, 1, i % 2 ? 0xffd75e : 0xff8a2b, 70); } }
    else if (at === 'pesquisando') { bd.rotation.x = -1.2 + S(t * 1.6) * .25; bd.rotation.z = S(t * 1.1) * .3; inc = .1 + S(t * 1.6) * .05; tomba = S(t * 1.1) * .06; }
    else if (at === 'lendo') { be.rotation.x = bd.rotation.x = -1; inc = .06; tomba = S(t * .8) * .03; }
    else if (at === 'testando') { be.rotation.x = -1.3 + S(t * 2.2) * .25; bd.rotation.x = -1.3 - S(t * 2.2) * .25; if (hz(Math.floor(t * 30), 8) < .16) solta(94 + S(t * 9) * 5, 38, 79 + Math.cos(t * 9) * 5, 0, 7, 0, 1, .9, hz(Math.floor(t * 30)) < .5 ? 0x9fd6ff : 0xc9a9ff); }
    else if (at === 'esperando') { bd.rotation.z = 2.3 + S(t * 9) * .35; pulo = Math.abs(S(t * 3)) * .7; }
    else if (at === 'recebendo') { be.rotation.z = -2.5; bd.rotation.z = 2.5; pulo = Math.abs(S(t * 7)) * 1.6; }
    else if (at === 'pensando') { bd.rotation.x = -2; bd.rotation.z = -.4; tomba = S(t * 1.2) * .06; }
    else if (at === 'pronto') { be.rotation.z = -2.4 + S(t * 14) * .3; bd.rotation.z = 2.4 - S(t * 14) * .3; pulo = Math.abs(S(t * 5)) * 5; if (p < 3 && hz(Math.floor(t * 30), 3) < .6) { const n = Math.floor(t * 97); solta(72 + hz(n) * 26 - 13, 52, 61 + hz(n, 2) * 20 - 10, S(n) * 5, 2, Math.cos(n) * 5, 1.7, 1.2, [0xe88fd0, 0xf6e27a, 0x7fd1a0, 0x8fb8ff, 0xd97757][n % 5], 22); } }
    else if (at === 'descansando') { inc = .1 + S(t * 1.3) * .035; }
    if (atv === 'recebendo') { be.rotation.z = -2.5; bd.rotation.z = 2.5; }
    const pisca = at === 'descansando' ? .16 : (t % 3.7) < .13 ? .15 : 1; B.olhos.forEach(o => { o.scale.y = pisca; });
    B.corpo.position.y = 4 + pulo; B.corpo.rotation.set(inc, 0, tomba); B.corpo.scale.y = at === 'descansando' ? 1 + S(t * 1.3) * .025 : 1; const chao = piso(pos.z) + pos.y; bon.position.set(pos.x, chao, pos.z); bon.rotation.y = pos.giro; pe.position.set(pos.x, chao + .12, pos.z); pe.scale.setScalar(1 - pulo * .05); pe.visible = at !== 'descansando';
    const fala = !anda && FALA[atv]; for (const k in baloes) { const b = baloes[k]; b.visible = k === fala && (ab > .6 || atv === 'esperando'); if (b.visible) { b.position.set(pos.x + (k === 'z' ? 7 : 0), chao + 24 + pulo * .8 + S(t * 2.2) * .8, pos.z); if (k === 'z') { const z = (t * .45) % 1; b.position.y += z * 9 - 4; b.material.opacity = parado ? 1 : S(z * PI); } } }

    // vida da casa
    chamas.forEach((c, i) => { c.scale.set(1.6, 3 + Math.abs(S(t * (7 + i) + i * 2)) * 5 * (i === 2 ? 1.5 : 1), 1.4); }); fogo.intensity = a * (330 + S(t * 11) * 60 + S(t * 17) * 40); lamp.intensity = 850 + S(t * 6) * 60;
    const nt = Math.floor(t * 8), lig = at === 'escrevendo'; if (nt !== ultTela || lig !== pintaTela.lig) { if (lig || lig !== pintaTela.lig) pintaTela(nt, lig); ultTela = nt; pintaTela.lig = lig; }
    if (!parado) { const n = Math.floor(t * 30); if (ab < .3 && hz(n, 1) < .28) solta(92 + S(n) * 2, 112, 44, 2 + hz(n, 2) * 3, 7, hz(n, 3) * 3 - 1, 3, 2.2, 0x9a9ec4); if (hz(n, 4) < .07) solta(50 + (hz(n, 5) - .5) * 30, 24 + hz(n, 6) * 16, 98 + (hz(n, 7) - .5) * 16, S(n) * 3, 2, Math.cos(n) * 3, 3, .8, 0xffd75e); }
    for (let i = graos.length - 1; i >= 0; i--) { const g = graos[i]; g.vida -= dt; if (g.vida <= 0) { graos.splice(i, 1); continue; } g.vy -= g.g * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.z += g.vz * dt; }
    po.count = graos.length; graos.forEach((g, i) => { const s = g.t * S(PI * lim(g.vida / g.v0, .03, .97)); M.makeScale(s, s, s).setPosition(g.x, g.y, g.z); po.setMatrixAt(i, M); po.setColorAt(i, C.setHex(g.cor)); }); po.instanceMatrix.needsUpdate = true; if (po.instanceColor) po.instanceColor.needsUpdate = true;

    // câmera
    const r = lerp(76, 49, a), rx = lerp(75, 50, a), tg = Math.tan(cam.fov * PI / 360), D = Math.max(r / tg, rx / (tg * cam.aspect)), el = lim(v3.el + a * .42, .1, 1.35); alvo.set(lerp(77, 72, a), lerp(60, 36, a), 60);
    cam.position.set(alvo.x + Math.sin(v3.az) * Math.cos(el) * D, alvo.y + Math.sin(el) * D, alvo.z + Math.cos(v3.az) * Math.cos(el) * D); cam.lookAt(alvo); R.render(cena, cam);
    if (!parado || mexe || suja > 0) pede();
  }

  /* ---------- girar com o dedo, o mouse ou as setas ---------- */
  let dedo = null;
  cv.addEventListener('pointerdown', e => { if (e.button) return; dedo = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (_) { } cv.classList.add('pega'); });
  cv.addEventListener('pointermove', e => { if (!dedo) return; v3.azA -= (e.clientX - dedo.x) * .008; if (e.pointerType === 'mouse') v3.elA = lim(v3.elA + (e.clientY - dedo.y) * .005, .1, .85); dedo.x = e.clientX; dedo.y = e.clientY; pede(); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { dedo = null; cv.classList.remove('pega'); });
  cv.addEventListener('keydown', e => { const k = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (!k) return; e.preventDefault(); v3.azA += k[0]; v3.elA = lim(v3.elA + k[1], .1, .85); pede(); });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vivo = false; cb.falhou?.(); });
  document.addEventListener('visibilitychange', () => { antes = performance.now(); pede(); });
  const ro = new ResizeObserver(() => { if (slot && (slot.clientWidth !== W || slot.clientHeight !== H)) arruma(); }), io = new IntersectionObserver(es => { naTela = es[es.length - 1].isIntersecting; antes = performance.now(); pede(); });
  pintaTela(0, false); vai('descansando', true);

  return {
    entra(novo) { if (!vivo) return false; if (slot !== novo) { ro.disconnect(); io.disconnect(); slot = novo; slot.prepend(cv); naTela = true; ro.observe(slot); io.observe(slot); } slot.classList.add('on'); suja = 3; arruma(); return true; },
    sai() { if (!slot) return; ro.disconnect(); io.disconnect(); cancelAnimationFrame(quadro); quadro = 0; slot = null; },
    estado(k) { if (!LUGAR[k] || k === atv) return; atv = k; desde = tempo; vai(k); pede(); },
    dentro(b) { dentro = b; pede(); },
    rotulo(s) { cv.setAttribute('aria-label', s); },
    info: () => ({ tri: R.info.render.triangles, chamadas: R.info.render.calls, atv, pos: { ...pos }, ab })
  };
}

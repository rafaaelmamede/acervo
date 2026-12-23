/* Casa do Claude em 3D (three.js, licença MIT: github.com/mrdoob/three.js).
 * - Só é baixada na página Casa. Tudo é feito em código, em cubinhos (voxels): não há modelos externos.
 * - Peças separadas (ilha, 4 paredes, telhado, porta) para abrir a casa e ver por dentro.
 * - O mago vai ao lugar da casa que corresponde à atividade recebida em estado(); sem tarefa, visita os cômodos.
 * - A cena para quando a aba está escondida ou fora da tela.
 */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

const PI = Math.PI, NX = 346, NY = 178, NZ = 224, DX = 90, DZ = 40, PISO = 24, ALTO = 60; // DX, DZ: quanto a grade começa antes do zero da casa; ALTO: chão do 2º andar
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
const BRILHA = 1 << 25, CHEIO = 1 << 24, VIDRO = 1 << 26; // vidro não conta como cheio: não esconde o que está atrás nem faz sombra de canto

/* ---------- a grade de cubinhos (uma só, reaproveitada por peça) ---------- */
let V = null, lx = [0, 0, 0, -1, -1, -1], OX = 0, OZ = 0, TX = 0, TY = 0, TZ = 0;
const ix = (x, y, z) => x + NX * (y + NY * z);
function zera(casa, ox, oz) { // casa = verdadeiro: peça nas coordenadas da casa; ox, oz: outro ponto de partida (a vila)
  OX = ox ?? (casa ? DX : 0); OZ = oz ?? (casa ? DZ : 0); if (!V) V = new Uint32Array(NX * NY * NZ); else for (let z = lx[2]; z <= lx[5]; z++) for (let y = lx[1]; y <= lx[4]; y++) V.fill(0, ix(lx[0], y, z), ix(lx[3], y, z) + 1); lx = [NX, NY, NZ, 0, 0, 0];
}
function em(x, y, z, f) { const a = [TX, TY, TZ]; TX += x; TY += y; TZ += z; f(); [TX, TY, TZ] = a; } // desenha deslocado
function poe(x, y, z, c, brilha) {
  x = Math.round(x); y = Math.round(y); z = Math.round(z); const X = x + TX + OX, Y = y + TY, Z = z + TZ + OZ;
  if (X < 1 || Y < 1 || Z < 1 || X >= NX - 1 || Y >= NY - 1 || Z >= NZ - 1) return;
  if (typeof c === 'function') c = c(x, y, z); if (c == null) return;
  V[ix(X, Y, Z)] = c | CHEIO | (brilha ? BRILHA : 0);
  if (X < lx[0]) lx[0] = X; if (Y < lx[1]) lx[1] = Y; if (Z < lx[2]) lx[2] = Z; if (X > lx[3]) lx[3] = X; if (Y > lx[4]) lx[4] = Y; if (Z > lx[5]) lx[5] = Z;
}
function vidro(x, y, z, forte, cor) { poe(x, y, z, cor || (forte ? 0xffc46a : 0xffe3b0)); const i = ix(Math.round(x) + TX + OX, Math.round(y) + TY, Math.round(z) + TZ + OZ); V[i] = V[i] & 0xffffff | VIDRO | (forte ? BRILHA : 0); } // forte: janelas do sótão, mais douradas
function tira(x, y, z) { V[ix(x + TX + OX, y + TY, z + TZ + OZ)] = 0; }
function caixa(x0, y0, z0, x1, y1, z1, c, b) { for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) poe(x, y, z, c, b); }
function bola(cx, cy, cz, r, c, ach = 1) { const R = Math.ceil(r); for (let z = -R; z <= R; z++) for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (x * x + (y / ach) * (y / ach) + z * z <= r * r) poe(cx + x, cy + y, cz + z, c); }
function disco(cx, y0, cz, r, h, c, b) { const R = Math.ceil(r); for (let y = 0; y < h; y++) { const q = typeof r === 'function' ? r(y) : r, Q = Math.ceil(q); for (let z = -Q; z <= Q; z++) for (let x = -Q; x <= Q; x++) if (x * x + z * z <= q * q + .4) poe(cx + x, y0 + y, cz + z, c, b); } }

/* transforma a grade em malha: só as faces visíveis, com sombra de canto (AO) gravada na cor */
const LIN = new Uint16Array(256).map((_, i) => Math.round(65535 * (i <= 10 ? i / 255 / 12.92 : Math.pow((i / 255 + .055) / 1.055, 2.4))));
const SOMBRA = [.42, .62, .82, 1];
function malhas({ baixo = false } = {}) {
  const St = [1, NX, NX * NY], sai = [novo(), novo(), novo()];
  function novo() { return { p: new Uint16Array(16384), n: new Int8Array(16384), c: new Uint16Array(16384), i: new Uint32Array(6144), q: 0 }; }
  const dobra = a => { const b = new a.constructor(a.length * 2); b.set(a); return b; };
  const p = [0, 0, 0], ao = [0, 0, 0, 0], K = [[0, 0], [1, 0], [1, 1], [0, 1]];
  for (let z = lx[2]; z <= lx[5]; z++) for (let y = lx[1]; y <= lx[4]; y++) for (let x = lx[0]; x <= lx[3]; x++) {
    const i = ix(x, y, z), v = V[i]; if (!v) continue; const vd = v & VIDRO, alfa = vd ? (v & BRILHA ? 30000 : 9500) : 65535, g = sai[vd ? 2 : v & BRILHA ? 1 : 0], r = LIN[(v >> 16) & 255], gg = LIN[(v >> 8) & 255], b = LIN[v & 255];
    p[0] = x; p[1] = y; p[2] = z;
    for (let a = 0; a < 3; a++) for (let s = -1; s <= 1; s += 2) {
      if (a === 1 && s < 0 && !baixo) continue; const q = i + s * St[a]; if (vd ? V[q] : V[q] & CHEIO) continue;
      const u = (a + 1) % 3, w = (a + 2) % 3; if (g.q * 16 >= g.p.length) for (const k of ['p', 'n', 'c', 'i']) g[k] = dobra(g[k]);
      for (let k = 0; k < 4; k++) {
        const cu = K[k][0], cv = K[k][1], du = (cu ? 1 : -1) * St[u], dv = (cv ? 1 : -1) * St[w], o1 = V[q + du] & CHEIO ? 1 : 0, o2 = V[q + dv] & CHEIO ? 1 : 0;
        ao[k] = o1 && o2 ? 0 : 3 - o1 - o2 - (V[q + du + dv] & CHEIO ? 1 : 0); const f = vd ? 1 : SOMBRA[ao[k]];
        const c = [p[0], p[1], p[2]]; c[a] += s > 0 ? 1 : 0; c[u] += cu; c[w] += cv; const e = g.q * 16 + k * 4; g.p[e] = c[0]; g.p[e + 1] = c[1]; g.p[e + 2] = c[2]; g.n[e + a] = s * 127;
        g.c[e] = r * f; g.c[e + 1] = gg * f; g.c[e + 2] = b * f; g.c[e + 3] = alfa;
      }
      const o = g.q * 4, vira = ao[0] + ao[2] < ao[1] + ao[3], t = vira ? [1, 2, 3, 1, 3, 0] : [0, 1, 2, 0, 2, 3];
      if (s < 0) t.reverse(); for (let e = 0; e < 6; e++) g.i[g.q * 6 + e] = o + t[e]; g.q++;
    }
  }
  return sai.map(g => {
    if (!g.q) return null; const m = new THREE.BufferGeometry();
    m.setAttribute('position', new THREE.BufferAttribute(g.p.slice(0, g.q * 16), 4)); m.setAttribute('normal', new THREE.BufferAttribute(g.n.slice(0, g.q * 16), 4, true));
    m.setAttribute('color', new THREE.BufferAttribute(g.c.slice(0, g.q * 16), 4, true)); m.setIndex(new THREE.BufferAttribute(g.i.slice(0, g.q * 6), 1));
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
function telhado({ ao, c, meia, beiral, a0, a1, base, incl, curva = 0, dt = 0, tel = 7, grossa = 3, cores: Q = [0x3478cf, 0x4a55d6, 0x2f63c0, 0xa79ae6] }) {
  const am = (a0 + a1) / 2, al = (a1 - a0) / 2, alt = (d, a) => (d <= meia ? base + (meia - d) * incl : base - (d - meia) * incl * .62) + curva * Math.pow((a - am) / al, 2);
  const p = (a, y, t, cor) => ao === 0 ? poe(a, y, t, cor) : poe(t, y, a, cor);
  for (let a = a0; a <= a1; a++) for (let t = c - meia - beiral; t <= c + meia + beiral; t++) {
    const d = Math.abs(t - c), lado = t < c ? 1 : 0, y = alt(d, a), s0 = d * Math.hypot(1, incl);
    let fila = Math.floor(s0 / tel), col = Math.floor((a + hz(fila, lado, 5 + dt) * 9) / 8), s = s0 + hz(col, fila, lado + dt) * 2.4 + ruido(a * .4, fila) * 1.2;
    fila = Math.floor(s / tel); col = Math.floor((a + hz(fila, lado, 5 + dt) * 9) / 8);
    const fr = s / tel - fila, vao = Math.floor(a + hz(fila, lado, 5 + dt) * 9) % 8 === 0, h = hz(col, fila, 31 + lado + dt), des = d / (meia + beiral);
    let cor = mist(h < .3 ? Q[1] : h < .7 ? Q[0] : Q[2], Q[3], Math.pow(des, 2.2) * .85 + (h > .86 ? .2 : 0));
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
const chaoR = (x, z) => { const a = Math.atan2(z - 70, x - 82); return Math.hypot((x - 82) / 165, (z - 70) / 104) / (1 - .05 + .05 * Math.sin(a * 5 + 1) + .035 * Math.sin(a * 9)); };
const chaoY = (x, z) => { const r = chaoR(x, z); return r > 1 ? 0 : r > .86 ? 14 : 20; };
const trilha = (x, z) => z > 98 && Math.abs(x - 61 - Math.sin((z - 98) * .11) * 5) < 7;
const LAB = [10, 60], LAGO = [-6, 118, 23, 15], HORTA = [112, 112, 162, 134], POCO = [90, 126], VASOS = [[85, 149], [95, 149], [105, 149], [115, 149]]; // VASOS: o canteiro do jogo (efeitos3d.js)
const noVaso = (x, z, f = 0) => x > 78 - f && x < 122 + f && z > 142 - f && z < 156 + f;
const noLab = (x, z, f) => Math.hypot(x - LAB[0], z - LAB[1]) <= f, noLago = (x, z, f = 0) => { const a = Math.atan2(z - LAGO[1], x - LAGO[0]); return Math.hypot((x - LAGO[0]) / (LAGO[2] + f), (z - LAGO[1]) / (LAGO[3] + f)) <= 1 + .08 * Math.sin(a * 3 + 1); };
const naHorta = (x, z, f = 0) => x >= HORTA[0] - f && z >= HORTA[1] - f && x <= HORTA[2] + f && z <= HORTA[3] + f;
const ocupado = (x, z) => (x > 36 && x < 133 && z > 16 && z < 106) || (x > 127 && x < 192 && z > 22 && z < 97) || noLab(x, z, 34) || noLago(x, z, 3) || naHorta(x, z, 3) || noVaso(x, z) || Math.hypot(x - POCO[0], z - POCO[1]) < 9;

function ilha() {
  zera(true);
  for (let z = 1 - DZ; z < NZ - 1 - DZ; z++) for (let x = 1 - DX; x < NX - 1 - DX; x++) {
    const r = chaoR(x, z); if (r > 1) continue; const h = chaoY(x, z), f = h - 3 - Math.round((1 - r * r) * 12 + ruido(x * .15, z * .15) * 6 * (1 - r * .6));
    const n = ruido(x * .09, z * .09), g = ruido(x * .035 + 9, z * .035), cam = trilha(x, z), agua = h === 20 && noLago(x, z);
    for (let y = Math.max(1, f); y <= h; y++) {
      if (agua && y > 18) { if (y === 19) poe(x, y, z, luz(mist(0x2f7fb5, 0x7fd0e8, ruido(x * .16, z * .4)), .92 + hz(x, z) * .12)); continue; }
      let c = luz(mist(0x5b4656, 0x7c6052, ruido(x * .16, y * .35, z * .16)), .8 + hz(x, y, z) * .22);
      if (y >= h - 1) c = cam ? CHAO(x, 3, z) : h === 20 ? luz(mist(mist(0xc58a30, 0x87753e, n > .55 ? .8 : n * .6), 0x6f8f3f, lim((g - .42) * 3.4, 0, .85)), .86 + hz(x, z) * .24) : luz(mist(0x8a6d58, 0x9c7a45, n), .82 + hz(x, z) * .22);
      poe(x, y, z, c);
    }
    if (h === 20 && !cam && !ocupado(x, z)) { // capim, mais cheio na beira e em moitas
      const beira = r > .82, moita = ruido(x * .06 + 40, z * .06) > .66, ch = hz(x, z, 3); if (ch < (beira ? .6 : moita ? .3 : .03)) for (let k = 1, q = 1 + Math.floor(hz(x, z, 4) * (beira ? 4 : 3)); k <= q; k++) poe(x, 20 + k, z, g > .56 && !beira ? (a, b, c) => luz(0x7fa845, .8 + hz(c, a, b) * .35) : palha);
    }
    if (h === 14 && r < .89 && !cam && hz(x, z, 8) < .55) for (let k = 0; k < 5; k++) poe(x, 20 - k, z, hz(x, k, z) < .75 ? palha : null);
  }
  for (let i = 0; i < 3; i++) caixa(57, 15, 155 + i * 3, 73, 19 - i * 2, 157 + i * 3, PEDRA); // degraus do caminho
  for (let i = 0; i < 40; i++) { const x = -40 + hz(i, 1) * 240, z = -5 + hz(i, 2) * 145; if (chaoR(x, z) < .8) for (let y = 7, q = 3 + hz(i, 3) * 6; y > 7 - q; y--) disco(Math.round(x), y, Math.round(z), Math.max(.5, (y - 7 + q) * .5), 1, 0x5b4656); } // pontas de pedra embaixo

  // piso e alicerce
  caixa(38, 20, 18, 132, 22, 100, PEDRA); caixa(129, 20, 24, 188, 22, 94, PEDRA); disco(LAB[0], 20, LAB[1], 32, 3, PEDRA);
  const taco = base => (x, y, z) => { const t = Math.floor(z / 5), j = (x + t * 17) % 26 === 0; return luz(base, z % 5 === 0 || j ? .52 : .78 + hz(t, Math.floor((x + t * 17) / 26)) * .3 + ruido(x * .08, z * 1.2) * .16); };
  caixa(40, 21, 20, 130, 23, 98, taco(0x8a6a58));
  caixa(131, 21, 26, 186, 23, 92, (x, y, z) => luz((x >> 2) + (z >> 2) & 1 ? 0xe9dcc0 : 0x7d9cb8, .84 + hz(x, z) * .12)); // cozinha: ladrilho
  disco(LAB[0], 21, LAB[1], 30, 3, (x, y, z) => { const a = Math.atan2(z - LAB[1], x - LAB[0]), q = Math.hypot(x - LAB[0], z - LAB[1]), e = 20 * .5 / Math.cos(((a * 5 / (2 * PI) % 1 + 1) % 1 - .5) * 2 * PI / 5 * 1.9); return Math.abs(q - 22) < .7 || Math.abs(q - 24.5) < .6 || Math.abs(q - e) < .7 ? 0xd9b45c : luz(PEDRA(x, 3, z), .8); });
  const tapete = (cx, y, cz, a, b, c1, c2, c3) => { for (let x = -a; x <= a; x++) for (let z = -b; z <= b; z++) { const q = Math.hypot(x / a, z / b); if (q <= 1) poe(cx + x, y, cz + z, q > .93 ? 0xe6c88f : q > .84 ? c1 : q > .76 ? 0xe6c88f : (Math.abs(x) + Math.abs(z)) % 9 < 2 ? c2 : c3); } };
  tapete(82, 23, 63, 24, 16, 0x632024, 0xc98b5a, 0x8a2f35); tapete(158, 23, 68, 17, 13, 0x3f5a3a, 0xd9c08a, 0x6f8f5a);
  caixa(54, 21, 101, 66, 21, 103, PEDRA); caixa(55, 22, 99, 65, 22, 101, mad(VIGA_E));
  // escada para o segundo andar
  for (let x = 91; x <= 127; x++) { const h = Math.min(59, 23 + 2 * (Math.floor((x - 91) / 2) + 1)); for (let y = 24; y <= h; y++) for (let z = 23; z <= 35; z++) poe(x, y, z, y >= h - 1 ? luz(TABUA, (x % 2 ? 1.12 : .85) + hz(x >> 1, z) * .08) : z > 33 ? mad(luz(VIGA, x % 9 < 2 ? .7 : .95), 1) : VIGA_E); if (x % 6 === 1) caixa(x, h + 1, 35, x, h + 9, 35, mad(VIGA, 1)); poe(x, h + 10, 35, mad(TABUA)); poe(x, h + 11, 35, mad(TABUA)); }

  moveis(); fora(); terreno();
  return malhas();
}

/* lago, horta, poço, árvores e lanternas em volta da casa */
function terreno() {
  const copa = (x, z, h, r, c1, c2, s) => { const y0 = chaoY(x, z); for (let y = 0; y < h; y++) disco(x + Math.round(Math.sin(y * .16 + s) * 1.4), y0 + y, z, Math.max(1.5, 3.4 - y * .08), 1, (a, b, c) => luz(0x6d4a38, .75 + hz(a, b >> 2, c) * .4)); for (let i = 0; i < 6; i++) { const a = i * 1.05 + s, q = i ? r * .62 : 0; bola(x + Math.round(Math.cos(a) * q), y0 + h + Math.round(hz(i, s * 9) * r * .6), z + Math.round(Math.sin(a) * q), r * (.62 + hz(i, s * 7) * .3), (X, Y, Z) => hz(X, Y, Z) < .12 ? null : luz(mist(c1, c2, ruido(X * .22, Y * .22, Z * .22)), .74 + hz(X, Y, Z) * .28 + (Y - y0 - h) * .012), .85); } };
  copa(-46, 34, 22, 13, 0xd9792b, 0xf0b13a, 1); copa(-30, 2, 26, 15, 0xb8433a, 0xe58a3a, 2.2); copa(18, -14, 24, 13, 0x5f8f3f, 0xa8b84a, 3.1); copa(203, 108, 20, 10, 0xd9792b, 0xf4c84f, 4.3); copa(-52, 84, 18, 11, 0x5f8f3f, 0xc9b545, 5.2); copa(120, -14, 22, 12, 0xc4552f, 0xf0a03a, 6.4);
  // lago: pedras na margem, vitórias-régias, píer e dois patos
  for (let z = LAGO[1] - 22; z <= LAGO[1] + 22; z++) for (let x = LAGO[0] - 30; x <= LAGO[0] + 30; x++) if (!noLago(x, z) && noLago(x, z, 2) && hz(x >> 1, z >> 1) < .75) { poe(x, 21, z, PEDRA); if (hz(x >> 1, z >> 1, 2) < .3) poe(x, 22, z, PEDRA); }
  for (const [x, z, q] of [[-18, 112, 3], [-14, 125, 2.4], [4, 126, 2.6]]) { disco(x, 20, z, q, 1, 0x5fae4a); tira(x + 1, 20, z); poe(x, 21, z, 0xf0a3cf); poe(x - 1, 21, z, 0xf7c9e4); poe(x, 21, z - 1, 0xf7c9e4); }
  caixa(-2, 21, 100, 4, 21, 114, (x, y, z) => luz(TABUA, z % 3 === 0 ? .6 : .9 + hz(x, z >> 1) * .15)); for (const z of [104, 113]) for (const x of [-2, 4]) caixa(x, 19, z, x, 24, z, mad(VIGA, 1));
  for (const [x, z, d] of [[-10, 117, 1], [-20, 120, -1]]) { bola(x, 21, z, 2.6, 0xf6f3ea, .7); caixa(x + 2 * d, 22, z, x + 2 * d, 25, z, 0xf6f3ea); caixa(x + 2 * d, 25, z - 1, x + 3 * d, 26, z + 1, 0xf6f3ea); poe(x + 4 * d, 25, z, 0xf0a63a); poe(x + 5 * d, 25, z, 0xf0a63a); poe(x + 3 * d, 26, z + 2, 0x1b2333); }
  // horta: canteiros, abóboras, repolhos, cenouras e espantalho
  caixa(HORTA[0], 20, HORTA[1], HORTA[2], 21, HORTA[3], (x, y, z) => luz(z % 6 < 3 ? 0x6b4632 : 0x4f3528, .85 + hz(x, z) * .3)); for (let x = HORTA[0] - 1; x <= HORTA[2] + 1; x++) for (const z of [HORTA[1] - 1, HORTA[3] + 1]) if (x % 5 < 4) caixa(x, 20, z, x, 22, z, mad(0x9d8670));
  for (let i = 0; i < 8; i++) { const x = HORTA[0] + 4 + i * 6; bola(x, 23, HORTA[1] + 1, 2.2 + hz(i, 1), (a, b, c) => luz(0xe8812b, (a - x) % 2 ? .85 : 1.05), .8); poe(x, 25, HORTA[1] + 1, 0x5f8f3f); bola(x, 22, HORTA[1] + 7, 2, (a, b, c) => luz(0x8fce6a, .8 + hz(a, b, c) * .4), .8); for (let k = 0; k < 2; k++) { caixa(x + k * 3 - 1, 22, HORTA[1] + 13, x + k * 3 - 1, 24, HORTA[1] + 13, 0x5fae4a); poe(x + k * 3, 23, HORTA[1] + 13, 0x79c25c); poe(x + k * 3 - 1, 22, HORTA[1] + 13, 0xe8812b); } if (i !== 4) bola(x, 22, HORTA[1] + 19, 1.6, (a, b, c) => hz(a, b, c) < .3 ? 0xd9342b : luz(0x4f9a3f, .8 + hz(c, a) * .4), 1.6); }
  em(136, 0, 131, () => { caixa(0, 21, 0, 1, 42, 1, mad(VIGA, 1)); caixa(-7, 34, 0, 8, 35, 1, mad(VIGA)); caixa(-4, 27, -1, 5, 35, 2, (x, y, z) => luz((x + y) % 5 < 2 ? 0xa5474a : 0x3f5a9c, .9)); caixa(-2, 37, -1, 3, 41, 2, 0xf0d28a); poe(-1, 39, 3, 0x1b2333); poe(2, 39, 3, 0x1b2333); caixa(-5, 42, -3, 6, 42, 4, palha); caixa(-2, 43, -1, 3, 46, 2, palha); });
  // poço
  for (let y = 20; y < 28; y++) for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) { const q = Math.hypot(x, z); if (q <= 6.6 && q > 4.4) poe(POCO[0] + x, y, POCO[1] + z, PEDRA); else if (q <= 4.4 && y === 24) poe(POCO[0] + x, y, POCO[1] + z, 0x2f7fb5); }
  em(POCO[0], 0, POCO[1], () => { for (const x of [-6, 5]) caixa(x, 28, 0, x + 1, 42, 1, mad(VIGA, 1)); caixa(-6, 38, 0, 6, 38, 0, mad(VIGA)); caixa(0, 32, 0, 0, 37, 0, 0xd9c79a); caixa(-1, 29, -1, 1, 31, 1, mad(TABUA, 1)); });
  telhado({ ao: 0, c: POCO[1], meia: 5, beiral: 2, a0: POCO[0] - 8, a1: POCO[0] + 8, base: 42, incl: .9, curva: 1, dt: 160, tel: 4, grossa: 1 });
  // lanternas de pedra no caminho, banco e pedras soltas
  for (const [x, z] of [[48, 122], [76, 134], [50, 146]]) { caixa(x - 1, 21, z - 1, x + 1, 27, z + 1, PEDRA); caixa(x - 2, 28, z - 2, x + 2, 28, z + 2, PEDRA); caixa(x - 1, 29, z - 1, x + 1, 31, z + 1, 0xffc457, true); caixa(x - 3, 32, z - 3, x + 3, 32, z + 3, PEDRA); caixa(x - 2, 33, z - 2, x + 2, 33, z + 2, PEDRA); }
  caixa(24, 25, 114, 38, 25, 118, mad(TABUA)); caixa(24, 28, 113, 38, 30, 113, mad(TABUA)); for (const x of [25, 37]) for (const z of [113, 118]) caixa(x, 21, z, x, z === 113 ? 30 : 24, z, mad(VIGA, 1));
  for (let i = 0; i < 16; i++) { const x = Math.round(-55 + hz(i, 61) * 270), z = Math.round(-15 + hz(i, 62) * 165); if (chaoR(x, z) < .82 && !ocupado(x, z) && !trilha(x, z)) bola(x, 20, z, 2 + hz(i, 63) * 2.4, PEDRA, .7); }
}

function moveis() {
  const E = 0x7a4a2c;
  // estante de livros
  em(21, 0, -14, () => { caixa(45, 24, 37, 67, 52, 42, mad(E, 1)); for (let p = 0; p < 4; p++) {
    const y0 = 26 + p * 7; for (let x = 47; x <= 65; x++) for (let y = y0; y < y0 + 6; y++) for (let z = 39; z <= 42; z++) tira(x, y, z);
    let x = 47; while (x <= 65) { const l = 1 + Math.floor(hz(x, p) * 3), a = 3 + Math.floor(hz(x, p, 2) * 3), c = [0x632024, 0x2f5d8a, 0xd5b893, 0x3f7a55, 0x8a4f9e, 0xc4702d, 0x25344f][Math.floor(hz(x, p, 3) * 7)]; if (hz(x, p, 4) > .1) for (let i = x; i < Math.min(66, x + l); i++) for (let y = 0; y < a; y++) caixa(i, y0 + y, 39, i, y0 + y, 41, luz(c, y === a - 2 ? 1.4 : i === x ? 1.1 : .92)); x += l; }
  }
  caixa(44, 53, 37, 68, 53, 43, mad(VIGA));
  });
  // lareira
  em(-36, 0, -14, () => {
  caixa(82, 24, 37, 99, 44, 43, LAREIRA); caixa(85, 45, 37, 96, 55, 41, LAREIRA); caixa(80, 42, 37, 101, 43, 45, mad(VIGA));
  for (let x = 86; x <= 95; x++) for (let y = 25; y <= 37; y++) if (y < 34 || Math.hypot(x - 90.5, y - 33) < 5) for (let z = 39; z <= 43; z++) tira(x, y, z);
  caixa(86, 24, 38, 95, 38, 38, 0x2a1a1c); caixa(87, 25, 40, 94, 26, 42, mad(0x5a3422)); caixa(88, 27, 41, 93, 27, 41, 0xff8a2b, true);
  caixa(84, 44, 39, 86, 48, 41, 0x3f7a55); caixa(97, 44, 40, 97, 47, 40, 0xf3e8d2); poe(97, 48, 40, 0xffc861, true); // vaso e vela
  });
  // poltrona
  em(-2, 0, 5, () => { caixa(70, 24, 41, 80, 29, 51, 0x7b2a30); caixa(70, 30, 41, 80, 41, 43, 0x8a3238); caixa(69, 30, 43, 71, 34, 51, 0x8a3238); caixa(79, 30, 43, 81, 34, 51, 0x8a3238); caixa(72, 30, 44, 78, 30, 51, 0xa5474a); caixa(74, 36, 43, 76, 38, 44, 0xd5b893);
  });
  // mesa com computador (encostada na parede da direita)
  em(26, 0, -15, () => {
  caixa(91, 33, 55, 101, 34, 73, mad(TABUA, 2)); for (const [x, z] of [[91, 55], [91, 72], [100, 55], [100, 72]]) caixa(x, 24, z, x + 1, 32, z + 1, mad(E, 1));
  caixa(92, 27, 67, 100, 32, 72, mad(E, 2)); caixa(97, 35, 62, 99, 35, 66, 0x3a4152); caixa(98, 36, 63, 99, 37, 65, 0x3a4152); caixa(97, 38, 57, 99, 49, 71, 0x2b3142);
  caixa(92, 35, 60, 94, 35, 68, 0x3a4152); for (let z = 61; z <= 67; z++) for (let x = 92; x <= 94; x++) if ((x + z) % 2) poe(x, 35, z, 0x7f8aa6);
  disco(95, 35, 71, 1.4, 3, 0xf3e8d2); caixa(93, 35, 56, 96, 36, 58, 0x632024); caixa(93, 37, 56, 96, 37, 58, 0xd5b893);
  });
  // globo
  em(1, 0, 9, () => {
  disco(49, 24, 80, 3, 1, mad(E)); caixa(49, 25, 80, 49, 29, 80, mad(VIGA, 1));
  bola(49, 35, 78, 5.4, (x, y, z) => ruido(x * .3, y * .3, z * .3 + 4) > .53 ? luz(0x6fa35a, .9 + hz(x, y, z) * .2) : luz(0x3f7fb8, .9 + hz(x, y, z) * .15));
  for (let a = 0; a < 64; a++) { const t = a / 64 * 2 * PI; poe(49, 35 + Math.sin(t) * 6.4, 78 + Math.cos(t) * 6.4, 0xd5a54a); }
  });
  // mapa e quadros ficam nas paredes; bigorna no toco
  em(14, 0, 3, () => { disco(74, 24, 79, 4.4, 5, (x, y, z) => luz(0x8a5a38, .8 + hz(x, z) * .3)); caixa(72, 29, 78, 76, 30, 80, 0x4a5064); caixa(73, 31, 78, 75, 32, 80, 0x4a5064); caixa(69, 33, 77, 78, 35, 81, (x, y) => luz(0x687089, y === 35 ? 1.3 : .95)); caixa(67, 34, 78, 68, 35, 80, 0x7d86a0);
  });
  // bola de cristal na mesinha redonda
  em(22, 0, 7, () => { disco(94, 24, 79, 1.6, 7, mad(E, 1)); disco(94, 31, 79, 5, 2, mad(TABUA)); disco(94, 33, 79, 5, 1, 0x4d3a7e); disco(94, 34, 79, 2.4, 1, 0xd5a54a); bola(94, 38, 79, 3.6, (x, y, z) => mist(0x9fd6ff, 0xc9a9ff, ruido(x * .4, y * .4, z * .4)));
  });
  // baú e planta
  em(0, 0, -1, () => { caixa(44, 24, 41, 50, 29, 48, mad(TABUA, 2)); caixa(44, 30, 41, 50, 31, 48, mad(VIGA, 2)); caixa(51, 28, 44, 51, 30, 45, 0xd5a54a); });
  planta(122, 91); planta(48, 74);
  comodos(E);
}

const planta = (x, z) => { disco(x, 24, z, 2.6, 5, 0xb5603c); for (let i = 0; i < 90; i++) { const a = hz(i, 1) * 6.3, q = hz(i, 2) * 4.2; poe(x + Math.cos(a) * q * .8, 29 + hz(i, 3) * 10, z + Math.sin(a) * q * .8, luz(0x5fae4a, .7 + hz(i, 4) * .6)); } };
const vela = (x, y, z) => { caixa(x, y, z, x, y + 2, z, 0xf3e8d2); poe(x, y + 3, z, 0xffc861, true); };
function comodos(E) {
  const ferro = (x, y, z) => luz(0x4a5064, .8 + hz(x, y, z) * .25);
  // cozinha: fogão com panela, bancada, prateleira e mesinha
  em(27, 0, -8, () => {
  caixa(107, 24, 37, 118, 35, 44, ferro); caixa(109, 26, 44, 116, 30, 45, 0x23283a); caixa(110, 27, 45, 115, 28, 45, 0xff8a2b, true); caixa(106, 36, 37, 119, 36, 45, 0x6b7288); disco(113, 37, 41, 3.6, 5, 0xc0713c); disco(113, 42, 41, 2.6, 1, 0xd98a4f); caixa(115, 37, 37, 117, 49, 38, ferro);
  caixa(120, 24, 37, 146, 33, 43, (x, y, z) => x % 9 === 3 && z === 43 ? 0x5a3422 : mad(E, 1)(x, y, z)); caixa(120, 34, 37, 147, 35, 44, 0xf0e3c8); for (let x = 129; x <= 136; x++) for (let z = 39; z <= 42; z++) { tira(x, 35, z); poe(x, 34, z, 0x7fb6d8); } caixa(132, 36, 38, 132, 39, 38, 0xd5a54a); caixa(132, 39, 38, 132, 39, 40, 0xd5a54a);
  caixa(121, 36, 39, 126, 38, 41, (x, y, z) => luz(0xc98a45, .85 + hz(x, y, z) * .3)); for (let i = 0; i < 5; i++) bola(140 + i % 3 * 2, 36 + (i > 2 ? 2 : 1), 40 + i % 2, 1.1, [0xc23b3b, 0x86cf3e, 0xe8a33a][i % 3]);
  caixa(120, 42, 37, 146, 42, 40, mad(VIGA)); for (let x = 121; x < 146; x += 4) { const c = [0xf3e8d2, 0x3f7fb8, 0xb5603c, 0x5fae4a][x >> 2 & 3]; disco(x + 1, 43, 39, 1, 2 + (x >> 2) % 3, c); }
  disco(141, 24, 52, 1.6, 8, mad(E, 1)); disco(141, 32, 52, 5.4, 2, mad(TABUA)); disco(142, 34, 53, 2, 1, 0xf3e8d2); caixa(141, 35, 52, 143, 36, 54, 0xf4c84f); disco(138, 34, 50, 1.2, 3, 0x3f7fb8); planta(109, 55);
  });
  // mesa de jantar com cadeiras, armário e sacos
  caixa(147, 32, 62, 169, 33, 74, mad(TABUA)); for (const x of [149, 167]) for (const z of [64, 72]) caixa(x, 24, z, x, 31, z, mad(E, 1)); caixa(150, 34, 66, 166, 34, 70, 0xe9dcc0); for (const [x, c] of [[153, 0xc98a45], [158, 0xc23b3b], [163, 0xf4c84f]]) { disco(x, 35, 68, 2, 1, 0xf3e8d2); bola(x, 36, 68, 1.4, c); }
  for (const [x, z, d] of [[152, 57, -1], [163, 57, -1], [152, 79, 1], [163, 79, 1]]) { caixa(x - 2, 28, z - 2, x + 2, 28, z + 2, mad(E)); caixa(x - 2, 29, z + 2 * d, x + 2, 36, z + 2 * d, mad(E, 1)); for (const a of [-2, 2]) for (const b of [-2, 2]) caixa(x + a, 24, z + b, x + a, 27, z + b, mad(E, 1)); }
  caixa(178, 24, 52, 183, 46, 72, (x, y, z) => x === 178 && (z % 10 === 2 || y % 11 === 2) ? 0x4b2d1c : mad(TABUA, 1)(x, y, z)); for (const z of [60, 64]) caixa(177, 34, z, 177, 36, z, 0xd5a54a); for (const [x, z] of [[179, 80], [173, 84], [180, 86]]) bola(x, 26, z, 3.6, (a, y, c) => luz(0xd9c79a, .85 + hz(a, y, c) * .2), 1.1); planta(136, 86);
  // laboratório: caldeirão, prateleira de poções, mesa e coruja
  em(-4, 0, -4, () => { const [cx, cz] = LAB; for (const [a, b] of [[-4, -3], [4, -3], [0, 5]]) caixa(cx - 8 + a, 24, cz - 4 + b, cx - 8 + a, 27, cz - 4 + b, 0x2b3142); disco(cx - 8, 24, cz - 4, 3, 1, 0xff8a2b, true); disco(cx - 8, 26, cz - 4, k => 4.4 + Math.sin(Math.min(1, k / 6) * PI * .6) * 2, 10, (x, y, z) => luz(0x3a4154, .8 + hz(x, y, z) * .3)); disco(cx - 8, 36, cz - 4, 6.8, 1, 0x565f78); disco(cx - 8, 36, cz - 4, 5.2, 1, (x, y, z) => mist(0x4fe08a, 0xb6ff7a, hz(x, z)), true);
  });
  em(-11, 0, -14, () => { caixa(13, 24, 51, 29, 43, 53, mad(E, 1)); for (let q = 0; q < 3; q++) for (let x = 14; x <= 28; x++) for (let y = 26 + q * 6; y < 31 + q * 6; y++) for (let z = 52; z <= 53; z++) tira(x, y, z); for (let q = 0; q < 3; q++) for (let x = 15; x < 28; x += 3) { const y = 26 + q * 6, k = Math.floor(hz(x, q) * 5), c = [0xe05fa8, 0x58c4ff, 0xffb347, 0x9d7bff, 0x6fe07f][k]; caixa(x, y, 53, x + 1, y + 2, 53, c, hz(x, q, 2) < .5); poe(x, y + 3, 53, 0xf3e8d2); }
  });
  em(-13, 0, -1, () => { caixa(14, 32, 79, 27, 33, 84, mad(TABUA)); for (const x of [15, 26]) for (const z of [80, 83]) caixa(x, 24, z, x, 31, z, mad(E, 1)); caixa(16, 34, 80, 20, 34, 83, 0xf6e7c2); vela(25, 34, 82); disco(23, 34, 80, 1, 2, 0x9d7bff, true);
  });
  em(-4, 0, -14, () => { caixa(33, 24, 57, 33, 37, 57, mad(VIGA, 1)); caixa(31, 38, 57, 35, 38, 57, mad(VIGA)); bola(33, 42, 57, 2.6, (x, y, z) => luz(z > 58 ? 0xe8d3a8 : 0x8a6242, .85 + hz(x, y, z) * .3), 1.35); caixa(31, 44, 59, 32, 45, 60, 0xffd75e); caixa(34, 44, 59, 35, 45, 60, 0xffd75e); poe(33, 43, 60, 0xe08a2b); poe(31, 46, 58, 0x6d4a30); poe(35, 46, 58, 0x6d4a30);
  });
  // cristais, pilha de livros e estante baixa
  for (const [x, z, h, c] of [[30, 74, 9, 0x9d7bff], [27, 77, 6, 0x58c4ff], [32, 71, 5, 0xe05fa8]]) for (let y = 0; y < h; y++) disco(x, 24 + y, z, Math.max(.4, 2.2 * (1 - y / h)), 1, luz(c, .8 + y / h * .4), y % 2 === 1);
  for (let y = 0; y < 5; y++) caixa(-14 + (y % 2), 24 + y * 2, 68 - (y % 3), -7 + (y % 2), 25 + y * 2, 73, [0x632024, 0x2f5d8a, 0xd5b893, 0x3f7a55, 0x8a4f9e][y]);
}

function fora() {
  // lampião no poste
  em(0, 0, 13, () => {
  caixa(43, 20, 97, 44, 47, 98, mad(VIGA, 1)); caixa(43, 45, 97, 51, 46, 98, mad(VIGA)); for (let i = 0; i < 4; i++) caixa(45 + i, 44 - 3 + i, 97, 45 + i, 44 - 3 + i, 98, mad(VIGA_E));
  caixa(50, 43, 97, 50, 44, 97, 0x3a3f4e); disco(50, 42, 97, 2, 1, 0x3a3f4e); disco(50, 41, 97, 3, 1, 0x3a3f4e); disco(50, 36, 97, 2, 5, 0xffc457, true); disco(50, 35, 97, 3, 1, 0x3a3f4e); for (const [a, b] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) caixa(50 + a, 36, 97 + b, 50 + a, 40, 97 + b, 0x3a3f4e);
  });
  // barris, palha e caixotes
  const barril = (cx, y, cz) => disco(cx, y, cz, k => 4.6 + Math.sin(k / 12 * PI) * 1.4, 13, (x, yy, z) => (yy - y) % 9 === 2 ? 0x565c70 : luz(0x9a5a30, .75 + hz(Math.round(Math.atan2(z - cz, x - cx) * 3), 2) * .45));
  const pilha = (cx, cz, r, h) => { for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) { const d = Math.hypot(x, z) / r; if (d < 1) for (let y = 0, t = (1 - d * d) * h + hz(x + cx, z + cz) * 2; y <= t; y++) poe(cx + x, 20 + y, cz + z, palha); } };
  pilha(206, 74, 9, 8); pilha(196, 96, 7, 5); barril(199, 21, 50); barril(208, 21, 56);
  for (let k = 0; k < 13; k++) { const r = 4 + Math.sin(k / 12 * PI) * 1.3; for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) if (a * a + b * b <= r * r) poe(200 + k, 31 + a, 77 + b, k % 9 === 2 ? 0x565c70 : luz(0x6d4a7c, .8 + hz(a, b) * .4)); }
  const caixote = (x, y, z, s) => caixa(x, y, z, x + s, y + s, z + s, (a, b, c) => { const q = [a - x, b - y, c - z].filter(t => t === 0 || t === s).length; return luz(q > 1 ? 0x6d7a3e : 0x9aa35a, .85 + hz(a, b >> 1, c) * .25); });
  caixote(25, 21, 99, 8); caixote(16, 21, 101, 6); caixote(26, 30, 100, 5);
  // cerca
  let ant = null; for (let i = 0; i < 17; i++) { const a = 2.5 + i * .125, x = Math.round(82 + Math.cos(a) * 131), z = Math.round(70 + Math.sin(a) * 81), h = 11 + Math.round(hz(i, 7) * 3); caixa(x, 20, z, x + 1, 20 + h, z + 1, mad(0x8d7763, 1)); if (ant) for (let k = 0; k <= 24; k++) for (const y of [24, 28]) poe(lerp(ant[0], x, k / 24), y + Math.round(Math.sin(i * 2 + k * .1)), lerp(ant[1], z, k / 24), mad(0x9d8670)); ant = [x, z]; }
  // flores junto à porta, moita e cogumelos
  em(4, 0, 17, () => {
  for (let i = 0; i < 9; i++) { const x = 70 + i * 3 + Math.round(hz(i, 5)), z = 91 + Math.round(hz(i, 6) * 3), c = [0xe88fd0, 0xf6e27a, 0xff8f6b, 0xb79cf5][i % 4]; caixa(x, 21, z, x, 23, z, 0x5fae4a); poe(x + 1, 22, z, 0x79c25c); for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) poe(x + a, 24 + (a || b ? 0 : 1), z + b, a || b ? c : 0xfff2b0); }
  for (let i = 0; i < 130; i++) { const a = hz(i, 11) * 6.3, r = hz(i, 12) * 5; poe(84 + Math.cos(a) * r, 21 + hz(i, 13) * (7 - r), 100 + Math.sin(a) * r, luz(0x86cf3e, .7 + hz(i, 14) * .6)); }
  });
  for (const [x, z, h] of [[-20, 98, 4], [-16, 101, 3], [-23, 95, 2], [172, 104, 3], [176, 106, 4]]) { caixa(x, 21, z, x, 20 + h, z, 0xf3e8d2); disco(x, 21 + h, z, 2, 1, 0xc23b3b); disco(x, 22 + h, z, 1, 1, 0xe35a4f); poe(x + 1, 22 + h, z, 0xf3e8d2); }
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
  const tx = 212, tz = 28; galho(tx, 13, tz, .05, 1, 0, 6.2, 58, 1.2); galho(tx, 40, tz, -.5, .8, .2, 3.2, 44, 4.4); galho(tx + 1, 46, tz, .3, .9, -.3, 3, 46, 7.1);
  for (let i = 0; i < 6; i++) { const a = i * 1.05; galho(tx, 18, tz, Math.cos(a), -.18, Math.sin(a), 2.4, 12, i); }
  // gaivota pousada na cerca (a mesma do Acervo)
  em(-35, 0, 3, () => { caixa(-15, 33, 57, -11, 35, 60, 0xf6f3ea); caixa(-16, 34, 57, -14, 35, 60, 0x9aa3b4); caixa(-11, 35, 58, -9, 38, 60, 0xf6f3ea); caixa(-8, 36, 59, -7, 36, 59, 0xf0a63a); poe(-9, 37, 60, 0x1b2333); poe(-9, 37, 58, 0x1b2333);
  });
}

/* parede em enxaimel. lado 0 frente, 1 direita, 2 fundo, 3 esquerda */
const PAREDES = [ // l: lado da face de fora (0 frente, 1 direita, 2 fundo, 3 esquerda); n: para onde ela olha (sem n = divisória)
  { l: 0, x0: 40, z0: 96, L: 91, A: 33, js: [{ u: 58, v: 17, l: 27, h: 10, arco: 7, nua: 1 }], vao: [20, 5], n: [0, 1] },
  { l: 2, x0: 40, z0: 22, L: 91, A: 33, js: [], n: [0, -1] },
  { l: 1, x0: 128, z0: 23, L: 73, A: 33, js: [], vao: [47, 6], baixa: 19 }, { l: 3, x0: 42, z0: 23, L: 73, A: 33, js: [], vao: [37, 6], baixa: 23 },
  { l: 0, x0: 131, z0: 90, L: 56, A: 30, js: [{ u: 31, v: 15, l: 15, h: 9, arco: 3.2 }], n: [0, 1] }, { l: 2, x0: 131, z0: 28, L: 56, A: 30, js: [{ u: 45, v: 20, l: 3, h: 4 }], n: [0, -1] },
  { l: 1, x0: 184, z0: 29, L: 61, A: 30, js: [{ u: 14, v: 17, l: 5, h: 6 }, { u: 50, v: 17, l: 5, h: 6 }], n: [1, 0] },
  { alto: 1, l: 0, x0: 40, z0: 80, L: 91, js: [{ u: 62, v: 17, l: 7, h: 7 }], vao: [30, 7], n: [0, 1] }, { alto: 1, l: 2, x0: 40, z0: 22, L: 91, js: [{ u: 40, v: 18, l: 6, h: 6 }], n: [0, -1] },
  { alto: 1, l: 1, x0: 128, z0: 23, L: 57, js: [{ u: 24, v: 18, l: 6, h: 6 }], n: [1, 0] }, { alto: 1, l: 3, x0: 42, z0: 23, L: 57, js: [{ u: 28, v: 18, l: 6, h: 7 }], n: [-1, 0] }
];
function parede({ l: lado, x0, z0, L, A = 32, js, vao, alto }) {
  zera(true); const vert = lado % 2 ? 2 : 0, id = x0 + lado;
  const Y0 = alto ? ALTO : PISO;
  const p = (u, v, w, c, b) => lado === 0 ? poe(x0 + u, Y0 + v, z0 + w, c, b) : lado === 1 ? poe(x0 + w, Y0 + v, z0 + u, c, b) : lado === 2 ? poe(x0 + u, Y0 + v, z0 - w, c, b) : poe(x0 - w, Y0 + v, z0 + u, c, b);
  const n = Math.round(L / 16), passo = (L - 3) / n;
  const naJan = (u, v, f = 0) => js.find(j => j.redonda ? Math.hypot(u - j.u, v - j.v) <= j.l + f : Math.abs(u - j.u) <= j.l + f && v >= j.v - j.h - f && (v <= j.v + j.h - 3 || Math.hypot((u - j.u), (v - (j.v + j.h - 3)) * (j.arco || 1.25)) <= j.l + f));
  for (let u = 0; u < L; u++) for (let v = 0; v < A; v++) {
    if (vao && Math.abs(u - vao[0]) <= vao[1] && (v <= 17 || Math.hypot(u - vao[0], v - 17) <= vao[1] + .4)) continue; // vão da porta
    const post = u % passo < 3 || u >= L - 3, viga = v < 3 || v > A - 4 || (v >= 14 && v < 16), cel = Math.floor(u / passo), fu = (u % passo - 3) / (passo - 3), fv = v < 14 ? (v - 3) / 11 : (v - 16) / 12;
    const diag = (cel + (v < 14 ? 0 : 1) + id) % 2 === 0 && Math.abs((hz(cel, id, v < 14 ? 1 : 2) < .5 ? fu : 1 - fu) - fv) < .13, porta = vao && Math.abs(u - vao[0]) <= vao[1] + 3 && v <= 25 && Math.hypot(u - vao[0], Math.max(0, v - 17)) < vao[1] + 3.2;
    const j = naJan(u, v), mold = !j && naJan(u, v, 1.6);
    if (j) { const cruz = (j.nua ? Math.abs(u - j.u) % 18 === 0 : Math.abs(u - j.u) < 1) || !j.arco && Math.abs(v - j.v - j.h + 5) < 1; /* travessa no alto, para não cobrir o rosto de quem está dentro */ if (cruz) { p(u, v, 0, mad(VIGA, 1)); p(u, v, 1, mad(VIGA, 1)); } else { const y = Y0 + v, w = 1; lado === 0 ? vidro(x0 + u, y, z0 + w) : lado === 1 ? vidro(x0 + w, y, z0 + u) : lado === 2 ? vidro(x0 + u, y, z0 - w) : vidro(x0 - w, y, z0 + u); } continue; }
    const m = post || viga || diag || mold || porta, cor = post ? mad(luz(VIGA, .86), 1) : mold || porta ? mad(TABUA, 1) : viga ? mad(VIGA, vert) : diag ? mad(luz(VIGA, .92), 1) : null;
    p(u, v, 0, m && !diag ? cor : rebocoIn); p(u, v, 1, m ? cor : v < 6 && ruido(u * .3, v * .4, lado) > .5 ? PEDRA : reboco); if (m) p(u, v, 2, cor); if (mold || porta) p(u, v, 3, cor);
  }
  for (const j of js) if (!j.redonda && lado !== 2) { // venezianas verdes e floreira
    if (!j.nua) for (const s of [-1, 1]) for (let k = 0; k < 5; k++) for (let v = -j.h; v <= j.h - 2; v++) { const u = j.u + s * (j.l + 2 + k), rip = (v + 20) % 4 === 0; p(u, j.v + v, 3, luz(0x58b768, (rip ? .68 : .95) + hz(u, v >> 1) * .16)); if (k === 0 || k === 4 || Math.abs(v) === j.h) p(u, j.v + v, 4, 0x6fd07c); }
    for (let u = -j.l - 1; u <= j.l + 1; u++) { for (let w = 3; w < 7; w++) for (let v = 0; v < 3; v++) p(j.u + u, j.v - j.h - 4 + v, w, mad(VIGA, vert)); for (let w = 3; w < 7; w++) if (hz(u, w, lado) < .7) { p(j.u + u, j.v - j.h - 1, w, 0x5fae4a); if (hz(u, w, 4) < .5) p(j.u + u, j.v - j.h, w, [0xe88fd0, 0xf6e27a, 0xb79cf5][(u + 40) % 3]); } }
  }
  return malhas();
}

function paredeLab() { // torre redonda do laboratório
  zera(true); const [cx, cz] = LAB, S = PI / 6; for (let x = cx - 32; x < 40; x++) for (let z = cz - 32; z <= cz + 32; z++) {
    const q = Math.hypot(x - cx, z - cz); if (q < 28.6 || q > 31.4) continue; const a = Math.atan2(z - cz, x - cx), s8 = ((a / S + 12) % 1), post = Math.min(s8, 1 - s8) * S * q < 1.6, ext = q > 30.4; if (x > 32 && Math.abs(z - cz) <= 7) continue;
    const j = (s8 - .5) * S * q; for (let v = 0; v < 28; v++) {
      const viga = v < 2 || v > 24, jan = !post && Math.abs(j) <= 4.2 && v >= 9 && (v <= 17 || Math.hypot(j, v - 17) <= 4.5), mold = !jan && !post && Math.abs(j) <= 5.6 && v >= 7 && (v <= 17 || Math.hypot(j, v - 17) <= 6);
      if (jan) { const g = Math.abs(j) < .5 || v === 14; if (g) { if (q <= 30.4) poe(x, 24 + v, z, mad(VIGA, 1)); } else if (q >= 29.5 && q <= 30.6) vidro(x, 24 + v, z); continue; }
      if (ext && !post && !viga && !mold && v > 7) continue; poe(x, 24 + v, z, post || viga ? mad(VIGA, 1) : mold ? mad(TABUA, 1) : v < 8 ? PEDRA : q < 29.5 ? rebocoIn : reboco);
    } }
  return malhas();
}

/* segundo andar: piso, varanda com balaústres e o quarto */
function andarAlto() {
  zera(true); const E = 0x7a4a2c;
  for (let x = 40; x <= 130; x++) for (let z = 20; z <= 104; z++) { if (x >= 91 && x <= 122 && z >= 23 && z <= 35) continue; const t = Math.floor(z / 5), j = (x + t * 17) % 29 === 0; for (let y = 57; y <= 59; y++) poe(x, y, z, y < 59 ? mad(VIGA_E) : z > 82 ? luz(z % 4 === 0 ? 0x7a5a44 : 0xb58a62, .85 + hz(x >> 3, z >> 2) * .25) : luz(0x9a7560, z % 5 === 0 || j ? .55 : .8 + hz(t, Math.floor((x + t * 17) / 29)) * .28 + ruido(x * .08, z * 1.2) * .15)); }
  for (const x of [41, 128]) { caixa(x, 21, 101, x + 1, 56, 102, mad(VIGA, 1)); for (let k = 0; k < 7; k++) caixa(x, 50 + k, 100 - k, x + 1, 50 + k, 100 - k, mad(VIGA_E, 2)); } caixa(40, 54, 101, 130, 56, 103, mad(VIGA));
  const grade = (x, z, n) => { if (n % 4 === 0) caixa(x, 60, z, x, 68, z, n % 24 === 0 ? mad(VIGA_E, 1) : luz(0xe9dcc0, .95)); poe(x, 60, z, mad(VIGA)); caixa(x, 69, z, x, 70, z, mad(VIGA)); };
  for (let x = 41; x <= 129; x++) grade(x, 103, x - 41); for (let z = 83; z <= 103; z++) { grade(41, z, z - 79); grade(129, z, z - 79); }
  for (let x = 88; x <= 122; x++) grade(x, 37, x - 88); for (let z = 23; z <= 37; z++) grade(89, z, z - 21); // guarda-corpo da escada
  for (const x of [46, 57, 83, 97, 124]) { caixa(x - 3, 60, 99, x + 3, 62, 101, mad(VIGA)); for (let i = 0; i < 26; i++) poe(x - 3 + hz(i, x) * 6, 63 + hz(i, x, 2) * 3.6, 99 + hz(i, x, 3) * 2.4, hz(i, x, 4) < .4 ? [0xe88fd0, 0xf6e27a, 0xb79cf5][i % 3] : 0x5fae4a); }
  for (let y = 0; y < 14; y++) for (const a of [0, 2.1, 4.2]) poe(110 + Math.cos(a) * (6 - y * .4), 60 + y, 92 + Math.sin(a) * (6 - y * .4), mad(VIGA, 1)); for (let k = -5; k <= 9; k++) bola(110, 75 + Math.round(k * .45), 92 + k, k > 6 ? 2.4 : k > 1 ? 1.9 : 1.4, k > 7 ? 0x9fd6ff : k % 6 === 1 ? 0xe6b64e : 0x4a5064); // luneta
  // quarto
  for (let x = -22; x <= 22; x++) for (let z = -15; z <= 15; z++) { const q = Math.hypot(x / 22, z / 15); if (q <= 1) poe(78 + x, 59, 60 + z, q > .92 ? 0xe6c88f : q > .8 ? 0x33449c : hz(x >> 1, z >> 1, 6) < .05 ? 0xf6d774 : q > .7 ? 0xe6c88f : 0x5a72c0); }
  em(-20, 36, -13, () => { caixa(121, 24, 67, 146, 27, 81, mad(E)); caixa(122, 28, 68, 145, 31, 80, 0xf3ead8); caixa(121, 28, 67, 136, 32, 81, (x, y, z) => { const e = (x * 5 + z * 7) % 23 === 0; return e ? 0xf6d774 : luz(0x33449c, x > 134 ? 1.5 : .85 + ruido(x * .3, z * .3) * .3); }); caixa(138, 32, 69, 145, 34, 79, (x, y, z) => luz(0xfffaf0, .9 + hz(x, z) * .1)); caixa(146, 24, 66, 147, 41, 82, mad(VIGA, 1)); caixa(120, 24, 66, 120, 34, 82, mad(VIGA, 1)); });
  em(-20, 36, 9, () => { caixa(141, 24, 62, 146, 31, 65, mad(E, 1)); vela(143, 32, 63); });
  em(-76, 36, -39, () => { caixa(123, 24, 62, 136, 34, 65, (x, y, z) => (y - 24) % 5 === 4 ? 0x4b2d1c : mad(TABUA)(x, y, z)); for (let y = 26; y < 36; y += 5) for (const x of [127, 132]) poe(x, y, 66, 0xd5a54a); caixa(125, 35, 63, 129, 36, 65, 0x632024); caixa(131, 35, 63, 134, 39, 63, 0xd5a54a); });
  caixa(66, 60, 23, 86, 86, 31, (x, y, z) => z === 31 && (x === 76 || (x - 66) % 10 < 1 || y === 62 || y === 84) ? 0x4b2d1c : mad(TABUA, 1)(x, y, z)); caixa(65, 87, 23, 87, 88, 32, mad(VIGA)); for (const x of [74, 78]) caixa(x, 72, 32, x, 75, 32, 0xd5a54a); // guarda-roupa
  em(-24, 36, 25, () => { caixa(70, 24, 41, 80, 29, 51, 0x33449c); caixa(70, 30, 41, 80, 41, 43, 0x3f56b8); caixa(69, 30, 43, 71, 34, 51, 0x3f56b8); caixa(79, 30, 43, 81, 34, 51, 0x3f56b8); caixa(72, 30, 44, 78, 30, 51, 0x6b86c9); }); // poltrona azul
  em(0, 36, 0, () => { planta(48, 42); planta(122, 74); });
  return malhas({ baixo: true });
}

function porta() { // articulada na esquerda; a origem é a dobradiça
  zera(); for (let u = 0; u <= 10; u++) for (let v = 0; v < 23; v++) if (v <= 17 || Math.hypot(u - 5, v - 17) <= 5.4) for (let w = 0; w < 2; w++) poe(1 + u, 1 + v, 1 + w, (v === 4 || v === 16) && w ? 0x4a5064 : luz(0x7d4a2a, (u % 3 === 0 ? .62 : .95) + hz(u, v >> 2) * .22));
  caixa(9, 10, 3, 9, 12, 3, 0xd5a54a); return malhas({ baixo: true });
}

function cobreBaixo() { // telhados do laboratório e da cozinha
  zera(true); const [cx, cz] = LAB, R = 38; for (let x = cx - R; x <= 42; x++) for (let z = cz - R; z <= cz + R; z++) {
    const q = Math.hypot(x - cx, z - cz); if (q > R || x > 40) continue; const a = Math.atan2(z - cz, x - cx) + PI, y = 49 + 56 * Math.pow(1 - q / R, 1.12), s = q * 1.8 + ruido(a * 9, q * .2) * 1.4, fila = Math.floor(s / 6.5), fr = s / 6.5 - fila, n = Math.max(5, Math.round((fila + .5) * 6.5 / 1.8 * 2 * PI / 7)), cc = a / (2 * PI) * n + hz(fila, 77), col = Math.floor(cc) % n, vao = (cc % 1) * 7 < .9, h = hz(col, fila, 55);
    let cor = mist(h < .35 ? 0x6a4fd0 : h < .7 ? 0x4a55d6 : 0x3478cf, 0xb7a2ea, Math.pow(q / R, 2.4) * .8 + (h > .87 ? .2 : 0)); cor = luz(cor, (.86 + ruido(x * .3, y * .3, z * .3) * .28 + (fr > .8 ? .26 : fr < .16 ? -.22 : 0)) * (vao ? .6 : 1));
    const t = Math.round(y + (fr > .5 ? 1 : 0) - (vao ? 1 : 0)); for (let k = Math.floor(y - 6); k <= t; k++) poe(x, k, z, k < y - 5 ? luz(VIGA_E, .8) : cor);
  }
  caixa(cx, 104, cz, cx, 110, cz, 0xd5a54a); for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) if (Math.hypot(a, b) <= 6 && Math.hypot(a - 2.4, b - 1.6) > 4.8) poe(cx + a, 116 + b, cz, 0xffdf7a, true);
  for (let x = 184; x <= 186; x++) for (let z = 26; z <= 92; z++) for (let y = 53, d = Math.abs(z - 59), t = 54 + (33 - d) * .62; y <= t; y++) { const tb = d < 2 || y < 56 || y > t - 4 || Math.abs(d - 15) < 1.4, c = tb ? mad(VIGA, 1) : reboco; poe(x, y, z, c); if (tb && x === 186) poe(187, y, z, c); }
  telhado({ ao: 0, c: 59, meia: 33, beiral: 7, a0: 132, a1: 192, base: 54, incl: .62, curva: 3, dt: 120 });
  disco(143, 60, 37, 4, 22, PEDRA); disco(143, 82, 37, 5, 2, PEDRA); return malhas({ baixo: true });
}
function cobertura() {
  zera(true); const am = 85, al = 52, alt = (z, x) => 92 + (31 - Math.abs(z - 51)) * 1.05 + 5 * Math.pow((x - am) / al, 2);
  for (const [x0, x1, s] of [[40, 42, -1], [128, 130, 1]]) for (let x = x0; x <= x1; x++) for (let z = 20; z <= 82; z++) for (let y = 91, t = alt(z, x) - 3; y <= t; y++) { // empenas
    const f = s < 0 ? x === x0 : x === x1, d = Math.abs(z - 51), r = Math.hypot(d, y - 107), jan = r < 5.4, mold = r < 7.4, t2 = d < 2 || y < 94 || Math.abs(d - (t - y) * .68 - 1) < 1.6 || y > t - 4;
    if (jan) { const g = d < 1 || Math.abs(y - 107) < 1; if (g) poe(x, y, z, mad(VIGA)); else vidro(x, y, z, true); continue; } poe(x, y, z, mold ? mad(TABUA) : t2 ? mad(VIGA, 1) : reboco); if ((mold || t2) && f) poe(x + s, y, z, mold ? mad(TABUA) : mad(VIGA, 1));
  }
  telhado({ ao: 0, c: 51, meia: 31, beiral: 8, a0: 33, a1: 137, base: 92, incl: 1.05, curva: 5 });
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const x = Math.round(40 + i * 11); for (let k = 0; k < 9; k++) caixa(x, Math.round(86 - k * .7), 51 + s * (32 + k), x + 2, Math.round(88 - k * .7), 51 + s * (32 + k), mad(VIGA_E, 2)); } // caibros
  // torre
  const casaco = (x0, x1, z0, z1, y0, y1, js) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
    const bx = x === x0 || x === x1, bz = z === z0 || z === z1; if (!bx && !bz) continue; const cx = Math.min(x - x0, x1 - x), cz = Math.min(z - z0, z1 - z), canto = cx < 3 && cz < 3, vg = y > y1 - 3 || (y - y0) % 13 < 2;
    const m = canto || vg, c = canto ? mad(VIGA, 1) : vg ? mad(VIGA, bx ? 2 : 0) : reboco; poe(x, y, z, c); if (m) { if (bx) poe(x + (x === x0 ? -1 : 1), y, z, c); if (bz) poe(x, y, z + (z === z0 ? -1 : 1), c); }
  } for (const f of js) f(); };
  const janF = (cx, cy, z, l, h) => { for (let u = -l - 2; u <= l + 2; u++) for (let v = -h - 2; v <= h + 2; v++) { const fora = Math.abs(u) > l || v < -h || (v > h - l && Math.hypot(u, v - h + l) > l + .4); if (fora && v > h - l && Math.hypot(u, v - h + l) > l + 2.4) continue; const g = u === 0 || v === -1; if (fora || g) poe(cx + u, cy + v, z, fora ? mad(TABUA, 1) : 0x58b768); else vidro(cx + u, cy + v, z, true); if (fora) poe(cx + u, cy + v, z + 1, mad(TABUA, 1)); }
    for (let u = -l - 1; u <= l + 1; u++) for (let v = 0; v < 6; v++) { const c = v % 3 === 1 ? 0x3f8f50 : 0x67c776; poe(cx + u, cy - h - 1 + v, z + 2 + (v > 4 ? 1 : 0), (u + l + 1) % 4 === 0 || v % 3 !== 1 ? c : null); } };
  em(2, 40, -9, () => {
  casaco(45, 63, 50, 68, 62, 101, [() => janF(54, 93, 68, 4, 7), () => { for (let z = -6; z <= 6; z++) for (let y = -6; y <= 6; y++) { const r = Math.hypot(z, y); if (r <= 6) { const g = z === 0 || y === 0; if (r > 4 || g) poe(45, 92 + y, 59 + z, r > 4 ? mad(TABUA) : mad(VIGA)); else vidro(45, 92 + y, 59 + z, true); if (r > 4) poe(44, 92 + y, 59 + z, mad(TABUA)); } } }]);
  for (let x = 46; x <= 62; x++) for (const z of [50, 51, 67, 68]) for (let y = 101, t = 103 + (9 - Math.abs(x - 54)) * 1.25 - 3; y <= t; y++) poe(x, y, z, reboco);
  telhado({ ao: 2, c: 54, meia: 9, beiral: 6, a0: 45, a1: 73, base: 103, incl: 1.25, curva: 3, dt: 40, tel: 6 });
  });
  // água-furtada
  em(15, 36, -4, () => {
  casaco(79, 97, 66, 90, 58, 76, [() => janF(88, 68, 90, 5, 6)]);
  for (let x = 80; x <= 96; x++) for (let y = 76, t = 77 + (9 - Math.abs(x - 88)) * 1.1 - 3; y <= t; y++) { poe(x, y, 89, reboco); poe(x, y, 90, Math.abs(x - 88) < 2 ? mad(VIGA, 1) : reboco); }
  telhado({ ao: 2, c: 88, meia: 9, beiral: 5, a0: 62, a1: 95, base: 77, incl: 1.1, curva: 3, dt: 80, tel: 6 });
  });
  // chaminé de metal
  em(-6, 40, -9, () => {
  const ferro = (x, y, z) => luz(0x7b8092, .72 + ruido(x * .3, y * .2, z * .3) * .5 + (y % 11 === 0 ? -.25 : 0)); disco(92, 66, 44, 6, 8, PEDRA); disco(92, 74, 44, 4, 20, ferro); disco(92, 92, 44, 5, 2, ferro); for (const [a, b] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) caixa(92 + a, 94, 44 + b, 92 + a, 97, 44 + b, 0x4a5064); disco(92, 98, 44, k => 7.4 - k * .52, 14, ferro);
  });
  return malhas({ baixo: true });
}

/* ---------- o mago ---------- */
function pecaBoneco(f) { zera(); f(); return malhas({ baixo: true })[0]; }
function mago(mat, acesa) {
  const g = new THREE.Group(), corpo = new THREE.Group(), cabeca = new THREE.Group(), C = 24; g.rotation.order = 'YXZ';
  const add = (pai, f, y0 = 0, m = mat) => { const q = new THREE.Group(), x = new THREE.Mesh(pecaBoneco(f), m); x.position.set(-C - .5, -C + y0, -C - .5); x.receiveShadow = m === mat; q.add(x); pai.add(q); return q; }; // desenhado em volta de (C, C, C)
  const P = (x, y, z, c) => poe(C + x, C + y, C + z, c), AZUL = 0x3d50b8, ROXO = 0x6a4fc4, OURO = 0xe6b64e, PELE = 0xf2bd95, BARBA = 0xf7f4ee;
  const fio = (x, y, z) => luz(BARBA, .84 + hz(x, 0, z) * .1 + hz(x, y >> 2, z) * .1), estrela = (a, y, n) => hz(Math.floor(a * 3), y >> 2, n) < .13 && y % 4 === 1;
  // túnica
  add(corpo, () => { for (let y = 0; y <= 22; y++) { const t = y / 22; for (let x = -13; x <= 13; x++) for (let z = -13; z <= 13; z++) {
    const a = Math.atan2(z, x), q = lerp(10.4, 5.8, Math.pow(t, .75)) + Math.sin(a * 8) * .55 * (1 - t), d = Math.hypot(x, z * 1.12); if (d > q) continue; const meio = z > 0 && Math.abs(x) < 1.4 + (1 - t) * 2.4, borda = z > 0 && !meio && Math.abs(x) < 2.6 + (1 - t) * 2.4;
    P(x, y, z, y < 2 || borda ? luz(OURO, .9 + hz(x, y, z) * .15) : y === 11 || y === 12 ? (Math.abs(x) < 2 && z > 0 ? 0xffdf8a : 0x7a4a2c) : meio ? luz(0x9a86e0, .9 + hz(x, y >> 1, z) * .12) : estrela(a, y, 1) ? 0xffdf8a : luz(AZUL, .84 + Math.sin(a * 8) * .12 + t * .16 + hz(x, y, z) * .07));
  } } for (let y = 17; y <= 22; y++) for (let x = -9; x <= 9; x++) for (let z = -9; z <= 9; z++) { const q = lerp(8.6, 5.4, (y - 17) / 5); if (Math.hypot(x, z * 1.1) <= q) P(x, y, z, y === 17 ? OURO : luz(ROXO, .88 + hz(x, y, z) * .12)); } });
  corpo.add(cabeca); cabeca.position.y = 22;
  // cabeça, nariz, bochechas, sobrancelhas
  add(cabeca, () => { for (let x = -7; x <= 7; x++) for (let y = 0; y <= 13; y++) for (let z = -7; z <= 7; z++) { const d = Math.hypot(x, (y - 6) * .98, z); if (d > 6.6) continue; const cab = z < 0 || (Math.abs(x) > 5 && z < 3); P(x, y, z, cab ? fio : Math.hypot(Math.abs(x) - 3.9, y - 4.2) < 1.6 ? 0xee9282 : luz(PELE, .97 + hz(x, y, z) * .05)); }
    bola(C, C + 4.6, C + 7.4, 1.9, (x, y, z) => luz(0xeea283, .97 + hz(x, y, z) * .06)); for (const s of [-1, 1]) { for (let k = 1; k <= 5; k++) for (let e = 0; e < 2; e++) P(s * k, 9 + (k > 1 && k < 5 ? 1 : 0) + e * .5, 6 - (k > 4 ? 1 : 0) + e, fio); bola(C + s * 6.6, C + 5.5, C + .5, 1.4, PELE); } });
  const olhos = [-2.6, 2.6].map(x => { const o = add(cabeca, () => { for (let a = 0; a <= 1; a++) for (let b = -1; b <= 1; b++) P(a, b, 0, a === 1 && b === 1 ? 0xffffff : 0x1b2036); }); o.position.set(x - .5, 7, 6.3); return o; });
  // barba e bigode sorridente
  const barba = add(cabeca, () => { for (let k = 0; k <= 20; k++) { const w = k < 5 ? 6.4 : 6.6 * Math.pow(1 - (k - 4) / 17.5, .62), zc = 4.6 + Math.min(k, 7) * .62; for (let x = -7; x <= 7; x++) { const q = Math.abs(x) / w; if (q > 1 || (k < 2 && Math.abs(x) < 3)) continue; for (let z = 0; z <= zc + (1 - q * q) * 2.6; z++) P(x, 3 - k + (k === 20 ? 1 : 0), z, fio); } }
    for (let x = -1; x <= 1; x++) P(x, 1, 7.6, 0xb8545a); for (const s of [-1, 1]) for (let k = 1; k <= 7; k++) for (let e = 0; e < 2; e++) for (let z = 7; z <= 9; z++) P(s * k, 2.6 - Math.sin(k / 7 * PI) * 1.2 + (k > 5 ? 1.4 : 0) + e, z - (k > 4 ? 2 : 0), fio); });
  // chapéu
  const chapeu = add(cabeca, () => { for (let x = -11; x <= 11; x++) for (let z = -11; z <= 11; z++) { const d = Math.hypot(x, z), a = Math.atan2(z, x); if (d <= 9.4) P(x, Math.round(Math.sin(a * 2 + .6) * .8), z, d > 8.5 ? OURO : luz(ROXO, .85 + hz(x, z) * .1)); }
    for (let y = 0; y <= 23; y++) { const t = y / 23, q = 6.5 * Math.pow(1 - t, .82) + .7, ox = t * t * 6, oz = -t * t * 5, d2 = t > .82 ? (t - .82) * 14 : 0; for (let x = -8; x <= 14; x++) for (let z = -13; z <= 8; z++) { const a = Math.atan2(z - oz, x - ox); if (Math.hypot(x - ox, z - oz) <= q) P(x, y - d2, z, y > 0 && y < 4 ? (Math.abs(x) < 2 && z > 4 ? 0xfff0b0 : OURO) : estrela(a, y, 9) ? 0xffdf8a : luz(mist(ROXO, AZUL, t), .84 + hz(x, y, z) * .08 + Math.sin(y * 1.1 + a) * .06)); } }
    bola(C + 6, C + 21, C - 5, 1.7, 0xffdf7a); }); chapeu.position.set(0, 11.6, -1.6); chapeu.rotation.x = -.4;
  // braços com manga larga
  const bracos = [-1, 1].map(s => { const b = add(corpo, () => { for (let y = 0; y <= 10; y++) { const q = 2.2 + y * .16; for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) if (Math.hypot(x, z) <= q) P(x, -y + 1, z, y > 8 ? OURO : luz(AZUL, .9 + hz(x, y >> 1, z) * .1)); } bola(C, C - 11, C, 2, PELE); }); b.position.set(s * 7, 19, 0); return b; });
  const pes = [-1, 1].map(s => { const b = add(g, () => { for (let x = -2; x <= 2; x++) for (let y = -3; y <= 0; y++) for (let z = -3; z <= 5; z++) if (y < -1 || z < 2) P(x, y + (z > 4 ? 1 : 0), z, luz(0x6d4029, .85 + hz(x, y, z) * .2)); }); b.position.set(s * 4, 3, 1); return b; });
  // o que ele segura
  const some = q => { q.visible = false; return q; }, livro = some(add(corpo, () => { for (let x = -9; x <= 9; x++) for (let z = -6; z <= 6; z++) { P(x, 0, z, 0x7a2430); if (Math.abs(x) < 9 && Math.abs(z) < 6 && x) P(x, 1, z, z % 2 && Math.abs(x) > 1 && Math.abs(x) < 8 ? 0xb9a888 : 0xfff6dd); } })); livro.position.set(0, 11, 13); livro.rotation.x = .55;
  const carta = some(add(corpo, () => { for (let x = -8; x <= 8; x++) for (let y = 0; y <= 10; y++) P(x, y, 0, Math.abs(Math.abs(x) - (10 - y)) < 1 && y > 3 ? 0xcbb68f : 0xfff6dd); for (let x = -1; x <= 1; x++) for (let y = 3; y <= 5; y++) P(x, y, 1, 0xa8323a); })); carta.position.set(0, 10, 14); carta.rotation.x = -.3;
  const naMao = (b, f, m) => { const q = some(add(bracos[b], f, 0, m)); q.position.y = -11; q.rotation.x = PI / 2; return q; };
  const martelo = naMao(1, () => { for (let y = -2; y <= 12; y++) for (let x = 0; x <= 1; x++) P(x, y, 0, 0x9a5f38); for (let x = -2; x <= 3; x++) for (let y = 12; y <= 16; y++) for (let z = -4; z <= 4; z++) P(x, y, z, luz(0x7d86a0, .9 + hz(x, y, z) * .2)); });
  const lupa = naMao(1, () => { for (let y = -2; y <= 5; y++) P(0, y, 0, 0x7a4a2c); for (let x = -5; x <= 5; x++) for (let y = 5; y <= 16; y++) { const d = Math.hypot(x, y - 10.5); if (d <= 5.4) P(x, y, 0, d > 4.2 ? 0xe6b64e : 0xcfe9ff); } });
  const caneca = naMao(1, () => { for (let y = -2; y <= 4; y++) for (let x = -3; x <= 3; x++) for (let z = -3; z <= 3; z++) { const d = Math.hypot(x, z); if (d <= 3.2 && (y < 0 || d > 2)) P(x, y, z, y === 3 ? 0xf3e8d2 : 0x3f7fb8); if (y === 1 && d <= 2) P(x, y, z, 0x8a4a2a); } });
  const colher = naMao(1, () => { for (let y = -14; y <= 7; y++) P(0, y, 0, 0xa8713f); });
  const cajado = naMao(0, () => { for (let y = -13; y <= 20; y++) for (let x = 0; x <= 1; x++) P(x + Math.round(Math.sin(y * .25) * .6), y, 0, luz(0x8a5a34, .85 + hz(x, y) * .3)); for (let a = 0; a < 26; a++) { const t = a / 26 * 5; P(Math.cos(t - .6) * 3.6, 23 + Math.sin(t - .6) * 3.6, 0, 0x8a5a34); } });
  add(cajado, () => bola(C, C + 23, C, 1.9, 0x8fe6ff), 0, acesa);
  g.add(corpo); g.scale.setScalar(.56); g.userData = { corpo, cabeca, chapeu, barba, olhos, bracos, pes, livro, carta, martelo, lupa, caneca, colher, cajado }; return g;
}

/* balão em pixels acima da cabeça */
const LETRA = { '♥': ['.#..#.', '######', '######', '.####.', '..##..', '......'], '!': ['..##..', '..##..', '..##..', '..##..', '......', '..##..'], '?': ['.####.', '##..##', '...##.', '..##..', '......', '..##..'], '…': ['......', '......', '......', '##.##.', '##.##.', '......'], z: ['......', '#####.', '...#..', '..#...', '#####.', '......'], v: ['.....#', '....##', '#..##.', '####..', '.##...', '......'] };
function balao(k) {
  const c = document.createElement('canvas'); c.width = c.height = 14; const x = c.getContext('2d');
  if (k !== 'z') { x.fillStyle = '#fffdf8'; x.fillRect(1, 0, 12, 11); x.fillRect(0, 1, 14, 9); x.fillRect(6, 11, 3, 1); x.fillRect(7, 12, 1, 1); }
  x.fillStyle = k === '!' || k === '♥' ? '#a8323a' : k === 'v' ? '#3f8f50' : k === 'z' ? '#dfe4ff' : '#25344f'; LETRA[k].forEach((l, j) => [...l].forEach((p, i) => p === '#' && x.fillRect(4 + i, 3 + j, 1, 1)));
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); s.scale.setScalar(12); s.visible = false; s.renderOrder = 9; return s;
}

/* onde ele fica e para onde olha em cada ato: x, z, giro, altura. Os últimos são dos passeios. */
const LUGAR = { // o 5º número marca o segundo andar
  recebendo: [60, 88, 0], pensando: [82, 64, -.4], lendo: [90, 43, -.35], pesquisando: [62, 83, -.95], escrevendo: [109, 47, .25], executando: [88, 72, 0],
  testando: [107, 81, .5], esperando: [60, 113, 0], pronto: [82, 64, -.5], descansando: [73, 54, -.25, 7],
  cama: [101, 61, -PI / 2, 12, 1], cha: [157, 43, .65], pocao: [10, 54, -1.2], folga: [90, 43, -.35], varanda: [70, 97, -.15, 0, 1], saudando: [90, 62, -1.2],
  praca: [58, 222, .2, 0], feira: [96, 266, .9, 0]
};
const FALA = { esperando: '!', descansando: 'z', cama: 'z', pronto: 'v' };
const OQUE = { descansando: 'Cochilando na poltrona', cama: 'Dormindo no quarto', cha: 'Tomando chá na cozinha', pocao: 'Preparando uma poção', folga: 'Lendo por prazer', varanda: 'Observando da varanda', praca: 'Passeando pela vila', feira: 'Conversando na feira' };
const VISITAS = { gnomo: 'o gnomo', tomate: 'o tomate', goblin: 'o duende', raposa: 'a raposa', sapo: 'o sapo mago', garfo: 'o goblin do garfo' };
const PASSEIOS = { descansando: ['varanda', 'cha', 'pocao', 'descansando', 'varanda', 'folga', 'cama'], pensando: ['varanda', 'pocao', 'pensando', 'pocao', 'cha', 'pocao'] }; // só visita outros cômodos quando descansa ou pensa
/* cômodos: cada um chega ao vizinho mais perto da sala por uma fila de pontos (x, z, altura) */
const comodo = (x, y, z) => y > 50 ? (z > 82 ? 'varanda' : 'quarto') : z < 37 && x > 90 && x < 128 && y > 25 ? 'escada' : z > 99 ? 'fora' : x < 41 ? 'lab' : x > 129 ? 'cozinha' : 'sala';
const VISTA = { sala: .73, escada: .73, cozinha: .62, lab: -.35, quarto: .4, varanda: .3, fora: .2 }; // quanto a câmera gira, vista de fora, para cada cômodo
const SAIDA = { lab: ['sala', [[33, 60, 24], [50, 60, 24]]], cozinha: ['sala', [[137, 70, 24], [121, 70, 24]]], fora: ['sala', [[60, 103, 21], [60, 90, 24]]], quarto: ['sala', [[124, 43, 60], [124, 30, 60], [90, 30, 24], [85, 41, 24]]], varanda: ['quarto', [[70, 89, 60], [70, 73, 60]]] };
function caminho(de, para) { // cômodos em árvore, com a sala na raiz
  const sobe = c => { const l = [c]; while (SAIDA[c]) l.push(c = SAIDA[c][0]); return l; }, A = sobe(de), B = sobe(para), comum = A.find(c => B.includes(c)), r = [];
  for (const c of A) { if (c === comum) break; r.push(...SAIDA[c][1]); }
  for (const c of B.slice(0, B.indexOf(comum)).reverse()) r.push(...[...SAIDA[c][1]].reverse());
  return r;
}

/* ---------- mapa de onde o mago pode pisar, tirado dos próprios cubinhos ----------
   Quadrados de 2 × 2 cubinhos, um mapa por andar. O que é alto demais para passar por cima (móvel, parede, cerca, tronco) vira obstáculo. */
let vilaR = null; const MX = 246, MZ = 40, GX = 330, GZ = 212, GN = GX * GZ, NIV = new Float32Array(GN), nivEm = (x, z) => NIV[lim(Math.round((z + MZ - .5) / 2), 0, GZ - 1) * GX + lim(Math.round((x + MX - .5) / 2), 0, GX - 1)], marcaChao = (x, z, y) => { NIV[(z + MZ >> 1) * GX + (x + MX >> 1)] = y; }, chaoA = (x, z) => { const n = nivEm(x, z); return n ? n - 1 : chaoR(x, z) <= 1 ? chaoY(x, z) : 14; }; // NIV: altura em que se pisa nas pontes, no morro e nas ilhas
 // vilaR: contorno da vila, quando ela já foi montada; MX, MZ: quanto o mapa começa antes do zero da casa
const degrau = (x, z) => z > 153 && z < 165 && x > 54 && x < 76;
const firme = (x, z) => { const r = chaoR(x, z); if (!vilaR) return r <= .93; return (degrau(x, z) || (r > .885 && vilaR(x, z) < .95)) || (r <= .93 && !(z > 135 && r > .845)); }; // a beira alta da casa só se desce pelos degraus
const trancas = [], cheio = [new Uint8Array(GN), new Uint8Array(GN)], CHAO2 = new Uint8Array(GN); let pisa = null;
const noTeto = (x, z) => (x > 36 && x < 133 && z > 16 && z < 100) || (x > 127 && x < 190 && z > 22 && z < 96) || noLab(x, z, 32);
const naEscada = (x, z) => x >= 88 && x <= 126 && z >= 27 && z <= 33;
const altura = (x, z, nv) => naEscada(x, z) ? lerp(PISO, ALTO, lim((x - 90) / 34, 0, 1)) : nv === 2 ? ALTO : noTeto(x, z) ? PISO : degrau(x, z) ? lerp(21, 15, (z - 153) / 12) : chaoA(x, z) + 1;
const zona = (x, z, nv) => nv === 2 ? 'quarto' : noTeto(x, z) ? comodo(x, PISO, Math.min(z, 98)) : 'fora';
function anota(nv) { // chamada logo depois de desenhar cada peça, com a grade ainda cheia
  for (let Z0 = 0; Z0 < NZ; Z0 += 2) for (let X0 = 0; X0 < NX; X0 += 2) { const x = X0 - OX, z = Z0 - OZ, i = (x + MX) / 2, j = (z + MZ) / 2; if (i < 0 || j < 0 || i >= GX || j >= GZ) continue; const o = j * GX + i, f = nv === 1 && !noTeto(x, z), b = nv === 2 ? ALTO : f ? chaoA(x, z) + 1 : PISO; // lá fora a copa das árvores não atrapalha
    for (let k = 0; k < 4; k++) { const X = X0 + (k & 1), Z = Z0 + (k >> 1); if (nv === 2 && (V[ix(X, ALTO - 1, Z)] || V[ix(X, ALTO - 2, Z)])) CHAO2[o] = 1; for (let y = b + 6; y < b + (f ? 11 : 23) && !cheio[nv - 1][o]; y++) if (V[ix(X, y, Z)]) cheio[nv - 1][o] = 1; } }
}
const sobeBem = (x, z, X, Z) => { const a = nivEm(x, z), b = nivEm(X, Z); return !(a || b) || Math.abs(altura(x, z, 1) - altura(X, Z, 1)) <= 4; }; // não dá para subir nem pular de um barranco
const mesmoChao = (x, z, X, Z) => !(nivEm(x, z) || nivEm(X, Z)) || Math.abs(altura(x, z, 1) - altura(X, Z, 1)) < 14; // quem está no pé do morro não alcança quem está no alto
const casaDe = (x, z, nv) => (naEscada(x, z) ? x > 107 ? 1 : 0 : nv - 1) * GN + lim(Math.round((z + MZ - .5) / 2), 0, GZ - 1) * GX + lim(Math.round((x + MX - .5) / 2), 0, GX - 1);
const pontoDe = c => { const nv = c >= GN ? 2 : 1, o = c % GN; return [(o % GX) * 2 - MX + .5, Math.floor(o / GX) * 2 - MZ + .5, nv]; };
const pode = (x, z, nv) => pisa[casaDe(x, z, nv)] === 1;
function fechaMapa() {
  pisa = new Uint8Array(GN * 2); const R = 1;
  for (let c = 0; c < GN * 2; c++) { const [x, z, nv] = pontoDe(c), o = c % GN, i = o % GX, j = (o - i) / GX; if (i < 3 || j < 3 || i > GX - 4 || j > GZ - 4) continue;
    if (x > 86 && x < 130 && z > 20 && z < 39) { pisa[c] = naEscada(x, z) ? (x > 107 ? 2 : 1) === nv ? 1 : 0 : x > 126 || (nv === 1 && x < 88) ? 1 : 0; if (naEscada(x, z)) continue; if (!pisa[c]) continue; }
    if (nv === 1 ? !noTeto(x, z) && !NIV[o] && (!firme(x, z) || noLago(x, z, 1) || (z < 20 && x < 196)) : !CHAO2[o]) { pisa[c] = 0; continue; }
    let ok = nv === 1 && noVaso(x, z) ? 0 : 1; for (let b = -R; b <= R && ok; b++) for (let a = -R; a <= R; a++) if (a * a + b * b < 3 && cheio[nv - 1][o + b * GX + a]) { ok = 0; break; } pisa[c] = ok; }
  for (const [x0, z0, x1, z1, nv] of [[31, 60, 52, 60, 1], [139, 70, 119, 70, 1], [60, 108, 60, 86, 1], [90, 30, 82, 44, 1], [124, 30, 124, 46, 2], [70, 92, 70, 70, 2], [1, 96, 1, 112, 1], ...(vilaR ? [[61, 146, 64, 176, 1]] : [])]) // portas, pés da escada e píer: sempre abertos
    for (let k = 0; k <= 30; k++) for (let b = -3; b <= 3; b += 1.5) for (let a = -3; a <= 3; a += 1.5) { const x = lerp(x0, x1, k / 30) + a, z = lerp(z0, z1, k / 30) + b, c = casaDe(x, z, nv); if (naEscada(x, z) || (c >= GN ? 2 : 1) === nv) pisa[c] = 1; }
  for (const c of trancas) pisa[c] = 0;
  const D = espalha(casaDe(82, 60, 1)).d; for (let c = 0; c < GN * 2; c++) if (D[c] === Infinity) pisa[c] = 0; // cantos sem saída não contam
}
function espalha(de, ate = -1) { // menor caminho a partir de um quadrado (Dijkstra com baldes)
  const d = new Float32Array(GN * 2).fill(Infinity), v = new Int32Array(GN * 2).fill(-1), B = [[de]]; d[de] = 0;
  for (let n = 0; n < B.length; n++) for (const c of B[n] || []) { if (Math.floor(d[c]) !== n) continue; if (c === ate) return { d, v };
    const [x, z, nv] = pontoDe(c); for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { if (!a && !b) continue; const X = x + a * 2, Z = z + b * 2, q = casaDe(X, Z, nv); if (!pisa[q] || (a && b && (!pode(X, z, nv) || !pode(x, Z, nv))) || (nv === 1 && !sobeBem(x, z, X, Z))) continue; const k = d[c] + (a && b ? 1.414 : 1); if (k < d[q] - .001) { d[q] = k; v[q] = c; (B[Math.floor(k)] ||= []).push(q); } } }
  return { d, v };
}
function maisPerto(x, z, nv, so) { // quadrado livre mais próximo de um ponto
  let m = -1, md = 1e9; const f = (nv - 1) * GN; for (let c = f; c < f + GN; c++) if (pisa[c]) { const p = pontoDe(c), k = Math.hypot(p[0] - x, p[1] - z); if (k < md && (!so || zona(p[0], p[1], nv) === so)) { md = k; m = c; } } return [m, md];
}
function trajeto(x, z, nv, alvo) { // pontos [x, z, altura] até um quadrado, sem quinas à toa
  const de = pode(x, z, nv) ? casaDe(x, z, nv) : maisPerto(x, z, nv)[0], { d, v } = espalha(de, alvo); if (d[alvo] === Infinity) return null; const L = []; for (let c = alvo; c >= 0; c = v[c]) L.unshift(pontoDe(c));
  const reta = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])); let q = a[0], w = a[1]; for (let i = 0; i <= n; i++) { const X = lerp(a[0], b[0], i / n), Z = lerp(a[1], b[1], i / n); if (naEscada(X, Z) || !pode(X, Z, a[2]) || (a[2] === 1 && !sobeBem(q, w, X, Z))) return false; q = X; w = Z; } return true; };
  const r = [L[0]]; for (let i = 0; i < L.length - 1;) { let j = i + 1; while (j + 1 < L.length && L[j + 1][2] === L[i][2] && reta(L[i], L[j + 1])) j++; r.push(L[j]); i = j; } return r.map(p => [p[0], p[1], altura(...p)]);
}

const TRABALHO = ['pensando', 'lendo', 'pesquisando', 'escrevendo', 'executando', 'testando'], PREPARO = 22; // todo trabalho começa no laboratório: segundos mexendo a poção antes de ir ao lugar da tarefa
const lugarDe = k => k === 'pensando' ? 'pocao' : k;

export async function criaCasa(cb = {}) {
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }), cv = R.domElement; cv.className = 'casa-cv'; cv.tabIndex = 0; cv.setAttribute('role', 'img');
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.localClippingEnabled = true; R.toneMapping = THREE.NoToneMapping;
  const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 40, 2400), cortes = [PISO, ALTO].map(y => new THREE.Plane(new THREE.Vector3(0, 1, 0), -y));
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), acesa = new THREE.MeshBasicMaterial({ vertexColors: true });
  const matP = cortes.map(c => new THREE.MeshLambertMaterial({ vertexColors: true, clippingPlanes: [c], clipShadows: true })), acesaP = cortes.map(c => new THREE.MeshBasicMaterial({ vertexColors: true, clippingPlanes: [c] }));
  const vid = c => new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, clippingPlanes: c ? [c] : null }), vidros = new Map([[mat, vid()], ...matP.map((m, k) => [m, vid(cortes[k])])]);
  const peca = (ms, pai = cena, m = mat, n = acesa) => { const g = new THREE.Group(); ms.forEach((a, i) => { if (!a) return; const x = new THREE.Mesh(a, i === 2 ? vidros.get(m) : i ? n : m); x.position.set(-DX, 0, -DZ); if (!i) x.castShadow = x.receiveShadow = true; g.add(x); }); pai.add(g); return g; };

  peca(ilha()); anota(1); await respira();
  const alto = peca(andarAlto()); anota(2); await respira(); // o segundo andar sobe junto com o telhado quando se olha o térreo
  const paredes = []; for (const d of PAREDES) { const k = d.alto || 0; paredes.push({ g: peca(parede(d), k ? alto : cena, matP[k], acesaP[k]), n: d.n, q: d.baixa || 29, d: 0, nv: 1 + k }); anota(1 + k); await respira(); }
  paredes.push({ g: peca(paredeLab(), cena, matP[0], acesaP[0]), q: 21, d: 0, nv: 1 }); anota(1); fechaMapa(); await respira();
  const teto = peca(cobertura()); await respira();
  const tetoBaixo = peca(cobreBaixo()); await respira();
  const folha = peca(porta(), cena, matP[0], acesaP[0]); folha.children[0].position.set(-1, -1, -1); folha.position.set(55, PISO, 97);
  const bon = mago(mat, acesa); cena.add(bon); const B = bon.userData; V = null; lx = [0, 0, 0, -1, -1, -1];

  // luzes: lua fria, preenchimento lilás, fogo e lampião
  const ceu = new THREE.HemisphereLight(0xcfd4ff, 0x6a4a3a, 1.5); cena.add(ceu);
  const lua = new THREE.DirectionalLight(0xfff1dc, 2.5); lua.position.set(-86, 235, 245); lua.target.position.set(80, 40, 70); cena.add(lua, lua.target); lua.castShadow = true; lua.shadow.mapSize.set(2048, 2048); lua.shadow.bias = -.0006; lua.shadow.normalBias = 1; Object.assign(lua.shadow.camera, { left: -185, right: 185, top: 150, bottom: -150, near: 40, far: 620 }); lua.shadow.radius = 2;
  const fogo = new THREE.PointLight(0xff8a3c, 0, 95, 1.4); fogo.position.set(54, 33, 37); const lamp = new THREE.PointLight(0xffb04a, 900, 60, 1.6); lamp.position.set(50, 36, 114); const comodosL = [[158, 48, 62], [10, 46, 60], [96, 84, 56]].map(p => { const l = new THREE.PointLight(0xffc078, 0, 75, 1.3); l.position.set(...p); cena.add(l); return l; }); cena.add(fogo, lamp); // luz de dentro, para se ver pelas janelas

  // chamas, tela do computador, sombra do boneco, balões
  const cubo = new THREE.BoxGeometry(1, 1, 1); cubo.translate(0, .5, 0);
  const chamas = [0, 1, 2, 3, 4].map(i => { const m = new THREE.Mesh(cubo, new THREE.MeshBasicMaterial({ color: [0xff6a1f, 0xffa62b, 0xffd75e][i % 3] })); m.position.set(52 + i * 1.3, 27, 27 + (i % 2)); cena.add(m); return m; });
  const tc = document.createElement('canvas'); tc.width = 40; tc.height = 32; const tx = tc.getContext('2d'), tt = new THREE.CanvasTexture(tc); tt.magFilter = tt.minFilter = THREE.NearestFilter; tt.generateMipmaps = false; tt.colorSpace = THREE.SRGBColorSpace;
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(13, 10), new THREE.MeshBasicMaterial({ map: tt })); tela.position.set(122.9, 44, 49.5); tela.rotation.y = -PI / 2; cena.add(tela);
  function pintaTela(n, on) { tx.fillStyle = on ? '#16203a' : '#10151f'; tx.fillRect(0, 0, 40, 32); if (!on) { tx.fillStyle = '#d97757'; tx.fillRect(18, 14, 4, 3); tt.needsUpdate = true; return; } for (let l = 0; l < 9; l++) { const k = l + (n >> 3), rec = Math.floor(hz(k, 1) * 4) * 3; let x = 3 + rec; for (let p = 0; p < 3; p++) { let w = 3 + Math.floor(hz(k, p, 2) * 8); if (l === 8) w = Math.max(0, Math.min(w, (n % 8) * 4 + 3 - x)); if (w <= 0 || x + w > 38) break; tx.fillStyle = ['#7fd1a0', '#f0a585', '#8fb8ff', '#f3e8d2'][Math.floor(hz(k, p, 3) * 4)]; tx.fillRect(x, 3 + l * 3, w, 2); x += w + 1; } } tt.needsUpdate = true; }
  const pe = new THREE.Mesh(new THREE.CircleGeometry(8, 20), new THREE.MeshBasicMaterial({ color: 0x1a0f18, transparent: true, opacity: .32, depthWrite: false })); pe.rotation.x = -PI / 2; cena.add(pe);
  const baloes = {}; for (const k of ['!', '?', '…', 'z', 'v']) { baloes[k] = balao(k); cena.add(baloes[k]); }
  // faíscas, vagalumes, fumaça e papel picado: um só conjunto de cubinhos
  const NP = 240, po = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ transparent: true, opacity: .92 }), NP), graos = [], M = new THREE.Matrix4(), C = new THREE.Color(); po.frustumCulled = false; cena.add(po);
  const solta = (x, y, z, vx, vy, vz, vida, t, cor, g = 0) => { if (graos.length < NP) graos.push({ x, y, z, vx, vy, vz, vida, v0: vida, t, cor, g }); };

  /* ---------- estado ---------- */
  let lento = 34, nitidez = 2, slot = null, W = 0, H = 0, vivo = true, quadro = 0, antes = 0, tempo = 0, naTela = true, dentro = false, ab = 0, atv = 'descansando', ato = 'descansando', giraP = 0, deita = 0, senta = 1, desde = 0, rota = [], passo = 0, ultTela = -1, suja = 3;
  const v3 = { az: -.5, azA: -.5, el: .36, elA: .36 }, alvo = new THREE.Vector3(), olhar = { x: 75, z: 55 }, pos = { x: LUGAR.descansando[0], z: LUGAR.descansando[1], y: PISO + 7, giro: LUGAR.descansando[2] }; let abrePorta = 0, preparo = 0, jogou = -1, sobe = 0, nivel = 1, nivelMago = 1, escolhido = 0, mostrado = 0, volta = 0;
  /* ---------- visitas: uma criatura do site chega pelo caminho, entra e faz companhia ---------- */
  let vis = null, junto = false, proxima = cb.visita ? 1.5 : 9 + Math.random() * 10;
  const amor = balao('♥'); amor.scale.setScalar(10); cena.add(amor); const peV = pe.clone(); peV.visible = false; cena.add(peV);
  const livre = () => atv === 'descansando', noLabo = () => ato === 'pocao' && !rota.length;
  /* balão de conversa: texto de verdade por cima da cena, que segue quem fala */
  const papo = document.createElement('p'), PV = new THREE.Vector3(); papo.className = 'casa-fala'; papo.hidden = true; papo.setAttribute('aria-hidden', 'true'); let quem = null, pw = 0, ph = 0, topo = 0;
  function diz(f) { quem = f ? (f[0] === '>' ? 'mago' : 'vis') : null; papo.hidden = true; if (!f) return; papo.textContent = f.replace(/^[>*]/, ''); papo.classList.toggle('mago', quem === 'mago'); papo.classList.remove('baixo'); papo.style.animation = 'none'; papo.hidden = false; pw = papo.offsetWidth; ph = papo.offsetHeight; papo.style.animation = ''; const c = slot?.querySelector('.casa-h'); topo = c && W < 760 ? c.offsetTop + c.offsetHeight : 0; }
  function poePapo() { // depois da câmera
    if (!quem) return; if (quem === 'viz') PV.set(outro.p[0], outro.y - 1, outro.p[2]); const doMago = quem === 'mago', dentroDeCasa = doMago || vis?.z < 100, ve = quem === 'viz' || !(guia && naVila() && !doMago && vis?.z < 150) && (doMago || vis) && (!dentro || nivel === (doMago ? nivelMago : 1) || !dentroDeCasa); papo.style.visibility = ve ? '' : 'hidden'; if (!ve) return;
    if (quem === 'viz'); else if (doMago) PV.set(pos.x, pos.y + 35, pos.z); else PV.set(vis.x, vis.y + vis.m.ALTURA[vis.nome] * .5 + 3, vis.z); cam.updateMatrixWorld(); PV.project(cam);
    const x = (PV.x + 1) / 2 * W, y = (1 - PV.y) / 2 * H, X = lim(x, pw / 2 + 10, Math.max(pw / 2 + 10, W - pw / 2 - 10)), Y = lim(y, topo + ph + 14, H - 12); papo.style.transform = `translate(${Math.round(X - pw / 2)}px,${Math.round(quem === 'viz' ? lim(y + 14, topo + 14, H - ph - 12) : Y - ph - 8)}px)`; papo.style.setProperty('--r', Math.round(lim(x - X + pw / 2, 16, pw - 16)) + 'px');
  }
  let vila = null, outro = null, outroAte = 0, kv = 0, passada = 1, sol = 'casa'; // vila: o que o vila3d.js devolve; outro: morador com balão; kv: câmera da vila inteira; sol: até onde vai a sombra
  function dizViz(q, f) { if (quem && quem !== 'viz') return; diz(f); quem = 'viz'; papo.classList.add('baixo'); outro = q; outroAte = tempo + 1.6 + f.length * .06; }
  const conv = k => cb.conversa?.(vis.nome, k) || [];
  /* ---------- missões: um aventureiro usa a mesma vaga das visitas (o jogo em si fica no missoes.js) ---------- */
  let avF = null, pedido = null; // avF: 'espera' (ainda não aceita), 'coleta', 'preparo', 'fim' ou 'fora'
  const LAB_IDA = [[50, 60, PISO], [33, 60, PISO], [25, 66, PISO]], LAB_VOLTA = [[33, 60, PISO], [50, 60, PISO], [62, 64, PISO]];
  function* roteiroAv() {
    for (const p of [[58, 140, 21], [61, 126, 21]]) yield { p }; yield { papo: conv('grito'), modo: 'acena', giro: 0, ate: () => avF !== 'espera' }; cb.chegou?.(vis.nome);
    for (const p of [[65, 114, 21], [60, 103, 21], [60, 90, PISO], [62, 80, PISO], [64, 62, PISO]]) yield { p };
    if (livre() && avF === 'espera') { junto = true; vai('saudando'); yield { s: 18, giro: .8, ate: () => !livre() || avF !== 'espera' || (ato === 'saudando' && !rota.length) }; yield { papo: conv('oi'), giro: .7, ate: () => !livre() || avF !== 'espera' }; if (livre() && ato === 'saudando') vai('folga'); }
    yield { s: 240, giro: .8, ate: () => avF !== 'espera' }; if (avF === 'espera') { avF = 'fora'; cb.foi?.(vis.nome); }
    let la = false; while (avF === 'coleta' || avF === 'preparo') { const f = avF; if ((f === 'preparo') !== la) { la = !la; for (const p of la ? LAB_IDA : LAB_VOLTA) yield { p }; } yield { s: 3, giro: la ? -1.5 : .8, ate: () => avF !== f }; }
    if (avF === 'fim') { yield { s: 1.6, modo: 'pula', giro: la ? -.6 : .6 }; yield { papo: conv('obrigado'), giro: la ? -.9 : .7 }; }
    avF = null; junto = false; caldo.visible = false; if (livre()) { vai('folga'); desde = tempo; } if (la) for (const p of LAB_VOLTA) yield { p };
    for (const p of [[62, 80, PISO], [60, 90, PISO], [60, 103, 21], [65, 114, 21], [61, 126, 21]]) yield { p }; yield { papo: conv('tchau'), modo: 'acena', giro: 0 }; for (const p of [[58, 140, 21], [59, 151, 21]]) yield { p };
  }
  /* ---------- o jogador guia o mago (só na coleta) ---------- */
  let joga = false; // o jogador está com o mago: o trabalho do Claude não o tira dali
  let guia = null, solto = false; // guia: { L: itens, vx, vy: direção na tela, k: item ao alcance }; solto: saiu do controle longe dos caminhos de sempre
  const seta = new THREE.Mesh(new THREE.RingGeometry(3.4, 4.8, 24), new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: .9, depthWrite: false })); seta.rotation.x = -PI / 2; seta.visible = false; cena.add(seta);
  const noAlto = () => pos.y > 43 && pos.x < 200 && pos.z < 112 && pos.x > 30, nvMago = () => casaDe(pos.x, pos.z, noAlto() ? 2 : 1) >= GN ? 2 : 1, alcances = new Map();
  function alcance(q) { // de onde dá para colher: o lugar livre mais perto, no mesmo cômodo
    if (q.vivo) return { so: 'fora', r: 27 }; if (!alcances.has(q.k)) { const [x, , z] = q.p, so = { sala: 'sala', cozinha: 'cozinha', lab: 'lab', quarto: 'quarto' }[q.lugar] || 'fora', [c, d] = maisPerto(...(q.vai || [x, z]), q.nv, so); alcances.set(q.k, { c, so, r: Math.max(17, d + 9) }); } return alcances.get(q.k);
  }
  function iria(c) { const r = trajeto(pos.x, pos.z, nvMago(), c); if (!r) return; rota = r; const f = r[r.length - 1]; seta.position.set(f[0], f[2] + .4, f[1]); seta.visible = true; pede(); }
  function toca(e) { // toque no chão: ele vai até lá
    const b = cv.getBoundingClientRect(), nv = nivel, c = new THREE.Raycaster(), p = new THREE.Vector3(); c.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
    if (!c.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -(nv === 2 ? ALTO : naVila() ? altura(pos.x, pos.z, 1) : 22)), p)) return; const [q, d] = maisPerto(p.x, p.z, nv); if (q >= 0 && d < 22) { quer = null; iria(q); };
  }
  let comQuem = null; const gir0 = r => r === null && !rota.length;
  let quer = null; // aonde o jogador pediu para ir: ganha de quem estiver mais perto
  function guiado(dt, f) { // devolve o ângulo para onde andou, ou null
    const nv = nvMago(); let { vx, vy } = guia, r = null; const preso = !pode(pos.x, pos.z, nv);
    if (vx || vy) quer = null; if (vx || vy || (preso && !rota.length)) {
      rota = []; let dx, dz; if (preso) { const p = pontoDe(maisPerto(pos.x, pos.z, nv)[0]); dx = p[0] - pos.x; dz = p[1] - pos.z; } else { const c = Math.cos(v3.az), s = Math.sin(v3.az); dx = vx * c + vy * s; dz = -vx * s + vy * c; }
      const m = Math.hypot(dx, dz) || 1, v = 60 * passada * dt * (preso ? 1 : Math.min(1, m)); dx *= v / m; dz *= v / m; r = Math.atan2(dx, dz);
      const vaiBem = (a, b) => pode(a, b, nv) && (nv === 2 || sobeBem(pos.x, pos.z, a, b)); if (preso || vaiBem(pos.x + dx, pos.z + dz)) { pos.x += dx; pos.z += dz; } else if (Math.abs(dx) > .01 && vaiBem(pos.x + dx, pos.z)) pos.x += dx; else if (Math.abs(dz) > .01 && vaiBem(pos.x, pos.z + dz)) pos.z += dz;
    }
    if (!rota.length) { seta.visible = false; pos.y += (altura(pos.x, pos.z, nvMago()) - pos.y) * f(16); }
    let k = null, md = 9; const n2 = nvMago(), zn = zona(pos.x, pos.z, n2); for (const q of guia.L) { const a = alcance(q), d = Math.hypot(q.p[0] - pos.x, q.p[2] - pos.z) / a.r, e = (q.falta || q.passeio ? 0 : .3) - (q.k === quer ? 2 : 0); if (q.nv === n2 && zn === a.so && d <= 1 && mesmoChao(pos.x, pos.z, q.p[0], q.p[2]) && d + e < md) { md = d + e; k = q.k; } }
    if (k !== guia.k) { guia.k = k; cb.perto?.(k); }
    const c = guia.com && vila?.onde(guia.com); if (c && gir0(r)) r = Math.atan2(c[0] - pos.x, c[2] - pos.z);
    foco = c ? [(pos.x + c[0]) / 2, pos.y + (W < 760 ? 16 : 19), (pos.z + c[2]) / 2, W < 760 ? 25 : 24, 1] : [pos.x, pos.y + 13, pos.z, naVila() ? (W < 760 ? 46 : 56) : W < 760 ? 38 : 42, n2]; return r;
  }
  const FOCOS = { caldeirao: [6, 38, 56, 27], sala: [82, 38, 62, 36] }; // x, y, z, raio que cabe na tela, andar
  let foco = null, fk = 0, marcas = [], desv = [0, 0], dv = [0, 0]; const ft = { x: 82, y: 32, z: 58, r: 44 };
  const caldo = new THREE.Mesh(new THREE.CircleGeometry(5.5, 24), new THREE.MeshBasicMaterial({ color: 0x7dff9a })), caldoC = new THREE.Color(); caldo.rotation.x = -PI / 2; caldo.position.set(-1.5, 37.12, 52.5); caldo.visible = false; cena.add(caldo);
  function poeMarcas() {
    const n2 = guia ? nvMago() : 0, cel = W < 760, nv = naVila();
    for (const q of marcas) { // o que falta na receita aponta o caminho pela borda (ou pela escada, se for em outro andar); o resto só brilha de perto
      const outro = q.nv !== n2, dist = Math.hypot(q.p[0] - pos.x, q.p[2] - pos.z); if (outro) PV.set(107, 50, 30); else PV.set(...q.p); PV.project(cam);
      const x0 = (PV.x + 1) / 2 * W, y0 = (1 - PV.y) / 2 * H, x = lim(x0, 28, W - dv[0] * 2 - 28), y = lim(y0, cel ? 92 : 30, H - dv[1] * 2 - (cel ? 150 : 28)), fora = x !== x0 || y !== y0, ve = !!guia && (!q.vivo || dist < 150) && (ab > .7 || nv) && (!q.passeio || !!q.vila === nv) && (q.falta || (!outro && dist < 62 && !fora));
      if (q.ve !== ve) { q.ve = ve; q.el.style.visibility = ve ? 'visible' : 'hidden'; } if (ve) { q.el.classList.toggle('longe', fora || outro); q.el.classList.toggle('perto', q.k === guia.k); q.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
    }
  }
  function* roteiro() { // cada passo: ir a um ponto { p }, conversar { papo } ou ficar { s }; e mais modo, giro, amor, ate
    const vir = [[58, 140, 21], [61, 126, 21]]; for (const p of vir) yield { p }; yield { papo: conv('grito'), modo: 'acena', giro: 0 };
    const j = cb.visita ? 1 : Math.random(); if (j < .3) { yield { p: [56, 134, 21] }; yield { p: [18, 133, 21] }; yield { s: 7, modo: 'senta', giro: -1.1 }; yield { p: [56, 134, 21] }; } // olha o lago
    else if (j < .6) { yield { p: [58, 142, 21] }; yield { p: [108, 141, 21] }; yield { s: 6, giro: 1.2 }; yield { s: 1.6, modo: 'pula', giro: .4 }; yield { p: [58, 142, 21] }; } // ou a horta
    for (const p of [[65, 114, 21], [60, 103, 21], [60, 90, PISO], [62, 80, PISO], [64, 62, PISO]]) yield { p };
    if (livre()) { junto = true; vai('saudando'); yield { s: 18, giro: .8, ate: () => !livre() || (ato === 'saudando' && !rota.length) }; }
    yield { s: 2, modo: 'acena', giro: livre() ? .7 : .3, amor: 1 }; if (livre()) yield { papo: conv('oi'), giro: .7, ate: () => !livre() };
    if (livre()) { vai('cha'); for (const p of [[78, 72, PISO], [121, 70, PISO], [137, 70, PISO], [141, 53, PISO], [169, 52, PISO]]) yield { p }; yield { s: 12, giro: -.8, ate: () => !livre() || (ato === 'cha' && !rota.length) }; const h = conv('cha'); yield { papo: h, giro: -.8, ate: () => !livre() }; if (livre()) yield { s: 3, giro: -.8 }; else cb.guarda?.(vis.nome, h); if (!livre()) yield { papo: conv('sai'), giro: -.6 }; for (const p of [[141, 53, PISO], [137, 70, PISO], [121, 70, PISO], [78, 72, PISO]]) yield { p }; }
    else if (noLabo()) { for (const p of [[50, 60, PISO], [33, 60, PISO], [25, 66, PISO]]) yield { p }; yield { s: 2, giro: -1.7 }; const anda = [[33, 60, PISO], [50, 60, PISO], [62, 64, PISO]]; yield { papo: conv('pocao'), giro: -1.5, anda, giro2: .8 }; yield { s: 2 }; for (const p of anda) yield { p }; }
    else { yield { s: 2, modo: 'senta', giro: .8 }; yield { papo: conv('trabalho'), modo: 'senta', giro: .8 }; yield { s: 3, modo: 'senta', giro: .8 }; }
    junto = false; for (const p of [[62, 80, PISO], [60, 90, PISO], [60, 103, 21], [65, 114, 21], [61, 126, 21]]) yield { p }; yield { papo: conv('tchau'), modo: 'acena', giro: 0 }; for (const p of [[58, 140, 21], [59, 151, 21]]) yield { p };
  }
  /* ---------- o que o jogo acrescenta (efeitos3d.js) ---------- */
  let X = null, preso = false; const bon0 = bon.scale.x; const L0 = { ceu: 1, fogo: 1 }; // preso: o mago fica no caldeirão enquanto o jogador inventa uma poção
  function equipa(m) {
    if (X) return; const verde = new THREE.PointLight(0x8dff7a, 0, 130, 1.1); verde.position.set(82, 46, 63); cena.add(verde); L0.verde = v => { verde.intensity = v; };
    X = m.criaExtras({ gente: async () => cb.prontas?.(await cb.criaturas()), cena, mat, pos, bon, vis: () => vis, solta, calmo, pede, noTeto, luzes: L0, VASOS, nv: nvMago, sombra() { suja = 3; pede(); }, rota: (x, z, nv, tx, tz, tnv) => trajeto(x, z, nv, maisPerto(tx, tz, tnv)[0]),
      bloqueia(x, z, a, b) { for (let i = -a; i <= a; i += 2) for (let j = -b; j <= b; j += 2) { const c = casaDe(x + i, z + j, 1); trancas.push(c); pisa[c] = 0; } } }); pede();
  }
  function* comVila(r) { const v = !!vila; if (v) { yield { p: [64, 167, 15] }; yield { p: [60, 152, 21] }; } yield* r; if (vila) { yield { p: [64, 167, 15] }; yield { p: [70, 208, 15] }; } }
  async function chama() {
    proxima = Infinity; try { const m = await cb.criaturas(), q = cb.quem?.(); await cb.prontas?.(m); const av = pedido || (q ? null : cb.aventura?.()); pedido = null; if (av) avF = avF || 'espera'; const nome = av || (m.NOMES.includes(q) ? q : m.NOMES[Math.floor(Math.random() * m.NOMES.length)]), g = m.monta(nome, mat); g.scale.setScalar(.001); cena.add(g); vis = { nome, av: !!av, g, m, ...(vila ? { x: 70, y: 15, z: 208 } : { x: 59, y: 21, z: 151 }), giro: PI, k: 0, r: comVila(av ? roteiroAv() : roteiro()), a: null, t: 0, some: false }; } catch (e) { console.error(e); }
  }
  function visita(dt, t) {
    if (!vis) { if (cb.criaturas && !calmo() && t > proxima) chama(); return; } const v = vis; let andando = 0, alvo = v.giro;
    if (!v.a && !v.some) { const n = v.r.next(); v.t = 0; if (n.done) v.some = true; else v.a = n.value; }
    if (v.a?.p) { const [x, z, y] = v.a.p, dx = x - v.x, dz = z - v.z, d = Math.hypot(dx, dz), q = 40 * dt; andando = 1; if (d > .5) alvo = Math.atan2(dx, dz); if (d <= q) { v.x = x; v.z = z; v.y = y; v.a = null; } else { v.x += dx / d * q; v.z += dz / d * q; v.y += (y - v.y) * q / d; } }
    else if (v.a?.papo) { // conversa: uma fala por vez, com tempo para ler
      const a = v.a, f = a.papo; if (naVila() && v.z < 150) a.fim = 1; else if (v.t <= 0) { a.i = (a.i ?? -1) + 1; if (a.i < f.length) { diz(f[a.i]); v.t = 1.5 + f[a.i].length * .062; } else a.fim = 1; } v.t -= dt; if (a.giro != null) alvo = a.giro;
      if (a.anda && ato !== 'pocao') { a.segue = 1; } if (a.segue) { alvo = a.giro2; const q = a.anda[0]; if (q) { const dx = q[0] - v.x, dz = q[1] - v.z, d = Math.hypot(dx, dz), k = 40 * dt; andando = 1; alvo = Math.atan2(dx, dz); if (d <= k) { v.x = q[0]; v.z = q[1]; a.anda.shift(); } else { v.x += dx / d * k; v.z += dz / d * k; } } } // o mago saiu do caldeirão: vai atrás, sem parar de conversar
      if (!a.fim && a.ate?.()) f.parou = a.i; if (a.fim || a.ate?.()) { diz(null); v.a = null; v.t = 0; }
    }
    else if (v.a) { v.t += dt; if (v.a.giro != null) alvo = v.a.giro; if (v.t > v.a.s || v.a.ate?.()) v.a = null; }
    v.k = lim(v.k + (v.some ? -dt : dt) * 2.2, 0, 1); const s = Math.max(.001, .5 * suave(v.k)); if (v.some && !v.k) { v.m.descarta(v.g); vis = null; amor.visible = peV.visible = false; proxima = pedido ? t : t + 45 + Math.random() * 60; return; }
    let g = alvo - v.giro; g = Math.atan2(Math.sin(g), Math.cos(g)); v.giro += g * (1 - Math.exp(-dt * 9)); const pf = v.a?.papo?.[v.a.i]; v.m.mexe(v.g, t, andando, andando ? null : pf?.[0] === '*' ? 'pula' : v.a?.modo || (quem === 'vis' && pf?.includes('!') ? 'acena' : null)); if (pf && quem === 'vis') v.g.userData.cabeca.rotation.x += Math.sin(t * 11) * .06;
    const ve = !dentro || nivel === 1 || v.z > 99; v.g.visible = peV.visible = ve; v.g.position.set(v.x, v.y, v.z); v.g.rotation.set(0, v.giro, 0); v.g.scale.setScalar(s); peV.position.set(v.x, v.y + .14, v.z); peV.scale.setScalar(s * 1.7);
    amor.visible = ve && !!v.a?.amor && (v.z > 99 || ab > .6); if (amor.visible) amor.position.set(v.x, v.y + v.m.ALTURA[v.nome] * .5 + 9 + Math.sin(t * 2.2) * .8, v.z);
  }

  const naVila = () => pos.z > 166 || pos.x > 240 || pos.x < -90, piso = L => L[4] ? ALTO : L[1] > 166 ? 15 : L[1] > 99 ? 21 : PISO;
  const L1 = k => LUGAR[k]?.[1] > 166;
  function vai(k, ja) {
    const L = LUGAR[k]; ato = k; if (guia) return; rota = [];
    if (ja || calmo()) { pos.x = L[0]; pos.z = L[1]; pos.giro = L[2]; pos.y = piso(L) + (L[3] || 0); solto = false; return; }
    if (naVila() || L[1] > 166) solto = true; if (solto) { solto = false; const r = trajeto(pos.x, pos.z, nvMago(), maisPerto(L[0], L[1], L[4] ? 2 : 1)[0]); if (r) { rota = [...r, [L[0], L[1], piso(L)]]; return; } }
    let de = comodo(pos.x, pos.y, pos.z); const para = comodo(L[0], piso(L), L[1]);
    if (de === 'escada') { const cima = L[4]; rota.push(cima ? [124, 30, ALTO] : [90, 30, PISO]); de = cima ? 'quarto' : 'sala'; }
    rota.push(...caminho(de, para).map(p => [...p]));
    if (de === 'sala' && para === 'sala' && Math.hypot(pos.x - L[0], pos.z - L[1]) > 24 && k !== 'recebendo') rota.push([82, 60, PISO]);
    rota.push([L[0], L[1], piso(L)]);
  }

  function arruma() {
    W = Math.max(280, slot.clientWidth); H = slot.clientHeight || 480; const cel = W < 700;
    R.setPixelRatio(Math.min(devicePixelRatio || 1, cel ? 1.75 : 2, nitidez)); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); pede();
  }
  const roda = () => slot && vivo && naTela && !document.hidden;
  function pede() { if (!quadro && roda()) quadro = requestAnimationFrame(anda); }

  const casaAberta = () => dentro && !((guia || foco) && naVila());
  function anda(agora) {
    const dentro = casaAberta(); // com o mago na vila, a casa se fecha
    quadro = 0; if (!roda()) return; const parado = calmo();
    if (!parado && agora - antes < 30) { pede(); return; } // cerca de 30 quadros por segundo
    const real = agora - antes, dt = lim(real / 1000, 0, .12); antes = agora; if (!parado && real < 400) { lento = lerp(lento, real, .04); if (lento > 58 && nitidez > 1) { nitidez = Math.max(1, nitidez - .4); lento = 34; arruma(); } } // aparelho fraco: menos nitidez, mesma cena
    if (!parado) tempo += dt; const t = tempo, f = k => parado ? 1 : 1 - Math.exp(-dt * k);

    // abrir e fechar a casa
    const ma = dentro ? 1 : 0; let mexe = false;
    if (ab !== ma) { ab = parado ? ma : lim(ab + Math.sign(ma - ab) * dt / 1.3, 0, 1); mexe = true; }
    const nm = noAlto() ? 2 : 1; if (nm !== nivelMago) { nivelMago = nm; escolhido = 0; } nivel = foco ? foco[4] || 1 : escolhido || nivelMago; if (nivel !== mostrado) { mostrado = nivel; cb.nivel?.(nivel); }
    const mb = dentro && nivel === 1 ? 1 : 0; if (sobe !== mb) { sobe = parado ? mb : lim(sobe + Math.sign(mb - sobe) * dt / 1.3, 0, 1); mexe = true; }
    const a = suave(ab), b1 = suave(sobe); teto.position.y = a * 210; teto.visible = ab < 1; alto.position.y = tetoBaixo.position.y = b1 * 210; alto.visible = tetoBaixo.visible = sobe < 1;
    v3.az += (v3.azA - v3.az) * f(9); v3.el += (v3.elA - v3.el) * f(9);
    for (const q of paredes) { const d = dentro && q.nv === nivel && (!q.n || Math.sin(v3.az) * q.n[0] + Math.cos(v3.az) * q.n[1] > .12) ? 1 : 0; if (Math.abs(q.d - d) > .002) { q.d = parado ? d : lim(q.d + Math.sign(d - q.d) * dt * 1.5, 0, 1); mexe = true; } q.g.position.y = -q.q * suave(q.d); }
    const frente = paredes[0].d; folha.position.y = PISO - 29 * suave(frente); folha.visible = frente < .95;
    if (mexe || suja > 0) { R.shadowMap.needsUpdate = true; suja--; }

    // passear pela casa quando não há tarefa (ou enquanto pensa)
    if (preparo && !rota.length && t - desde > preparo && !(vis?.a?.anda && t - desde < 85)) { preparo = 0; if (atv !== 'pensando') vai(atv); desde = t; }
    if (vila) { vila.anda(dt, t, { guiado: !!guia, perto: q => { const f = cb.ola?.(q.nome); if (f) dizViz(q, f); } }); if (quem === 'viz' && t > outroAte) diz(null); }
    visita(dt, t); if (vis?.av && avF && avF !== 'fora' && vis.z < 90) junto = true; if (junto && !livre()) junto = false;
    if (!junto && !guia && !preso && !preparo && !rota.length && PASSEIOS[atv] && t - desde > (atv === 'pensando' ? 11 : 34)) { const L = PASSEIOS[atv], n = giraP++; vai(vila && !dentro && atv === 'descansando' && n % 5 === 2 ? n % 2 ? 'praca' : 'feira' : L[n % L.length]); desde = t; }
    // andar
    const gir = guia ? guiado(dt, f) : null;
    let anda = 0; if (rota.length) {
      const [x, z, y] = rota[0], dx = x - pos.x, dz = z - pos.z, d = Math.hypot(dx, dz), v = 58 * (guia ? passada : 1) * dt; if (d <= v) { pos.x = x; pos.z = z; pos.y = y; rota.shift(); if (!rota.length) desde = t; } else { pos.x += dx / d * v; pos.z += dz / d * v; pos.y += nivEm(pos.x, pos.z) ? (altura(pos.x, pos.z, 1) - pos.y) * f(18) : (y - pos.y) * v / d; anda = 1; }
      if (d > .5) viraPara(Math.atan2(dx, dz), 12); passo += dt * 14;
    } else if (guia) { if (gir !== null) { viraPara(gir, 14); if (!guia.com) { passo += dt * 14 * passada; anda = 1; } } }
    else { const L = LUGAR[ato]; viraPara(L[2] + (ato === 'pensando' ? Math.sin(t * .7) * .7 : ato === 'varanda' ? Math.sin(t * .28) * .45 : 0), 8); pos.y += (piso(L) + (L[3] || 0) - pos.y) * f(8); }
    function viraPara(g, k) { let d = g - pos.giro; d = Math.atan2(Math.sin(d), Math.cos(d)); pos.giro += d * f(k); }
    const perto = (pos.y < 40 && pos.z > 88 && pos.x < 68 && pos.x > 52 && (rota.length || guia || pos.z > 99)) || (vis && vis.z > 84 && vis.z < 118); abrePorta += ((perto ? 1 : 0) - abrePorta) * f(7); folha.rotation.y = -abrePorta * 1.9; if (Math.abs((perto ? 1 : 0) - abrePorta) > .01 && frente < .95) R.shadowMap.needsUpdate = true;

    // pose
    const at = anda || rota.length ? null : ato, p = t - desde, [be, bd] = B.bracos, S = Math.sin; let pulo = 0, inc = 0, tomba = 0, cab = 0, lado = 0; be.rotation.set(0, 0, -.12); bd.rotation.set(0, 0, .12);
    B.livro.visible = at === 'lendo' || at === 'folga'; B.martelo.visible = at === 'executando'; B.lupa.visible = at === 'pesquisando'; B.caneca.visible = at === 'cha'; B.colher.visible = at === 'pocao'; B.carta.visible = ato === 'recebendo'; B.cajado.visible = !at || at === 'esperando' || at === 'pensando';
    deita += ((at === 'cama' ? 1 : 0) - deita) * f(5); senta += ((at === 'descansando' ? 1 : 0) - senta) * f(6);
    B.pes.forEach((q, i) => { const w = passo + i * PI; q.rotation.x = anda ? S(w) * .5 : -senta * .5; q.position.z = 1 + (anda ? S(w) * 3.4 : 0) + senta * 7; q.position.y = 3 + (anda ? Math.max(0, Math.cos(w)) * 1.6 : 0) + senta * 3; });
    if (B.cajado.visible) be.rotation.x = -1.35 + (anda ? S(passo) * .22 : 0);
    if (anda) { pulo = Math.abs(S(passo)) * 1; bd.rotation.x = -S(passo) * .5; tomba = S(passo) * .035; }
    else if (at === 'escrevendo') { be.rotation.set(-1.15 + S(t * 19) * .14, .5, 0); bd.rotation.set(-1.15 + S(t * 23 + 1) * .14, .5, 0); inc = .05; cab = .06 + S(t * 1.1) * .05; lado = .25; }
    else if (at === 'executando') { const m = (t * 1.5) % 1, g = m < .55 ? -1 - 1.7 * suave(m / .55) : -2.7 + 1.75 * Math.min(1, (m - .55) / .12); bd.rotation.x = g; inc = m > .6 && m < .85 ? .1 : 0; if (m > .66 && passo !== Math.floor(t * 1.5) + .5) { passo = Math.floor(t * 1.5) + .5; for (let i = 0; i < 9; i++) solta(88, 37, 81, (hz(i, passo * 2) - .5) * 34, 12 + hz(i, passo * 2, 1) * 22, (hz(i, passo * 2, 2) - .3) * 26, .55, 1, i % 2 ? 0xffd75e : 0xff8a2b, 70); } }
    else if (at === 'pesquisando') { bd.rotation.x = -1.5 + S(t * 1.6) * .15; bd.rotation.z = S(t * 1.1) * .25; inc = .08; tomba = S(t * 1.1) * .04; cab = .1; }
    else if (at === 'lendo' || at === 'folga') { be.rotation.set(-.95, .25, 0); bd.rotation.set(-.95, -.25, 0); cab = .16; lado = S(t * .9) * .16; }
    else if (at === 'testando') { be.rotation.set(-1.45 + S(t * 2.2) * .2, 0, -.15); bd.rotation.set(-1.45 - S(t * 2.2) * .2, 0, .15); lado = .3; if (hz(Math.floor(t * 30), 8) < .16) solta(116 + S(t * 9) * 5, 38, 86 + Math.cos(t * 9) * 5, 0, 7, 0, 1, .9, hz(Math.floor(t * 30)) < .5 ? 0x9fd6ff : 0xc9a9ff); }
    else if (at === 'esperando') { bd.rotation.set(0, 0, 2.35 + S(t * 8) * .3); pulo = Math.abs(S(t * 3)) * .6; lado = S(t * .8) * .12; }
    else if (at === 'saudando') { bd.rotation.set(0, 0, 2.35 + S(t * 8) * .3); pulo = Math.abs(S(t * 3)) * .5; }
    else if (at === 'pensando') { bd.rotation.set(-1.9, -.5, 0); cab = -.08; tomba = S(t * 1.2) * .03; lado = S(t * .6) * .25; }
    else if (at === 'pronto') { be.rotation.z = -2.4 + S(t * 14) * .25; bd.rotation.z = 2.4 - S(t * 14) * .25; pulo = Math.abs(S(t * 5)) * 5; if (p < 3 && hz(Math.floor(t * 30), 3) < .6) { const n = Math.floor(t * 97); solta(82 + hz(n) * 26 - 13, 56, 64 + hz(n, 2) * 20 - 10, S(n) * 5, 2, Math.cos(n) * 5, 1.7, 1.2, [0xe88fd0, 0xf6e27a, 0x7fd1a0, 0x8fb8ff, 0xd97757][n % 5], 22); } }
    else if (at === 'descansando') { be.rotation.x = bd.rotation.x = -.75; cab = .24 + S(t * 1.3) * .05; lado = .1; }
    else if (at === 'cama') { be.rotation.set(-.55, .6, 0); bd.rotation.set(-.55, -.6, 0); }
    else if (at === 'cha') { const m = (t * .22) % 1, gole = m > .55 && m < .85 ? S((m - .55) / .3 * PI) : 0; bd.rotation.set(-1.05 - gole * .85, -.25 * gole, 0); cab = -gole * .16; if (hz(Math.floor(t * 30), 21) < .1) solta(165, 38, 42, S(t) * 1.5, 5, 0, 1.2, .8, 0xeef0ff); }
    else if (at === 'pocao') { bd.rotation.set(-1.25 + S(t * 2.6) * .16, Math.cos(t * 2.6) * .3, 0); be.rotation.x = -.5; inc = .08; cab = .1;
      const n = Math.floor(p / 3.6), m = p / 3.6 - n; if (m < .3) be.rotation.set(-.5 - S(m / .3 * PI) * 1.9, .3, 0); // de tempo em tempo joga um ingrediente e o caldeirão responde
      if (m > .18 && jogou !== n) { jogou = n; const c = [0xe05fa8, 0x58c4ff, 0xffd75e, 0x9d7bff, 0xff8a2b][n % 5]; for (let i = 0; i < 16; i++) solta(-2 + (hz(i, n) - .5) * 7, 38, 52 + (hz(i, n, 1) - .5) * 7, (hz(i, n, 2) - .5) * 16, 14 + hz(i, n, 3) * 18, (hz(i, n, 4) - .5) * 16, 1.3, 1.5, i % 4 ? c : 0xc8ff8a, 26); } }
    else if (at === 'varanda') { be.rotation.set(-.95, 0, -.1); bd.rotation.set(-.95, 0, .1); cab = -.1 + S(t * .5) * .05; lado = S(t * .37 + 1) * .55; }
    if (ato === 'recebendo') { be.rotation.set(-1.25, .3, 0); bd.rotation.set(-1.25, -.3, 0); B.cajado.visible = false; pulo = at ? Math.abs(S(t * 7)) * 1.5 : pulo; }
    if (junto && at === 'cha') { lado = .5; if (vis) cab *= .5; } if (quem === 'mago' || vila?.mago) cab += S(t * 11) * .06; // vira para a visita e mexe a cabeça ao falar
    const sono = at === 'descansando' || at === 'cama', pisca = sono ? .22 : (t % 3.7) < .13 ? .15 : 1; B.olhos.forEach(o => { o.scale.y = pisca; });
    B.cabeca.rotation.set(cab - .2, lado, 0); B.barba.rotation.x = -inc * .6 + S(t * 1.7) * .015 + (anda ? S(passo * 2) * .03 : 0); B.chapeu.rotation.z = S(t * 1.4) * .02 + (anda ? S(passo) * .05 : 0);
    B.corpo.position.y = 2 + pulo; B.corpo.rotation.set(inc, 0, tomba); B.corpo.scale.y = 1 - senta * .2 + (sono ? S(t * 1.3) * .012 : 0); const chao = pos.y; bon.position.set(pos.x, chao, pos.z); bon.rotation.set(-PI / 2 * deita, pos.giro, 0); pe.position.set(pos.x, chao + .12, pos.z); pe.scale.setScalar(.85 - pulo * .04); const some = dentro && nivel !== nivelMago; bon.visible = !some; pe.visible = !sono && !some; // no andar que não está à vista, ele não aparece
    const fala = anda || guia ? null : atv === 'pensando' ? '…' : FALA[ato]; for (const k in baloes) { const b = baloes[k]; b.visible = !some && !(quem === 'mago') && k === fala && (ab > .6 || atv === 'esperando'); if (b.visible) { b.position.set(pos.x + (at === 'cama' ? 22 : k === 'z' ? 7 : 0), chao + (at === 'cama' ? 12 : 34) + pulo * .5 + S(t * 2.2) * .8, pos.z); if (k === 'z') { const z = (t * .45) % 1; b.position.y += z * 9 - 4; b.material.opacity = parado ? 1 : S(z * PI); } } }

    // vida da casa
    chamas.forEach((c, i) => { c.scale.set(1.6, 3 + Math.abs(S(t * (7 + i) + i * 2)) * 5 * (i === 2 ? 1.5 : 1), 1.4); }); fogo.position.set(...(ab < .5 ? [80, 46, 62] : nivel === 2 ? [84, 86, 56] : [54, 33, 37])); fogo.intensity = lerp(520, nivel === 2 ? 420 : 380, a) + S(t * 11) * 60 + S(t * 17) * 40; comodosL.forEach(l => { l.intensity = 260 * (1 - a); l.visible = a < 1; }); lamp.intensity = 850 + S(t * 6) * 60;
    const nt = Math.floor(t * 8), lig = at === 'escrevendo'; if (!parado && sobe > .3 && hz(Math.floor(t * 30), 41) < .13) { const n = Math.floor(t * 30); solta(-2 + hz(n, 1) * 8 - 4, 37, 52 + hz(n, 2) * 8 - 4, 0, 5 + hz(n, 3) * 5, 0, 1.3, 1.3, hz(n, 4) < .5 ? 0x7dff9a : 0xc8ff8a); } if (nt !== ultTela || lig !== pintaTela.lig) { if (lig || lig !== pintaTela.lig) pintaTela(nt, lig); ultTela = nt; pintaTela.lig = lig; }
    if (!parado) { const n = Math.floor(t * 30); if (ab < .3 && hz(n, 1) < .28) solta(86 + S(n) * 2, 153, 35, 2 + hz(n, 2) * 3, 7, hz(n, 3) * 3 - 1, 3, 2.2, 0x9a9ec4); if (hz(n, 4) < .07) solta(50 + (hz(n, 5) - .5) * 30, 24 + hz(n, 6) * 16, 112 + (hz(n, 7) - .5) * 16, S(n) * 3, 2, Math.cos(n) * 3, 3, .8, 0xffd75e); }
    for (let i = graos.length - 1; i >= 0; i--) { const g = graos[i]; g.vida -= dt; if (g.vida <= 0) { graos.splice(i, 1); continue; } g.vy -= g.g * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.z += g.vz * dt; }
    po.count = graos.length; graos.forEach((g, i) => { const s = g.t * S(PI * lim(g.vida / g.v0, .03, .97)); M.makeScale(s, s, s).setPosition(g.x, g.y, g.z); po.setMatrixAt(i, M); po.setColorAt(i, C.setHex(g.cor)); }); po.instanceMatrix.needsUpdate = true; if (po.instanceColor) po.instanceColor.needsUpdate = true;

    if (X) { bon.scale.setScalar(bon0); L0.ceu = L0.fogo = 1; X.anda(parado ? 0 : dt, t, { a, nivel, dentro }); lua.intensity = 2.5 * L0.ceu; ceu.intensity = 1.5 * L0.ceu; fogo.intensity *= L0.fogo; }

    // câmera (nas missões, ela vai para o lugar escolhido e abre espaço para o painel)
    fk += ((foco ? 1 : 0) - fk) * f(3); if (foco) { const q = fk < .05 ? 1 : f(guia ? 6 : 3.2); ft.x += (foco[0] - ft.x) * q; ft.y += (foco[1] - ft.y) * q; ft.z += (foco[2] - ft.z) * q; ft.r += (foco[3] - ft.r) * q; } for (const i of [0, 1]) dv[i] += (desv[i] - dv[i]) * f(5);
    if (Math.abs(dv[0]) + Math.abs(dv[1]) > .5) cam.setViewOffset(W, H, dv[0], dv[1], W, H); else if (cam.view?.enabled) cam.clearViewOffset();
    if (caldo.visible) caldo.material.color.lerp(caldoC, f(2.5));
    kv += ((vila && !dentro && !foco && atv === 'descansando' ? 1 : 0) - kv) * f(1.5); const luzEm = vila ? foco && naVila() ? pos.x < -92 ? 'oeste' : pos.x > 240 ? pos.z > 222 ? 'fazenda' : 'moinho' : 'vila' : kv > .4 ? 'tudo' : 'casa' : 'casa'; if (luzEm !== sol) { sol = luzEm; const [sx, sz, sr] = { casa: [80, 70, 185], vila: [75, 262, 178], tudo: [82, 190, 340], oeste: [-150, 235, 130], fazenda: [318, 290, 110], moinho: [292, 150, 112] }[sol], c = lua.shadow.camera; lua.target.position.set(sx, sol === 'casa' || sol === 'moinho' ? 40 : 20, sz); lua.position.copy(lua.target.position).add(PV.set(-166, 195, 175).multiplyScalar(sol === 'casa' ? 1 : 1.5)); Object.assign(c, { left: -sr, right: sr, top: sr * .9, bottom: -sr * .9, far: sol === 'casa' ? 620 : 1100 }); c.updateProjectionMatrix(); lua.shadow.normalBias = sol === 'tudo' ? 1.6 : 1; suja = 3; }
    const largo = cam.aspect > 1.25, n2 = a * (1 - b1), n1 = a * b1, mix = (x, y, z) => x * (1 - a) + y * n1 + z * n2; // de fora, térreo, segundo andar
    volta += ((VISTA[comodo(pos.x, pos.y, pos.z)] ?? 0) - volta) * f(1.1); const az = v3.az + volta * (1 - a) * (1 - kv) * (1 - fk); // de fora, a câmera vai para o lado da janela onde o mago está
    const r = mix(88, 66, 62), rx = mix(largo ? 140 : 106, largo ? 104 : 58, largo ? 92 : 56), tg = Math.tan(cam.fov * PI / 360), D0 = Math.max(r / tg, rx / (tg * cam.aspect)), D = lerp(lerp(D0, Math.max(192 / tg, (largo ? 318 : 190) / (tg * cam.aspect)), kv), Math.max(ft.r / tg / (1 - 2 * dv[1] / H), ft.r * 1.15 / (tg * cam.aspect) / (1 - 2 * dv[0] / W)), fk), el = lim(v3.el + lerp(lerp(lerp(vila ? .1 : -.28, .42, a), .24, kv), .42, fk), .05, 1.35), segue = nivel === nivelMago ? 1 : 0; // dentro da casa, a câmera acompanha o mago
    olhar.x += ((segue ? pos.x : 82) - olhar.x) * f(1.8); olhar.z += ((segue ? pos.z : 62) - olhar.z) * f(1.8); const seg = a * (largo ? .5 : .92);
    alvo.set(lerp(lerp(80, olhar.x, largo ? .15 : .3), olhar.x, seg), mix(72, 34, 77), lerp(68, lim(olhar.z, 45, 96), seg));
    if (kv > .002) alvo.lerp(PV.set(76, 32, 190), kv); if (fk > .002) alvo.lerp(PV.set(ft.x, ft.y, ft.z), fk);
    cam.position.set(alvo.x + Math.sin(az) * Math.cos(el) * D, alvo.y + Math.sin(el) * D, alvo.z + Math.cos(az) * Math.cos(el) * D); cam.lookAt(alvo); R.render(cena, cam); poePapo(); poeMarcas();
    if (!parado || mexe || suja > 0 || (guia && (rota.length || guia.vx || guia.vy))) pede();
  }

  /* ---------- girar com o dedo, o mouse ou as setas ---------- */
  let dedo = null;
  cv.addEventListener('pointerdown', e => { if (e.button) return; dedo = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (_) { } cv.classList.add('pega'); });
  cv.addEventListener('pointermove', e => { if (!dedo) return; v3.azA -= (e.clientX - dedo.x) * .008; if (e.pointerType === 'mouse') v3.elA = lim(v3.elA + (e.clientY - dedo.y) * .005, .1, .85); dedo.x = e.clientX; dedo.y = e.clientY; pede(); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { if (guia && dedo && n === 'pointerup' && Math.hypot(e.clientX - dedo.x0, e.clientY - dedo.y0) < 8) toca(e); dedo = null; cv.classList.remove('pega'); });
  cv.addEventListener('keydown', e => { if (guia) return; const k = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (!k) return; e.preventDefault(); v3.azA += k[0]; v3.elA = lim(v3.elA + k[1], .1, .85); pede(); });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vivo = false; cb.falhou?.(); });
  document.addEventListener('visibilitychange', () => { antes = performance.now(); pede(); });
  const ro = new ResizeObserver(() => { if (slot && (slot.clientWidth !== W || slot.clientHeight !== H)) arruma(); }), io = new IntersectionObserver(es => { naTela = es[es.length - 1].isIntersecting; antes = performance.now(); pede(); });
  pintaTela(0, false); vai('descansando', true);

  return {
    entra(novo) { if (!vivo) return false; if (slot !== novo) { ro.disconnect(); io.disconnect(); slot = novo; slot.prepend(cv, papo); naTela = true; ro.observe(slot); io.observe(slot); } slot.classList.add('on'); suja = 3; arruma(); return true; },
    sai() { if (!slot) return; ro.disconnect(); io.disconnect(); cancelAnimationFrame(quadro); quadro = 0; slot = null; },
    estado(k) {
      if (joga) k = 'descansando'; if (!LUGAR[k] || k === atv) return; const t = TRABALHO.includes(k), antes = TRABALHO.includes(atv); atv = k;
      if (t && !antes && !calmo()) { preparo = PREPARO; jogou = -1; desde = tempo; vai('pocao'); } // começou um trabalho
      else if (!t || !preparo) { preparo = 0; desde = tempo; vai(k === 'descansando' && avF === 'preparo' ? 'pocao' : lugarDe(k)); } // no meio do preparo, a tarefa nova espera a poção
      pede();
    },
    oque: () => preso && livre() ? 'Inventando uma poção' : guia && livre() ? guia.com ? 'De visita na vila' : naVila() && marcas.some(m => m.passeio) ? 'Na vila com você' : marcas.some(m => m.passeio) || !marcas.length ? 'Passeando com você' : marcas.some(m => m.k === 'entrega') ? 'Levando a poção' : marcas.some(m => m.k === 'caldeirao') ? 'Indo ao caldeirão' : 'Procurando ingredientes' : TRABALHO.includes(atv) && ato === 'pocao' ? OQUE.pocao : atv !== 'descansando' ? null : junto && vis?.av ? (avF === 'espera' ? 'Recebendo ' : avF === 'fim' ? 'Festejando com ' : 'Em missão com ') + cb.nomeDe(vis.nome) : junto && vis ? (ato === 'cha' && !rota.length ? 'Tomando chá com ' : 'Recebendo ') + VISITAS[vis.nome] + (vis.a?.papo?.titulo ? ' · ' + vis.a.papo.titulo : '') : rota.length ? 'Passeando pela casa' : OQUE[ato],
    ensaia(k) { if (LUGAR[k]) { preparo = 0; vai(k); desde = tempo; pede(); } },
    dentro(b) { dentro = b; if (b && !guia && L1(ato)) vai('folga'); pede(); },
    foto(w = 420, h = 520) { // retrato do mago para o inventário: ele sozinho, de pé e de cajado, num fundo transparente
      const c = new THREE.Scene(), l = new THREE.DirectionalLight(0xfff1dc, 2.4), k = new THREE.PerspectiveCamera(20, w / h, 1, 900), itens = ['livro', 'carta', 'martelo', 'lupa', 'caneca', 'colher', 'cajado'], T0 = [bon, B.corpo, B.cabeca, B.barba, B.chapeu, ...B.olhos, ...B.bracos, ...B.pes].map(o => [o, o.position.clone(), o.rotation.clone(), o.scale.clone()]), v0 = itens.map(n => B[n].visible);
      l.position.set(-40, 70, 90); c.add(new THREE.HemisphereLight(0xe8e4ff, 0x8a6a4a, 1.9), l, l.target); c.add(bon); bon.position.set(0, 0, 0); bon.rotation.set(0, .3, 0); bon.scale.setScalar(bon0); B.corpo.position.y = 2; B.corpo.rotation.set(0, 0, 0); B.corpo.scale.y = 1; [B.cabeca, B.barba, B.chapeu, ...B.bracos, ...B.pes].forEach(a => a.rotation.set(0, 0, 0)); B.olhos.forEach(a => { a.scale.y = 1; }); B.bracos[0].rotation.set(-1.35, 0, 0); B.cajado.rotation.z = .22; itens.forEach(n => { B[n].visible = n === 'cajado'; }); bon.updateMatrixWorld(true);
      const q = new THREE.Box3(); bon.traverseVisible(a => { if (a.isMesh) q.union(new THREE.Box3().setFromObject(a, true)); }); const m = q.getCenter(new THREE.Vector3()), t = q.getSize(new THREE.Vector3()), d = Math.max(t.y, t.x * h / w) * .52 / Math.tan(Math.PI / 18) + t.z / 2, o = document.createElement('canvas'); o.width = w; o.height = h;
      k.position.set(m.x, m.y + d * .1, m.z + d); k.lookAt(m); R.setPixelRatio(1); R.setSize(w, h, false); R.render(c, k); o.getContext('2d').drawImage(cv, 0, 0);
      T0.forEach(([a, p, r, s]) => { a.position.copy(p); a.rotation.copy(r); a.scale.copy(s); }); itens.forEach((n, i) => { B[n].visible = v0[i]; }); B.cajado.rotation.z = 0; cena.add(bon); bon.updateMatrixWorld(true); if (slot) { arruma(); R.render(cena, cam); } return o.toDataURL();
    },
    jogador(b) { if (b === joga) return; joga = b; if (b) this.estado('descansando'); },
    /* missões */
    convoca(nome, f = 'espera') { pedido = nome; avF = f; if (calmo()) { cb.chegou?.(nome); return; } if (vis && !vis.some) { diz(null); junto = false; vis.some = true; vis.a = null; } else if (!vis) proxima = tempo; pede(); },
    fase(f) { if (avF || f === 'coleta' || f === 'preparo') avF = f; if (f === 'preparo' && livre()) { vai('pocao'); desde = tempo; } if (f === 'coleta' && livre() && ato === 'pocao') vai('folga'); if (f !== 'preparo' && f !== 'fim') caldo.visible = false; pede(); },
    equipa, get x() { return X; }, get vila() { return vila; }, botas(b, f) { passada = (b ? 1.45 : 1) * (f ? 1.5 : 1); },
    async equipaVila(m) { // monta a vila na frente da casa, depois que a casa já apareceu
      if (vila || !vivo) return; const cria = await cb.criaturas(); await cb.prontas?.(cria); m.registraVila(cria); V = null; lx = [0, 0, 0, -1, -1, -1];
      const K = { zera, poe, caixa, bola, disco, vidro, em, telhado, mad, pedra, PEDRA, CHAO, palha, luz, mist, hz, ruido, VIGA, VIGA_E, TABUA, reboco, rebocoIn, chaoR, malhas, DX, DZ, marca: marcaChao, altura: (x, z) => altura(x, z, 1), peca: ms => peca(ms, grupo), respira, cria, cena, mat, pos, solta, calmo,
        anota() { anota(1); }, pronto() { V = null; lx = [0, 0, 0, -1, -1, -1]; vilaR = m.vilaR; fechaMapa(); alcances.clear(); }, sombra() { suja = 3; pede(); }, sombraPe() { const p = pe.clone(); p.scale.setScalar(.85); grupo.add(p); return p; },
        rota: (x, z, tx, tz) => trajeto(x, z, 1, maisPerto(tx, tz, 1)[0]) }, grupo = new THREE.Group(); grupo.visible = false; cena.add(grupo); const v = await m.criaVila(K); for (const q of v.gente) grupo.add(q.g); grupo.visible = true; vila = v; suja = 3; pede();
    },
    conversa(n) { if (guia) guia.com = n; vila?.com(n); if (n && vila && n !== comQuem) { rota = []; if (quem === 'viz') diz(null); const c = vila.onde(n), dif = g => Math.atan2(Math.sin(g - v3.az), Math.cos(g - v3.az)), frente = g => Math.abs(Math.atan2(Math.sin(g), Math.cos(g))); let p = [pos.x, pos.z]; if (Math.hypot(c[0] - p[0], c[2] - p[1]) < 14) for (let i = 0; i < 16; i++) { const a = PI / 2 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * PI / 8, q = [c[0] + Math.sin(a) * 18, c[2] + Math.cos(a) * 18], r = pode(q[0], q[1], 1) && trajeto(pos.x, pos.z, 1, casaDe(q[0], q[1], 1)); if (r && r.length < 4) { rota = r; p = q; break; } } const l = Math.atan2(c[0] - p[0], c[2] - p[1]); v3.azA = v3.az + dif([l + PI / 2, l - PI / 2].sort((a, b) => frente(a) - frente(b))[0]); } comQuem = n; pede(); },
    mexendo(b) { if (preso === b) return; preso = b; if (!livre()) return; vai(b ? 'pocao' : 'folga'); desde = tempo; if (!b) caldo.visible = false; pede(); },
    vira(g) { pos.giro = g; pede(); }, esquece(k) { alcances.delete(k); },
    foco(k) { foco = FOCOS[k] || null; pede(); },
    desvio(x, y) { desv = [x, y]; pede(); },
    marcas(L) { marcas = L; pede(); },
    guia(L) { // lista de itens: o jogador assume o mago; null: ele volta à vida normal
      if (L && !livre()) L = null; if (L) { if (!guia) { guia = { L, vx: 0, vy: 0 }; rota = []; if (['cama', 'descansando', 'varanda', 'cha', 'pocao'].includes(ato)) ato = 'folga'; } guia.L = L; guia.k = undefined; }
      else if (guia) { guia = null; foco = null; seta.visible = false; solto = true; rota = []; vai(ato); desde = tempo; } pede(); },
    direcao(x, y) { if (guia) { guia.vx = x; guia.vy = y; antes = Math.max(antes, performance.now() - 40); pede(); } },
    ate(k) { const q = guia?.L.find(q => q.k === k); if (!q) return; quer = k; if (q.vivo) { vila.espera(q.vivo); const D = (x, z) => Math.hypot(x - q.p[0], z - q.p[2]) + (mesmoChao(x, z, q.p[0], q.p[2]) ? 0 : 99), r = trajeto(pos.x, pos.z, nvMago(), maisPerto(q.p[0], q.p[2], 1)[0]); let [x, z] = [pos.x, pos.z], f = null; if (r && D(x, z) > 21) for (const [a, b] of r) { const n = Math.ceil(Math.hypot(a - x, b - z)) || 1; for (let i = 1; i <= n && !f; i++) { const X = x + (a - x) * i / n, Z = z + (b - z) * i / n; if (D(X, Z) < 20) f = [X, Z]; } if (f) break; x = a; z = b; } if (f) iria(maisPerto(f[0], f[1], 1)[0]); } else iria(alcance(q).c); },
    caldo(cor) { caldoC.set(cor); if (!caldo.visible) { caldo.visible = true; caldo.material.color.set(0x7dff9a); } pede(); },
    respinga(cor, n = 18, p = [-2, 38, 52]) { const c = new THREE.Color(cor).getHex(), a = Math.random() * 99 | 0; for (let i = 0; i < n; i++) solta(p[0] + (hz(i, a) - .5) * 7, p[1], p[2] + (hz(i, a, 1) - .5) * 7, (hz(i, a, 2) - .5) * 18, 14 + hz(i, a, 3) * 20, (hz(i, a, 4) - .5) * 18, 1.3, 1.6, i % 4 ? c : 0xfff2b0, 26); pede(); },
    tela(p) { PV.set(...p).project(cam); return [(PV.x + 1) / 2 * W, (1 - PV.y) / 2 * H]; }, // ponto da casa em pixels da cena
    andar() { escolhido = nivel === 1 ? 2 : 1; pede(); return escolhido; },
    rotulo(s) { cv.setAttribute('aria-label', s); },
    mapa: () => ({ pisa, cheio, NIV, altura, GX, GZ, GN, DX: MX, DZ: MZ, alcances }),
    info: () => ({ guia: guia && guia.k, nv: nivel, solto, rota: rota.length, tri: R.info.render.triangles, chamadas: R.info.render.calls, atv, pos: { ...pos }, ab, avF, vila: !!vila, kv, outro: outro?.nome, vis: vis && [vis.nome, Math.round(vis.x), Math.round(vis.z)] })
  };
}

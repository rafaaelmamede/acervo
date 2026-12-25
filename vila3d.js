/* A vila em volta da Casa do Claude (three.js, no mesmo jeito do casa3d.js).
 * - Só é baixada na página Casa, depois que a casa já apareceu. O casa3d.js empresta a grade de cubinhos, os materiais e os caminhos (K).
 * - O terreno fica mais baixo que o da casa, ligado pelos degraus. Cada construção tem uma casca (paredes altas e telhado) que sobe quando o mago entra.
 * - registraVila(m) desenha os moradores; criaVila(K) monta tudo e cuida da rotina deles. Falas e trocas ficam no vila.js.
 */
import { registraNovos, criaArredores, ROTINA_NOVA, TRILHAS_NOVAS } from './arredores3d.js?v=92';

const CH = 15; // altura em que se pisa
export const CENTRO = [75, 248];
export const vilaR = (x, z) => { const a = Math.atan2(z - 265, x - 75); return Math.hypot((x - 75) / 166, (z - 265) / 106) / (1 - .04 + .035 * Math.sin(a * 5 + 2) + .03 * Math.sin(a * 8 + 1)); };

/* x0, z0, x1, z1: paredes de fora; porta: [centro, meia largura], sempre na frente; jan: [lado, posição], lado f, e ou d */
const CASAS = {
  ferraria: { x0: -36, z0: 196, x1: 16, z1: 236, H: 27, porta: [-10, 13], tipo: 'pedra', cores: [0x8a4a4a, 0x6d3f4c, 0x99604e, 0x4f3a4a], jan: [['e', 216], ['d', 216]] },
  taberna: { x0: 134, z0: 194, x1: 190, z1: 236, H: 29, porta: [161, 8], tipo: 'reboco', cores: [0xc96a34, 0xb9502f, 0xdb8a3f, 0x8f3f38], jan: [['f', 143], ['f', 180], ['d', 206], ['d', 224], ['e', 215]] },
  cabana: { x0: -58, z0: 268, x1: -14, z1: 306, H: 25, porta: [-36, 8], tipo: 'tora', cores: [0x5f8f4a, 0x4a7a45, 0x7aa352, 0x3d5f48], jan: [['f', -51], ['f', -21], ['e', 287], ['d', 287]] },
  guilda: { x0: 160, z0: 266, x1: 208, z1: 306, H: 31, porta: [184, 8], tipo: 'reboco', cores: [0x7a55b8, 0x5f4aa6, 0x9a6fc4, 0x46508f], jan: [['f', 168], ['f', 200], ['e', 286], ['d', 286]] },
  estufa: { x0: 2, z0: 316, x1: 42, z1: 344, H: 20, porta: [22, 7], tipo: 'vidro', jan: [] }
};
const TRILHAS = [[62, 156, 73, 226, 7], [60, 246, -10, 246, 6], [-10, 236, -10, 246, 8], [90, 246, 161, 246, 6], [161, 236, 161, 246, 6], [60, 262, -20, 316, 5], [-36, 306, -20, 316, 6], [92, 264, 172, 316, 5], [184, 306, 172, 316, 6], [75, 270, 60, 312, 5], [60, 312, 22, 350, 4], ...TRILHAS_NOVAS];

export function registraVila(m) {
  const { P, bola, vara, tubo, pupila, tom, pano, luz, hz, S, lerp } = m.FERR, PI2 = Math.PI * 2;
  const gente = (b, o) => { // w: largura do tronco; barra: roupa que alarga até os pés
    const w = o.w || 6.4, h = o.saia ? 7 : 12;
    b.pernas(h, w * .5, () => { vara([0, 0, 0], [0, 3 - h, 0], 2.5, 2.2, tom(o.perna)); tubo(1 - h, 5 - h, () => 2.8, tom(o.bota)); bola(0, 1 - h, 1.6, 2.9, 1.5, 4.2, tom(o.bota)); });
    b.corpo(() => { tubo(o.saia ? -4 : -1, o.saia ? 20 : 16, t => o.saia ? lerp(w * 1.5, w * .82, Math.min(1, t * 1.25)) : lerp(w, w * 1.08, t) + S(t * 3.14) * (o.pança || 0), pano(o.roupa), .8); o.tronco?.(w); });
    b.cabeca(o.saia ? 21 : 17, () => { bola(0, 7, 0, 7.4, 7.4, 6.8, tom(o.pele, .05)); for (const s of [-1, 1]) bola(s * 7.4, 6.6, 0, 1.1, 1.8, 1.4, tom(o.pele)); for (let x = -2; x <= 2; x++) P(x, 3 + (Math.abs(x) > 1 ? 1 : 0), 6.6, 0x7a3b34); P(0, 6, 7.4, luz(o.pele, .82)); P(0, 5, 7.6, luz(o.pele, .82)); o.cabeca?.(); });
    b.olhos([[-3, 7.6, 6], [3, 7.6, 6]], () => { pupila(0, 0, 1, 1.5, o.olho || 0x1a1216); P(-1, 1, 1, 0xffffff); });
    b.bracos(w + 2.6, o.saia ? 17 : 14, () => { vara([0, 0, 0], [0, -8, 0], o.br || 2.4, (o.br || 2.4) - .3, (x, y, z) => (y > (o.curta ?? -20) ? pano(o.manga || o.roupa) : tom(o.pele, .05))(x, y, z)); bola(0, -10, 0, 2.5, 2.4, 2.5, tom(o.luva || o.pele, .05)); }, o.pose || [[0, -.14], [-1.05, .16]]);
  };
  const avental = (w, y0, y1, c, l = .75) => { for (let y = y0; y <= y1; y++) for (let x = -Math.round(w * l); x <= w * l; x++) P(x, y, Math.sqrt(Math.max(0, 1 - (x / (w * 1.35)) ** 2)) * w * 1.02 + 1, (a, b, d) => pano(c)(a, b, d)); };
  m.acrescenta({
    bigorna(b) { // ferreiro enorme, careca, de barba ruiva
      gente(b, { w: 9, perna: 0x4a4350, bota: 0x33241d, roupa: 0xb9a58a, pele: 0xd99a72, br: 3.6, curta: -2, luva: 0x5a3a28, pança: 1.6, tronco(w) { avental(w, -3, 13, 0x6d4028); for (const s of [-1, 1]) for (let y = 12; y <= 17; y++) P(s * 5, y, 7, 0x4a2a1a); for (let x = -9; x <= 9; x++) P(x, 3, Math.sqrt(1 - (x / 12) ** 2) * 9 + 2, 0x3a2418); for (const x of [-4, 3]) { P(x, 5, 11, 0xc3ccd9); P(x, 6, 11, 0xc3ccd9); } },
        cabeca() { const R = (x, y, z) => luz(0xc4552a, .82 + hz(x, y >> 1, z) * .34); bola(0, 1, 2, 7.6, 6.4, 6.6, (x, y, z) => z > 4 && y > 3 ? null : y > 5 ? null : R(x, y, z)); vara([0, -2, 5], [0, -9, 6], 4, 1.6, R); for (const s of [-1, 1]) { vara([0, 4.4, 7.4], [s * 6, 3, 6.6], 1.5, .9, R); for (let k = 0; k < 4; k++) P(s * (2 + k), 11 + (k === 3 ? -1 : 0), 6.8, 0xa8431f); } } });
      b.naMao(1, () => { vara([0, -5, 0], [0, 11, 0], 1.1, 1.1, tom(0x8a5a34)); for (let x = -5; x <= 5; x++) for (let y = 10; y <= 15; y++) for (let z = -3; z <= 2; z++) P(x, y, z, tom(Math.abs(x) > 3 ? 0x9aa4b6 : 0x6d7688)); }, .4);
    },
    jacira(b) { // lenhadora de trança comprida e camisa xadrez
      const CAB = (x, y, z) => luz(0x1d1716, .85 + hz(x, y >> 2, z) * .5), X = (x, y, z) => luz((x + 40) % 5 < 2 !== (y + 40) % 5 < 2 ? 0x8f2a26 : (x + 40) % 5 < 2 ? 0x4a1c1f : 0xc4402f, .92 + hz(x, y, z) * .12);
      gente(b, { w: 6.6, perna: 0x4a6a9a, bota: 0x7a4a2a, roupa: 0xc4402f, manga: 0xb5382b, pele: 0xa8683f, br: 2.7, tronco(w) { tubo(-1, 16, t => lerp(w, w * 1.08, t) + .2, X, .82); for (const s of [-1, 1]) for (let y = 1; y <= 16; y++) for (let e = 0; e < 2; e++) P(s * 4 + e, y, 6.2, 0x5a3a24); tubo(0, 1, () => w + .6, tom(0x3a2418), .84); },
        cabeca() { bola(0, 9, -1.2, 8.2, 7.4, 7.4, (x, y, z) => z > 2 && y < 12 && Math.abs(x) < 7 ? null : z > 5 && y < 13 ? null : CAB(x, y, z)); for (let x = -8; x <= 8; x++) for (let e = 0; e < 2; e++) P(x, 11 + e, Math.sqrt(Math.max(0, 1 - (x / 8.8) ** 2)) * 8, 0xf0b03a); for (let k = 0; k < 9; k++) bola(6 + S(k * 1.4) * .6, 3 - k * 2.3, -1 + k * .5, 2.3 - k * .1, 1.7, 2.1, CAB); bola(6, -18, 3, 1.6, 1, 1.6, tom(0xc4402f)); } });
      b.naMao(1, () => { vara([0, -8, 0], [0, 17, 0], 1, 1, tom(0xa3683a)); for (let y = 11; y <= 17; y++) for (let x = 1; x <= 7 - Math.abs(y - 14) * .3; x++) for (let z = -1; z <= 0; z++) P(x, y + (x > 4 ? (y > 14 ? 1 : y < 14 ? -1 : 0) : 0), z, x > 5 ? 0xe2e8f0 : 0x8b95a8); }, .4);
    },
    fuba(b) { // cozinheiro redondo, de bigodão e chapéu alto
      gente(b, { w: 8, perna: 0x5b6478, bota: 0x2a2430, roupa: 0xf3eee2, pele: 0xefc09a, pança: 4.4, br: 2.7, tronco(w) { for (let y = 1; y <= 14; y++) for (const x of [-3, 3]) if (y % 4 < 2) P(x, y, 11 - Math.abs(y - 8) * .3, 0xd9a83a); tubo(15, 17, () => 6.6, tom(0xd9402f), .95); for (const s of [-1, 1]) vara([s, 14, 7], [s * 3, 11, 9], 1.2, .6, 0xd9402f); },
        cabeca() { const B = (x, y, z) => luz(0x4a2c1c, .85 + hz(x, y >> 1, z) * .35); for (const s of [-1, 1]) { vara([s, 4.6, 7.6], [s * 6, 4, 6.8], 1.6, 1, B); bola(s * 7.4, 5.8, 6, 1.4, 1.4, 1, B); bola(s * 5, 5, 5.4, 1.4, 1.2, 1, 0xf09a80); } bola(0, 6.4, 7.6, 1.8, 1.7, 1.6, tom(0xe8987a)); bola(0, 8, -2, 7.8, 6.6, 6.6, (x, y, z) => z > 1 ? null : B(x, y, z)); tubo(12, 17, () => 7, tom(0xf6f2e8), .95); for (let i = 0; i < 7; i++) { const a = i / 7 * PI2; bola(Math.cos(a) * 4.6, 20, S(a) * 4.4, 4.4, 4.2, 4.4, tom(0xfdfaf2, .08)); } bola(0, 22, 0, 5, 4, 5, tom(0xfdfaf2, .08)); } });
      b.naMao(1, () => { vara([0, -6, 0], [0, 11, 0], .9, .9, tom(0xb9834a)); bola(0, 14, 0, 2.8, 3.8, 1.5, tom(0xc9935a)); }, .4);
    },
    lia(b) { // aventureira de capuz verde, mapa na mão e espada nas costas
      const V = 0x3f7a55, CAB = (x, y, z) => luz(0xd9702a, .85 + hz(x, y >> 1, z) * .32);
      gente(b, { w: 6.2, perna: 0x6a5140, bota: 0x4a2f20, roupa: 0xe0d0ac, manga: 0xe0d0ac, luva: 0x6d4329, pele: 0xf0c4a0, olho: 0x2f6a4a, tronco(w) { tubo(3, 13, t => lerp(w, w * 1.05, t) + .5, (x, y, z) => z > 0 && Math.abs(x) < 2 ? null : tom(0x7a4a2c)(x, y, z), .86); tubo(1, 2, () => w + .8, tom(0x3a2418), .86); for (let k = 0; k < 12; k++) for (let e = 0; e < 2; e++) P(-5 + k * .9, 4 + k + e, 6, 0x9a6a3a); bola(5, 0, 4, 2.4, 2.4, 1.8, tom(0x9a6a3a)); vara([-8, 2, -8], [6, 22, -8], 1.3, 1.3, tom(0x3a2a3a)); vara([6, 22, -8], [9, 26, -8], 1, 1, tom(0xd9b45c)); vara([3, 24, -8], [9, 20, -8], .8, .8, tom(0xd9b45c)); },
        cabeca() { bola(0, 8, -.6, 8, 7.6, 7.4, (x, y, z) => z > 2 && y < 12 && Math.abs(x) < 7 - (y > 9 ? 1 : 0) ? null : CAB(x, y, z)); for (const s of [-1, 1]) vara([s * 7, 6, 3], [s * 7.4, -3, 4], 1.8, 1, CAB); for (const [x, y] of [[-4, 5], [-5, 6], [4, 5], [5, 6]]) P(x, y, 6, 0xc98a5c);
          bola(0, 9, -2.6, 9.4, 9.2, 8.6, (x, y, z) => z > 3 || (z > 0 && y < 4) ? null : pano(V)(x, y, z)); vara([0, 16, -6], [0, 11, -13], 3.4, .8, pano(V)); vara([7, 14, 1], [11, 22, -4], .9, .5, tom(0xd9402f)); } });
      const capa = b.solto('corpo', () => { for (let y = 0; y <= 21; y++) { const w = 6 + y * .26; for (let x = -w; x <= w; x++) for (let e = 0; e < 2; e++) P(x, -y, -e - S(x * .8) * .6 - y * .1, luz(V, .84 + S(x * .8) * .1 + hz(x, y >> 2) * .12)); } }, 0, 16, -5.5); b.extra = (t, a) => { capa.rotation.x = .08 + a * .3 + S(t * 2) * .04; };
      b.naMao(1, () => { for (let x = -6; x <= 6; x++) for (let y = 0; y <= 8; y++) P(x, y, 0, Math.abs(x) === 6 ? 0xb9955c : (x * 3 + y * 5) % 11 === 0 ? 0xb5402f : x + y === 4 || x + y === 5 && x > 0 ? 0x6f8f5a : 0xead7a8); }, .5);
    },
    nana(b) { // jardineira de cabelo branco e chapéu de palha florido
      gente(b, { saia: 1, w: 7, perna: 0x8a6a5a, bota: 0x6d8f3f, roupa: 0x5f9a6a, manga: 0xf3e8d2, pele: 0xe8bd9c, tronco(w) { avental(w, 0, 14, 0xf0d9a8, .7); for (const [x, y] of [[-3, 3], [2, 5], [4, 2]]) { P(x, y, 10, 0xe88fd0); P(x + 1, y, 10, 0xe88fd0); P(x, y + 1, 10, 0xf6e27a); } tubo(17, 19, () => 6.2, tom(0xf3e8d2)); },
        cabeca() { const B = (x, y, z) => luz(0xe9e6ea, .88 + hz(x, y >> 1, z) * .16); bola(0, 7.6, -1.6, 8, 7.4, 7.2, (x, y, z) => z > 1 && y < 13 ? null : B(x, y, z)); bola(0, 5, -8, 3.6, 3.4, 3, B); for (const s of [-1, 1]) for (let a = 0; a < 16; a++) P(s * 3 + Math.cos(a / 16 * PI2) * 2.6, 7.6 + S(a / 16 * PI2) * 2.6, 8, 0x8a6a2f); P(0, 8, 8, 0x8a6a2f); for (const s of [-1, 1]) bola(s * 5, 4.6, 5.2, 1.4, 1.2, 1, 0xf0a090);
          for (let x = -14; x <= 14; x++) for (let z = -14; z <= 14; z++) { const r = Math.hypot(x, z); if (r <= 13.6) for (let e = 0; e < 2; e++) P(x, 13 - (r / 13.6) ** 2 * 2 + e, z - 1, (a, y, c) => luz(0xe6c06a, .84 + ((r | 0) % 2) * .1 + hz(a, y, c) * .12)); } tubo(14, 19, t => 7.6 - t * 1.4, (x, y, z) => y < 16 ? 0x5f9a6a : luz(0xe6c06a, .88 + hz(x, y, z) * .16)); for (let i = 0; i < 9; i++) { const a = i / 9 * PI2; bola(Math.cos(a) * 8.4, 15.4, S(a) * 8.4 - 1, 1.6, 1.4, 1.6, [0xe88fd0, 0xf6e27a, 0xfffdf8][i % 3]); } } });
      b.naMao(1, () => { bola(0, 4, 0, 4, 4, 3.6, tom(0x7da7b8)); tubo(6, 9, () => 3.4, tom(0x6d95a8)); vara([3, 3, 0], [9, 9, 0], 1, .8, tom(0x6d95a8)); bola(10, 10, 0, 2, 1.4, 2, tom(0x9ac3d2)); vara([-3, 8, 0], [-6, 4, 0], .8, .8, 0x55788a); }, .5);
    },
    odete(b) { // mercadora de lenço roxo, brincos de argola e cesta de tecidos
      const L = pano(0x7a4aa8);
      gente(b, { saia: 1, w: 6.8, perna: 0x5a3a2a, bota: 0x3a2030, roupa: 0xd9733a, manga: 0xf0b45e, pele: 0x7a4a30, tronco(w) { for (let y = -4; y <= 4; y++) { const r = lerp(w * 1.5, w * 1.05, (y + 4) / 14); for (let a = 0; a < 80; a++) if ((a >> 2) % 2 === (y >> 1 & 1)) P(Math.cos(a / 80 * PI2) * r, y, S(a / 80 * PI2) * r * .8, y < 0 ? 0x5fb8a8 : 0xf6d35a); } tubo(7, 9, () => 7.2, tom(0x7a4aa8), .84); for (let a = 0; a < 26; a++) P(Math.cos(a / 26 * PI2) * 6, 18 - (S(a / 26 * PI2) > 0 ? S(a / 26 * PI2) * 3 : 0), S(a / 26 * PI2) * 6.4, a % 2 ? 0xf6d35a : 0x5fd0c0); },
        cabeca() { bola(0, 9.4, -1, 8.4, 7.4, 7.8, (x, y, z) => z > 2 && y < 12 ? null : z > -1 && y < 7 ? null : L(x, y, z)); for (let x = -8; x <= 8; x++) P(x, 12, Math.sqrt(Math.max(0, 1 - (x / 8.8) ** 2)) * 7.6 + .6, 0xf6d35a); bola(0, 18, -2, 4.6, 3.4, 4.4, L); vara([-2, 6, -8], [-5, -6, -9], 2.4, 1.2, L); for (const s of [-1, 1]) for (let a = 0; a < 12; a++) P(s * 8.6, 2 + Math.cos(a / 12 * PI2) * 2.4, S(a / 12 * PI2) * 2.4, 0xf4c84f); } });
      b.naMao(0, () => { for (let y = -2; y <= 4; y++) { const r = 5 + y * .4; for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) { const d = Math.hypot(x, z); if (d <= r && (d > r - 1.5 || y === -2)) P(x, y, z, (x + y + z & 1) ? 0xc98a45 : 0x9a6430); } } for (const [x, z, c] of [[-2, 1, 0xe88fd0], [2, -1, 0x5fd0c0], [1, 3, 0xf6e27a]]) vara([x, 2, z], [x, 7, z], 1.8, 1.8, tom(c)); }, .5);
    }
  }, { bigorna: 50, jacira: 48, fuba: 60, lia: 52, nana: 50, odete: 52 });
  registraNovos(m, { gente, avental });
}

export async function criaVila(K) {
  const { poe, caixa, bola, disco, vidro, em, telhado, mad, pedra, PEDRA, CHAO, palha, luz, mist, hz, ruido, VIGA, VIGA_E, TABUA, reboco, rebocoIn, chaoR } = K, S = Math.sin, PI = Math.PI;
  const lerp = (a, b, k) => a + (b - a) * k, lim = (v, a, b) => Math.max(a, Math.min(b, v)), OX = 98, OZ = -154;
  const seg = (x, z, [a, b, c, d]) => { const vx = c - a, vz = d - b, k = lim(((x - a) * vx + (z - b) * vz) / (vx * vx + vz * vz), 0, 1); return Math.hypot(x - a - vx * k, z - b - vz * k); };
  const naTrilha = (x, z) => Math.hypot(x - CENTRO[0], z - CENTRO[1]) < 27 + ruido(x * .2, z * .2) * 2 || TRILHAS.some(t => seg(x, z, t) < t[4] + ruido(x * .3, z * .3) * 1.6 - .8), naCasa = (x, z, f = 0) => Object.values(CASAS).some(b => x >= b.x0 - f && x <= b.x1 + f && z >= b.z0 - f && z <= b.z1 + f);
  const TRIGO = [98, 318, 150, 344], noTrigo = (x, z, f = 0) => x >= TRIGO[0] - f && x <= TRIGO[2] + f && z >= TRIGO[1] - f && z <= TRIGO[3] + f;

  /* ---------- paredes de uma construção, da altura v0 à v1 ---------- */
  const TORA = (x, y, z) => luz(0xa8703f, .72 + (y % 4 === 0 ? -.18 : (y % 4) * .1) + hz(x >> 2, y >> 2, z >> 2) * .14), PED2 = pedra(0x8b8496, 7);
  function paredes(b, v0, v1) {
    const { x0, z0, x1, z1, H } = b, vid = b.tipo === 'vidro', enche = b.tipo === 'pedra' ? PED2 : b.tipo === 'tora' ? TORA : reboco;
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      const e = x - x0, d = x1 - x, t = z - z0, f = z1 - z, n = Math.min(e, d, t, f); if (n > (vid ? 1 : 2)) continue; const lado = n === f ? 'f' : n === t ? 't' : n === e ? 'e' : 'd', dz = lado === 'f' || lado === 't', u = dz ? x : z, u0 = dz ? x0 : z0, L = dz ? x1 - x0 : z1 - z0, canto = (e < 3 || d < 3) && (t < 3 || f < 3);
      const passo = (L - 2) / Math.round(L / 14), post = canto || (u - u0) % passo < 2, por = lado === 'f' ? Math.abs(x - b.porta[0]) : 99, J = b.jan.find(j => j[0] === lado && Math.abs(u - j[1]) < 7);
      for (let v = v0; v <= v1; v++) {
        const y = CH + v; if (por <= b.porta[1] && v <= 20) continue; if (por <= b.porta[1] + 2 && v <= 22) { if (n < 2) poe(x, y, z, mad(TABUA, 1)); continue; }
        if (vid) { if (post || v < 2 || v === H || v === 11) poe(x, y, z, mad(0xe9e2d0, 1)); else if (!n) vidro(x, y, z); continue; }
        if (J && v > 8 && v < 21) { const a = Math.abs(u - J[1]), q = Math.hypot(a, Math.max(0, v - 15)); if (q < 5) { if (n === 1) { if (a < 1 || v === 14) poe(x, y, z, mad(VIGA, 1)); else vidro(x, y, z, true); } continue; } if (q < 6.8) { poe(x, y, z, mad(TABUA, 1)); continue; } }
        const viga = v < 2 || v > H - 3 || (b.tipo === 'reboco' && v === 13); poe(x, y, z, n === 2 ? (b.tipo === 'tora' ? TORA : rebocoIn) : (post || viga) && b.tipo !== 'tora' ? mad(b.tipo === 'pedra' ? VIGA_E : VIGA, viga && !post ? (dz ? 0 : 2) : 1) : canto ? mad(VIGA_E, 1) : enche);
      }
    }
  }
  function casca(b, i) { // paredes altas, empenas e telhado
    const { x0, z0, x1, z1, H } = b, c = (z0 + z1) / 2, m = (z1 - z0) / 2, base = CH + H; paredes(b, 8, H);
    if (b.tipo === 'vidro') { for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) { const y = base + (m - Math.abs(z - c)) * .8, q = (x - x0) % 10 < 1 || Math.abs(z - c) < 1; q ? poe(x, y, z, mad(0xe9e2d0)) : vidro(x, y, z); if ((x === x0 || x === x1)) for (let k = base; k < y; k++) vidro(x, k, z); } return; }
    for (const x of [x0, x0 + 1, x1 - 1, x1]) for (let z = z0; z <= z1; z++) for (let y = base, t = base + (m - Math.abs(z - c)) * (b.incl || .95) - 2; y <= t; y++) { const r = Math.hypot(z - c, y - base - 7); if (r < 3.4) vidro(x, y, z, true); else poe(x, y, z, r < 5 ? mad(TABUA) : Math.abs(z - c) < 1.5 || y > t - 3 ? mad(VIGA, 1) : b.tipo === 'pedra' ? PED2 : b.tipo === 'tora' ? TORA : reboco); }
    telhado({ ao: 0, c, meia: m, beiral: 6, a0: x0 - 5, a1: x1 + 5, base, incl: b.incl || .95, curva: b.curva || 3, dt: 40 + i * 17, tel: 6, grossa: 2, cores: b.cores });
  }
  const chamine = (x, z, y0, y1) => { caixa(x - 3, y0, z - 3, x + 3, y1, z + 3, PED2); caixa(x - 4, y1, z - 4, x + 4, y1 + 1, z + 4, PEDRA); caixa(x - 1, y1 + 2, z - 1, x + 1, y1 + 2, z + 1, 0x2a2430); };

  /* ---------- miudezas ---------- */
  const barril = (x, z, h = 9) => { for (let y = 0; y < h; y++) disco(x, CH + y, z, 3.4 + S(y / (h - 1) * PI) * .9, 1, y === 1 || y === h - 2 ? 0x6d7688 : (a, q, c) => luz(0x9a6038, .8 + hz(a, c) * .35)); }, caixote = (x, z, t = 7, y = CH) => caixa(x, y, z, x + t, y + t, z + t, (a, q, c) => luz(TABUA, (a - x) % t === 0 || (q - y) % t === 0 ? .72 : .92 + hz(a >> 1, q, c) * .14));
  const mesa = (x0, z0, x1, z1, h = 8) => { caixa(x0, CH + h - 1, z0, x1, CH + h, z1, mad(TABUA)); for (const x of [x0 + 1, x1 - 1]) for (const z of [z0 + 1, z1 - 1]) caixa(x, CH, z, x, CH + h - 2, z, mad(VIGA, 1)); }, banco = (x, z) => { disco(x, CH + 4, z, 2.6, 1, mad(TABUA)); caixa(x, CH, z, x, CH + 3, z, VIGA_E); };
  const poste = (x, z) => { caixa(x, CH, z, x, CH + 24, z, mad(VIGA_E, 1)); caixa(x - 1, CH, z - 1, x + 1, CH + 3, z + 1, PEDRA); caixa(x - 2, CH + 25, z - 2, x + 2, CH + 25, z + 2, VIGA_E); caixa(x - 1, CH + 26, z - 1, x + 1, CH + 29, z + 1, 0xffc457, true); caixa(x - 2, CH + 30, z - 2, x + 2, CH + 30, z + 2, VIGA_E); caixa(x - 1, CH + 31, z - 1, x + 1, CH + 31, z + 1, VIGA_E); };
  const cerca = (x0, z0, x1, z1) => { const n = Math.hypot(x1 - x0, z1 - z0); for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n), z = lerp(z0, z1, i / n); if (i % 7 === 0) caixa(x, CH, z, x + 1, CH + 9, z + 1, mad(VIGA, 1)); else for (const y of [3, 7]) poe(x, CH + y, z, mad(TABUA)); } };
  const arvore = (x, z, h, r, c1, c2, s) => { for (let y = 0; y < h; y++) disco(x + Math.round(S(y * .16 + s)), CH + y, z, Math.max(1.5, 3.2 - y * .08), 1, (a, b, c) => luz(0x6d4a38, .75 + hz(a, b >> 2, c) * .4)); for (let i = 0; i < 6; i++) { const a = i * 1.05 + s, q = i ? r * .6 : 0; bola(x + Math.round(Math.cos(a) * q), CH + h + Math.round(hz(i, s * 9) * r * .6), z + Math.round(S(a) * q), r * (.62 + hz(i, s * 7) * .3), (X, Y, Z) => hz(X, Y, Z) < .12 ? null : luz(mist(c1, c2, ruido(X * .22, Y * .22, Z * .22)), .74 + hz(X, Y, Z) * .28 + (Y - CH - h) * .012), .85); } };
  const pinho = (x, z, h, s) => { for (let y = 0; y < 8; y++) disco(x, CH + y, z, 2, 1, 0x5b3a2a); for (let y = 6; y < h; y++) { const k = (y - 6) / (h - 6), r = lerp(h * .3, .6, k) * (1 - ((y % 6) / 6) * .34); disco(x, CH + y, z, r, 1, (a, b, c) => hz(a, b, c + s) < .1 ? null : luz(mist(0x2f6a4a, 0x5f9a55, hz(a, b, c)), .78 + (y % 6) * .05)); } };
  const flores = (x, z, n, r, s) => { for (let i = 0; i < n; i++) { const a = hz(i, s) * 6.3, q = Math.sqrt(hz(i, s, 1)) * r, X = x + Math.cos(a) * q, Z = z + S(a) * q; poe(X, CH, Z, 0x4f8a3f); poe(X, CH + 1, Z, 0x5fae4a); poe(X, CH + 2, Z, [0xe88fd0, 0xf6e27a, 0xfffdf8, 0x9d7bff, 0xe0563a][Math.floor(hz(i, s, 2) * 5)]); } };

  /* ---------- peça de baixo: terreno, pisos, paredes baixas e móveis ---------- */
  function chao() {
    for (let z = 156; z < 375; z++) for (let x = -96; x < 246; x++) {
      const r = vilaR(x, z); if (r > 1 || chaoR(x, z) <= 1) continue; const f = 11 - Math.round((1 - r * r) * 9 + ruido(x * .15, z * .15) * 6 * (1 - r * .6)), n = ruido(x * .09, z * .09), g = ruido(x * .035 + 3, z * .035), cam = naTrilha(x, z), beira = r > .9;
      for (let y = Math.max(1, f); y <= 14; y++) poe(x, y, z, y >= 13 ? cam ? CHAO(x, 3, z) : luz(mist(mist(0xc58a30, 0x87753e, n > .55 ? .8 : n * .6), 0x6f8f3f, lim((g - .32) * 3.4, 0, .9)), .86 + hz(x, z) * .24) : luz(mist(0x5b4656, 0x7c6052, ruido(x * .16, y * .35, z * .16)), .8 + hz(x, y, z) * .22));
      if (!cam && !naCasa(x, z, 3) && !noTrigo(x, z, 2)) { const ch = hz(x, z, 3), moita = ruido(x * .06 + 40, z * .06) > .66; if (ch < (beira ? .5 : moita ? .26 : .025)) for (let k = 1, q = 1 + Math.floor(hz(x, z, 4) * (beira ? 4 : 3)); k <= q; k++) poe(x, 14 + k, z, g > .5 && !beira ? (a, b, c) => luz(0x7fa845, .8 + hz(c, a, b) * .35) : palha); }
    }
    for (let i = 0; i < 34; i++) { const x = -60 + hz(i, 11) * 270, z = 190 + hz(i, 12) * 150; if (vilaR(x, z) < .78) for (let y = 4, q = 2 + hz(i, 13) * 4; y > Math.max(1, 4 - q); y--) disco(Math.round(x), y, Math.round(z), Math.max(.5, y - 4 + q), 1, 0x5b4656); }
    const taco = c => (x, y, z) => luz(c, z % 5 === 0 || (x + Math.floor(z / 5) * 17) % 26 === 0 ? .56 : .82 + hz(Math.floor(z / 5), (x + 90) >> 4) * .26);
    const PISOS = { ferraria: (x, y, z) => luz(PED2(x, 3, z), .8), taberna: taco(0xa0683f), cabana: taco(0x8a6a4a), guilda: taco(0x7a5548), estufa: (x, y, z) => luz(0x6b4632, .8 + hz(x, z) * .3) };
    for (const k in CASAS) { const b = CASAS[k]; caixa(b.x0, 14, b.z0, b.x1, 14, b.z1, PISOS[k]); paredes(b, 0, 7); }
    const tapete = (cx, cz, a, b, c1, c2) => { for (let x = -a; x <= a; x++) for (let z = -b; z <= b; z++) { const q = Math.hypot(x / a, z / b); if (q <= 1) poe(cx + x, 14, cz + z, q > .86 ? c2 : q > .74 ? 0xe6c88f : (Math.abs(x) + Math.abs(z)) % 8 < 2 ? c2 : c1); } };

    // ferraria: forja acesa, bigorna no toco, tina de água e ferramentas penduradas
    caixa(-32, CH, 200, -16, CH + 10, 211, PED2); caixa(-29, CH + 8, 203, -19, CH + 10, 211, 0x2a2024); caixa(-28, CH + 10, 204, -20, CH + 11, 210, (x, y, z) => hz(x, z, 5) < .5 ? 0xff7a2a : 0xffc04a, true); caixa(-32, CH + 11, 199, -16, CH + 26, 202, PED2);
    disco(-6, CH, 215, 4.4, 6, (x, y, z) => luz(0x8a5a38, .8 + hz(x, y >> 2, z) * .3)); caixa(-10, CH + 6, 213, -2, CH + 7, 217, 0x59617a); caixa(-8, CH + 8, 214, -4, CH + 9, 216, 0x59617a); caixa(-12, CH + 10, 213, 0, CH + 12, 217, (x, y, z) => luz(0x7a849c, .9 + hz(x, y, z) * .2)); caixa(1, CH + 11, 214, 4, CH + 12, 216, 0x8b95ac);
    barril(9, 204); caixa(6, CH + 8, 201, 12, CH + 8, 207, 0x3f8fc0); caixa(-8, CH + 4, 199, 4, CH + 5, 201, mad(TABUA)); for (let i = 0; i < 4; i++) { caixa(-7 + i * 3, CH + 6, 200, -7 + i * 3, CH + 13, 200, mad(VIGA, 1)); caixa(-8 + i * 3, CH + 13, 199, -6 + i * 3, CH + 15, 201, 0x9aa4b6); } caixa(6, CH, 224, 12, CH + 5, 230, PEDRA); for (const [x, z] of [[7, 226], [10, 228], [9, 225]]) bola(x, CH + 7, z, 1.8, 0x5f8fd8);
    // taberna: balcão, fogão com panela, mesas e barris
    caixa(140, CH, 200, 166, CH + 9, 204, mad(0x9a5f38)); caixa(139, CH + 10, 199, 167, CH + 10, 205, mad(TABUA)); caixa(174, CH, 198, 186, CH + 9, 207, PED2); caixa(177, CH + 2, 207, 183, CH + 5, 207, 0xff9a3a, true); disco(180, CH + 10, 202, 4.6, 5, 0x4a5068); disco(180, CH + 14, 202, 3.6, 1, 0xf0a040, true); for (let i = 0; i < 4; i++) caixa(142 + i * 6, CH + 11, 202, 143 + i * 6, CH + 13 + i % 2, 203, [0xe0b04a, 0xf3e8d2, 0xb5402f, 0x5f9a6a][i]); bola(162, CH + 12, 202, 3, (x, y, z) => luz(0xd99a4a, .85 + hz(x, y, z) * .3), .6);
    for (const [x, z] of [[146, 222], [178, 222]]) { mesa(x - 7, z - 4, x + 7, z + 4); for (const [a, c] of [[-4, -8], [4, 8], [-4, 8]]) banco(x + a, z + c); disco(x - 3, CH + 9, z, 2, 1, 0xf3e8d2); poe(x - 3, CH + 10, z, 0xd9402f); caixa(x + 3, CH + 9, z - 1, x + 4, CH + 11, z, 0xc98a45); } barril(138, 210); barril(138, 219);
    // cabana: cama, lareira, mesa e tapete
    tapete(-36, 288, 12, 9, 0x8f3a30, 0x4a1c1f); caixa(-54, CH, 272, -42, CH + 5, 292, mad(VIGA_E)); caixa(-53, CH + 6, 274, -43, CH + 7, 291, (x, y, z) => luz((x + z) % 6 < 3 ? 0xb5402f : 0x7a2a26, .9 + hz(x, z) * .14)); caixa(-52, CH + 7, 273, -44, CH + 9, 277, 0xf6f1e6); caixa(-54, CH, 271, -42, CH + 11, 271, mad(VIGA, 1));
    caixa(-32, CH, 271, -20, CH + 14, 275, PED2); caixa(-29, CH, 274, -23, CH + 7, 275, 0x2a2024); caixa(-28, CH, 275, -24, CH + 2, 276, 0xff9a3a, true); mesa(-26, 290, -18, 298, 7); banco(-29, 294); disco(-22, CH + 8, 294, 2, 1, 0xd9b45c);
    // guilda: mesa do mapa, baú, estante de troféus e bandeiras
    tapete(184, 286, 17, 12, 0x46508f, 0xd9b45c); disco(184, CH + 7, 284, 9, 2, mad(TABUA)); disco(184, CH, 284, 2.4, 7, VIGA_E); for (let x = -6; x <= 6; x++) for (let z = -4; z <= 4; z++) poe(184 + x, CH + 9, 284 + z, Math.abs(x) === 6 ? 0xb9955c : ruido(x * .4 + 9, z * .4) > .55 ? 0x6fae9a : 0xead7a8); poe(187, CH + 10, 283, 0xd9402f); poe(187, CH + 11, 283, 0xd9402f);
    for (const [x, z] of [[172, 290], [196, 290], [184, 298]]) banco(x, z); caixa(164, CH, 270, 176, CH + 7, 276, (x, y, z) => luz(x % 6 === 0 ? 0xd9b45c : 0x8a4a2c, .9 + hz(x, y, z) * .16)); caixa(169, CH + 4, 277, 171, CH + 6, 277, 0xf4c84f); caixa(186, CH, 269, 204, CH + 17, 272, (x, y, z) => y % 6 === 3 || x === 186 || x === 204 ? mad(VIGA)(x, y, z) : z > 270 ? null : 0x4a2f20); for (let i = 0; i < 6; i++) bola(190 + (i % 3) * 6, CH + 6 + (i > 2 ? 6 : 0), 271, 1.8, [0xf4c84f, 0x9d7bff, 0x5fd0c0, 0xe0563a, 0xf6f1e6, 0x7fd68a][i]);
    // estufa: canteiros compridos
    for (const z of [322, 336]) { caixa(6, CH, z - 2, 38, CH + 3, z + 2, mad(TABUA)); caixa(7, CH + 3, z - 1, 37, CH + 3, z + 1, 0x4f3528); for (let i = 0; i < 8; i++) { const x = 9 + i * 4; caixa(x, CH + 4, z, x, CH + 7 + i % 3, z, 0x4f9a3f); bola(x, CH + 9 + i % 3, z, 1.8, [0xe88fd0, 0x7fe8d0, 0xf6e27a, 0x8a7bff, 0xe0563a][(i + z) % 5]); poe(x + 1, CH + 6, z, 0x79c25c); poe(x - 1, CH + 7, z, 0x79c25c); } }

    // praça: fonte, postes e a barraca da Odete
    for (let y = 0; y < 6; y++) for (let x = -12; x <= 12; x++) for (let z = -12; z <= 12; z++) { const q = Math.hypot(x, z); if (q <= 11.6 && (q > 9 || y === 0)) poe(CENTRO[0] + x, CH + y, CENTRO[1] + z, PEDRA); else if (q <= 9 && y === 4) poe(CENTRO[0] + x, CH + y, CENTRO[1] + z, luz(mist(0x2f7fb5, 0x7fd0e8, ruido(x * .3, z * .5)), .95)); }
    em(CENTRO[0], 0, CENTRO[1], () => { disco(0, CH, 0, 2.4, 12, PEDRA); disco(0, CH + 12, 0, y => 3 + y * 1.4, 3, PEDRA); disco(0, CH + 15, 0, 4.6, 1, 0x7fd0e8); disco(0, CH + 15, 0, 1.6, 5, PEDRA); bola(0, CH + 22, 0, 2.4, 0xf4c84f); });
    for (const [x, z] of POSTES) poste(x, z);
    em(112, 0, 258, () => { for (const x of [-12, 12]) for (const z of [-6, 6]) caixa(x, CH, z, x, CH + (z < 0 ? 28 : 23), z, mad(VIGA, 1)); caixa(-12, CH, 2, 12, CH + 7, 7, (x, y, z) => luz(x % 4 ? 0xb9834a : 0x8a5a34, .9 + hz(x, y, z) * .14)); caixa(-13, CH + 8, 1, 13, CH + 8, 8, mad(TABUA)); for (let x = -14; x <= 14; x++) for (let z = -9; z <= 11; z++) { const y = CH + 28 - (z + 9) * .32; poe(x, y, z, (x + 14) % 8 < 4 ? 0x7a4aa8 : 0xf6efdf); if (z === 11) for (let k = 1; k < 4 - (((x + 14) % 4) === 0 ? 1 : 0); k++) poe(x, y - k, z, (x + 14) % 8 < 4 ? 0x7a4aa8 : 0xf6efdf); }
      for (let i = 0; i < 5; i++) { const x = -10 + i * 5; caixa(x - 1, CH + 9, 3, x + 1, CH + 10 + i % 2, 6, [0xe0563a, 0x5fd0c0, 0xf6d35a, 0xe88fd0, 0x5f8fd8][i]); } });
    // portal no pé dos degraus
    for (const x of [47, 80]) { caixa(x - 2, CH, 174, x + 2, CH + 4, 178, PEDRA); caixa(x - 1, CH, 175, x + 1, CH + 34, 177, mad(VIGA, 1)); caixa(x - 1, CH + 20, 178, x + 1, CH + 23, 180, 0xffc457, true); } caixa(42, CH + 34, 175, 85, CH + 36, 177, mad(VIGA)); caixa(39, CH + 38, 175, 88, CH + 39, 177, mad(TABUA)); caixa(52, CH + 28, 176, 75, CH + 34, 176, mad(TABUA)); // letreiro VILA
    const LET = ['100010101000001110', '100010101000010001', '100010101000011111', '010100101000010001', '001000101111010001']; LET.forEach((l, j) => [...l].forEach((q, i) => q === '1' && poe(55 + i, CH + 33 - j, 177, 0x3a2418)));

    // lenha, minério, trigo, amoras e mel
    for (let l = 0; l < 4; l++) for (let i = 0; i < 5 - l; i++) for (let x = -10; x <= 4; x++) bola(x, CH + 2 + l * 4, 294 + i * 5 + l * 2.5, 2.2, (a, y, z) => a === -10 || a === 4 ? 0xe0b478 : luz(0x8a5a38, .75 + hz(a >> 1, y, z) * .4)); disco(-2, CH, 322, 4, 5, (x, y, z) => y > CH + 3 ? 0xe0b478 : luz(0x8a5a38, .75 + hz(x, y, z) * .35)); caixa(-2, CH + 5, 322, -2, CH + 13, 322, mad(VIGA, 1)); caixa(-4, CH + 5, 321, -1, CH + 8, 323, 0x9aa4b6);
    for (const [x, z, r] of [[-64, 246, 8], [-55, 252, 6], [-68, 256, 6]]) { bola(x, CH + 1, z, r, PED2, 1.1); for (let i = 0; i < 5; i++) { const a = i * 1.3 + x; bola(x + Math.cos(a) * r * .8, CH + 3 + i, z + S(a) * r * .8, 1.9, i % 2 ? 0x5f8fd8 : 0x8fc0ff); } }
    for (let z = TRIGO[1]; z <= TRIGO[3]; z++) for (let x = TRIGO[0]; x <= TRIGO[2]; x++) { if (vilaR(x, z) > .93) continue; poe(x, 14, z, luz(0x8a6038, .85 + hz(x, z) * .25)); if (z % 3 && hz(x, z, 7) < .8 && Math.abs(x - 124) > 4) { const h = 7 + Math.floor(hz(x, z, 8) * 5); for (let k = 0; k < Math.min(h, 5 + (hz(x, z, 9) < .5 ? 0 : 4)); k++) poe(x, CH + k, z, k > 4 ? luz(0xf4d069, .85 + hz(x, k, z) * .3) : luz(0xc99a3f, .8 + hz(x, k, z) * .3)); } }
    for (const [x, z] of [[124, 290], [134, 296], [130, 284]]) { bola(x, CH + 3, z, 6, (X, Y, Z) => hz(X, Y, Z) < .1 ? null : hz(Z, X, Y) < .1 ? 0x7a2a6a : luz(0x4f8a3f, .75 + hz(X, Y, Z) * .4), .9); }
    caixa(54, CH, 340, 55, CH + 6, 341, VIGA_E); caixa(61, CH, 340, 62, CH + 6, 341, VIGA_E); for (let y = 0; y < 12; y++) disco(58, CH + 7 + y, 340, 5.4 - Math.abs(y - 4) * .3 - y * .12, 1, (x, q, z) => luz(0xe6b04a, y % 3 === 0 ? .72 : .92 + hz(x, z) * .12)); caixa(57, CH + 9, 345, 59, CH + 10, 345, 0x3a2418);

    // cercas, barris, caixotes, árvores e flores
    cerca(96, 316, 116, 316); cerca(132, 316, 152, 316); cerca(-6, 312, -6, 330); barril(22, 240); barril(127, 240); caixote(24, 246); caixote(125, 224); caixote(126, 225, 5, CH + 8); barril(214, 296); caixote(-68, 300, 6);
    arvore(-72, 222, 19, 11, 0xd9792b, 0xf0b13a, 1.4); arvore(196, 344, 16, 9, 0xb8433a, 0xe58a3a, 2.6); arvore(40, 206, 15, 8, 0x5f8f3f, 0xa8b84a, 3.4); arvore(118, 196, 16, 8, 0xd9792b, 0xf4c84f, 5); arvore(164, 334, 16, 9, 0x5f8f3f, 0xc9b545, .6);
    for (const [x, z, h, s] of [[-72, 290, 34, 2], [-66, 316, 40, 3], [-52, 330, 32, 4], [-36, 340, 26, 5], [-80, 242, 26, 6], [-28, 184, 28, 7]]) if (vilaR(x, z) < .97) pinho(x, z, h, s);
    for (const [x, z, n, r, s] of [[50, 222, 30, 9, 1], [104, 222, 30, 9, 2], [48, 286, 36, 10, 3], [100, 290, 34, 9, 4], [66, 336, 40, 12, 5], [206, 318, 20, 7, 6], [150, 256, 24, 8, 7], [14, 262, 24, 8, 8], [88, 196, 24, 8, 9]]) flores(x, z, n, r, s);
    for (let i = 0; i < 18; i++) { const x = Math.round(-70 + hz(i, 71) * 290), z = Math.round(180 + hz(i, 72) * 170); if (vilaR(x, z) < .88 && chaoR(x, z) > 1 && !naCasa(x, z, 8) && !naTrilha(x, z) && !noTrigo(x, z, 5)) bola(x, 14, z, 1.6 + hz(i, 73) * 2, PEDRA, .7); }
  }
  const POSTES = [[44, 236], [106, 236], [48, 270], [98, 274], [10, 256], [140, 256], [-6, 284], [152, 290]];

  /* ---------- montagem, uma peça por vez para não travar a tela ---------- */
  const monta = (f, ox = OX, oz = OZ) => { K.zera(false, ox, oz); f(); const g = K.peca(K.malhas()); g.position.set(K.DX - ox, 0, K.DZ - oz); return g; };
  monta(chao); K.anota(); await K.respira();
  const cascas = []; let i = 0; for (const k in CASAS) { const b = CASAS[k]; cascas.push({ b, k: 0, g: monta(() => { casca(b, i++); if (k === 'ferraria') chamine(-24, 205, CH + 26, CH + 58); if (k === 'taberna') chamine(180, 203, CH + 28, CH + 62); if (k === 'cabana') chamine(-26, 274, CH + 24, CH + 50); if (k === 'guilda') { caixa(184, CH + 50, 286, 184, CH + 74, 286, mad(VIGA, 1)); for (let x = 1; x <= 14; x++) for (let y = 0; y < 9 - x * .3; y++) poe(184 + x, CH + 73 - y - Math.round(S(x * .5)), 286, x % 5 < 3 ? 0x7a55b8 : 0xf4c84f); } }) }); await K.respira(); }
  const festaG = monta(() => { const C = [0xe0563a, 0xf6d35a, 0x5fd0c0, 0xe88fd0, 0x8fb8ff], laço = (a, b) => { const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1])); for (let q = 0; q <= n; q++) { const k = q / n, x = lerp(a[0], b[0], k), z = lerp(a[1], b[1], k), y = CH + 25 - S(k * PI) * 5; poe(x, y, z, 0x3a2418); const c = Math.floor(q / 5); if (q % 5 && q % 5 < 4 && c % 2 === 0) for (let h = 1; h <= (q % 5 === 2 ? 5 : 3); h++) poe(x, y - h, z, C[c / 2 % 5]); if (q % 10 === 7) caixa(x, y - 2, z, x + 1, y - 1, z, 0xffe08a, true); } }; const P = POSTES; laço(P[0], P[1]); laço(P[1], P[3]); laço(P[3], P[2]); laço(P[2], P[0]); laço(P[0], P[3]); laço(P[1], P[2]); }); festaG.visible = false;
  const ARR = await criaArredores(K, { PED2, paredes, casca, chamine, barril, caixote, mesa, cerca, arvore, pinho, flores, poste, monta, lerp, lim }); cascas.push(...ARR.cascas);
  K.pronto();

  /* ---------- moradores: cada um tem os seus lugares [x, z, giro, o que faz] ---------- */
  const ROTINA = {
    bigorna: [[-6, 222, PI, 'bate'], [-20, 217, PI, 'bate'], [30, 254, .9, null], [-10, 246, .3, null]], jacira: [[-2, 330, PI, 'bate'], [-34, 296, .2, null], [-14, 288, .8, 'bate'], [48, 252, 1.2, null]],
    fuba: [[178, 212, PI, 'mexe'], [153, 210, 0, null], [161, 246, 0, null], [96, 240, -.9, null]], lia: [[184, 296, PI, null], [172, 312, -.4, null], [146, 270, -.8, null], [98, 254, -1, null]],
    nana: [[20, 329, 0, 'mexe'], [36, 329, PI, 'mexe'], [60, 330, .2, null], [52, 294, .6, 'mexe']], odete: [[110, 278, 0, null], [92, 262, -.7, null], [120, 279, .3, null], [82, 270, .2, null]], ...ROTINA_NOVA
  };
  const { monta: boneco, mexe, ALTURA } = K.cria, gente = Object.keys(ROTINA).map((nome, n) => { const g = boneco(nome, K.mat); g.scale.setScalar(.5); K.cena.add(g); const [x, z, giro] = ROTINA[nome][0], pe = K.sombraPe(); return { nome, g, pe, x, y: K.altura(x, z), z, giro, i: 0, ate: 25 + (n % 6) * 9, rota: [], p: [x, CH + 30, z], saudou: -99, perto: false, fase: n * 1.7 }; });
  let com = null, quemFala = null, relogio = 0; const pega = n => gente.find(q => q.nome === n);

  return {
    gente, CASAS, onde: n => pega(n).p, com(n) { com = n; quemFala = null; }, fala(q) { quemFala = q; }, get mago() { return quemFala === 'mago'; }, espera(n) { const q = pega(n); q.rota = []; q.ate = relogio + 25; },
    festa(b) { if (festaG.visible !== b) { festaG.visible = b; K.sombra(); } },
    enfeita: ARR.enfeita,
    anda(dt, t, { guiado, perto }) {
      ARR.anda(dt, t);
      relogio = t; const M = K.pos, f = k => K.calmo() ? 1 : 1 - Math.exp(-dt * k); let mexeu = false;
      for (const c of cascas) { const { b } = c, em = P => P.x > b.x0 - 1 && P.x < b.x1 + 1 && P.z > b.z0 - 1 && P.z < b.z1 + 3, d = em(M) || (com && em(pega(com))) ? 1 : 0; if (c.k !== d) { c.k = K.calmo() ? d : lim(c.k + Math.sign(d - c.k) * dt * 1.6, 0, 1); c.g.position.y = c.k * c.k * 90; c.g.visible = c.k < 1; mexeu = true; } }
      if (mexeu) K.sombra();
      for (const q of gente) {
        const S0 = ROTINA[q.nome][q.i], dx = M.x - q.x, dz = M.z - q.z, d = Math.hypot(dx, dz), junto = com === q.nome || (guiado && d < 32 && Math.abs(M.y - q.y) < 14); let anda = 0, alvo = S0[2], modo = S0[3];
        if (junto) { alvo = Math.atan2(dx, dz); modo = quemFala === q.nome ? 'fala' : null; if (!q.perto && t - q.saudou > 45 && !com) { q.saudou = t; perto?.(q); modo = 'acena'; } }
        else if (q.rota.length) { const [x, z] = q.rota[0], ax = x - q.x, az = z - q.z, m = Math.hypot(ax, az), v = 30 * dt; anda = 1; if (m > .3) alvo = Math.atan2(ax, az); if (m <= v) { q.x = x; q.z = z; q.rota.shift(); if (!q.rota.length) q.ate = t + 28 + hz(q.i, t | 0) * 30; } else { q.x += ax / m * v; q.z += az / m * v; } }
        else if (t > q.ate && !K.calmo()) { q.i = (q.i + 1) % ROTINA[q.nome].length; const [x, z] = ROTINA[q.nome][q.i], r = K.rota(q.x, q.z, x, z); q.rota = r || []; q.ate = t + 40; }
        q.perto = junto; let g = alvo - q.giro; g = Math.atan2(S(g), Math.cos(g)); q.giro += g * f(8); const acena = junto && t - q.saudou < 2.4 && !com;
        mexe(q.g, t + q.fase, anda, acena ? 'acena' : null); const U = q.g.userData, w = t * 5 + q.fase; if (!anda && modo === 'bate') { const k = (w * .22) % 1; U.bracos[1].rotation.x = k < .6 ? -1 - k * 2.4 : -2.4 + Math.min(1, (k - .6) / .12) * 1.7; if (k > .66 && q.bateu !== Math.floor(w * .22)) { q.bateu = Math.floor(w * .22); if (q.nome === 'bigorna') for (let i = 0; i < 5; i++) K.solta(q.x + S(q.giro) * 7, CH + 13, q.z + Math.cos(q.giro) * 7, (hz(i, q.bateu) - .5) * 24, 10 + hz(i, q.bateu, 1) * 14, (hz(i, q.bateu, 2) - .5) * 24, .5, .9, i % 2 ? 0xffd75e : 0xff8a2b, 60); } } else if (!anda && modo === 'mexe') U.bracos[1].rotation.set(-1.15 + S(w) * .2, 0, S(w * .8) * .35);
        if (modo === 'fala') { U.cabeca.rotation.x += S(t * 11) * .07; U.bracos[0].rotation.x -= .5 + S(t * 3) * .3; }
        if (q.rota.length || !q.pronto) { q.pronto = 1; q.y += (K.altura(q.x, q.z) - q.y) * (dt ? f(16) : 1); } q.g.position.set(q.x, q.y, q.z); q.g.rotation.y = q.giro; q.p[0] = q.x; q.p[1] = q.y + (ALTURA[q.nome] || 50) * .5 + 6; q.p[2] = q.z; q.pe.position.set(q.x, q.y + .12, q.z);
      }
      if (!K.calmo()) { const n = Math.floor(t * 30); for (const [x, y, z, s] of [[-24, CH + 60, 205, 1], [180, CH + 64, 203, 2], [-26, CH + 52, 274, 3]]) if (hz(n, s, 77) < .09) K.solta(x + S(n) * 1.5, y, z, 2 + hz(n, s) * 2, 6, hz(n, s, 3) * 2 - 1, 2.6, 2, 0x9a9ec4); if (hz(n, 78) < .3) { const a = hz(n, 79) * 6.3; K.solta(CENTRO[0] + Math.cos(a) * 2, CH + 17, CENTRO[1] + S(a) * 2, Math.cos(a) * 9, 5, S(a) * 9, .75, .9, 0xbfe8ff, 30); } if (hz(n, 80) < .06) K.solta(lerp(-40, 190, hz(n, 81)), CH + 5 + hz(n, 82) * 14, lerp(230, 340, hz(n, 83)), S(n) * 3, 2, Math.cos(n) * 3, 3, .9, 0xffd75e); }
    }
  };
}

/* Aventureiros que chegam à Casa com missões (bonecos em cubinhos, no mesmo jeito das criaturas).
 * registra(m) recebe o criaturas3d.js e acrescenta estes bonecos a ele; monta() e mexe() continuam os mesmos.
 */
export function registra(m) {
  const { P, bola, vara, tubo, pupila, tom, pano, luz, hz, S, NA_MAO, lerp } = m.FERR;
  // corpo de gente: pernas, tronco, cabeça, olhos e braços; cada um acrescenta a sua roupa
  const gente = (b, o) => {
    b.pernas(13, 3.6, () => { vara([0, 0, 0], [0, -9, 0], 2.4, 2.1, tom(o.perna)); tubo(-12, -6, () => 2.7, tom(o.bota)); bola(0, -12, 1.6, 2.7, 1.4, 4, tom(o.bota)); });
    b.corpo(() => { tubo(-1, 16, t => lerp(6.2, 6.8, t), pano(o.roupa), .74); o.tronco?.(); });
    b.cabeca(17, () => { bola(0, 7, 0, 7.4, 7.4, 6.8, tom(o.pele, .05)); o.cabeca?.(); });
    if (!o.semOlhos) b.olhos([[-3, 6.8, 6], [3, 6.8, 6]], () => { pupila(0, 0, 1, 1.5, 0x1a1216); P(-1, 1, 1, 0xffffff); });
    b.bracos(8.8, 14, () => { vara([0, 0, 0], [0, -8, 0], 2.3, 1.9, pano(o.manga || o.roupa)); bola(0, -10, 0, 2.3, 2.2, 2.3, tom(o.luva || o.pele, .05)); }, o.pose);
  };
  const boca = (y = 3, c = 0x7a3b34) => { for (let x = -2; x <= 2; x++) P(x, y + (Math.abs(x) > 1 ? 1 : 0), 6.6, c); };
  m.acrescenta({
    isolda(b) { // guerreira de armadura: cabelo preto cacheado com franja reta, coroa de estrelas vermelhas e gola de aço
      const ACO = 0x98a3b6, CLARO = 0xd3dbe3, ESC = 0x5a6480, NOITE = 0x2a3150, V = 0xe31818, VINHO = 0x7a1f26, PELE = 0xf8e2c8, CAB = 0x15171b;
      const chapa = (x, y, z) => { const h = hz(x >> 1, y >> 1, z >> 1); return luz(h < .16 ? CLARO : h > .84 ? ESC : ACO, .94 + hz(x, y, z) * .1); }; // aço em pinceladas quadradas
      const cacho = (cx, cy) => (x, y, z) => { const d = Math.hypot(x - cx, y - cy) + Math.atan2(y - cy, x - cx) * .5; return luz(((d % 3.1) + 3.1) % 3.1 < 1 ? 0x30241f : CAB, .9 + hz(x, y, z) * .25); }; // caracóis desenhados na cor
      const fio = (x, y, z) => luz(y > 15 && y < 18 && z > 4 && hz(x, 3) < .6 ? 0x2f5250 : hz(x, y >> 2, z) < .1 ? 0x262d30 : CAB, .9 + hz(x, y, z) * .2);
      gente(b, { perna: ACO, bota: ESC, roupa: ESC, manga: ACO, luva: NOITE, pele: PELE, semOlhos: true, pose: [[-.35, -.16], [-1.25, .42]],
        tronco() {
          tubo(3, 16, t => lerp(6.6, 7.8, t), chapa, .8); tubo(-1, 1, () => 7.2, tom(NOITE), .8); tubo(2, 2, () => 7, tom(VINHO), .8); for (let y = 3; y <= 12; y++) P(0, y, 6, ESC);
          for (const s of [-1, 1]) { bola(s * 9.4, 13, 0, 4.6, 4.2, 4.8, chapa); bola(s * 9.6, 16.4, -1, 2.4, 1.4, 3, tom(VINHO)); for (let y = 1; y <= 6; y++) for (let k = 0; k < 2; k++) P(s * 6 + k - .5, y, 6, y < 3 ? V : VINHO); // ombreira e tira vermelha
            for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) { const r = Math.hypot(x, y); if (r <= 3.3) for (let z = 5; z <= 7; z++) P(s * 6.4 + x, 9 + y, z, r > 2.6 ? CLARO : r > 1.6 ? ESC : r > .6 ? ACO : NOITE); } } // disco do peito
          for (let y = 14; y <= 18; y++) for (let x = -10; x <= 10; x++) for (let z = -10; z <= 10; z++) { const r = Math.hypot(x, z / .92), R = 8.8 - Math.abs(y - 16) * .35; if (r <= R && r > R - 2) P(x, y, z, y === 18 || y === 14 ? tom(CLARO) : y === 16 ? tom(NOITE) : chapa); } // gola em anel
        },
        cabeca() {
          const F = (x, y, c, f = 0) => P(x, y, Math.sqrt(Math.max(0, 1 - (x / 8.2) ** 2 - ((y - 8) / 8.8) ** 2)) * 7.8 + f, c);
          vara([0, -3, 0], [0, 1, 0], 3.4, 3.4, tom(0xe2ab7c)); bola(0, 8, 0, 8.2, 8.8, 7.8, (x, y, z) => luz(z > 0 && x > 5 ? 0xe8b080 : PELE, .98 + hz(x, y, z) * .04));
          bola(0, 11, -2, 9.6, 9.6, 9, (x, y, z) => z > 2 && y < 14 && Math.abs(x) < 9 ? null : fio(x, y, z)); bola(0, 4, -5, 8.6, 7, 4.6, fio); // cabelo
          for (let x = -8; x <= 8; x++) for (let y = 14 + (hz(x, 9) < .35 ? 1 : 0); y <= 17; y++) for (let e = 0; e < 2; e++) F(x, y, fio(x, y, 6), .8 + e); // franja reta
          for (const s of [-1, 1]) { for (let y = -1; y <= 14; y++) for (let k = 0; k < (y > 11 || y < 2 ? 2 : 1); k++) for (let z = 1; z <= 6; z++) P(s * (9 - k), y, z, fio); // mechas ao lado do rosto
            bola(s * 13, 8, -2, 6.6, 6.4, 6.4, cacho(s * 14, 8)); bola(s * 10.5, 2.5, -3, 5.4, 4.8, 5.4, cacho(s * 11, 3)); bola(s * 10, 14, -3, 5, 4.6, 5.4, cacho(s * 11, 14));
            vara([s * 17, 5, -1], [s * 21, 3.6, 0], 1.4, .5, CAB); vara([s * 18, 11, -2], [s * 21.5, 13, -2], 1.3, .5, CAB); vara([s * 14, 0, 0], [s * 17, -2.5, 1], 1.4, .5, CAB); }
          for (const s of [-1, 1]) for (const [u, y] of [[-3, 10], [-2, 10], [-2, 11], [-1, 11], [0, 11], [0, 12], [1, 12], [2, 12], [3, 13]]) F(s * (4 + u), y, CAB, 1); // sobrancelhas bravas
          F(1, 4, 0xc27a44, 1); F(1, 5, 0xdc9c68, .8); F(0, 4, 0xe8b98c, 1); for (let x = -2; x <= 2; x++) F(x, 2, 0x6d1014, .8); for (let x = -1; x <= 1; x++) F(x, 1, 0xb81a1a, .8);
        } });
      b.olhos([[-4, 7, 7], [4, 7, 7]], i => { const s = i ? 1 : -1, D = ['..kkkk', 'kwiiwk', '.wpiwk', '.wiiw.', '..ss..'], K = { k: 0x15171b, w: 0xffffff, i: 0x8ea3d0, p: 0x141a2a, s: 0xb98058 }; D.forEach((l, y) => [...l].forEach((c, u) => { if (K[c] !== undefined) for (let z = 0; z < 2; z++) P(s * (u - 2), 2 - y, z - (u > 3 ? 1 : 0), K[c]); })); });
      const coroa = b.solto('cabeca', () => { for (const [g, dim] of [[-32, 0], [32, 0], [-64, 0], [64, 0], [-98, 0], [98, 0], [-134, 1], [134, 1], [180, 1]]) { const a = g * Math.PI / 180, R = 13, cor = dim ? tom(0xe8564e) : tom(V, .08), L = Math.abs(g) === 32 ? 16 : 12;
        for (let k = -7; k <= L; k++) { const q = 1 - Math.abs(k) / (k < 0 ? 7.5 : L + .5), w = 2.6 * q ** 2.6; for (let u = -3; u <= 3; u++) if (Math.abs(u) <= w || (!k && Math.abs(u) <= 3)) for (let e = 0; e < (Math.abs(k) < 4 ? 2 : 1); e++) P(S(a) * (R - e) + Math.cos(a) * u, k, Math.cos(a) * (R - e) - S(a) * u, cor); } } }, 0, 18, -1);
      coroa.parent.position.y = 20; b.extra = t => { coroa.position.y = 18 + S(t * 1.6) * .8; }; // a coroa flutua
      b.naMao(1, () => { for (let y = 3; y <= 27; y++) for (let x = -1; x <= 1; x++) if (y < 26 || !x) P(x, y, 0, luz(x ? 0xb7c1d0 : 0xeef3fa, .96 + hz(x, y) * .08)); for (let x = -4; x <= 4; x++) P(x, 2, 0, V); P(0, 3, 1, V); P(0, 1, 1, V); vara([0, -3, 0], [0, 1, 0], .9, .9, NOITE); });
      b.solto('corpo', () => { for (let x = -6; x <= 6; x++) for (let y = -9; y <= 7; y++) if (Math.abs(x) <= 6 - Math.max(0, -y - 2) * .8) for (let z = 0; z < 2; z++) { const u = Math.abs(x), k = Math.abs(y), e = Math.abs(x) >= 5.4 - Math.max(0, -y - 2) * .8 || y === 7; P(x, y, z, e ? tom(CLARO) : u <= 2.4 * Math.max(0, 1 - k / 6.5) ** 2.2 || (!k && u < 5) ? V : tom(NOITE)); } }, -12, 7, 5); // escudo com a estrela da coroa
    },
    vega(b) { // astronauta veterano: cabelo e barba brancos, macacão laranja, luvas pretas e capacete de vidro
      const O = 0xe8692a, OS = 0xbd4c1d, K = 0x2b2c33, KC = 0x4b4e59, PR = 0xc4c9d2, PELE = 0xe2a888, RUGA = 0xb97359, OLIVA = 0x55542f, AM = 0xf0b03a;
      const lona = (x, y, z) => luz(hz(x >> 1, (y + x) >> 2, z >> 1) < .17 ? OS : O, .93 + hz(x, y, z) * .12), pelo = (x, y, z) => luz(hz(x, y >> 2, z >> 1) < .24 ? 0xc9c5bd : 0xf4f2ed, .95 + hz(x, y, z) * .07);
      b.pernas(13, 4.4, () => { vara([0, 0, 0], [0, -8, 0], 3.7, 3.3, lona); tubo(-12, -8, () => 3.4, tom(K)); bola(0, -12, 1.8, 3.4, 1.5, 4.8, tom(K)); });
      b.corpo(() => {
        const R = y => lerp(7.8, 9.4, (y + 2) / 18), F = (x, y, c, f = 1) => P(x, y, Math.sqrt(Math.max(0, R(y) ** 2 - x * x)) * .8 + f, c);
        tubo(-2, 16, t => lerp(7.8, 9.4, t), lona, .8); for (let y = -2; y <= 13; y++) F(0, y, y % 2 ? PR : 0x8b909c, .6); // zíper
        tubo(1, 2, y => 8.8, tom(K), .84); for (let x = -2; x <= 2; x++) for (let y = 0; y <= 3; y++) F(x, y, Math.abs(x) === 2 || y === 0 || y === 3 ? PR : K, 1.4); // cinto
        for (let y = 7; y <= 15; y++) for (let x = -6; x <= -4; x++) F(x, y, y === 12 || y === 10 ? PR : K); for (let x = 3; x <= 7; x++) for (let y = 7; y <= 11; y++) F(x, y, y === 9 ? 0x8a7d62 : 0xbfb193); // correia e bolso
        tubo(13, 17, () => 7, pano(OLIVA), .9); // lenço
        for (let y = 15; y <= 17; y++) for (let x = -13; x <= 13; x++) for (let z = -13; z <= 13; z++) { const r = Math.hypot(x, z); if (r <= 11.3 && r > 9.2) P(x, y, z, y === 17 ? tom(KC) : z > 0 && y === 16 && x > 2 && x < 6 ? AM : y === 15 && (x * 3 + z * 5) % 11 === 0 ? PR : tom(K)); } // aro do capacete
        for (let x = -7; x <= 7; x++) for (let y = 0; y <= 14; y++) for (let z = -14; z <= -7; z++) if (Math.abs(x) + Math.abs(y - 7) < 13) P(x, y, z, y > 11 ? tom(KC) : Math.abs(x) === 4 ? tom(PR) : tom(0x5d606c));
        for (let k = 0; k < 14; k++) { const g = k / 13 * 2.5; vara([-12 * Math.cos(g * .72), 16 + S(g * .72) * 17, -7], [-12 * Math.cos((g + .2) * .72), 16 + S((g + .2) * .72) * 17, -8], 1.2, 1.2, k % 4 ? tom(KC) : tom(K)); } // mangueira por trás do vidro
      });
      b.cabeca(18, () => {
        const F = (x, y, c, f = .8) => P(x, y, Math.sqrt(Math.max(0, 1 - (x / 7.6) ** 2 - ((y - 8) / 8.4) ** 2)) * 7 + f, c);
        vara([0, -4, 0], [0, 1, 0], 3.6, 3.6, tom(PELE)); bola(0, 8, 0, 7.6, 8.4, 7, tom(PELE, .06)); for (const s of [-1, 1]) bola(s * 7.8, 7.6, -.4, 1.2, 2.2, 1.6, tom(0xd59a7a));
        bola(0, 11, -1.6, 8.6, 7.6, 7.8, (x, y, z) => z > 1 && y < 13 && Math.abs(x) < 8 ? null : pelo(x, y, z)); // cabelo curto e desarrumado
        for (let k = 0; k < 26; k++) { const a = k * 2.4, h = 12 + hz(k, 1) * 6, r = 7.6 - Math.max(0, h - 13) * .9; vara([S(a) * r, h, Math.cos(a) * r - 1.5], [S(a) * (r + 1.2), h + 1 - hz(k, 2) * 2, Math.cos(a) * (r + 1.2) - 1.5], 1.2, .5, pelo); }
        for (let x = -5; x <= 5; x++) for (let y = 14; y >= 13 - hz(x, 7) * 2.4; y--) F(x, y, pelo, 1.2);
        bola(0, 2.6, .8, 7.6, 5.4, 7.2, (x, y, z) => z > 2 && y > 4 && Math.abs(x) < 5 ? null : pelo(x, y, z)); for (const s of [-1, 1]) for (let y = 4; y <= 8; y++) F(s * 6.4, y, pelo, 1); // barba e costeletas
        for (let x = -4; x <= 4; x++) F(x, 5 - (Math.abs(x) > 2 ? 1 : 0), pelo, 1.6); for (let x = -1; x <= 1; x++) F(x, 3, 0x7a4238, 2); // bigode e boca
        bola(0, 6.8, 7.4, 1.5, 1.7, 1.4, tom(0xd48c70)); for (const s of [-1, 1]) { for (let u = 0; u <= 4; u++) for (let e = 0; e < 2; e++) F(s * (1.5 + u), 10 + u * .5 + e, 0xe4e0d8, 1.4); F(s * 5, 7, RUGA); F(s * 4, 6, RUGA); } for (const x of [-3, -2, -1, 1, 2, 3]) F(x, 12, RUGA); P(0, 10, 8, RUGA);
      });
      b.olhos([[-3.2, 8.6, 6.6], [3.2, 8.6, 6.6]], () => { for (let x = -1; x <= 1; x++) P(x, 0, 1, x ? 0xf4efe8 : 0x3f6a86); for (let x = -1; x <= 1; x++) P(x, -1, 1, RUGA); });
      b.bracos(11.4, 12.5, () => { bola(0, 0, 0, 4.6, 4.4, 4.6, lona); vara([0, -1, 0], [0, -6, 0], 4.1, 3.6, lona); for (const s of [-1, 1]) for (let y = -4; y <= 1; y++) for (let z = -2; z <= 2; z++) P(s * 5, y, z, !z && y === -1 ? AM : tom(K)); // emblema
        tubo(-10, -7, t => lerp(3.6, 4.4, t), tom(KC)); tubo(-7, -7, () => 4.6, tom(K)); bola(0, -11.6, .4, 3.1, 2.8, 3.1, tom(K)); vara([0, -11, 2], [0, -13, 3.4], 1.3, 1, tom(K)); }, [[-.12, -.16], [-.35, .16]]);
      const vidro = b.solto('cabeca', () => { for (let x = -13; x <= 13; x++) for (let y = -9; y <= 13; y++) for (let z = -13; z <= 13; z++) { const q = Math.hypot(x, y, z); if (q <= 11.8 && q > 10.7) P(x, y, z, 0xdcefff); } }, 0, 8.4, 0), m0 = vidro.children[0]; m0.material = m0.material.clone(); Object.assign(m0.material, { transparent: true, opacity: .07, depthWrite: false }); m0.material.emissive.set(0x9fc4e6); m0.renderOrder = 3;
      b.solto('cabeca', () => { for (let a = 0; a <= 9; a++) for (let e = 0; e < 2; e++) { const g = .5 + a * .075, h = .72 + e * .09; P(Math.cos(h) * S(g) * 11.6, S(h) * 11.6, Math.cos(h) * Math.cos(g) * 11.6, 0xffffff); } for (const [x, y] of [[-7, 7], [-8, 6]]) P(x, y, Math.sqrt(135 - x * x - y * y), 0xffffff); }, 0, 8.4, 0); // brilhos no vidro
      b.extra = () => { vidro.parent.rotation.x -= .2; }; // olha para cima: a câmera da casa fica no alto
    },
    barto(b) { // inventor a vapor
      const C = 0x6b4226, COBRE = 0xc77b3f, LATAO = 0xd9a441, BIG = 0xd8d0c2;
      gente(b, { perna: 0x4a4038, bota: 0x33241b, roupa: C, manga: 0xe9dcc0, luva: COBRE, pele: 0xeab48c, pose: [[-.2, -.15], NA_MAO],
        tronco() { tubo(9, 16, () => 7.1, (x, y, z) => z > 2 && Math.abs(x) < 2.6 ? tom(0xf3e8d2)(x, y, z) : tom(0x7d4f2d)(x, y, z), .78); for (const y of [4, 7, 10]) P(3, y, 5, LATAO); for (let x = -7; x <= 7; x++) P(x, 2, 5 - Math.abs(x) * .3, LATAO); bola(-4, 4, 5, 1.8, 1.8, .8, tom(LATAO)); for (let y = 2; y <= 15; y++) for (const x of [-3, 3]) bola(x, y, -7, 2.2, 1, 2.2, tom(y > 12 ? COBRE : LATAO)); },
        cabeca() { for (const s of [-1, 1]) vara([s, 3, 7], [s * 7, 5, 5.6], 1.5, .8, tom(BIG)); bola(0, 5, 7.2, 1.6, 1.5, 1.5, tom(0xdd9a72)); for (let x = -11; x <= 11; x++) for (let z = -10; z <= 10; z++) if (Math.hypot(x / 11, z / 10) <= 1) P(x, 12, z, tom(0x3a2a20)); tubo(13, 24, t => 6.6 + t * .9, (x, y, z) => y < 16 ? tom(COBRE)(x, y, z) : tom(0x3a2a20)(x, y, z)); for (const s of [-1, 1]) { for (let a = 0; a < 24; a++) P(s * 3.6 + Math.cos(a / 3.8) * 3, 15.5 + S(a / 3.8) * 3, 8.4, LATAO); bola(s * 3.6, 15.5, 7.6, 2.2, 2.2, .9, tom(0x7fd0e8)); } vara([5, 24, -2], [5, 30, -2], 1.2, 1.4, tom(COBRE)); } });
      b.naMao(1, () => { vara([0, -6, 0], [0, 12, 0], 1.1, 1.1, tom(0x9aa3b4)); for (const s of [-1, 1]) vara([s * 1.2, 12, 0], [s * 3.4, 18, 0], 1.3, 1.1, tom(0xb9c3d2)); });
      const roda = b.solto('corpo', () => { for (let a = 0; a < 40; a++) for (let r = 3; r <= 5; r++) if (r < 5 || a % 5 < 2) P(Math.cos(a / 40 * 6.283) * r, S(a / 40 * 6.283) * r, 0, tom(LATAO)); }, 0, 9, -10); b.extra = t => { roda.rotation.z = t * 1.6; };
    },
    mare(b) { // capitã pirata
      const A = 0x23496b, O = 0xe6b64e, V = 0xb5302f, CAB = 0x1f1a22;
      gente(b, { perna: 0xe6dcc6, bota: 0x3a2a24, roupa: 0xf3ead8, manga: A, pele: 0xb87850, pose: [[-.1, -.2], [-.2, .45]],
        tronco() { tubo(-5, 16, t => lerp(8.6, 7.3, t), (x, y, z) => z > 1 && Math.abs(x) < 3 ? null : luz(A, .86 + hz(x, y >> 1, z) * .22), .82); tubo(1, 4, () => 6.9, tom(V), .8); for (const s of [-1, 1]) for (const y of [7, 10, 13]) P(s * 4, y, 6, O); bola(0, 2.5, 5.6, 1.8, 1.6, .9, tom(O)); for (const s of [-1, 1]) bola(s * 8, 15, 0, 3, 1.6, 3.2, tom(O)); },
        cabeca() { boca(3, 0x8a2f2a); for (let x = -6; x <= -1; x++) for (let y = 5; y <= 8; y++) P(x, y, 7, 0x17141c); for (let x = -7; x <= 7; x++) P(x, 9 - x * .12, 6.6 - Math.abs(x) * .25, 0x17141c); for (const s of [-1, 1]) vara([s * 6, 8, -2], [s * 8, -7, 0], 2.6, 1.6, tom(CAB, .3)); bola(0, 6, -4, 6.6, 8, 4, tom(CAB, .3)); for (let x = -13; x <= 13; x++) for (let y = 0; y <= 8; y++) { const q = 8 - (Math.abs(x) / 13) ** 2 * 7; if (y <= q) for (let z = 0; z < 2; z++) { P(x, 12 + y, 5 - Math.abs(x) * .3 + z, y > q - 1 ? O : tom(0x2a2430)); P(x, 12 + y * .8, -6 + Math.abs(x) * .3 - z, tom(0x2a2430)); } } tubo(11, 17, () => 7, tom(0x2a2430)); bola(0, 16, 7, 2, 1.8, .9, 0xf3ead8); vara([7, 16, 2], [13, 26, -4], 1.6, .8, tom(V, .25)); } });
      const pap = b.solto('corpo', () => { bola(0, 3, 0, 2.6, 3.4, 2.6, tom(0x3fae5a)); bola(0, 7, .6, 2.2, 2, 2.2, tom(0x3fae5a)); bola(0, 6.6, 3, 1, 1, 1.2, O); for (const s of [-1, 1]) P(s * 2, 8, 1.6, 0x17141c); vara([0, 1, -2], [0, -5, -4], 1.3, .8, tom(V)); }, 9, 16, 0); b.extra = t => { pap.rotation.z = S(t * 2.6) * .14; pap.position.y = 16 + Math.abs(S(t * 2.6)) * .7; };
    },
    nilo(b) { // explorador de ruínas
      const K = 0xc9a66b, CH = 0x8a5a34;
      gente(b, { perna: 0x9a7b50, bota: 0x5a3a22, roupa: K, pele: 0x7a4c32, pose: [[-.15, -.15], [-1.1, .12]],
        tronco() { for (let y = 0; y <= 15; y++) { const x = 5 - y * .7; for (let e = -1; e <= 1; e++) P(x + e, y, 5.4, tom(0x6b4226)); } tubo(1, 2, () => 6.9, tom(0x5a3a22), .8); tubo(14, 17, t => 6.6 - t, tom(0xc4552f), .85); for (let x = -7; x <= 7; x++) for (let y = 0; y <= 15; y++) for (let z = -11; z <= -5; z++) P(x, y, z, y === 11 || Math.abs(x) === 4 ? 0x5a3a22 : tom(0x7a6a3e)); for (let x = -8; x <= 8; x++) bola(x, 18, -8, 1, 2.2, 2.2, tom(0xb5503c)); },
        cabeca() { boca(); for (let x = -5; x <= 5; x++) P(x, 1, 6 - Math.abs(x) * .2, 0x2a1b18); for (let x = -13; x <= 13; x++) for (let z = -12; z <= 12; z++) if (Math.hypot(x / 13, z / 12) <= 1) P(x, 12 + (Math.abs(x) / 13) ** 2 * 2.4, z, tom(CH)); tubo(13, 20, t => 7.4 - t * 1.6, (x, y, z) => y < 15 ? 0x3a2418 : y > 18 && Math.abs(x) < 1.6 ? null : tom(CH)(x, y, z), .9); } });
      b.naMao(1, () => { vara([0, 0, 0], [0, 3, 0], .7, .7, 0x3a3f4e); for (const y of [-9, 0]) bola(0, y, 0, 3, 1, 3, 0x3a3f4e); tubo(-8, -1, () => 2.2, (x, y, z) => luz(0xffd070, 1 + hz(x, y, z) * .1)); for (const [x, z] of [[-3, 0], [3, 0], [0, 3], [0, -3]]) for (let y = -8; y < 0; y++) P(x, y, z, 0x3a3f4e); }, 2.0);
    },
    pix(b) { // robô explorador a corda: capacete com lanterna, um olho de engrenagem, manopla de latão e mochila enorme
      const LAT = 0xd2a03c, LE = 0x8f6420, CAP = 0x7c606b, CE = 0x59434d, VM = 0x9c3a28, VE = 0x6b2419, CO = 0x3d2519, CC = 0x8a5a34, CREME = 0xd9ccb0, PG = 0xb09a70, AC = 0x8f939c, Z = 0x35c8f5, ZE = 0x1268b8;
      const latao = (x, y, z) => luz(hz(x >> 1, y >> 1, z >> 1) < .14 ? 0xf0cc6c : LAT, .9 + hz(x, y, z) * .16), disco = (cx, cy, z0, z1, r, cor) => { for (let x = -Math.ceil(r); x <= r; x++) for (let y = -Math.ceil(r); y <= r; y++) if (Math.hypot(x, y) <= r) for (let z = z0; z <= z1; z++) P(cx + x, cy + y, z, typeof cor === 'function' ? cor(x, y, z) : cor); };
      b.pernas(9, 4.2, () => { vara([0, 0, 0], [0, -5, 0], 1.9, 1.9, tom(CO)); bola(0, -1.6, 0, 3.7, 3.5, 4, (x, y, z) => luz((x + y + 40) % 3 && (x - y + 40) % 3 ? VM : VE, .92 + hz(x, y, z) * .14)); bola(0, -7.2, 1.8, 3.2, 2.4, 5, (x, y, z) => y < -9 ? null : z > 3 ? latao(x, y, z) : tom(CO)(x, y, z)); for (let x = -2; x <= 2; x++) P(x, -5, 4, LAT); });
      b.corpo(() => {
        tubo(-1, 12, t => lerp(6.4, 5.8, t), pano(CREME), .86); tubo(2, 4, () => 6.8, tom(CE), .88); for (let x = -2; x <= 3; x++) for (let y = 1; y <= 5; y++) P(x, y, 6.4, x === -2 || x === 3 || y === 1 || y === 5 ? latao : CE); // cinto
        for (let k = 0; k <= 8; k++) for (let e = 0; e < 2; e++) P(5 - k, 6 + k * .6 + e, 5.4, tom(CE)); disco(4, 7, 6, 6, 1.5, latao); disco(-4, 8, 5, 5, 1.2, latao);
        for (let x = -14; x <= 14; x++) for (let y = -4; y <= 16; y++) for (let z = -18; z <= -6; z++) { const c = Math.max(0, Math.abs(x) - 11) + Math.max(0, Math.abs(y - 6) - 7) + Math.max(0, Math.abs(z + 12) - 4); if (c <= 4) P(x, y, z, y < 1 && Math.abs(x) > 8 ? tom(CC) : Math.abs(Math.abs(x) - 7) < 1.5 ? tom(0x6a4430) : y === 9 ? tom(0x2a1810) : tom(CO)); } // mochila
        for (const s of [-1, 1]) disco(s * 7, 6, -5, -5, 1.6, latao);
        for (let x = -21; x <= 21; x++) for (let y = -5; y <= 5; y++) for (let z = -5; z <= 5; z++) { const r = Math.hypot(y, z); if (r <= 4.7 && Math.abs(x) <= 21 - hz(7, y, z) * 3) P(x, 21 + y, -12 + z, Math.abs(x) > 17 && ((r + Math.atan2(y, z) * .35) % 2 + 2) % 2 < .8 ? 0x6e5c3e : Math.abs(Math.abs(x) - 9) < 1.5 ? tom(CO) : tom(PG, .2)); } // mapa enrolado
        vara([-16.5, -3, -12], [-16.5, 17, -12], 1.2, 1.2, tom(CC)); for (let k = -9; k <= 9; k++) vara([-16.5, 18 - k * k * .035, -12 + k], [-16.5, 18 - k * k * .035, -12 + k], 1.9 - Math.abs(k) * .13, 1.9 - Math.abs(k) * .13, tom(AC)); // picareta
      });
      b.cabeca(13, () => {
        bola(0, 6, 0, 7.8, 7.4, 7.2, tom(0x2b1b15)); for (const s of [-1, 1]) for (let a = 0; a < 40; a++) for (let r = 0; r <= 4; r++) if (r < 4 || a % 5 < 3) P(s * 8.4, 7 + S(a / 6.37) * r, Math.cos(a / 6.37) * r, r < 2 ? LE : tom(0x5e4026)); // engrenagens dos lados
        tubo(-3, 3, t => lerp(9.6, 8.6, t), (x, y, z) => z > 3 && y > -2 && y < 2 && (x + 30) % 3 === 0 ? 0x2a100c : y > 1 ? tom(0xb84a34)(x, y, z) : tom(VM)(x, y, z), .96); tubo(-4, -4, () => 9.8, tom(VE), .96); for (const s of [-1, 1]) P(s * 7, 2, 6, LAT); // gola vermelha com frestas
        for (let a = 0; a < 90; a++) { const g = a / 90 * 6.2832; for (let r = 4; r <= (a % 9 < 5 ? 6.5 : 5.5); r += .5) for (let z = 7; z <= 9; z++) P(1.5 + Math.cos(g) * r, 7.4 + S(g) * r, z, r > 5.5 ? LE : latao); } // aro do olho
        for (let x = -15; x <= 15; x++) for (let z = -15; z <= 15; z++) { const r = Math.hypot(x, z * 1.02); if (r <= 13) for (let e = 0; e < 2; e++) P(x, 14 - (r / 13) ** 2 * 1.4 + e, z, r > 11.9 ? tom(CE) : tom(CAP)); } // aba
        bola(0, 14, 0, 11.6, 10.6, 11.4, (x, y, z) => y < 14 ? null : y < 18 && y > 15 ? tom(CO)(x, y, z) : Math.abs(x) < 1.6 ? latao(x, y, z) : Math.abs(Math.abs(x) - 6) < .6 ? tom(CE)(x, y, z) : tom(CAP)(x, y, z)); for (const s of [-1, 1]) for (const z of [-6, 0, 5]) P(s * 4, 14 + Math.sqrt(Math.max(0, 1 - (4 / 11.6) ** 2 - (z / 11.4) ** 2)) * 10.6 + 1, z, 0xa88a92);
        disco(4, 18, 9, 13, 4.2, (x, y, z) => Math.hypot(x, y) < 2.9 && z > 11 ? luz(0xfff0b0, x % 2 ? 1 : .93) : z === 13 || z === 9 ? latao(x, y, z) : tom(LE)(x, y, z)); vara([0, 18, 11], [-8, 17, 8], 1, 1, 0x2a1b15); // lanterna
      });
      b.olhos([[1.5, 7.4, 8]], () => { for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) { const r = Math.hypot(x, y); if (r <= 4.3) P(x, y, 0, r > 3.4 ? ZE : r > 2.1 ? Z : r > 1.2 ? ZE : 0xdaf8ff); } P(-1, 1, 1, 0xffffff); });
      b.bracos(8.6, 10.5, () => { bola(0, 0, 0, 3.5, 3.2, 3.5, tom(CAP)); tubo(-3, -2, () => 3.6, latao); vara([0, -3, 0], [0, -6, 0], 2, 2, pano(CREME)); tubo(-8, -6, () => 2.8, tom(CE)); bola(0, -9.6, 0, 2.7, 2.4, 2.8, tom(0x575058)); }, [[-.32, -.34], [-.1, .2]]);
      b.naMao(0, () => { // manopla de latão com relógio
        tubo(4, 9, t => lerp(4.2, 5.2, t), latao, .95); tubo(9, 9, () => 5.5, tom(LE), .95); bola(0, 1.6, 0, 5.6, 4.8, 4.8, latao); disco(0, 2.6, 4, 5, 3.6, tom(LE)); disco(0, 2.6, 6, 6, 2.8, 0xf3ead2); P(0, 2.6, 7, VM); P(0, 3.6, 7, 0xc22f22); P(0, 4.6, 7, 0xc22f22); P(1, 2.6, 7, 0xc22f22); for (let x = -4; x <= 4; x++) P(x, -2.6 + Math.abs(x) * .4, 5 - Math.abs(x) * .3, Z);
        for (let k = 0; k < 4; k++) { const x = -5 + k * 3; for (let u = 0; u < 2; u++) for (let e = 0; e < 3; e++) { for (let y = -3; y >= -9 + (k % 3 ? 0 : 1); y--) P(x + u, y, 1 + e + (y < -4 ? 1 : 0), y === -5 || y === -3 ? LE : tom(LAT)); } } vara([5, 0, 2], [6.6, -4, 3.6], 1.4, 1.1, latao);
      }, Math.PI);
      const chave = b.solto('cabeca', () => { tubo(0, 5, t => lerp(2.4, 1.7, t), latao); tubo(6, 11, () => 2.3, latao); bola(0, 12, 0, 1.6, 1.6, 1.6, tom(LE)); for (const s of [-1, 1]) for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) { const r = Math.hypot(x, y); if (r <= 5.4 && r > 2.3) for (let z = -1; z <= 1; z++) P(s * 7.4 + x, 9 + y, z, r > 4.6 && z ? tom(LE) : (Math.abs(x) + Math.abs(y)) === 4 && !(x * y) && z === 1 ? 0xffe9a6 : latao); } }, 0, 24, 0); b.extra = t => { chave.rotation.y = t * .9; chave.parent.rotation.x -= .3; }; // a corda gira; o rosto fica para cima, à vista da câmera da casa
    }
  }, { isolda: 62, vega: 56, barto: 58, mare: 56, nilo: 52, pix: 64 });
}
export const AVENTUREIROS = ['isolda', 'vega', 'barto', 'mare', 'nilo', 'pix'];

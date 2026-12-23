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
    vega(b) { // astronauta
      const B = 0xeef1f6, L = 0xe8772e, C = 0x8f98ab;
      gente(b, { perna: B, bota: C, roupa: B, luva: L, pele: 0x8a5a3c, pose: [[-.15, -.2], [-.15, .2]],
        tronco() { tubo(5, 6, () => 7, tom(L), .78); for (let x = -3; x <= 3; x++) for (let y = 8; y <= 12; y++) P(x, y, 5, 0x3a4154); for (const [x, y, c] of [[-2, 11, 0x6fe07f], [0, 11, 0xff6a5a], [2, 11, 0x58c4ff], [-2, 9, 0xf6e27a], [0, 9, 0xf6e27a], [1, 9, 0xf6e27a]]) P(x, y, 6, c); for (let x = -6; x <= 6; x++) for (let y = 1; y <= 16; y++) for (let z = -10; z <= -5; z++) P(x, y, z, y > 13 ? tom(C) : tom(0xd5dae4)); tubo(15, 17, () => 6, tom(C), .8); },
        cabeca() { boca(); bola(0, 12, -1, 5.6, 3, 5.4, tom(0x2a1b18)); for (let x = -11; x <= 11; x++) for (let y = -3; y <= 18; y++) for (let z = -11; z <= 11; z++) { const q = Math.hypot(x / 10.6, (y - 7.4) / 10.6, z / 10.2); if (q <= 1 && q > .88 && !(z > 1 && Math.abs(x) < 8.4 && y > 0 && y < 15)) P(x, y, z, z > 0 && (Math.abs(x) < 9.6 && y > -1 && y < 16) ? tom(0xe6b64e) : tom(B, .05)); } vara([8, 14, -2], [11, 21, -2], .7, .6, C); bola(11, 22, -2, 1.4, 1.4, 1.4, 0xff6a5a); } });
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
    pix(b) { // robô do futuro
      const E = 0x2b2f45, R = 0xff4fa3, Z = 0x3fe0ff, M = 0x8c93b8;
      b.pernas(12, 4, () => { vara([0, 0, 0], [0, -8, 0], 1.6, 1.6, tom(M)); for (const y of [-2, -5]) bola(0, y, 0, 2.3, .8, 2.3, tom(E)); bola(0, -10.4, 1.4, 3.2, 2, 4.4, tom(E)); for (let x = -2; x <= 2; x++) P(x, -10, 6, Z); });
      b.corpo(() => { for (let x = -8; x <= 8; x++) for (let y = 0; y <= 15; y++) for (let z = -5; z <= 5; z++) { const c = (Math.abs(x) > 7) + (y < 1 || y > 14) + (Math.abs(z) > 4); if (c < 2) P(x, y, z, z === 5 && Math.abs(x) < 5 && y > 5 && y < 13 ? 0x161a2c : tom(E)); } for (let x = -4; x <= 4; x++) P(x, 9 + Math.round(S(x * 1.5) * 2), 6, R); for (const s of [-1, 1]) for (let y = 2; y <= 13; y++) P(s * 8, y, 3, Z); tubo(15, 17, () => 3, tom(M)); });
      b.cabeca(18, () => { for (let x = -9; x <= 9; x++) for (let y = 0; y <= 13; y++) for (let z = -7; z <= 7; z++) { const c = (Math.abs(x) > 8) + (y < 1 || y > 12) + (Math.abs(z) > 6); if (c < 2) P(x, y, z, z === 7 && Math.abs(x) < 8 && y > 1 && y < 12 ? 0x10142a : tom(M)); } for (let x = -2; x <= 2; x++) P(x, 3 + (Math.abs(x) > 1 ? 1 : 0), 8, R); for (const s of [-1, 1]) { bola(s * 10, 6, 0, 1.6, 3, 3, tom(E)); P(s * 11.6, 6, 0, R); } for (let z = -7; z <= 4; z++) for (let y = 14; y <= 18 + S(z) * 1.2; y++) P(0, y, z, y > 16 ? Z : R); });
      b.olhos([[-4, 7.6, 7], [4, 7.6, 7]], () => { for (let x = -1; x <= 1; x++) for (let y = -2; y <= 2; y++) P(x, y, 1, Z); });
      b.bracos(10, 13, () => { bola(0, 0, 0, 2.8, 2.8, 2.8, tom(E)); vara([0, -2, 0], [0, -8, 0], 1.5, 1.5, tom(M)); bola(0, -10, 0, 2.4, 2, 2.4, tom(E)); for (const s of [-1, 1]) vara([s * 1.4, -11, 0], [s * 1.8, -14, 1], .8, .7, tom(M)); P(0, -7, 2, Z); });
    }
  }, { isolda: 62, vega: 52, barto: 58, mare: 56, nilo: 52, pix: 50 });
}
export const AVENTUREIROS = ['isolda', 'vega', 'barto', 'mare', 'nilo', 'pix'];

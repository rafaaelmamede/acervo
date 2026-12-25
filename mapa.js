/* Mapa de lugares (#mapa): cada lugar escrito nas fotos vira uma construção de uma cidadezinha em pixels.
 * - Desenhos em img/mapa/, feitos por "Projetos/Acervo/Arte em pixels/mapa/mapa.py" (LOTES e a ordem de TIPOS vêm de lá).
 * - Os arquivos têm o triplo do tamanho (3 x 3 por ponto), para o mapa ocupar qualquer largura sem deformar os pontos.
 * - Não há endereço nem coordenada: só o nome do lugar. O tipo escolhido pelo dono fica em links.lug das fotos daquele lugar.
 * - Cabem 15 lugares por bairro; do 16º em diante, abre o bairro 2. */
const W = 620, H = 424, CX = 46, BY = 88;
const LOTES = [[66, 104], [186, 96], [306, 104], [426, 96], [546, 104], [66, 220], [178, 228], [292, 220], [406, 228], [66, 340], [182, 348], [298, 340], [414, 348], [554, 344], [546, 224]];
const TIPOS = { casa: 'Casa', praca: 'Praça', parque: 'Parque', lanche: 'Lanchonete', pizza: 'Pizzaria', cafe: 'Café ou bar', livros: 'Biblioteca', escola: 'Escola', palco: 'Show ou cinema', igreja: 'Igreja', loja: 'Loja', saude: 'Hospital', praia: 'Praia', serra: 'Serra', outro: 'Outro' }, ORDEM = Object.keys(TIPOS);
const PISTAS = [['pizza', /pizz|forno|fogo/], ['lanche', /lanch|burg|hot ?dog|sandu|restaurante|churras|espet|pastel/], ['cafe', /\bcafe|cafeteria|\bbar\b|padaria|sorvet|acai|doceria/], ['livros', /bibliotec|livraria|museu/], ['escola', /escola|colegio|universidade|faculdade|campus|\buf[a-z]{2}\b|\bif[a-z]{2}\b/], ['palco', /cinema|teatro|show|arena|estadio|festival/], ['igreja', /igreja|capela|catedral|santuario/], ['loja', /shopping|loja|mercado|feira/], ['saude', /hospital|clinica|\bubs\b|\bupa\b|\bhu\b/], ['praia', /praia|litoral|orla|\bmar\b|lagoa|\brio\b|balneario/], ['serra', /serra|morro|pico|canion|cachoeira|trilha/], ['praca', /praca/], ['parque', /parque|bosque|zoo/], ['casa', /\bcasa\b|\bap\b|apartamento|\bsitio\b|fazenda/]];
export const chave = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/^(em|no|na|o|a) (?=\S)/, '');

export function criaMapa({ S, sb, $, esc, imgUrl, render, toast, noite, calmo }) {
  let sel = null, bairro = 0, roda = 0, olho = null;
  const palpite = k => PISTAS.find(p => p[1].test(k))?.[0] || 'outro', maius = s => s.charAt(0).toUpperCase() + s.slice(1);
  function lugares() { // do lugar mais antigo ao mais novo: quem já está no mapa não troca de lote quando chega outro
    const M = new Map();
    for (const p of S.posts) { if (p.kind !== 'foto') continue; const k = chave(p.meta); if (!k) continue; if (!M.has(k)) M.set(k, { k, fotos: [] }); M.get(k).fotos.push(p); }
    return [...M.values()].map(l => { const n = {}; l.fotos.forEach(p => { const m = p.meta.trim(); n[m] = (n[m] || 0) + 1; }); const t = l.fotos.find(p => TIPOS[p.links?.lug])?.links.lug; return { ...l, nome: maius(Object.entries(n).sort((a, b) => b[1] - a[1])[0][0]), tipo: t || palpite(l.k), ini: l.fotos.reduce((a, p) => p.created_at < a ? p.created_at : a, '9') }; }).sort((a, b) => a.ini.localeCompare(b.ini) || a.k.localeCompare(b.k));
  }
  const fig = (t, cls = '') => `<i class="mp-fig ${cls}" style="--i:${ORDEM.indexOf(t)}" aria-hidden="true"></i>`, nf = n => `${n} ${n === 1 ? 'foto' : 'fotos'}`;
  function painel(l) {
    if (!l) return '';
    return `<div class="mp-h"><div><h3>${esc(l.nome)}</h3><span>${TIPOS[l.tipo]} · ${nf(l.fotos.length)}</span></div>${S.owner ? `<button class="btn" data-mp="edita">Editar lugar</button>` : ''}</div>
     <div class="mp-fotos">${l.fotos.map(p => { const u = imgUrl(p.img); return `<button data-photo="${esc(p.id)}" aria-label="Abrir a foto ${esc(p.title)}">${u ? `<img src="${u}" alt="" loading="lazy">` : ''}<span>${esc(p.title)}</span></button>`; }).join('')}</div>`;
  }
  function tela() {
    const L = lugares(); if (!L.length) return `<p class="note">${S.loaded ? 'Nenhuma foto com lugar ainda.' : 'Carregando…'}</p>`;
    const n = Math.ceil(L.length / LOTES.length); if (!L.some(l => l.k === sel)) sel = L.reduce((a, l) => l.fotos.length > a.fotos.length ? l : a).k; bairro = Math.min(bairro, n - 1);
    const aqui = L.slice(bairro * LOTES.length, (bairro + 1) * LOTES.length).map((l, i) => [l, LOTES[i]]).sort((a, b) => a[1][1] - b[1][1]);
    return `<section class="mp${noite() ? ' noite' : ''}" aria-label="Mapa de lugares">${n > 1 ? `<div class="mf" role="group" aria-label="Bairros">${[...Array(n)].map((_, i) => `<button data-mp="bairro" data-n="${i}" aria-pressed="${i === bairro}">Bairro ${i + 1}</button>`).join('')}</div>` : ''}
     <div class="mp-rola" id="mp-rola"><div class="mp-chao"><canvas width="${W}" height="${H}" aria-hidden="true"></canvas>${aqui.map(([l, [x, y]]) => `<button class="mp-l" data-mp="lugar" data-lugar="${esc(l.k)}" aria-pressed="${l.k === sel}" style="--x:${x - CX};--y:${y - BY}" aria-label="${esc(l.nome)}, ${nf(l.fotos.length)}">${fig(l.tipo)}<span class="mp-p">${esc(l.nome)}<b>${l.fotos.length}</b></span></button>`).join('')}</div></div>
     <div class="mp-painel" id="mp-painel" aria-live="polite">${painel(L.find(l => l.k === sel))}</div></section>`;
  }
  /* água brilhando e sombras de nuvem, a 10 quadros por segundo */
  const rx = y => 484 + 16 * Math.sin(y * .026) + 7 * Math.sin(y * .061 + 1), GOTAS = [...Array(46)].map((_, i) => ({ y: (i * 97) % H, d: ((i * 53) % 24) - 12, f: i * 1.7 })), NUV = [[60, 60, 1], [330, 210, .8], [120, 330, 1.2]];
  function pinta(c, t) {
    const n = noite(); c.clearRect(0, 0, W, H);
    for (const g of GOTAS) { const y = (g.y + t * 9) % H; if ([112, 236, 356].some(p => Math.abs(p - y) < 20)) continue; if (Math.sin(t * 2 + g.f) > .1) { c.fillStyle = n ? '#7f9cf0' : '#d3effa'; c.fillRect(Math.round(rx(y) + g.d), Math.round(y), 3, 1); } }
    if (n) for (let i = 0; i < 26; i++) { if (Math.sin(t * 1.6 + i * 2.1) < 0) continue; c.fillStyle = '#e8f59a'; c.fillRect(Math.round((i * 131 % W) + Math.sin(t * .5 + i) * 9), Math.round((i * 71 % H) + Math.cos(t * .4 + i * 2) * 7), 1, 1); }
    else { c.fillStyle = '#1a305024'; for (const [x, y, k] of NUV) { const X = Math.round((x + t * 5 * k) % (W + 180) - 120); for (const [a, b, w, h] of [[12, 0, 60, 8], [0, 8, 96, 12], [18, 20, 66, 7]]) c.fillRect(X + a, y + b, w, h); } }
  }
  function entra() {
    const R = $('mp-rola'), cv = R?.querySelector('canvas'); if (!cv || R._ok) return; R._ok = true;
    const mede = () => { const d = devicePixelRatio || 1, w = R.parentElement.clientWidth; if (!w) return; R.style.setProperty('--z', w < 600 ? Math.ceil(1.3 * d) / d : w / W); };
    mede(); olho?.disconnect(); olho = new ResizeObserver(mede); olho.observe(R.parentElement); centra(false);
    cancelAnimationFrame(roda); const c = cv.getContext('2d'); let u = 0; pinta(c, 3); if (calmo()) return;
    const passo = q => { if (!cv.isConnected) { olho?.disconnect(); return; } if (q - u > 100) { u = q; pinta(c, q / 1000); } roda = requestAnimationFrame(passo); }; roda = requestAnimationFrame(passo);
  }
  function centra(suave) { const R = $('mp-rola'), b = R?.querySelector('[aria-pressed=true]'); if (b) R.scrollTo({ left: b.offsetLeft + b.offsetWidth / 2 - R.clientWidth / 2, behavior: suave && !calmo() ? 'smooth' : 'instant' }); }
  function edita() {
    const l = lugares().find(x => x.k === sel); if (!l) return; let d = $('mpdlg'); if (!d) { d = document.createElement('dialog'); d.id = 'mpdlg'; document.body.append(d); }
    d.innerHTML = `<form id="mpform"><h3>Editar lugar</h3><label>Nome<input id="mp-nome" required maxlength="120" value="${esc(l.nome)}" list="mp-nomes" autocomplete="off"></label><datalist id="mp-nomes">${lugares().filter(x => x !== l).map(x => `<option value="${esc(x.nome)}">`).join('')}</datalist>
     <fieldset class="mp-tipos${noite() ? ' noite' : ''}"><legend>Construção</legend>${ORDEM.map(t => `<label title="${TIPOS[t]}"><input type="radio" name="mp-tipo" value="${t}"${t === l.tipo ? ' checked' : ''}>${fig(t)}<span>${TIPOS[t]}</span></label>`).join('')}</fieldset>
     <p class="status" id="mp-st" role="status"></p><div class="act"><button type="button" class="btn" data-mp="fecha">Cancelar</button><button class="btn hot">Salvar</button></div></form>`;
    d.showModal();
  }
  const outro = () => { const k = chave($('mp-nome').value); return k !== sel && lugares().find(x => x.k === k); };
  async function salva(f) {
    const l = lugares().find(x => x.k === sel), o = outro(), nome = $('mp-nome').value.trim(), b = f.querySelector('.hot'), st = $('mp-st'); if (!l || !chave(nome)) { st.textContent = 'Escreva o nome do lugar.'; return; }
    const m = f.elements['mp-tipo'].value, tipo = o && m === l.tipo ? o.tipo : m, final = o ? o.nome : nome, ids = [...l.fotos, ...(o?.fotos || [])].map(p => p.id); b.disabled = true; st.textContent = 'Salvando…';
    const { error } = await sb.from('posts').update({ meta: final, links: { lug: tipo } }).in('id', ids); b.disabled = false; if (error) { st.textContent = 'Não foi possível salvar.'; return; }
    S.posts.forEach(p => { if (ids.includes(p.id)) { p.meta = final; p.links = { lug: tipo }; } }); sel = chave(final); bairro = Math.floor(lugares().findIndex(x => x.k === sel) / LOTES.length); $('mpdlg').close(); render(); toast(o ? 'Lugares juntados.' : 'Lugar salvo.');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-mp]'); if (!b) return; const q = b.dataset.mp;
    if (q === 'lugar') { sel = b.dataset.lugar; document.querySelectorAll('.mp-l').forEach(x => x.setAttribute('aria-pressed', x === b)); $('mp-painel').innerHTML = painel(lugares().find(l => l.k === sel)); centra(true); }
    if (q === 'bairro') { bairro = +b.dataset.n; sel = lugares()[bairro * LOTES.length].k; render(); }
    if (q === 'edita') edita(); if (q === 'fecha') $('mpdlg').close();
  });
  document.addEventListener('input', e => { if (e.target.id === 'mp-nome') { const o = outro(); $('mp-st').textContent = o ? `As fotos vão se juntar às de ${o.nome}.` : ''; } });
  document.addEventListener('submit', e => { if (e.target.id === 'mpform') { e.preventDefault(); salva(e.target); } });
  return { tela, entra, lugares };
}

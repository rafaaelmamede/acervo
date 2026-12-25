/* Criaturas dos ovos (#criaturas), só para o dono.
 * - Cada família começa com 1 ovo. Depois: um livro publicado dá 1 ovo de Leitura; 3 dias de treino, 1 de Treino; 3 dias de estudo, 1 de Estudo.
 *   Só conta o que foi feito a partir de INI. Quantos ovos há é sempre calculado; o banco (tabela creatures) guarda só quem já nasceu.
 * - Cada família tem 4 criaturas comuns e, depois delas, as mesmas 4 em cores raras.
 * - Desenhos em img/ovos/, feitos por "Projetos/Acervo/Arte em pixels/ovos/ovos.py": quadros de 64 x 64 (parado, respira, pisca, feliz). */
export const INI = '2026-12-25';
export const ESPECIES = [['folheta', 'Folheta', 'Coruja de páginas'], ['livrusco', 'Livrusco', 'Livro que anda'], ['tinteu', 'Tintéu', 'Polvo de tinta'], ['tracola', 'Traçola', 'Mariposa de estante'],
  ['pesado', 'Pesado', 'Caranguejo levantador'], ['rochedo', 'Rochedo', 'Pedra que cresceu'], ['tourinho', 'Tourinho', 'Touro de faixa na testa'], ['faisca', 'Faísca', 'Coelho relâmpago'],
  ['cuca', 'Cuca', 'Cérebro de óculos'], ['lume', 'Lume', 'Vaga-lume de ideias'], ['axol', 'Axol', 'Axolote formado'], ['micra', 'Micra', 'Micróbio curioso']];
const FAM = [['leitura', 'Leitura'], ['treino', 'Treino'], ['estudo', 'Estudo']], IDX = Object.fromEntries(ESPECIES.map((e, i) => [e[0], i])), CADA = 3;

export function criaOvos({ S, sb, $, esc, render, toast, fmtDate, dias, calmo, mudou }) {
  let abrindo = null; const de = k => S.cria.filter(c => Math.floor(IDX[c.sp] / 4) === k);
  const dia = s => { const d = new Date(s); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  function conta() { // [ovos esperando, dias que já valem para o próximo, família completa]
    const D = dias(); return [0, 1, 2].map(k => {
      const n = k ? Object.keys(D).filter(d => d >= INI && D[d].has(k === 1 ? 1 : 0)).length : S.posts.filter(p => p.kind === 'livro' && p.created_at && dia(p.created_at) >= INI).length, fim = de(k).length;
      return { ovos: Math.max(0, Math.min(8, 1 + (k ? Math.floor(n / CADA) : n)) - fim), resto: k ? n % CADA : 0, cheia: fim >= 8 };
    });
  }
  const total = () => conta().reduce((a, c) => a + c.ovos, 0);
  const bic = (i, raro, cls = '') => `<i class="ov-b ${raro ? 'raro ' : ''}${cls}" style="--l:${i}" aria-hidden="true"></i>`, ovo = (k, e = 0, cls = '') => `<i class="ov-o ${cls}" style="--l:${k};--c:${e}" aria-hidden="true"></i>`;
  const falta = (k, c) => c.cheia ? 'Família completa' : k ? `Mais ${CADA - c.resto} ${CADA - c.resto === 1 ? 'dia' : 'dias'} de ${k === 1 ? 'treino' : 'estudo'}` : 'Publique um livro lido';
  function tela() {
    const C = conta(), tem = (i, r) => S.cria.find(c => c.sp === ESPECIES[i][0] && c.rare === r);
    return `<div class="ov-ninhos">${FAM.map(([f, n], k) => { const c = C[k]; return `<section class="ov-n ${f}">${c.ovos ? ovo(k, 0, 'vivo') : c.cheia ? bic(k * 4, true, 'vive') : ovo(k, 0, 'vazio')}<div><h3>${n}</h3><p>${c.ovos ? `${c.ovos} ${c.ovos === 1 ? 'ovo pronto' : 'ovos prontos'}` : falta(k, c)}</p>${k && !c.cheia && !c.ovos ? `<span class="ov-pp" aria-hidden="true">${[...Array(CADA)].map((_, i) => `<i${i < c.resto ? ' class="on"' : ''}></i>`).join('')}</span>` : ''}${c.ovos ? `<button class="btn hot" data-ov="choca" data-f="${k}">Chocar</button>` : ''}</div></section>`; }).join('')}</div>
     ${FAM.map(([f, n], k) => `<section class="ov-fam" aria-label="${n}"><h3>${n} <span>${de(k).length} de 8</span></h3><ul>${[0, 1].flatMap(r => [0, 1, 2, 3].map(j => { const i = k * 4 + j, c = tem(i, !!r); return c ? `<li><button data-ov="ver" data-id="${esc(c.id)}">${bic(i, r, 'vive')}<b>${esc(c.name || ESPECIES[i][1])}</b></button></li>` : `<li class="ov-falta" aria-label="${r ? 'Criatura rara' : 'Criatura'} ainda não encontrada">${bic(i, false, 'sombra')}<b>${r ? 'Rara' : '?'}</b></li>`; })).join('')}</ul></section>`).join('')}`;
  }
  function janela() { let d = $('ovdlg'); if (!d) { d = document.createElement('dialog'); d.id = 'ovdlg'; document.body.append(d); d.addEventListener('close', () => { abrindo = null; }); d.addEventListener('click', e => { if (e.target === d) d.close(); }); } return d; }
  function choca(k) { if (!conta()[k].ovos) return; abrindo = { k, e: 0 }; const d = janela(); d.innerHTML = `<div class="ov-choca"><button class="ov-casca" data-ov="bate" aria-label="Tocar no ovo">${ovo(k, 0, 'grande')}</button><p role="status" id="ov-st">Toque no ovo</p></div>`; d.showModal(); d.querySelector('.ov-casca').focus(); }
  async function bate(b) {
    const a = abrindo; if (!a || a.vai) return; const o = b.firstElementChild, st = $('ov-st');
    if (!calmo()) o.animate([{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '-5deg' }, { rotate: '0deg' }], { duration: 340 });
    if (a.e < 2) { a.e++; o.style.setProperty('--c', a.e); st.textContent = a.e === 1 ? 'Está mexendo…' : 'Mais uma vez!'; return; }
    a.vai = true; const base = ESPECIES.slice(a.k * 4, a.k * 4 + 4), foi = r => new Set(S.cria.filter(c => c.rare === r).map(c => c.sp)); let rare = false, L = base.filter(e => !foi(false).has(e[0])); if (!L.length) { rare = true; L = base.filter(e => !foi(true).has(e[0])); }
    const e = L[Math.floor(Math.random() * L.length)]; if (!e) { $('ovdlg').close(); return; } st.textContent = 'Nascendo…';
    const { data, error } = await sb.from('creatures').insert({ sp: e[0], rare, name: e[1] }).select().single();
    if (error || !data) { a.vai = false; st.textContent = 'Não foi possível chocar agora. Toque de novo.'; return; }
    S.cria.push(data); mudou(); render(); if (abrindo !== a) return; o.style.setProperty('--c', 3); setTimeout(() => { if (abrindo === a) ver(data.id, true); }, calmo() ? 0 : 420);
  }
  function ver(id, nova) {
    const c = S.cria.find(x => x.id === id); if (!c) return; const i = IDX[c.sp], d = janela();
    d.innerHTML = `<form id="ovform" data-id="${esc(id)}" class="ov-choca${nova ? ' nova' : ''}"><div class="ov-pal">${bic(i, c.rare, 'grande vive feliz')}</div><h3>${nova ? 'Nasceu!' : esc(c.name || ESPECIES[i][1])}</h3><p>${ESPECIES[i][2]}${c.rare ? ' · cor rara' : ''}${nova ? '' : ` · ${esc(fmtDate(dia(c.hatched_at)))}`}</p><label>Nome<input id="ov-nome" maxlength="24" required value="${esc(c.name || ESPECIES[i][1])}" autocomplete="off"></label><p class="status" id="ov-st" role="status"></p><div class="act"><button type="button" class="btn" data-ov="fecha">Fechar</button><button class="btn hot">Salvar nome</button></div></form>`; if (!d.open) d.showModal();
  }
  async function nomeia(f) { const c = S.cria.find(x => x.id === f.dataset.id), name = $('ov-nome').value.trim(); if (!c || !name) return; if (name !== c.name) { const { error } = await sb.from('creatures').update({ name }).eq('id', c.id); if (error) { $('ov-st').textContent = 'Não foi possível salvar.'; return; } c.name = name; mudou(); render(); } $('ovdlg').close(); }
  document.addEventListener('click', e => { const b = e.target.closest('[data-ov]'); if (!b) return; const q = b.dataset.ov; if (q === 'choca') choca(+b.dataset.f); if (q === 'bate') bate(b); if (q === 'ver') ver(b.dataset.id); if (q === 'fecha') $('ovdlg').close(); });
  document.addEventListener('submit', e => { if (e.target.id === 'ovform') { e.preventDefault(); nomeia(e.target); } });
  return { tela, total, vila: () => [...S.cria].sort((a, b) => b.hatched_at.localeCompare(a.hatched_at)).slice(0, 12).map(c => ({ l: IDX[c.sp], raro: c.rare, nome: c.name || ESPECIES[IDX[c.sp]][1], quem: ESPECIES[IDX[c.sp]][2] })) };
}

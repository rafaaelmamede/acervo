/* Estudos (aba da Rotina): plano para a prova de residência em Nutrição.
 * - LISTA: lista geral de assuntos, para começar antes de sair o edital. Cada um: [nome, peso de 1 a 3, minutos previstos].
 * - montaPlano(): conta pura, sem tela. Põe primeiro as revisões vencidas e depois os assuntos da matéria mais atrasada.
 * - criaEstudos(ctx): a tela. ctx traz do app.js o banco e os ajudantes de desenho.
 * A tela mostra uma tarefa por vez: começar, estudar com relógio e dizer como foi. O resto fica em Assuntos, Materiais e Plano.
 * Revisões: 1, 7 e 30 dias depois de terminar o assunto. Lembrou nas três, o assunto fica dominado.
 */
import {criaMateriais,indicados,temMaterial} from './materiais.js?v=81';
import {criaCientistas,evolucao} from './cientistas.js?v=81';
export const LISTA=[
 ['SUS e políticas de saúde',[['Reforma sanitária e história do SUS',2,60],['SUS na Constituição (arts. 196 a 200)',3,60],['Lei 8.080/1990',3,120],['Lei 8.142/1990 e controle social',3,60],['Decreto 7.508/2011 e regiões de saúde',2,60],['Pacto pela Saúde e financiamento',1,60],['Política Nacional de Atenção Básica',3,90],['Estratégia Saúde da Família e eMulti',2,60],['Redes de Atenção à Saúde',2,60],['Humanização e clínica ampliada',2,60],['Promoção da saúde e educação popular',2,60],['Segurança do paciente',3,60],['Equidade e populações vulnerabilizadas',3,90],['Educação permanente em saúde',2,45],['Bioética',2,45],['NR 32 e biossegurança',3,60],['Trabalho em equipe multiprofissional',1,30]]],
 ['Saúde coletiva e epidemiologia',[['Indicadores de saúde',3,90],['Tipos de estudo epidemiológico',2,90],['Vigilância em saúde e notificação',3,60],['Determinantes sociais da saúde',2,45],['Transição nutricional e doenças crônicas',2,60],['Planejamento e sistemas de informação',1,60]]],
 ['Alimentação e nutrição em saúde pública',[['Política Nacional de Alimentação e Nutrição',3,90],['Segurança alimentar e nutricional (LOSAN e SISAN)',2,90],['Guia Alimentar para a População Brasileira',3,90],['Guia para crianças menores de 2 anos',3,60],['Vigilância alimentar e nutricional (SISVAN)',3,60],['Programas de suplementação e carências nutricionais',2,90],['Alimentação escolar (PNAE)',2,60],['Educação alimentar e nutricional',2,60]]],
 ['Avaliação nutricional',[['Antropometria do adulto e do idoso',3,120],['Curvas de crescimento de crianças e adolescentes',3,90],['Avaliação da gestante',2,60],['Composição corporal',2,60],['Exames bioquímicos',3,120],['Inquéritos alimentares',2,60],['Triagem e avaliação subjetiva (NRS 2002, ASG, MAN, GLIM)',3,90],['Necessidades de energia e nutrientes',3,120]]],
 ['Nutrição básica e metabolismo',[['Digestão e absorção',2,90],['Carboidratos e fibras',2,90],['Proteínas e balanço nitrogenado',2,90],['Lipídios',2,90],['Vitaminas',2,120],['Minerais',2,120],['Água, eletrólitos e equilíbrio ácido-base',2,60],['Microbiota, probióticos e prebióticos',3,60],['Estresse oxidativo, inflamação e nutrigenômica',2,60],['Nutrição esportiva',2,90]]],
 ['Ciclos da vida',[['Gestação e lactação',3,120],['Aleitamento materno e introdução alimentar',3,90],['Criança e adolescente',2,90],['Idoso',2,60]]],
 ['Nutrição clínica',[['Diabetes',3,150],['Obesidade e cirurgia bariátrica',3,120],['Hipertensão, dislipidemia e insuficiência cardíaca',3,150],['Doença renal aguda e crônica',3,180],['Doenças do fígado e do pâncreas',3,120],['Doenças do estômago e do intestino',3,150],['Câncer',3,120],['HIV e tuberculose',2,60],['Doenças pulmonares',1,60],['Desnutrição e síndrome de realimentação',3,90],['Alergias, intolerâncias e doença celíaca',2,60],['Interação entre fármacos e nutrientes',2,60],['Doenças neurológicas e disfagia',2,60],['Transtornos alimentares',3,90],['Anemias',3,60],['Remédios para obesidade e diabetes',2,60],['Doenças da criança',2,90],['Doenças autoimunes',1,45]]],
 ['Terapia nutricional',[['Dietas hospitalares',2,60],['Nutrição enteral: indicação, vias e fórmulas',3,150],['Nutrição parenteral',3,120],['Complicações e monitoramento',3,90],['Paciente crítico, sepse e trauma',3,120],['Cirurgia e queimados',2,90],['Normas da terapia nutricional e equipe multiprofissional',2,60]]],
 ['Alimentação coletiva e higiene',[['Boas práticas (RDC 216/2004 e RDC 275/2002)',1,90],['Doenças transmitidas por alimentos',1,90],['Microbiologia e conservação de alimentos',1,90],['Planejamento de cardápios',1,90],['Gestão de unidades de alimentação',1,90],['APPCC',1,60]]],
 ['Técnica dietética, rótulos e ética',[['Fatores de correção e de cocção',1,60],['Preparo e propriedades dos alimentos',1,90],['Rotulagem nutricional',1,60],['Código de ética do nutricionista',3,60],['Lei 8.234/1991 e atribuições profissionais',2,60]]]
];
/* Assuntos do programa oficial (Anexo III do edital 04/2026) e das provas de 2024 e 2026 que a primeira lista não tinha, e pesos que mudaram: [nome, de, para]. */
export const NOVOS=['Equidade e populações vulnerabilizadas','Educação permanente em saúde','Bioética','NR 32 e biossegurança','Trabalho em equipe multiprofissional','Microbiota, probióticos e prebióticos','Estresse oxidativo, inflamação e nutrigenômica','Nutrição esportiva','Transtornos alimentares','Anemias','Remédios para obesidade e diabetes','Doenças da criança','Doenças autoimunes'];
export const PESOS=[['Segurança do paciente',2,3],['Vigilância em saúde e notificação',2,3],['Doenças do estômago e do intestino',2,3],['Câncer',2,3],['Boas práticas (RDC 216/2004 e RDC 275/2002)',3,1],['Doenças transmitidas por alimentos',3,1],['Microbiologia e conservação de alimentos',2,1],['Planejamento de cardápios',2,1],['Gestão de unidades de alimentação',2,1],['APPCC',2,1],['Fatores de correção e de cocção',2,1],['Rotulagem nutricional',2,1]];
export const REV=[1,7,30],T_REV=20;
const FATIA=60,FOLGA=15;
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dia=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const mais=(s,n)=>{const d=dia(s);d.setDate(d.getDate()+n);return iso(d)};
const entre=(a,b)=>Math.round((dia(b)-dia(a))/864e5);
const dow=s=>(dia(s).getDay()+6)%7;
const feito=t=>t.status==='revisar'||t.status==='domino';
/* próxima revisão, sem passar da véspera da prova */
export function proxima(hoje,etapa,prova){let d=mais(hoje,REV[etapa]);if(prova&&prova>mais(hoje,1)&&d>=prova)d=mais(prova,-1);return d}
export function montaPlano({topics,log,week,prova,hoje,dias=7}){
 const gasto={},T=topics.map(t=>({...t}));
 for(const l of log)if(l.topic_id&&l.kind==='estudo')gasto[l.topic_id]=(gasto[l.topic_id]||0)+l.minutes;
 for(const t of T)t.resta=feito(t)?0:Math.max(30,t.minutes-(gasto[t.id]||0));
 const materias=[...new Set(T.map(t=>t.subject))].map((nome,ordem)=>{const ts=T.filter(t=>t.subject===nome);return{ordem,ts,total:ts.reduce((a,t)=>a+t.minutes*t.weight,0),peso:ts.reduce((a,t)=>a+t.weight,0)/ts.length}});
 const atraso=m=>m.ts.reduce((a,t)=>a+(t.minutes-Math.min(t.minutes,t.resta))*t.weight,0)/m.total/m.peso; // quanto menor, mais atrasada
 const falta=T.reduce((a,t)=>a+t.resta,0),futura=prova&&prova>hoje,plano=[];
 for(let i=0;i<dias;i++){
  const d=mais(hoje,i);if(futura&&d>=prova)break;
  const feitos=i?0:log.filter(l=>l.date===d).reduce((a,l)=>a+l.minutes,0),livre=week[dow(d)]||0;
  let sobra=Math.max(0,livre-feitos);const itens=[],usou=new Set();
  if(sobra>=FOLGA){
   const vence=T.filter(t=>t.status==='revisar'&&t.next_review&&t.next_review<=d).sort((a,b)=>a.next_review<b.next_review?-1:a.next_review>b.next_review?1:b.weight-a.weight);
   const temNovo=T.some(t=>!feito(t));let paraRev=temNovo?Math.max(T_REV,sobra/2):sobra;
   for(const t of vence){const m=Math.min(T_REV,sobra);if(m>paraRev||m<FOLGA)break;itens.push({t,kind:'revisao',min:m});sobra-=m;paraRev-=m;
    if(t.reviews+1>=REV.length){t.status='domino';t.next_review=null}else{t.reviews++;t.next_review=proxima(d,t.reviews,futura?prova:null)}}
   while(sobra>=FOLGA){
    const m=materias.filter(x=>x.ts.some(t=>!feito(t)&&!usou.has(t.id))).sort((a,b)=>itens.some(q=>q.t.subject===a.ts[0].subject&&q.kind==='estudo')-itens.some(q=>q.t.subject===b.ts[0].subject&&q.kind==='estudo')||atraso(a)-atraso(b)||a.ordem-b.ordem)[0];if(!m)break;
    const t=m.ts.filter(t=>!feito(t)&&!usou.has(t.id)).sort((a,b)=>(b.status==='estudando')-(a.status==='estudando')||b.weight-a.weight||a.pos-b.pos)[0];
    let min=Math.min(t.resta,FATIA,sobra);if(t.resta-min<FOLGA&&t.resta<=sobra)min=t.resta;if(sobra-min<FOLGA)min=Math.min(t.resta,sobra);
    usou.add(t.id);itens.push({t,kind:'estudo',min,fim:min>=t.resta});sobra-=min;t.resta-=min;
    if(t.resta<=0){t.status='revisar';t.reviews=0;t.next_review=proxima(d,0,futura?prova:null)}else t.status='estudando';
   }
  }
  plano.push({date:d,livre,feitos,itens});
 }
 let cabe=null;
 if(futura){cabe=Math.max(0,(week[dow(hoje)]||0)-log.filter(l=>l.date===hoje).reduce((a,l)=>a+l.minutes,0));for(let d=mais(hoje,1);d<prova;d=mais(d,1))cabe+=week[dow(d)]||0}
 const revs=T.length*T_REV*REV.length-topics.reduce((a,t)=>a+(t.status==='domino'?REV.length:t.reviews)*T_REV,0);
 return{plano,falta:falta+Math.max(0,revs),cabe};
}
export const tempo=m=>{m=Math.round(m);const h=Math.floor(m/60),r=m%60;return h?h+'h'+(r?String(r).padStart(2,'0'):''):r+' min'};

const CORES=['#A63D40','#2F7FA8','#3E7C59','#C77D22','#6B4C8A','#25344F','#8A5A44','#4B7F7A','#B05C7A','#77803A'];
const STATUS={novo:'Não vi',estudando:'Estudando',revisar:'Revisar',domino:'Domino'};
export function criaEstudos(c){
 const {S,sb,$,esc,render,toast,kpi,ringKpi,miniBars,delBtn,today,fmtDate,ddmm,weekStart,DOW}=c;
 const E={t:[],l:[],p:null,pronto:false,erro:false,aberto:new Set(),aba:'hoje',edita:false,foco:null,extra:0,fim:false,feito:null,ses:null};
 try{E.ses=JSON.parse(localStorage.getItem('estSessao'))}catch(e){}
 const MT=criaMateriais({esc,render,materias:LISTA.map(m=>m[0])}),CI=criaCientistas({esc});
 const evo=x=>evolucao({datas:E.l.map(l=>l.date),semana:plano().week,hoje:today(),mais,dow,base:E.p?.evo,...x});
 const cor=s=>CORES[[...new Set(E.t.map(t=>t.subject))].indexOf(s)%CORES.length]||CORES[5];
 /* sessão com relógio: fica no aparelho, para sobreviver a uma página recarregada */
 const guarda=x=>{E.ses=x;try{x?localStorage.setItem('estSessao',JSON.stringify(x)):localStorage.removeItem('estSessao')}catch(e){}};
 const passou=()=>E.ses?(E.ses.ac+(E.ses.ini?Date.now()-E.ses.ini:0))/6e4:0;
 const relogio=()=>{const t=Math.floor(passou()*60),h=Math.floor(t/3600);return(h?h+':':'')+String(Math.floor(t/60)%60).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
 setInterval(()=>{const e=document.getElementById('estRel');if(e&&E.ses?.ini)e.textContent=relogio()},1000);
 const plano=()=>E.p||{exam:'',exam_date:null,week:[120,120,120,120,120,0,0]};
 const conta=(dias,extra=0)=>{const p=plano(),week=[...p.week];if(extra)week[dow(today())]=minDe(today(),today())+extra;return montaPlano({topics:E.t,log:E.l,week,prova:p.exam_date,hoje:today(),dias})};
 const minDe=(a,b)=>E.l.filter(l=>l.date>=a&&l.date<=b).reduce((s,l)=>s+l.minutes,0);
 E.carrega=async()=>{
  /* o banco devolve no máximo 1000 linhas por vez; a evolução precisa de todas */
  const registros=async()=>{let data=[];for(let i=0;;i+=1000){const r=await sb.from('study_log').select('*').order('date',{ascending:false}).order('created_at',{ascending:false}).order('id').range(i,i+999);if(r.error)return r;data=data.concat(r.data);if(r.data.length<1000)return{data,error:null}}};
  const [t,l,p]=await Promise.all([sb.from('study_topics').select('*').order('pos').order('created_at'),registros(),sb.from('study_plan').select('*').maybeSingle()]);
  E.erro=!!(t.error||l.error||p.error);if(E.erro)return;
  E.t=t.data;E.l=l.data;E.p=p.data;E.pronto=true;
 };
 const salva=async(t,r)=>{const {error}=await sb.from('study_topics').update(r).eq('id',t.id);if(error)throw error;Object.assign(t,r)};
 const anota=async(t,kind,min)=>{const {data,error}=await sb.from('study_log').insert({topic_id:t.id,title:t.name,kind,minutes:min,date:today()}).select().single();if(error)throw error;const antes=evo();E.l.unshift(data);const agora=evo();if(agora.max>antes.max)E.subiu=[antes,agora]};
 const fecha=()=>({status:'revisar',reviews:0,next_review:proxima(today(),0,plano().exam_date)});

 const formPlano=(bt='Salvar')=>{const p=plano();return`<form class="est-plano${E.p?'':' ini'}" id="estPlano">
   <label>Prova<input id="ep-nome" maxlength="80" value="${esc(p.exam)}" placeholder="Ex.: Residência em Nutrição"></label>
   <label>Data, se já souber<input id="ep-data" type="date" value="${p.exam_date||''}"></label>
   <fieldset><legend>Horas livres por dia</legend>${DOW.map((d,i)=>`<label>${d}<input id="ep-h${i}" type="number" inputmode="decimal" min="0" max="16" step="0.5" value="${p.week[i]/60}" required></label>`).join('')}</fieldset>
   <button class="btn hot fx-add">${bt}</button></form>`};
 const gastou=t=>E.l.filter(l=>l.topic_id===t.id&&l.kind==='estudo').reduce((a,l)=>a+l.minutes,0);
 const tarefa=t=>feito(t)?{t,kind:'revisao',min:T_REV}:{t,kind:'estudo',min:Math.min(FATIA,Math.max(30,t.minutes-gastou(t)))};
 /* fila de hoje: a sessão aberta ou o assunto escolhido vem antes do que o plano sugere */
 const fila=()=>{
  const l=(conta(1,E.extra).plano[0]?.itens||[]).slice(),id=E.ses?.id||E.foco,t=id&&E.t.find(t=>t.id===id);
  if(E.ses&&!t)guarda(null);if(!t)return l;
  const i=l.findIndex(q=>q.t.id===id),q=i<0?tarefa(t):l.splice(i,1)[0];if(E.ses){q.kind=E.ses.kind;q.min=E.ses.min}return[q,...l];
 };
 const porque=q=>{const t=E.t.find(t=>t.id===q.t.id);
  if(q.kind==='revisao')return t.next_review&&t.next_review>today()?`A revisão deste está marcada para ${ddmm(t.next_review)}.`:['Você estudou este há pouco. Rever agora ajuda a fixar.','Segunda revisão: veja se ainda lembra.','Última revisão antes de dominar o assunto.'][t.reviews]||'Você já domina este. É só um reforço.';
  if(t.status==='estudando')return'Você já começou este. Falta terminar.';
  if(E.foco===t.id)return'Você escolheu este assunto.';
  if(!E.l.length)return'Comece por este: é um dos assuntos mais importantes.';
  return t.weight===3?'Assunto importante, de uma matéria que você viu pouco.':'De uma matéria que você viu pouco.'};
 const etapas=(t,kind)=>{const n=t.status==='domino'?4:kind==='revisao'?1+t.reviews:0;return`<ol class="est-etapas" aria-label="Etapas deste assunto">${['Estudo','1 dia','7 dias','30 dias'].map((e,i)=>`<li class="${i<n?'ok':i===n?'on':''}"${i===n?' aria-current="step"':''}>${e}</li>`).join('')}</ol>`};
 const passos=q=>{const i=LISTA.findIndex(m=>m[0]===q.t.subject),l=indicados(q.t.name),links=l.length?`<span class="est-links">${l.map(x=>`<a href="${esc(x[4])}" target="_blank" rel="noopener noreferrer">${esc(x[2])}</a>`).join('')}</span>`:temMaterial(i)?`<button type="button" class="est-lk" data-matver="${esc(q.t.subject)}">Ver materiais da matéria</button>`:'';
  const quest='<button type="button" class="est-lk" data-estquest>Abrir provas e questões</button>';
  return`<ol class="est-passos">${q.kind==='revisao'?`<li><b>Tente lembrar sem olhar</b><span>Escreva ou fale os pontos principais.</span></li><li><b>Confira o que esqueceu</b>${links||'<span>Use o seu resumo.</span>'}</li><li><b>Responda algumas questões</b>${quest}</li>`
   :`<li><b>Leia sobre o assunto</b>${links||'<span>Use o seu livro ou as suas aulas.</span>'}</li><li><b>Resuma com as suas palavras</b><span>Uma página basta.</span></li><li><b>Responda algumas questões</b>${quest}</li>`}</ol>`};
 const cartao=q=>{
  const s=E.ses,rev=q.kind==='revisao',topo=`<p class="est-tag"><span>${rev?'Revisar':'Estudar'}</span>${esc(q.t.subject)}</p><h3 id="estFoco" tabindex="-1">${esc(q.t.name)}</h3>`;
  if(E.fim){const t=E.t.find(t=>t.id===q.t.id),p=passou(),m=Math.max(1,Math.round(!s||p>q.min+60?q.min:p)),acaba=gastou(t)+m>=t.minutes;
   return`<section class="est-agora">${topo}<p class="est-perg">${rev?'Você lembrou do assunto?':'Terminou o assunto?'}</p>
    <label class="est-min">Minutos<input id="ef-m" type="number" inputmode="numeric" min="1" max="600" value="${m}"></label>
    <div class="est-resp">${rev?`<button class="btn" data-est="esqueci:${t.id}"><b>Esqueci</b><span>Revisar de novo amanhã</span></button><button class="btn" data-est="lembrei:${t.id}"><b>Lembrei</b><span>${t.reviews+1>=REV.length?'Assunto dominado':`Próxima em ${REV[t.reviews+1]} dias`}</span></button>`
     :`<button class="btn${acaba?'':' pri'}" data-est="parte:${t.id}"><b>Ainda não</b><span>Ele volta no plano</span></button><button class="btn${acaba?' pri':''}" data-est="fim:${t.id}"><b>Terminei</b><span>Primeira revisão amanhã</span></button>`}</div>
    <button type="button" class="est-lk" data-estses="volta">Voltar</button></section>`}
  if(s)return`<section class="est-agora">${topo}<div class="est-rel"><b id="estRel" role="timer">${relogio()}</b><span>${s.ini?'':'Pausado. '}Previsto: ${tempo(q.min)}</span></div>${passos(q)}
    <div class="est-acao"><button class="btn est-cta" data-estses="fim">Terminar sessão</button><button class="btn" data-estses="pausa">${s.ini?'Pausar':'Continuar'}</button><button type="button" class="est-lk" data-estses="sai">Cancelar</button></div></section>`;
  return`<section class="est-agora">${topo}<p class="est-pq">${porque(q)}</p>${etapas(E.t.find(t=>t.id===q.t.id),q.kind)}
    <div class="est-acao"><button class="btn est-cta" data-estses="vai:${q.t.id}:${q.kind}:${q.min}">Começar · ${tempo(q.min)}</button><button type="button" class="est-lk" data-estses="ja:${q.t.id}">Já ${rev?'revisei':'estudei'}</button></div></section>`};
 const escolha=()=>`<details class="est-outro"><summary>Escolher outro assunto</summary><form id="estReg"><select id="er-t" required aria-label="Assunto"><option value="">Escolher…</option>${[...new Set(E.t.map(t=>t.subject))].map(m=>`<optgroup label="${esc(m)}">${E.t.filter(t=>t.subject===m).map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</optgroup>`).join('')}</select><button class="btn hot fx-add">Usar este</button></form></details>`;
 const inicio=n=>`<ol class="est-inicio" aria-label="Preparação">${['Assuntos','Tempo livre','Estudar'].map((e,i)=>`<li class="${i<n?'ok':i===n?'on':''}"${i===n?' aria-current="step"':''}>${e}</li>`).join('')}</ol>`;

 const vHoje=()=>{
  const h=today(),p=plano();
  if(!E.t.length)return`${inicio(0)}<section class="fx-card fx-top est-vazio"><h3>Primeiro, a lista de assuntos</h3><p>${LISTA.reduce((a,m)=>a+m[1].length,0)} assuntos baseados no programa do ENARE. Você pode mudar tudo depois.</p><button class="btn hot fx-add" id="estLista">Criar minha lista</button></section>`;
  if(!E.p&&!E.l.length)return`${inicio(1)}<section class="fx-card fx-top"><header><h3>Quanto tempo você tem por dia?</h3></header>${formPlano('Salvar e começar')}</section>`;
  const f=fila(),dias=p.exam_date?entre(h,p.exam_date):null,fez=E.l.filter(l=>l.date===h),min=minDe(h,h),livre=p.week[dow(h)]||0;
  const pct=livre?Math.min(100,min/livre*100):min?100:0,am=conta(7).plano.slice(1),prox=am.find(d=>d.itens.length);
  const vazio=()=>{const t=dias===0?'Hoje é a prova. Boa sorte!':min?'Estudo de hoje feito!':livre?'Nada pendente hoje.':'Hoje é dia livre.';
   return`<section class="est-agora"><h3 id="estFoco" tabindex="-1">${t}</h3>${prox&&dias!==0?`<p class="est-pq">Próximo: ${esc(prox.itens[0].t.name)}, ${entre(h,prox.date)===1?'amanhã':DOW[dow(prox.date)].toLowerCase()+' '+ddmm(prox.date)}.</p>`:''}${dias===0?'':`<div class="est-acao"><button class="btn est-cta" data-estses="extra">${min?'Estudar mais um pouco':'Estudar mesmo assim'}</button></div>`}</section>`};
  const cont=k=>E.t.filter(t=>t.status===k).length;
  return`${E.feito?`<p class="est-ok" role="status">${esc(E.feito)}</p>`:''}<div class="fx-row">
   <div class="est-col">${f.length?cartao(f[0]):vazio()}${E.ses||E.fim?'':escolha()}</div>
   <section class="fx-card"><header><h3>Hoje</h3><span class="fx-d">${tempo(min)} de ${tempo(livre)}</span></header>
    <span class="fx-track est-dt"><b style="width:${pct}%;background:#3E7C59"></b></span>
    ${fez.length||f.length?`<ol class="est-fila">${[...fez].reverse().map(l=>`<li class="ok"><i aria-hidden="true">✓</i><span>${esc(l.title)}</span><em>${tempo(l.minutes)}</em></li>`).join('')}${f.map((q,i)=>`<li class="${i?'':'on'}"><i aria-hidden="true">${fez.length+i+1}</i><span>${q.kind==='revisao'?'Revisar: ':''}${esc(q.t.name)}</span><em>${i?tempo(q.min):'Agora'}</em></li>`).join('')}</ol>`:'<p class="note">Sem tarefas hoje.</p>'}
    ${am.length?`<details class="est-prox"><summary>Próximos dias</summary>${am.map(d=>`<div class="est-dia"><b>${DOW[dow(d.date)]} ${ddmm(d.date)}</b>${d.itens.length?`<ul>${d.itens.map(q=>`<li><i style="background:${cor(q.t.subject)}"></i><span>${q.kind==='revisao'?'Revisar: ':''}${esc(q.t.name)}</span><em>${tempo(q.min)}</em></li>`).join('')}</ul>`:'<span class="fx-d">livre</span>'}</div>`).join('')}</details>`:''}
   </section></div>
  <section class="fx-card"><header><h3>Seu caminho</h3><span class="fx-d">${E.t.length} assuntos</span></header>
   <ol class="est-cam">${[['novo','Não vi',''],['estudando','Estudando',''],['revisar','Revisando','1, 7 e 30 dias depois'],['domino','Domino','lembrou nas três']].map(([k,n,x])=>`<li class="${k}"><b>${cont(k)}</b><span>${n}</span>${x?`<em>${x}</em>`:''}</li>`).join('')}</ol></section>`};

 const vAssuntos=()=>{
  const mats=[...new Set(E.t.map(t=>t.subject))],atual=E.t.length?fila()[0]?.t.id:null;
  if(!E.t.length)return vHoje();
  return`<section class="fx-card fx-top"><header><h3>Assuntos</h3><button type="button" class="btn est-ver" data-estedita aria-pressed="${E.edita}">${E.edita?'Concluir':'Editar lista'}</button></header>${E.t.some(t=>NOVOS.includes(t.name))?'':`<div class="est-edital"><p>Faltam ${NOVOS.length} assuntos do edital e das últimas provas do ENARE. Alimentação coletiva quase não caiu.</p><button type="button" class="btn hot" id="estEdital">Ajustar ao ENARE</button></div>`}
   ${mats.map(m=>{const ts=E.t.filter(t=>t.subject===m),ok=ts.filter(feito).length,ab=E.aberto.has(m);return`<div class="est-mat"><button type="button" class="est-cab" data-estmat="${esc(m)}" aria-expanded="${ab}"><i style="background:${cor(m)}"></i><b>${esc(m)}</b><em>${ok}/${ts.length}</em><span class="fx-track"><b style="width:${ok/ts.length*100}%;background:${cor(m)}"></b></span></button>
    ${ab?`${LISTA.some(x=>x[0]===m)?`<button type="button" class="btn est-ver" data-matver="${esc(m)}">Ver materiais</button>`:''}<ul class="${E.edita?'ed':''}">${ts.map(t=>`<li><div class="fx-t"><b title="${esc(t.name)}">${esc(t.name)}</b><span>${E.edita?tempo(t.minutes):`${STATUS[t.status]}${t.status==='revisar'&&t.next_review?' em '+ddmm(t.next_review):t.status==='estudando'?`: ${tempo(gastou(t))} de ${tempo(t.minutes)}`:''}${t.id===atual?' · é o próximo':''}`}</span></div>
     ${E.edita?`<select data-estst="${t.id}" aria-label="Situação de ${esc(t.name)}">${Object.entries(STATUS).map(([k,v])=>`<option value="${k}"${k===t.status?' selected':''}>${v}</option>`).join('')}</select>
     <select data-estpeso="${t.id}" aria-label="Importância de ${esc(t.name)}">${[[1,'Pouca'],[2,'Média'],[3,'Muita']].map(([k,n])=>`<option value="${k}"${k===t.weight?' selected':''}>${n}</option>`).join('')}</select>${delBtn('study_topics',t.id,'×')}`:`<button type="button" class="btn" data-estfoco="${t.id}" aria-label="${feito(t)?'Revisar':'Estudar'} ${esc(t.name)}">${feito(t)?'Revisar':'Estudar'}</button>`}</li>`).join('')}</ul>`:''}</div>`}).join('')}
   ${E.edita?`<form class="fx-quick est-novo" id="estNovo"><label class="fx-desc">Novo assunto<input id="en-n" required maxlength="140" placeholder="Ex.: Nutrição no diabetes gestacional"></label>
    <label>Matéria<input id="en-m" required maxlength="60" list="en-l"><datalist id="en-l">${mats.map(m=>`<option value="${esc(m)}">`).join('')}</datalist></label>
    <label>Minutos<input id="en-t" type="number" inputmode="numeric" min="10" max="1200" value="60" required></label>
    <label>Importância<select id="en-p"><option value="1">Pouca</option><option value="2" selected>Média</option><option value="3">Muita</option></select></label><button class="btn hot fx-add">Adicionar</button></form>`:''}
  </section>`};

 /* dia em que o plano termina de passar por todos os assuntos; null se passar de dois anos */
 const previsao=()=>{
  const p=plano(),novos=E.t.filter(t=>!feito(t)).length,sem=p.week.reduce((a,b)=>a+b,0);if(!novos||!sem)return null;
  const falta=E.t.reduce((a,t)=>a+(feito(t)?0:Math.max(30,t.minutes-gastou(t))),0),dias=Math.min(730,Math.ceil(falta/sem*7*2.2)+21);
  let n=0;for(const d of montaPlano({topics:E.t,log:E.l,week:p.week,prova:null,hoje:today(),dias}).plano)for(const q of d.itens)if(q.fim&&++n===novos)return d.date;return null};
 /* dias seguidos de estudo; dia sem horas livres não quebra, nem o dia de hoje ainda em aberto */
 const sequencia=()=>{const w=plano().week,ds=new Set(E.l.map(l=>l.date)),pri=[...ds].sort()[0];if(!pri)return 0;let n=0;for(let d=today();d>=pri;d=mais(d,-1)){if(ds.has(d))n++;else if(d!==today()&&w[dow(d)])break}return n};
 const vGeral=()=>{
  if(!E.t.length)return vHoje();
  const p=plano(),h=today(),pesoT=E.t.reduce((a,t)=>a+t.weight,0),pesoF=E.t.filter(feito).reduce((a,t)=>a+t.weight,0),nf=E.t.filter(feito).length;
  const dias=p.exam_date?entre(h,p.exam_date):null,ini=weekStart(h),metaS=p.week.reduce((a,b)=>a+b,0),fezS=minDe(ini,mais(ini,6)),seq=sequencia(),estudou=new Set(E.l.map(l=>l.date));
  const semanas=[...Array(8)].map((_,i)=>{const w=mais(ini,(i-7)*7);return{l:ddmm(w),t:'Semana de '+ddmm(w),v:Math.round(minDe(w,mais(w,6))/6)/10}});
  const FASES=['domino','revisar','estudando','novo'],NOME={novo:'Não vi',estudando:'Estudando',revisar:'Revisando',domino:'Domino'},qt=(l,k)=>l.filter(t=>t.status===k).length;
  const fim=E.p?previsao():null,tarde=fim&&dias!==null&&dias>=0&&fim>=p.exam_date;
  const prev=!E.p?'Diga quantas horas livres você tem para ver a previsão.':nf===E.t.length?'Você já passou por todos os assuntos. Agora é manter as revisões.':!fim?'Com as horas de hoje, o plano passa de dois anos.':tarde?`No ritmo do plano, você só passaria por todos os assuntos em ${fmtDate(fim)}, depois da prova.`:`No ritmo do plano, você passa por todos os assuntos até ${fmtDate(fim)}${dias>0?`, ${entre(fim,p.exam_date)} dias antes da prova`:''}.`;
  const revs=E.t.filter(t=>t.status==='revisar'&&t.next_review).sort((a,b)=>a.next_review<b.next_review?-1:a.next_review>b.next_review?1:b.weight-a.weight);
  return`<div class="fx-kpis rot-kpis est-kpis">
   ${dias===null?kpi('bal','Prova','—','sem data'):kpi('bal',esc(p.exam||'Prova'),dias>1?dias+' dias':dias===1?'Amanhã':dias===0?'Hoje':'Feita',fmtDate(p.exam_date))}
   ${ringKpi(pesoT?pesoF/pesoT*100:0,'Conteúdo',`${nf} de ${E.t.length} assuntos`)}
   ${ringKpi(metaS?fezS/metaS*100:0,'Semana',`${tempo(fezS)} de ${tempo(metaS)}`,'#2F7FA8')}
   <div class="fx-kpi est-seq"><span class="fx-k">Sequência</span><b>${seq===1?'1 dia':seq+' dias'}</b><span class="fx-d">${seq?'de estudo':'comece hoje'}</span><span class="est-7" role="img" aria-label="Últimos 7 dias: ${[...Array(7)].filter((_,i)=>estudou.has(mais(h,-i))).length} com estudo">${[...Array(7)].map((_,i)=>{const d=mais(h,i-6);return`<i class="${estudou.has(d)?'on':''}${d===h?' hj':''}"></i>`}).join('')}</span></div>
   ${CI.cartao(evo())}
  </div>
  <div class="est-edital est-prev"><p>${prev}</p>${!E.p||tarde||(!fim&&nf<E.t.length)?`<button type="button" class="btn" data-estaba="plano">Ajustar horas</button>`:''}</div>
  <div class="fx-row">
   <section class="fx-card"><header><h3>Por matéria</h3></header>
    <ul class="est-leg">${FASES.map(k=>`<li><i class="${k}"></i>${NOME[k]} <b>${qt(E.t,k)}</b></li>`).join('')}</ul>
    <ul class="est-mats">${[...new Set(E.t.map(t=>t.subject))].map(m=>{const l=E.t.filter(t=>t.subject===m),txt=FASES.filter(k=>qt(l,k)).map(k=>NOME[k]+': '+qt(l,k)).join(', ');return`<li><button type="button" data-estir="${esc(m)}" title="${txt}" aria-label="${esc(m)}. ${txt}. Abrir assuntos"><b>${esc(m)}</b><em>${l.filter(feito).length} de ${l.length}</em><span class="est-pilha" aria-hidden="true">${FASES.map(k=>qt(l,k)?`<i class="${k}" style="flex:${qt(l,k)}"></i>`:'').join('')}</span></button></li>`}).join('')}</ul></section>
   <div class="est-col">
    <section class="fx-card"><header><h3>Próximas revisões</h3>${revs.length>5?`<span class="fx-d">5 de ${revs.length}</span>`:''}</header>${revs.length?`<ul class="est-revs">${revs.slice(0,5).map(t=>`<li><div class="fx-t"><b>${esc(t.name)}</b><span>${t.next_review<=h?'Para hoje':t.next_review===mais(h,1)?'Amanhã':ddmm(t.next_review)}</span></div>${t.next_review<=h?`<button type="button" class="btn" data-estfoco="${t.id}" aria-label="Revisar ${esc(t.name)}">Revisar</button>`:''}</li>`).join('')}</ul>`:'<p class="note">Aparecem quando você termina um assunto.</p>'}</section>
    <section class="fx-card"><header><h3>Horas por semana</h3></header>${miniBars(semanas,{color:'#6B4C8A',goal:metaS/60,fmt:v=>v+'h'})}</section>
   </div></div>`};

 const vPlano=()=>{
  const h=today(),{falta,cabe}=conta(1);
  return`${cabe!==null&&cabe<falta?`<p class="est-aviso">Faltam ${tempo(falta)} de estudo e revisão, e cabem ${tempo(cabe)} até a prova. Aumente as horas ou tire assuntos de pouca importância.</p>`:''}
  <section class="fx-card fx-top"><header><h3>Prova e horas livres</h3></header>${formPlano()}</section>
  <section class="fx-card"><header><h3>Últimos registros</h3></header>${E.l.length?`<ul class="fx-list">${E.l.slice(0,8).map(l=>{const t=E.t.find(t=>t.id===l.topic_id);return`<li><span class="fx-ic" style="background:${t?cor(t.subject):'#25344F'}" aria-hidden="true">${l.kind==='revisao'?'↻':'✎'}</span><div class="fx-t"><b>${esc(l.title)}</b><span>${l.date===h?'Hoje':fmtDate(l.date)}</span></div><b class="fx-v">${tempo(l.minutes)}</b>${delBtn('study_log',l.id,'×')}</li>`}).join('')}</ul>`:'<p class="note">Nenhum estudo registrado ainda.</p>'}</section>`};

 E.view=()=>{
  if(E.erro)return'<p class="note">Não foi possível carregar os estudos.</p>';
  if(!E.pronto)return'<p class="note">Carregando…</p>';
  return`<div class="est-abas" role="group" aria-label="Estudos">${[['hoje','Hoje'],['geral','Visão geral'],['assuntos','Assuntos'],['mat','Materiais'],['plano','Plano']].map(([k,n])=>`<button type="button" data-estaba="${k}" aria-pressed="${E.aba===k}">${n}${k==='hoje'&&E.ses?'<i title="Sessão aberta"></i>':''}</button>`).join('')}</div>${{hoje:vHoje,geral:vGeral,assuntos:vAssuntos,mat:MT.view,plano:vPlano}[E.aba]()}`;
 };
 /* redesenha e leva a tela e o leitor de tela para a tarefa */
 const mostra=()=>{render();const f=$('estFoco');if(!f)return;f.focus({preventScroll:true});const r=f.closest('section').getBoundingClientRect();if(r.top<70||r.top>innerHeight*.6)scrollTo({top:Math.max(0,scrollY+r.top-90)})};

 E.click=async b=>{
  if(b.dataset.matver)E.aba='mat';
  if(MT.click(b))return true;
  if(b.dataset.cie){CI.abre(b.dataset.cie);return true}
  if(b.dataset.estaba){E.aba=b.dataset.estaba;E.feito=null;render();document.querySelector(`[data-estaba="${E.aba}"]`)?.focus({preventScroll:true});return true}
  if(b.dataset.estquest!==undefined){E.aba='mat';MT.abre('questao');render();$('estMateriais')?.scrollIntoView({block:'start'});return true}
  if(b.dataset.estedita!==undefined){E.edita=!E.edita;if(E.edita&&!E.aberto.size&&E.t[0])E.aberto.add(E.t[0].subject);render();return true}
  if(b.dataset.estfoco){if(E.ses&&E.ses.id!==b.dataset.estfoco){toast('Termine ou cancele a sessão aberta antes.');E.aba='hoje';mostra();return true}E.foco=b.dataset.estfoco;E.aba='hoje';E.fim=false;E.feito=null;mostra();return true}
  if(b.dataset.estses){
   const [ato,id,kind,min]=b.dataset.estses.split(':'),s=E.ses;E.feito=null;
   if(ato==='vai'){guarda({id,kind,min:Number(min),ac:0,ini:Date.now()});E.fim=false}
   if(ato==='pausa'&&s)guarda(s.ini?{...s,ac:s.ac+Date.now()-s.ini,ini:null}:{...s,ini:Date.now()});
   if(ato==='fim'&&s){guarda({...s,ac:s.ac+(s.ini?Date.now()-s.ini:0),ini:null});E.fim=true}
   if(ato==='ja'){E.foco=id;E.fim=true}
   if(ato==='volta')E.fim=false;
   if(ato==='sai'){if(passou()>=2&&!E.certeza){E.certeza=true;b.textContent='Descartar o tempo?';setTimeout(()=>{E.certeza=false;if(b.isConnected)b.textContent='Cancelar'},4000);return true}E.certeza=false;guarda(null)}
   if(ato==='extra')E.extra=FATIA;
   mostra();return true}
  if(b.dataset.estir){E.aberto=new Set([b.dataset.estir]);E.edita=false;E.aba='assuntos';render();const e=document.querySelector(`[data-estmat="${CSS.escape(b.dataset.estir)}"]`);e?.focus({preventScroll:true});e?.scrollIntoView({block:'center'});return true}
  if(b.dataset.estmat){const m=b.dataset.estmat;E.aberto.has(m)?E.aberto.delete(m):E.aberto.add(m);render();return true}
  if(b.id==='estLista'){
   b.disabled=true;let pos=0;const linhas=LISTA.flatMap(([subject,ts])=>ts.map(([name,weight,minutes])=>({subject,name,weight,minutes,pos:pos++})));
   const {data,error}=await sb.from('study_topics').insert(linhas).select();if(error){b.disabled=false;toast('Não foi possível criar a lista.');return true}
   E.t=data.sort((a,b)=>a.pos-b.pos);render();toast('Lista criada.');return true}
  if(b.id==='estEdital'){
   b.disabled=true;let pos=Math.max(0,...E.t.map(t=>t.pos));
   const linhas=LISTA.flatMap(([subject,ts])=>ts.filter(x=>NOVOS.includes(x[0])).map(([name,weight,minutes])=>({subject,name,weight,minutes,pos:++pos})));
   const {data,error}=await sb.from('study_topics').insert(linhas).select();if(error){b.disabled=false;toast('Não foi possível ajustar.');return true}
   E.t.push(...data.sort((a,b)=>a.pos-b.pos));
   /* só muda o peso que ainda está como veio na primeira lista */
   try{await Promise.all(PESOS.map(([n,de,para])=>{const t=E.t.find(t=>t.name===n&&t.weight===de);return t&&salva(t,{weight:para})}));toast('Lista ajustada ao ENARE.')}catch(e){toast('Os assuntos entraram, mas alguns pesos não mudaram.')}
   render();return true}
  if(b.dataset.est){
   const [ato,id]=b.dataset.est.split(':'),t=E.t.find(x=>x.id===id),min=Math.max(1,Math.min(600,parseInt($('ef-m').value)||1));if(!t)return true;
   const cedo=t.status==='domino'||t.next_review>today();let msg='';
   b.closest('.est-resp').querySelectorAll('button').forEach(x=>x.disabled=true);
   try{
    if(ato==='parte'){await anota(t,'estudo',min);if(t.status==='novo')await salva(t,{status:'estudando'});msg='Registrado: '+tempo(min)+'. Este assunto volta no plano.'}
    if(ato==='fim'){await anota(t,'estudo',min);await salva(t,fecha());msg='Assunto terminado. Primeira revisão em '+ddmm(t.next_review)+'.'}
    if(ato==='lembrei'){await anota(t,'revisao',min);const k=t.reviews+1;
     if(cedo)msg=t.status==='domino'?'Reforço registrado.':'Registrado. A revisão de '+ddmm(t.next_review)+' continua marcada.';
     else if(k>=REV.length){await salva(t,{status:'domino',reviews:k,next_review:null});msg='Assunto dominado!'}
     else{await salva(t,{reviews:k,next_review:proxima(today(),k,plano().exam_date)});msg='Próxima revisão em '+ddmm(t.next_review)+'.'}}
    if(ato==='esqueci'){await anota(t,'revisao',min);await salva(t,fecha());msg='Sem problema: ele volta em '+ddmm(t.next_review)+'.'}
   }catch(e){toast('Não foi possível salvar.');b.closest('.est-resp')?.querySelectorAll('button').forEach(x=>x.disabled=false);return true}
   guarda(null);E.foco=null;E.fim=false;E.extra=0;E.feito=msg;mostra();if(E.subiu){const u=E.subiu;E.subiu=null;setTimeout(()=>CI.subiu(...u),500)}return true}
  return false;
 };
 E.submit=async f=>{
  if(!['estPlano','estReg','estNovo'].includes(f.id))return false;
  const b=f.querySelector('button.fx-add');b.disabled=true;
  try{
   if(f.id==='estPlano'){const r={exam:$('ep-nome').value.trim(),exam_date:$('ep-data').value||null,week:DOW.map((_,i)=>Math.max(0,Math.min(960,Math.round((parseFloat($('ep-h'+i).value)||0)*60))))};
    const ontem=mais(today(),-1),v=E.l.length&&String(plano().week)!==String(r.week)&&!(E.p?.evo?.d>=ontem)?evo({hoje:ontem,fechado:true}):null;
    const {data,error}=await sb.from('study_plan').upsert({user_id:S.user.id,...r}).select().single();if(error)throw error;const novo=!E.p;E.p=data;
    /* dias do plano mudaram: guarda a evolução até ontem, para o plano novo não mexer no passado */
    if(v){const k={d:ontem,p:v.pontos,m:v.pico};E.p.evo=k;const g=await sb.from('study_plan').update({evo:k}).eq('user_id',S.user.id);if(g.error)console.error(g.error)}
    if(novo&&E.aba==='hoje'){mostra();return true}toast('Plano atualizado.')}
   if(f.id==='estReg'){E.foco=$('er-t').value||null;E.feito=null;mostra();return true}
   if(f.id==='estNovo'){const r={name:$('en-n').value.trim(),subject:$('en-m').value.trim(),minutes:Math.max(10,Math.min(1200,parseInt($('en-t').value)||60)),weight:Number($('en-p').value),pos:Math.max(0,...E.t.map(t=>t.pos))+1};
    if(!r.name||!r.subject)throw 0;const {data,error}=await sb.from('study_topics').insert(r).select().single();if(error)throw error;E.t.push(data);E.aberto.add(data.subject);toast('Assunto adicionado.')}
   render();
  }catch(e){toast('Não foi possível salvar.');b.disabled=false}
  return true;
 };
 E.change=async s=>{
  if(MT.change(s))return true;
  const id=s.dataset.estst||s.dataset.estpeso;if(!id)return false;const t=E.t.find(x=>x.id===id);
  const r=s.dataset.estpeso?{weight:Number(s.value)}:s.value==='revisar'?fecha():{status:s.value,reviews:s.value==='domino'?REV.length:0,next_review:null};
  try{await salva(t,r)}catch(e){toast('Não foi possível salvar.')}render();return true;
 };
 E.tempo=tempo;
 E.apaga=(tbl,id)=>{if(tbl==='study_topics'){E.t=E.t.filter(t=>t.id!==id);E.l.forEach(l=>{if(l.topic_id===id)l.topic_id=null})}else E.l=E.l.filter(l=>l.id!==id)};
 E.noDia=d=>({min:minDe(d,d),prova:E.p&&E.p.exam_date===d?(E.p.exam||'Prova'):''});
 E.avisos=()=>{
  if(!E.pronto||!E.t.length)return[];const h=today(),p=plano(),out=[],dias=p.exam_date?entre(h,p.exam_date):null;
  if(dias!==null&&dias>=0&&dias<=7)out.push({id:'prova-'+h,t:dias===0?'A prova é hoje':dias===1?'A prova é amanhã':`Faltam ${dias} dias para a prova`,b:p.exam||''});
  const hj=conta(1).plano[0],resta=hj?hj.itens.reduce((a,q)=>a+q.min,0):0;
  if(resta)out.push({id:'estudo-'+h,t:'Estudo de hoje: '+tempo(resta),b:hj.itens.map(q=>q.t.name).slice(0,2).join(', ')});
  return out;
 };
 return E;
}

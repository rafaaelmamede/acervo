/* Músicas: o rádio, a opinião ao lado e a discoteca. Carregado só quando a página abre.
 * - Cada publicação do tipo "musica" é uma estação do mostrador; a mais nova fica à esquerda.
 * - O som é o trecho de cerca de 30 segundos do iTunes, buscado pelo código guardado em links (itf = faixa, ita = álbum).
 * - Com o link do Spotify, YouTube ou Deezer em links.ouvir, "Ouvir inteira" abre o tocador oficial.
 * - "Ouvindo agora" e "Quero ouvir" usam a wishlist (status lendo e fila).
 */
export function criaMusica({S,sb,$,esc,imgUrl,fmtDate,stars,tools,render,toast,hashN,SPINE,pfTocador,cleanLinks,view,REDUCE}){
const TIPO={musica:'Música',album:'Álbum'},tipo=p=>p.media==='album'?'album':'musica';
const M={toca:false,espera:false,inteira:false,filtro:''},trechos=new Map(),buscados=new Set();
const lista=()=>S.posts.filter(p=>p.kind==='musica');
const atual=()=>{const l=lista();return l.find(p=>p.id===S.pick.musica)||l[0]};
const pos=(i,n)=>n<2?.5:.05+.9*i/(n-1);
const freq=(i,n)=>(88+pos(i,n)*20).toFixed(1).replace('.',',');
const lk=p=>cleanLinks(p.links),chave=p=>{const L=lk(p);return tipo(p)==='album'?(L.ita?'a'+L.ita:''):(L.itf?'f'+L.itf:'')};
const capa=(p,cls='')=>{const im=imgUrl(p.img);return`<span class="mu-capa ${cls}" style="--c:${SPINE[hashN(p.id||p.title)%SPINE.length]}">${im?`<img src="${im}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<b>${esc(p.title)}</b>`}</span>`};

/* ---------- som ---------- */
const som=new Audio();som.preload='none';
let chiadoCtx=null;
function chiado(){
 try{chiadoCtx=chiadoCtx||new AudioContext();const c=chiadoCtx,n=c.sampleRate*.28|0,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
  const s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=.05;s.connect(g).connect(c.destination);s.start()}catch(e){}
}
/* busca os trechos de todas as estações de uma vez, para o toque em "Ouvir" responder na hora */
async function busca(l){
 const novos=l.map(chave).filter(k=>k&&!trechos.has(k)&&!buscados.has(k));if(!novos.length)return;
 novos.forEach(k=>buscados.add(k));
 const pega=async(t)=>{const ids=novos.filter(k=>k[0]===t).map(k=>k.slice(1));
  for(let i=0;i<ids.length;i+=40){const lote=ids.slice(i,i+40);
   try{const c=new AbortController(),tm=setTimeout(()=>c.abort(),9000);
    const r=await fetch(`https://itunes.apple.com/lookup?id=${lote.join(',')}&country=BR${t==='a'?'&entity=song&limit=1':''}`,{signal:c.signal}).finally(()=>clearTimeout(tm));if(!r.ok)throw 0;
    const j=await r.json();for(const x of j.results||[]){if(x.wrapperType!=='track')continue;const k=t==='a'?'a'+x.collectionId:'f'+x.trackId;if(/^https:\/\/[\w.-]+\.apple\.com\//.test(x.previewUrl||'')&&!trechos.has(k))trechos.set(k,{url:x.previewUrl,faixa:x.trackName||''})}
    lote.forEach(id=>{if(!trechos.has(t+id))trechos.set(t+id,null)});
   }catch(e){lote.forEach(id=>buscados.delete(t+id))}}};
 await Promise.all([pega('f'),pega('a')]);
}
async function ouve(){
 const p=atual();if(!p)return;
 if(M.inteira){M.inteira=false;pinta(true)}
 const k=chave(p);
 if(k&&!trechos.has(k)){M.espera=true;liga();await busca([p]);for(let i=0;i<30&&!trechos.has(k)&&buscados.has(k);i++)await new Promise(r=>setTimeout(r,300));M.espera=false;if(atual()?.id!==p.id||view()!=='musicas')return liga()}
 const t=k&&trechos.get(k);
 if(!t){para();toast(k&&!trechos.has(k)?'Sem conexão para buscar o trecho.':'Esta estação não tem trecho para tocar.');return}
 som.src=t.url;M.toca=true;liga();
 try{await som.play()}catch(e){if(e.name==='AbortError')return;para();toast(e.name==='NotAllowedError'?'Toque em Ouvir de novo.':'Não foi possível tocar agora.')}
}
function para(){M.toca=M.espera=false;som.pause();liga()}
som.addEventListener('ended',()=>{const l=lista(),i=l.indexOf(atual());
 for(let n=1;n<l.length;n++){const p=l[(i+n)%l.length];if(trechos.get(chave(p))){sintoniza(p.id);return}}
 para()});
som.addEventListener('timeupdate',()=>$('radio')?.style.setProperty('--ja',som.duration?som.currentTime/som.duration:0));
som.addEventListener('error',()=>{if(M.toca){para();toast('Não foi possível tocar agora.')}});

/* ---------- tela ---------- */
const visor=(p,i,n)=>`<span class="ra-fm">${freq(i,n)}</span><span class="ra-nome"><b>${esc(p.title)}</b><i>${esc(M.toca&&tipo(p)==='album'&&trechos.get(chave(p))?.faixa||p.meta||'')}</i></span>`;
const IPLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5.500v13l11-6.500z"/><path class="i-pausa" d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>';
function radio(l,p){
 const n=l.length,i=l.indexOf(p),marcas=Array.from({length:21},(_,k)=>`<i style="left:${k*5}%"${k%4===0?` data-n="${88+k}"`:''}></i>`).join('');
 return`<div class="ra${M.toca?' on':''}${M.espera?' espera':''}" id="radio" style="--p:${pos(i,n)};--giro:${i*40}deg">
  <div class="ra-vidro"><div class="ra-escala" aria-hidden="true">${marcas}${l.map((x,k)=>`<u style="left:${pos(k,n)*100}%"></u>`).join('')}<em></em></div>
   <input type="range" id="ra-dial" min="0" max="${n-1}" step="1" value="${i}"${n<2?' disabled':''} aria-label="Sintonizar" aria-valuetext="${esc(p.title)}">
   <div class="ra-visor" id="ra-visor" aria-live="polite">${visor(p,i,n)}</div></div>
  <div class="ra-base"><button class="ra-bot" id="ra-play" data-mu="ouvir" aria-label="${M.toca?'Parar':'Ouvir o trecho'}"><span class="ra-disco">${IPLAY}</span><span class="ra-rot" id="ra-rot">${M.toca?'Parar':'Ouvir'}</span></button>
   <div class="ra-tela" id="ra-tela" aria-hidden="true">${capa(p)}</div>
   <button class="ra-bot" id="ra-sint" data-mu="proxima" aria-label="Próxima estação"${n<2?' disabled':''}><span class="ra-disco giro"></span><span class="ra-rot">Sintonia</span></button></div>
 </div>`}
function fora(p){
 const L=lk(p),q=encodeURIComponent(`${p.title} ${String(p.meta||'').replace(/,?\s*\d{4}\s*$/,'')}`.trim()),a=[];
 a.push(['Spotify',`https://open.spotify.com/search/${q}`],['YouTube',`https://www.youtube.com/results?search_query=${q}`],['Deezer',`https://www.deezer.com/search/${q}`]);
 if(L.ita)a.push(['Apple Music',`https://music.apple.com/br/album/${L.ita}${tipo(p)==='musica'&&L.itf?'?i='+L.itf:''}`]);
 const o=L.ouvir&&pfTocador(L.ouvir)?.onde;
 return`<p class="ext">${a.filter(x=>x[0]!==o).map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${n}</a>`).join('')}</p>`}
function opiniao(p){
 const o=lk(p).ouvir,t=o&&pfTocador(o);
 return`<article class="mu-op" id="mu-op"><span class="kind">${TIPO[tipo(p)]}, ${esc(fmtDate(p.date))}</span><h3>${esc(p.title)}</h3>${p.meta?`<p class="meta">${esc(p.meta)}</p>`:''}${stars(p.rating)}
  ${p.body?`<p class="body">${esc(p.body)}</p>`:'<p class="note">Sem opinião escrita ainda.</p>'}
  ${t?M.inteira?`<iframe class="mu-toc" src="${esc(t.src)}" title="Tocador do ${t.onde}" style="${t.alt?`height:${t.alt}px`:'aspect-ratio:16/9'}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>`:`<button class="btn hot" data-mu="inteira">Ouvir no ${t.onde}</button>`:''}
  ${fora(p)}${tools(p)}</article>`}
function agora(){
 const L=S.wish.filter(w=>w.kind==='musica'&&w.status==='lendo');if(!L.length)return'';
 return`<section class="mu-agora" aria-label="Ouvindo agora"><b class="mu-t">Ouvindo agora</b><ul>${L.map(w=>`<li>${capa(w,'p')}<span class="mu-n"><b>${esc(w.title)}</b>${w.meta?`<i>${esc(w.meta)}</i>`:''}</span>${S.owner?`<span class="mu-a"><button class="btn" data-wdone="${esc(w.id)}">Dar opinião</button><button class="mini" data-mu="fila" data-id="${esc(w.id)}" aria-label="Voltar ${esc(w.title)} para a lista">×</button></span>`:''}</li>`).join('')}</ul></section>`}
function discoteca(l){
 const tem=['musica','album'].filter(t=>l.some(p=>tipo(p)===t)),f=tem.length>1&&tem.includes(M.filtro)?M.filtro:'',sel=atual();
 return`<section class="mu-disc" aria-label="Discoteca"><div class="wish-h"><b class="mu-t">Discoteca</b>${tem.length>1?`<div class="mf" role="group" aria-label="Filtrar por tipo">${[['','Tudo'],['musica','Músicas'],['album','Álbuns']].map(([k,t])=>`<button data-mu="filtro" data-f="${k}" aria-pressed="${f===k}">${t} <em>${k?l.filter(p=>tipo(p)===k).length:l.length}</em></button>`).join('')}</div>`:''}</div>
  <div class="mu-grade">${l.filter(p=>!f||tipo(p)===f).map(p=>`<button class="mu-item" data-mu="vai" data-id="${esc(p.id)}" aria-pressed="${p===sel}">${capa(p)}<b>${esc(p.title)}</b><i>${esc(p.meta||'')}</i>${p.rating?`<span class="ps" aria-label="${p.rating} de 5">${'★'.repeat(p.rating)}${'☆'.repeat(5-p.rating)}</span>`:''}</button>`).join('')}</div></section>`}
function tela(){
 const l=lista();busca(l);
 if(!l.length)return agora();
 const p=atual();return`<div class="mu-palco">${radio(l,p)}${opiniao(p)}</div>${agora()}${discoteca(l)}`}

/* troca só o que mudou, para o mostrador não perder o dedo nem o foco */
function liga(){const r=$('radio');if(!r)return;r.classList.toggle('on',M.toca);r.classList.toggle('espera',M.espera);if(!M.toca)r.style.setProperty('--ja',0);
 $('ra-rot').textContent=M.espera?'Buscando':M.toca?'Parar':'Ouvir';$('ra-play').setAttribute('aria-label',M.toca?'Parar':'Ouvir o trecho');const l=lista(),p=atual();if(p)$('ra-visor').innerHTML=visor(p,l.indexOf(p),l.length)}
function pinta(soOp){
 const l=lista(),p=atual(),i=l.indexOf(p),r=$('radio');if(!r||!p)return;
 $('mu-op').outerHTML=opiniao(p);if(soOp)return;
 r.style.setProperty('--p',pos(i,l.length));r.style.setProperty('--giro',i*40+'deg');
 $('ra-visor').innerHTML=visor(p,i,l.length);$('ra-tela').innerHTML=capa(p);
 const d=$('ra-dial');if(+d.value!==i)d.value=i;d.setAttribute('aria-valuetext',p.title);
 document.querySelectorAll('.mu-item').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===p.id));
}
let espT=0;
function sintoniza(id){
 if(atual()?.id===id)return;const tocava=M.toca||M.espera;S.pick.musica=id;M.inteira=false;pinta();
 clearTimeout(espT);if(tocava){som.pause();chiado();espT=setTimeout(ouve,260)}
}
const anda=n=>{const l=lista(),i=l.indexOf(atual());if(l.length>1)sintoniza(l[(i+n+l.length)%l.length].id)};
async function muda(id,status){
 const {error}=await sb.from('wishlist').update({status}).eq('id',id);if(error){toast('Não foi possível salvar.');return}
 const w=S.wish.find(x=>x.id===id);if(w)w.status=status;render()}

/* ---------- toques ---------- */
let girou=false;
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-mu]');if(!t)return;const a=t.dataset.mu;
 if(a==='ouvir'){if(M.toca||M.espera)para();else ouve()}
 else if(a==='proxima'){if(girou){girou=false;return}anda(1)}
 else if(a==='inteira'){para();M.inteira=true;pinta(true)}
 else if(a==='vai'){sintoniza(t.dataset.id);$('radio')?.scrollIntoView({behavior:REDUCE()?'auto':'smooth',block:'center'})}
 else if(a==='filtro'){M.filtro=t.dataset.f;render()}
 else if(a==='ouvindo')muda(t.dataset.id,'lendo');
 else if(a==='fila')muda(t.dataset.id,'fila');
});
document.addEventListener('input',e=>{if(e.target.id!=='ra-dial')return;const p=lista()[+e.target.value];if(p)sintoniza(p.id)});
/* o botão da direita também gira: a cada 28 graus, uma estação */
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest?.('#ra-sint');if(!b||b.disabled)return;girou=false;
 const r=b.firstElementChild.getBoundingClientRect(),ang=v=>Math.atan2(v.clientY-r.top-r.height/2,v.clientX-r.left-r.width/2)*180/Math.PI;let a=ang(e),ac=0;
 const mv=v=>{let d=ang(v)-a;a=ang(v);if(d>180)d-=360;if(d<-180)d+=360;ac+=d;while(Math.abs(ac)>=28){girou=true;const s=Math.sign(ac);ac-=28*s;anda(s)}};
 const fim=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',fim);removeEventListener('pointercancel',fim);setTimeout(()=>{girou=false},60)};
 addEventListener('pointermove',mv);addEventListener('pointerup',fim);addEventListener('pointercancel',fim);
});
addEventListener('hashchange',()=>{if(view()==='musicas')return;clearTimeout(espT);if(M.toca||M.espera)para();M.inteira=false});
return{tela};
}

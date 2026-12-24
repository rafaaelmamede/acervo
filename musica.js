/* Músicas: o rádio, a opinião ao lado e a discoteca. Carregado só quando a página abre.
 * - Cada publicação do tipo "musica" é uma estação do mostrador; a mais nova fica à esquerda.
 * - O som é o trecho de cerca de 30 segundos do iTunes, buscado pelo código guardado em links (itf = faixa, ita = álbum).
 * - Com o link do Spotify, YouTube ou Deezer em links.ouvir, "Ouvir inteira" abre o tocador oficial.
 * - Modo "Ao vivo": estações de verdade, do diretório aberto Radio Browser (sem chave). O som continua ao mudar de página, com um
 *   controle pequeno embaixo. As favoritas ficam no aparelho (localStorage).
 * - "Ouvindo agora" e "Quero ouvir" usam a wishlist (status lendo e fila).
 */
export function criaMusica({S,sb,$,esc,imgUrl,fmtDate,stars,tools,render,toast,hashN,SPINE,pfTocador,cleanLinks,view,REDUCE,empty}){
const TIPO={musica:'Música',album:'Álbum'},tipo=p=>p.media==='album'?'album':'musica';
const LS=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('acervo.'+k)||'null');localStorage.setItem('acervo.'+k,JSON.stringify(v))}catch(e){return null}};
const M={modo:LS('radioModo')==='vivo'?'vivo':'meu',toca:false,espera:false,inteira:false,filtro:''},trechos=new Map(),buscados=new Set();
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
 const p=atual();if(!p)return;paraVivo();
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
som.addEventListener('timeupdate',()=>M.modo==='meu'&&$('radio')?.style.setProperty('--ja',som.duration?som.currentTime/som.duration:0));
som.addEventListener('error',()=>{if(M.toca){para();toast('Não foi possível tocar agora.')}});

/* ---------- ao vivo ---------- */
const V={l:[],sel:null,on:false,espera:false,filtro:'',q:'',erro:false,carrega:false,vez:0,fav:(LS('radioFav')||[]).filter(x=>x&&x.id&&/^https:\/\//.test(x.url||''))};
const FILTROS=[['fav','Favoritas'],['top','Populares'],['piaui','Piauí',{state:'Piauí'}],['mpb','MPB',{tag:'mpb'}],['samba','Samba',{tag:'samba'}],['sertanejo','Sertanejo',{tag:'sertanejo'}],['forro','Forró',{tag:'forro'}],['rock','Rock',{tag:'rock'}],['jazz','Jazz',{tag:'jazz'}],['noticias','Notícias',{tag:'news'}],['gospel','Gospel',{tag:'gospel'}]];
V.filtro=V.fav.length?'fav':'top';
const SERV=['de1','de2','fi1','at1'].sort(()=>Math.random()-.5).map(x=>`https://${x}.api.radio-browser.info/json/`);
async function rb(cam){
 for(const s of[...SERV]){const c=new AbortController(),t=setTimeout(()=>c.abort(),7000);
  try{const r=await fetch(s+cam,{signal:c.signal});if(r.ok){const j=await r.json();SERV.unshift(SERV.splice(SERV.indexOf(s),1)[0]);return j}}catch(e){}finally{clearTimeout(t)}}
 return null}
const limpa=t=>String(t||'').replace(/\ufffd/g,'').replace(/\s+/g,' ').trim();
const chaveN=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\b(radio|fm|am|web|mhz)\b|[^a-z0-9]/g,'');
const estacao=x=>({id:x.stationuuid,nome:limpa(x.name).slice(0,70),url:x.url_resolved||x.url,ico:/^https:\/\//.test(x.favicon||'')&&!/w-logo|wordpress/i.test(x.favicon)?x.favicon:'',uf:limpa(x.state).slice(0,30)});
const boas=j=>{const v=new Set();return(j||[]).filter(x=>!x.hls&&/^https:\/\//.test(x.url_resolved||x.url||'')).map(estacao).filter(e=>{const k=chaveN(e.nome)||e.id;if(!e.nome||v.has(k))return false;v.add(k);return true})};
async function carregaVivo(){
 const vez=++V.vez,q=V.q.trim();V.erro=false;let l;
 if(!q&&V.filtro==='fav'){l=[...V.fav];
  /* o endereço de uma rádio pode mudar: atualiza as favoritas sem esperar */
  if(l.length)rb('stations/byuuid?uuids='+l.map(x=>x.id).join(',')).then(j=>{const n=new Map((j||[]).filter(x=>!x.hls).map(x=>[x.stationuuid,estacao(x)]));V.fav.forEach(f=>{const x=n.get(f.id);if(x&&/^https:/.test(x.url))f.url=x.url});LS('radioFav',V.fav)})}
 else{V.carrega=true;pintaLista();
  const p=new URLSearchParams({countrycode:'BR',hidebroken:'true',is_https:'true',order:'clickcount',reverse:'true',limit:'40',...(q?{name:q}:FILTROS.find(f=>f[0]===V.filtro)?.[2]||{})});
  const j=await rb('stations/search?'+p);if(vez!==V.vez)return;V.carrega=false;V.erro=!j;l=boas(j).slice(0,20)}
 if((V.on||V.espera)&&V.sel&&!l.some(x=>x.id===V.sel.id))l.unshift(V.sel);
 V.l=l;V.sel=l.find(x=>x.id===V.sel?.id)||l[0]||null;V.pronto=true;
 if(view()==='musicas'&&M.modo==='vivo'){pintaVivo();pintaLista()}
}
const ar=new Audio();ar.preload='none';let arT=0;
function ouveVivo(){
 const e=V.sel;if(!e)return;if(M.toca||M.espera)para();
 V.espera=true;V.on=false;clearTimeout(arT);ar.src=e.url;ligaVivo();
 arT=setTimeout(()=>{if(V.espera)falhou()},15000);
 ar.play().catch(x=>{if(x.name==='AbortError')return;if(x.name==='NotAllowedError'){paraVivo();toast('Toque em Ouvir de novo.')}else falhou()});
 /* o diretório pede esse aviso anônimo para contar as rádios mais ouvidas */
 fetch(SERV[0]+'url/'+encodeURIComponent(e.id)).catch(()=>{});
 if('mediaSession'in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:e.nome,artist:'Rádio ao vivo',album:'Acervo',artwork:e.ico?[{src:e.ico}]:[]})}catch(x){}}
}
function falhou(){if(!V.espera&&!V.on)return;paraVivo();toast('Esta rádio não respondeu. Tente outra.')}
function paraVivo(){clearTimeout(arT);if(!V.on&&!V.espera)return;V.on=V.espera=false;ar.pause();ar.removeAttribute('src');ar.load();if('mediaSession'in navigator)navigator.mediaSession.metadata=null;ligaVivo()}
ar.addEventListener('playing',()=>{if(!V.sel||!ar.src)return;clearTimeout(arT);V.on=true;V.espera=false;ligaVivo()});
ar.addEventListener('waiting',()=>{if(!V.on)return;clearTimeout(arT);arT=setTimeout(()=>{if(!V.on)return;V.on=false;V.espera=true;ligaVivo();arT=setTimeout(()=>{if(V.espera)falhou()},18000)},1500)});
ar.addEventListener('error',()=>{if(ar.getAttribute('src'))falhou()});
ar.addEventListener('ended',()=>falhou());
if('mediaSession'in navigator)for(const[a,f]of[['play',()=>ouveVivo()],['pause',()=>paraVivo()],['stop',()=>paraVivo()],['nexttrack',()=>andaVivo(1)],['previoustrack',()=>andaVivo(-1)]])try{navigator.mediaSession.setActionHandler(a,()=>{if(V.sel)f()})}catch(e){}
function vaiVivo(id,toca){
 const e=V.l.find(x=>x.id===id);if(!e)return;const tocava=V.on||V.espera;
 if(V.sel?.id===id){if(toca&&!tocava)ouveVivo();return}
 V.sel=e;pintaVivo();clearTimeout(espT);
 if(tocava||toca){clearTimeout(arT);ar.pause();V.on=false;V.espera=true;ligaVivo();if(toca)ouveVivo();else{chiado();espT=setTimeout(()=>{if(V.espera)ouveVivo()},450)}}
}
const andaVivo=n=>{const l=V.l,i=l.findIndex(x=>x.id===V.sel?.id);if(l.length>1)vaiVivo(l[(i+n+l.length)%l.length].id)};
const capaVivo=e=>`<span class="mu-capa vivo" aria-hidden="true" style="--c:${SPINE[hashN(e.id)%SPINE.length]}"><b>${esc(e.nome)}</b>${e.ico?`<img src="${esc(e.ico)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}</span>`;
/* logotipo que não abre: sai e deixa o nome no lugar */
document.addEventListener('error',e=>{if(e.target.matches?.('.mu-capa.vivo img'))e.target.remove()},true);
const visorVivo=e=>e?`<span class="ra-ar">${V.on?'No ar':V.espera?'Conectando':'Ao vivo'}</span><span class="ra-nome"><b>${esc(e.nome)}</b>${e.uf?`<i>${esc(e.uf)}</i>`:''}</span>`:`<span class="ra-nome"><b>${V.pronto?'Nenhuma rádio aqui':'Procurando rádios'}</b></span>`;
function ligaVivo(){
 mini();if(M.modo!=='vivo')return;const r=$('radio');if(!r)return;
 r.classList.toggle('on',V.on);r.classList.toggle('espera',V.espera);const t=V.on||V.espera;
 $('ra-rot').textContent=t?'Parar':'Ouvir';$('ra-play').setAttribute('aria-label',t?'Parar':'Ouvir a rádio');$('ra-visor').innerHTML=visorVivo(V.sel);
 document.querySelectorAll('.vi-item').forEach(b=>b.classList.toggle('toca',V.on&&b.dataset.id===V.sel?.id));
}
function pintaVivo(){
 const r=$('radio');if(!r||M.modo!=='vivo')return;const n=V.l.length,i=Math.max(0,V.l.findIndex(x=>x.id===V.sel?.id));
 r.style.setProperty('--p',pos(i,n));r.style.setProperty('--giro',i*40+'deg');r.querySelectorAll('.ra-escala u').forEach(u=>u.remove());
 r.querySelector('.ra-escala em').insertAdjacentHTML('beforebegin',V.l.map((x,k)=>`<u style="left:${pos(k,n)*100}%"></u>`).join(''));
 const d=$('ra-dial');d.max=Math.max(0,n-1);d.value=i;d.disabled=n<2;d.setAttribute('aria-valuetext',V.sel?.nome||'');$('ra-sint').disabled=n<2;$('ra-play').disabled=!n;
 $('ra-tela').innerHTML=V.sel?capaVivo(V.sel):'';
 document.querySelectorAll('.vi-item').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===V.sel?.id));ligaVivo();
}
const listaVivo=()=>V.carrega?'<li class="note">Procurando rádios…</li>':V.l.length?V.l.map(e=>{const f=V.fav.some(x=>x.id===e.id);
 return`<li><button class="vi-item" data-mu="vivo" data-id="${esc(e.id)}" aria-pressed="${e.id===V.sel?.id}">${capaVivo(e)}<span class="mu-n"><b>${esc(e.nome)}</b>${e.uf?`<i>${esc(e.uf)}</i>`:''}</span></button><button class="vi-fav" data-mu="fav" data-id="${esc(e.id)}" aria-pressed="${f}" aria-label="Favoritar ${esc(e.nome)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 7.500 2.800C19.500 15.400 12 20 12 20z"/></svg></button></li>`}).join(''):`<li class="note">${V.erro?'Sem conexão com a lista de rádios. <button class="btn" data-mu="recarrega">Tentar de novo</button>':!V.pronto?'Procurando rádios…':V.filtro==='fav'&&!V.q?'Toque no coração de uma rádio para guardar aqui.':'Nenhuma rádio encontrada.'}</li>`;
function pintaLista(){const u=$('vi-lista');if(!u)return;u.innerHTML=listaVivo();document.querySelectorAll('.vi-f button').forEach(b=>b.setAttribute('aria-pressed',!V.q&&b.dataset.f===V.filtro));if(!V.carrega)ligaVivo()}
function painelVivo(){
 return`<div class="vi"><input type="search" id="vi-q" placeholder="Buscar rádio" aria-label="Buscar rádio" autocomplete="off" enterkeyhint="search" maxlength="60" value="${esc(V.q)}">
  <div class="mf vi-f" role="group" aria-label="Tipo de rádio">${FILTROS.map(([k,t])=>`<button data-mu="vfiltro" data-f="${k}" aria-pressed="${!V.q&&V.filtro===k}">${t}</button>`).join('')}</div>
  <ul class="vi-l" id="vi-lista">${listaVivo()}</ul></div>`}
/* controle pequeno enquanto a rádio toca em outra página */
function mini(){
 let m=$('mini');const mostra=(V.on||V.espera)&&!(view()==='musicas'&&M.modo==='vivo');
 if(!mostra){if(m)m.hidden=true;return}
 if(!m){m=document.createElement('aside');m.id='mini';m.className='mini-r';m.setAttribute('aria-label','Rádio ao vivo');document.body.append(m)}
 m.hidden=false;m.classList.toggle('alto',view()==='casa');m.innerHTML=`<a href="#musicas" data-mu="abre">${capaVivo(V.sel)}<span class="mu-n"><b>${esc(V.sel.nome)}</b><i>${V.on?'No ar':'Conectando'}</i></span></a><button data-mu="cala" aria-label="Parar a rádio">${IPARA}</button>`;
}
const IPARA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>';

/* ---------- tela ---------- */
const visor=(p,i,n)=>`<span class="ra-fm">${freq(i,n)}</span><span class="ra-nome"><b>${esc(p.title)}</b><i>${esc(M.toca&&tipo(p)==='album'&&trechos.get(chave(p))?.faixa||p.meta||'')}</i></span>`;
const IPLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5.500v13l11-6.500z"/><path class="i-pausa" d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>';
function radio(l,p){
 const vivo=M.modo==='vivo',n=l.length,i=Math.max(0,l.indexOf(p)),on=vivo?V.on:M.toca,esp=vivo?V.espera:M.espera,anda=on||vivo&&esp,marcas=Array.from({length:21},(_,k)=>`<i style="left:${k*5}%"${k%4===0?` data-n="${88+k}"`:''}></i>`).join('');
 return`<div class="ra${vivo?' vivo':''}${on?' on':''}${esp?' espera':''}" id="radio" style="--p:${pos(i,n)};--giro:${i*40}deg">
  <div class="ra-vidro"><div class="ra-escala" aria-hidden="true">${marcas}${l.map((x,k)=>`<u style="left:${pos(k,n)*100}%"></u>`).join('')}<em></em></div>
   <input type="range" id="ra-dial" min="0" max="${Math.max(0,n-1)}" step="1" value="${i}"${n<2?' disabled':''} aria-label="Sintonizar" aria-valuetext="${esc(p?p.title||p.nome:'')}">
   <div class="ra-visor" id="ra-visor" aria-live="polite">${vivo?visorVivo(p):visor(p,i,n)}</div></div>
  <div class="ra-base"><button class="ra-bot" id="ra-play" data-mu="ouvir" aria-label="${anda?'Parar':vivo?'Ouvir a rádio':'Ouvir o trecho'}"${n?'':' disabled'}><span class="ra-disco">${IPLAY}</span><span class="ra-rot" id="ra-rot">${anda?'Parar':'Ouvir'}</span></button>
   <div class="ra-tela" id="ra-tela" aria-hidden="true">${!p?'':vivo?capaVivo(p):capa(p)}</div>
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
 const l=lista(),abas=`<div class="mf mu-modo" role="group" aria-label="Modo do rádio"><button data-mu="modo" data-f="meu" aria-pressed="${M.modo==='meu'}">Minha estação</button><button data-mu="modo" data-f="vivo" aria-pressed="${M.modo==='vivo'}">Ao vivo</button></div>`;
 queueMicrotask(mini);
 if(M.modo==='vivo'){if(!V.pronto&&!V.carrega)queueMicrotask(carregaVivo);return`${abas}<div class="mu-palco vivo">${radio(V.l,V.sel)}${painelVivo()}</div>`}
 busca(l);
 if(!l.length)return abas+(S.loaded?empty('Nada em músicas ainda','O que ouvi e o que achei.','musica'):'')+agora();
 const p=atual();return`${abas}<div class="mu-palco">${radio(l,p)}${opiniao(p)}</div>${agora()}${discoteca(l)}`}

/* troca só o que mudou, para o mostrador não perder o dedo nem o foco */
function liga(){const r=$('radio');if(!r||M.modo!=='meu')return;r.classList.toggle('on',M.toca);r.classList.toggle('espera',M.espera);if(!M.toca)r.style.setProperty('--ja',0);
 $('ra-rot').textContent=M.espera?'Buscando':M.toca?'Parar':'Ouvir';$('ra-play').setAttribute('aria-label',M.toca?'Parar':'Ouvir o trecho');const l=lista(),p=atual();if(p)$('ra-visor').innerHTML=visor(p,l.indexOf(p),l.length)}
function pinta(soOp){
 const l=lista(),p=atual(),i=l.indexOf(p),r=$('radio');if(!r||!p||M.modo!=='meu')return;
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
const passo=n=>M.modo==='vivo'?andaVivo(n):anda(n);
let girou=false;
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-mu]');if(!t)return;const a=t.dataset.mu;
 if(a==='ouvir'&&M.modo==='vivo'){if(V.on||V.espera)paraVivo();else ouveVivo()}
 else if(a==='ouvir'){if(M.toca||M.espera)para();else ouve()}
 else if(a==='proxima'){if(girou){girou=false;return}passo(1)}
 else if(a==='inteira'){para();M.inteira=true;pinta(true)}
 else if(a==='vai'){sintoniza(t.dataset.id);$('radio')?.scrollIntoView({behavior:REDUCE()?'auto':'smooth',block:'center'})}
 else if(a==='filtro'){M.filtro=t.dataset.f;render()}
 else if(a==='modo'){if(M.modo===t.dataset.f)return;if(M.toca||M.espera)para();M.modo=t.dataset.f;LS('radioModo',M.modo);render()}
 else if(a==='abre'){M.modo='vivo';LS('radioModo','vivo');if(view()==='musicas'){e.preventDefault();render()}}
 else if(a==='cala')paraVivo();
 else if(a==='vivo')vaiVivo(t.dataset.id,true);
 else if(a==='vfiltro'){V.q='';const q=$('vi-q');if(q)q.value='';V.filtro=t.dataset.f;carregaVivo()}
 else if(a==='recarrega')carregaVivo();
 else if(a==='fav'){const id=t.dataset.id,i=V.fav.findIndex(x=>x.id===id);if(i>=0)V.fav.splice(i,1);else{const e=V.l.find(x=>x.id===id);if(e)V.fav.unshift({...e})}
  V.fav.length=Math.min(V.fav.length,40);LS('radioFav',V.fav);t.setAttribute('aria-pressed',i<0);if(V.filtro==='fav'&&!V.q)carregaVivo()}
 else if(a==='ouvindo')muda(t.dataset.id,'lendo');
 else if(a==='fila')muda(t.dataset.id,'fila');
});
let buT=0;
document.addEventListener('input',e=>{if(e.target.id==='vi-q'){V.q=e.target.value;clearTimeout(buT);if(V.q.trim().length!==1)buT=setTimeout(carregaVivo,450);return}
 if(e.target.id!=='ra-dial')return;if(M.modo==='vivo'){const x=V.l[+e.target.value];if(x)vaiVivo(x.id);return}const p=lista()[+e.target.value];if(p)sintoniza(p.id)});
/* o botão da direita também gira: a cada 28 graus, uma estação */
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest?.('#ra-sint');if(!b||b.disabled)return;girou=false;
 const r=b.firstElementChild.getBoundingClientRect(),ang=v=>Math.atan2(v.clientY-r.top-r.height/2,v.clientX-r.left-r.width/2)*180/Math.PI;let a=ang(e),ac=0;
 const mv=v=>{let d=ang(v)-a;a=ang(v);if(d>180)d-=360;if(d<-180)d+=360;ac+=d;while(Math.abs(ac)>=28){girou=true;const s=Math.sign(ac);ac-=28*s;passo(s)}};
 const fim=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',fim);removeEventListener('pointercancel',fim);setTimeout(()=>{girou=false},60)};
 addEventListener('pointermove',mv);addEventListener('pointerup',fim);addEventListener('pointercancel',fim);
});
addEventListener('hashchange',()=>{mini();if(view()==='musicas')return;if(M.modo==='meu')clearTimeout(espT);if(M.toca||M.espera)para();M.inteira=false});
return{tela};
}

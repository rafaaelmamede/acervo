/* Músicas: o toca-discos, a opinião ao lado e a discoteca. Carregado só quando a página abre.
 * - Cada publicação do tipo "musica" é um disco, com a capa no selo. O prato gira e o braço anda junto com o trecho.
 * - Arrastar o braço até o disco toca daquele ponto; de volta ao descanso, para. O botão Ouvir faz o mesmo pelo teclado.
 * - O som é o trecho de cerca de 30 segundos do iTunes, buscado pelo código guardado em links (itf = faixa, ita = álbum).
 * - Com o link do Spotify, YouTube ou Deezer em links.ouvir, "Ouvir inteira" abre o tocador oficial.
 * - Modo "Ao vivo": estações de verdade, do diretório aberto Radio Browser (sem chave). O som continua ao mudar de página, com um
 *   controle pequeno embaixo. As favoritas ficam no aparelho (localStorage).
 * - O dono pode guardar o arquivo de uma música no bucket fechado "audios" (nome do arquivo = id da publicação). Com a conta aberta,
 *   o disco toca a faixa inteira. Um álbum guarda várias: audios/<id do álbum>/<nome do arquivo>. O nome do arquivo é o nome da faixa,
 *   e a ordem é a do número no começo dele.
 * - "Ouvindo agora" e "Quero ouvir" usam a wishlist (status lendo e fila).
 * - O aparelho é desenhado em pixels por toca2d.js, e a caixa de discos por caixa2d.js.
 */
import {criaToca} from './toca2d.js?v=96';
import {criaCaixa} from './caixa2d.js?v=96';
export function criaMusica({S,sb,$,esc,imgUrl,fmtDate,stars,tools,render,toast,hashN,SPINE,pfTocador,cleanLinks,view,REDUCE,empty,poeCapa}){
const TIPO={musica:'Música',album:'Álbum'},tipo=p=>p.media==='album'?'album':'musica';
const LS=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('acervo.'+k)||'null');localStorage.setItem('acervo.'+k,JSON.stringify(v))}catch(e){return null}};
const M={modo:LS('radioModo')==='vivo'?'vivo':'meu',toca:false,espera:false,inteira:false,filtro:'',q:''},trechos=new Map(),buscados=new Set();
const lista=()=>S.posts.filter(p=>p.kind==='musica');
const atual=()=>{const l=lista();return l.find(p=>p.id===S.pick.musica)||l[0]};
const lk=p=>cleanLinks(p.links),chave=p=>{const L=lk(p);return tipo(p)==='album'?(L.ita?'a'+L.ita:''):(L.itf?'f'+L.itf:'')};
const capa=(p,cls='')=>{const im=imgUrl(p.img);return`<span class="mu-capa ${cls}" style="--c:${SPINE[hashN(p.id||p.title)%SPINE.length]}">${im?`<img src="${im}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<b>${esc(p.title)}</b>`}</span>`};

/* ---------- arquivos do dono ---------- */
const AU={de:null,ids:new Set(),urls:new Map(),fx:new Map(),em:0,carga:null,envia:'',conta:'',arma:''},MAXA=30*1048576,FI=new Map();
const TIPOS={mp3:'audio/mpeg',m4a:'audio/mp4',aac:'audio/aac',ogg:'audio/ogg'},ext=n=>n.split('.').pop().toLowerCase();
/* as faixas de um álbum; FI guarda em qual delas cada álbum está */
const faixas=p=>p&&S.owner&&tipo(p)==='album'&&AU.fx.get(p.id)||[],fi=p=>Math.min(FI.get(p.id)||0,Math.max(0,faixas(p).length-1)),faixa=p=>faixas(p)[fi(p)];
const nomeFx=n=>n.replace(/\.\w+$/,'').replace(/^\d+\s*[-.]\s*/,'').trim()||n,ordem=(a,b)=>a.localeCompare(b,'pt',{numeric:true});
const poeFx=(id,nomes)=>{const l=[...new Set(nomes)].sort(ordem).map(n=>({c:id+'/'+n,nome:nomeFx(n)}));if(l.length)AU.fx.set(id,l);else AU.fx.delete(id)};
/* o servidor só aceita letras simples no nome; o produtor entre parênteses sai */
const nomeArq=n=>{const e=ext(n),b=n.slice(0,-e.length-1).replace(/[\[(]\s*prod\b[^\])]*[\])]/gi,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w .,()&!+-]/g,' ').replace(/\s+/g,' ').trim().slice(0,120);return(b||'Faixa')+'.'+e};
const guardada=p=>!!(p&&S.owner&&(tipo(p)==='album'?faixas(p).length:AU.ids.has(p.id))),toca1=p=>guardada(p)||!!trechos.get(chave(p));
async function assina(ids){if(!ids.length)return;const {data,error}=await sb.storage.from('audios').createSignedUrls(ids,43200);if(error)throw error;for(const x of data||[])if(x.signedUrl)AU.urls.set(x.path,x.signedUrl)}
async function nomes(id){const {data,error}=await sb.storage.from('audios').list(id,{limit:1000});if(error)throw error;return(data||[]).filter(x=>x.id).map(x=>x.name)}
/* os endereços valem 12 horas e são pedidos antes, para o toque em Ouvir responder na hora */
function arquivos(){
 if(!S.owner){if(AU.de){AU.de=null;AU.ids.clear();AU.urls.clear();AU.fx.clear();if(M.toca||M.espera)para()}return}
 if(AU.de===S.user.id&&Date.now()-AU.em<36e6||AU.carga)return AU.carga;
 return AU.carga=(async()=>{try{const {data,error}=await sb.storage.from('audios').list('',{limit:1000});if(error)throw error;
   const soltas=(data||[]).filter(x=>x.id).map(x=>x.name),pastas=(data||[]).filter(x=>!x.id).map(x=>x.name),fx=await Promise.all(pastas.map(nomes));
   AU.ids=new Set(soltas);AU.fx.clear();pastas.forEach((id,i)=>poeFx(id,fx[i]));await assina([...soltas,...[...AU.fx.values()].flat().map(x=>x.c)]);AU.de=S.user.id;AU.em=Date.now()}catch(e){console.warn('audios',e);AU.de=S.user?.id;AU.em=Date.now()-36e6+6e4}
  AU.carga=null;pinta(true);liga()})()}
async function guarda(p,f){
 if(!f||AU.envia)return;const tp=TIPOS[ext(f.name)];
 if(!tp){toast('Use um arquivo MP3, M4A, AAC ou OGG.');return}if(f.size>MAXA){toast('O arquivo passa de 30 MB.');return}
 AU.envia=p.id;pinta(true);
 try{const {error}=await sb.storage.from('audios').upload(p.id,new Blob([f],{type:tp}),{contentType:tp,cacheControl:'3600',upsert:true});if(error)throw error;await assina([p.id]);AU.ids.add(p.id);toast('Música guardada. Só você ouve.')}
 catch(e){console.warn('audios',e);toast('Não foi possível guardar a música.')}
 AU.envia='';pinta(true);liga()}
/* várias faixas de uma vez: três por vez, com nova tentativa. O que já está guardado não sobe de novo, então dá para continuar um envio interrompido */
async function guardaFx(p,fs){
 if(AU.envia||!fs.length)return;await AU.carga;
 const im=fs.filter(f=>/\.(jpe?g|png|webp)$/i.test(f.name)).sort((a,b)=>ordem(a.name,b.name))[0],so=fs.filter(f=>TIPOS[ext(f.name)]).sort((a,b)=>ordem(a.name,b.name)),grandes=so.filter(f=>f.size>MAXA).length;
 if(!so.length&&!im){toast('Use arquivos MP3, M4A, AAC ou OGG.');return}
 AU.envia=p.id;AU.conta='Preparando…';pinta(true);let foi=0,falhou=0,capaFalhou=false;
 try{
  const tem=new Set(await nomes(p.id)),usados=new Set(),fila=[];
  for(const f of so){if(f.size>MAXA)continue;let n=nomeArq(f.name),k=2;while(usados.has(n))n=nomeArq(f.name).replace(/(\.\w+)$/,` (${k++})$1`);usados.add(n);if(!tem.has(n))fila.push([n,f])}
  const total=fila.length,diz=()=>{AU.conta=`Guardando ${Math.min(foi+falhou+1,total)} de ${total}`;const e=$('mu-conta');if(e&&e.dataset.id===p.id)e.textContent=AU.conta};if(total)diz();
  const um=async()=>{for(let x;S.owner&&(x=fila.shift());){const [n,f]=x,tp=TIPOS[ext(n)];let ok=false;
   for(let t=0;t<3&&!ok;t++){if(t)await new Promise(r=>setTimeout(r,1500*t));try{const {error}=await sb.storage.from('audios').upload(p.id+'/'+n,new Blob([f],{type:tp}),{contentType:tp,cacheControl:'3600',upsert:true});ok=!error;if(error)console.warn('audios',error)}catch(e){console.warn('audios',e)}}
   if(ok){foi++;tem.add(n)}else falhou++;diz()}};
  await Promise.all([um(),um(),um()]);falhou=total-foi;
  if(S.owner){poeFx(p.id,[...tem]);await assina(faixas(p).map(x=>x.c))}
  if(im&&!p.img&&S.owner){AU.conta='Guardando a capa…';pinta(true);capaFalhou=!await poeCapa(p,im)}
  toast(falhou?`${foi} guardadas, ${falhou} não foram. Escolha os arquivos de novo para completar.`:grandes?`${foi} guardadas. ${grandes} passam de 30 MB.`:capaFalhou?'Faixas guardadas, mas a capa não foi.':total?`${foi} ${foi===1?'faixa guardada':'faixas guardadas'}. Só você ouve.`:so.length?'Essas faixas já estavam guardadas.':'Capa guardada.')
 }catch(e){console.warn('audios',e);toast('Não foi possível guardar as faixas.')}
 AU.envia=AU.conta='';if(view()==='musicas')render()}
addEventListener('beforeunload',e=>{if(AU.envia)e.preventDefault()});
async function tiraFx(p){
 const x=faixa(p);if(!x)return;
 if(AU.arma!==x.c){AU.arma=x.c;pinta(true);setTimeout(()=>{if(AU.arma===x.c){AU.arma='';pinta(true)}},4000);return}
 AU.arma='';if(atual()?.id===p.id&&(M.toca||M.espera))para();
 const {error}=await sb.storage.from('audios').remove([x.c]);if(error)toast('Não foi possível apagar a faixa.');else{poeFx(p.id,faixas(p).filter(y=>y!==x).map(y=>y.c.slice(p.id.length+1)));AU.urls.delete(x.c);toast('Faixa apagada.')}pinta(true);liga()}
function listaFx(p){const l=faixas(p),n=fi(p);return l.length?`<ol class="mu-fx" id="mu-fx" aria-label="Faixas">${l.map((x,i)=>`<li><button data-mu="faixa" data-i="${i}"${i===n?' aria-current="true"':''}><i>${i+1}</i><span>${esc(x.nome)}</span></button></li>`).join('')}</ol>`:''}
async function tira(p){
 if(AU.arma!==p.id){AU.arma=p.id;pinta(true);setTimeout(()=>{if(AU.arma===p.id){AU.arma='';pinta(true)}},4000);return}
 AU.arma='';if(atual()?.id===p.id&&(M.toca||M.espera))para();
 const {error}=await sb.storage.from('audios').remove([p.id]);if(error)toast('Não foi possível apagar o arquivo.');else{AU.ids.delete(p.id);AU.urls.delete(p.id);toast('Arquivo apagado.')}pinta(true);liga()}
const arquivo=p=>!S.owner?'':tipo(p)==='album'?`<div class="tools mu-arq">${AU.envia===p.id?`<span class="note" role="status" id="mu-conta" data-id="${esc(p.id)}">${AU.conta}</span>`:`<button data-mu="guardafx" data-id="${esc(p.id)}">${faixas(p).length?'Adicionar faixas':'Guardar as faixas'}</button>${faixas(p).length?`<button data-mu="tirafx" data-id="${esc(p.id)}">${AU.arma&&AU.arma===faixa(p).c?'Confirmar: apagar a faixa':'Apagar a faixa'}</button>`:''}`}</div>`:`<div class="tools mu-arq">${AU.envia===p.id?'<span class="note" role="status">Guardando…</span>':guardada(p)?`<button data-mu="tira" data-id="${esc(p.id)}">${AU.arma===p.id?'Confirmar: apagar o MP3':'Apagar o MP3'}</button>`:`<button data-mu="guarda" data-id="${esc(p.id)}">Guardar o MP3</button>`}</div>`;

/* ---------- som ---------- */
const som=new Audio();som.preload='none';
let vol=Math.min(1,Math.max(0,LS('volume')??1)),entrada=0;som.volume=vol;
const volOk=(()=>{const a=new Audio();a.volume=.5;return a.volume===.5})(); /* no iPhone, só os botões do aparelho mudam o volume */
/* em 45 rotações o trecho corre 35% mais rápido e mais agudo, como no aparelho de verdade */
let rot45=false,comeco=0;
function corre(){som.preservesPitch=som.webkitPreservesPitch=false;som.defaultPlaybackRate=som.playbackRate=rot45?1.35:1}
/* o som entra aos poucos, enquanto o braço desce */
function entra(){clearInterval(entrada);let k=0;som.volume=0;entrada=setInterval(()=>{k+=.1;som.volume=Math.min(1,k)*vol;if(k>=1)clearInterval(entrada)},60)}
let chiadoCtx=null;
function agulha(){ /* a agulha encosta: um toque grave e uns estalinhos */
 try{chiadoCtx=chiadoCtx||new AudioContext();const c=chiadoCtx,n=c.sampleRate*.9|0,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++){const t=i/c.sampleRate;d[i]=Math.sin(t*380)*Math.exp(-t*38)*.7+(Math.random()*2-1)*.03*(1-i/n)}
  for(let k=0;k<14;k++){const o=Math.random()*(n-90)|0,f=.15+Math.random()*.35;for(let i=0;i<80;i++)d[o+i]+=(Math.random()*2-1)*f*Math.exp(-i/14)}
  const s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=.16*vol;s.connect(g).connect(c.destination);s.start()}catch(e){}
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
async function ouve(ini=0,seguida=false){
 const p=atual();if(!p)return;paraVivo();clearTimeout(espT);
 if(M.inteira){M.inteira=false;pinta(true)}
 if(S.owner&&AU.carga){M.espera=true;liga();await AU.carga;M.espera=false;if(atual()?.id!==p.id||view()!=='musicas')return liga()}
 const k=chave(p),meu=guardada(p)&&AU.urls.get(faixa(p)?.c||p.id);
 if(!meu&&k&&!trechos.has(k)){M.espera=true;liga();await busca([p]);for(let i=0;i<30&&!trechos.has(k)&&buscados.has(k);i++)await new Promise(r=>setTimeout(r,300));M.espera=false;if(atual()?.id!==p.id||view()!=='musicas')return liga()}
 const t=meu?{url:meu}:k&&trechos.get(k);
 if(!t){para();toast(k&&!trechos.has(k)?'Sem conexão para buscar o trecho.':'Este disco não tem trecho para tocar.');return}
 comeco=ini;corre();som.src=t.url;M.espera=false;M.toca=true;liga();if(!seguida)agulha();entra();
 if(ini>0)som.addEventListener('loadedmetadata',()=>{som.currentTime=ini*som.duration},{once:true});
 try{await som.play()}catch(e){if(e.name==='AbortError')return;para();toast(e.name==='NotAllowedError'?'Toque em Ouvir de novo.':'Não foi possível tocar agora.')}
}
function para(){clearTimeout(espT);M.toca=M.espera=false;som.pause();liga()}
som.addEventListener('ended',()=>{const a=atual();if(a&&fi(a)<faixas(a).length-1){FI.set(a.id,fi(a)+1);marcaFx();ouve(0,true);return}
 if(a)FI.delete(a.id);const l=lista(),i=l.indexOf(atual());
 for(let n=1;n<l.length;n++){const p=l[(i+n)%l.length];if(toca1(p)){sintoniza(p.id);return}}
 para()});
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
const ar=new Audio();ar.preload='none';ar.volume=vol;let arT=0;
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
 if(tocava||toca){clearTimeout(arT);ar.pause();V.on=false;V.espera=true;ligaVivo();if(toca)ouveVivo();else{agulha();espT=setTimeout(()=>{if(V.espera)ouveVivo()},450)}}
}
const andaVivo=n=>{const l=V.l,i=l.findIndex(x=>x.id===V.sel?.id);if(l.length>1)vaiVivo(l[(i+n+l.length)%l.length].id)};
const capaVivo=e=>`<span class="mu-capa vivo" aria-hidden="true" style="--c:${SPINE[hashN(e.id)%SPINE.length]}"><b>${esc(e.nome)}</b>${e.ico?`<img src="${esc(e.ico)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}</span>`;
/* logotipo que não abre: sai e deixa o nome no lugar */
document.addEventListener('error',e=>{if(e.target.matches?.('.mu-capa.vivo img'))e.target.remove()},true);
const visorVivo=e=>e?`<span class="ra-ar">${V.on?'No ar':V.espera?'Conectando':'Ao vivo'}</span><span class="ra-nome"><b>${esc(e.nome)}</b>${e.uf?`<i>${esc(e.uf)}</i>`:''}</span>`:`<span class="ra-nome"><b>${V.pronto?'Nenhuma rádio aqui':'Procurando rádios'}</b></span>`;
function ligaVivo(){
 mini();if(M.modo!=='vivo')return;const r=$('radio');if(!r)return;
 r.classList.toggle('on',V.on);r.classList.toggle('espera',V.espera);const t=V.on||V.espera;
 gira();$('ra-play').setAttribute('aria-label',t?'Parar':'Ouvir a rádio');$('ra-visor').innerHTML=visorVivo(V.sel);
 document.querySelectorAll('.vi-item').forEach(b=>b.classList.toggle('toca',V.on&&b.dataset.id===V.sel?.id));
}
function pintaVivo(){
 const r=$('radio');if(!r||M.modo!=='vivo')return;const n=V.l.length;
 $('ra-ant').disabled=$('ra-prox').disabled=n<2;$('ra-play').disabled=!n;gira();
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
const visor=p=>`<span class="ra-nome"><b>${esc(p.title)}</b><i>${esc(faixa(p)?.nome||M.toca&&tipo(p)==='album'&&trechos.get(chave(p))?.faixa||p.meta||'')}</i></span>`;
/* o aparelho */
const doDisco=p=>{if(!p)return null;const vivo=M.modo==='vivo';return{id:p.id,vivo,img:vivo?p.ico:imgUrl(p.img),nome:vivo?p.nome:p.title,cor:SPINE[hashN(p.id||p.title)%SPINE.length]}};
const TD=criaToca({estado:()=>{const vivo=M.modo==='vivo';return{vivo,vol,rot45:rot45&&!vivo,toca:vivo?V.on:M.toca,liga:vivo?V.on||V.espera:M.toca||M.espera,fr:som.duration?som.currentTime/som.duration:comeco,disco:doDisco(vivo?V.sel:atual())}},
 acoes:{volume:poeVol,rotacao(){if(M.modo==='vivo')return;rot45=!rot45;corre();$('ra-rpm')?.setAttribute('aria-pressed',rot45)},
  liga(){if(M.modo==='vivo'){if(V.on||V.espera)paraVivo();else ouveVivo()}else if(M.toca||M.espera)para();else ouve()},
  para(){if(M.modo==='vivo')paraVivo();else para()},
  poe(f){if(M.modo==='vivo'){if(!V.on&&!V.espera)ouveVivo()}else if(M.toca&&som.duration){som.currentTime=f*som.duration;agulha()}else ouve(f)}}});
function poeVol(v){if(!volOk)return;vol=Math.round(v*100)/100;clearInterval(entrada);som.volume=ar.volume=vol;LS('volume',vol);const i=$('ra-vol');if(i)i.value=vol*100}
const gira=()=>TD.pede();
function radio(l,p){
 const vivo=M.modo==='vivo',n=l.length,on=vivo?V.on:M.toca,esp=vivo?V.espera:M.espera,anda=on||esp;queueMicrotask(()=>TD.monta($('td-cv')));
 return`<div class="ra${vivo?' vivo':''}${on?' on':''}${esp?' espera':''}" id="radio">
  ${volOk?`<input type="range" class="td-so" id="ra-vol" min="0" max="100" step="5" value="${Math.round(vol*100)}" aria-label="Volume">`:''}${vivo?'':`<button class="td-so" id="ra-rpm" data-mu="rpm" aria-pressed="${rot45}">45 rotações</button>`}
  <canvas class="td" id="td-cv" width="288" height="192" aria-hidden="true"></canvas>
  <div class="ra-base"><button class="ra-bot" id="ra-play" data-mu="ouvir" aria-label="${anda?'Parar':vivo?'Ouvir a rádio':'Ouvir o trecho'}"${n?'':' disabled'}></button>
   <div class="ra-visor" id="ra-visor" aria-live="polite">${vivo?visorVivo(p):visor(p)}</div>
   <button class="ra-bot" id="ra-ant" data-mu="anterior" aria-label="${vivo?'Rádio':'Disco'} anterior"${n<2?' disabled':''}></button><button class="ra-bot" id="ra-prox" data-mu="proxima" aria-label="${vivo?'Próxima rádio':'Próximo disco'}"${n<2?' disabled':''}></button></div>
 </div>`}
function fora(p){
 const L=lk(p),q=encodeURIComponent(`${p.title} ${String(p.meta||'').replace(/,?\s*\d{4}\s*$/,'')}`.trim()),a=[];
 a.push(['Spotify',`https://open.spotify.com/search/${q}`],['YouTube',`https://www.youtube.com/results?search_query=${q}`],['Deezer',`https://www.deezer.com/search/${q}`]);
 if(L.ita)a.push(['Apple Music',`https://music.apple.com/br/album/${L.ita}${tipo(p)==='musica'&&L.itf?'?i='+L.itf:''}`]);
 const o=L.ouvir&&pfTocador(L.ouvir)?.onde;
 return`<p class="ext">${a.filter(x=>x[0]!==o).map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${n}</a>`).join('')}</p>`}
function opiniao(p){
 const o=lk(p).ouvir,t=o&&pfTocador(o);
 return`<article class="mu-op" id="mu-op" data-id="${esc(p.id)}"><span class="kind">${TIPO[tipo(p)]}, ${esc(fmtDate(p.date))}</span><h3>${esc(p.title)}</h3>${p.meta?`<p class="meta">${esc(p.meta)}</p>`:''}${stars(p.rating)}
  ${p.body?`<p class="body">${esc(p.body)}</p>`:'<p class="note">Sem opinião escrita ainda.</p>'}
  ${t?M.inteira?`<iframe class="mu-toc" src="${esc(t.src)}" title="Tocador do ${t.onde}" style="${t.alt?`height:${t.alt}px`:'aspect-ratio:16/9'}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>`:`<button class="btn hot" data-mu="inteira">Ouvir no ${t.onde}</button>`:''}
  ${listaFx(p)}${fora(p)}${arquivo(p)}${tools(p)}</article>`}
function agora(){
 const L=S.wish.filter(w=>w.kind==='musica'&&w.status==='lendo');if(!L.length)return'';
 return`<section class="mu-agora" aria-label="Ouvindo agora"><b class="mu-t">Ouvindo agora</b><ul>${L.map(w=>`<li>${capa(w,'p')}<span class="mu-n"><b>${esc(w.title)}</b>${w.meta?`<i>${esc(w.meta)}</i>`:''}</span>${S.owner?`<span class="mu-a"><button class="btn" data-wdone="${esc(w.id)}">Dar opinião</button><button class="mini" data-mu="fila" data-id="${esc(w.id)}" aria-label="Voltar ${esc(w.title)} para a lista">×</button></span>`:''}</li>`).join('')}</ul></section>`}
function discoteca(l){
 const tem=['musica','album'].filter(t=>l.some(p=>tipo(p)===t)),f=tem.length>1&&tem.includes(M.filtro)?M.filtro:'';
 M.filtro=f;queueMicrotask(()=>CX.monta($('cx-cv')));
 return`<section class="mu-disc" aria-label="Discoteca">${tem.length>1?`<div class="mf" role="group" aria-label="Filtrar por tipo">${[['','Tudo'],['musica','Músicas'],['album','Álbuns']].map(([k,t])=>`<button data-mu="filtro" data-f="${k}" aria-pressed="${f===k}">${t} <em>${k?l.filter(p=>tipo(p)===k).length:l.length}</em></button>`).join('')}</div>`:''}
  <div class="cx"><div class="cx-c"><input type="range" class="td-so" id="cx-r" min="0" max="${Math.max(0,naCaixa().length-1)}" step="1" value="0" aria-label="Folhear os discos"><canvas id="cx-cv" width="300" height="236" aria-hidden="true"></canvas></div>
   <div class="cx-i"><input type="search" id="cx-q" placeholder="Buscar disco" aria-label="Buscar disco" autocomplete="off" enterkeyhint="search" maxlength="60" value="${esc(M.q)}"><div id="cx-t" aria-live="polite"></div></div></div></section>`}
/* a caixa: o que aparece nela depende do filtro e da busca */
const semAc=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const acha=p=>semAc(M.q).split(/\s+/).filter(Boolean).every(x=>semAc(p.title+' '+p.meta).includes(x)),doTipo=()=>lista().filter(p=>!M.filtro||tipo(p)===M.filtro),naCaixa=()=>doTipo().filter(acha);
const CX=criaCaixa({estado:()=>({atual:atual()?.id,toca:M.toca||M.espera,busca:!!M.q.trim(),l:doTipo().map(p=>({id:p.id,ok:acha(p),img:imgUrl(p.img),nome:p.title,cor:SPINE[hashN(p.id||p.title)%SPINE.length],album:tipo(p)==='album'}))}),
 acoes:{foca:d=>mostraDisco(d.id),escolhe(id){const era=atual()?.id===id;if(!era)sintoniza(id);if(!M.toca&&!M.espera){if(era)ouve();else{M.espera=true;liga();espT=setTimeout(ouve,700)}}CX.pede();$('radio')?.scrollIntoView({behavior:REDUCE()?'auto':'smooth',block:'center'})}}});
function mostraDisco(id){const t=$('cx-t'),l=naCaixa(),p=l.find(x=>x.id===id);if(!t)return;const r=$('cx-r');r.max=Math.max(0,l.length-1);r.disabled=!l.length;r.value=l.indexOf(p);r.setAttribute('aria-valuetext',(p?.title||'')+(p&&doTipo().length>20?', caixa '+(Math.floor(doTipo().indexOf(p)/20)+1):''));
 t.innerHTML=p?`<b>${esc(p.title)}</b><i>${esc(p.meta||'')}</i>${p.rating?`<span class="ps" aria-label="${p.rating} de 5">${'★'.repeat(p.rating)}${'☆'.repeat(5-p.rating)}</span>`:''}<button class="btn hot" data-mu="puxa">Tocar este disco</button>`:'<i>Nenhum disco com esse nome.</i>'}
function tela(){
 const l=lista(),abas=`<div class="mf mu-modo" role="group" aria-label="O que tocar"><button data-mu="modo" data-f="meu" aria-pressed="${M.modo==='meu'}">Meus discos</button><button data-mu="modo" data-f="vivo" aria-pressed="${M.modo==='vivo'}">Ao vivo</button></div>`;
 queueMicrotask(mini);
 if(M.modo==='vivo'){if(!V.pronto&&!V.carrega)queueMicrotask(carregaVivo);return`${abas}<div class="mu-palco vivo">${radio(V.l,V.sel)}${painelVivo()}</div>`}
 busca(l);queueMicrotask(arquivos);
 if(!l.length)return abas+(S.loaded?empty('Nada em músicas ainda','O que ouvi e o que achei.','musica'):'')+agora();
 const p=atual();return`${abas}<div class="mu-palco">${radio(l,p)}${opiniao(p)}</div>${agora()}${discoteca(l)}`}

/* troca só o que mudou, para o braço não perder o dedo nem os botões o foco */
function liga(){const r=$('radio');if(!r||M.modo!=='meu')return;r.classList.toggle('on',M.toca);r.classList.toggle('espera',M.espera);
 gira();CX.pede();$('ra-play').setAttribute('aria-label',M.toca||M.espera?'Parar':guardada(atual())?'Ouvir a música':'Ouvir o trecho');const p=atual();if(p)$('ra-visor').innerHTML=visor(p);marcaFx()}
function marcaFx(){const p=atual(),u=$('mu-fx');if(!p||!u)return;const n=fi(p);u.querySelectorAll('button').forEach((b,i)=>{if(i!==n)b.removeAttribute('aria-current');else if(!b.hasAttribute('aria-current')){b.setAttribute('aria-current','true');const y=b.offsetTop-u.offsetTop;if(y<u.scrollTop||y+b.offsetHeight>u.scrollTop+u.clientHeight)u.scrollTop=y-u.clientHeight/2}})
 const f=faixas(p),d=$('ra-prox'),e=$('ra-ant');if(d)d.setAttribute('aria-label',n<f.length-1?'Próxima faixa':'Próximo disco');if(e)e.setAttribute('aria-label',f.length&&n>0?'Faixa anterior':'Disco anterior')}
function vaiFx(i,toca){const p=atual(),n=faixas(p).length;if(!p||i<0||i>=n)return false;FI.set(p.id,i);AU.arma='';clearTimeout(espT);if(toca||M.toca||M.espera){som.pause();M.toca=false;M.espera=true;liga();espT=setTimeout(ouve,toca?0:450)}else liga();return true}
function pinta(soOp){
 const p=atual(),r=$('radio');if(!r||!p||M.modo!=='meu')return;
 const y=$('mu-fx')?.scrollTop||0,era=$('mu-op').dataset.id;$('mu-op').outerHTML=opiniao(p);if(y&&era===p.id&&$('mu-fx'))$('mu-fx').scrollTop=y;if(soOp)return;
 $('ra-visor').innerHTML=visor(p);gira();
 CX.pede();
}
let espT=0;
function sintoniza(id){
 if(atual()?.id===id)return;const tocava=M.toca||M.espera;S.pick.musica=id;M.inteira=false;pinta();
 clearTimeout(espT);if(tocava){som.pause();M.toca=false;M.espera=true;liga();espT=setTimeout(ouve,700)}
}
const anda=n=>{const a=atual();if(a&&vaiFx(fi(a)+n))return;const l=lista(),i=l.indexOf(atual());if(l.length>1)sintoniza(l[(i+n+l.length)%l.length].id)};
async function muda(id,status){
 const {error}=await sb.from('wishlist').update({status}).eq('id',id);if(error){toast('Não foi possível salvar.');return}
 const w=S.wish.find(x=>x.id===id);if(w)w.status=status;render()}

/* ---------- toques ---------- */
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.target.id==='cx-r'||e.target.id==='cx-q')){e.preventDefault();CX.puxa()}});
const passo=n=>M.modo==='vivo'?andaVivo(n):anda(n);
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-mu]');if(!t)return;const a=t.dataset.mu;
 if(a==='ouvir'&&M.modo==='vivo'){if(V.on||V.espera)paraVivo();else ouveVivo()}
 else if(a==='ouvir'){if(M.toca||M.espera)para();else ouve()}
 else if(a==='proxima')passo(1);
 else if(a==='anterior')passo(-1);
 else if(a==='rpm'){rot45=!rot45;corre();t.setAttribute('aria-pressed',rot45);gira()}
 else if(a==='inteira'){para();M.inteira=true;pinta(true)}
 else if(a==='puxa')CX.puxa();
 else if(a==='guarda'||a==='tira'){const p=S.posts.find(x=>x.id===t.dataset.id);if(!p||!S.owner)return;if(a==='tira')return tira(p);
  const i=document.createElement('input');i.type='file';i.accept='audio/*,.mp3,.m4a,.aac,.ogg';i.onchange=()=>guarda(p,i.files[0]);i.click()}
 else if(a==='faixa')vaiFx(+t.dataset.i,true);
 else if(a==='guardafx'||a==='tirafx'){const p=S.posts.find(x=>x.id===t.dataset.id);if(!p||!S.owner)return;if(a==='tirafx')return tiraFx(p);
  const i=document.createElement('input');i.type='file';i.multiple=true;i.accept='audio/*,.mp3,.m4a,.aac,.ogg,image/jpeg,image/png,image/webp';i.onchange=()=>guardaFx(p,[...i.files]);i.click()}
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
document.addEventListener('input',e=>{if(e.target.id==='cx-r'){const p=naCaixa()[+e.target.value];if(p)CX.foca(p.id);return}
 if(e.target.id==='cx-q'){M.q=e.target.value;const l=naCaixa(),f=l.find(p=>p.id===CX.foco())||l[0];if(f){CX.foca(f.id);mostraDisco(f.id)}else mostraDisco(null);CX.pede();return}
 if(e.target.id==='vi-q'){V.q=e.target.value;clearTimeout(buT);if(V.q.trim().length!==1)buT=setTimeout(carregaVivo,450);return}
 if(e.target.id==='ra-vol'){poeVol(e.target.value/100);gira()}});
addEventListener('hashchange',()=>{mini();if(view()==='musicas')return;if(M.modo==='meu')clearTimeout(espT);if(M.toca||M.espera)para();M.inteira=false});
return{tela};
}

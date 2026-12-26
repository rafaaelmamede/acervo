{
const SUPABASE_URL='https://hahsvfltgbuyzylxafid.supabase.co';
const SUPABASE_KEY='sb_publishable_6BgU10O20PwPhGC240ANZQ_lCvd91CM';
const sb=window.supabase?.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true}});

const IC={
 foto:`<path d="M22 44h56v34H22z" fill="#D5B893" fill-opacity=".45"/><path d="M22 44h56v34H22zM36 44l6-8h16l6 8" /><circle cx="50" cy="61" r="12"/><circle cx="50" cy="61" r="6"/><path d="M68 50h5M26 50h6M42 78l-6 16M58 78l6 16M50 78v16"/>`,
 livro:`<path d="M50 34c-10-6-22-7-32-5v44c10-2 22-1 32 5 10-6 22-7 32-5V29c-10-2-22-1-32 5z" fill="#D5B893" fill-opacity=".45"/><path d="M50 34c-10-6-22-7-32-5v44c10-2 22-1 32 5 10-6 22-7 32-5V29c-10-2-22-1-32 5zM50 34v44"/><path d="M24 38c7-1 14 0 20 3M24 46c7-1 14 0 20 3M24 54c7-1 14 0 20 3M56 41c6-3 13-4 20-3M56 49c6-3 13-4 20-3M56 57c6-3 13-4 20-3" stroke-width="1"/><path d="M64 26v16l4-3 4 3V27" fill="#632024" stroke="#632024"/>`,
 filme:`<circle cx="38" cy="44" r="16" fill="#D5B893" fill-opacity=".45"/><circle cx="38" cy="44" r="16"/><circle cx="38" cy="44" r="3"/><circle cx="38" cy="34" r="3.5"/><circle cx="47" cy="47" r="3.5"/><circle cx="29" cy="47" r="3.5"/><path d="M38 60c0 14 10 22 24 22h22M54 74v16h30V74"/>`,
 musica:`<path d="M16 40h68v42H16z" fill="#D5B893" fill-opacity=".45"/><path d="M16 40h68v42H16zM24 40l40-22"/><circle cx="36" cy="62" r="13"/><circle cx="36" cy="62" r="4"/><path d="M56 50h20M60 47v6M66 47v6M72 47v6"/><circle cx="60" cy="70" r="4" fill="#632024" stroke="#632024"/><circle cx="73" cy="70" r="4"/>`,
 feito:`<path d="M14 80c10-4 18-24 28-36 6 8 10 14 16 8 8 10 16 22 28 28z" fill="#D5B893" fill-opacity=".45"/><path d="M14 80c10-4 18-24 28-36 6 8 10 14 16 8 8 10 16 22 28 28"/><path d="M58 52V22"/><path d="M58 22c6 3 12-2 18 2v12c-6-4-12 1-18-2" fill="#632024" stroke="#632024"/>`,
 ideia:`<path d="M40 30h20M44 30v-8h12v8M50 14v8" /><path d="M38 30h24l4 10v30l-4 8H38l-4-8V40z" fill="#D5B893" fill-opacity=".45"/><path d="M38 30h24l4 10v30l-4 8H38l-4-8V40zM34 40h32M34 70h32M36 86h28M40 78v8M60 78v8"/><path d="M50 64c-6 0-8-6-4-12 2 4 4 2 4-4 6 6 8 16 0 16z" fill="#632024" stroke="#632024" stroke-width="1"/>`};
const icon=k=>`<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const TILE={foto:'img/foto-ipe.webp',livro:'img/livro-tolkien.webp',filme:'img/filme-seven.webp',musica:'img/farol.webp',feito:'img/baleia.webp',ideia:'img/farol.webp'};
const KINDS=[
 {k:'foto',v:'fotos',name:'Fotos',one:'Foto',meta:'Lugar',body:'Legenda',intro:'O que vi pelo caminho.'},
 {k:'livro',v:'livros',name:'Livros',one:'Livro',meta:'Autor',body:'Opinião',rate:1,intro:'O que li e o que achei.'},
 {k:'filme',v:'filmes',name:'Filmes',one:'Filme ou série',meta:'Direção ou criação',body:'Opinião',rate:1,intro:'Filmes, séries, novelas, animes e documentários: o que vi e o que ficou.'},
 {k:'musica',v:'musicas',name:'Músicas',one:'Música ou álbum',meta:'Artista',body:'Opinião',rate:1,intro:'O que ouvi e o que achei.'},
 {k:'feito',v:'feitos',name:'Feitos',one:'Feito',meta:'Onde ou com quem',body:'Como foi',intro:'Coisas que fiz, construí ou terminei.'},
 {k:'ideia',v:'ideias',name:'Ideias',one:'Ideia',meta:'Assunto',body:'A ideia',intro:'Pensamentos para não esquecer.'}];
const byK=Object.fromEntries(KINDS.map(x=>[x.k,x])),byV=Object.fromEntries(KINDS.map(x=>[x.v,x]));
const CATS_OUT=['Moradia','Alimentação','Transporte','Saúde','Educação','Lazer','Livros e filmes','Assinaturas','Outros'];
const CATS_IN=['Salário','Bolsa','Freelance','Presente','Outros'];
const MONTHS=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const $=id=>document.getElementById(id);
const CTRL=/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u200b-\u200f\ufeff]/g;
const clean=s=>String(s??'').replace(CTRL,'');
const esc=s=>clean(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const fmtDate=s=>{const [y,m,d]=String(s||'').split('-').map(Number);return y?d+' de '+MONTHS[m-1]+' de '+y:''};
const brl=n=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(n||0);
const isStored=p=>/^[\w.-]+$/.test(String(p||''));
const COVER_URL=/^https:\/\/(covers\.openlibrary\.org|books\.google\.com|books\.googleusercontent\.com|(?:upload|thumb)\.wikimedia\.org|image\.tmdb\.org|static\.tvmaze\.com|s4\.anilist\.co|is\d-ssl\.mzstatic\.com)\/[\w\-./%?=&:+,~()]*$/;
const imgUrl=path=>isStored(path)?fotoUrl(String(path)):COVER_URL.test(String(path||''))?String(path):'';
/* fotos guardadas são privadas: o banco dá ao dono um endereço que vale 7 dias, reaproveitado até faltar 1 */
const FT={m:{},falta:new Set(),erro:new Map(),t:0};try{FT.m=JSON.parse(localStorage.getItem('acervo.fotos')||'{}')||{}}catch(e){}
function fotoUrl(n){const f=FT.m[n],h=Date.now();if(!f||f[1]-h<864e5){if(S.owner&&!(FT.erro.get(n)>h)){FT.falta.add(n);clearTimeout(FT.t);FT.t=setTimeout(async()=>{const l=[...FT.falta];FT.falta.clear();if(await assinaFotos(l))render()},60)}}return f?f[0]:''}
async function assinaFotos(nomes){
 const h=Date.now(),l=[...new Set(nomes.filter(isStored))].filter(n=>!(FT.m[n]?.[1]-h>=864e5));if(!l.length||!sb)return false;let novas=0;
 try{for(let i=0;i<l.length;i+=100){const {data,error}=await sb.storage.from('midia').createSignedUrls(l.slice(i,i+100),604800);if(error)throw error;for(const x of data)if(x.signedUrl){FT.m[x.path]=[x.signedUrl,h+6048e5];novas++}}}catch(e){console.warn('fotos',e)}
 for(const n of l)if(!(FT.m[n]?.[1]-h>=864e5))FT.erro.set(n,h+6e4);
 try{localStorage.setItem('acervo.fotos',JSON.stringify(FT.m))}catch(e){}
 return novas>0;
}
const CACHE_KEY='acervo.posts';
const MEDIA={filme:'Filme',serie:'Série',novela:'Novela',anime:'Anime',documentario:'Documentário',minisserie:'Minissérie',desenho:'Desenho',reality:'Reality',outro:'Outro'};
const MEDIA_PL={filme:'Filmes',serie:'Séries',novela:'Novelas',anime:'Animes',documentario:'Documentários',minisserie:'Minisséries',desenho:'Desenhos',reality:'Realities',outro:'Outros'};
const mediaOf=p=>MEDIA[p?.media]?p.media:'filme';
const MUS={musica:'Música',album:'Álbum'};
const kindLabel=p=>p.kind==='musica'?MUS[p.media]||MUS.musica:p.kind==='filme'?MEDIA[mediaOf(p)]:(byK[p.kind]||byK.ideia).one;
const LINK_OK={imdb:/^tt\d{5,10}$/,lb:/^[a-z0-9-]{1,90}$/,rt:/^(m|tv)\/[a-z0-9_-]{1,90}$/i,tmdb:/^(movie|tv)\/\d{1,9}$/,tvmaze:/^\d{1,9}$/,anilist:/^\d{1,9}$/,mal:/^\d{1,9}$/,itf:/^\d{1,12}$/,ita:/^\d{1,12}$/,lug:/^[a-z]{4,8}$/,ouvir:/^https:\/\/[a-z.]+\/[\w\-./?=&%:]{1,280}$/i};
const cleanLinks=l=>Object.fromEntries(Object.entries(l||{}).filter(([k,v])=>LINK_OK[k]&&LINK_OK[k].test(String(v))).map(([k,v])=>[k,String(v)]));
function extLinks(p){
 const L=cleanLinks(p.links),q=encodeURIComponent(p.title||''),m=mediaOf(p),a=[];
 a.push(['IMDb',L.imdb?`https://www.imdb.com/title/${L.imdb}/`:`https://www.imdb.com/find/?q=${q}`]);
 if(m==='filme'||m==='documentario'||L.lb)a.push(['Letterboxd',L.lb?`https://letterboxd.com/film/${L.lb}/`:`https://letterboxd.com/search/${q}/`]);
 a.push(['Rotten Tomatoes',L.rt?`https://www.rottentomatoes.com/${L.rt}`:`https://www.rottentomatoes.com/search?search=${q}`]);
 if(L.mal)a.push(['MyAnimeList',`https://myanimelist.net/anime/${L.mal}`]);else if(L.anilist)a.push(['AniList',`https://anilist.co/anime/${L.anilist}`]);
 if(L.tvmaze)a.push(['TVmaze',`https://www.tvmaze.com/shows/${L.tvmaze}`]);
 if(L.tmdb)a.push(['TMDB',`https://www.themoviedb.org/${L.tmdb}`]);
 return`<p class="ext">Ver em ${a.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${n}</a>`).join('')}</p>`;
}

let S={posts:[],fin:[],user:null,owner:false,loaded:false,failed:false,month:today().slice(0,7),ftype:'out',edit:null,kind:'foto',rating:0,armed:null,install:null,busy:false};
/* o site é todo privado: sem a conta do dono só existe a tela de entrada (o que protege de verdade são as regras do banco) */
const CONTA_KEY='sb-'+new URL(SUPABASE_URL).hostname.split('.')[0]+'-auth-token';
const contaSalva=()=>{try{return JSON.parse(localStorage.getItem(CONTA_KEY)||'null')?.user||null}catch(e){return null}};
const JANELA=new URLSearchParams(location.search).has('janela'); // a janelinha da Casa usa a chave dela e não mostra nada do acervo
S.aberto=JANELA||!!(sb&&contaSalva());
if(S.aberto){try{const c=JSON.parse(localStorage.getItem(CACHE_KEY)||'null');if(Array.isArray(c)){S.posts=c;S.loaded=true}}catch(e){}}else apagaCopias();
function apagaCopias(){try{for(const k of[CACHE_KEY,'acervo.perfil','acervo.fotos','acervo.dono'])localStorage.removeItem(k)}catch(e){}FT.m={};if('caches' in window)return caches.delete('fotos-do-dono').catch(()=>{})}
function porta(abre){S.aberto=abre||JANELA;document.documentElement.classList.toggle('fechado',!S.aberto)}

function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,3500)}

/* ---------- data ---------- */
async function loadPosts(){
 if(!sb){S.failed=true;render();return}
 const {data,error}=await sb.from('posts').select('*').order('date',{ascending:false}).order('created_at',{ascending:false});
 if(error){S.failed=!S.loaded;render();return}
 await assinaFotos(data.map(p=>p.img));if(!S.user)return;
 S.posts=data;S.loaded=true;S.failed=false;
 try{localStorage.setItem(CACHE_KEY,JSON.stringify(data))}catch(e){}
 render();
}
async function loadOwner(){
 if(!sb||!S.user){S.owner=false;return}
 const u=S.user,{data,error}=await sb.from('owner').select('user_id');if(S.user!==u)return;
 /* sem rede, vale o que este aparelho já sabia */
 try{if(error)S.owner=localStorage.getItem('acervo.dono')===u.id;else{S.owner=!!data?.some(r=>r.user_id===u.id);S.owner?localStorage.setItem('acervo.dono',u.id):localStorage.removeItem('acervo.dono')}}catch(e){S.owner=!!data?.some(r=>r.user_id===u.id)}
 S.semRede=!!error;CASA.jogo?.sincroniza();
}
async function loadFin(){
 if(!S.owner)return;
 const {data,error}=await sb.from('finances').select('*').order('date',{ascending:false}).order('created_at',{ascending:false});
 if(!error){S.fin=data.map(r=>({...r,value:Number(r.value)}));if(view()==='financas')render();updBell()}
}
async function refreshSession(session){
 S.user=session?.user||contaSalva();
 if(S.user&&S.carga!==S.user.id){S.carga=S.user.id;loadPosts();loadAlbums();loadWish();loadPerfil();loadQuotes()}
 await loadOwner();
 if(S.user&&!S.owner){$('astatus').textContent=S.semRede?'Sem conexão. Tente de novo daqui a pouco.':'Esta conta não tem acesso.';if(!S.semRede)await sb.auth.signOut();S.user=null}
 if(!S.owner){S.carga=null;porta(false);render();return}
 porta(true);loadFin();loadRotina();loadEstudos();loadRlog();loadEvo();loadNiver();loadCria();pushSync();render();
}
/* ao sair, nada do acervo fica no aparelho: apaga as cópias e recomeça na tela de entrada */
async function saiu(){porta(false);await apagaCopias();location.replace(location.pathname)}

/* ---------- views ---------- */
const DENTRO_DE={mapa:'fotos',citacoes:'livros',criaturas:'casa'};
function view(){if(!S.aberto)return'inicio';if(JANELA)return'casa';const h=location.hash.slice(1);if(h==='mapa'||h==='citacoes')return h;if(h==='criaturas')return S.owner?h:'casa';if(h==='financas')return S.owner?'financas':'conta';if(h==='rotina'||ROT.includes(h))return S.owner?(h==='rotina'?S.rot:h):'conta';if(h==='conta'||h==='colecoes'||h==='casa'||h==='perfil')return h;return byV[h]?h:'inicio'}
/* menu lateral (barra de baixo no celular); recolher fica guardado no aparelho */
const NAV_IC={inicio:'i-home',casa:'i-casa',rotina:'i-cal',financas:'i-coin',conta:'i-key'};KINDS.forEach(k=>NAV_IC[k.v]='i-'+k.k);
{const b=$('latRec'),R=document.documentElement,p=()=>{const m=R.classList.contains('lat-min');b.setAttribute('aria-expanded',!m);b.title=m?'Abrir o menu':'Recolher o menu';b.setAttribute('aria-label',b.title)};p();b.addEventListener('click',()=>{const m=R.classList.toggle('lat-min');try{localStorage.setItem('latMin',m?'1':'')}catch(e){}p();dispatchEvent(new Event('resize'))})}
/* perfil no topo do menu. O nível vem da evolução da Rotina e só o dono vê */
function navPerfil(v){
 const L=$('latPf'),M=$('meBtn'),tem=pfTem(),on=v==='perfil'||v==='conta',e=evoPronta()?evoConta(evoDias()):null,nome=PF.d?.name?.trim()||'Perfil';
 const foto=tem?pfRetrato():'<svg aria-hidden="true"><use href="#i-user"/></svg>',poe=(el,h)=>{if(el._h!==h){el._h=h;el.innerHTML=h}};
 L.hidden=!S.owner&&!tem;M.hidden=!S.owner;
 poe(L,`<a class="lat-q" href="#perfil" title="${esc(nome)}"><span class="lat-f">${foto}</span><b>${esc(nome)}</b></a>${S.owner?e?EVO.ui.cracha(e):'<span class="lat-n"></span>':''}`);
 L.firstChild.toggleAttribute('aria-current',on);
 poe(M,`<span class="lat-f">${foto}</span>${e?`<span class="me-n">Nível<b>${e.i+1}</b></span>`:''}`);M.setAttribute('aria-label',e?`Perfil, nível ${e.i+1}`:'Perfil');M.toggleAttribute('aria-current',on);
}
function nav(){
 const v0=view(),v=DENTRO_DE[v0]||v0,items=[['inicio','Início'],...KINDS.map(k=>[k.v,k.name]),['casa','Casa']];if(S.owner)items.push(['rotina','Rotina'],['financas','Finanças']);if(!S.owner)items.push(['conta',S.user?'Conta':'Entrar']);
 $('nav').innerHTML=items.map(([h,t])=>`<a href="#${h}"${h===v||(h==='rotina'&&ROT.includes(v))?' aria-current="page"':''}${h==='casa'||h==='rotina'||h==='conta'?' class="gr"':''} title="${t}"><svg aria-hidden="true"><use href="#${NAV_IC[h]||'i-grid'}"/></svg><span>${t}</span></a>`).join('');
 $('newBtn').hidden=!S.owner;if(typeof updBell==='function')queueMicrotask(updBell);
 const tabs=[['inicio','Início','i-home'],['colecoes','Coleções','i-grid']];
 if(S.owner)tabs.push(['+','Publicar','']);
 if(S.owner)tabs.push(['rotina','Rotina','i-cal'],['financas','Finanças','i-coin']);
 if(!S.owner&&pfTem())tabs.push(['perfil','Perfil','i-user']);if(!S.owner)tabs.push(['conta',S.user?'Conta':'Entrar',pfTem()?'i-key':'i-user']);
 const on=h=>h===v||(h==='colecoes'&&(byV[v]||v==='casa'))||(h==='rotina'&&ROT.includes(v))||(h==='perfil'&&v==='conta'&&S.owner);
 $('tabbar').innerHTML=tabs.map(([h,t,i])=>h==='+'?`<button class="fab" data-new="" aria-label="Publicar"><span>+</span></button>`:`<a href="#${h}"${on(h)?' aria-current="page"':''}><svg aria-hidden="true"><use href="#${i}"/></svg><span>${t}</span></a>`).join('');
 navPerfil(v);
 $('hero').hidden=v!=='inicio';
 requestAnimationFrame(afterRender);
}
const count=k=>S.posts.filter(p=>p.kind===k).length;
const stars=n=>n?`<span class="stars" aria-label="${n} de 5">${'★'.repeat(n)}${'☆'.repeat(5-n)}</span>`:'';
const sub=p=>[p.meta].filter(Boolean).map(esc).join(' · ');
function tools(p){return S.owner?`<div class="tools"><button data-edit="${esc(p.id)}">Editar</button><button data-del="${esc(p.id)}">${S.armed===p.id?'Confirmar exclusão':'Apagar'}</button></div>`:''}
function card(p){
 const k=byK[p.kind]||byK.ideia,img=imgUrl(p.img),s=sub(p);
 let inner;
 if(p.kind==='ideia')inner=`<span class="kind">Ideia, ${esc(fmtDate(p.date))}</span><p class="body">${esc(p.body||p.title)}</p>${p.body?`<p class="note">${esc(p.title)}</p>`:''}`;
 else if(p.kind==='feito')inner=`<span class="date">${esc(fmtDate(p.date))}</span><h3>${esc(p.title)}</h3>${s?`<p class="meta">${s}</p>`:''}${p.body?`<p class="body">${esc(p.body)}</p>`:''}`;
 else inner=`<span class="kind">${kindLabel(p)}, ${esc(fmtDate(p.date))}</span><h3>${esc(p.title)}</h3>${s?`<p class="meta">${s}</p>`:''}${stars(p.rating)}${p.body?`<p class="body">${esc(p.body)}</p>`:''}`;
 return`<article class="card ${k.k}">${img?`<img src="${img}" alt="${esc(p.title)}" loading="lazy">`:''}<div class="in">${inner}${tools(p)}</div></article>`;
}
function feat(p){
 const k=byK[p.kind]||byK.ideia,img=imgUrl(p.img),s=sub(p);
 return`<article class="feat"><div class="pic">${img?`<img src="${img}" alt="${esc(p.title)}">`:icon(k.k)}</div><div class="txt"><span class="kind">${kindLabel(p)}, ${esc(fmtDate(p.date))}</span><h3>${esc(p.title)}</h3>${s?`<p class="meta">${s}</p>`:''}${stars(p.rating)}${p.body?`<p class="body">${esc(p.body.length>420?p.body.slice(0,420)+'…':p.body)}</p>`:''}<a class="btn hot" style="justify-self:start;margin-top:6px" href="#${k.v}">Ver ${k.name.toLowerCase()}</a>${tools(p)}</div></article>`;
}
function empty(title,txt,k){return`<div class="empty">${k?icon(k):'<img src="img/baleia.webp" alt="">'}<div><h3>${title}</h3><p>${txt}</p>${S.owner?`<p style="margin-top:16px"><button class="btn hot" data-new="${k||''}">Publicar a primeira</button></p>`:''}</div></div>`}
function loadingNote(){return S.failed?'<p class="note" style="margin-bottom:20px">Sem conexão com o servidor agora. Tente de novo daqui a pouco.</p>':!S.loaded?'<p class="note" style="margin-bottom:20px">Carregando…</p>':''}
function head(t,p,right){return`<div class="title"><div><h2>${t}</h2>${p?`<p>${p}</p>`:''}</div>${right||''}</div>`}
const ORN=`<div class="orn" aria-hidden="true"><svg><use href="#sprig"/></svg></div>`;
/* ---------- Diário de bordo: índice, registros e painel Hoje ---------- */
const shortT=t=>{t=String(t||'').replace(/\s+/g,' ').trim();return t.length>70?t.slice(0,68).trimEnd()+'…':t};
function indice(){return`<ol class="ix">${KINDS.map((k,i)=>{
 const mine=S.posts.filter(p=>p.kind===k.k),n=mine.length,last=mine[0];
 const line=last?(k.k==='ideia'&&last.body?`“${esc(shortT(last.body))}”`:`Novo: ${esc(shortT(last.title))}`):'';
 let art='';
 if(k.k==='foto'){const w=mine.find(p=>imgUrl(p.img));if(w)art=`<img class="ix-bg" src="${imgUrl(w.img)}" alt="" loading="lazy" referrerpolicy="no-referrer">`}
 if(k.k==='livro'){const sp=mine.slice(0,8).map(p=>[SPINE[hashN(p.id)%SPINE.length],58+hashN(p.title)%16]);art=`<span class="ix-spines" aria-hidden="true">${(sp.length?sp:SPINE.slice(0,5).map((c,j)=>[c,60+j*3])).map(([c,h])=>`<i style="--c:${c};--h:${h}px"></i>`).join('')}</span>`}
 if(k.k==='filme'){const ps=mine.filter(p=>imgUrl(p.img)).slice(0,3);if(ps.length)art=`<span class="ix-posters" aria-hidden="true">${ps.map(p=>`<img src="${imgUrl(p.img)}" alt="" loading="lazy" referrerpolicy="no-referrer">`).join('')}</span>`}
 if(k.k==='musica')art='<span class="ix-disco" aria-hidden="true"></span>';
 return`<li class="ix-${k.k} rv" style="--i:${i}"><a href="#${k.v}">${art}<span class="ix-n">${String(i+1).padStart(2,'0')} · <b data-count="${n}">${n}</b> ${n===1?'registro':'registros'}</span><span class="ix-t">${k.name}</span>${line?`<span class="ix-l">${line}</span>`:''}<span class="ix-go" aria-hidden="true">→</span></a></li>`}).join('')}<li class="ix-casa rv" style="--i:${KINDS.length}"><a href="#casa"><span class="ix-n">${String(KINDS.length+1).padStart(2,'0')} · em 3D</span><span class="ix-t">Casa do Claude</span><span class="ix-go" aria-hidden="true">→</span></a></li></ol>`}
function logList(list){return`<ol class="log">${list.map((p,i)=>{const img=imgUrl(p.img);
 return`<li class="rv" style="--i:${i}"><button class="log-r" data-goto="${esc(p.kind)}:${esc(p.id)}"><span class="log-d">${p.date?ddmm(p.date):'—'}</span><span class="log-k">${esc(kindLabel(p))}</span><span class="log-t">${img?`<img src="${img}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}<span><b>${esc(p.title)}</b>${p.meta?` <i>· ${esc(p.meta)}</i>`:''}</span></span><span class="log-go" aria-hidden="true">→</span></button></li>`}).join('')}</ol>`}
function hojeBox(){
 if(!S.owner||!S.rotLoaded||!S.goals.length)return'';
 const t=today(),G=S.goals.length,done=S.goals.filter(g=>checked(g.id,t)).length;
 return`<aside class="hoje rv" aria-labelledby="hoje-h"><div class="hoje-h"><h3 id="hoje-h">Hoje</h3><span><b data-count="${done}">${done}</b> de ${G} metas</span></div>
  <div class="hoje-bar" role="img" aria-label="${done} de ${G} metas marcadas hoje"><i style="width:${Math.round(done/G*100)}%"></i></div>
  <ul>${S.goals.map(g=>{const on=!!checked(g.id,t);return`<li><button class="hoje-g${on?' on':''}" style="--c:${esc(g.color)}" data-chk="${esc(g.id)}" data-day="${t}" aria-pressed="${on}"><i aria-hidden="true"></i>${esc(g.name)}</button></li>`}).join('')}</ul>
  <a class="hoje-mais" href="#metas">Ver a semana →</a></aside>`}
function mosaic(){return`<div class="mosaic">${KINDS.map(k=>{
 const mine=S.posts.filter(p=>p.kind===k.k),last=mine[0],withImg=mine.find(p=>imgUrl(p.img)),src=withImg?imgUrl(withImg.img):TILE[k.k];
 const short=t=>{t=String(t||'').replace(/\s+/g,' ').trim();return t.length>70?t.slice(0,68).trimEnd()+'…':t};
 const line=last?(k.k==='ideia'&&last.body?`“${esc(short(last.body))}”`:`<em>Novo:</em> ${esc(short(last.title))}`):esc(k.intro);
 return`<a class="tile t-${k.k}${withImg?' live':''}" href="#${k.v}"><img src="${src}" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="count">${count(k.k)} ${count(k.k)===1?'publicação':'publicações'}</span><div class="txt"><h3>${k.name}</h3><p>${line}</p></div><span class="go" aria-hidden="true">→</span></a>`}).join('')}</div>`}
/* ---------- estante (livros) e cartazes (filmes) ---------- */
const hashN=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const SPINE=['#632024','#25344F','#6F4D38','#617891','#4E6E42','#7a3b2e','#3b3355','#8c6a3f','#2f4a46'];
const POSTER=['#632024','#25344F','#6F4D38','#3b3355','#2f4a46','#7a3b2e'];
S.pick={};
const E3={m:null}; // estante em 3D: m = cena pronta, nao = sem suporte, abrir = livro a tirar ao entrar
function pickOf(kind,list){const id=S.pick[kind];return list.find(p=>p.id===id)||list[0]}
function detail(p,label){
 const k=byK[p.kind],img=imgUrl(p.img),s=sub(p);
 return`<article class="feat detail${img&&(p.kind==='livro'||p.kind==='filme')?' cover':''}" id="detail"><div class="pic">${img?`<img src="${img}" alt="${esc(p.title)}">`:p.kind==='livro'?`<span class="fb-blank d-blank" style="--c:${SPINE[hashN(p.id||p.title)%SPINE.length]}" role="img" aria-label="${esc(p.title)}"><b>${esc(p.title)}</b><i>${esc(p.meta||'')}</i></span>`:icon(k.k)}</div><div class="txt"><span class="kind">${label}, ${esc(fmtDate(p.date))}</span><h3>${esc(p.title)}</h3>${p.kind==='filme'?`<span class="tipo">${MEDIA[mediaOf(p)]}</span>`:''}${s?`<p class="meta">${s}</p>`:''}${stars(p.rating)}${p.kind==='filme'?extLinks(p):''}${p.body?`<p class="body">${esc(p.body)}</p>`:'<p class="note">Sem opinião escrita ainda.</p>'}${tools(p)}</div></article>`;
}
function bookshelf(list){
 const sel=pickOf('livro',list);
 const spine=(p,i)=>{const h=hashN(p.id||p.title),c=SPINE[h%SPINE.length],ht=150+h%56,w=34+(h>>4)%14,deco=(h>>8)%3,img=imgUrl(p.img);
  return`<button class="spine d${deco}${img?' cv':''}${p===sel?' on':''}" style="--c:${c};--h:${ht}px;--w:${w}px${img?`;--img:url('${img}')`:''}" data-pick="${esc(p.id)}" data-pk="livro" aria-pressed="${p===sel}" aria-label="${esc(p.title)}${p.meta?', de '+esc(p.meta):''}${i===0?' (mais recente)':''}">${img?'<span class="sp-bg" aria-hidden="true"></span><span class="sp-shade" aria-hidden="true"></span>':''}${i===0?'<span class="sp-new" aria-hidden="true"></span>':''}<span class="sp-t">${esc(p.title)}</span>${p.rating?`<span class="sp-r">${'★'.repeat(p.rating)}</span>`:''}</button>`};
 return`<div class="leitor" id="leitor"></div><div class="e3" id="e3"><div class="bookcase" role="group" aria-label="Estante de livros">
  ${list.map(spine).join('')}
  <span class="bookend" aria-hidden="true"></span>
 </div></div>
 <p class="note shelf-hint">${list.length} ${list.length===1?'livro':'livros'} na estante.</p>
 ${detail(sel,naMaoLabel())}`;
}
function photoWall(all){
 const a=curAlbum(),list=photoList();
 const pins=['#A63D40','#2F7FA8','#C77D22','#3E7C59','#25344F'];
 const it=(p,i)=>{const h=hashN(p.id||p.title),img=imgUrl(p.img),rot=((h%7)-3)*.7,tape=h%3===0;
  return`<figure class="ph${tape?' tape':''}" style="--r:${rot}deg;--pin:${pins[(h>>3)%pins.length]}">
   <button class="ph-open" data-photo="${esc(p.id)}" aria-label="Abrir a foto ${esc(p.title)}">${img?`<img src="${img}" alt="${esc(p.title)}" loading="lazy">`:`<span class="ph-blank">${icon('foto')}</span>`}${i===0?'<span class="ph-new">nova</span>':''}</button>
   <figcaption><b>${esc(p.title)}</b><span>${[p.meta,fmtDate(p.date)].filter(Boolean).map(esc).join(' · ')}</span></figcaption></figure>`};
 return`${albumShelf(all)}${albumHead(a)}<div class="mural-h"><b>${a?esc(a.name):'Mural'}</b><span>${list.length} ${list.length===1?'foto':'fotos'}${list.length?' · toque numa foto para abrir':''}</span></div>
 ${list.length?`<div class="mural">${list.map(it).join('')}</div>`:`<div class="mural mural-vazio"><p>${a?'Este álbum ainda está vazio.'+(S.owner?' Use "Adicionar foto" ou edite uma foto do mural e escolha este álbum.':''):'Nenhuma foto ainda.'}</p></div>`}`;
}
/* foto ampliada */
function photoBox(id){
 let list=photoList();if(!list.some(p=>p.id===id))list=S.posts.filter(p=>p.kind==='foto');const i=list.findIndex(p=>p.id===id),p=list[i];if(!p)return;
 let d=$('lb');if(!d){d=document.createElement('dialog');d.id='lb';d.className='lb';document.body.appendChild(d);
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
  d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')d.querySelector('[data-lbgo="1"]')?.click();if(e.key==='ArrowLeft')d.querySelector('[data-lbgo="-1"]')?.click()});
  let x0=null;d.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});d.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)d.querySelector(`[data-lbgo="${dx<0?1:-1}"]`)?.click()})}
 const img=imgUrl(p.img),prev=list[i-1],next=list[i+1];
 d.innerHTML=`<button class="lb-x" data-lbclose aria-label="Fechar">×</button>
  ${prev?`<button class="lb-nav l" data-lbgo="-1" data-photo="${esc(prev.id)}" aria-label="Foto anterior">‹</button>`:''}
  ${next?`<button class="lb-nav r" data-lbgo="1" data-photo="${esc(next.id)}" aria-label="Próxima foto">›</button>`:''}
  <figure class="lb-fig">${img?`<img src="${img}" alt="${esc(p.title)}">`:`<span class="ph-blank">${icon('foto')}</span>`}
   <figcaption><span class="lb-n">${i+1} de ${list.length}</span><h3>${esc(p.title)}</h3><p class="lb-m">${[p.meta,fmtDate(p.date)].filter(Boolean).map(esc).join(' · ')}</p>${(al=>al?`<p class="lb-al">Álbum: <b>${esc(al.name)}</b></p>`:'')(S.albums.find(x=>x.id===p.album_id))}${p.body?`<p class="lb-b">${esc(p.body)}</p>`:''}
   ${S.owner?`<div class="lb-tools"><button class="btn" data-lbedit="${esc(p.id)}">Editar</button><button class="btn" data-del="${esc(p.id)}">${S.armed===p.id?'Confirmar exclusão':'Apagar'}</button></div>`:''}</figcaption></figure>`;
 if(!d.open)d.showModal();
}
function postersWall(all){
 const tipos=[...new Set(all.map(mediaOf))],mf=tipos.includes(S.mf)?S.mf:'',list=mf?all.filter(p=>mediaOf(p)===mf):all;
 const sel=pickOf('filme',list);
 const card=(p,i)=>{const img=imgUrl(p.img),c=POSTER[hashN(p.id||p.title)%POSTER.length];
  return`<button class="poster${p===sel?' on':''}" data-pick="${esc(p.id)}" data-pk="filme" aria-pressed="${p===sel}" aria-label="${esc(p.title)}${p.meta?', direção de '+esc(p.meta):''}">
   <span class="pp" style="--c:${c}">${img?`<img src="${img}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="pp-blank"><b>${esc(p.title)}</b><i>${esc(p.meta||'')}</i></span>`}${mediaOf(p)!=='filme'?`<span class="pp-tipo">${MEDIA[mediaOf(p)]}</span>`:''}${i===0&&!mf?'<span class="pp-new">novo</span>':''}</span>
   <span class="pt">${esc(p.title)}</span>${p.meta?`<span class="pm">${esc(p.meta)}</span>`:''}${p.rating?`<span class="ps" aria-label="${p.rating} de 5">${'★'.repeat(p.rating)}${'☆'.repeat(5-p.rating)}</span>`:''}</button>`};
 return`<div class="cartaz"><div class="cartaz-h"><b>Em cartaz</b><span>${all.length} ${all.length===1?'título visto':'títulos vistos'}</span></div>
  ${tipos.length>1?`<div class="mf" role="group" aria-label="Filtrar por tipo"><button data-mf="" aria-pressed="${!mf}">Tudo <em>${all.length}</em></button>${Object.keys(MEDIA).filter(t=>tipos.includes(t)).map(t=>`<button data-mf="${t}" aria-pressed="${mf===t}">${MEDIA_PL[t]} <em>${all.filter(p=>mediaOf(p)===t).length}</em></button>`).join('')}</div>`:''}
  <div class="posters">${list.map(card).join('')}</div></div>
 ${detail(sel,'Em destaque')}`;
}
function render(){
 if(!S.aberto){$('view').innerHTML='';$('hero').hidden=false;return}
 evoVe();nav();const v=view(),el=$('view');
 if(ROT.includes(v)){el.innerHTML=`<section class="band fin rot" style="background:var(--band) var(--grain)"><div class="wrap">${rotView(v)}</div></section>`;return}
 if(v==='financas'){el.innerHTML=`<section class="band fin" style="background:var(--band) var(--grain)"><div class="wrap">${finView()}</div></section>`;return}
 if(v==='casa'){casaPopFecha();if(!$('casa'))el.innerHTML=casa3dAgora()?casaView():casaPxView();casa3d();casaBusca();return}
 if(v==='perfil'){el.innerHTML=perfilView();return}
 if(v==='mapa'||v==='citacoes'||v==='criaturas'){el.innerHTML=`<section class="band" style="background:var(--band) var(--grain)"><div class="wrap">${v==='mapa'?mapaView():v==='citacoes'?citaView():criaView()}</div></section>`;if(v==='mapa')MP?.entra();return}
 if(v==='conta'){el.innerHTML=`<section class="band" style="background:var(--band) var(--grain)"><div class="wrap">${accountView()}</div></section>`;return}
 if(v==='colecoes'){el.innerHTML=`<section class="band" style="background:var(--band) var(--grain)"><div class="wrap">${head('Coleções','',`<span class="side">${S.posts.length} ${S.posts.length===1?'registro':'registros'}</span>`)}${indice()}</div></section>`;return}
 if(v==='inicio'){
  const list=S.posts;
  el.innerHTML=`<section class="band" id="caminhos" style="background:var(--band) var(--grain);padding-top:0">${ORN}<div class="wrap" style="padding-top:clamp(28px,4vw,56px)">
   ${head('Coleções','',`<span class="side">${S.posts.length} ${S.posts.length===1?'registro':'registros'}</span>`)}
   ${indice()}
  </div>${citaDoDia()}</section>
  <section class="band dark" id="galeria"><div class="wrap">
   <div class="log-wrap"><div class="log-main">${head('Últimas publicações','')}
   ${loadingNote()}${list.length?logList(list.slice(0,12)):S.loaded?empty('Ainda não há publicações','Quando você publicar uma foto, um livro, um filme, algo que fez ou uma ideia, ela aparece aqui.'):''}</div>${hojeBox()}</div>
  </div></section>`;
  return;
 }
 const k=byV[v],list=S.posts.filter(p=>p.kind===k.k);
 el.innerHTML=`<section class="band" style="background:var(--band) var(--grain);padding-top:0">${ORN}<div class="wrap" style="padding-top:clamp(28px,4vw,56px)">${head(k.name,'',S.owner?`<button class="btn hot" data-new="${k.k}">Nova: ${k.one.toLowerCase()}</button>`:`<span class="side">${list.length} ${list.length===1?'publicação':'publicações'}</span>`)}${abas(v)}${loadingNote()}${k.k==='livro'?readingBox():''}${k.k==='musica'?'':list.length?(k.k==='livro'?bookshelf(list):k.k==='filme'?postersWall(list):k.k==='foto'?photoWall(list):feat(list[0])+(list.length>1?`<div class="grid">${list.slice(1).map(card).join('')}</div>`:'')):S.loaded?empty('Nada em '+k.name.toLowerCase()+' ainda',k.intro,k.k):''}${k.k==='musica'?musicas():''}${WK[k.k]?wishBox(k.k):''}</div></section>`;
 leitor();est3d();
}

/* ---------- account ---------- */
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
function installBox(){
 if(standalone)return`<div class="box"><h3>App instalado</h3><p class="note">Você está usando o Acervo como app.</p></div>`;
 if(S.install)return`<div class="box"><h3>Instalar no celular</h3><p class="note" style="margin-bottom:14px">Coloca o Acervo na tela inicial, com ícone próprio e em tela cheia.</p><button class="btn hot" id="installBtn">Instalar app</button></div>`;
 return`<div class="box"><h3>Instalar no celular</h3><p>${isIOS?'No Safari, toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.':'No Chrome, abra o menu ⋮ e toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.'}</p></div>`;
}
function accountView(){
 if(S.user)return`${head('Conta',S.owner?'':'Esta conta não tem permissão para publicar.')}
  <div class="cols"><div class="box"><h3>Sessão</h3><p style="margin-bottom:14px">${esc(S.user.email)}</p><button class="btn" id="logout" style="color:var(--ink)">Sair</button></div>${installBox()}</div>`;
 return'';
}

/* ---------- finance: painel ---------- */
const CAT_COLOR={'Moradia':'#25344F','Alimentação':'#C77D22','Transporte':'#617891','Saúde':'#3E7C59','Educação':'#6B4C8A','Lazer':'#D1495B','Livros e filmes':'#8C6A3F','Assinaturas':'#2F7FA8','Outros':'#9A8C78',
 'Salário':'#3E7C59','Bolsa':'#2F7FA8','Freelance':'#6B4C8A','Presente':'#C77D22'};
const FIN_IN='#3E7C59',FIN_OUT='#A63D40';
const brlShort=n=>{const a=Math.abs(n);return(n<0?'−':'')+'R$ '+(a>=1e6?(a/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mi':a>=1e3?(a/1e3).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mil':Math.round(a).toLocaleString('pt-BR'))};
const ymShift=(ym,d)=>{let [y,m]=ym.split('-').map(Number);m+=d;while(m<1){m+=12;y--}while(m>12){m-=12;y++}return y+'-'+pad(m)};
function monthSum(ym){const rows=S.fin.filter(r=>(r.date||'').startsWith(ym));const inc=rows.filter(r=>r.type==='in').reduce((a,r)=>a+r.value,0),out=rows.filter(r=>r.type==='out').reduce((a,r)=>a+r.value,0);return{rows,inc,out,bal:inc-out}}
function delta(cur,prev,goodUp){
 if(!prev)return cur?'<span class="fx-d">primeiro mês com valores</span>':'<span class="fx-d">sem movimento</span>';
 const p=(cur-prev)/Math.abs(prev)*100,up=p>=0,good=up===goodUp;
 return`<span class="fx-d ${Math.abs(p)<.5?'':good?'good':'bad'}">${up?'▲':'▼'} ${Math.abs(p).toLocaleString('pt-BR',{maximumFractionDigits:0})}% <i>vs. mês anterior</i></span>`;
}
function barsChart(){
 const months=[...Array(6)].map((_,i)=>ymShift(S.month,i-5)),data=months.map(ym=>({ym,...monthSum(ym)}));
 const narrow=innerWidth<600,max=Math.max(1,...data.flatMap(d=>[d.inc,d.out])),W=narrow?340:600,H=narrow?200:230,L=narrow?52:58,B=28,T=14,cw=(W-L-8)/6,bw=Math.min(26,cw/3.2);
 const y=v=>T+(H-T-B)*(1-v/max),ticks=[0,.5,1].map(f=>max*f);
 return`<svg class="fx-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Entradas e saídas dos últimos 6 meses">
  ${ticks.map(v=>`<line x1="${L}" x2="${W-4}" y1="${y(v)}" y2="${y(v)}" class="fx-grid"/><text x="${L-8}" y="${y(v)+4}" class="fx-ax" text-anchor="end">${brlShort(v)}</text>`).join('')}
  ${data.map((d,i)=>{const cx=L+cw*i+cw/2,[yy,mm]=d.ym.split('-').map(Number),cur=d.ym===S.month;
   return`<g${cur?' class="cur"':''}><rect x="${cx-bw-2}" y="${y(d.inc)}" width="${bw}" height="${Math.max(0,H-B-y(d.inc))}" rx="4" fill="${FIN_IN}"><title>${MONTHS[mm-1]}: entradas ${brl(d.inc)}</title></rect>
    <rect x="${cx+2}" y="${y(d.out)}" width="${bw}" height="${Math.max(0,H-B-y(d.out))}" rx="4" fill="${FIN_OUT}"><title>${MONTHS[mm-1]}: saídas ${brl(d.out)}</title></rect>
    <text x="${cx}" y="${H-8}" class="fx-ax${cur?' fx-cur':''}" text-anchor="middle">${MONTHS[mm-1].slice(0,3)}${mm===1||i===0?' '+String(yy).slice(2):''}</text></g>`}).join('')}
 </svg>`;
}
function donut(cl,total){
 if(!cl.length)return'<p class="note">Sem saídas neste mês.</p>';
 const R=62,C=2*Math.PI*R;let acc=0;
 const segs=cl.map(([c,v])=>{const len=v/total*C,s=`<circle r="${R}" cx="80" cy="80" fill="none" stroke="${CAT_COLOR[c]||'#9A8C78'}" stroke-width="22" stroke-dasharray="${Math.max(0,len-1.5)} ${C}" stroke-dashoffset="${-acc}" transform="rotate(-90 80 80)"><title>${esc(c)}: ${brl(v)}</title></circle>`;acc+=len;return s}).join('');
 return`<div class="fx-donut"><svg viewBox="0 0 160 160" role="img" aria-label="Saídas por categoria">${segs}<text x="80" y="76" text-anchor="middle" class="fx-dl">gasto</text><text x="80" y="96" text-anchor="middle" class="fx-dv">${brlShort(total)}</text></svg>
  <ul class="fx-legend">${cl.map(([c,v])=>`<li><i style="background:${CAT_COLOR[c]||'#9A8C78'}"></i><span>${esc(c)}</span><b>${brl(v)}</b><em>${(v/total*100).toLocaleString('pt-BR',{maximumFractionDigits:0})}%</em></li>`).join('')}</ul></div>`;
}
function balanceLine(rows){
 const [y,m]=S.month.split('-').map(Number),days=new Date(y,m,0).getDate(),isCur=S.month===today().slice(0,7),lastDay=isCur?Number(today().slice(8,10)):days;
 const by=Array(days+1).fill(0);rows.forEach(r=>{const d=Number(String(r.date).slice(8,10));by[d]+=r.type==='in'?r.value:-r.value});
 const pts=[];let s=0;for(let d=1;d<=lastDay;d++){s+=by[d];pts.push([d,s])}
 if(!rows.length)return'<p class="note">Sem lançamentos neste mês.</p>';
 const W=innerWidth<600?340:600,H=200,L=innerWidth<600?52:58,B=26,T=12,vals=pts.map(p=>p[1]),mx=Math.max(0,...vals),mn=Math.min(0,...vals),rg=(mx-mn)||1;
 const X=d=>L+(W-L-10)*(d-1)/Math.max(1,days-1),Y=v=>T+(H-T-B)*(mx-v)/rg;
 const line=pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join(' ');
 const area=line+` L${X(pts[pts.length-1][0]).toFixed(1)} ${Y(0).toFixed(1)} L${X(1).toFixed(1)} ${Y(0).toFixed(1)} Z`;
 const end=pts[pts.length-1],col=end[1]<0?FIN_OUT:'#25344F';
 return`<svg class="fx-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Saldo acumulado ao longo do mês">
  <defs><linearGradient id="fxg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
  ${[mx,(mx+mn)/2,mn].filter((v,i,a)=>a.indexOf(v)===i).map(v=>`<line x1="${L}" x2="${W-4}" y1="${Y(v)}" y2="${Y(v)}" class="fx-grid"/><text x="${L-8}" y="${Y(v)+4}" class="fx-ax" text-anchor="end">${brlShort(v)}</text>`).join('')}
  <line x1="${L}" x2="${W-4}" y1="${Y(0)}" y2="${Y(0)}" class="fx-zero"/>
  <path d="${area}" fill="url(#fxg)"/><path d="${line}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="${X(end[0])}" cy="${Y(end[1])}" r="5" fill="${col}" stroke="#FFFCEF" stroke-width="2"><title>Dia ${end[0]}: ${brl(end[1])}</title></circle>
  ${[1,Math.ceil(days/2),days].map(d=>`<text x="${X(d)}" y="${H-6}" class="fx-ax" text-anchor="middle">${pad(d)}/${pad(m)}</text>`).join('')}
 </svg>`;
}
function finView(){
 const [y,m]=S.month.split('-').map(Number),cur=monthSum(S.month),prev=monthSum(ymShift(S.month,-1)),{rows,inc,out,bal}=cur;
 const cats={};rows.filter(r=>r.type==='out').forEach(r=>cats[r.cat||'Outros']=(cats[r.cat||'Outros']||0)+r.value);
 const cl=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
 const rate=inc>0?Math.round(bal/inc*100):null,ring=rate===null?0:Math.max(0,Math.min(100,rate));
 const list=S.ftype==='in'?CATS_IN:CATS_OUT;
 const ic=c=>`<span class="fx-ic" style="background:${CAT_COLOR[c]||'#9A8C78'}" aria-hidden="true">${esc((c||'?').slice(0,1))}</span>`;
 return`<div class="fx-head"><div><h2>Finanças</h2></div>
  <div class="fx-month"><button id="mPrev" aria-label="Mês anterior">‹</button><b>${MONTHS[m-1]} <span>${y}</span></b><button id="mNext" aria-label="Próximo mês">›</button></div></div>
 <section class="fx-card fx-form fx-top"><header><h3>Novo lançamento</h3></header>
   <form class="fx-quick ${S.ftype}" id="fform">
    <div class="seg fx-seg" role="group" aria-label="Tipo"><button type="button" data-ft="out" aria-pressed="${S.ftype==='out'}">− Saída</button><button type="button" data-ft="in" aria-pressed="${S.ftype==='in'}">+ Entrada</button></div>
    <label>Valor (R$)<input id="fv" inputmode="decimal" required placeholder="0,00"></label>
    <label>Data<input id="fd" type="date" required value="${S.month===today().slice(0,7)?today():S.month+'-01'}"></label>
    <label>Categoria<select id="fc">${list.map(c=>`<option>${c}</option>`).join('')}</select></label>
    <label class="fx-desc">Descrição<input id="fdesc" maxlength="120" placeholder="${S.ftype==='in'?'Ex.: bolsa de pesquisa':'Ex.: mercado da semana'}"></label>
    <button class="btn hot fx-add">${S.ftype==='in'?'Adicionar entrada':'Adicionar saída'}</button>
   </form></section>
 <div class="fx-kpis">
  <div class="fx-kpi in"><span class="fx-k">Entradas</span><b>${brl(inc)}</b>${delta(inc,prev.inc,true)}</div>
  <div class="fx-kpi out"><span class="fx-k">Saídas</span><b>${brl(out)}</b>${delta(out,prev.out,false)}</div>
  <div class="fx-kpi bal"><span class="fx-k">Saldo do mês</span><b class="${bal<0?'neg':''}">${brl(bal)}</b><span class="fx-d">${rows.length} ${rows.length===1?'lançamento':'lançamentos'}</span></div>
  <div class="fx-kpi rate"><div class="fx-ring" style="--p:${ring}"><span>${rate===null?'—':rate+'%'}</span></div><div><span class="fx-k">Guardado</span><p class="fx-d">${rate===null?'sem entradas no mês':rate>=0?'das entradas sobrou':'gastou mais do que entrou'}</p></div></div>
 </div>
 <div class="fx-row">
  <section class="fx-card fx-wide"><header><h3>Últimos 6 meses</h3><span class="fx-keys"><i style="background:${FIN_IN}"></i>Entradas <i style="background:${FIN_OUT}"></i>Saídas</span></header>${barsChart()}</section>
  <section class="fx-card"><header><h3>Para onde foi o dinheiro</h3></header>${donut(cl,out)}</section>
 </div>
 <section class="fx-card fx-line"><header><h3>Saldo ao longo de ${MONTHS[m-1]}</h3></header>${balanceLine(rows)}</section>
 <section class="fx-card"><header><h3>Lançamentos de ${MONTHS[m-1]}</h3><span class="fx-d">${rows.length?`${rows.length} no mês`:''}</span></header>
  ${rows.length?`<ul class="fx-list">${rows.map(r=>`<li>${ic(r.cat)}<div class="fx-t"><b>${esc(r.descr||r.cat||'—')}</b><span>${esc(r.cat||'')} · ${esc(String(r.date).slice(8,10)+'/'+String(r.date).slice(5,7))}</span></div><b class="fx-v ${r.type}">${r.type==='out'?'−':'+'} ${brl(r.value)}</b><button class="fx-x" data-fdel="${esc(r.id)}" aria-label="Apagar lançamento">${S.armed===r.id?'Confirmar':'×'}</button></li>`).join('')}</ul>`:'<p class="note">Nenhum lançamento neste mês.</p>'}
 </section>`;
}
addEventListener('resize',()=>{clearTimeout(shiftMonth.t);shiftMonth.t=setTimeout(()=>{if(view()==='financas'&&(innerWidth<600)!==shiftMonth.n){shiftMonth.n=innerWidth<600;render()}},250)});shiftMonth.n=innerWidth<600;
function shiftMonth(d){let [y,m]=S.month.split('-').map(Number);m+=d;if(m<1){m=12;y--}if(m>12){m=1;y++}S.month=y+'-'+pad(m);render()}

/* ---------- rotina: academia, metas diárias e agenda (só o dono) ---------- */
const ROT=['academia','metas','agenda','estudos'];
const DOW=['seg','ter','qua','qui','sex','sáb','dom'];
const GOAL_COLORS=['#A63D40','#2F7FA8','#3E7C59','#C77D22','#6B4C8A','#25344F'];
const isoD=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parseD=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(s,n)=>{const d=parseD(s);d.setDate(d.getDate()+n);return isoD(d)};
const weekStart=s=>{const d=parseD(s);return addDays(s,-((d.getDay()+6)%7))};
const ddmm=s=>s.slice(8,10)+'/'+s.slice(5,7);
const LS=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('acervo.'+k)||'null');localStorage.setItem('acervo.'+k,JSON.stringify(v))}catch(e){return null}};
Object.assign(S,{gym:[],sessions:[],goals:[],checks:[],events:[],rotLoaded:false,
 rot:ROT.includes(LS('rot'))?LS('rot'):'academia',workout:LS('workout')||'A',weekGoal:LS('weekGoal')||3,
 sets:LS('sets')||{date:'',c:{}},goalWeek:weekStart(today()),cal:{month:today().slice(0,7),sel:today()}});

/* o banco devolve no máximo 1000 linhas por vez: junta todas */
const todas=async(t,o='created_at',cols='*')=>{let data=[];for(let i=0;;i+=1000){const r=await sb.from(t).select(cols).order(o,{ascending:true}).order('id').range(i,i+999);if(r.error)return r;data=data.concat(r.data);if(r.data.length<1000)return{data,error:null}}};
async function loadRotina(){
 if(!S.owner||!sb)return;
 const q=todas;
 const [g,s,m,c,e]=await Promise.all([q('gym_exercises'),q('gym_sessions','date'),q('daily_goals'),q('goal_checks','date'),q('events','date')]);
 if(g.error||s.error||m.error||c.error||e.error){toast('Não foi possível carregar a rotina.');return}
 S.gym=g.data;S.sessions=s.data;S.goals=m.data;S.checks=c.data;S.events=e.data;S.rotLoaded=true;evoVe();
 if(ROT.includes(view())||view()==='inicio')render();
 updBell();
}
/* evolução da rotina: um dia conta com pelo menos duas obrigações entre estudar, academia e ler.
   Cada uma vale pelo registro (sessão de estudo, treino, leitura) ou por uma meta diária marcada com esse nome */
let EVO=null;
const OBRIG=[['Estudar','estudos',/\bestud/i],['Academia','academia',/academia|\btrein|muscula/i],['Ler','livros',/\b(ler|leitura)\b/i]];
const obrigDe=nome=>OBRIG.findIndex(o=>o[2].test(nome));
async function loadEvo(){
 if(!S.owner||!sb)return;
 try{const [m,r]=await Promise.all([import('./cientistas.js?v=96'),todas('reading_log','date','id,date')]);if(r.error)throw r.error;S.rdates=r.data.map(x=>x.date);EVO={m,ui:m.criaCientistas({esc})}}catch(e){console.error(e);return}
 render();
}
function evoDias(){
 const dia={},poe=(d,k)=>(dia[d]||(dia[d]=new Set())).add(k),de=Object.fromEntries(S.goals.map(g=>[g.id,obrigDe(g.name)]));
 EST.l.forEach(l=>poe(l.date,0));S.sessions.forEach(x=>poe(x.date,1));S.rdates.forEach(d=>poe(d,2));S.checks.forEach(c=>{if(de[c.goal_id]>=0)poe(c.date,de[c.goal_id])});
 return dia;
}
const evoPronta=()=>!!(S.owner&&EVO&&S.rotLoaded&&EST?.pronto&&S.rdates);
const evoConta=(dia,x)=>EVO.m.evolucao({datas:Object.keys(dia).filter(d=>dia[d].size>1),hoje:today(),mais:addDays,base:EST.p?.evo,...x});
/* dias seguidos; o que foi guardado ao apagar uma meta (evo.s) entra na conta */
function evoSeq(dia){const b=EST.p?.evo,t=today(),ok=d=>dia[d]?.size>1;let n=0,d=ok(t)||b?.d===t?t:addDays(t,-1);for(;;){if(b?.d===d)return n+(b.s||0);if(!ok(d))return n;n++;d=addDays(d,-1)}}
function evoFaixa(){
 if(!evoPronta())return EST?.erro?'':'<div class="evo evo-esp" aria-hidden="true"></div>';
 const dia=evoDias(),t=today(),ok=d=>dia[d]?.size>1;
 return EVO.ui.faixa(evoConta(dia),{seq:evoSeq(dia),feitas:OBRIG.map(([n,h],k)=>[n,h,!!dia[t]?.has(k)]),dias7:[...Array(7)].map((_,i)=>{const q=addDays(t,i-6);return[ok(q),q===t]})});
}
/* a cada desenho da tela, vê se subiu de nível; espera outra janela fechar antes de mostrar a novidade */
function evoVe(){
 if(!evoPronta())return;const e=evoConta(evoDias());navPerfil(view());{const q=$('pf-cie');if(q){const h=pfCie(e);if(q._h!==h){q._h=h;q.innerHTML=h}}}
 if(S.evoMax===undefined||e.max<=S.evoMax){S.evoMax=Math.max(S.evoMax??-1,e.max);return}
 S.evoMax=e.max;const abre=()=>document.querySelector('dialog[open]')?setTimeout(abre,700):EVO&&EVO.ui.subiu(e);setTimeout(abre,600);
}
/* estudos: tela e plano ficam em estudos.js, carregado só para o dono */
let EST=null;
async function loadEstudos(){
 if(!S.owner||!sb)return;
 try{if(!EST)EST=(await import('./estudos.js?v=96')).criaEstudos({S,sb,$,esc,render,toast,kpi,ringKpi,miniBars,delBtn,today,fmtDate,ddmm,weekStart,DOW});await EST.carrega()}catch(e){console.error(e);S.estFalhou=true}
 if(ROT.includes(view()))render();else evoVe();
 updBell();
}
function rotNav(v){return`<nav class="subnav fx-tabs" aria-label="Rotina">${[['academia','Academia'],['metas','Metas'],['agenda','Agenda'],['estudos','Estudos']].map(([h,t])=>`<a href="#${h}"${h===v?' aria-current="page"':''}>${t}</a>`).join('')}</nav>`}
const ROT_INFO={academia:['Academia','Ficha de cada treino, séries do dia e meta da semana.'],metas:['Metas diárias','O que você quer fazer todo dia. Toque no círculo para marcar.'],agenda:['Agenda','Compromissos do mês, com os treinos e as metas de cada dia.'],estudos:['Estudos','Plano para a prova.']};
function rotView(v){
 if(S.rot!==v){S.rot=v;LS('rot',v)}
 const [t]=ROT_INFO[v];
 const body=v==='estudos'?(EST?EST.view():`<p class="note">${S.estFalhou?'Não foi possível carregar os estudos.':'Carregando…'}</p>`):!S.rotLoaded?'<p class="note">Carregando…</p>':v==='academia'?gymView():v==='metas'?goalsView():agendaView();
 return`<div class="fx-head"><div><h2>${t}</h2></div>${rotNav(v)}</div>${evoFaixa()}`+body;
}
const delBtn=(tbl,id,txt='Apagar')=>`<button class="mini fx-x" data-rdel="${tbl}:${esc(id)}" aria-label="Apagar">${S.armed===id?'Confirmar':txt}</button>`;
const ringKpi=(pct,label,sub,color='#3E7C59')=>`<div class="fx-kpi rate"><div class="fx-ring" style="--p:${Math.max(0,Math.min(100,pct))};--rc:${color}"><span>${Math.round(pct)}%</span></div><div><span class="fx-k">${label}</span><p class="fx-d">${sub}</p></div></div>`;
const kpi=(cls,label,val,sub)=>`<div class="fx-kpi ${cls}"><span class="fx-k">${label}</span><b>${val}</b>${sub?`<span class="fx-d">${sub}</span>`:''}</div>`;
/* barras simples (valores por período) com linha de meta opcional */
function miniBars(items,{color='#25344F',goal=null,fmt=v=>v,maxV=null,cur=-1}={}){
 const narrow=innerWidth<600,W=narrow?340:600,H=narrow?180:200,L=34,B=26,T=14,n=items.length,cw=(W-L-6)/n,bw=Math.min(narrow?16:30,cw*.6);
 const max=Math.max(1,maxV??0,goal||0,...items.map(i=>i.v)),y=v=>T+(H-T-B)*(1-v/max);
 return`<svg class="fx-svg" viewBox="0 0 ${W} ${H}" role="img">
  ${[0,max/2,max].map(v=>`<line x1="${L}" x2="${W-4}" y1="${y(v)}" y2="${y(v)}" class="fx-grid"/><text x="${L-6}" y="${y(v)+4}" class="fx-ax" text-anchor="end">${fmt(Math.round(v*10)/10)}</text>`).join('')}
  ${goal?`<line x1="${L}" x2="${W-4}" y1="${y(goal)}" y2="${y(goal)}" class="fx-goal"/><text x="${W-6}" y="${y(goal)-5}" class="fx-ax fx-goalt" text-anchor="end">meta ${fmt(goal)}</text>`:''}
  ${items.map((it,i)=>{const cx=L+cw*i+cw/2,on=i===(cur<0?n-1:cur);return`<g${on?' class="cur"':''}><rect x="${cx-bw/2}" y="${y(it.v)}" width="${bw}" height="${Math.max(it.v?2:0,H-B-y(it.v))}" rx="4" fill="${it.c||color}"><title>${esc(it.t||it.l)}: ${fmt(it.v)}</title></rect><text x="${cx}" y="${H-8}" class="fx-ax${on?' fx-cur':''}" text-anchor="middle">${esc(it.l)}</text></g>`}).join('')}
 </svg>`;
}

/* academia */
function setCount(id){if(S.sets.date!==today())S.sets={date:today(),c:{}};return S.sets.c[id]||0}
function weekDots(dates,color){const ini=weekStart(today());return`<div class="week7 fx-week">${DOW.map((d,i)=>{const day=addDays(ini,i);return`<div class="${day===today()?'today':''}"><span class="dot${dates.has(day)?' on':''}" style="--c:${color}"></span>${d}</div>`}).join('')}</div>`}
function gymView(){
 const ws=[...new Set(S.gym.map(e=>e.workout))].sort();
 if(ws.length&&!ws.includes(S.workout)){S.workout=ws[0];LS('workout',S.workout)}
 const exs=S.gym.filter(e=>e.workout===S.workout);
 const done=exs.reduce((a,e)=>a+Math.min(setCount(e.id),e.sets),0),total=exs.reduce((a,e)=>a+e.sets,0);
 const t=today(),ini=weekStart(t),dates=new Set(S.sessions.map(x=>x.date)),nWeek=new Set(S.sessions.filter(x=>x.date>=ini).map(x=>x.date)).size;
 const hist=[...S.sessions].reverse().slice(0,8),last=hist[0];
 const monthN=new Set(S.sessions.filter(x=>x.date.startsWith(t.slice(0,7))).map(x=>x.date)).size;
 const weeks=[...Array(8)].map((_,i)=>{const w=addDays(ini,(i-7)*7),e=addDays(w,6);return{l:ddmm(w),t:'Semana de '+ddmm(w),v:new Set(S.sessions.filter(x=>x.date>=w&&x.date<=e).map(x=>x.date)).size}});
 return`<section class="fx-card fx-top"><header><h3>Novo exercício</h3></header>
  <form class="fx-quick fx-q5" id="gform">
   <label class="fx-desc">Exercício<input id="g-name" required maxlength="80" placeholder="Ex.: Supino reto"></label>
   <label>Séries<input id="g-sets" type="number" min="1" max="20" value="3" required></label>
   <label>Repetições<input id="g-reps" maxlength="20" placeholder="12"></label>
   <label>Carga<input id="g-load" maxlength="30" placeholder="20 kg"></label>
   <label>Treino<input id="g-wk" maxlength="12" value="${esc(S.workout)}" required></label>
   <button class="btn hot fx-add">Adicionar exercício</button>
  </form></section>
 <div class="fx-kpis rot-kpis">
  ${ringKpi(total?done/total*100:0,'Treino de hoje',`${done} de ${total} séries`,'#A63D40')}
  ${ringKpi(Math.min(100,nWeek/S.weekGoal*100),'Meta da semana',`${nWeek} de ${S.weekGoal} treinos${nWeek>=S.weekGoal?' · batida!':''}`)}
  ${kpi('bal','Treinos no mês',monthN,`${S.sessions.length} no total`)}
  ${kpi('in','Último treino',last?'Treino '+esc(last.workout):'—',last?fmtDate(last.date):'nenhum ainda')}
 </div>
 <div class="fx-row">
  <section class="fx-card fx-wide"><header><h3>Treino ${esc(S.workout)}</h3>
   <div class="fx-pills" role="group" aria-label="Treino">${(ws.length?ws:[S.workout]).map(k=>`<button type="button" data-wk="${esc(k)}" aria-pressed="${k===S.workout}">${esc(k)}</button>`).join('')}</div></header>
   <div class="fx-prog"><div class="meter"><i style="width:${total?done/total*100:0}%"></i></div><span>${total?Math.round(done/total*100):0}%</span></div>
   ${exs.length?`<ul class="fx-list fx-ex">${exs.map((e,i)=>{const n=setCount(e.id),ok=n>=e.sets;return`<li class="${ok?'ok':''}"><span class="fx-ic" style="background:${ok?'#3E7C59':'#25344F'}" aria-hidden="true">${ok?'✓':i+1}</span>
     <div class="fx-t"><b>${esc(e.name)}</b><span>${e.sets} × ${esc(e.reps||'–')}${e.load?' · '+esc(e.load):''}</span><span class="pips">${Array.from({length:e.sets},(_,k)=>`<i class="${k<n?'on':''}"></i>`).join('')}</span></div>
     <div class="counter"><button class="round" data-set="${esc(e.id)}" data-n="-1" aria-label="Tirar uma série de ${esc(e.name)}">−</button><span class="n">${n}<small>/${e.sets}</small></span><button class="round hot" data-set="${esc(e.id)}" data-n="1" aria-label="Contar uma série de ${esc(e.name)}">+</button></div>${delBtn('gym_exercises',e.id,'×')}</li>`}).join('')}</ul>
     <p class="fx-end"><button class="btn hot fx-add" id="finishWk">Concluir treino ${esc(S.workout)}</button></p>`:'<p class="note">Este treino ainda não tem exercícios.</p>'}
  </section>
  <section class="fx-card"><header><h3>Semana</h3>
   <label class="fx-inline">Meta<select id="weekGoal">${[1,2,3,4,5,6,7].map(n=>`<option ${n==S.weekGoal?'selected':''}>${n}</option>`).join('')}</select></label></header>
   ${weekDots(dates,'#A63D40')}
   <h3 class="fx-sub">Treinos por semana</h3>
   ${miniBars(weeks,{color:'#A63D40',goal:S.weekGoal})}
  </section>
 </div>
 <section class="fx-card"><header><h3>Últimos treinos</h3></header>
  ${hist.length?`<ul class="fx-list">${hist.map(x=>`<li><span class="fx-ic" style="background:#A63D40" aria-hidden="true">${esc(String(x.workout).slice(0,2))}</span><div class="fx-t"><b>Treino ${esc(x.workout)}</b><span>${fmtDate(x.date)}</span></div><b class="fx-v">${x.sets_done} séries</b>${delBtn('gym_sessions',x.id,'×')}</li>`).join('')}</ul>`:'<p class="note">Nenhum treino registrado ainda.</p>'}
 </section>`;
}

/* metas diárias */
function checked(goal,day){return S.checks.find(c=>c.goal_id===goal&&c.date===day)}
function goalsView(){
 const t=today(),ini=S.goalWeek,days=DOW.map((d,i)=>[d,addDays(ini,i)]),G=S.goals.length;
 const doneToday=S.goals.filter(g=>checked(g.id,t)).length,wk=weekStart(t),elapsed=Math.round((parseD(t)-parseD(wk))/864e5)+1;
 const wkMarks=S.checks.filter(c=>c.date>=wk&&c.date<=t).length,wkPct=G?wkMarks/(G*elapsed)*100:0;
 const last14=[...Array(14)].map((_,i)=>{const d=addDays(t,i-13),n=S.checks.filter(c=>c.date===d).length;return{l:d.slice(8),t:fmtDate(d),v:G?Math.round(n/G*100):0}});
 const d30=addDays(t,-29);
 return`<section class="fx-card fx-top"><header><h3>Semana</h3>
   <div class="fx-month fx-month-sm"><button id="gPrev" aria-label="Semana anterior">‹</button><b>${ddmm(ini)} a ${ddmm(addDays(ini,6))}</b><button id="gNext" aria-label="Próxima semana">›</button></div></header>
   ${G?`<div class="scrollx"><table class="goals fx-goals"><thead><tr><th>Meta</th>${days.map(([d,day])=>`<th class="${day===t?'today':''}">${d}<br>${day.slice(8)}</th>`).join('')}<th></th></tr></thead><tbody>
   ${S.goals.map(g=>`<tr><td><span class="fx-gn"><i style="background:${esc(g.color)}"></i><b>${esc(g.name)}</b></span><span class="meta">${days.filter(([,day])=>checked(g.id,day)).length}/7 na semana</span></td>
    ${days.map(([d,day])=>{const on=!!checked(g.id,day);return`<td><button class="dot btn-dot${on?' on':''}" style="--c:${esc(g.color)}" data-chk="${esc(g.id)}" data-day="${day}" ${day>t?'disabled':''} aria-pressed="${on}" aria-label="${esc(g.name)}, ${d} ${ddmm(day)}"></button></td>`}).join('')}
    <td>${delBtn('daily_goals',g.id,'×')}</td></tr>`).join('')}</tbody></table></div>`:'<p class="note">Sem metas ainda.</p>'}
  </section>
 <section class="fx-card fx-top"><header><h3>Nova meta</h3></header>
  <form class="fx-quick fx-qg" id="mform">
   <label class="fx-desc">Meta<input id="m-name" required maxlength="60" placeholder="Ex.: Beber 2 L de água, ler 20 páginas"></label>
   <div class="colors" role="radiogroup" aria-label="Cor">${GOAL_COLORS.map((c,i)=>`<label class="swatch"><input type="radio" name="m-color" value="${c}" ${i?'':'checked'}><span style="--c:${c}"></span></label>`).join('')}</div>
   <button class="btn hot fx-add">Adicionar meta</button>
  </form></section>
 <div class="fx-kpis rot-kpis">
  ${ringKpi(G?doneToday/G*100:0,'Hoje',`${doneToday} de ${G} metas`)}
  ${kpi('bal','Todas as metas',`${streak()} ${streak()===1?'dia':'dias'}`,'seguidos')}
  ${ringKpi(wkPct,'Nesta semana',`${wkMarks} ${wkMarks===1?'marca':'marcas'}`,'#2F7FA8')}
  ${kpi('in','Metas ativas',G,'')}
 </div>
 <div>
  <section class="fx-card fx-top"><header><h3>Últimos 30 dias</h3></header>
   ${G?`<ul class="fx-legend fx-bars">${S.goals.map(g=>{const n=S.checks.filter(c=>c.goal_id===g.id&&c.date>=d30&&c.date<=t).length,p=Math.round(n/30*100);return`<li><span><i style="background:${esc(g.color)}"></i>${esc(g.name)}</span><em>${n}/30</em><span class="fx-track"><b style="width:${p}%;background:${esc(g.color)}"></b></span></li>`}).join('')}</ul>`:'<p class="note">Sem metas ainda.</p>'}
  </section>
 </div>
 <section class="fx-card"><header><h3>Cumprimento nos últimos 14 dias</h3><span class="fx-d">% das metas marcadas em cada dia</span></header>
  ${miniBars(last14,{color:'#3E7C59',maxV:100,fmt:v=>v+'%'})}
 </section>`;
}
function streak(){if(!S.goals.length)return 0;const full=d=>S.goals.every(g=>checked(g.id,d));let d=today(),n=0;if(!full(d))d=addDays(d,-1);while(full(d)&&n<3650){n++;d=addDays(d,-1)}return n}

/* agenda */
function agendaView(){
 const [y,m]=S.cal.month.split('-').map(Number),first=S.cal.month+'-01',start=weekStart(first),t=today(),sel=S.cal.sel;
 const evs=d=>S.events.filter(e=>e.date===d).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
 const gyms=d=>S.sessions.filter(x=>x.date===d),goalsOn=d=>S.checks.filter(c=>c.date===d).length;
 const cells=Array.from({length:42},(_,i)=>addDays(start,i));
 const weeks=cells[35].slice(0,7)===S.cal.month?6:5;
 const day=evs(sel),gd=gyms(sel),gn=goalsOn(sel),est=d=>EST?.noDia(d)||{min:0,prova:''},se=est(sel);
 const in7=addDays(t,7),next=S.events.filter(e=>e.date>=t&&!e.done).sort((a,b)=>(a.date+(a.time||'99')).localeCompare(b.date+(b.time||'99')));
 const ym=S.cal.month,mEv=S.events.filter(e=>e.date.startsWith(ym)).length,mGym=new Set(S.sessions.filter(x=>x.date.startsWith(ym)).map(x=>x.date)).size,mGoal=S.checks.filter(c=>c.date.startsWith(ym)).length;
 const dIc=d=>`<span class="fx-ic fx-date" aria-hidden="true"><b>${Number(d.slice(8))}</b>${MONTHS[Number(d.slice(5,7))-1].slice(0,3)}</span>`;
 return`<section class="fx-card fx-top"><header><h3>Novo compromisso</h3></header>
  <form class="fx-quick fx-qe" id="eform">
   <label class="fx-desc">Compromisso<input id="e-title" required maxlength="120" placeholder="Ex.: Consulta, aula, aniversário"></label>
   <label>Data<input id="e-date" type="date" required value="${sel}"></label>
   <label>Hora<input id="e-time" type="time"></label>
   <label>Observação<input id="e-notes" maxlength="500"></label>
   <button class="btn hot fx-add">Adicionar à agenda</button>
  </form></section>
 <div class="fx-kpis rot-kpis">
  ${kpi('bal','Hoje',evs(t).length,evs(t).length===1?'compromisso':'compromissos')}
  ${kpi('out','Próximos 7 dias',next.filter(e=>e.date<=in7).length,'compromissos pendentes')}
  ${kpi('in','Treinos em '+MONTHS[m-1],mGym,mGym===1?'dia de treino':'dias de treino')}
  ${kpi('mid','Metas em '+MONTHS[m-1],mGoal,`${mEv} ${mEv===1?'compromisso':'compromissos'} no mês`)}
 </div>
 <div class="fx-row">
  <section class="fx-card fx-wide"><header><h3>Calendário</h3>
   <div class="fx-month fx-month-sm"><button id="cPrev" aria-label="Mês anterior">‹</button><b>${MONTHS[m-1]} <span>${y}</span></b><button id="cNext" aria-label="Próximo mês">›</button></div></header>
   <div class="cal fx-cal" role="grid">${DOW.map(d=>`<span class="cal-h">${d}</span>`).join('')}
   ${cells.slice(0,weeks*7).map(d=>{const e=evs(d).length,g=gyms(d).length,k=goalsOn(d),q=est(d);return`<button class="cal-d${d.slice(0,7)!==S.cal.month?' out':''}${d===t?' today':''}${d===sel?' sel':''}" data-cday="${d}" aria-label="${fmtDate(d)}${e?', '+e+' compromisso(s)':''}${q.prova?', prova':''}"><span>${Number(d.slice(8))}</span><i class="marks">${e?'<em class="m-ev"></em>'.repeat(Math.min(e,3)):''}${g?'<em class="m-gym"></em>':''}${k?'<em class="m-goal"></em>':''}${q.min||q.prova?'<em class="m-est"></em>':''}</i></button>`}).join('')}</div>
   <p class="legend"><span><em class="m-ev"></em>compromisso</span><span><em class="m-gym"></em>treino</span><span><em class="m-goal"></em>meta cumprida</span><span><em class="m-est"></em>estudo</span></p>
  </section>
  <section class="fx-card"><header><h3>${sel===t?'Hoje, ':''}${fmtDate(sel)}</h3></header>
   ${day.length?`<ul class="fx-list fx-evs">${day.map(e=>`<li class="${e.done?'done':''}"><label class="tick"><input type="checkbox" data-evdone="${esc(e.id)}" ${e.done?'checked':''} aria-label="Concluído"></label><div class="fx-t"><b>${e.time?esc(e.time)+' · ':''}${esc(e.title)}</b>${e.notes?`<span>${esc(e.notes)}</span>`:''}</div>${delBtn('events',e.id,'×')}</li>`).join('')}</ul>`:'<p class="note">Nenhum compromisso neste dia.</p>'}
   ${gd.length||gn||se.min||se.prova?`<div class="fx-chips">${gd.map(x=>`<span class="fx-chip gym">Treino ${esc(x.workout)} feito</span>`).join('')}${gn?`<span class="fx-chip goal">${gn} meta${gn>1?'s':''} cumprida${gn>1?'s':''}</span>`:''}${se.prova?`<span class="fx-chip est">${esc(se.prova)}</span>`:''}${se.min?`<span class="fx-chip est">${EST.tempo(se.min)} de estudo</span>`:''}</div>`:''}
  </section>
 </div>
 <section class="fx-card"><header><h3>Próximos compromissos</h3></header>
  ${next.length?`<ul class="fx-list">${next.slice(0,8).map(e=>`<li>${dIc(e.date)}<div class="fx-t"><b>${esc(e.title)}</b><span>${e.date===t?'Hoje':fmtDate(e.date)}${e.time?' · '+esc(e.time):''}${e.notes?' · '+esc(e.notes):''}</span></div><span></span>${delBtn('events',e.id,'×')}</li>`).join('')}</ul>`:'<p class="note">Nada pendente pela frente.</p>'}
 </section>`;
}

/* ações da rotina (retorna true se tratou o clique) */
async function rotClick(t){
 if(t.dataset.cie){t.closest('.cie-dlg')||EVO?.ui.abre(t.dataset.cie);return true}
 if(EST&&await EST.click(t))return true;
 if(t.dataset.wk){S.workout=t.dataset.wk;LS('workout',S.workout);render();return true}
 if(t.dataset.set){const e=S.gym.find(x=>x.id===t.dataset.set);if(!e)return true;const n=Math.max(0,Math.min(e.sets+5,setCount(e.id)+Number(t.dataset.n)));S.sets.c[e.id]=n;LS('sets',S.sets);render();if(Number(t.dataset.n)>0&&n===e.sets)toast(e.name+': concluído!');return true}
 if(t.id==='finishWk'){
  const exs=S.gym.filter(e=>e.workout===S.workout),done=exs.reduce((a,e)=>a+Math.min(setCount(e.id),e.sets),0);
  if(S.sessions.some(x=>x.date===today()&&x.workout===S.workout)){toast('Este treino já foi registrado hoje.');return true}
  t.disabled=true;const {data,error}=await sb.from('gym_sessions').insert({date:today(),workout:S.workout,sets_done:done}).select().single();
  if(error){t.disabled=false;toast('Não foi possível registrar o treino.');return true}
  S.sessions.push(data);exs.forEach(e=>delete S.sets.c[e.id]);LS('sets',S.sets);
  const ws=[...new Set(S.gym.map(e=>e.workout))].sort();S.workout=ws[(ws.indexOf(S.workout)+1)%ws.length]||S.workout;LS('workout',S.workout);
  render();toast('Treino registrado. Mandou bem!');return true}
 if(t.dataset.chk){
  const g=t.dataset.chk,d=t.dataset.day,c=checked(g,d);t.disabled=true;
  if(c){const {error}=await sb.from('goal_checks').delete().eq('id',c.id);if(error)toast('Não foi possível desmarcar.');else S.checks=S.checks.filter(x=>x!==c)}
  else{const {data,error}=await sb.from('goal_checks').insert({goal_id:g,date:d}).select().single();if(error)toast('Não foi possível marcar.');else{S.checks.push(data);if(d===today()&&S.goals.every(x=>checked(x.id,d)))toast('Todas as metas de hoje cumpridas!')}}
  render();return true}
 if(t.id==='gPrev'||t.id==='gNext'){S.goalWeek=addDays(S.goalWeek,t.id==='gPrev'?-7:7);render();return true}
 if(t.id==='cPrev'||t.id==='cNext'){let [y,m]=S.cal.month.split('-').map(Number);m+=t.id==='cPrev'?-1:1;if(m<1){m=12;y--}if(m>12){m=1;y++}S.cal.month=y+'-'+pad(m);render();return true}
 if(t.dataset.cday){S.cal.sel=t.dataset.cday;if(S.cal.sel.slice(0,7)!==S.cal.month)S.cal.month=S.cal.sel.slice(0,7);render();return true}
 if(t.dataset.rdel){
  const [tbl,id]=t.dataset.rdel.split(':');
  if(S.armed!==id){S.armed=id;render();setTimeout(()=>{if(S.armed===id){S.armed=null;render()}},4000);return true}
  S.armed=null;const g=tbl==='daily_goals'&&S.goals.find(x=>x.id===id),dv=g&&obrigDe(g.name)>=0&&evoPronta()?evoDias():null,ate=dv?.[today()]?.size>1?today():addDays(today(),-1),v=dv&&!(EST.p?.evo?.d>=ate)?{...evoConta(dv,{hoje:ate,fechado:true}),s:evoSeq(dv)}:null;
  const {error}=await sb.from(tbl).delete().eq('id',id);if(error){toast('Não foi possível apagar.');return true}
  if(tbl==='study_topics'||tbl==='study_log'){EST.apaga(tbl,id);render();return true}
  const key={gym_exercises:'gym',gym_sessions:'sessions',daily_goals:'goals',events:'events'}[tbl];S[key]=S[key].filter(x=>x.id!==id);
  if(tbl==='daily_goals')S.checks=S.checks.filter(c=>c.goal_id!==id);
  /* a meta apagada leva as marcas junto: guarda o que já estava conquistado */
  if(v&&v.pico&&EST.p){const k={d:ate,p:v.pontos,m:v.pico,s:v.s},r=await sb.from('study_plan').update({evo:k}).eq('user_id',S.user.id);if(r.error)console.error(r.error);else EST.p.evo=k}
  render();return true}
 return false;
}
async function rotSubmit(e){
 if(EST&&await EST.submit(e.target))return true;
 const f=e.target.id;if(!['gform','mform','eform'].includes(f))return false;e.preventDefault();
 const btn=e.target.querySelector('button:not([type=button])');btn.disabled=true;
 try{
  if(f==='gform'){const r={name:$('g-name').value.trim(),sets:Math.max(1,Math.min(20,parseInt($('g-sets').value)||3)),reps:$('g-reps').value.trim(),load:$('g-load').value.trim(),workout:($('g-wk').value.trim()||'A').toUpperCase()};
   const {data,error}=await sb.from('gym_exercises').insert(r).select().single();if(error)throw error;S.gym.push(data);S.workout=data.workout;LS('workout',S.workout);toast('Exercício adicionado.')}
  if(f==='mform'){const r={name:$('m-name').value.trim(),color:(e.target.querySelector('[name=m-color]:checked')||{}).value||GOAL_COLORS[0]};
   const {data,error}=await sb.from('daily_goals').insert(r).select().single();if(error)throw error;S.goals.push(data);toast('Meta criada.')}
  if(f==='eform'){const r={title:$('e-title').value.trim(),date:$('e-date').value,time:$('e-time').value||'',notes:$('e-notes').value.trim()};
   const {data,error}=await sb.from('events').insert(r).select().single();if(error)throw error;S.events.push(data);S.cal.sel=data.date;S.cal.month=data.date.slice(0,7);toast('Compromisso salvo.')}
  render();
 }catch(err){toast('Não foi possível salvar.');btn.disabled=false}
 return true;
}
async function rotChange(e){
 const t=e.target;
 if(EST&&await EST.change(t))return;
 if(t.id==='weekGoal'){S.weekGoal=Number(t.value);LS('weekGoal',S.weekGoal);render();return}
 if(t.dataset.evdone){const ev=S.events.find(x=>x.id===t.dataset.evdone);const {error}=await sb.from('events').update({done:t.checked}).eq('id',ev.id);if(error){toast('Não foi possível salvar.');t.checked=!t.checked;return}ev.done=t.checked;render()}
}

/* ---------- busca de livros (Open Library + Wikidata [+ Google Books com chave]) e filmes (TMDB com chave, senão Wikidata) ---------- */
const enc=encodeURIComponent;
const uniqNames=a=>{const seen=new Set();return(a||[]).filter(n=>{const k=String(n).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');if(!k||seen.has(k))return false;seen.add(k);return true}).slice(0,2).join(', ')};
const getJSON=(u,ms=9000)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return fetch(u,{signal:c.signal}).then(r=>r.ok?r.json():null).catch(()=>null).finally(()=>clearTimeout(t))};
const norm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
/* termo com a última palavra incompleta ("dom casm" -> "dom casm*") para sugerir enquanto digita */
const partial=q=>{const w=String(q).replace(/[*?"~:()\[\]{}\\\/^!]/g,' ').trim().split(/\s+/).filter(Boolean);if(!w.length)return'';const l=w[w.length-1];if(l.length>=2)w[w.length-1]=l+'*';return w.join(' ')};
const SERIES_CLASSES=['Q5398426','Q23739','Q1259759','Q526877','Q63952888','Q581714','Q15416'];
const WD_MEDIA={Q5398426:'serie',Q23739:'novela',Q1259759:'minisserie',Q526877:'serie',Q63952888:'anime',Q581714:'desenho',Q15416:'serie',Q93204:'documentario',Q11424:'filme'};
const FILM_CLASSES=['Q11424','Q202866','Q24869','Q506240','Q226730','Q93204','Q20667187','Q17517379','Q24862','Q29168811','Q1054574','Q4765080'];
const BOOK_CLASSES=['Q7725634','Q47461344','Q571','Q8261'];
const off={};                        // fontes que não estão configuradas (sem chave): não insistir nesta sessão
async function viaFunction(name,q){
 if(!sb||!S.owner||off[name])return null;
 try{const {data,error}=await sb.functions.invoke(name,{body:{q}});
  if(error||!Array.isArray(data?.results)){if(error?.context?.status===503||data?.configured===false||/503/.test(String(error?.message||error?.context?.status||'')))off[name]=1;return null}
  return data.results;
 }catch{return null}
}
async function thumbsOf(wiki,titles){
 if(!titles.length)return{};
 const r=await getJSON(`https://${wiki}.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages&piprop=thumbnail&pithumbsize=500&pilicense=any&redirects=1&titles=`+titles.slice(0,50).map(enc).join('|'));
 const m={};for(const p of Object.values(r?.query?.pages||{}))if(p.thumbnail)m[p.title]=p.thumbnail.source.split('?')[0];
 for(const n of r?.query?.normalized||[])if(m[n.to])m[n.from]=m[n.to];
 for(const n of r?.query?.redirects||[])if(m[n.to])m[n.from]=m[n.to];
 return m;
}
/* Wikidata: busca de texto filtrada pelo tipo (filme ou livro) + busca por começo do nome; devolve título, pessoa, ano e capa */
async function searchWikidata(q,classes,personProp,wikis,limit=14){
 const W='https://www.wikidata.org/w/api.php?format=json&origin=*&',set=new Set(classes);
 const [cs,ws]=await Promise.all([
  getJSON(W+'action=query&list=search&srlimit=25&srsort=incoming_links_desc&srsearch='+enc(partial(q)+' haswbstatement:'+classes.map(c=>'P31='+c).join('|'))),
  getJSON(W+'action=wbsearchentities&type=item&limit=20&language=pt&uselang=pt&search='+enc(q))]);
 if(!cs&&!ws)throw new Error('offline');
 const csIds=(cs?.query?.search||[]).map(x=>x.title),rankOf=Object.fromEntries(csIds.map((id,i)=>[id,i]));
 const ids=[...new Set([...csIds,...(ws?.search||[]).map(x=>x.id)])].filter(id=>/^Q\d+$/.test(id)).slice(0,45);
 if(!ids.length)return[];
 const e=(await getJSON(W+'action=wbgetentities&props=claims|labels|aliases|sitelinks&languages=pt-br|pt|en|mul&sitefilter=enwiki|ptwiki&ids='+ids.join('|')))?.entities||{};
 const val=(x,p)=>(x.claims?.[p]||[]).map(c=>c.mainsnak?.datavalue?.value).filter(Boolean);
 const ADULT=new Set(['Q185529','Q1068046','Q11455896']);
 const items=ids.map(id=>e[id]).filter(x=>x&&val(x,'P31').some(v=>set.has(v.id))&&![...val(x,'P31'),...val(x,'P136')].some(v=>ADULT.has(v.id))&&!/\bxxx\b/i.test(JSON.stringify(x.labels||{}))).slice(0,limit+6);
 if(!items.length)return[];
 const PP=[].concat(personProp),pv=x=>{for(const p of PP){const v=val(x,p);if(v.length)return v}return[]};
 const pIds=[...new Set(items.flatMap(f=>pv(f).map(v=>v.id)))].slice(0,50);
 const lab=x=>x?.labels?.['pt-br']?.value||x?.labels?.pt?.value||x?.aliases?.['pt-br']?.[0]?.value||x?.aliases?.pt?.[0]?.value||x?.labels?.mul?.value||x?.labels?.en?.value||'';
 const alt=x=>['pt-br','pt','en','mul'].flatMap(l=>[x?.labels?.[l]?.value,...(x?.aliases?.[l]||[]).map(a=>a.value)]).filter(Boolean).join(' ');
 const [pl,t1,t2]=await Promise.all([
  pIds.length?getJSON(W+'action=wbgetentities&props=labels&languages=pt-br|pt|en|mul&ids='+pIds.join('|')).then(r=>r?.entities||{}):{},
  thumbsOf(wikis[0],items.map(f=>f.sitelinks?.[wikis[0]+'wiki']?.title).filter(Boolean)),
  thumbsOf(wikis[1],items.map(f=>f.sitelinks?.[wikis[1]+'wiki']?.title).filter(Boolean))]);
 return items.map(f=>{const cover=t1[f.sitelinks?.[wikis[0]+'wiki']?.title]||t2[f.sitelinks?.[wikis[1]+'wiki']?.title]||'';
  const r=rankOf[f.id];const tipo=val(f,'P31').map(v=>WD_MEDIA[v.id]).find(Boolean);return{title:lab(f),author:pv(f).map(v=>lab(pl[v.id])).filter(Boolean).slice(0,2).join(', '),year:((val(f,'P577')[0]||val(f,'P580')[0])?.time||'').slice(1,5),cover,thumb:cover,src:'Wikidata',media:tipo||'filme',links:{imdb:val(f,'P345')[0]||'',lb:val(f,'P6127')[0]||'',rt:val(f,'P1258')[0]||''},pt:!!(f.labels?.['pt-br']||f.labels?.pt||f.aliases?.['pt-br']||f.aliases?.pt),alt:alt(f),pop:r===undefined?0:Math.max(0,100-r*5)}}).filter(r=>r.title);
}
async function searchOpenLibrary(q){
 const r=await getJSON('https://openlibrary.org/search.json?limit=24&lang=pt&fields=title,author_name,first_publish_year,cover_i,edition_count,number_of_pages_median&q='+enc(partial(q)));
 if(!r)throw new Error('offline');
 return (r.docs||[]).map(d=>({title:d.title,author:uniqNames(d.author_name),year:d.first_publish_year?String(d.first_publish_year):'',pop:d.edition_count||0,pages:d.number_of_pages_median||0,
  cover:d.cover_i?`https://covers.openlibrary.org/b/id/${d.cover_i}-L.jpg`:'',thumb:d.cover_i?`https://covers.openlibrary.org/b/id/${d.cover_i}-S.jpg`:'',src:'Open Library'}));
}
async function searchGoogleBooks(q){
 const r=await viaFunction('livros',q);if(!r)return null;
 return r.map(b=>({title:b.title,author:b.author||'',year:b.year||'',cover:b.cover||'',thumb:b.thumb||b.cover||'',src:'Google Books'}));
}
async function searchTmdb(q){
 const r=await viaFunction('filmes',q);if(!r)return null;
 return r.map(m=>({title:m.title,alt:m.original||'',author:m.director||'',year:m.year||'',cover:m.poster||'',thumb:m.thumb||m.poster||'',src:'TMDB',media:m.media||'filme',pop:Math.min(300,m.pop||0),links:{imdb:m.imdb||'',tmdb:(m.tv?'tv/':'movie/')+m.id}}));
}
/* TVmaze: séries, novelas e realities (livre, sem chave) */
async function searchTvmaze(q){
 const r=await getJSON('https://api.tvmaze.com/search/shows?q='+enc(q));if(!r)return null;
 return r.slice(0,10).map(({show:x})=>{const lang=x.language||'',days=x.schedule?.days?.length||0;
  const media=x.type==='Documentary'?'documentario':x.type==='Reality'||x.type==='Game Show'||x.type==='Talk Show'?'reality':x.type==='Animation'?(lang==='Japanese'?'anime':'desenho'):x.type==='Scripted'&&/Portuguese|Spanish/.test(lang)&&days>=5?'novela':x.type==='Scripted'&&x.ended&&x.premiered&&(Date.parse(x.ended)-Date.parse(x.premiered))<120*864e5&&days<5?'minisserie':'serie';
  return{title:x.name,author:x.network?.name||x.webChannel?.name||'',year:(x.premiered||'').slice(0,4),cover:x.image?.original||'',thumb:x.image?.medium||'',src:'TVmaze',media,pop:x.weight||0,links:{imdb:x.externals?.imdb||'',tvmaze:String(x.id)}}});
}
/* AniList: animes (livre, sem chave); traz também o código do MyAnimeList */
async function searchAnilist(q){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);
 try{const r=await fetch('https://graphql.anilist.co',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},
   body:JSON.stringify({query:'query($s:String){Page(perPage:8){media(search:$s,type:ANIME,isAdult:false,sort:SEARCH_MATCH){id idMal format seasonYear popularity startDate{year} title{romaji english} coverImage{large medium} studios(isMain:true){nodes{name}}}}}',variables:{s:q}})});
  const j=r.ok?await r.json():null;if(!j)return null;
  return(j.data?.Page?.media||[]).map(m=>({title:m.title.english||m.title.romaji,alt:m.title.romaji||'',author:(m.studios?.nodes||[]).map(n=>n.name).slice(0,2).join(', '),year:String(m.seasonYear||m.startDate?.year||''),cover:m.coverImage?.large||'',thumb:m.coverImage?.medium||m.coverImage?.large||'',src:'AniList',media:'anime',pop:Math.min(300,(m.popularity||0)/1000),links:{anilist:String(m.id),mal:m.idMal?String(m.idMal):''}}));
 }catch{return null}finally{clearTimeout(t)}
}
async function searchItunes(q){
 const pega=e=>getJSON(`https://itunes.apple.com/search?term=${enc(q)}&media=music&entity=${e}&country=BR&limit=12`);
 const [f,a]=await Promise.all([pega('song'),pega('album')]);if(!f&&!a)return null;
 const mapa=(j,album)=>(j?.results||[]).map((x,i)=>({title:album?x.collectionName:x.trackName,author:x.artistName||'',year:String(x.releaseDate||'').slice(0,4),cover:String(x.artworkUrl100||'').replace('100x100bb','600x600bb'),thumb:x.artworkUrl100||'',src:'iTunes',media:album?'album':'musica',pop:60-i*4,links:album?{ita:String(x.collectionId||'')}:{itf:String(x.trackId||''),ita:String(x.collectionId||'')}})).filter(x=>x.title);
 return[...mapa(f,false),...mapa(a,true)];
}
function lookupSources(q){
 if(S.kind==='musica')return[searchItunes(q)];
 if(S.kind==='filme')return[searchTmdb(q),searchWikidata(q,[...FILM_CLASSES,...SERIES_CLASSES],['P57','P170','P58','P162'],['en','pt']),searchTvmaze(q),searchAnilist(q)];
 return[searchOpenLibrary(q),searchWikidata(q,BOOK_CLASSES,'P50',['pt','en'],10),searchGoogleBooks(q)];
}
function rankLk(list,q){
 const nq=norm(q),toks=nq.split(' ').filter(w=>w.length>1),last=toks[toks.length-1];
 const scored=list.map((r,i)=>{const t=norm(r.title),words=(t+' '+norm(r.author)+' '+norm(r.alt)).split(' ');
  const hit=toks.filter(w=>w===last?words.some(x=>x.startsWith(w)):words.includes(w)).length;
  let sc=hit*2;if(t===nq)sc+=6;else if(t.startsWith(nq))sc+=4;else if(nq.startsWith(t))sc+=1;
  if(r.cover)sc+=1.5;if(r.src==='TMDB')sc+=1.5;if(r.pt)sc+=2;sc+=Math.min(2,Math.log10(1+(r.pop||0)));
  return{sc,i,r,all:hit>=toks.length}}).sort((a,b)=>b.sc-a.sc||a.i-b.i);
 const full=scored.filter(x=>x.all);
 return(full.length?full:scored).map(x=>x.r);
}
function mergeLk(list){
 const out=[],seen=new Map();
 for(const r of list){const k=norm(r.title)+'|'+(S.kind==='filme'?(r.year||''):norm(r.author).split(' ')[0])+(S.kind==='musica'?r.media:'');
  if(seen.has(k)){const o=seen.get(k);if(!o.cover&&r.cover){o.cover=r.cover;o.thumb=r.thumb}if(!o.year&&r.year)o.year=r.year;if(!o.pages&&r.pages)o.pages=r.pages;if(r.links)o.links={...r.links,...Object.fromEntries(Object.entries(o.links||{}).filter(([,v])=>v))};if(!o.author&&r.author)o.author=r.author;if(r.src==='TVmaze'||r.src==='AniList'||(!o.media||o.media==='filme')&&r.media)o.media=r.media;continue}
  const c={...r};seen.set(k,c);out.push(c)}
 return out;
}
S.cover=null;S.coverChanged=false;S.lk=[];
const lkCache=new Map();
function showPick(){const u=S.cover?imgUrl(S.cover):'';$('lk-pick').hidden=!u;if(u)$('lk-img').src=u}
function drawLookup(r,busy){
 const st=$('lk-st'),ul=$('lk-res');S.lk=r;
 st.textContent=r.length?`${r.length} sugest${r.length>1?'ões':'ão'}${busy?', buscando mais…':'. Toque para preencher.'}`:busy?'Buscando…':'Nada encontrado. Tente outro termo ou preencha à mão.';
 ul.innerHTML=r.map((x,i)=>`<li><button type="button" data-lk="${i}">${x.thumb?`<img src="${esc(x.thumb)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:'<span class="lk-noimg">sem capa</span>'}<span><b>${esc(x.title)}</b><i>${S.kind==='filme'&&x.media?`<em class="lk-tipo">${MEDIA[x.media]}</em> `:S.kind==='musica'?`<em class="lk-tipo">${MUS[x.media]}</em> `:''}${esc([x.author,x.year].filter(Boolean).join(' · '))}</i></span></button></li>`).join('');
}
async function runLookup(){
 clearTimeout(runLookup.t);
 const q=$('lk-q').value.trim(),key=S.kind+'|'+norm(q);
 if(q.length<2){$('lk-st').textContent=q?'Continue digitando…':'';$('lk-res').innerHTML='';S.lk=[];return}
 const my=++runLookup.n;
 if(lkCache.has(key)){drawLookup(lkCache.get(key),false);return}
 $('lk-st').textContent='Buscando…';
 const parts=lookupSources(q);let acc=[],left=parts.length,ok=false;
 await Promise.all(parts.map(p=>p.then(r=>{if(r){ok=true;acc=acc.concat(r)}}).catch(()=>{}).finally(()=>{left--;
  if(my!==runLookup.n)return;
  const list=rankLk(mergeLk(acc),q).slice(0,15);
  if(left>0){if(list.length)drawLookup(list,true);return}
  if(!ok){$('lk-st').textContent='Não foi possível buscar agora. Verifique a internet ou preencha à mão.';$('lk-res').innerHTML='';return}
  lkCache.set(key,list);drawLookup(list,false)})));
}
runLookup.n=0;
function lookupTyping(){clearTimeout(runLookup.t);const q=$('lk-q').value.trim();
 if(q.length<3){++runLookup.n;$('lk-res').innerHTML='';$('lk-st').textContent=q?'Continue digitando…':'';return}
 runLookup.t=setTimeout(runLookup,400)}
function chooseLookup(i){
 const x=S.lk[i];if(!x)return;++runLookup.n;clearTimeout(runLookup.t);
 S.lkPages=Math.min(20000,Math.max(0,parseInt(x.pages)||0));if(S.kind==='filme'){$('f-media').value=x.media||'filme';S.lkLinks=cleanLinks(x.links)}if(S.kind==='musica'){$('f-mus').value=x.media;S.lkLinks=cleanLinks(x.links)}$('f-title').value=clean(x.title).slice(0,140);$('f-meta').value=clean([x.author,x.year].filter(Boolean).join(', ')).slice(0,120);
 if(x.cover&&imgUrl(x.cover)){S.cover=x.cover;S.coverChanged=true}
 showPick();$('lk-res').innerHTML='';$('lk-st').textContent=x.cover?'Capa e dados preenchidos. Confira e publique.':'Dados preenchidos. Este resultado não tem capa.';
}

/* ---------- dialog ---------- */
function setKind(k){S.kind=k;const K=byK[k];
 $('kinds').innerHTML=KINDS.map(x=>`<button type="button" data-k="${x.k}" aria-pressed="${x.k===k}">${x.one}</button>`).join('');
 $('f-meta-t').textContent=K.meta;$('f-body-t').textContent=K.body;$('rateRow').hidden=!K.rate;
 $('f-img-t').textContent=k==='foto'?'Foto':WK[k]?'Ou envie a sua própria imagem (opcional)':'Imagem (opcional)';
 $('albumRow').hidden=k!=='foto';$('mediaRow').hidden=k!=='filme';$('musRow').hidden=k!=='musica';$('lk-res').classList.toggle('q',k==='musica');$('lk-pick').classList.toggle('q',k==='musica');const lk=!!WK[k];$('lookup').hidden=!lk;if(lk){$('lk-t').textContent=k==='livro'?'Pesquisar livro':k==='musica'?'Pesquisar música ou álbum':'Pesquisar filme, série, novela, anime…';$('lk-q').placeholder=k==='livro'?'Comece a digitar o título ou o autor':k==='musica'?'Comece a digitar o nome ou o artista':'Comece a digitar o título';$('lk-res').innerHTML='';$('lk-st').textContent=''}if(k==='foto'){$('f-meta').setAttribute('list','f-lugs');$('f-lugs').innerHTML=[...new Set(S.posts.filter(p=>p.kind==='foto'&&p.meta).map(p=>p.meta.trim()))].map(m=>`<option value="${esc(m)}">`).join('')}else $('f-meta').removeAttribute('list');
 $('f-title').placeholder=k==='ideia'?'Um nome curto para a ideia':'';
}
/* campos só de música: tipo e link do tocador oficial */
const poeMus=p=>{$('f-mus').value=MUS[p?.media]?p.media:'musica';$('f-ouvir').value=cleanLinks(p?.links).ouvir||''};
const mediaDoForm=()=>S.kind==='filme'?$('f-media').value:S.kind==='musica'?$('f-mus').value:'';
function linksDoForm(){
 if(S.kind==='foto')return S.edit?.meta===clean($('f-meta').value).trim()?cleanLinks({lug:S.lkLinks?.lug}):{};
 if(S.kind==='filme')return cleanLinks(S.lkLinks);if(S.kind!=='musica')return{};
 const {itf,ita}=S.lkLinks||{},l=clean($('f-ouvir').value).trim();return cleanLinks({itf,ita,ouvir:l&&!/^https?:/i.test(l)?'https://'+l:l.replace(/^http:/i,'https:')});
}
function setRate(n){S.rating=n;$('rate').innerHTML=[1,2,3,4,5].map(i=>`<button type="button" data-r="${i}" class="${i<=n?'on':''}" aria-label="${i} de 5">★</button>`).join('')}
function openDlg(kind,p){
 if(!S.owner){location.hash='conta';return}
 S.edit=p||null;S.wishMode=false;S.lkPages=0;S.lkLinks=cleanLinks(p?.links);S.fromWish=null;$('pform').classList.remove('wish');$('pform').reset();S.cover=p&&COVER_URL.test(p.img||'')?p.img:null;S.coverChanged=false;S.lk=[];setKind(p?.kind||kind||(byV[view()]?.k)||'foto');setRate(p?.rating||0);
 $('dlgTitle').textContent=p?'Editar publicação':'Nova publicação';$('save').textContent=p?'Salvar':'Publicar';
 $('f-title').value=clean(p?.title);$('f-meta').value=clean(p?.meta);$('f-media').value=p?.kind==='filme'&&p.media||'filme';poeMus(p);$('f-date').value=p?.date||today();$('f-body').value=p?.body||'';$('fstatus').textContent='';
 fillAlbums(p?p.album_id:(view()==='fotos'?S.album:''));
 showPick();if(!p)$('lk-pick').hidden=true;
 $('dlg').showModal();
}
async function shrink(file){
 try{const bmp=await createImageBitmap(file);const sc=Math.min(1,2000/Math.max(bmp.width,bmp.height));
  const c=document.createElement('canvas');c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
  return await new Promise(r=>c.toBlob(b=>r(b||file),'image/jpeg',.86));}catch(e){return file}
}
/* capa enviada junto com as faixas de um álbum */
async function poeCapa(p,f){
 try{const name=crypto.randomUUID()+'.jpg';let r=await sb.storage.from('midia').upload(name,await shrink(f),{contentType:'image/jpeg',cacheControl:'31536000'});if(r.error)throw r.error;
  r=await sb.from('posts').update({img:name}).eq('id',p.id);if(r.error){sb.storage.from('midia').remove([name]);throw r.error}await loadPosts();return true}catch(e){console.warn('capa',e);return false}
}
async function savePost(e){
 e.preventDefault();const st=$('fstatus'),btn=$('save');
 const file=$('f-img').files[0];
 if(S.kind==='foto'&&!file&&!S.edit?.img){st.textContent='Escolha a foto para publicar.';return}
 if(S.kind==='musica'&&$('f-ouvir').value.trim()&&!pfTocador(linksDoForm().ouvir||'x')){st.textContent='O link para ouvir precisa ser do Spotify, YouTube ou Deezer.';return}
 btn.disabled=true;
 if(S.wishMode){
  try{const row={kind:S.kind,title:clean($('f-title').value).trim().slice(0,140),meta:clean($('f-meta').value).trim().slice(0,120),note:clean($('f-body').value).trim().slice(0,600),img:S.cover&&COVER_URL.test(S.cover)?S.cover:'',pages:S.kind==='livro'?S.lkPages||0:0,media:mediaDoForm(),links:linksDoForm()};
   st.textContent='Salvando…';const {error}=await sb.from('wishlist').insert(row);if(error)throw error;
   $('dlg').close();toast(`Adicionado ao "${WK[S.kind].t}".`);await loadWish(true);
  }catch(err){st.textContent='Não foi possível salvar: '+(err?.message||'erro desconhecido')}
  finally{btn.disabled=false}
  return;
 }
 try{
  let img=S.edit?.img||'';
  if(file){st.textContent='Enviando imagem…';const blob=await shrink(file);const name=crypto.randomUUID()+'.jpg';
   const {error}=await sb.storage.from('midia').upload(name,blob,{contentType:'image/jpeg',cacheControl:'31536000'});if(error)throw error;
   if(isStored(S.edit?.img))sb.storage.from('midia').remove([S.edit.img]);img=name}
  else if(S.coverChanged){if(isStored(img))sb.storage.from('midia').remove([img]);img=S.cover||''}
  st.textContent='Salvando…';
  const album_id=await albumForPost();
  const row={album_id,kind:S.kind,title:clean($('f-title').value).trim(),meta:clean($('f-meta').value).trim(),date:$('f-date').value,body:$('f-body').value.trim(),rating:byK[S.kind].rate?S.rating:0,img,media:mediaDoForm(),links:linksDoForm()};
  const {error}=S.edit?await sb.from('posts').update(row).eq('id',S.edit.id):await sb.from('posts').insert(row);
  if(error)throw error;
  if(S.fromWish&&!S.edit){await sb.from('wishlist').delete().eq('id',S.fromWish);S.wish=S.wish.filter(w=>w.id!==S.fromWish);S.fromWish=null}
  $('dlg').close();S.pick[S.kind]=S.edit?S.edit.id:null;location.hash=byK[S.kind].v;toast(S.edit?'Publicação atualizada.':'Publicado.');if(S.kind==='foto'&&album_id){S.album=album_id;LS('album',album_id);loadAlbums()}await loadPosts();
 }catch(err){st.textContent='Não foi possível salvar: '+(err?.message||'erro desconhecido')}
 finally{btn.disabled=false}
}

/* ---------- events ---------- */
document.addEventListener('click',async e=>{
 const t=e.target.closest('button');if(!t)return;
 if(await rotClick(t))return;
 if(t.dataset.lk!==undefined){chooseLookup(+t.dataset.lk);return}
 if(t.id==='lk-go'){runLookup();return}
 if(t.id==='lk-clear'){S.cover=null;S.coverChanged=true;showPick();$('lk-st').textContent='Capa retirada.';return}
 if(t.dataset.goto){const i=t.dataset.goto.indexOf(':'),k=t.dataset.goto.slice(0,i),id=t.dataset.goto.slice(i+1),K=byK[k];if(!K)return;S.pick[k]=id;if(k==='livro')E3.abrir=id;if(location.hash==='#'+K.v)render();else location.hash=K.v;return}
 if(t.dataset.mf!==undefined){const before=flipRec();S.mf=t.dataset.mf;render();flipPlay(before);return}
 if(await wishClick(t))return;
 if(t.dataset.photo){photoBox(t.dataset.photo);return}
 if(t.dataset.lbclose!==undefined){$('lb').close();return}
 if(t.dataset.lbedit){$('lb').close();openDlg(null,S.posts.find(p=>p.id===t.dataset.lbedit));return}
 if(t.dataset.pick&&t.dataset.pk==='livro'){pullBook(t);return}
 if(t.dataset.pick){S.pick[t.dataset.pk]=t.dataset.pick;render();$('detail')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});return}
 if(t.id==='newBtn'||t.dataset.new!==undefined){openDlg(t.dataset.new||null);return}
 if(t.dataset.k){setKind(t.dataset.k);return}
 if(t.dataset.r){setRate(+t.dataset.r===S.rating?0:+t.dataset.r);return}
 if(t.id==='cancel'){$('dlg').close();return}
 if(t.id==='logout'){const {error}=await sb.auth.signOut();if(error)toast('Não foi possível sair. Confira a conexão.');return}
 if(t.id==='installBtn'){S.install?.prompt();const r=await S.install?.userChoice;S.install=null;render();if(r?.outcome==='accepted')toast('Acervo instalado.');return}
 if(t.dataset.edit){openDlg(null,S.posts.find(p=>p.id===t.dataset.edit));return}
 if(t.dataset.del||t.dataset.fdel){
  const id=t.dataset.del||t.dataset.fdel;
  const lbOpen=()=>$('lb')?.open&&t.dataset.del;
  if(S.armed!==id){S.armed=id;render();if(lbOpen())photoBox(id);setTimeout(()=>{if(S.armed===id){S.armed=null;render();if(lbOpen())photoBox(id)}},4000);return}
  S.armed=null;if(lbOpen())$('lb').close();
  if(t.dataset.del){const p=S.posts.find(x=>x.id===id);const {error}=await sb.from('posts').delete().eq('id',id);if(error){toast('Não foi possível apagar.');return}if(isStored(p?.img))sb.storage.from('midia').remove([p.img]);if(p?.kind==='musica'){const A=sb.storage.from('audios');A.list(id,{limit:1000}).then(({data})=>A.remove([id,...(data||[]).map(x=>id+'/'+x.name)])).catch(e=>console.warn('audios',e))}toast('Publicação apagada.');loadPosts()}
  else{const {error}=await sb.from('finances').delete().eq('id',id);if(error){toast('Não foi possível apagar.');return}S.fin=S.fin.filter(r=>r.id!==id);render()}
  return;
 }
 if(t.dataset.ft){S.ftype=t.dataset.ft;render();return}
 if(t.id==='mPrev')shiftMonth(-1);if(t.id==='mNext')shiftMonth(1);
});
document.addEventListener('submit',async e=>{
 e.preventDefault();
 if(await rotSubmit(e))return;
 if(e.target.id==='pform')return savePost(e);
 if(e.target.id==='authForm'){
  const st=$('astatus'),btn=$('authBtn'),email=$('a-email').value.trim(),password=$('a-pass').value;btn.disabled=true;st.textContent='Aguarde…';
  try{
   const {error}=await sb.auth.signInWithPassword({email,password});if(error)throw error;
   st.textContent='';$('a-pass').value='';
  }catch(err){const m=String(err?.message||'');st.textContent=/Invalid login/i.test(m)?'E-mail ou senha incorretos.':/fetch|network/i.test(m)?'Sem conexão. Tente de novo daqui a pouco.':'Não foi possível entrar: '+m}
  finally{btn.disabled=false}
  return;
 }
 if(e.target.id!=='fform')return;e.preventDefault();
 const v=parseFloat($('fv').value.replace(/\./g,'').replace(',','.'));
 if(!(v>0)){$('fv').focus();return}
 const r={type:S.ftype,value:Math.round(v*100)/100,date:$('fd').value,cat:$('fc').value,descr:$('fdesc').value.trim()};
 S.month=r.date.slice(0,7);
 const {data,error}=await sb.from('finances').insert(r).select().single();
 if(error){toast('Não foi possível salvar o lançamento.');return}
 S.fin.unshift({...data,value:Number(data.value)});S.fin.sort((a,b)=>b.date.localeCompare(a.date));render();toast('Lançamento salvo.');
});
document.addEventListener('change',rotChange);
document.addEventListener('keydown',e=>{if(e.target.id==='lk-q'&&e.key==='Enter'){e.preventDefault();runLookup()}});
document.addEventListener('input',e=>{if(e.target.id==='lk-q')lookupTyping()});
addEventListener('hashchange',()=>{render();const h=location.hash.slice(1);if(h==='galeria'||h==='caminhos')return;scrollTo({top:0})});
document.querySelector('.hero .go').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();$(a.getAttribute('href').slice(1))?.scrollIntoView({behavior:'smooth'})});
addEventListener('beforeinstallprompt',e=>{S.install=e;if(view()==='conta')render()});
addEventListener('online',loadPosts);
addEventListener('appinstalled',()=>{S.install=null;toast('Acervo instalado.');if(view()==='conta')render()});


/* ---------- álbuns de fotos ---------- */
S.albums=[];S.albLoaded=false;S.album=LS('album')||'';
async function loadAlbums(){if(!sb)return;const {data,error}=await sb.from('albums').select('*').order('created_at',{ascending:false});if(!error){S.albums=data;S.albLoaded=true;if(view()==='fotos')render()}}
function curAlbum(){const a=S.albums.find(x=>x.id===S.album);if(S.album&&!a&&S.albLoaded){S.album='';LS('album','')}return a}
function photoList(){const a=curAlbum(),all=S.posts.filter(p=>p.kind==='foto');return a?all.filter(p=>p.album_id===a.id):all}
function albumShelf(all){
 const stack=ps=>{const im=ps.map(p=>imgUrl(p.img)).filter(Boolean).slice(0,3);return`<span class="alb-stack">${im.length?im.map((s,i)=>`<img src="${s}" alt="" loading="lazy" style="--i:${i}">`).reverse().join(''):`<span class="alb-empty">${icon('foto')}</span>`}</span>`};
 const card=(id,name,ps,extra='')=>`<button class="alb${(S.album||'')===id?' on':''}" data-alb="${esc(id)}" aria-pressed="${(S.album||'')===id}">${stack(ps)}<b>${esc(name)}</b><span>${ps.length} ${ps.length===1?'foto':'fotos'}${extra}</span></button>`;
 return`<div class="albums" role="group" aria-label="Álbuns">${card('','Todas as fotos',all)}${S.albums.map(a=>card(a.id,a.name,all.filter(p=>p.album_id===a.id))).join('')}${S.owner?`<button class="alb alb-new" data-albnew><span class="alb-stack"><span class="alb-plus">+</span></span><b>Novo álbum</b><span>agrupe suas fotos</span></button>`:''}</div>`;
}
function albumHead(a,n){
 if(!a)return'';
 return`<div class="alb-head"><div><span class="alb-k">Álbum</span><h3>${esc(a.name)}</h3>${a.about?`<p>${esc(a.about)}</p>`:''}</div>
  ${S.owner?`<div class="alb-tools"><button class="btn hot" data-new="foto">Adicionar foto</button><button class="btn" data-albedit="${esc(a.id)}">Editar álbum</button><button class="btn" data-albdel="${esc(a.id)}">${S.armed===a.id?'Confirmar (as fotos ficam)':'Apagar álbum'}</button></div>`:''}</div>`;
}
function albumDlg(a){
 let d=$('adlg');if(!d){d=document.createElement('dialog');d.id='adlg';document.body.appendChild(d)}
 d.innerHTML=`<form id="aform"><h3>${a?'Editar álbum':'Novo álbum'}</h3>
  <label>Nome<input id="a-name" required maxlength="80" value="${esc(a?.name||'')}" placeholder="Ex.: Viagem a Barreirinhas"></label>
  <label>Descrição (opcional)<textarea id="a-about" maxlength="400" rows="3">${esc(a?.about||'')}</textarea></label>
  <p class="status" id="a-st"></p>
  <div class="act"><button type="button" class="btn" data-aclose>Cancelar</button><button class="btn hot">${a?'Salvar':'Criar álbum'}</button></div></form>`;
 d.dataset.id=a?.id||'';d.showModal();$('a-name').focus();
}
async function saveAlbum(e){
 e.preventDefault();const d=$('adlg'),id=d.dataset.id,btn=e.target.querySelector('button:not([type=button])');btn.disabled=true;
 const row={name:clean($('a-name').value).trim(),about:$('a-about').value.trim()};
 const {data,error}=id?await sb.from('albums').update(row).eq('id',id).select().single():await sb.from('albums').insert(row).select().single();
 if(error){$('a-st').textContent='Não foi possível salvar.';btn.disabled=false;return}
 d.close();S.album=data.id;LS('album',S.album);toast(id?'Álbum atualizado.':'Álbum criado. Agora adicione fotos a ele.');location.hash='fotos';await loadAlbums();render();
}
function fillAlbums(sel){
 $('f-album').innerHTML=`<option value="">Sem álbum</option>${S.albums.map(a=>`<option value="${esc(a.id)}">${esc(a.name)}</option>`).join('')}<option value="__new">+ Criar novo álbum…</option>`;
 $('f-album').value=sel&&S.albums.some(a=>a.id===sel)?sel:'';$('f-album-new-l').hidden=true;
}
async function albumForPost(){
 if(S.kind!=='foto')return null;
 const v=$('f-album').value;if(v!=='__new')return v||null;
 const name=clean($('f-album-new').value).trim();if(!name)return null;
 const {data,error}=await sb.from('albums').insert({name}).select().single();if(error)throw error;S.albums.unshift(data);return data.id;
}
document.addEventListener('change',e=>{if(e.target.id==='f-album'){const n=e.target.value==='__new';$('f-album-new-l').hidden=!n;if(n)$('f-album-new').focus()}});
document.addEventListener('submit',e=>{if(e.target.id==='aform')saveAlbum(e)});
document.addEventListener('click',async e=>{
 const t=e.target.closest('button');if(!t)return;
 if(t.dataset.alb!==undefined){S.album=t.dataset.alb;LS('album',S.album);render();return}
 if(t.dataset.albnew!==undefined){albumDlg();return}
 if(t.dataset.aclose!==undefined){$('adlg').close();return}
 if(t.dataset.albedit){albumDlg(S.albums.find(a=>a.id===t.dataset.albedit));return}
 if(t.dataset.albdel){const id=t.dataset.albdel;
  if(S.armed!==id){S.armed=id;render();setTimeout(()=>{if(S.armed===id){S.armed=null;render()}},4000);return}
  S.armed=null;const {error}=await sb.from('albums').delete().eq('id',id);if(error){toast('Não foi possível apagar o álbum.');return}
  S.album='';LS('album','');toast('Álbum apagado. As fotos continuam no mural.');await loadAlbums();loadPosts();return}
});

/* ---------- notificações ---------- */
const NREAD=()=>new Set(LS('nread')||[]);
function notes(){
 if(!S.owner)return[];
 const t=today(),tm=addDays(t,1),out=[],now=new Date(),hm=pad(now.getHours())+':'+pad(now.getMinutes());
 if(S.rotLoaded){
  const ev=S.events.filter(e=>!e.done).sort((a,b)=>(a.date+(a.time||'99')).localeCompare(b.date+(b.time||'99')));
  ev.filter(e=>e.date<t&&e.date>=addDays(t,-7)).forEach(e=>out.push({id:'late-'+e.id,k:'late',t:'Compromisso atrasado',b:`${e.title} · ${fmtDate(e.date)}${e.time?' às '+e.time:''}`,go:'agenda',day:e.date}));
  ev.filter(e=>e.date===t).forEach(e=>out.push({id:'today-'+e.id,k:'ev',t:e.time&&e.time<=hm?'Agora há pouco':'Hoje'+(e.time?' às '+e.time:''),b:e.title+(e.notes?' · '+e.notes:''),go:'agenda',day:t,time:e.time,ev:e}));
  ev.filter(e=>e.date===tm).forEach(e=>out.push({id:'tom-'+e.id,k:'ev2',t:'Amanhã'+(e.time?' às '+e.time:''),b:e.title,go:'agenda',day:tm}));
  const G=S.goals.length,done=S.goals.filter(g=>checked(g.id,t)).length;
  if(G&&done<G)out.push({id:'goals-'+t,k:'goal',t:`Metas de hoje: ${done} de ${G}`,b:`Faltam ${G-done}: ${S.goals.filter(g=>!checked(g.id,t)).map(g=>g.name).slice(0,3).join(', ')}${G-done>3?'…':''}`,go:'metas'});
  const ini=weekStart(t),nW=new Set(S.sessions.filter(x=>x.date>=ini).map(x=>x.date)).size,left=S.weekGoal-nW,daysLeft=7-Math.round((parseD(t)-parseD(ini))/864e5);
  if(left>0&&daysLeft<=left+1)out.push({id:'gym-'+ini+'-'+nW,k:'gym',t:left===1?'Falta 1 treino na semana':`Faltam ${left} treinos na semana`,b:`${nW} de ${S.weekGoal} feitos · ${daysLeft} ${daysLeft===1?'dia restante':'dias restantes'}`,go:'academia'});
 }
 {const n=criaPronta()?OV.total():0;if(n)out.push({id:'ovo-'+S.cria.length+'-'+n,k:'ovo',t:n===1?'Um ovo pronto':n+' ovos prontos',b:'Toque para chocar',go:'criaturas'})}
 EST?.avisos().forEach(n=>out.push({...n,k:'est',go:'estudos'}));
 if(S.fin.length){const ym=t.slice(0,7),{inc:i,out:o}=monthSum(ym);
  if(o>i&&o>0)out.push({id:'fin-'+ym+'-'+Math.round(o),k:'fin',t:'Saídas acima das entradas',b:`${MONTHS[Number(ym.slice(5))-1]}: ${brl(o)} de saídas para ${brl(i)} de entradas`,go:'financas'})}
 return out;
}
const N_STYLE={late:['#A63D40','!'],ev:['#25344F','i-cal'],ev2:['#2F7FA8','i-cal'],goal:['#3E7C59','✓'],gym:['#C77D22','i-gym'],est:['#6B4C8A','✎'],ovo:['#C77D22','●'],fin:['#A63D40','i-coin']};
const nIc=k=>{const [c,g]=N_STYLE[k];return`<span class="n-ic" style="background:${c}" aria-hidden="true">${g.startsWith('i-')?`<svg><use href="#${g}"/></svg>`:g}</span>`};
function updBell(){
 const b=$('bell');if(!b)return;b.hidden=!S.owner;if(!S.owner){$('npanel').hidden=true;return}
 const rd=NREAD(),n=notes().filter(x=>!rd.has(x.id)).length;
 b.querySelector('.n-badge').textContent=n>9?'9+':n;b.classList.toggle('has',n>0);b.setAttribute('aria-label',n?`Notificações, ${n} novas`:'Notificações');
 try{n?navigator.setAppBadge?.(n):navigator.clearAppBadge?.()}catch(e){}
 if(!$('npanel').hidden)drawPanel();
 devicePush();
}
function drawPanel(){
 const rd=NREAD(),list=notes(),P=$('npanel');
 const perm='Notification' in window?Notification.permission:'none',on=perm==='granted'&&LS('npush')!==false;
 P.innerHTML=`<div class="n-head"><b>Notificações</b>${list.some(x=>!rd.has(x.id))?'<button class="mini" data-nall>Marcar como lidas</button>':''}</div>
  ${list.length?`<ul class="n-list">${list.map(x=>`<li class="${rd.has(x.id)?'':'new'}"><button data-ngo="${x.go}" data-nid="${esc(x.id)}" data-nday="${x.day||''}">${nIc(x.k)}<span><b>${esc(x.t)}</b><span>${esc(x.b)}</span></span></button></li>`).join('')}</ul>`
   :`<p class="n-empty">Tudo em dia. Nada pendente por aqui.</p>`}
  <div class="n-foot">${perm==='none'?'<span>Este navegador não mostra avisos no aparelho.</span>'
   :perm==='denied'?'<span>Avisos no aparelho bloqueados. Libere nas configurações do navegador para este site.</span>'
   :on?`<span>Avisos no aparelho <b>ligados</b>${S.pushOn?', mesmo com o app fechado':''}: compromissos 15 min antes, atrasos e metas à noite.</span>`+'<button class="mini" data-npush="off">Desligar</button>'
   :'<span>Receba avisos no celular ou no computador.</span><button class="btn hot" data-npush="on">Ativar avisos</button>'}</div>`;
}
function markRead(ids){const s=NREAD();ids.forEach(i=>s.add(i));LS('nread',[...s].slice(-300));updBell()}
async function showDevice(id,title,body,url){
 const sent=new Set(LS('nsent')||[]);if(sent.has(id))return;sent.add(id);LS('nsent',[...sent].slice(-300));
 const opt={body,tag:id,icon:'icons/icon-192.png',badge:'icons/icon-192.png',data:{url}};
 try{const r=await navigator.serviceWorker?.getRegistration();if(r)await r.showNotification(title,opt);else new Notification(title,opt)}catch(e){}
}
/* Web Push: o aviso sai do servidor (função push, conferida a cada 5 min) e chega mesmo com o app fechado */
const b64u=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');s+='='.repeat((4-s.length%4)%4);return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const PUSH_OK=()=>'serviceWorker' in navigator&&'PushManager' in window;
async function pushSub(){
 if(!PUSH_OK()||!sb||!S.owner)return false;
 try{
  const reg=await navigator.serviceWorker.ready;let s=await reg.pushManager.getSubscription();
  if(!s){const {data,error}=await sb.functions.invoke('push',{body:{action:'key'}});if(error||!data?.key)return false;
   s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(data.key)})}
  const j=s.toJSON(),{error}=await sb.from('push_subs').upsert({endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,ua:navigator.userAgent.slice(0,160)});
  S.pushOn=!error;return S.pushOn;
 }catch(e){return false}
}
async function pushOff(){
 S.pushOn=false;if(!PUSH_OK())return;
 try{const s=await (await navigator.serviceWorker.ready).pushManager.getSubscription();if(s){await sb?.from('push_subs').delete().eq('endpoint',s.endpoint);await s.unsubscribe()}}catch(e){}
}
async function pushSync(){if('Notification' in window&&Notification.permission==='granted'&&LS('npush')!==false&&await pushSub()&&!$('npanel').hidden)drawPanel()}
function devicePush(){
 if(S.pushOn)return;
 if(!('Notification' in window)||Notification.permission!=='granted'||LS('npush')===false||!S.owner||!S.rotLoaded)return;
 const now=new Date(),t=today(),mins=now.getHours()*60+now.getMinutes();
 for(const x of notes()){
  if(x.k==='late')showDevice('d-'+x.id,x.t,x.b,'./#agenda');
  if(x.k==='ev'&&x.time){const [h,m]=x.time.split(':').map(Number),d=h*60+m-mins;if(d<=15&&d>=-5)showDevice('d-soon-'+x.id,d>0?`Daqui a ${d} min`:'Agora',x.ev.title+(x.ev.notes?' · '+x.ev.notes:''),'./#agenda')}
  if(x.k==='ev'&&!x.time&&now.getHours()>=8)showDevice('d-'+x.id,'Hoje',x.b,'./#agenda');
  if(x.k==='goal'&&now.getHours()>=20)showDevice('d-'+x.id,x.t,x.b,'./#metas');
 }
}
document.addEventListener('click',async e=>{
 const P=$('npanel');
 const t=e.target.closest('button');
 if(t?.id==='bell'){P.hidden=!P.hidden;if(!P.hidden)drawPanel();t.setAttribute('aria-expanded',!P.hidden);return}
 if(!P.hidden&&!e.target.closest('#npanel')&&!e.target.closest('#bell')){P.hidden=true;$('bell').setAttribute('aria-expanded','false')}
 if(!t)return;
 if(t.dataset.nall!==undefined){markRead(notes().map(x=>x.id));return}
 if(t.dataset.ngo){markRead([t.dataset.nid]);P.hidden=true;if(t.dataset.nday&&S.cal){S.cal.sel=t.dataset.nday;S.cal.month=t.dataset.nday.slice(0,7)}if(location.hash==='#'+t.dataset.ngo)render();else location.hash=t.dataset.ngo;return}
 if(t.dataset.npush==='on'){const r=await Notification.requestPermission();LS('npush',r==='granted');drawPanel();if(r==='granted'){if(await pushSub()){drawPanel();sb.functions.invoke('push',{body:{action:'test'}})}else{showDevice('d-hello-'+Date.now(),'Avisos ligados','O Acervo vai avisar dos seus compromissos e metas.','./#agenda');devicePush()}}return}
 if(t.dataset.npush==='off'){LS('npush',false);await pushOff();drawPanel();toast('Avisos no aparelho desligados.');return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('npanel').hidden){$('npanel').hidden=true;$('bell').focus()}});
setInterval(()=>{if(S.owner)updBell()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.owner)updBell()});


/* ---------- Casa do Claude (casa2d.js, em pixel art; casa3d.js, com three.js, é o jogo) ----------
   A aba, o cartão e a janelinha mostram a casa em pixels. O botão "Jogo em 3D" abre a casa em 3D, com missões e inventário.
   O computador do dono avisa o que o Claude está fazendo (só o tipo de atividade, nunca o texto do pedido).
   A atividade fica na tabela claude_status, que só o dono lê: para visitantes o mago apenas passeia e descansa.
   Quando chega um pedido novo, a Casa aparece num cartão flutuante em qualquer página do Acervo.
   ?janela=1 é a janelinha que o computador abre sozinho a cada pedido; ela lê a atividade com a chave de leitura recebida no endereço. */
const CASA_T={recebendo:'Recebendo o seu pedido',pensando:'Pensando',lendo:'Lendo os arquivos',pesquisando:'Pesquisando',escrevendo:'Escrevendo',executando:'Executando comandos',testando:'Testando no navegador',esperando:'Esperando a sua resposta',pronto:'Terminei!',descansando:'Descansando'};
const CASA_Q=new URLSearchParams(location.search);
const CASA={px:null,pxVindo:false,d3:['missao','ato','visita'].some(k=>CASA_Q.has(k)),m:null,vindo:false,nao:false,dentro:false,st:null,visto:null,viva:false,fim:0,n:0,ensaio:CASA_Q.get('casa'),janela:CASA_Q.has('janela'),chave:null};
if(CASA.janela){
 document.documentElement.classList.add('janela');CASA.dentro=true;
 const k=location.hash.match(/^#casa~([0-9a-f]{64})$/)?.[1];if(k){LS('casaK',k);history.replaceState(null,'',location.pathname+location.search+'#casa')}
 CASA.chave=k||LS('casaK')||null;
 try{const w=Math.min(480,screen.availWidth),h=Math.min(600,screen.availHeight);resizeTo(w,h);moveTo(screen.availWidth-w-16,screen.availHeight-h-16)}catch(e){}
}
const casa3dAgora=()=>CASA.d3&&!CASA.janela&&!$('casaPop');
function casaPxView(pop){const d=CASA.dentro;return`<section class="casa px" id="casa"><div class="casa-h"><h2>Casa do Claude</h2><p class="casa-st" id="casaSt" role="status"></p></div><p class="casa-c" id="casaC">Construindo a casa…</p>${pop?'':`<div class="casa-ui"><button class="btn" id="casaB" aria-pressed="${d}">${d?'Ver por fora':'Ver por dentro'}</button>${CASA.janela?'':`<button class="btn" id="pxV">Vila</button><button class="btn" id="pxN">${LS('casaDia')==='1'?'Noite':'Dia'}</button><button class="btn" id="casa3">Jogo em 3D</button>`}</div>`}${!pop&&!CASA.janela&&S.owner?`<a class="casa-cri" id="casaCri" href="#criaturas">Criaturas</a>`:''}</section>`}
function casaPx(){ // a casa em pixels, na página, no cartão ou na janelinha
 const poe=()=>{const s=$('casa');if(!s?.classList.contains('px')||!CASA.px)return;CASA.px.estado(casaAgora()[0]);CASA.px.entra(s,CASA.dentro||!!$('casaPop'));criaNaVila();$('casaC').hidden=true;casaMostra()};
 if(CASA.px){poe();return}if(CASA.pxVindo)return;CASA.pxVindo=true;
 import('./casa2d.js?v=96').then(m=>m.criaCasa2d({mudou:casaMostra,vira:()=>$('casaB')?.click(),noite:LS('casaDia')!=='1'})).then(p=>{CASA.px=p;poe()}).catch(e=>{console.error(e);const c=$('casaC');if(c&&$('casa').classList.contains('px')){c.hidden=false;c.textContent='Não consegui montar a casa. Confira a internet e abra a aba de novo.'}}).finally(()=>{CASA.pxVindo=false});
}
function casaTroca(){CASA.jogo?.solta();CASA.m?.sai();CASA.px?.sai();CASA.d3=!CASA.d3;$('view').innerHTML=casa3dAgora()?casaView():casaPxView();casa3d();casaBusca();$(CASA.d3?'casaPx':'casa3')?.focus({preventScroll:true})}
function casaView(){const d=CASA.dentro;return`<section class="casa" id="casa"><div class="casa-h"><h2>Casa do Claude</h2><p class="casa-st" id="casaSt" role="status"></p></div><p class="casa-c" id="casaC">${CASA.nao?'Este aparelho não consegue mostrar a casa em 3D.':'Construindo a casa…'}</p><div class="casa-ui"><button class="btn" id="casaB" aria-pressed="${d}">${d?'Ver por fora':'Ver por dentro'}</button><button class="btn" id="casaA"${d?'':' hidden'}>${CASA.nivel===2?'Ver o térreo':'Ver o 2º andar'}</button><button class="btn" id="casaV" data-j="vila"${CASA.m?.vila?"":" hidden"}>Vila</button><button class="btn" id="casaI" data-j="inventario">Inventário</button><button class="btn" id="casaM" data-j="abre">Missões</button><button class="btn" id="casaPx">Casa em pixels</button></div></section>`}
function casaAgora(){ // atividade de agora: [qual, desde quando]
 const e=CASA.ensaio;if(e){const L=Object.keys(CASA_T);return[CASA_T[e]?e:L[Math.floor(Date.now()/7000)%L.length],0]}
 const s=CASA.st;if(!s)return['descansando',0];
 const idade=Date.now()-Date.parse(s.updated_at),a=s.activity,ini=Date.parse(s.started_at)||0;
 if(!CASA_T[a]||a==='descansando'||(a==='pronto'?idade>45e3:a==='esperando'?idade>36e5:idade>12e5))return['descansando',0];
 return[a==='recebendo'&&idade>6e3?'pensando':a,ini];
}
function casaMostra(){
 const [a,ini]=casaAgora();casaPop(a);
 const el=$('casaSt');if(!el)return;
 if($('casa').classList.contains('px')){const p=CASA.px,v=$('pxV');p?.estado(a);p?.rotulo('Casa do Claude e a vila em pixel art. '+CASA_T[a]+'. Arraste ou use as setas para passear.');if(p&&v){const x=p.longe()?'Casa':'Vila';if(v.textContent!==x)v.textContent=x}}
 const px=$('casa').classList.contains('px');const m=ini?Math.floor((Date.now()-ini)/60000):0;if(!px)CASA.m?.estado(a);CASA.jogo?.folga(['descansando','pronto','esperando'].includes(a));const q=px?(a==='descansando'&&CASA.px?.oque()||''):CASA.m?.oque();
 const txt=(CASA.ensaio?'Ensaio: ':'')+(q?a==='descansando'?q:q+' · '+CASA_T[a]:CASA_T[a])+(m>0&&a!=='pronto'?`, há ${m} min`:'');
 if(el.textContent!==txt)el.textContent=txt;el.classList.toggle('viva',a!=='descansando');if(!px)CASA.m?.rotulo('Casa do Claude em 3D. '+CASA_T[a]+'. Use as setas para girar.');
 if(CASA.janela&&!CASA.ensaio){ // a janelinha se fecha sozinha um pouco depois de terminar
  if(a!=='pronto'&&a!=='descansando'){CASA.viva=true;CASA.fim=0}else if(CASA.viva){CASA.fim=CASA.fim||Date.now();if(Date.now()-CASA.fim>15e3)window.close()}
 }
}
async function casaBusca(){
 if(sb&&!CASA.ensaio&&(S.owner||CASA.chave)){
  const {data,error}=CASA.chave?await sb.rpc('claude_ler',{p_chave:CASA.chave}).maybeSingle():await sb.from('claude_status').select('activity,started_at,updated_at').maybeSingle();if(!error)CASA.st=data;
 }else CASA.st=null;
 casaMostra();
}
/* cartão flutuante: abre a cada pedido novo; fechado, só volta no próximo */
function casaPop(a){
 if(CASA.janela)return;const aberto=$('casaPop'),ini=CASA.ensaio||CASA.st?.started_at;
 if(view()==='casa'||a==='descansando'){if(view()==='casa')CASA.visto=ini;casaPopFecha();return}
 if(aberto||!ini||ini===CASA.visto||document.querySelector('dialog[open]'))return;
 CASA.visto=ini;const el=document.createElement('aside');el.id='casaPop';el.className='casa-pop';el.setAttribute('aria-label','Casa do Claude');
 el.innerHTML=casaPxView(true)+'<div class="casa-pop-b"><a href="#casa" aria-label="Abrir a Casa do Claude em tela cheia" title="Abrir">↗</a><button type="button" id="casaX" aria-label="Fechar" title="Fechar">×</button></div>';
 document.body.append(el);casa3d();
}
function casaPopFecha(){const p=$('casaPop');if(!p)return;CASA.m?.sai();CASA.px?.sai();p.remove()}
function casa3d(){
 casaMostra();if($('casa')?.classList.contains('px')){casaPx();return}
 if(CASA.m){casaEntra();return}if(CASA.vindo||CASA.nao)return;
 const falha=()=>{CASA.m=null;CASA.nao=true;const c=$('casaC');if(c){c.hidden=false;c.textContent='Este aparelho não consegue mostrar a casa em 3D.'}$('casa')?.classList.remove('on')};
 if(!temWebGL()){falha();return}
 CASA.vindo=true;import('./casa3d.js?v=96').then(m=>m.criaCasa({falhou:falha,criaturas:()=>import('./criaturas3d.js?v=96'),async prontas(m){CASA.papo=CASA.papo||await import('./conversas.js?v=96');if(!CASA.gente){CASA.gente=await import('./aventureiros.js?v=96');CASA.gente.registra(m)}},conversa:(n,k)=>CASA.jogo?.fala(n,k)||CASA.papo?.sorteiaConversa(n,k),aventura:()=>casaPagina()?CASA.jogo?.aventura(CASA_Q.get('missao')):null,chegou:n=>CASA.jogo?.chegou(n),foi:n=>CASA.jogo?.foi(n),perto:k=>CASA.jogo?.perto(k),ola:q=>CASA.jogo?.ola(q),nomeDe:n=>CASA.jogo?.nomeDe(n),guarda:(n,p)=>CASA.papo?.guarda(n,p),quem(){const q=CASA_Q.get('visita')||criaQuem;criaQuem=null;return q},visita:CASA_Q.has('visita')||CASA_Q.has('missao'),nivel(n){CASA.nivel=n;const b=$('casaA');if(b)b.textContent=n===2?'Ver o térreo':'Ver o 2º andar'}})).then(m=>{CASA.m=m;casaEntra()}).catch(e=>{console.error(e);falha()}).finally(()=>{CASA.vindo=false});
}
if(CASA_Q.has('missao')||CASA_Q.has('teste'))window.CASA=CASA; // teste: ?missao=isolda#casa
const casaPagina=()=>view()==='casa'&&!CASA.janela;
function casaDentro(){if(CASA.dentro)return;$('casaB')?.click()}
async function casaJogo(s){ // missões (missoes.js): só na página da Casa
 try{if(!CASA.jogo){const m=await import('./missoes.js?v=96');CASA.jogo=CASA.jogo||m.criaJogo({casa:()=>CASA.m,entra:casaDentro,LS,nuvem:{pode:()=>!!(sb&&S.owner),async le(){const {data,error}=await sb.from('game_saves').select('data').maybeSingle();if(error)throw error;return data?.data||null},async grava(d){const {error}=await sb.from('game_saves').upsert({user_id:S.user.id,data:d,updated_at:new Date().toISOString()});if(error)throw error}}})}
  if(!CASA.m.x)CASA.m.equipa(await import('./efeitos3d.js?v=96'));if(s.isConnected&&casaPagina()){CASA.jogo.monta(s);casaMostra()}
  if(!CASA.m.vila&&!CASA.vilaIndo){CASA.vilaIndo=true;await CASA.m.equipaVila(await import('./vila3d.js?v=96'));if(casaPagina())CASA.jogo.vila()}if($('casaV')&&CASA.m.vila)$('casaV').hidden=false;}catch(e){console.error(e)}
}
function casaEntra(){const s=$('casa');if(!s||!CASA.m||s.classList.contains('px'))return;if(!CASA.m.entra(s))return;if(casaPagina())casaJogo(s);$('casaC').hidden=true;CASA.m.dentro(CASA.dentro||!!$('casaPop'));const v=CASA_Q.get('ato');if(v){casaMostra();CASA.m.ensaia(v);return}casaMostra()}
function casaSai(){CASA.jogo?.solta();if(!$('casaPop')){CASA.m?.sai();CASA.px?.sai()}}
/* confere a atividade: a cada 2,5 s com a Casa na tela; nas outras páginas, a cada 5 s */
setInterval(()=>{if(document.hidden&&!CASA.janela)return;if($('casa')||(++CASA.n%2===0&&(S.owner||CASA.ensaio)))casaBusca()},2500);
document.addEventListener('click',e=>{
 if(e.target.closest?.('#casaX')){casaPopFecha();return}
 if(e.target.closest?.('#casaA')){CASA.m?.andar();return}
 if(e.target.closest?.('#casa3,#casaPx')){casaTroca();return}
 if(e.target.closest?.('#pxV')){CASA.px?.vila();casaMostra();return}
 if(e.target.closest?.('#pxN')){const d=LS('casaDia')!=='1';LS('casaDia',d?'1':'0');CASA.px?.noite(!d);$('pxN').textContent=d?'Noite':'Dia';return}
 const b=e.target.closest?.('#casaB');if(!b)return;CASA.dentro=!CASA.dentro;b.textContent=CASA.dentro?'Ver por fora':'Ver por dentro';b.setAttribute('aria-pressed',CASA.dentro);if($('casa').classList.contains('px')){CASA.px?.dentro(CASA.dentro);casaMostra();return}$('casaA').hidden=!CASA.dentro;CASA.m?.dentro(CASA.dentro)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('casaPop')?.contains(document.activeElement))casaPopFecha()});

/* ---------- estante em 3D (estante3d.js, com three.js) ----------
   A estante em HTML é feita sempre: ela é a reserva e é o que o teclado e o leitor de tela usam. */
function naMaoLabel(){return E3.m&&!E3.m.naMao()?'Em destaque':'Na mão'}
function temWebGL(){try{const g=document.createElement('canvas').getContext('webgl2');g?.getExtension('WEBGL_lose_context')?.loseContext();return!!g}catch(e){return false}}
/* Dalva, a piloto leitora em cima da estante (leitor2d.js) */
const LT={m:null};
function leitor(){
 const slot=$('leitor');if(!slot)return;
 const poe=()=>{const s=$('leitor');if(s&&LT.m)LT.m.entra(s,S.posts.filter(p=>p.kind==='livro').map(p=>({id:p.id,title:clean(p.title),meta:clean(p.meta),img:imgUrl(p.img),cor:SPINE[hashN(p.id||p.title)%SPINE.length]})))};
 if(LT.m){poe();return}if(LT.vindo)return;LT.vindo=true;
 import('./leitor2d.js?v=96').then(m=>m.criaLeitor()).then(m=>{LT.m=m;poe()}).catch(()=>{$('leitor')?.remove()}).finally(()=>{LT.vindo=false});
}
function est3d(){
 const slot=$('e3');if(!slot||E3.nao)return;
 if(E3.m){entra3d(slot);return}
 if(E3.vindo)return;
 E3.io?.disconnect();E3.io=new IntersectionObserver(es=>{if(!es.some(x=>x.isIntersecting))return;E3.io.disconnect();
  if(!temWebGL()){E3.nao=true;return}
  E3.vindo=true;
  import('./estante3d.js?v=96').then(m=>m.criaEstante({escolhe:pega3d,devolveu:troca3d,foco:id=>document.querySelector(`#e3 .spine[data-pick="${CSS.escape(id)}"]`)?.focus({preventScroll:true}),falhou(){E3.m=null;E3.nao=true;render()}}))
   .then(m=>{E3.m=m;const s=$('e3');if(s){entra3d(s);troca3d()}}).catch(()=>{E3.nao=true}).finally(()=>{E3.vindo=false});
 },{rootMargin:'500px 0px'});E3.io.observe(slot);
}
function entra3d(slot){
 const list=S.posts.filter(p=>p.kind==='livro').map((p,i)=>{const h=hashN(p.id||p.title);return{id:p.id,title:clean(p.title),meta:clean(p.meta),rating:p.rating||0,body:clean(p.body),quando:fmtDate(p.date),img:imgUrl(p.img),cor:SPINE[h%SPINE.length],deco:(h>>8)%3,nova:i===0}});
 try{if(!E3.m.entra(slot,list))return}catch(e){E3.m=null;E3.nao=true;render();return}
 if(E3.abrir){const id=E3.abrir;E3.abrir=null;slot.scrollIntoView({behavior:'auto',block:'center'});pega3d(id)}
}
function troca3d(){ // atualiza só o detalhe e os botões, sem refazer a página
 const list=S.posts.filter(p=>p.kind==='livro');if(!$('detail')||!list.length)return;const sel=pickOf('livro',list);
 $('detail').outerHTML=detail(sel,naMaoLabel());
 document.querySelectorAll('#e3 .spine').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick===E3.m?.naMao()));
}
function pega3d(id){
 const r=$('e3')?.getBoundingClientRect();if(!r||!E3.m)return;
 // sem espaço visível para o livro: traz a estante para o meio antes
 if(Math.min(r.bottom,innerHeight-(innerWidth<=760?84:12))-Math.max(r.top,76)<Math.min(400,r.height*.8))$('e3').scrollIntoView({behavior:'auto',block:r.height<innerHeight-160?'center':'nearest'});
 S.pick.livro=id;E3.m.pega(id);LT.m?.comenta(id);troca3d();
}
document.addEventListener('focusin',e=>{const b=e.target.closest?.('#e3 .spine');if(b&&E3.m&&b.matches(':focus-visible'))E3.m.destaca(b.dataset.pick)});
document.addEventListener('focusout',e=>{if(e.target.closest?.('#e3 .spine'))E3.m?.destaca(null)});

/* ---------- animação: tirar o livro da estante (reserva, sem 3D) ---------- */
function coverBox(img){
 const r=img.getBoundingClientRect(),cs=getComputedStyle(img),pl=parseFloat(cs.paddingLeft),pt=parseFloat(cs.paddingTop);
 const bw=r.width-pl-parseFloat(cs.paddingRight),bh=r.height-pt-parseFloat(cs.paddingBottom),nw=img.naturalWidth||2,nh=img.naturalHeight||3,sc=Math.min(bw/nw,bh/nh);
 const w=nw*sc,h=nh*sc;return{left:r.left+pl+(bw-w)/2,top:r.top+pt+(bh-h)/2,width:w,height:h};
}
async function pullBook(btn){
 if(E3.m){pega3d(btn.dataset.pick);return}
 const id=btn.dataset.pick,prev=S.pick.livro,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(S.busyPull)return;
 const p=S.posts.find(x=>x.id===id);if(!p)return;
 const wasOn=btn.classList.contains('on');
 const done=()=>{const d=$('detail');d?.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'})};
 if(reduce||!btn.animate||wasOn){S.pick.livro=id;render();done();return}
 S.busyPull=true;
 try{
  const from=btn.getBoundingClientRect(),cs=getComputedStyle(btn),img=imgUrl(p.img);
  // 1) puxa a lombada pela parte de cima, inclinando para fora da prateleira
  await btn.animate([{transform:'none'},{transform:'translateY(-14px) rotate(-6deg)',offset:.6},{transform:'translateY(-34px) rotate(-3deg)'}],{duration:320,easing:'cubic-bezier(.3,.7,.4,1)',fill:'forwards'}).finished;
  const lifted=btn.getBoundingClientRect();
  // 2) monta o livro em 3D no lugar da lombada
  const fl=document.createElement('div');fl.className='flybook';fl.setAttribute('aria-hidden','true');
  fl.innerHTML=`<div class="fb-box"><div class="fb-face fb-front">${img?`<img src="${img}" alt="">`:`<span class="fb-blank" style="--c:${cs.getPropertyValue('--c')}"><b>${esc(p.title)}</b><i>${esc(p.meta||'')}</i></span>`}</div><div class="fb-face fb-spine">${btn.innerHTML}</div><div class="fb-face fb-pages"></div><div class="fb-face fb-back"></div></div>`;
  fl.querySelector('.fb-spine').style.cssText=btn.getAttribute('style')+';background:'+cs.background;
  document.body.appendChild(fl);
  // 3) troca a tela: o livro escolhido sai da estante e o detalhe aparece
  S.pick.livro=id;render();
  const D=$('detail'),pic=D?.querySelector('.pic'),dimg=pic?.querySelector('img'),dblank=pic?.querySelector('.d-blank');
  D?.scrollIntoView({behavior:'auto',block:'nearest'});
  if(dimg&&!dimg.complete)await new Promise(r=>{dimg.onload=dimg.onerror=r;setTimeout(r,800)});
  let to;if(dimg&&img)to=coverBox(dimg);else if(dblank){const r=dblank.getBoundingClientRect();to={left:r.left,top:r.top,width:r.width,height:r.height}}else{const r=pic.getBoundingClientRect(),w=Math.min(170,r.width*.5),h=w*1.45;to={left:r.left+(r.width-w)/2,top:r.top+(r.height-h)/2,width:w,height:h}}
  const W=to.width,H=to.height,T=Math.max(14,Math.min(34,W*.16));
  fl.style.cssText=`left:${to.left}px;top:${to.top}px;width:${W}px;height:${H}px;--W:${W}px;--H:${H}px;--T:${T}px`;
  const land=dimg||dblank;if(land)land.style.visibility='hidden';
  const s0=lifted.height/H,dx0=lifted.left+lifted.width/2-(to.left+W/2),dy0=lifted.top+lifted.height/2-(to.top+H/2);
  const mid=`translate(${dx0*.45}px,${dy0*.45-60}px) scale(${(s0+1)/2*1.12})`;
  const sleeve=$('view').querySelector(`.spine[data-pick="${CSS.escape(id)}"]`);sleeve?.classList.add('gone');
  await fl.querySelector('.fb-box').animate([
   {transform:`translate(${dx0}px,${dy0}px) scale(${s0}) rotateY(90deg) rotateZ(-3deg)`},
   {transform:`${mid} rotateY(50deg) rotateZ(-6deg)`,offset:.45},
   {transform:'translate(0,0) scale(1.04) rotateY(-8deg) rotateZ(1deg)',offset:.82},
   {transform:'translate(0,0) scale(1) rotateY(0) rotateZ(0)'}],{duration:900,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'}).finished;
  if(land)land.style.visibility='';
  fl.animate([{opacity:1},{opacity:0}],{duration:160,fill:'forwards'}).finished.then(()=>fl.remove());
  // 4) o livro anterior volta para o lugar dele
  const back=prev&&prev!==id&&$('view').querySelector(`.spine[data-pick="${CSS.escape(prev)}"]`);
  back?.animate([{transform:'translateY(-40px)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.8,.3,1)'});
  done();
 }catch(e){S.pick.livro=id;render()}
 finally{S.busyPull=false}
}


/* ---------- capa: altura do mar da pintura do veleiro (só na reserva, quando a cena não carrega) ---------- */
function placeSea(){const H=$('hero'),b=$('barco');if(!H||H.hidden||!b)return;
 const hr=H.getBoundingClientRect(),r=b.getBoundingClientRect();if(!r.height)return;
 H.style.setProperty('--sea-top',Math.round(r.top-hr.top+r.height*.70)+'px');H.classList.add('sea-on')}
addEventListener('resize',placeSea);addEventListener('load',placeSea);
new MutationObserver(placeSea).observe($('hero'),{attributes:true,attributeFilter:['hidden']});
/* temas da capa, em pixel art: Mar (rua2d.js), Espaço (nave2d.js) e Steampunk (oficina2d.js); a escolha fica neste aparelho */
const TEMA={cor:{mar:'#1b2639',espaco:'#0b0c10',steampunk:'#24170d'},cena:null,vez:0};
const temaAgora=()=>document.documentElement.dataset.tema||'mar';
async function temaCena(){
 const b=$('barco'),t=temaAgora(),vez=++TEMA.vez;TEMA.cena?.fecha();TEMA.cena=null;
 const pintura=()=>{$('hero').classList.add('pint');if(b.classList.contains('pintura'))return;b.classList.add('pintura');b.insertAdjacentHTML('beforeend','<img src="img/navio.webp" alt="Pintura de um veleiro de velas abertas atravessando o mar agitado">');placeSea()};
 try{const c=t==='mar'?await(await import('./rua2d.js?v=96')).criaRua($('hero'),b,isNight()):t==='espaco'?await(await import('./nave2d.js?v=96')).criaNave($('hero'),b):await(await import('./oficina2d.js?v=96')).criaOficina($('hero'),b);if(vez===TEMA.vez){TEMA.cena=c;if(t==='mar')c.noite(isNight())}else c.fecha()}catch(e){console.error(e);if(t==='mar'&&vez===TEMA.vez)pintura()} // sem as imagens, volta a pintura do veleiro
}
function temaMarca(){const t=temaAgora();for(const q of document.querySelectorAll('#temas button'))q.setAttribute('aria-pressed',q.dataset.tema===t)}
$('temas').addEventListener('click',e=>{const q=e.target.closest('button');if(!q||q.dataset.tema===temaAgora())return;const t=q.dataset.tema,D=document.documentElement;if(t==='mar')delete D.dataset.tema;else D.dataset.tema=t;
 LS('tema',t);document.querySelector('meta[name=theme-color]').content=TEMA.cor[t];temaMarca();skyTick();temaCena()});
temaMarca();
{const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;io.disconnect();temaCena()});io.observe($('hero'))}


/* ---------- céu da capa: dia (sol) e noite (lua e estrelas), pela hora do aparelho ---------- */
const isNight=()=>{const q=new URLSearchParams(location.search).get('ceu');if(q)return q==='noite';const h=new Date().getHours();return h>=18||h<6};
function skyTick(){const H=$('hero');if(!H)return;const n=temaAgora()!=='mar'||isNight();H.classList.toggle('night',n);H.classList.toggle('day',!n);TEMA.cena?.noite?.(n);
 const st=$('stars');if(n&&st&&!st.childElementCount){let html='';for(let i=0;i<70;i++){const x=Math.random()*100,y=Math.pow(Math.random(),1.4)*68,s=(Math.random()*2+1).toFixed(1),d=(Math.random()*4).toFixed(2),t=(2+Math.random()*3).toFixed(2);html+=`<i style="left:${x}%;top:${y}%;--s:${s}px;--d:${d}s;--t:${t}s"></i>`}st.innerHTML=html}}
skyTick();setInterval(skyTick,60000);

/* ---------- criaturas que aparecem de vez em quando ---------- */
let criaT=null,PALCO=null,criaQuem=null;const criaMod=()=>import('./criaturas2d.js?v=96');
/* falas: cada criatura tem o seu jeito; {m} vira uma meta de hoje ainda não marcada */
const FALAS={
 gnomo:{f:['Psiu! Já tomou água hoje? Nem eu. Vai lá.','Na minha idade, ler 10 páginas por dia é lei.','Larga esse celular e alonga essa coluna, jovem.','Eu tenho 300 anos e ainda faço as minhas metas. E você?'],n:['Acordado a essa hora? Eu tô de olho, hein.'],m:['Resmungo oficial: “{m}” ainda não foi feita hoje.','No meu tempo, “{m}” se fazia antes do almoço!']},
 tomate:{f:['Eu sou 95% água. E você? Vai beber um copo!','Hidratação é tudo. Olha essa pele vermelhinha!','Já comeu uma fruta hoje? Só não me escolhe, por favor.','Respira fundo. Tomate estressado vira molho.'],n:['Dorme, criatura! Senão amanhã acorda amassado.'],m:['Que drama! “{m}” ainda tá pendente hoje!','Vou desmaiar se “{m}” ficar pra amanhã!']},
 goblin:{f:['Tô só passando… mas e o treino de hoje, hein?','Corre que ainda dá tempo de bater as metas!','Já levantou do sofá hoje? Eu já, tô andando, ó.','Um copo d’água pra cada passo meu. Vai!'],n:['Passeio noturno… e você aí sem dormir?'],m:['Vi a “{m}” sozinha lá na lista. Coitadinha.','Ei! “{m}” tá te esperando faz tempo!']},
 raposa:{f:['Avante, guerreiro! Um copo d’água e à batalha!','Um cavaleiro lê ao menos um capítulo por dia. Já leu?','Pela honra do Acervo: vá treinar!','Até heróis param pra beber água. Bebeu?'],n:['Guerreiro descansado vence. Hora de dormir!'],m:['Juro pela minha espada: hoje você conquista “{m}”!','Missão do dia: “{m}”. Aceita o desafio?']},
 sapo:{f:['Vejo no seu futuro… um copo d’água. Beba-o.','A profecia diz: quem lê hoje, sabe amanhã. Croac.','Meu feitiço de foco só funciona se você largar o celular.','As estrelas dizem que você tá precisando se alongar.'],n:['Os astros recomendam: dormir cedo. Croac.'],m:['As runas avisam: “{m}” ainda não foi cumprida.','Minha bola de cristal mostra você fazendo “{m}”. Agora.']},
 garfo:{f:['Já comeu direito hoje? Comida de verdade, não biscoito!','Água conta como refeição? Bebe aí por via das dúvidas.','Treino feito, garfo liberado. Essa é a regra.','Leu hoje? Livro também alimenta. Menos que bolo, mas alimenta.'],n:['Lanchinho da madrugada? Eu vi isso aí.'],m:['Só largo esse garfo quando você fizer “{m}”.','Primeiro “{m}”, depois a sobremesa!']}};
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
function criaFala(img){
 const F=FALAS[img];if(!F)return '';
 const pend=S.owner&&S.rotLoaded?S.goals.filter(g=>!checked(g.id,today())):[];
 if(pend.length&&Math.random()<.5)return esc(sorteia(F.m)).replace('{m}','<b>'+esc(sorteia(pend).name)+'</b>');
 if(isNight()&&Math.random()<.35)return esc(sorteia(F.n));
 return esc(sorteia(F.f));
}
function criaClear(){clearTimeout(criaT);PALCO?.limpa()}
async function criaSpawn(f){
 if(document.hidden||$('dlg')?.open||$('lb')?.open)return;
 try{if(!PALCO){const m=await criaMod();PALCO=PALCO||m.criaPalco({fala(n){criaQuem=n;return criaFala(n)}})}}catch(e){console.error(e);return}
 if(view()==='casa'||PALCO.ocupado())return;PALCO.solta(f,f==='dupla'||(!f&&Math.random()<.25));
}
/* em ~30% das trocas de página aparece uma criatura (às vezes duas, que se encontram), 4 a 12 s depois. Na Casa, quem aparece são as visitas (casa3d.js) */
function criaSchedule(){criaClear();if(CASA.janela||view()==='casa')return;const f=new URLSearchParams(location.search).get('cria');if(f||Math.random()<.3)criaT=setTimeout(()=>criaSpawn(f),f?600:4000+Math.random()*8000)}
addEventListener('hashchange',criaSchedule);

/* ---------- lista "quero ler" e "quero assistir" ---------- */
S.wish=[];
const WK={
 livro:{t:'Quero ler',um:'livro esperando',mais:'livros esperando',add:'Livro na lista',ja:'Já li',por:'Por que quero ler, ou quem indicou (opcional)',vai:'para a estante'},
 filme:{t:'Quero assistir',um:'título esperando',mais:'títulos esperando',add:'Título na lista',ja:'Já vi',por:'Por que quero ver, ou quem indicou (opcional)',vai:'para os cartazes'},
 musica:{t:'Quero ouvir',um:'título esperando',mais:'títulos esperando',add:'Música na lista',ja:'Já ouvi',por:'Por que quero ouvir, ou quem indicou (opcional)',vai:'para o rádio'}};
/* o toca-discos fica em musica.js, carregado quando a página abre */
let MU=null,muVindo=false;
function musicas(){
 if(MU)return MU.tela();
 if(!muVindo){muVindo=true;import('./musica.js?v=96').then(m=>{MU=m.criaMusica({S,sb,$,esc,imgUrl,fmtDate,stars,tools,render,toast,hashN,SPINE,pfTocador,cleanLinks,view,REDUCE,empty,poeCapa})}).catch(e=>{console.error(e);toast('Não foi possível abrir o rádio.')}).finally(()=>{muVindo=false;if(MU&&view()==='musicas')render()})}
 return'<p class="note">Carregando…</p>';
}
async function loadWish(force){
 if(!sb)return;const {data,error}=await sb.from('wishlist').select('*').order('created_at',{ascending:false});
 if(error)return;S.wish=data;if(force||['livros','filmes','musicas'].includes(view()))render();
}
function wishBox(kind){
 const L=S.wish.filter(w=>w.kind===kind&&w.status!=='lendo'),livro=kind==='livro',K=WK[kind],cor=livro?SPINE:POSTER;
 const it=w=>{const img=imgUrl(w.img),c=cor[hashN(w.id||w.title)%cor.length];
  return`<li class="wi"><span class="wi-c" style="--c:${c}">${kind==='filme'&&w.media&&w.media!=='filme'?`<span class="pp-tipo">${MEDIA[w.media]}</span>`:''}${w.media==='album'?'<span class="pp-tipo">Álbum</span>':''}${img?`<img src="${img}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="wi-blank"><b>${esc(w.title)}</b></span>`}</span>
   <span class="wi-t"><b>${esc(w.title)}</b>${w.meta?`<i>${esc(w.meta)}</i>`:''}${w.pages?`<i>${w.pages} páginas</i>`:''}${w.note?`<em>${esc(w.note)}</em>`:''}</span>
   ${S.owner&&livro?`<button class="btn hot wi-start" data-rstart="${esc(w.id)}">Começar a ler</button>`:''}${S.owner&&kind==='musica'?`<button class="btn wi-start" data-mu="ouvindo" data-id="${esc(w.id)}">Ouvindo agora</button>`:''}${S.owner?`<span class="wi-a"><button class="btn ${livro?'':'hot '}wi-ok" data-wdone="${esc(w.id)}">${K.ja}</button><button class="mini" data-wdel="${esc(w.id)}" aria-label="Tirar ${esc(w.title)} da lista">${S.armed===w.id?'Tirar?':'×'}</button></span>`:''}</li>`};
 return`<section class="wish ${kind}" aria-label="${K.t}"><div class="wish-h"><div><b>${K.t}</b><span>${L.length?`${L.length} ${L.length===1?K.um:K.mais}`:'Lista vazia'}</span></div>${S.owner?`<button class="btn" data-wnew="${kind}">+ ${K.add}</button>`:''}</div>
  ${L.length?`<ul class="wish-l">${L.map(it).join('')}</ul>`:`<p class="note">${S.owner?'Nada na lista por enquanto.':'Nada na lista por enquanto.'}</p>`}</section>`;
}
function openWish(kind){
 openDlg(kind);S.wishMode=true;$('pform').classList.add('wish');
 $('dlgTitle').textContent=WK[kind].t;$('save').textContent='Pôr na lista';
 $('f-body-t').textContent=WK[kind].por;
 setTimeout(()=>$('lk-q').focus(),50);
}
async function wishClick(t){
 if(await readClick(t))return true;
 if(t.dataset.wnew){openWish(t.dataset.wnew);return true}
 if(t.dataset.wdone){const w=S.wish.find(x=>x.id===t.dataset.wdone);if(!w)return true;
  openDlg(w.kind);S.fromWish=w.id;$('f-title').value=w.title;$('f-meta').value=w.meta||'';if(w.kind==='filme')$('f-media').value=w.media||'filme';poeMus(w);S.lkLinks=cleanLinks(w.links);
  if(w.img&&COVER_URL.test(w.img)){S.cover=w.img;S.coverChanged=true;showPick()}
  $('fstatus').textContent=`Dê a sua nota e opinião. Ao publicar, sai da lista e vai ${WK[w.kind].vai}.`;return true}
 if(t.dataset.wdel){const id=t.dataset.wdel;
  if(S.armed!==id){S.armed=id;render();setTimeout(()=>{if(S.armed===id){S.armed=null;render()}},4000);return true}
  S.armed=null;const {error}=await sb.from('wishlist').delete().eq('id',id);if(error){toast('Não foi possível tirar da lista.');return true}
  S.wish=S.wish.filter(w=>w.id!==id);render();toast('Tirado da lista.');return true}
 return false;
}

/* ---------- mapa de lugares, citações e criaturas dos ovos ---------- */
const abas=v=>{const A={fotos:[['fotos','Mural'],['mapa','Mapa']],livros:[['livros','Estante'],['citacoes','Citações']]}[DENTRO_DE[v]||v];return A?`<nav class="subnav fx-tabs abas" aria-label="Partes desta seção">${A.map(([h,t])=>`<a href="#${h}"${h===v?' aria-current="page"':''}>${t}</a>`).join('')}</nav>`:''};
const ehNoite=()=>temaAgora()!=='mar'||isNight();
let MP=null,mpVindo=false;
function mapaView(){
 if(!MP&&!mpVindo){mpVindo=true;import('./mapa.js?v=96').then(m=>{MP=m.criaMapa({S,sb,$,esc,imgUrl,render,toast,noite:ehNoite,calmo:REDUCE});if(view()==='mapa')render()}).catch(e=>{console.error(e);toast('Não foi possível abrir o mapa.')}).finally(()=>{mpVindo=false})}
 return head('Fotos','',S.owner?'<button class="btn hot" data-new="foto">Nova: foto</button>':'')+abas('mapa')+(MP?MP.tela():'<p class="note">Carregando…</p>');
}
S.quotes=[];S.qLoaded=false;
async function loadQuotes(){if(!sb)return;const {data,error}=await sb.from('quotes').select('*').order('created_at',{ascending:false});if(!error&&Array.isArray(data)){S.quotes=data;S.qLoaded=true}else S.qErro=true;if(['inicio','citacoes'].includes(view()))render()}
const citaDe=q=>`<cite>${esc(q.book)}</cite>${[q.author,q.page?'p. '+q.page:''].filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('')}`;
function citaView(){
 return head('Livros','',S.owner?'<button class="btn hot" data-ct="nova">Nova citação</button>':'')+abas('citacoes')+(S.quotes.length?`<div class="cts">${S.quotes.map(q=>`<figure class="ct"><blockquote>${esc(q.body)}</blockquote><figcaption>${citaDe(q)}</figcaption>${S.owner?`<div class="tools"><button data-ct="edita" data-id="${esc(q.id)}">Editar</button><button data-ct="apaga" data-id="${esc(q.id)}">${S.armed===q.id?'Confirmar exclusão':'Apagar'}</button></div>`:''}</figure>`).join('')}</div>`:`<p class="note">${S.qLoaded?'Nenhuma citação ainda.':S.qErro?'Não foi possível carregar as citações.':'Carregando…'}</p>`);
}
/* no Início: uma por dia, sempre a mesma durante o dia */
function citaDoDia(){const L=S.quotes;if(!L.length)return'';const t=Math.round(parseD(today())/864e5),q=[...L].sort((a,b)=>a.id<b.id?-1:1)[t%L.length];return`<a class="ct-dia wrap${q.body.length>150?' longa':''}" href="#citacoes"><blockquote>${esc(q.body)}</blockquote><span>${citaDe(q)}</span></a>`}
const livrosCit=()=>{const M=new Map();[...S.posts.filter(p=>p.kind==='livro'),...S.wish.filter(w=>w.kind==='livro')].forEach(b=>{if(!M.has(clean(b.title)))M.set(clean(b.title),clean(b.meta).replace(/,\s*\d{4}\s*$/,''))});return M};
function citaDlg(q){
 let d=$('ctdlg');if(!d){d=document.createElement('dialog');d.id='ctdlg';document.body.append(d)}const lendo=S.wish.find(w=>w.kind==='livro'&&w.status==='lendo');
 d.innerHTML=`<form id="ctform" data-id="${esc(q?.id||'')}"><h3>${q?'Editar citação':'Nova citação'}</h3><label>Trecho<textarea id="ct-t" required maxlength="600" rows="5">${esc(q?.body||'')}</textarea></label><label>Livro<input id="ct-l" required maxlength="140" list="ct-ls" autocomplete="off" value="${esc(q?q.book:lendo?.title||'')}"></label><datalist id="ct-ls">${[...livrosCit().keys()].map(t=>`<option value="${esc(t)}">`).join('')}</datalist><div class="row"><label>Autor<input id="ct-a" maxlength="120" value="${esc(q?q.author:(lendo?.meta||'').replace(/,\s*\d{4}\s*$/,''))}"></label><label>Página (opcional)<input id="ct-p" type="number" inputmode="numeric" min="1" max="20000" value="${q?.page||''}"></label></div><p class="status" id="ct-st" role="status"></p><div class="act"><button type="button" class="btn" data-ct="fecha">Cancelar</button><button class="btn hot">Salvar</button></div></form>`;d.showModal();$('ct-t').focus();
}
document.addEventListener('change',e=>{if(e.target.id==='ct-l'){const a=livrosCit().get(e.target.value.trim());if(a)$('ct-a').value=a}});
document.addEventListener('submit',async e=>{if(e.target.id!=='ctform')return;e.preventDefault();const id=e.target.dataset.id,b=e.target.querySelector('.hot'),st=$('ct-st'),row={body:clean($('ct-t').value).trim(),book:clean($('ct-l').value).trim(),author:clean($('ct-a').value).trim(),page:parseInt($('ct-p').value)||null};
 if(!row.body||!row.book){st.textContent='Preencha o trecho e o livro.';return}b.disabled=true;st.textContent='Salvando…';
 const {error}=id?await sb.from('quotes').update(row).eq('id',id):await sb.from('quotes').insert(row);b.disabled=false;if(error){st.textContent='Não foi possível salvar.';return}$('ctdlg').close();toast(id?'Citação atualizada.':'Citação guardada.');loadQuotes()});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-ct]');if(!b)return;const q=b.dataset.ct,id=b.dataset.id;
 if(q==='nova')citaDlg();if(q==='edita')citaDlg(S.quotes.find(x=>x.id===id));if(q==='fecha')$('ctdlg').close();
 if(q==='apaga'){if(S.armed!==id){S.armed=id;render();setTimeout(()=>{if(S.armed===id){S.armed=null;render()}},4000);return}S.armed=null;const {error}=await sb.from('quotes').delete().eq('id',id);if(error){toast('Não foi possível apagar.');return}S.quotes=S.quotes.filter(x=>x.id!==id);render();toast('Citação apagada.')}});
/* criaturas: os ovos saem dos dias de treino e estudo e dos livros publicados (ovos.js) */
let OV=null;S.cria=null;
async function loadCria(){
 if(!sb||!S.owner)return;try{const [m,r]=await Promise.all([import('./ovos.js?v=96'),sb.from('creatures').select('*').order('hatched_at')]);if(r.error)throw r.error;if(!OV)OV=m.criaOvos({S,sb,$,esc,render,toast,fmtDate,dias:evoDias,calmo:REDUCE,mudou:()=>{criaNaVila();updBell()}});S.cria=r.data||[]}catch(e){console.error(e);S.criaErro=true}
 if(view()==='criaturas')render();criaNaVila();updBell();
}
const criaPronta=()=>!!(S.owner&&OV&&S.cria&&S.rotLoaded&&EST?.pronto&&S.rdates&&S.loaded);
const criaView=()=>head('Criaturas','','<a class="btn" href="#casa">Ver na vila</a>')+(criaPronta()?OV.tela():`<p class="note">${S.criaErro?'Não foi possível carregar as criaturas.':'Carregando…'}</p>`);
function criaNaVila(){const b=$('casaCri'),n=criaPronta()?OV.total():0;if(b){const t=n?`Criaturas (${n} ${n===1?'ovo':'ovos'})`:'Criaturas';if(b.textContent!==t)b.textContent=t}if(S.cria&&OV)CASA.px?.criaturas(OV.vila());else CASA.px?.criaturas([])}

/* ---------- lendo agora: páginas, ritmo e registro diário ---------- */
S.rlog=[];
async function loadRlog(){if(!sb||!S.owner)return;const {data,error}=await sb.from('reading_log').select('*').gte('date',addDays(today(),-60)).order('date',{ascending:false});if(!error){S.rlog=data;if(view()==='livros')render()}}
const diasAte=d=>Math.round((parseD(d)-parseD(today()))/864e5);
const curta=d=>{const [,m,dd]=String(d).split('-');return dd+'/'+m};
function readingBox(){
 const L=S.wish.filter(w=>w.kind==='livro'&&w.status==='lendo');
 if(!L.length&&!S.owner)return '';
 const t=today(),ws=weekStart(t),soma=f=>S.rlog.filter(f).reduce((a,x)=>a+x.pages,0);
 const hoje=soma(x=>x.date===t),sem=soma(x=>x.date>=ws),lidos=S.posts.filter(p=>p.kind==='livro'&&String(p.date).slice(0,4)===t.slice(0,4)).length;
 const dias=new Set(S.rlog.map(x=>x.date));let seq=0,d=dias.has(t)?t:addDays(t,-1);while(dias.has(d)&&seq<400){seq++;d=addDays(d,-1)}
 const card=w=>{const img=imgUrl(w.img),p=w.pages?Math.min(100,w.current_page/w.pages*100):0,falta=Math.max(0,w.pages-w.current_page);
  let ritmo='';if(w.target&&falta){const n=diasAte(w.target);ritmo=n>0?`${Math.ceil(falta/n)} págs/dia para terminar até ${curta(w.target)}`:n===0?'A meta termina hoje!':`A meta venceu em ${curta(w.target)}`}
  else if(falta&&w.pages)ritmo=`Faltam ${falta} páginas`;
  return`<article class="rd">
   <span class="rd-c" style="--c:${SPINE[hashN(w.id)%SPINE.length]}">${img?`<img src="${img}" alt="" referrerpolicy="no-referrer">`:`<b>${esc(w.title)}</b>`}</span>
   <div class="rd-t"><b>${esc(w.title)}</b>${w.meta?`<i>${esc(w.meta)}</i>`:''}
    <div class="rd-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p)}" aria-label="Progresso da leitura"><span style="width:${p}%"></span></div>
    <div class="rd-m"><span>pág. ${w.current_page} de ${w.pages||'?'}${w.pages?` (${Math.round(p)}%)`:''}</span>${ritmo?`<span class="${w.target&&diasAte(w.target)<0?'late':''}">${ritmo}</span>`:''}</div>
    ${w.started?`<span class="rd-s">Lendo desde ${curta(w.started)}</span>`:''}
    ${S.owner?`<div class="rd-a"><button class="btn hot" data-rread="${esc(w.id)}">Registrar leitura</button><button class="btn" data-wdone="${esc(w.id)}">Terminei</button><button class="mini" data-rpause="${esc(w.id)}">Pausar</button></div>`:''}</div></article>`};
 return`<section class="reading" aria-label="Lendo agora"><div class="wish-h"><div><b>Lendo agora</b><span>${L.length?`${L.length} ${L.length===1?'livro aberto':'livros abertos'}`:'Nenhum livro aberto'}</span></div></div>
  ${S.owner?`<div class="rd-n"><div><b>${hoje}</b><span>páginas hoje</span></div><div><b>${sem}</b><span>páginas na semana</span></div><div><b>${seq}</b><span>${seq===1?'dia seguido':'dias seguidos'} lendo</span></div><div><b>${lidos}</b><span>${lidos===1?'livro lido':'livros lidos'} em ${t.slice(0,4)}</span></div></div>`:''}
  ${L.length?`<div class="rd-l">${L.map(card).join('')}</div>`:`<p class="note">Nenhum livro em leitura.</p>`}</section>`;
}
function readDlg(w,mode){
 let d=$('rdlg');if(!d){d=document.createElement('dialog');d.id='rdlg';document.body.appendChild(d)}
 const start=mode==='start';
 d.innerHTML=`<form id="rform" data-id="${esc(w.id)}" data-mode="${mode}"><h3>${start?'Começar a ler':'Registrar leitura'}</h3><p class="note">${esc(w.title)}${w.meta?' · '+esc(w.meta):''}</p>
  ${start?'':`<label>Em que página você parou?${w.pages?` (de ${w.pages})`:''}<input id="r-cur" type="number" inputmode="numeric" min="0" max="20000" required value="${w.current_page}"></label>`}
  <div class="row"><label>Total de páginas<input id="r-pages" type="number" inputmode="numeric" min="1" max="20000" required value="${w.pages||''}"></label>
  <label>Terminar até (opcional)<input id="r-target" type="date" value="${w.target||''}"></label></div>
  ${start?`<label>Já está em alguma página?<input id="r-cur" type="number" inputmode="numeric" min="0" max="20000" value="${w.current_page||0}"></label>`:''}
  <p class="status" id="rstatus"></p><div class="act"><button type="button" class="btn" data-rclose>Cancelar</button><button class="btn hot">${start?'Começar':'Salvar'}</button></div></form>`;
 d.showModal();setTimeout(()=>(start&&w.pages?$('r-target'):start?$('r-pages'):$('r-cur')).focus(),50);
}
async function readSave(f){
 const w=S.wish.find(x=>x.id===f.dataset.id);if(!w)return;const st=$('rstatus');
 const pages=Math.min(20000,Math.max(1,parseInt($('r-pages').value)||0)),cur=Math.min(pages,Math.max(0,parseInt($('r-cur').value)||0)),target=$('r-target').value||null;
 const upd={pages,current_page:cur,target};if(f.dataset.mode==='start'){upd.status='lendo';upd.started=w.started||today()}
 st.textContent='Salvando…';
 const lidas=cur-w.current_page;
 if(lidas>0){const {data,error}=await sb.from('reading_log').insert({wish_id:w.id,title:w.title,pages:lidas,date:today()}).select().single();if(!error){S.rlog.unshift(data);S.rdates?.push(data.date)}}
 const {error}=await sb.from('wishlist').update(upd).eq('id',w.id);if(error){st.textContent='Não foi possível salvar: '+error.message;return}
 Object.assign(w,upd);$('rdlg').close();render();
 if(f.dataset.mode==='start')toast('Boa leitura!');else if(cur>=pages){toast('Livro terminado! Conte o que achou.');setTimeout(()=>$('view').querySelector(`[data-wdone="${w.id}"]`)?.click(),300)}else toast(lidas>0?`+${lidas} ${lidas===1?'página':'páginas'} hoje.`:'Leitura atualizada.');
}
async function readClick(t){
 if(t.dataset.rstart){const w=S.wish.find(x=>x.id===t.dataset.rstart);if(w)readDlg(w,'start');return true}
 if(t.dataset.rread){const w=S.wish.find(x=>x.id===t.dataset.rread);if(w)readDlg(w,'read');return true}
 if(t.dataset.rclose!==undefined){$('rdlg').close();return true}
 if(t.dataset.rpause){const w=S.wish.find(x=>x.id===t.dataset.rpause);if(!w)return true;const {error}=await sb.from('wishlist').update({status:'fila'}).eq('id',w.id);if(error){toast('Não foi possível pausar.');return true}w.status='fila';render();toast('Leitura pausada. O livro voltou para o "Quero ler".');return true}
 return false;
}
document.addEventListener('submit',e=>{if(e.target.id==='rform'){e.preventDefault();e.stopImmediatePropagation();readSave(e.target)}},true);

/* ---------- Diário de bordo: movimento com propósito ---------- */
const REDUCE=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.toggle('anim',!REDUCE());
matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',()=>document.documentElement.classList.toggle('anim',!REDUCE()));
/* pílula que desliza até a aba ativa (menu de baixo e abas da Rotina) */
const PILL={};
function pill(el,key){
 if(!el)return;const cur=el.querySelector('a[aria-current=page]');let p=el.querySelector(':scope>.pill');
 if(!p){p=document.createElement('i');p.className='pill';p.setAttribute('aria-hidden','true');el.prepend(p)}
 if(!cur||!cur.offsetWidth){p.style.opacity=0;delete PILL[key];return}
 const go={x:cur.offsetLeft,y:cur.offsetTop,w:cur.offsetWidth,h:cur.offsetHeight},old=PILL[key];
 const put=o=>{p.style.transform=`translate(${o.x}px,${o.y}px)`;p.style.width=o.w+'px';p.style.height=o.h+'px'};
 if(old&&!REDUCE()){p.style.transition='none';put(old);p.getBoundingClientRect();p.style.transition=''}
 put(go);p.style.opacity=1;PILL[key]=go;
}
/* entrada ao rolar + contador: só quando a página (ou o conteúdo dela) muda */
let lastKey='',io=null;
function countUp(el){const n=+el.dataset.count;if(!n||REDUCE())return;const t0=performance.now(),D=800;
 const f=now=>{const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);el.textContent=Math.round(n*e);if(k<1)requestAnimationFrame(f)};el.textContent='0';requestAnimationFrame(f)}
function reveal(){
 io?.disconnect();const els=[...document.querySelectorAll('#view .rv, #view .title, #view .fx-card, #view .fx-kpi')];
 if(REDUCE()||!('IntersectionObserver' in window))return;
 const show=el=>{el.classList.remove('esp');el.classList.add('in');el.querySelectorAll('[data-count]').forEach(countUp);if(el.matches('[data-count]'))countUp(el)};
 io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);show(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
 const H=innerHeight;
 els.forEach(el=>{el.classList.remove('in','esp');const r=el.getBoundingClientRect();if(r.top<H*.95&&r.bottom>0)show(el);else{el.classList.add('esp');io.observe(el)}});
}
function afterRender(){
 if(view()!=='livros')E3.m?.sai();
 if(view()!=='casa')casaSai();
 pill($('tabbar'),'tab');pill(document.querySelector('#view .fx-tabs'),'rot');
 const key=view()+'|'+(S.loaded?1:0)+'|'+(S.rotLoaded?1:0);if(key!==lastKey){lastKey=key;reveal()}
}
addEventListener('resize',()=>{for(const k in PILL)delete PILL[k];pill($('tabbar'),'tab');pill(document.querySelector('#view .fx-tabs'),'rot')});
/* cartazes se reorganizam ao filtrar (animação de layout) */
function flipRec(){const m=new Map();document.querySelectorAll('#view .poster[data-pick]').forEach(el=>m.set(el.dataset.pick,el.getBoundingClientRect()));return m}
function flipPlay(before){if(REDUCE())return;document.querySelectorAll('#view .poster[data-pick]').forEach(el=>{const a=before.get(el.dataset.pick),b=el.getBoundingClientRect();
 if(a){const dx=a.left-b.left,dy=a.top-b.top;if(dx||dy)el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.22,1.2,.36,1)'})}
 else el.animate([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})})}
/* a onda da capa avança conforme a página rola */
{let pend=false;addEventListener('scroll',()=>{if(pend||REDUCE())return;pend=true;requestAnimationFrame(()=>{pend=false;const h=$('hero');if(h&&!h.hidden)h.style.setProperty('--sy',Math.min(scrollY,900))})},{passive:true})}

/* ---------- perfil do dono (#perfil) ----------
   Tabela `profile`: nome, frase, biografia, gostos, música e foto (qualquer pessoa lê, só o dono grava).
   Tabela `profile_private`: aniversário (só o dono lê e grava).
   Favoritos, conquistas e retrospectiva saem das próprias publicações. */
const PF={d:null,niver:'',carregado:false,fav:'livro',cq:-1};
try{PF.d=JSON.parse(localStorage.getItem('acervo.perfil')||'null')}catch(e){}
const PF_GOSTOS=['Leitura','Cinema','Séries','Animes','Música','Fotografia','Viagens','Mar','Jogos','Programação','Ciência','Filosofia','Corrida','Academia','Cozinhar','Café','Plantas','Bichos'];
const pfTem=()=>!!(PF.d&&(PF.d.name||PF.d.photo||PF.d.bio));
const pfFoto=()=>isStored(PF.d?.photo)?imgUrl(PF.d.photo):'';
const pfRetrato=()=>{const f=pfFoto();return f?`<img src="${f}" alt="">`:`<span aria-hidden="true">${esc((PF.d?.name?.trim()[0]||'A').toUpperCase())}</span>`};

async function loadPerfil(){
 if(!sb)return;
 const {data,error}=await sb.from('profile').select('name,title,bio,likes,music,photo').maybeSingle();
 if(error){PF.carregado=true;if(view()==='perfil')render();return}
 PF.d=data||null;PF.carregado=true;try{localStorage.setItem('acervo.perfil',JSON.stringify(PF.d))}catch(e){}
 if(view()==='perfil')render();else nav();
}
async function loadNiver(){
 if(!S.owner){PF.niver='';return}
 const {data,error}=await sb.from('profile_private').select('birthday').maybeSingle();
 if(!error){PF.niver=data?.birthday||'';if(view()==='perfil')render()}
}
/* dias até o próximo aniversário; quem nasceu em 29/02 comemora em 28/02 nos anos comuns */
function pfFaltam(nasc,h=today()){
 const [,m,d]=nasc.split('-').map(Number),[ha,hm,hd]=h.split('-').map(Number),dia=a=>new Date(a,m-1,Math.min(d,new Date(a,m,0).getDate())),hj=new Date(ha,hm-1,hd);
 let p=dia(ha);if(p<hj)p=dia(ha+1);return Math.round((p-hj)/864e5);
}
/* só aceita links conhecidos e monta o endereço do tocador oficial a partir do código da música */
function pfTocador(l){
 let u;try{u=new URL(/^https?:/i.test(l)?l:'https://'+l)}catch(e){return null}
 const h=u.hostname.replace(/^(www|m|music)\./,'');let m;
 if(h==='open.spotify.com'&&(m=u.pathname.match(/^\/(?:intl-[\w-]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/)))return{onde:'Spotify',src:`https://open.spotify.com/embed/${m[1]}/${m[2]}`,alt:m[1]==='track'?152:352};
 if(h==='youtu.be'||h==='youtube.com'){const id=h==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.match(/^\/shorts\/([\w-]+)/)?.[1];if(/^[\w-]{11}$/.test(id||''))return{onde:'YouTube',src:`https://www.youtube-nocookie.com/embed/${id}`,alt:0}}
 if(h==='deezer.com'&&(m=u.pathname.match(/^\/(?:[a-z]{2}\/)?(track|album|playlist)\/(\d+)/)))return{onde:'Deezer',src:`https://widget.deezer.com/widget/auto/${m[1]}/${m[2]}`,alt:m[1]==='track'?150:300};
 return null;
}

/* ---------- conquistas e retrospectiva ---------- */
function pfConquistas(){
 const n=k=>S.posts.filter(p=>p.kind===k).length,op=S.posts.filter(p=>(p.kind==='livro'||p.kind==='filme'||p.kind==='musica')&&String(p.body||'').trim()).length;
 return[['Primeira página','livro','Registrar o primeiro livro',n('livro'),1],['Estante cheia','livro','Registrar 25 livros',n('livro'),25],
  ['Sala escura','filme','Registrar 10 filmes ou séries',n('filme'),10],['Maratona','filme','Registrar 50 filmes ou séries',n('filme'),50],
  ['Bom olhar','foto','Publicar 10 fotos',n('foto'),10],['Mão na massa','feito','Registrar 5 feitos',n('feito'),5],
  ['Cabeça cheia','ideia','Guardar 5 ideias',n('ideia'),5],['Tenho opinião','ideia','Escrever 10 opiniões',op,10],['Boa sintonia','musica','Publicar 10 músicas ou álbuns',n('musica'),10]
 ].map(([nome,k,como,q,de])=>({nome,k,como,n:Math.min(q,de),de,ok:q>=de}));
}
const pfAutor=p=>clean(p.meta).replace(/,?\s*\d{4}\s*$/,'').replace(/[.,\s]+$/,'').trim();
/* quadros do ano: [texto de cima, destaque, texto de baixo]; o que não aconteceu não aparece */
function pfQuadros(ano){
 const l=S.posts.filter(p=>String(p.date||'').slice(0,4)===ano),q=[],de=k=>l.filter(p=>p.kind===k),um=(n,a,b)=>n===1?a:b;if(!l.length)return[];
 const B=de('livro'),F=de('filme'),P=de('foto'),X=de('feito'),I=de('ideia'),R=de('musica');
 if(B.length)q.push(['Na estante',B.length,um(B.length,'livro','livros')]);
 const A={};B.forEach(p=>{const a=pfAutor(p);if(a)A[a]=(A[a]||0)+1});const at=Object.entries(A).sort((a,b)=>b[1]-a[1])[0];if(at&&at[1]>1)q.push(['Quem mais apareceu',at[0],`${at[1]} livros`]);
 if(F.length)q.push(['Na tela',F.length,um(F.length,'filme ou série','filmes e séries')]);
 if(R.length)q.push(['No rádio',R.length,um(R.length,'música ou álbum','músicas e álbuns')]);
 if(P.length)q.push(['No mural',P.length,um(P.length,'foto','fotos')]);
 if(X.length)q.push(['Coisas feitas',X.length,X.length<3?X.map(p=>clean(p.title)).join(' e '):'para lembrar']);
 if(I.length)q.push(['Ideias guardadas',I.length,'']);
 const T=l.filter(p=>p.rating===5);if(T.length)q.push(['Nota máxima para',T.length,um(T.length,'título','títulos')]);
 return[['Meu ano até aqui',ano,`${l.length} ${um(l.length,'registro','registros')}`],...q];
}
/* em janeiro, a retrospectiva ainda é a do ano que passou */
const pfAno=()=>{const h=today(),a=h.slice(0,4),b=String(a-1);return(h.slice(5,7)==='01'&&pfQuadros(b).length)||!pfQuadros(a).length?b:a};
function pfRetro(ano,i=0){
 const q=pfQuadros(ano);if(!q[i])return;const [cima,meio,baixo]=q[i],fim=i===q.length-1,d=pfJanela();
 d.className='pf-retro r'+i%3;d.setAttribute('aria-label','Retrospectiva de '+ano);
 d.innerHTML=`<div class="pf-r"><div class="pf-pts" aria-hidden="true">${q.map((_,k)=>`<i${k<=i?' class="ja"':''}></i>`).join('')}</div><button type="button" class="pf-x" data-pf="fecha" aria-label="Fechar">×</button>
  <p aria-live="polite">${esc(cima)} <strong${String(meio).length>9?' class="longo"':''}>${esc(meio)}</strong> ${esc(baixo)}</p>
  <div class="pf-pe">${i?`<button type="button" class="btn" data-pf="retro" data-i="${i-1}" data-ano="${ano}">Voltar</button>`:'<span></span>'}<button type="button" class="btn hot" id="pf-prox" data-pf="${fim?'fecha':'retro'}" data-i="${i+1}" data-ano="${ano}">${fim?'Fechar':i?'Próximo':'Começar'}</button></div></div>`;
 if(!d.open)d.showModal();$('pf-prox').focus();
}
function pfJanela(){let d=$('pfdlg');if(!d){d=document.createElement('dialog');d.id='pfdlg';document.body.append(d);d.addEventListener('click',e=>{if(e.target===d&&d.classList.contains('pf-retro'))d.close()})}return d}

/* ---------- página ---------- */
/* capa em pixels: a vila da Casa (Mar), a nave (Espaço) ou a oficina (Steampunk); o cientista do nível mora nela e só o dono o vê */
const pfCie=e=>{const M=EVO.m,ini=e.i<0,c=ini?null:M.CIENTISTA(e.i),a=ini?0:M.LIMIAR[e.i],b=M.LIMIAR[e.i+1],pc=b===undefined?100:Math.round((e.pontos-a)/(b-a)*100);
 return`<button type="button" class="pf-cie" data-cie="${ini?'lista':e.i}" aria-label="${ini?'Ver os cientistas':`Nível ${e.i+1}, ${esc(c.nome)}. Ver curiosidades`}">${ini?M.boneco(0,'sombra'):M.poder(e.i)}<span class="pf-placa"><b>Nível ${e.i+1}</b>${ini?'Quem é?':esc(c.nome)}<i style="--p:${pc}%"></i></span></button>`};
const pfCapa=()=>`<div class="pf-capa ${isNight()?'noite':'dia'}"><div class="pf-ceu" aria-hidden="true"><i class="pf-ast"></i><i class="pf-nuv"></i><i class="pf-nuv b"></i></div><div class="pf-chao" aria-hidden="true"></div>${S.owner?`<div id="pf-cie">${evoPronta()?pfCie(evoConta(evoDias())):''}</div>`:''}</div>`;
/* uma estante só: troca entre livros, filmes e músicas com nota máxima */
function pfFavs(){
 const L=[['livro','Livros'],['filme','Filmes'],['musica','Músicas']].map(([k,t])=>[k,t,S.posts.filter(x=>x.kind===k&&x.rating===5&&imgUrl(x.img)).slice(0,5)]).filter(x=>x[2].length);
 if(!L.length)return'';const[k,,l]=L.find(x=>x[0]===PF.fav)||L[0];
 return`<div class="pf-h"><h3>Favoritos</h3>${L.length>1?`<div class="pf-seg" role="group" aria-label="Favoritos">${L.map(([q,t])=>`<button type="button" data-pf="fav" data-k="${q}" aria-pressed="${q===k}">${t}</button>`).join('')}</div>`:''}</div>
  <div class="pf-est${k==='musica'?' quad':''}">${l.map(x=>`<button type="button" data-goto="${esc(k)}:${esc(x.id)}" aria-label="${esc(x.title)}" title="${esc(x.title)}"><img src="${imgUrl(x.img)}" alt="" loading="lazy" referrerpolicy="no-referrer"></button>`).join('')}</div>`;
}
/* medalhas em fila; o texto é só o da medalha tocada (de início, a mais perto de sair) */
function pfMedalhas(){
 const cq=pfConquistas();let q=PF.cq;if(q<0){q=0;let m=-1;cq.forEach((c,i)=>{if(!c.ok&&c.n/c.de>m){m=c.n/c.de;q=i}})}const s=cq[q];
 return`<div class="pf-h"><h3>Conquistas</h3><span>${cq.filter(c=>c.ok).length} de ${cq.length}</span></div>
  <div class="pf-med">${cq.map((c,i)=>`<button type="button" class="${c.ok?'ok':''}" data-pf="cq" data-i="${i}" aria-pressed="${i===q}" aria-label="${c.nome}, ${c.ok?'conquistada':`${c.n} de ${c.de}`}" title="${c.nome}">${icon(c.k)}</button>`).join('')}</div>
  <p class="pf-dica" role="status"><b>${s.nome}</b><span>${s.como}</span><em>${s.ok?'Conquistada':`${s.n} de ${s.de}`}</em><i style="--p:${s.n/s.de*100}%"></i></p>`;
}
function perfilView(){
 const p=PF.d||{},dono=S.owner,tem=pfTem(),faixa=x=>`<section class="band pf-b" style="background:var(--band) var(--grain)">${x}</section>`;
 if(!tem&&!dono)return`<section class="band" style="background:var(--band) var(--grain)"><div class="wrap">${head('Perfil')+(PF.carregado?empty('Perfil em construção','Volte em breve.'):'')}</div></section>`;
 const n=dono&&PF.niver?pfFaltam(PF.niver):null,m=p.music&&pfTocador(p.music),ano=pfAno(),q=pfQuadros(ano),g=p.likes||[],fav=pfFavs();
 const nums=KINDS.map(k=>[k,count(k.k)]).filter(x=>x[1]),reg=q.length?S.posts.filter(x=>String(x.date||'').slice(0,4)===ano).length:0;
 return faixa(`${pfCapa()}<div class="wrap pf">
  <div class="pf-quem"><div class="pf-foto">${pfRetrato()}</div>
   <div class="pf-nome"><h2>${esc(p.name||'Seu perfil')}</h2>${p.title?`<p>${esc(p.title)}</p>`:''}${n!==null?`<p class="pf-niver">${n?`Aniversário em ${n} ${n===1?'dia':'dias'}`:'Hoje é seu aniversário'}</p>`:''}</div>
   ${dono?`<div class="pf-ac"><button type="button" class="btn" data-pf="edita">${tem?'Editar':'Montar perfil'}</button><a class="btn pf-conta" href="#conta" aria-label="Conta" title="Conta"><svg aria-hidden="true"><use href="#i-user"/></svg></a></div>`:''}
   ${nums.length?`<div class="pf-nums" role="group" aria-label="Coleções">${nums.map(([k,c])=>`<a href="#${k.v}"><b>${c}</b> ${(c===1?k.one.split(' ')[0]:k.name).toLowerCase()}</a>`).join('')}</div>`:''}</div>
  ${p.bio||g.length?`<div class="pf-sobre">${p.bio?`<p>${esc(p.bio)}</p>`:''}${g.length?`<ul aria-label="Gosto de">${g.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</div>`:''}
  <div class="pf-gr${reg||m?'':' so'}"><div class="pf-e">${fav?`<section id="pf-favs">${fav}</section>`:''}<section id="pf-meds">${pfMedalhas()}</section></div>
   ${reg||m?`<div class="pf-d">${reg?`<button type="button" class="pf-ano" data-pf="retro" data-i="0" data-ano="${ano}"><span>${dono?'Meu ':'Ano de '}${ano}</span><b>${reg}</b><span>${reg===1?'registro':'registros'}</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></i></button>`:''}
   ${m?`<iframe class="pf-tocador" src="${m.src}" title="Minha música, no ${m.onde}" style="${m.alt?`height:${m.alt}px`:'aspect-ratio:16/9'}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>`:''}</div>`:''}</div></div>`);
}

/* ---------- edição ---------- */
let pfNova=null,pfTira=false;
function pfEdita(){
 if(!S.owner){location.hash='conta';return}
 const p=PF.d||{},d=pfJanela(),g=p.likes||[],op=[...new Set([...PF_GOSTOS,...g])];pfNova=null;pfTira=false;d.className='';d.setAttribute('aria-label','Editar perfil');
 d.innerHTML=`<form id="pfform"><h3>Meu perfil</h3>
  <div class="pf-ef"><div class="pf-foto" id="pf-prev">${pfRetrato()}</div><button type="button" class="btn" data-pf="foto">Escolher foto</button><button type="button" class="btn" data-pf="tira" id="pf-tira"${p.photo?'':' hidden'}>Tirar</button><input type="file" id="pf-arq" accept="image/*" hidden></div>
  <label>Nome<input id="pf-nome" maxlength="60" required value="${esc(p.name)}" autocomplete="off"></label>
  <label>Frase ou profissão<input id="pf-tit" maxlength="80" value="${esc(p.title)}"></label>
  <label>Sobre mim<textarea id="pf-bio" maxlength="1200">${esc(p.bio)}</textarea></label>
  <fieldset class="pf-fs"><legend>Gosto de</legend><div class="kinds">${op.map(x=>`<button type="button" data-pf="gosto" aria-pressed="${g.includes(x)}">${esc(x)}</button>`).join('')}</div></fieldset>
  <label>Outros gostos, separados por vírgula<input id="pf-outros" maxlength="200"></label>
  <label>Música (link do Spotify, YouTube ou Deezer)<input id="pf-mus" maxlength="300" inputmode="url" value="${esc(p.music)}"></label>
  <label>Aniversário (só você vê)<input id="pf-niver" type="date" min="1900-01-01" max="${today()}" value="${esc(PF.niver)}"></label>
  <p class="status" id="pf-st" role="status"></p><div class="act"><button type="button" class="btn" data-pf="fecha">Cancelar</button><button class="btn hot" id="pf-ok">Salvar</button></div></form>`;
 $('pf-arq').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{pfNova=await pfCorta(f);pfTira=false;const u=URL.createObjectURL(pfNova);$('pf-prev').innerHTML=`<img src="${u}" alt="">`;$('pf-tira').hidden=false;$('pf-st').textContent=''}catch(err){$('pf-st').textContent='Não consegui abrir essa imagem. Tente outra.'}e.target.value=''};
 d.showModal();
}
/* corta em quadrado e reduz para 512 px; em foto de pé, o rosto costuma ficar mais para cima */
async function pfCorta(f){
 const b=await createImageBitmap(f),q=Math.min(b.width,b.height),c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=512;x.fillStyle='#fff';x.fillRect(0,0,512,512);x.imageSmoothingQuality='high';
 x.drawImage(b,(b.width-q)/2,(b.height-q)*.35,q,q,0,0,512,512);return await new Promise((r,n)=>c.toBlob(o=>o?r(o):n(new Error('imagem')),'image/jpeg',.88));
}
async function pfSalva(){
 const st=$('pf-st'),ok=$('pf-ok'),v=id=>clean($(id).value).trim(),mus=v('pf-mus'),nv=v('pf-niver');
 if(!v('pf-nome')){st.textContent='Escreva o seu nome.';$('pf-nome').focus();return}
 if(mus&&!pfTocador(mus)){st.textContent='Cole o link completo da música, copiado do Spotify, YouTube ou Deezer.';$('pf-mus').focus();return}
 if(nv&&(nv>today()||nv<'1900-01-01')){st.textContent='Confira a data do aniversário.';$('pf-niver').focus();return}
 const likes=[...new Set([...[...document.querySelectorAll('#pfform [data-pf=gosto][aria-pressed=true]')].map(b=>b.textContent),...v('pf-outros').split(',').map(x=>x.trim().slice(0,36)).filter(Boolean)])].slice(0,24);
 ok.disabled=true;const velha=PF.d?.photo||'';let foto=pfTira?'':velha,subiu='';
 try{
  if(pfNova){st.textContent='Enviando foto…';subiu=foto=crypto.randomUUID()+'.jpg';const {error}=await sb.storage.from('midia').upload(foto,pfNova,{contentType:'image/jpeg',cacheControl:'31536000'});if(error){subiu='';throw error}}
  st.textContent='Salvando…';const row={name:v('pf-nome'),title:v('pf-tit'),bio:v('pf-bio'),likes,music:mus,photo:foto},hora=new Date().toISOString();
  const {error}=await sb.from('profile').upsert({id:1,...row,updated_at:hora});if(error)throw error;subiu='';
  PF.d=row;try{localStorage.setItem('acervo.perfil',JSON.stringify(row))}catch(e){}
  if(velha&&velha!==foto&&isStored(velha))sb.storage.from('midia').remove([velha]);
  pfNova=null;pfTira=false;
  if(nv!==PF.niver){const r=await sb.from('profile_private').upsert({id:1,birthday:nv||null,updated_at:hora});if(r.error)throw r.error;PF.niver=nv}
  $('pfdlg').close();toast('Perfil salvo.');render();
 }catch(err){if(subiu)sb.storage.from('midia').remove([subiu]);st.textContent='Não foi possível salvar: '+(err?.message||'erro desconhecido')}
 finally{ok.disabled=false}
}
document.addEventListener('submit',e=>{if(e.target.id==='pfform'){e.preventDefault();e.stopImmediatePropagation();pfSalva()}},true);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-pf]');if(!b)return;const a=b.dataset.pf;
 if(a==='edita')pfEdita();else if(a==='fecha')$('pfdlg').close();else if(a==='retro')pfRetro(b.dataset.ano,+b.dataset.i);
 else if(a==='foto')$('pf-arq').click();else if(a==='tira'){pfNova=null;pfTira=true;$('pf-prev').innerHTML=`<span aria-hidden="true">${esc(($('pf-nome').value.trim()[0]||'A').toUpperCase())}</span>`;b.hidden=true}
 else if(a==='gosto')b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 else if(a==='cq'){PF.cq=+b.dataset.i;$('pf-meds').innerHTML=pfMedalhas();document.querySelector('#pf-meds [aria-pressed=true]').focus({preventScroll:true})}
 else if(a==='fav'){PF.fav=b.dataset.k;$('pf-favs').innerHTML=pfFavs();document.querySelector('#pf-favs [aria-pressed=true]').focus({preventScroll:true})}
});

/* ---------- boot ---------- */
porta(S.aberto);render();
if(sb){
 sb.auth.onAuthStateChange((ev,session)=>{if(ev==='SIGNED_OUT'){if(S.owner||S.aberto)saiu();return}setTimeout(()=>refreshSession(session),0)});
 sb.auth.getSession().then(({data})=>refreshSession(data.session));
}else{S.failed=true;$('astatus').textContent='Sem conexão. Tente de novo daqui a pouco.';render()}
criaSchedule();
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}

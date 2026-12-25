/* Casa do Claude em pixel art 2D. As imagens (img/casa/) saem de Projetos/Acervo/Casa em pixels (proposta)/arte/gera.py;
   aqui fica o que se mexe. O app.js diz a atividade real do Claude (estado); sem atividade, o mago passeia pela casa. */
export async function criaCasa2d({mudou,vira:pedeVira,noite:noite0=true}){
const cv=document.createElement('canvas'),el=document.createElement('p');cv.className='px-cv';cv.tabIndex=0;cv.setAttribute('role','img');el.className='px-fala';el.hidden=true;el.setAttribute('role','status');
let sec=null,roda=0,larg=640,alt=400;const c=cv.getContext('2d'),W=2160,HH=420,CX=545,CY=0,CHAO=326,A1=230,A2=134,F=Math.floor,R=Math.round,sin=Math.sin,rnd=Math.random;
const PARADO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const DAD=await fetch('img/casa/dados.json?v=90').then(r=>{if(!r.ok)throw r.status;return r.json()}),I={};
const par=['fundo','casa','frente','dentro','ilha','mago','gente','pato','galinha','vaca','ovelha','gato','pas','nuvem0','nuvem1','nuvem2','monte0','monte1','mata','astro'];
await Promise.all([...par.flatMap(n=>[n+'_n',n+'_d']),'fogo','forja','fogao'].map(n=>new Promise((ok,no)=>{const i=I[n]=new Image;i.onload=ok;i.onerror=()=>no(n);i.src='img/casa/'+n+'.png?v=90'})));
let noite=noite0,dentro=false,s=2,dpr=1,VW=640,VH=400,cam=0,alvo=null,solto=0,t=0,troca=null,vel=0;
const im=n=>I[n+(noite?'_n':'_d')],lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const chao=x=>{const p=DAD.pg;for(let i=1;i<p.length;i++)if(x<=p[i][0]){const[a,b]=p[i-1],[d,e]=p[i];return R(b+(e-b)*(x-a)/(d-a))}return p.at(-1)[1]};
const ret=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(R(x),R(y),w,h)};
let OFF=34,offV=34;const offAlvo=()=>VH<350&&dentro&&m.y<200?Math.max(34,HH-VH-30):lim(HH-VH-4,34,56); // em tela baixa, a câmera sobe com o mago
function mede(){dpr=devicePixelRatio||1;if(!sec)return;larg=sec.clientWidth;alt=sec.clientHeight;if(!larg||!alt)return;const w=larg*dpr,h=alt*dpr;s=Math.max(1,F(h/395+.6));VW=Math.ceil(w/s);VH=Math.ceil(h/s);OFF=R(offAlvo());cv.width=VW;cv.height=VH;cv.style.width=VW*s/dpr+'px';cv.style.height=VH*s/dpr+'px';cam=lim(cam,0,Math.max(0,W-VW))}
/* ---------- céu ---------- */
const CEU={n:['#12142e','#171a3c','#1d214c','#252a5e','#303470','#424083','#5a4c92','#77599a'],d:['#5fa6d8','#70b1dd','#83bde2','#98c9e6','#aed5e8','#c5e0e6','#dbe8df','#efe9cf']};
const EST=Array.from({length:150},()=>[rnd(),rnd()*.72,rnd()*6.3,rnd()<.12?2:1]),NUV=[[0,40,.05,2],[330,90,.08,0],[620,26,.04,1],[900,70,.06,2],[1180,112,.09,1],[1400,48,.05,0]];
function ceu(){
 const k=CEU[noite?'n':'d'],hor=VH-140,b=hor/k.length;k.forEach((q,i)=>ret(0,F(i*b),VW,i<k.length-1?Math.ceil(b)+1:VH,q));
 for(let i=1;i<k.length;i++){c.fillStyle=k[i];for(let x=0;x<VW;x+=16){const h=F((sin((x+cam*.05)*.02+i*2)+sin((x+cam*.05)*.051+i))*4);if(h>0)c.fillRect(x,F(i*b)-h,16,h)}}
 if(noite){for(const[x,y,f,g]of EST){const l=sin(t*1.6+f);if(l<-.75)continue;const X=F(x*VW),Y=F(y*hor);ret(X,Y,1,1,l>.5?'#fff3cf':'#a9b0e8');if(g>1&&l>.2){ret(X-1,Y,3,1,'#fff3cf');ret(X,Y-1,1,3,'#fff3cf')}}
  const e=t%17;if(e<.7){const X=VW*.8-e*260,Y=20+e*110;for(let i=0;i<14;i++)ret(X+i*2,Y-i,2,1,i<5?'#fff3cf':'#8a90d8')}}
 c.drawImage(im('astro'),R(VW*.8-38-cam*.02),VW<420?70:28);
 for(const[x,y,v,n]of NUV){const g=im('nuvem'+n),L=1700;c.drawImage(g,R(((x+t*v*60*.6-cam*.12)%L+L)%L-220),R(y+VH-400))}
 for(const[n,k,y]of[['monte0',.16,-8],['monte1',.3,18],['mata',.48,34]]){const g=im(n),X=-R(cam*k)%1440;for(let x=X;x<VW;x+=1440)c.drawImage(g,x,VH-300-60+y)}
}
/* ---------- partículas em quadradinhos ---------- */
let P=[];const poe=o=>{if(P.length<260)P.push(o)};
const CHAM=[[806,12,1],[1236,146,1.4],[1412,112,1],[454,194,.7],[216,184,.7]];
function nasce(dt){
 for(const[x,y,q]of CHAM)if(rnd()<dt*5*q)poe({t:'fumo',x:x+rnd()*6-3,y,vx:3+rnd()*4,vy:-13-rnd()*6,v:0,m:3+rnd()*1.6});
 if(rnd()<dt*4)poe({t:'folha',x:cam+rnd()*VW,y:150+rnd()*120,vx:-8-rnd()*8,vy:14+rnd()*8,v:0,m:9,k:['#d97a34','#e8b445','#b8433f'][F(rnd()*3)]});
 if(noite&&rnd()<dt*5)poe({t:'vaga',x:cam+rnd()*VW,y:270+rnd()*60,vx:rnd()*8-4,vy:rnd()*6-3,v:0,m:5,f:rnd()*6});
 if(rnd()<dt*9)poe({t:'faisca',x:1170+rnd()*18,y:306,vx:rnd()*10-5,vy:-22-rnd()*20,v:0,m:.9});
 for(let i=0;i<3;i++)poe({t:'agua',x:986+(rnd()*4-2),y:246,vx:rnd()*44-22,vy:-26-rnd()*10,v:0,m:1.1,g:110,ate:318});
 if(rnd()<dt*30)poe({t:'agua',x:379+rnd()*5,y:R(158+ilhaY()),vx:0,vy:40,v:0,m:2.6,g:60,ate:330});
 if(dentro){if(rnd()<dt*6)poe({t:'bolha',x:586+rnd()*22,y:284,vx:0,vy:-12-rnd()*8,v:0,m:1.1,d:1});if(rnd()<dt*7)poe({t:'faisca',x:714+rnd()*18,y:312,vx:rnd()*6-3,vy:-16-rnd()*10,v:0,m:.7,d:1});if(rnd()<dt*2)poe({t:'fumo',x:856+rnd()*6,y:284,vx:2,vy:-9,v:0,m:1.3,d:1})}
}
function pinta(dt,d1){
 for(const p of P){if(!!p.d!==d1)continue;const k=p.v/p.m,x=p.x-cam,y=p.y+VH-HH+OFF;if(p.d&&!dentro)continue;
  if(p.t==='fumo'){const r=p.d?[2,3,2,1][F(k*4)]:[4,7,9,7,4][F(k*5)],A=noite?['#8a8fc0','#5f649a']:['#fbfaf2','#c9d3dc'];ret(x-r/2,y-r/2+1,r,r,A[1]);ret(x-r/2,y-r/2,Math.max(1,r-2),Math.max(1,r-2),A[0])}
  else if(p.t==='folha')ret(x+sin(p.v*3+p.x)*4,y,F(p.v*5)%2?2:3,F(p.v*5)%2?2:1,p.k);
  else if(p.t==='vaga'){if(sin(p.v*3+p.f)>-.2){ret(x-1,y,3,1,'#9fd06a');ret(x,y-1,1,3,'#9fd06a');ret(x,y,1,1,'#f6ffb0')}}
  else if(p.t==='faisca')ret(x,y,k<.5?2:1,k<.5?2:1,k<.4?'#ffe48a':'#ff8a2e');
  else if(p.t==='agua')ret(x,y,1,2,noite?'#9fc0ff':'#e6f7ff');
  else if(p.t==='bolha'){const r=k<.5?3:2;ret(x,y,r,r,'#8ff0de');ret(x,y,1,1,'#fff')}
  else if(p.t==='luz')ret(x,y,2,2,p.k)}
}
const anda=dt=>{for(const p of P){p.v+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g)p.vy+=p.g*dt;if(p.ate&&p.y>p.ate)p.v=9e9;if(p.t==='folha'&&p.y>chao(p.x)+4)p.v=9e9}P=P.filter(p=>p.v<p.m)};
/* ---------- gente ---------- */
const NOMES=Object.keys(DAD.gente),VAGA={bigorna:[1206,14],jacira:[366,16],fuba:[1378,34],lia:[1540,46],nana:[1718,34],odete:[1080,18],ze:[2060,40],filo:[1822,26],tonico:[1892,14],bento:[178,24],iris:[122,60],aurelio:[976,16]};
const GEN=NOMES.map((n,i)=>({n,i,x:VAGA[n][0],x0:VAGA[n][0],r:VAGA[n][1],lado:rnd()<.5?1:-1,v:0,ate:rnd()*4,f:0,y:0,k:0}));
const ilhaY=()=>PARADO?14:14+R(sin(t*.7)*4),ILX=215;
const quadro=(g,i,l,x,y,lado,sw=120,sh=112)=>{x=R(x);y=R(y);if(lado<0){c.save();c.translate(x,0);c.scale(-1,1);c.drawImage(g,i*sw,l*sh,sw,sh,-58,y-106,sw,sh);c.restore()}else c.drawImage(g,i*sw,l*sh,sw,sh,x-58,y-106,sw,sh)};
function vive(g,dt){
 if(fala?.g===g){g.v=0;g.f=0}else if((g.ate-=dt)<0){g.v=g.v?0:(g.x>g.x0+g.r*.6?-1:g.x<g.x0-g.r*.6?1:rnd()<.5?1:-1);g.ate=g.v?1.5+rnd()*2.5:2+rnd()*5;if(g.v)g.lado=g.v}
 g.x+=g.v*15*dt;if(Math.abs(g.x-g.x0)>g.r){g.x=g.x0+Math.sign(g.x-g.x0)*g.r;g.v=0;g.f=0;g.ate=2}g.f+=dt;
 g.y=g.n==='iris'?ilhaY()+107:g.n==='bento'?330:chao(g.x)+3;g.X=g.n==='iris'?g.x+ILX:g.x;
}
const BI=[['pato',90,350,28,22,34,6],['pato',300,352,28,22,18,5],['galinha',1812,338,26,26,26,7],['galinha',1866,338,26,26,20,8],['galinha',1790,338,26,26,14,7],['ovelha',1990,293,36,30,16,5],['ovelha',2100,290,36,30,14,5],['vaca',1934,328,58,40,3,3],['gato',874,185,22,26,0,0]].map((b,i)=>({n:b[0],x:b[1],x0:b[1],y:b[2],w:b[3],h:b[4],r:b[5],vel:b[6],lado:1,f:i*1.7}));
function bicho(b,dt){b.f+=dt;const mexe=b.r&&sin(b.f*.5)>-.2;if(mexe)b.x+=b.lado*b.vel*dt;if(Math.abs(b.x-b.x0)>b.r)b.lado=-Math.sign(b.x-b.x0);
 const q=F(b.f*1.3)%4===3?1:0,x=R(b.x-cam),y=(b.n==='pato'||b.n==='gato'?b.y+(b.n==='pato'?R(sin(t*2+b.x0)):0):chao(b.x)+3)+VH-HH+OFF;c.save();c.translate(x,0);if(b.lado<0)c.scale(-1,1);c.drawImage(im(b.n),q*b.w,0,b.w,b.h,-b.w/2,y-b.h+2,b.w,b.h);c.restore()}
/* criaturas que nasceram dos ovos (ovos.js): ficam pela vila; tocar em uma faz festa e mostra o nome */
let CR=[],crS='';const FO={},CRX=[935,500,1010,1130,1268,1455,1560,1692,1782,1880,440,1985];
function poeCr(L){const k=JSON.stringify(L);if(k===crS)return;crS=k;if(fala?.g?.cr){fala=null;el.hidden=true}for(const n of['bichinhos','raros'])if(!FO[n]&&L.some(b=>(b.raro?'raros':'bichinhos')===n)){FO[n]=new Image;FO[n].src='img/ovos/'+n+'.png?v=90'}
 CR=L.map((b,i)=>({...b,cr:1,alt:46,x:CRX[i],x0:CRX[i],r:16,lado:i%2?1:-1,f:i*1.37,fe:0}))}
function criatura(b,dt){b.f+=dt;b.fe=Math.max(0,b.fe-dt);const anda=!b.fe&&fala?.g!==b&&!PARADO&&sin(b.f*.45)>.35;if(anda)b.x+=b.lado*9*dt;if(Math.abs(b.x-b.x0)>b.r)b.lado=-Math.sign(b.x-b.x0);
 b.X=b.x;b.y=chao(b.x)+4;const g=FO[b.raro?'raros':'bichinhos'];if(!g?.complete||!g.naturalWidth)return;const q=b.fe?3:b.f%3.7<.16?2:F(b.f*1.6)%2,x=R(b.x-cam),y=R(b.y+VH-HH+OFF-(b.fe?Math.abs(sin(b.f*9))*6:anda?Math.abs(sin(b.f*7))*3:0));
 if(x<-40||x>VW+40)return;c.save();if(noite)c.filter='brightness(.82) saturate(.9)';c.translate(x,0);if(b.lado<0)c.scale(-1,1);c.drawImage(g,q*64,b.l*64,64,64,-32,y-60,64,64);c.restore()}
/* ---------- o mago ---------- */
/* Cada lugar: [texto, x, andar, primeiro quadro, lado, balão, altura]. O primeiro grupo é a atividade real do Claude; o segundo, o tempo livre. */
const DENTRO={recebendo:['',730,0,12,1],pensando:['',746,0,26,1,'…'],lendo:['',688,0,10,-1],pesquisando:['',806,0,16,-1],escrevendo:['',744,1,16,1],executando:['',712,2,14,1],testando:['',596,1,16,1],esperando:['',746,0,26,1,'!'],pronto:['',672,1,22,1,'v'],
 poltrona:['Cochilando na poltrona',769,0,24,-1,'z',12],livro:['Lendo um livro',688,0,10,-1],lareira:['Se esquentando na lareira',746,0,26,-1],globo:['Girando o globo',806,0,16,-1],pocao:['Preparando uma poção',574,0,18,1],cha:['Fazendo chá na cozinha',886,0,18,-1],notas:['Anotando ideias',744,1,16,1],bola:['Olhando a bola de cristal',596,1,16,1],danca:['Dançando no quarto',672,1,22,1],oficina:['Martelando na oficina',712,2,14,1]};
const FORA={recebendo:['',756,0,12,1],esperando:['',902,0,26,1,'!'],pronto:['',734,3,22,1,'v'],trabalho:['',734,3,26,1,'…'],varanda:['Observando da varanda',734,3,0,1],poco:['Tirando água do poço',532,0,16,-1],fonte:['Passeando pela vila',850,0,0,1]};
const LIVRE={d:['poltrona','livro','lareira','globo','pocao','cha','notas','bola','danca','oficina'],f:['varanda','poco','fonte']};
let real='descansando';const livre=()=>real==='descansando',doReal=()=>dentro?real:FORA[real]?real:'trabalho';
const m={x:769,y:CHAO,an:0,lado:-1,qual:'poltrona',rota:[],ate:7,f:0,anda:0};
const andar=n=>[CHAO,A1,A2][n];
function lugar(k){const L=(dentro?DENTRO:FORA)[k],meio=dentro&&m.rota[0]?.[1]!==undefined&&m.rota[0][1]!==m.an?m.rota[0]:null;m.qual=k;m.rota=[];
 if(!dentro){if(L[2]===3||m.an===3){m.x=L[1];m.an=L[2];m.y=L[2]===3?A1:chao(m.x)+2}else m.rota=[[L[1],0]];return}
 let a=m.an;if(meio){m.rota=[meio];a=meio[1]}while(a!==L[2]){const d=L[2]>a?1:-1,x=Math.min(a,a+d)===0?816:650;m.rota.push([x,a],[x,a+d]);a+=d}m.rota.push([L[1],L[2]])}
function mago(dt){
 m.f+=dt;const T=dentro?DENTRO:FORA,L=T[m.qual];
 if(m.rota.length){const[x,a]=m.rota[0];if(a!==m.an){m.anda=2;const y=andar(a),d=Math.sign(y-m.y);m.y+=d*(livre()?34:62)*dt;if((y-m.y)*d<=0){m.y=y;m.an=a;m.rota.shift()}}
  else{const d=Math.sign(x-m.x);if(Math.abs(x-m.x)<2.4){m.x=x;m.rota.shift();if(!m.rota.length){m.f=0;m.ate=6+rnd()*5}}else{m.anda=1;m.lado=d;m.x+=d*(livre()?36:66)*dt;m.y=dentro?andar(m.an):chao(m.x)+2}}}
 else{m.anda=0;m.lado=L[4];if(livre()&&(m.ate-=dt)<0&&!fala){const k=LIVRE[dentro?'d':'f'].filter(q=>q!==m.qual);lugar(k[F(rnd()*k.length)]);m.ate=6+rnd()*5}}
 if(dito!==m.qual){dito=m.qual;mudou?.()}}
let dito='';
const BAL={'z':['####','..#.','.#..','####'],'!':['.##.','.##.','....','.##.'],'…':['....','....','....','#.##'],'v':['...#','..##','#.#.','.#..']};
function balao(x,y,k){ret(x-6,y-1,13,11,'#1a1020');ret(x-7,y,15,9,'#1a1020');ret(x-6,y,13,9,'#fff6dc');ret(x-1,y+9,3,2,'#fff6dc');BAL[k].forEach((l,j)=>[...l].forEach((p,i)=>{if(p==='#')ret(x-3+i*2-(i>1?1:0),y+1+j*2-(j>2?1:0),2,2,k==='!'?'#b8433f':k==='v'?'#3d7a4c':'#34427e')}))}
function pintaMago(){
 const L=(dentro?DENTRO:FORA)[m.qual],q=m.anda===2?20+F(t*5)%2:m.anda?4+F(t*9)%6:L[3]?L[3]+F(t*(L[3]===14?3:1.6))%2:F(t*3)%4,alto=!m.anda&&L[6]||0,y=m.y+VH-HH+OFF-alto;
 quadro(dentro?I.mago_d:im('mago'),q,0,m.x-cam,y,m.lado);if(!m.anda&&L[5]&&(L[5]!=='z'||t%2<1.4))balao(R(m.x-cam),R(y-94),L[5]);
 if(!m.anda&&(m.qual==='executando'||m.qual==='oficina')&&F(t*3)%2&&rnd()<.4)poe({t:'faisca',x:738+rnd()*4,y:98,vx:rnd()*60-30,vy:-30*rnd()-10,v:0,m:.4,g:120,d:1});
 if(!m.anda&&dentro&&(m.qual==='pronto'||m.qual==='danca')&&rnd()<.3)poe({t:'luz',x:m.x+rnd()*50-25,y:m.y-84,vx:rnd()*20-10,vy:10+rnd()*20,v:0,m:1.6,g:30,d:1,k:['#e8b445','#d8709c','#58d8c8','#b48ce0'][F(rnd()*4)]})}
/* ---------- cena ---------- */
function casaPinta(d){const oy=VH-HH+OFF;c.drawImage(im(d?'dentro':'casa'),CX-cam,CY+oy);if(!d)return;const f=F(t*9);
 c.drawImage(I.fogo,f%6*26,0,26,24,710-cam,297+oy,26,24);
 const p=F(t*3)%4;[[765,185],[765,189],[765,193],[765,197]].forEach(([x,y],i)=>i<=p&&ret(x-cam+(i%2)*2,y+oy,5+(i*5)%11,1,['#7ff0de','#ffb46a','#fff3cf','#7ff0de'][i]));
 const g=F(t*2)%4;ret(613-cam+g,198+oy,2,2,'#eafffb');ret(619-cam-g,204+oy,1,1,'#eafffb')}
function cena(dt){
 const oy=VH-HH+OFF;ceu();c.drawImage(im('ilha'),ILX-cam,ilhaY()+oy);
 c.drawImage(im('fundo'),-cam,oy);for(let i=0;i<26;i++){const x=60+H(i)*262,q=(t*(.3+H(i+9)*.4)+H(i+3)*5)%2;if(q<1)ret(x+q*8-cam,348+F(H(i+5)*26)+oy,3+F(H(i)*7),1,noite?'#7f9cf0':'#d3effa')}
 c.drawImage(I.forja,F(t*9)%6*22,0,22,18,1168-cam,305+oy,22,18);
 c.drawImage(im('pas'),F(t*4)%8*132,0,132,132,2052-66-cam,186-66+oy,132,132);
 if(troca){troca.k+=dt*1.6;casaPinta(!dentro);c.save();c.beginPath();for(let y=0;y<340;y+=12)for(let x=0;x<380;x+=12)if(H(x*3+y*7)*.6+(1-y/340)*.4<troca.k)c.rect(CX+x-cam,CY+y+oy,12,12);c.clip();casaPinta(dentro);c.restore();if(troca.k>=1.05)troca=null}else casaPinta(dentro);
 if(dentro)pintaMago(),pinta(dt,true);else if(m.an===3){c.save();c.beginPath();c.rect(0,0,VW,217+oy);c.clip();pintaMago();c.restore()}
 for(const b of BI)bicho(b,dt);
 for(const b of CR)criatura(b,dt);
 for(const g of GEN){vive(g,dt);quadro(im('gente'),g.v?4+F(g.f*7)%6:F(g.f*2.4+g.i)%4,g.i,g.X-cam,g.y+oy,g.lado)}
 if(!dentro&&m.an!==3)pintaMago();
 c.drawImage(im('frente'),-cam,oy);pinta(dt,false)
}
const H=n=>{const v=sin(n*127.1+3.7)*43758.5453;return v-F(v)};
/* ---------- conversa ---------- */
let fala=null;
function diz(g){const D=DAD.gente[g.n];fala={g,ate:t+5.5};el.innerHTML='<b></b><span></span>';el.firstChild.textContent=D.nome+', '+D.quem.toLowerCase();el.lastChild.textContent=D.ola[g.k++%D.ola.length];el.hidden=false;g.lado=1}
function poeFala(){if(!fala)return;if(t>fala.ate){fala=null;el.hidden=true;return}const g=fala.g,e=s/dpr,x=(g.X-cam)*e,y=(g.y-(g.alt||84)+VH-HH+OFF)*e,w=el.offsetWidth,X=lim(x-w/2,10,larg-w-10);if(x<-20||x>larg+20){fala=null;el.hidden=true;return}el.style.setProperty('--r',lim(x-X,16,w-16)+'px');el.style.transform=`translate(${R(X)}px,${R(Math.max(8,y-el.offsetHeight-14))}px)`}
/* ---------- câmera e toque ---------- */
const PONTOS=[['livro',652,692,0],['lareira',696,746,0],['poltrona',752,788,0],['globo',788,812,0],['pocao',568,632,0],['cha',836,908,0],['notas',750,804,1],['bola',566,634,1],['danca',664,744,1],['oficina',676,800,2]];
function toca(px,py){const b=cv.getBoundingClientRect();px-=b.left;py-=b.top;const x=cam+px*dpr/s,y=py*dpr/s-(VH-HH+OFF),g=GEN.find(g=>Math.abs(g.X-x)<20&&y<g.y+4&&y>g.y-78);if(g)return()=>diz(g);const q=CR.find(b=>Math.abs(b.X-x)<20&&y<b.y+4&&y>b.y-50);if(q)return()=>{q.fe=1.8;fala={g:q,ate:t+3.5};el.innerHTML='<b></b><span></span>';el.firstChild.textContent=q.nome;el.lastChild.textContent=q.quem;el.hidden=false;for(let i=0;i<14;i++)poe({t:'luz',x:q.x+rnd()*30-15,y:q.y-20-rnd()*20,vx:rnd()*50-25,vy:-20-rnd()*30,v:0,m:1.1,g:70,k:['#e8b445','#d8709c','#58d8c8'][i%3]})};
 if(dentro){const a=y>238&&y<334?0:y>142&&y<=238?1:y>46&&y<=142?2:-1,p=PONTOS.find(p=>p[3]===a&&x>=p[1]&&x<=p[2]);if(p&&livre())return()=>{lugar(p[0]);m.ate=9}}
 else if(x>566&&x<916&&y>36&&y<332)return()=>pedeVira?.()}
const vai=x=>{alvo=lim(x-VW/2,0,Math.max(0,W-VW));solto=t+9};
function poeDentro(d,seco){if(dentro===d&&!seco)return;dentro=d;troca=seco?null:{k:0};fala=null;el.hidden=true;P=P.filter(p=>!p.d);
 if(d)Object.assign(m,{x:769,y:CHAO,an:0,rota:[],qual:'poltrona',ate:5});else Object.assign(m,{x:734,y:A1,an:3,rota:[],qual:'varanda',ate:6});m.anda=0;if(!livre())lugar(doReal());
 if(seco)offV=OFF=R(offAlvo()),cam=lim((VW<400?m.x:738)-VW/2,0,Math.max(0,W-VW));else vai(VW<400?m.x:738)}
const longe=()=>(alvo??cam)+VW/2>1000;
let pega=null;cv.onpointerdown=e=>{pega={x:e.clientX,c:cam,m:0,u:e.clientX,q:performance.now()};vel=0;alvo=null;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!pega){cv.classList.toggle('mao',!!toca(e.clientX,e.clientY));return}const d=e.clientX-pega.x;if(Math.abs(d)>5)pega.m=1,cv.classList.add('pega');if(pega.m){cam=lim(pega.c-d*dpr/s,0,Math.max(0,W-VW));const q=performance.now();vel=-(e.clientX-pega.u)*dpr/s/Math.max(8,q-pega.q)*1000;pega.u=e.clientX;pega.q=q;solto=t+9}};
cv.onpointerup=e=>{if(pega&&!pega.m)toca(e.clientX,e.clientY)?.();if(pega&&performance.now()-pega.q>90)vel=0;pega=null;cv.classList.remove('pega');mudou?.()};cv.onpointercancel=()=>{pega=null;cv.classList.remove('pega')};
cv.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();vai((alvo??cam)+VW/2+d*120);mudou?.()}};
const olho=new ResizeObserver(()=>{const x=cam+VW/2;mede();cam=lim(x-VW/2,0,Math.max(0,W-VW))});
let ant=performance.now();function passo(q){if(!sec?.isConnected){sai();return}const dt=Math.min(.05,(q-ant)/1000);ant=q;quadroUm(dt);roda=requestAnimationFrame(passo)}
function quadroUm(dt){t+=dt;if(alvo!=null){cam+=(alvo-cam)*Math.min(1,dt*3.2);if(Math.abs(alvo-cam)<.6)cam=alvo,alvo=null}else if(!pega&&Math.abs(vel)>4){cam=lim(cam+vel*dt,0,Math.max(0,W-VW));vel*=Math.exp(-dt*4)}else if(!pega&&t>solto&&VW<400){const d=lim(m.x-VW/2,0,W-VW)-cam;if(Math.abs(d)>26)cam+=(d-Math.sign(d)*26)*Math.min(1,dt*2)}
 offV+=(offAlvo()-offV)*Math.min(1,dt*3);OFF=R(offV);const g=cam;cam=R(cam);mago(dt);if(!PARADO)nasce(dt);anda(dt);cena(dt);poeFala();cam=g}
function sai(){cancelAnimationFrame(roda);roda=0;olho.disconnect();sec=null;fala=null;el.hidden=true;cv.remove();el.remove()}
return{
 entra(q,d){if(sec===q&&roda)return;sai();sec=q;q.prepend(cv);q.append(el);q.classList.add('on');mede();poeDentro(d,true);olho.observe(q);ant=performance.now();roda=requestAnimationFrame(passo)},
 sai,dentro:d=>poeDentro(d),
 estado(a){if(a===real)return;real=a;if(livre())m.ate=1.5;else lugar(doReal())},
 oque:()=>(dentro?DENTRO:FORA)[m.qual]?.[0]||'',
 rotulo:t=>{if(cv.getAttribute('aria-label')!==t)cv.setAttribute('aria-label',t)},
 criaturas:poeCr,vila(){vai(longe()?738:1290)},longe,noite(n){noite=n},
 teste:{roda(n,dt=.04){for(let i=0;i<n;i++)quadroUm(dt)},m,GEN,diz,lugar,get cam(){return cam},get vis(){return[VW,VH,s,OFF]}}
};
}

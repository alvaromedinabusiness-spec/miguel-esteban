// Juego: álbum de lugares, repartos contrarreloj, sonido de la ciudad y ajustes de móvil. Se apoya en window.M_.
(()=>{
const espera=()=>window.M_?arranca():setTimeout(espera,60);espera();
function arranca(){
const {P,CIU,S,C,T,coche,bici,ocup,R}=M_,$=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e},toc=matchMedia('(pointer:coarse)').matches;
const lee=()=>{try{return JSON.parse(localStorage.getItem('miguelesteban')||'{}')}catch{return{}}},D=Object.assign({al:{},pu:0,re:0,son:1},lee()),guarda=()=>{try{localStorage.setItem('miguelesteban',JSON.stringify(D))}catch{}};
// ---------- estilo y botones ----------
document.head.append($('style','',`
:root{--sa:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);--sl:env(safe-area-inset-left,0px);--sr:env(safe-area-inset-right,0px)}
#t{display:none}#c{display:none}
#v{top:calc(12px + var(--sa));right:calc(12px + var(--sr));background:none;padding:0;align-items:flex-end}
#v>button,#v #lu button{background:rgba(18,22,28,.66)}#v>button{min-height:44px;padding:10px 14px;border-radius:12px}
#v.ce>*:not(#bMenu){display:none!important}#bMenu{font-weight:600}
#h{bottom:calc(12px + var(--sb))}#h.no{display:none}body:has(#v:not(.ce)) #j{display:none}
#h button{min-height:40px}
#lu{max-height:min(52vh,420px)}
#j{left:calc(24px + var(--sl));bottom:calc(34px + var(--sb))}
#vel{bottom:calc(40px + var(--sb));right:calc(20px + var(--sr))}
#gm,#v,#h{display:none!important}
#gm{position:fixed;left:calc(12px + var(--sl));top:calc(12px + var(--sa));display:flex;gap:8px;align-items:center;max-width:62vw;flex-wrap:wrap}
#gm button,#gm .m{font:inherit;color:#fff;background:rgba(18,22,28,.66);border:0;border-radius:12px;padding:10px 14px;min-height:44px;cursor:pointer;font-weight:600}
#gm .m{display:flex;align-items:center;gap:10px;font-variant-numeric:tabular-nums}#gm .m[hidden]{display:none}#gm svg{width:24px;height:24px;flex:none}
#av{position:fixed;left:50%;top:calc(74px + var(--sa));transform:translateX(-50%);background:rgba(20,16,13,.86);color:#f3e7d3;border-radius:14px;padding:12px 18px;text-align:center;max-width:78vw;transition:opacity .35s;pointer-events:none;opacity:0;font-weight:600}@media(max-aspect-ratio:1/1){#av{top:calc(238px + var(--sa))}}
#av small{display:block;font-weight:400;opacity:.85}
#al{position:fixed;inset:0;background:rgba(20,16,13,.97);color:#f3e7d3;overflow:auto;padding:calc(18px + var(--sa)) calc(18px + var(--sr)) calc(24px + var(--sb)) calc(18px + var(--sl));z-index:8;touch-action:pan-y}#al[hidden]{display:none}
#al>div{max-width:760px;margin:auto}#al h1{font-size:23px;margin:4px 0 4px}#al .ar{position:sticky;top:0;z-index:2;margin:0 0 8px}#al h2{font-size:17px;margin:24px 0 6px}#al p{margin:6px 0;line-height:1.5;opacity:.92}
#al .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;margin-top:12px}
#al .g div{border-radius:12px;padding:12px 14px;background:rgba(255,255,255,.07);color:rgba(255,255,255,.66)}#al .g .si{background:#f58a1f;color:#1b1206;font-weight:600}
#al .g div{cursor:pointer}#al .op{display:flex;gap:8px}#al .op button{flex:1;margin:10px 0 0;padding:8px 6px;background:#14100d;color:#f3e7d3}
#al .g small{display:block;font-weight:400;font-size:13px}#al button{font:inherit;font-weight:600;color:#16202a;background:#fff;border:0;border-radius:12px;min-height:44px;padding:10px 18px;margin:8px 8px 0 0;cursor:pointer}
@media(max-width:700px){#t,#v{top:calc(12px + var(--sa))}#h{gap:6px;padding:8px}#h input{width:22vw}}
`));
const v=document.getElementById('v'),bM=$('button','','Menú');bM.id='bMenu';v.prepend(bM);const menu=a=>{v.classList.toggle('ce',!a);document.getElementById('h').classList.toggle('no',!a);bM.textContent=a?'Cerrar':'Menú';bM.ariaExpanded=a};bM.onclick=()=>menu(v.classList.contains('ce'));menu(false);
v.addEventListener('click',e=>{if(e.target.id!='bMenu'&&e.target.id!='ir'&&e.target.tagName=='BUTTON'&&e.target.id!='bCa')menu(false)});
const bS=$('button','',''),pS=()=>bS.textContent=D.son?'Quitar el sonido':'Poner el sonido';pS();const bA=$('button','','Créditos y privacidad');v.append(bS,bA);
const gm=$('div'),bAl=$('button','',''),bRe=$('button','','Reparto'),mi=$('div','m','<svg viewBox="0 0 24 24"><path d="M12 2l7 18-7-4-7 4z" fill="#ffc45a"/></svg><span></span>');gm.id='gm';mi.hidden=true;gm.append(bAl,bRe,mi);document.body.append(gm);
const av=$('div');av.id='av';av.setAttribute('role','status');document.body.append(av);let tA=0,uA=-1e9;const avisa=(a,b='',s=4)=>{const f=uA+1700-performance.now();if(f>0){const m0=window.MODO?.mis?.()?.m;setTimeout(()=>{const m1=window.MODO?.mis?.()?.m;if(!m1||!m0||m1==m0)avisa(a,b,s)},f+20);return}uA=performance.now();av.innerHTML=a+(b?`<small>${b}</small>`:'');av.style.opacity=1;clearTimeout(tA);tA=setTimeout(()=>av.style.opacity=0,s*1000)};
// ---------- álbum ----------
const LU=[['Plaza del Ayuntamiento',12.6,9.6,12,-14],...window.SITIOS.filter(s=>!/césped/.test(s[0]))];
const cuenta=()=>LU.filter(l=>D.al[l[0]]).length,pinta=()=>bAl.textContent=`Álbum ${cuenta()}/${LU.length}`;pinta();
const al=$('div');al.id='al';al.hidden=true;document.body.append(al);
const abre=h=>{al.innerHTML='<div><button data-x class="ar">Volver al juego</button>'+h+'</div>';al.hidden=false;al.scrollTop=0;suelta()},cierra=()=>{al.hidden=true};al.onclick=e=>{const t=e.target.closest('[data-l],[data-va],[data-gu]');if(t){const d=t.dataset;if(d.va!=null){const l=LU[d.va];cierra();MODO.ve(l.slice(1),l[0])}else if(d.gu!=null){const l=LU[d.gu];cierra();MODO.guia([l[1],l[2]],l[0])}else{al.querySelectorAll('.op').forEach(q=>q.remove());const o=$('span','op',`<button data-va="${d.l}">Ir allí</button><button data-gu="${d.l}">Guiarme</button>`);t.append(o);o.scrollIntoView({block:'nearest'})}return}if(e.target.dataset.x!=null){cierra();return}if(e.target.dataset.b!=null){if(!e.target.dataset.s){e.target.dataset.s=1;e.target.textContent='Pulsa otra vez para borrar';return}D.al={};D.mi={};D.pu=D.re=0;guarda();setTimeout(()=>location.reload(),120)}};
const suelta=()=>{for(const k in M_.T0)M_.T0[k]=0};
bAl.onclick=()=>abre(`<h1>Álbum de Miguel Esteban</h1><p>Es tu colección de sitios. En naranja, los que ya has visitado: cada uno nuevo da 100 puntos y, si los juntas todos, te conoces el pueblo entero. Pulsa cualquiera para ir o para que el juego te guíe.</p><p>${D.pu} puntos · ${D.re} ${D.re==1?'reparto hecho':'repartos hechos'}</p><div class="g">${LU.map((l,i)=>`<div role="button" tabindex="0" data-l="${i}" class="${D.al[l[0]]?'si':''}">${l[0]}<small>${D.al[l[0]]?'Visitado el '+String(D.al[l[0]]).replace(/[^\d\/.-]/g,''):distancia(l)}</small></div>`).join('')}</div>`);
const distancia=l=>{const d=Math.hypot(l[1]-P.x,l[2]-P.y);return d<1000?'A '+Math.round(d/10)*10+' metros':'A '+(d/1000).toFixed(1).replace('.',',')+' km'};
bA.onclick=()=>abre(`<h1>Créditos y privacidad</h1><h2>Privacidad</h2><p>El juego funciona sin internet y no envía ningún dato. El álbum y los puntos se guardan solo en este aparato.</p><button data-b>Borrar mi partida</button><h2>De dónde sale el pueblo</h2><p>Límite del término, calles, caminos y lugares: © colaboradores de OpenStreetMap, con licencia ODbL (openstreetmap.org/copyright).</p><p>Edificios: Dirección General del Catastro, datos transformados.</p><p>Suelo, viñas y olivos: ortofoto PNOA máxima actualidad, CC BY 4.0, scne.es, modificada.</p><p>Relieve: modelo digital del terreno MDT05 y alturas de edificios MDSn © Instituto Geográfico Nacional, CC BY 4.0, scne.es, modificados.</p><h2>Programas y modelos</h2><p>three.js, © 2010-2023 autores de three.js, licencia MIT.</p><p>Personas: Microsoft Rocketbox, © Microsoft Corporation, licencia MIT.</p><h2>Aviso</h2><p>Es una recreación aproximada. Los nombres de comercios y personas son inventados. No tiene relación con el Ayuntamiento de Miguel Esteban ni con ninguna empresa.</p>`);
// ---------- reparto ----------
const luzM=new T.MeshBasicMaterial({color:0xffb43c,transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide,fog:false,toneMapped:false}),haz=new T.Group();{const a=new T.Mesh(new T.CylinderGeometry(1.1,1.1,42,24,1,true).translate(0,21,0),luzM.clone());a.material.opacity=.27;const b=new T.Mesh(new T.RingGeometry(1.25,1.7,40).rotateX(-Math.PI/2).translate(0,.06,0),luzM);haz.add(a,b);haz.traverse(o=>{o.layers.set(1);o.frustumCulled=false});haz.visible=false;S.add(haz)}
let re=null;const pto=(x,y,a,b)=>{const c=[];for(const t of CIU.t.values())if(t.listo&&t.rt)for(const w of t.rt)for(const p of w.p){const d=Math.hypot(p[0]-x,p[1]-y);if(d>a&&d<b&&!ocup(p[0],p[1]))c.push(p)}return c.length?c[Math.random()*c.length|0]:null};
const COSA=['un queso en aceite','dos docenas de huevos','una garrafa de vino joven','una caja de rosquillas','una lata de aceite nuevo','un pan de cruz recién hecho','una guitarra recién afinada','la merienda del cole'];
let me=null;const meta=(l,f)=>{fin();me=l?{q:[l[1],l[2]],f}:null;if(l){haz.position.set(l[1],0,-l[2]);haz.visible=true;mi.hidden=false}};
const fin=()=>{re=null;haz.visible=false;mi.hidden=true;bRe.textContent='Reparto'};
const marca=()=>haz.position.set(re.q[0],0,-re.q[1]);
bRe.onclick=()=>{if(me){avisa('Estás en una carrera','Termínala antes de repartir.');return}if(re){fin();avisa('Reparto cancelado');return}if(M_.vuelo())M_.finVuelo();const q=pto(P.x,P.y,50,160)||pto(P.x,P.y,20,400);if(!q){avisa('Aquí no hay calles cerca','Muévete un poco y prueba otra vez.');return}re={f:0,q,co:COSA[Math.random()*COSA.length|0]};marca();haz.visible=true;mi.hidden=false;bRe.textContent='Dejarlo';avisa('Recoge '+re.co,'Sigue la flecha hasta la luz.')};
// ---------- cada poco ----------
const vD=new T.Vector3(),apunta=(dx,dy)=>{C.getWorldDirection(vD);flecha.style.transform=`rotate(${Math.atan2(dx,dy)-Math.atan2(vD.x,-vD.z)}rad)`};let ux=P.x,uy=P.y,an=0,ult=performance.now();const flecha=mi.querySelector('svg'),txt=mi.querySelector('span');
setInterval(()=>{const now=performance.now(),dt=Math.min(1,(now-ult)/1000);ult=now;if(document.hidden||M_.vuelo()||P.alt>5){ux=P.x;uy=P.y;return}
 const x=coche.on?coche.x:P.x,y=coche.on?coche.y:P.y,d=Math.hypot(x-ux,y-uy);if(d>25)an=0;else an+=d;ux=x;uy=y;
 if(an>25)for(const l of LU)if(!D.al[l[0]]&&Math.min(Math.hypot(l[1]-x,l[2]-y),Math.hypot(l[3]-x,l[4]-y))<45){D.al[l[0]]=new Date().toLocaleDateString('es-ES');JU.puntos(100,l[0]);pinta();const n=cuenta();avisa('Nuevo en tu álbum: '+l[0],n==LU.length?'¡Ya te conoces todo el pueblo!':`Llevas ${n} de ${LU.length}. +100 puntos`)}
 if(me){const dx=me.q[0]-x,dy=me.q[1]-y;apunta(dx,dy);txt.textContent=`${Math.round(Math.hypot(dx,dy))} m · ${Math.floor(me.f()||0)} s`}
 if(re){const dx=re.q[0]-x,dy=re.q[1]-y,q=Math.hypot(dx,dy);if(re.f&&!JU.enPausa&&al.hidden)re.t-=dt;if(q<(coche.on?7:5)){if(!re.f){const w=pto(x,y,250,520)||pto(x,y,120,520);if(!w){fin();avisa('No encuentro a quién llevarlo','Prueba en otra calle.');return}const l=Math.hypot(w[0]-x,w[1]-y);Object.assign(re,{f:1,q:w,t:Math.round(l*(coche.on?.24:bici.on?.34:.85)+15),l});marca();tono([523,659]);avisa('Llévalo antes de '+re.t+' segundos','En bici o en coche llegas antes.')}else{const p=Math.round(re.l/4+re.t)*(coche.on&&coche.ti==2?2:1);D.re++;JU.puntos(p,'Reparto');avisa('¡Entregado!',`+${p} puntos. Total: ${D.pu}`);fin();return}}
  else if(re.f&&re.t<=0){tono([300,240]);avisa('Se acabó el tiempo','Pulsa Reparto para intentarlo otra vez.');fin();return}
  apunta(dx,dy);txt.textContent=`${Math.round(q)} m`+(re.f?` · ${Math.max(0,Math.ceil(re.t))} s`:'')}
},100);
// ---------- sonido: todo se genera aquí, no hay archivos ----------
let A=null,G,mo,fi,pa=0,sg=1;
function tono(l){if(!A||!D.son)return;l.forEach((f,i)=>{const o=A.createOscillator(),g=A.createGain(),t=A.currentTime+i*.12;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g).connect(G);o.start(t);o.stop(t+.55)})}
function campana(vol){[1,2.01,2.42,3.03,4.2].forEach((k,i)=>{const o=A.createOscillator(),g=A.createGain(),t=A.currentTime;o.frequency.value=196*k;g.gain.setValueAtTime(vol/(1+i*1.3),t);g.gain.exponentialRampToValueAtTime(.0001,t+4.5/(1+i*.4));o.connect(g).connect(G);o.start(t);o.stop(t+4.6)})}
function pajaro(){const n=2+Math.random()*4|0,b=2600+Math.random()*1700,p=A.createStereoPanner();p.pan.value=Math.random()*1.6-.8;p.connect(G);for(let i=0;i<n;i++){const o=A.createOscillator(),g=A.createGain(),t=A.currentTime+i*(.1+Math.random()*.05);o.frequency.setValueAtTime(b*(1+Math.random()*.2),t);o.frequency.exponentialRampToValueAtTime(b*.8,t+.07);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.01);g.gain.linearRampToValueAtTime(0,t+.08);o.connect(g).connect(p);o.start(t);o.stop(t+.1)}}
let RU;const ruido=(tipo,f,q)=>{const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=RU;s.loop=true;s.playbackRate.value=.8+Math.random()*.4;b.type=tipo;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(G);s.start(0,Math.random()*3);return{b,g}};
function paso_(){const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime;s.buffer=RU;b.type='bandpass';b.frequency.value=(sg?620:760)*(.9+Math.random()*.2);b.Q.value=1.1;g.gain.setValueAtTime(.42,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);s.connect(b).connect(g).connect(G);s.start(t,Math.random()*3,.1);sg^=1}
function enciende(){if(A){if(A.state!='running'&&D.son&&!document.hidden)A.resume()?.catch?.(()=>{});return}const K=window.AudioContext||window.webkitAudioContext;if(!K)return;A=new K();G=A.createGain();G.gain.value=D.son?.8:0;const l=A.createDynamicsCompressor();G.connect(l).connect(A.destination);{const z=A.createBufferSource();z.buffer=A.createBuffer(1,1,22050);z.connect(A.destination);z.start(0)}if(A.state!='running')A.resume()?.catch?.(()=>{});RU=A.createBuffer(1,A.sampleRate*4,A.sampleRate);const d=RU.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 fi={ci:ruido('lowpass',240,.4),vi:ruido('bandpass',520,.5),ag:ruido('highpass',1500,.3),ro:ruido('lowpass',1700,.5)};mo=[A.createOscillator(),A.createOscillator()];const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=1500;f.Q.value=.8;fi.mo=A.createGain();fi.mo.gain.value=0;mo[0].type='sawtooth';mo[1].type='triangle';for(const o of mo){o.connect(f);o.start()}f.connect(fi.mo).connect(G);{const n=A.createBufferSource(),b=A.createBiquadFilter(),q=A.createGain(),g=A.createGain(),o=A.createOscillator(),k=A.createGain();n.buffer=RU;n.loop=true;b.type='bandpass';b.frequency.value=950;b.Q.value=.9;q.gain.value=.35;o.type='sawtooth';k.gain.value=.65;o.connect(k).connect(q.gain);g.gain.value=0;n.connect(b).connect(q).connect(g).connect(G);n.start();o.start();fi.di={o,g:g.gain,b}}}
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
for(const e of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(e,enciende,{passive:true,capture:true});
bS.onclick=()=>{D.son^=1;guarda();pS();enciende();if(A)G.gain.setTargetAtTime(D.son?.8:0,A.currentTime,.1)};
const AGUA=[[9e5,9e5]];let px=P.x,py=P.y,ac=0,hC=new Date().getHours();
setInterval(()=>{if(!A||A.state!='running'||document.hidden)return;const t=A.currentTime,x=coche.on?coche.x:P.x,y=coche.on?coche.y:P.y,al_=P.alt>5,m=(p,v,k=.25)=>p.setTargetAtTime(v,t,k),mar=Math.min(1,Math.max(0,Math.hypot(x,y)-700)/900);
 let ce=0;for(const k of['v0','v1','v2','bus'])ce+=0;m(fi.ci.g.gain,al_?.08:coche.on?.14:.3);m(fi.vi.g.gain,.018+(al_?.03:0)+mar*.05*(1+.6*Math.sin(t*.7)));let ag=1e9;for(const a of AGUA)ag=Math.min(ag,Math.hypot(a[0]-x,a[1]-y));m(fi.ag.g.gain,al_?0:.05/(1+(ag/9)**2));
 const ve=coche.on?Math.abs(coche.v):0,ma=Math.floor(ve/6),rp=coche.on?38+(ve-ma*6)*8+ma*9:38;m(mo[0].frequency,rp,.08);m(mo[1].frequency,rp*2,.08);const tra=coche.on&&coche.ti==5;m(fi.mo.gain,coche.on?.1+Math.min(.1,ve*.008):0,.12);m(fi.di.g,tra?.5+Math.min(.3,ve*.04):coche.on?.05+Math.min(.07,ve*.005):0,.12);m(fi.di.o.frequency,tra?9+ve*1.7:rp*.5,.12);m(fi.di.b.frequency,tra?800+ve*45:1100+ve*22,.12);m(fi.ro.g.gain,coche.on?Math.min(.09,ve*.006):bici.on?Math.min(.12,Math.abs(bici.v)*.02):0,.15);
 const d=Math.hypot(x-px,y-py);px=x;py=y;if(!coche.on&&!bici.on&&!al_&&d<2){ac+=d;if(ac>.74){ac=0;paso_()}}
 const h=+document.getElementById('r').value;if(h>7.5&&h<18.5&&Math.random()<.012&&!coche.on)pajaro();const q=new Date();if(q.getHours()!=hC){hC=q.getHours();const dm=Math.hypot(x+39,y-193);if(dm<500){const n=hC%12||12;for(let i=0;i<n;i++)setTimeout(()=>A&&campana(.22/(1+dm/90)),i*1900)}}},50);
// ---------- móvil: pausa, giro y pérdida de la gráfica ----------
document.addEventListener('visibilitychange',()=>{suelta();if(A)document.hidden?A.suspend():D.son&&A.resume()});
R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();const n=+(sessionStorage.getItem('gl')||0);if(n<3){sessionStorage.setItem('gl',n+1);setTimeout(()=>location.reload(),300)}else abre('<h1>El móvil se ha quedado sin memoria</h1><p>Cierra otras aplicaciones y vuelve a abrir el juego.</p>')});
addEventListener('contextmenu',e=>e.preventDefault());
{let u=-1e9;setInterval(()=>{const v=window.VOLUMEN;if(v==null)return;if(v>.02){u=-1e9;return}if(D.son&&!JU.enPausa&&!document.hidden&&performance.now()-u>18e4){u=performance.now();avisa('El móvil está sin volumen','Súbelo con los botones del lateral para oír el juego.',6)}},1500)}
window.JU={guarda,pto,haz,reparto:()=>bRe.onclick(),album:()=>bAl.onclick(),cred:()=>bA.onclick(),sonido:()=>bS.onclick(),met:()=>me,fin,avisa,tono:l=>tono(l),meta,puntos:(n,t)=>{D.pu+=n;guarda();if(n)MODO?.suma?.(n,t)},G:()=>G,D,LU,re:()=>re,cuenta,abre,cierra,A:()=>A,menu};
}})();

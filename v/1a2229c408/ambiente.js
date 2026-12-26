// El sonido del lugar mientras se lee. Nada suena hasta que alguien lo enciende; desde ahí acompaña también en las escenas siguientes.
//   apagado --botón «Sonido»--> encendido --botón--> apagado. El navegador puede exigir un toque en cada página: hasta entonces queda encendido y mudo.
//   La cama es la del último lugar que cruzó la línea de lectura. Un golpe suena una vez, al cruzarla de bajada, y se rearma al volver arriba.
//   Quien necesita el oído (canción, noticiero, película, combate) lo pide con ocupa(quién, nivel) y la cama se aparta.
import{audio,salida,oir}from'./piezas/base.js';
const D=document,H=D.documentElement,mem={lee(){try{return localStorage.getItem('unesc.sonido')}catch{}},pon(v){try{localStorage.setItem('unesc.sonido',v)}catch{}}};
const L=[...D.querySelectorAll('[data-amb]')].map(p=>({p,n:p.dataset.amb})),G=[],botones=[...D.querySelectorAll('[data-oir]')];
const F=2.5,curva=s=>Float32Array.from({length:32},(_,i)=>Math.sin((s?i:31-i)/31*Math.PI/2)),SUBE=curva(1),BAJA=curva(0),FUERZA=[0,.2,.45,.85];
let CX,amb,gol,ahora=null,O={},cola=[],libre=0;
const B=new Map(),trae=n=>{if(!B.has(n))B.set(n,fetch(`../ambiente/${n}.mp3`).then(r=>{if(!r.ok)throw Error('Falta el sonido '+n);return r.arrayBuffer()}).then(b=>CX.decodeAudioData(b)).catch(e=>{B.delete(n);throw e}));return B.get(n)};
// Una cama se repite cruzándose consigo misma, así ningún archivo deja ver su costura.
function cama(n){
  const g=CX.createGain();g.gain.value=0;g.connect(amb);let prox=0,viva=true,buf=null;
  const c={n,sigue(){while(viva&&buf&&prox<CX.currentTime+4){const s=CX.createBufferSource(),q=CX.createGain(),d=buf.duration;s.buffer=buf;q.gain.setValueCurveAtTime(SUBE,prox,F);q.gain.setValueCurveAtTime(BAJA,prox+d-F,F-.01);s.connect(q).connect(g);s.start(prox);s.stop(prox+d);prox+=d-F}},
    fuera(t){viva=false;g.gain.cancelScheduledValues(0);g.gain.setTargetAtTime(0,CX.currentTime,t);setTimeout(()=>{g.disconnect();if(ahora?.n!==n)B.delete('cama_'+n)},t*6000)}};
  trae('cama_'+n).then(b=>{if(!viva)return;buf=b;prox=CX.currentTime+.05;c.sigue();g.gain.setTargetAtTime(1,CX.currentTime,.8)}).catch(()=>{});return c}
function lugar(){let q=L[0]?.n;const y=innerHeight*.62;for(const x of L)if(x.p.getBoundingClientRect().top<y)q=x.n;return q}
function pon(n){if(ahora?.n===n)return;ahora?.fuera(n==='silencio'?.25:1);ahora=n&&n!=='silencio'?cama(n):{n,sigue(){},fuera(){}}}
function golpea([n,f]){trae('golpe_'+n).then(b=>{const s=CX.createBufferSource(),g=CX.createGain();s.buffer=b;g.gain.value=FUERZA[f]*(O.combate??1);s.connect(g).connect(gol);s.start()}).catch(()=>{})}
setInterval(()=>{if(!oir.on)return;ahora?.sigue();if(cola.length&&performance.now()>libre){golpea(cola.shift());libre=performance.now()+650}},120);
let yA=scrollY,yU=yA,tA=0,corre=0;
function mira(){
  const l=innerHeight*.62,t=performance.now();if(t-tA>400){yA=yU;tA=t}yU=scrollY;corre=Math.abs(scrollY-yA)>innerHeight*1.5;
  for(const g of G){const y=g.p.getBoundingClientRect().top;
    if(y<l&&!g.v){g.v=true;if(oir.on&&CX.state==='running'&&!corre&&y>-innerHeight*.5)g.suena()}else if(y>innerHeight*1.1)g.v=false;
    if(oir.on&&y>0&&y<innerHeight*2.5)g.cerca()}
  if(oir.on)pon(lugar())}
// p: qué cruza la línea de lectura. suena(): al cruzarla de bajada, con el sonido encendido y sin venir de un salto. cerca(): ya falta poco
export function cruza(p,suena,cerca){G.push({p,suena,cerca,v:p.getBoundingClientRect().top<innerHeight*.62})}
for(const p of D.querySelectorAll('[data-golpe]')){const l=p.dataset.golpe.split(' ').map(x=>x.split(':'));cruza(p,()=>{cola.push(...l);cola=cola.slice(-3)},()=>{for(const[n]of l)trae('golpe_'+n).catch(()=>{})})}
let pide=0;const avisa=()=>{if(!pide)pide=requestAnimationFrame(()=>{pide=0;mira()})};addEventListener('scroll',avisa,{passive:true});addEventListener('resize',avisa);
const nivel=()=>{amb?.gain.setTargetAtTime(oir.on?Math.min(1,...Object.values(O)):0,CX.currentTime,oir.on?.35:.12);gol?.gain.setTargetAtTime(+oir.on,CX.currentTime,.12)};
D.addEventListener('ocupa',e=>{O[e.detail[0]]=e.detail[1];nivel()});
for(const[k,v]of[['play',0],['pause',1],['ended',1]])D.addEventListener(k,e=>{if(e.target.matches('video[controls]')){O.cine=v;nivel()}},true);
function pinta(){for(const b of botones){b.setAttribute('aria-pressed',oir.on);b.setAttribute('aria-label',oir.on?'Apagar el sonido de la lectura':'Leer con sonido');const s=b.querySelector('span');if(b.matches('.invita'))s.textContent=oir.on?'Sonido encendido':'Leer con sonido'}H.classList.toggle('oye',oir.on)}
function pasa(v){
  oir.on=v;cola=[];
  if(v){CX=audio();if(!amb)for(const g of[amb=CX.createGain(),gol=CX.createGain()]){g.gain.value=0;g.connect(salida())}mira()}else{ahora?.fuera(.3);ahora=null}
  nivel();
  pinta();D.dispatchEvent(new Event('oir'))}
for(const b of botones){b.hidden=false;b.onclick=()=>{pasa(!oir.on);mem.pon(oir.on?'si':'no')}}
if(mem.lee()==='si'){pasa(true);const va=()=>CX.resume();for(const k of['pointerup','keydown','touchend'])addEventListener(k,va,{once:true,passive:true})}
D.addEventListener('visibilitychange',()=>{if(!CX)return;if(D.hidden)CX.suspend();else if(oir.on)CX.resume()});
pinta();

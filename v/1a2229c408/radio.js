// Las voces de la radio dentro de la lectura. Con el sonido encendido, cada línea se oye al llegar a ella; su botón la toca aunque la lectura vaya en silencio.
//   callada --cruza la línea de lectura--> en fila --termina la anterior--> al aire --termina, la callan o quedó a más de una pantalla--> callada
//   en fila --al tocarle el turno su línea ya no se ve--> callada: quien lee rápido oye frases enteras, no pedazos
//   Si otro pide el oído (canción, película, combate, el dial de la 176), la radio calla, y no parte sola hasta que lo devuelva
//   Solo hay una al aire: `aire` es una sola variable, y todo lo que hace sonar pasa por toca().
import{audio,salida,oir,ocupa}from'./piezas/base.js';
import{cruza}from'./ambiente.js';
const D=document,B=new Map(),L=[...D.querySelectorAll('[data-voz]')].map(e=>({e,b:e.querySelector('button'),n:e.dataset.voz}));
let aire=null,fila=[];const otros=new Set();
const trae=n=>{if(!B.has(n))B.set(n,fetch(`../ambiente/${n}.mp3`).then(r=>{if(!r.ok)throw Error('Falta la voz '+n);return r.arrayBuffer()}).then(b=>audio().decodeAudioData(b)).catch(e=>{B.delete(n);throw e}));return B.get(n)};
const pinta=(l,v)=>{l.e.classList.toggle('emite',v);l.b.setAttribute('aria-label',v?'Silenciar':'Escuchar')};
const cae=(l,a,b)=>{const r=l.e.getBoundingClientRect();return r.bottom>innerHeight*a&&r.top<innerHeight*b};
function calla(){if(!aire)return;const{l,s,g}=aire;aire=null;if(s){const t=audio().currentTime;s.onended=null;g.gain.setTargetAtTime(0,t,.07);s.stop(t+.4)}pinta(l,false);ocupa('radio',1)}
function sigue(){if(aire)return;fila=fila.filter(l=>cae(l,.1,1));if(fila.length)toca(fila.shift())}
function toca(l){
  calla();const yo=aire={l},fin=()=>{if(aire!==yo)return;calla();setTimeout(sigue,450)};pinta(l,true);ocupa('radio',.3);audio();
  trae(l.n).then(b=>{if(aire!==yo)return;const c=audio(),s=yo.s=c.createBufferSource(),g=yo.g=c.createGain();s.buffer=b;s.connect(g).connect(salida());s.onended=fin;s.start()},fin)}
const corta=()=>{fila=[];calla()};
for(const l of L){l.b.hidden=false;l.b.onclick=()=>{const suya=aire?.l===l;corta();if(!suya)toca(l)};cruza(l.b,()=>{if(otros.size)return;fila.push(l);sigue()},()=>trae(l.n).catch(()=>{}))}
addEventListener('scroll',()=>{if(aire&&!cae(aire.l,-1,2)){calla();sigue()}},{passive:true});
D.addEventListener('ocupa',e=>{const[q,n]=e.detail;if(q==='radio')return;if(n<1){otros.add(q);corta()}else otros.delete(q)});
D.addEventListener('oir',()=>{if(!oir.on)corta()});
D.addEventListener('visibilitychange',()=>{if(D.hidden)corta()});

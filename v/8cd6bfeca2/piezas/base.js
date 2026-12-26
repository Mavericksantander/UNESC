// Lo común a todas las piezas: el lienzo, el reloj que solo corre a la vista, el sonido y las letras.
// Una pieza no puede escribir por su cuenta: letra() y texto() solo aceptan las palabras que vienen de la novela (d.t) o una cifra.
const reducido=matchMedia('(prefers-reduced-motion: reduce)');
let CX,sal;
// oir.on: la lectura con sonido está encendida (ambiente.js). ocupa(quién, nivel): alguien necesita el oído y el ambiente se aparta; con nivel 1 lo devuelve.
export const oir={on:false},salida=()=>sal,ocupa=(q,n)=>document.dispatchEvent(new CustomEvent('ocupa',{detail:[q,n]}));
export function audio(){if(!CX){CX=new AudioContext();sal=CX.createDynamicsCompressor();sal.connect(CX.destination)}if(CX.state==='suspended')CX.resume();return CX}
const CIFRA=/^[\d\s:.,%+−\-/×♔♕♖♗♘♙♚♛♜♝♞♟]*$/;
export const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mez=(a,b,t)=>a+(b-a)*t,sua=t=>(t=lim(t),t*t*(3-2*t));
export function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const MONO='"IBM Plex Mono",ui-monospace,Menlo,monospace',TITU='"Inter Tight","Helvetica Neue",sans-serif',MANO='"Caveat","Bradley Hand",cursive';
export class Pieza{
  constructor(el){this.el=el;this.d=JSON.parse(el.dataset.d||'{}');this.T=this.d.t||[];this.pasos=(this.d.pasos||[]).map(([id,...v])=>({e:document.getElementById(id),v}));this.quieto=reducido.matches;this.son=false;this.viva=false;this.t=0;
    if(el.dataset.guia)el.addEventListener('pointerdown',()=>this.usada(),{once:true})}
  usada(){this.el.classList.add('usada')}
  // alto: número de px, o función del ancho
  // retiene: mientras el dedo sostiene algo de la pieza, la página no se desplaza; si baja() devuelve false, sí
  lienzo(alto=w=>w*.5,retiene=false){
    const c=this.c=document.createElement('canvas');c.style.touchAction='pan-y';this.retiene=retiene;c.setAttribute('role','img');c.setAttribute('aria-label',this.el.dataset.alt||'');this.el.append(c);this.g=c.getContext('2d');
    const mide=()=>{const w=this.el.clientWidth,h=Math.round(typeof alto==='function'?alto(w,innerHeight):alto),k=Math.min(2,devicePixelRatio||1);if(!w)return;c.style.height=h+'px';c.width=w*k;c.height=h*k;this.w=w;this.h=h;this.g.setTransform(k,0,0,k,0,0);this.mide?.();this.pide()};
    new ResizeObserver(mide).observe(this.el);mide();return this.g}
  // f(dt,t) corre unas 40 veces por segundo y solo mientras la pieza está a la vista. Con movimiento reducido se dibuja una vez, ya terminada, y otra cada vez que algo cambia.
  vive(f){
    this.f=f;let ant=0;
    const paso=ms=>{if(!this.viva)return;requestAnimationFrame(paso);if(ms-ant<23)return;const dt=Math.min(.06,(ms-ant)/1000);ant=ms;this.t+=dt;f(dt,this.t)};
    new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v===this.viva)return;this.viva=v;if(!v){this.sale?.();if(this.sola)this.calla();return}this.entra?.();this.acompana();if(this.quieto){this.t=60;f(0,60)}else{ant=performance.now();requestAnimationFrame(paso)}},{rootMargin:'40px'}).observe(this.el);
    document.addEventListener('oir',()=>{if(oir.on)this.acompana();else if(this.sola)this.calla()});
    if(this.quieto&&this.pasos.length)addEventListener('scroll',()=>this.pide(),{passive:true});document.fonts?.ready.then(()=>this.pide())}
  // con la lectura en sonido, la pieza suena sola mientras está a la vista; si alguien la calla, se queda callada
  acompana(){if(oir.on&&this.viva&&this.suena&&!this.son&&!this.callada)this.suena(true)}
  pide(){if(this.quieto&&this.viva)this.f?.(0,60)}
  // en qué párrafo va la lectura: índice del paso y cuánto falta para el siguiente
  paso(){
    const y=innerHeight*.66,P=this.pasos;let k=0;for(let i=0;i<P.length;i++)if(P[i].e.getBoundingClientRect().top<y)k=i;
    const a=P[k].e.getBoundingClientRect(),b=P[k+1]?.e.getBoundingClientRect().top??a.bottom;this.falta=lim((y-a.top)/Math.max(1,b-a.top));return k}
  punto(e){const r=this.c.getBoundingClientRect();return[(e.clientX-r.left)*this.w/r.width,(e.clientY-r.top)*this.h/r.height]}
  toca({baja,mueve,sube,tecla}){
    const c=this.c;let id=null;
    c.addEventListener('pointerdown',e=>{if(e.button)return;const[x,y]=this.punto(e);if(baja?.(x,y,e)===false)return;id=e.pointerId;try{c.setPointerCapture(id)}catch{}this.pide()});
    c.addEventListener('pointermove',e=>{const[x,y]=this.punto(e);mueve?.(x,y,id===e.pointerId,e);this.pide()});
    if(this.retiene)c.addEventListener('touchstart',e=>{if(id!==null)e.preventDefault()},{passive:false});
    const fin=e=>{if(e.pointerId!==id)return;id=null;const[x,y]=this.punto(e);sube?.(x,y,e);this.pide()};c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin);
    c.tabIndex=0;c.setAttribute('role','button');c.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();e.stopPropagation();this.usada();(tecla||(()=>{baja?.(this.w/2,this.h/2,e);sube?.(this.w/2,this.h/2,e)}))();this.pide()})}
  // botón de sonido en la esquina: nada suena hasta que alguien lo toca
  altavoz(al){const b=document.createElement('button');b.className='altavoz';const p=()=>{b.classList.toggle('si',this.son);b.setAttribute('aria-label',this.son?'Silenciar':'Escuchar')};const pon=(v,sola)=>{this.son=v;this.sola=v&&sola;if(v)audio();p();al?.(v,sola)};b.onclick=()=>{this.usada();this.callada=this.son;pon(!this.son,false)};p();this.el.append(b);this.calla=()=>{if(this.son)pon(false,false)};this.suena=sola=>{if(!this.son)pon(true,!!sola)};return b}
  dice(x){if(typeof x==='number')return this.T[x]??'';if(!CIFRA.test(x))throw Error('Esta palabra no viene de la novela: '+x);return x}
  letra(x,px,py,{tam=12,peso=400,c='#fff',al='left',fam=MONO,base='middle',max,esp=0,corta}={}){const g=this.g;let s=this.dice(x);if(corta!=null)s=s.slice(0,corta);g.font=`${peso} ${tam}px ${fam}`;g.fillStyle=c;g.textAlign=al;g.textBaseline=base;g.letterSpacing=esp+'px';if(max){const w=g.measureText(s).width;if(w>max){g.font=`${peso} ${tam*max/w}px ${fam}`}}g.fillText(s,px,py);return g.measureText(s).width}
  // reparte un texto en líneas y devuelve cuántas usó
  parrafo(x,px,py,ancho,alto,o={}){const g=this.g,s=this.dice(x);g.font=`${o.peso||400} ${o.tam||12}px ${o.fam||MONO}`;g.fillStyle=o.c||'#fff';g.textAlign=o.al||'left';g.textBaseline='middle';g.letterSpacing='0px';let l='',k=0,q=o.corta??1e9;const sale=()=>{const z=l.slice(0,Math.max(0,q));q-=l.length+1;g.fillText(z,px,py+k*alto);k++};for(const w of s.split(' ')){const m=l?l+' '+w:w;if(g.measureText(m).width>ancho&&l){sale();l=w}else l=m}sale();return k}
  texto(el,x){el.textContent=this.dice(x)}
  limpia(c='#000'){this.g.globalAlpha=1;this.g.fillStyle=c;this.g.fillRect(0,0,this.w,this.h)}
  linea(...p){const g=this.g;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()}
  disco(x,y,r,c){const g=this.g;if(c)g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill()}
}
// ---- sonido hecho en el momento, sin archivos
function ganancia(v,t,sube,baja){const g=CX.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+sube);g.gain.exponentialRampToValueAtTime(.0001,t+sube+baja);g.connect(sal);return g}
export function tono(f,dur=.2,v=.2,{tipo='sine',a=f,en=0,sube=.004}={}){audio();const t=CX.currentTime+en,o=CX.createOscillator();o.type=tipo;o.frequency.setValueAtTime(f,t);if(a!==f)o.frequency.exponentialRampToValueAtTime(a,t+dur);o.connect(ganancia(v,t,sube,dur));o.start(t);o.stop(t+dur+.1)}
let RU;export function ruido(dur=.2,v=.2,{lp=8000,hp=20,en=0,sube=.004,a=lp}={}){audio();if(!RU){RU=CX.createBuffer(1,CX.sampleRate*2,CX.sampleRate);const d=RU.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const t=CX.currentTime+en,s=CX.createBufferSource();s.buffer=RU;s.loop=true;const l=CX.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(lp,t);if(a!==lp)l.frequency.exponentialRampToValueAtTime(a,t+dur);const h=CX.createBiquadFilter();h.type='highpass';h.frequency.value=hp;s.connect(l).connect(h).connect(ganancia(v,t,sube,dur));s.start(t,Math.random());s.stop(t+sube+dur+.1)}
export const lub=(v=1,en=0)=>{tono(72,.16,.75*v,{a:38,en});ruido(.07,.16*v,{lp:210,en})},dub=(v=1,en=0)=>{tono(92,.11,.5*v,{a:52,en});ruido(.05,.12*v,{lp:280,en})};
export const metal=(v=1)=>{for(const[f,k]of[[2350,.09],[3720,.06],[5480,.035]])tono(f*(1+Math.random()*.02),.16,k*v,{tipo:'triangle'});ruido(.02,.1*v,{hp:3000})};
export const clic=(v=1)=>{ruido(.012,.22*v,{hp:1800});tono(190,.03,.1*v)};
// Letra por letra, en su sitio: parte un párrafo que ya está en la página, lo deja aparecer y al terminar lo devuelve igual que estaba. Devuelve la función que empieza.
export function letras(p,ms,son,fin){
  if(reducido.matches)return()=>fin?.();
  const igual=p.cloneNode(true),T=document.createTreeWalker(p,4),N=[],L=[];while(T.nextNode())N.push(T.currentNode);
  for(const n of N){const f=document.createDocumentFragment();for(const w of n.data.split(/(\s+)/)){const q=document.createElement('span');q.className='pal';for(const c of w){const s=document.createElement('span');s.textContent=c;q.append(s);if(c.trim())L.push(s)}f.append(q)}n.replaceWith(f)}
  if(p.textContent!==igual.textContent)throw Error('El párrafo cambió al partirlo en letras');
  L.forEach(s=>s.style.opacity=0);ms=Math.min(ms,7000/L.length);
  return()=>{L.forEach((s,i)=>setTimeout(()=>{s.style.opacity=1;if(i%2===0)son?.()},i*ms));setTimeout(()=>{p.replaceChildren(...igual.childNodes);fin?.()},L.length*ms+60)}}

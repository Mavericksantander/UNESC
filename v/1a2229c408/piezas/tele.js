// El televisor: queda arriba mientras se lee el noticiero y su plano cambia con el párrafo. Con sonido, avanza solo.
// d.pasos: [id, plano(s), {voz, tick, sub, aviso, mudo, corta, s}]
import{ruido,audio,ocupa}from'./base.js';
export default function(P){
  const el=P.el,mk=(t,c,p=marco)=>{const e=document.createElement(t);e.className=c;p.append(e);return e},marco=document.createElement('div');marco.className='marco';el.append(marco);
  marco.setAttribute('role','img');marco.setAttribute('aria-label',el.dataset.alt);
  const V=[0,1].map(()=>{const v=mk('video','plano');v.muted=v.loop=v.playsInline=true;v.preload='auto';return v}),nieve=mk('canvas','nieve'),sub=mk('p','sub'),aviso=mk('p','aviso'),logo=mk('p','logo'),cinta=mk('div','cinta'),corre=mk('span','',cinta),mudo=mk('i','mudo');
  if(P.d.logo!=null)P.texto(logo,P.d.logo);else logo.classList.add('globo');
  let k=-1,a=0,cola=[],desde=0,x=0,ancho=0,voz=new Audio(),auto=false,listo=0,nevando=0;voz.preload='auto';
  const g=nieve.getContext('2d');nieve.width=120;nieve.height=68;
  function pone(n){const v=V[a^=1],o=V[a^1];if(!v.src.endsWith('/'+n+'.mp4'))v.src=`../cine/${n}.mp4`;v.currentTime=0;v.loop=cola.length<2;v.onended=()=>{if(cola.length>1){cola.shift();pone(cola[0])}};
    const va=()=>{v.classList.add('ve');o.classList.remove('ve');o.pause()};if(v.readyState>1)va();else{v.oncanplay=()=>{v.oncanplay=null;va()}}if(!P.quieto)v.play().catch(()=>{})}
  function cambia(j){
    const p=P.pasos[j].v,o=p[1]||{};k=j;cola=(p[0]||'').split(',').filter(Boolean);desde=performance.now();if(cola.length)pone(cola[0]);nevando=0;listo=0;
    sub.hidden=o.sub==null;if(o.sub!=null)P.texto(sub,o.sub);aviso.hidden=o.aviso==null;if(o.aviso!=null)P.texto(aviso,o.aviso);
    const tk=o.tick??P.d.tick;if(tk!==cinta.k){cinta.k=tk;P.texto(corre,tk);x=marco.clientWidth;ancho=0}
    marco.classList.toggle('callado',!!(o.mudo??P.d.mudo));
    voz.pause();if(P.son&&o.voz&&!(o.mudo??P.d.mudo)){voz.src=`../cine/voz/${P.d.esc}_${o.voz}.mp3`;voz.play().catch(()=>{})}
    P.pasos.forEach((q,i)=>q.e.classList.toggle('alaire',auto&&i===j))}
  function sigue(){if(!auto)return;if(k+1>=P.pasos.length){auto=false;P.calla();return}const e=P.pasos[k+1].e,r=e.getBoundingClientRect();scrollBy({top:r.top-innerHeight*.56,behavior:'smooth'})}
  voz.onplay=()=>ocupa('tele',.25);voz.onpause=()=>ocupa('tele',1);voz.onended=()=>{ocupa('tele',1);listo=performance.now()+700};
  if(!P.d.mudo)marco.append(P.altavoz((s,sola)=>{auto=s&&!sola;if(s)cambia(k<0?P.paso():k);else{voz.pause();P.pasos.forEach(q=>q.e.classList.remove("alaire"))}}));
  P.sale=()=>{V.forEach(v=>v.pause());voz.pause();P.calla?.()};P.entra=()=>{k=-1};
  P.vive(dt=>{
    const j=P.paso(),ms=performance.now();if(j!==k)cambia(j);const o=P.pasos[k].v[1]||{};
    if(o.corta&&ms-desde>o.corta*1000&&!nevando){nevando=1;if(P.son)ruido(.5,.05)}
    nieve.hidden=!nevando&&ms-desde>170;if(!nieve.hidden&&!P.quieto){const d=g.createImageData(120,68);for(let i=0;i<d.data.length;i+=4){const q=Math.random()*(nevando?70:150);d.data[i]=d.data[i+1]=d.data[i+2]=q;d.data[i+3]=nevando?255:200}g.putImageData(d,0,0)}
    if(P.quieto)return;ancho||=corre.offsetWidth;x-=dt*88;if(x<-ancho)x=marco.clientWidth;corre.style.transform=`translateX(${x}px)`;
    if(auto){if(listo&&ms>listo){listo=0;sigue()}else if(!listo&&!(P.son&&o.voz)&&ms-desde>(o.s||5)*1000){desde=ms+4000;sigue()}}
  });
}

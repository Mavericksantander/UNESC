// El combate de una escena, dentro de la página: quieto y mudo hasta que alguien elige verlo o jugarlo. El juego se descarga recién ahí.
document.querySelectorAll('.combate').forEach(s=>{
const marco=s.querySelector('.marco'),talla=s.querySelector('[data-talla]'),chico=()=>matchMedia('(pointer:coarse),(max-width:760px)').matches;
let f=null,origen=null,llena=false,vista=true;
// Se detiene cuando sale de la pantalla o se cambia de pestaña, y sigue donde iba al volver
const estado=()=>f&&f.contentWindow.postMessage('unesc:'+((llena||vista)&&!document.hidden?'sigue':'pausa'),location.origin);
const agranda=v=>{llena=v;s.classList.toggle('llena',v);document.documentElement.classList.toggle('quieto',v);talla.textContent=v?'Achicar':'Agrandar';estado()};
const oido=n=>document.dispatchEvent(new CustomEvent('ocupa',{detail:['combate',n]}));
const cierra=()=>{if(!f)return;f.remove();f=null;oido(1);s.classList.remove('corre');agranda(false);origen.focus({preventScroll:true})};
s.querySelectorAll('[data-modo]').forEach(a=>a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();origen=a;document.dispatchEvent(new Event('combate'));oido(0);f=document.createElement('iframe');f.title=s.getAttribute('aria-label');f.allow='autoplay; fullscreen';f.src=a.href;f.onload=()=>f&&f.focus();marco.append(f);s.classList.add('corre');agranda(a.dataset.modo==='jugar'||chico());if(!llena)s.scrollIntoView({block:'center'})});
talla.onclick=()=>{agranda(!llena);f.focus()};s.querySelector('[data-cierra]').onclick=cierra;
addEventListener('message',e=>{if(!f||e.source!==f.contentWindow)return;
if(e.data==='unesc:lista')estado();
if(e.data==='unesc:juega')agranda(true);
if(e.data==='unesc:cierra'){cierra();document.getElementById('texto').scrollIntoView()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&llena)cierra()});
document.addEventListener('visibilitychange',estado);
new IntersectionObserver(l=>{vista=l.at(-1).intersectionRatio>.2;estado()},{threshold:[0,.2,.4]}).observe(marco)});

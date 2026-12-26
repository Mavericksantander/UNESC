// La música sigue a la lectura. Nada suena hasta que alguien toca una canción; desde ahí cambia o se calla en la línea donde el texto lo dice, y una pausa lo detiene todo.
const M=[...document.querySelectorAll('[data-son],[data-calla]')],A=new Audio(),barra=document.querySelector('[data-musica]');
let ahora=null,sigue=false,k=-1,desde=0,rampa=0;
const suena=p=>!A.paused&&ahora?.dataset.son===p.dataset.son;
function pinta(){
  for(const p of M){const b=p.querySelector('button');if(b){const s=!!suena(p);p.classList.toggle('sonando',s);b.setAttribute('aria-label',(s?'Pausar ':'Escuchar ')+p.dataset.titulo)}}
  barra.hidden=!ahora;if(ahora){barra.classList.toggle('sonando',!A.paused);barra.lastChild.textContent=ahora.dataset.titulo;barra.setAttribute('aria-label',(A.paused?'Seguir con ':'Pausar ')+ahora.dataset.titulo)}
}
function baja(seg,luego){clearInterval(rampa);const v=A.volume,t=performance.now();rampa=setInterval(()=>{const q=seg?Math.min(1,(performance.now()-t)/1000/seg):1;A.volume=v*(1-q);if(q===1){clearInterval(rampa);luego()}},30)}
function calla(){clearInterval(rampa);A.pause();ahora=null;pinta()}
function toca(p){
  const otra=ahora?.dataset.son!==p.dataset.son,va=()=>{clearInterval(rampa);if(otra)A.src=`../sonido/${p.dataset.son}.mp3`;ahora=p;A.volume=+p.dataset.vol;
    A.play().catch(x=>{if(x.name==='AbortError')return;sigue=false;calla();if(x.name!=='NotAllowedError'){barra.hidden=false;barra.lastChild.textContent='No se pudo cargar la canción'}})};
  sigue=true;otra&&!A.paused?baja(.7,va):va();
}
function pausa(){sigue=false;clearInterval(rampa);A.pause()}
document.addEventListener('combate',pausa);
A.onplay=A.onpause=pinta;A.onended=calla;
A.ontimeupdate=()=>{const h=+ahora?.dataset.hasta;if(h&&A.currentTime>h){delete ahora.dataset.hasta;const p=ahora;baja(5,()=>{p.dataset.hasta=h;calla()})}};
for(const p of M){const b=p.querySelector('button');if(b)b.onclick=()=>{if(suena(p))return pausa();k=M.indexOf(p);desde=scrollY;toca(p)}}
barra.onclick=()=>{if(ahora)A.paused?toca(ahora):pausa()};
// Al tocar una canción, la línea que la calla puede estar ya a la vista: hay que avanzar un cuarto de pantalla para que cuente.
addEventListener('scroll',()=>{
  const fin=innerHeight+scrollY>=document.documentElement.scrollHeight-4;let j=-1;M.forEach((p,i)=>{if(fin||p.getBoundingClientRect().top<innerHeight/2)j=i});
  if(!sigue||j<k){k=j;return}
  if(j===k||(scrollY-desde<innerHeight/4&&!fin))return;
  const p=M[j];k=j;if(p.dataset.son){if(!suena(p))toca(p)}else if(!A.paused)baja(+p.dataset.calla,calla);
},{passive:true});

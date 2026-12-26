// La música sigue a la lectura. Nada suena hasta que alguien toca una canción; desde ahí cambia o se calla en la línea donde el texto lo dice, y una pausa lo detiene todo.
import S from'./sonido.js';
const M=[...document.querySelectorAll('[data-son],[data-calla]')],barra=document.querySelector('[data-musica]');
let ahora=null,sigue=false,k=-1,desde=0,rampa=0;
const suena=p=>!S.parado&&ahora?.dataset.son===p.dataset.son;
function pinta(){
  document.dispatchEvent(new CustomEvent('ocupa',{detail:['musica',ahora&&!S.parado?0:1]})); // mientras suena una canción, el ambiente se aparta
  for(const p of M){const b=p.querySelector('button');if(b){const s=!!suena(p);p.classList.toggle('sonando',s);b.setAttribute('aria-label',(s?'Pausar ':'Escuchar ')+p.dataset.titulo)}}
  barra.hidden=!ahora;barra.classList.toggle('sonando',!!ahora&&!S.parado);if(ahora){barra.lastChild.textContent=ahora.dataset.titulo;barra.setAttribute('aria-label',(S.parado?'Seguir con ':'Pausar ')+ahora.dataset.titulo)}
}
function baja(seg,luego){clearInterval(rampa);const v=S.volumen,t=performance.now();rampa=setInterval(()=>{const q=seg?Math.min(1,(performance.now()-t)/1000/seg):1;S.volumen=v*(1-q);if(q===1){clearInterval(rampa);luego()}},30)}
function calla(){clearInterval(rampa);ahora=null;S.corta();pinta()}
function toca(p){
  const va=()=>{clearInterval(rampa);ahora=p;S.toca(p);pinta()};
  sigue=true;ahora?.dataset.son!==p.dataset.son&&!S.parado?baja(.7,va):va();
}
function pausa(){sigue=false;clearInterval(rampa);S.para()}
document.addEventListener('combate',pausa);
S.al={
  suena(p){if(ahora!==p){ahora=p;k=M.indexOf(p);desde=scrollY}sigue=true;pinta()}, // también cuando se pone en marcha desde el propio reproductor
  para(p){if(ahora===p)sigue=false;pinta()},
  acaba(p){if(ahora===p)calla()},
  falla(){sigue=false;calla();barra.hidden=false;barra.lastChild.textContent='No se pudo cargar la canción'},
  pasa(){const h=+ahora?.dataset.hasta;if(h&&S.t>h){delete ahora.dataset.hasta;const p=ahora;baja(5,()=>{p.dataset.hasta=h;calla()})}}};
for(const p of M){const b=p.querySelector('button');if(b)b.onclick=()=>{if(suena(p))return pausa();k=M.indexOf(p);desde=scrollY;toca(p)}}
barra.onclick=()=>{if(ahora)S.parado?toca(ahora):pausa()};
// Al tocar una canción, la línea que la calla puede estar ya a la vista: hay que avanzar un cuarto de pantalla para que cuente.
addEventListener('scroll',()=>{
  const fin=innerHeight+scrollY>=document.documentElement.scrollHeight-4;let j=-1;M.forEach((p,i)=>{if(fin||p.getBoundingClientRect().top<innerHeight/2)j=i});
  if(!sigue||j<k){k=j;return}
  if(j===k||(scrollY-desde<innerHeight/4&&!fin))return;
  const p=M[j];k=j;if(p.dataset.son){if(!suena(p))toca(p)}else if(!S.parado)baja(+p.dataset.calla,calla);
},{passive:true});

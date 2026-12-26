// La escena de cine que miran los personajes. Si YouTube no la entrega, vuelven los diálogos escritos en la novela.
import{tubo}from'./tubo.js';
const oido=n=>document.dispatchEvent(new CustomEvent('ocupa',{detail:['cine',n]}));
document.querySelectorAll('[data-yt].cine').forEach(e=>{const b=e.querySelector('button'),t=tubo(e.dataset,{suena(){oido(0)},para(){oido(1)},acaba(){oido(1)},falla(){oido(1);e.replaceWith(e.querySelector('template').content)}});
  t.figura.firstChild.append(b);e.append(t.figura);b.onclick=()=>{b.remove();t.toca()}});

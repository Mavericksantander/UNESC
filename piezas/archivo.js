// Los documentos y titulares que ya están en la página. El texto no se toca: solo cambia cuándo y cómo se ve.
import{ruido,tono,metal,letras}from'./base.js';
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Titulares: corren como en la televisión. Al tocarlos se detienen y se leen completos.
for(const p of document.querySelectorAll('.titular p')){
  if(quieto)break;const s=document.createElement('span');s.append(...p.childNodes);p.append(s);p.tabIndex=0;p.setAttribute('role','button');const c=s.cloneNode(true);c.setAttribute('aria-hidden','true');p.append(c);
  const mide=()=>{p.classList.add('corre');p.style.setProperty('--dur',s.offsetWidth/85+'s')};document.fonts.ready.then(mide);
  const cambia=()=>p.classList.toggle('entero');p.onclick=cambia;p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();cambia()}}}
// Documentos: las consolas se escriben línea por línea, los papeles se imprimen de arriba abajo y las firmas se trazan. Siempre rectos.
if(!quieto)for(const d of document.querySelectorAll('.arch:not(.titular,.cine,.cuaderno,.papelito,.pizarra,.muro,.caja,.placa)')){
  if(d.getBoundingClientRect().top<innerHeight*.9)continue;
  const con=d.matches('.consola,.pantalla'),l=[...d.querySelectorAll('.membrete,.sello,.titulo,p,hr,.firma')].filter(e=>!e.closest('.membrete')||e.matches('.membrete')).filter(e=>e.closest('.arch')===d);
  d.classList.add(con?'teclea':'imprime');
  const o=new IntersectionObserver(q=>{let k=0;for(const e of q)if(e.isIntersecting){o.unobserve(e.target);e.target.style.setProperty('--r',(k++*(con?.09:.05))+'s');e.target.classList.add('sale')}},{rootMargin:'0px 0px -7% 0px'});l.forEach(e=>o.observe(e))}
// La barra negra: se puede tocar, pero no dice nada.
document.querySelectorAll('.tacha').forEach(t=>t.onclick=()=>{t.classList.remove('niega');void t.offsetWidth;t.classList.add('niega');ruido(.05,.05,{hp:900});tono(120,.12,.12,{tipo:'square'})});
// Lo escrito a mano se escribe; lo rayado se raya. Empieza al llegar a la vista.
const aMano=[['.cuaderno,.papelito',34,()=>ruido(.03,.02,{hp:1800,lp:6500})],['.pizarra',260,()=>ruido(.08,.05,{hp:1500,lp:6000})],['.muro',380,()=>ruido(.2,.07,{hp:1600})]];let tocado=false;addEventListener('pointerdown',()=>tocado=true,{once:true});
for(const[q,ms,son]of aMano)for(const d of document.querySelectorAll(q)){if(quieto||d.getBoundingClientRect().top<innerHeight*.9)continue;let sig=null;const l=Math.min(ms,6000/d.textContent.length);for(const p of[...d.querySelectorAll('p')].reverse())sig=letras(p,l,()=>{if(tocado)son()},sig);
  const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();sig()}},{rootMargin:'0px 0px -14% 0px'});o.observe(d)}
// Las placas y la caja son de metal: la luz sigue al dedo y suenan al tocarlas.
for(const d of document.querySelectorAll('.placa,.caja')){d.classList.add('brilla');d.addEventListener('pointermove',e=>{const r=d.getBoundingClientRect();d.style.setProperty('--lx',(e.clientX-r.left)/r.width*100+'%');d.style.setProperty('--ly',(e.clientY-r.top)/r.height*100+'%')});d.addEventListener('pointerdown',()=>metal(.6))}

// Cada <figure data-pieza> carga su módulo cuando está por entrar en pantalla.
import{Pieza}from'./piezas/base.js';
const ver=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){ver.unobserve(e.target);nace(e.target)}},{rootMargin:'900px'});
async function nace(el){const m=await import(`./piezas/${el.dataset.pieza}.js`),P=new Pieza(el);m.default(P);el.pieza=P}
document.querySelectorAll('[data-pieza]').forEach(e=>{e.classList.add('viva');ver.observe(e)}); // sin caja, el observador nunca la vería
if(document.querySelector('[data-efecto]'))import('./piezas/pagina.js');
if(document.querySelector('.arch'))import('./piezas/archivo.js');

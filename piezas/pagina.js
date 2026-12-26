// Reacciones de la página entera al llegar a un párrafo. El texto queda igual; cambian la luz, el pulso y el sonido alrededor.
import{ruido,tono,lim,letras}from'./base.js';
const B=document.body,Fin=document.getElementById('texto'),quieto=matchMedia('(prefers-reduced-motion: reduce)').matches,Z=[...document.querySelectorAll('[data-efecto]')].map(p=>({p,f:p.dataset.efecto,h:document.getElementById(p.dataset.hasta),v:0}));
let tocado=false;addEventListener('pointerdown',()=>tocado=true,{once:true});addEventListener('keydown',()=>tocado=true,{once:true});
const suena=f=>{if(tocado)f()},velo=(c,...x)=>{const d=document.createElement('div');d.className='velo '+c;d.setAttribute('aria-hidden','true');for(const[k,v]of x)d.style.setProperty(k,v);B.append(d);return d};
const una={
  ied(){B.classList.add('ied');suena(()=>{ruido(1.6,.8,{lp:900,a:50});tono(70,1.2,.8,{a:24});tono(3900,5,.018,{en:.6,sube:.5})});velo('polvo');setTimeout(()=>B.classList.remove('ied'),900)},
  estatica(z){z.p.classList.add('estatica');suena(()=>{ruido(.9,.09,{hp:900,lp:5200});ruido(.5,.06,{hp:900,en:1.1})})},
  dentro(z){z.p.classList.add('dentro');suena(()=>tono(174,2.4,.06,{sube:.9,a:176}))},
};
const zona={rojo:'z-rojo',blanco:'z-blanco',oscuro:'z-oscuro',frio:'z-frio',grises:'z-grises',sombra:'z-sombra',silencio:'z-silencio',susurro:'z-susurro',reflector:'z-reflector'};
for(const z of Z){if(z.f==='mano'){z.p.classList.add('a-mano');z.va=letras(z.p,46,()=>suena(()=>ruido(.03,.02,{hp:1800,lp:6500})))}if(z.f==='tierra'){z.p.classList.add('en-tierra');z.va=letras(z.p,520,()=>suena(()=>ruido(.3,.06,{hp:300,lp:2400})))}if(z.f==='rayado'){z.p.classList.add('rayado');z.va=letras(z.p,300,()=>suena(()=>ruido(.2,.08,{hp:1600})))}if(zona[z.f]&&!document.querySelector('.velo.'+zona[z.f]))velo(zona[z.f])}
let pide=0;const mira=()=>{pide=0;const l=innerHeight*.62;for(const z of Z){const y=z.p.getBoundingClientRect().top;if(zona[z.f]){const fin=z.h?z.h.getBoundingClientRect().top<l:Fin.getBoundingClientRect().bottom<l,on=y<l&&!fin;if(on!==z.on){z.on=on;B.classList.toggle(zona[z.f],on);if(z.f==='silencio')z.p.classList.toggle('sola',on)}if(z.f==='sombra'){const s=document.querySelector('.velo.z-sombra');s.style.setProperty('--s',lim((l-y)/(innerHeight*.5)))}}else if(!z.v&&y<innerHeight*(z.va?.8:.55)){z.v=1;if(y>-innerHeight*.4){if(z.va)z.va();else if(!quieto)una[z.f](z)}else if(z.va)z.va()}}};
const avisa=()=>{if(!pide)pide=requestAnimationFrame(mira)};addEventListener('scroll',avisa,{passive:true});addEventListener('resize',avisa);mira();

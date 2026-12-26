// La llamada de Krae: aparece, espera la mano en el vidrio, cuenta los minutos y se apaga. pasos: [id, estado]
import{lim,sua,mez,tono,lub,dub}from'./base.js';
export default function(P){
  const v=document.createElement('video');v.src='../cine/cabina.mp4';v.muted=v.loop=v.playsInline=true;v.preload='auto';const g=P.lienzo((w,h)=>Math.min(w*9/16,h*.42));let m=null,c=0,k=-1,t0=0,to=0;P.toca({baja(x,y){m=[x,y];if(P.est===0){tono(660,.12,.1);tono(880,.2,.1,{en:.13})}},mueve(x,y,a){if(a)m=[x,y]},sube(){m=null},tecla(){m=m?null:[P.w*.5,P.h*.55]}});
  P.entra=()=>{if(!P.quieto)v.play().catch(()=>{})};P.sale=()=>v.pause();
  P.vive((dt,t)=>{const j=P.paso();if(j!==k){k=j;t0=t}const s=P.est=P.pasos[j].v[0],e=P.quieto?9:t-t0,w=P.w,h=P.h;P.limpia('#000');const W=Math.min(w,h*16/9),x=(w-W)/2;
    if(s===0){for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;g.strokeStyle=`rgba(255,255,255,${(1-q)*.6})`;g.lineWidth=1.5;g.beginPath();g.arc(w/2,h/2,h*.1+q*h*.32,0,7);g.stroke()}P.disco(w/2,h/2,h*.1,'#fff');g.fillStyle='#000';g.beginPath();g.moveTo(w/2-h*.03,h/2-h*.045);g.lineTo(w/2+h*.048,h/2);g.lineTo(w/2-h*.03,h/2+h*.045);g.fill();return}
    const f=s===9?1-lim(e*3):lim(e*(s===1?1.6:9));if(v.readyState>1&&f>0){g.globalAlpha=f;g.imageSmoothingEnabled=false;g.drawImage(v,x,s===9?h/2-h*f/2:0,W,s===9?h*f:h);g.globalAlpha=1}if(s===9){if(e<.5){g.fillStyle=`rgba(255,255,255,${1-e*2})`;g.fillRect(x,h/2-1,W,2)}return}
    c=mez(c,m?1:0,lim(dt*5));if(c>.02&&m||c>.1){if(m)P.um=m;const[a,b]=P.um||[w/2,h/2],r=h*.075;const l=g.createRadialGradient(a,b,0,a,b,h*.42);l.addColorStop(0,`rgba(255,214,176,${.42*c})`);l.addColorStop(1,'#0000');g.fillStyle=l;g.fillRect(0,0,w,h);g.fillStyle=`rgba(255,226,200,${.55*c})`;g.save();g.translate(a,b);g.beginPath();g.roundRect(-r*.8,-r*.4,r*1.6,r*1.6,r*.5);for(let i=0;i<4;i++)g.roundRect(-r*.82+i*r*.42,-r*(1.65-Math.abs(i-1.5)*.18),r*.34,r*1.5,r*.17);g.fill();g.rotate(-.8);g.beginPath();g.roundRect(-r*1.5,-r*.1,r*1.2,r*.38,r*.19);g.fill();g.restore();if(m&&(to-=dt)<0){to=60/64;lub(.5);dub(.4,.3)}}
    if(P.T.length&&s>=2){const i=s-2;P.letra(i,x+W-14,22,{tam:Math.max(12,h*.052),al:'right'})}});
}

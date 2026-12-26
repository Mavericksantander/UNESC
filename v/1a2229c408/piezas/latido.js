// El corazón que sale de las paredes: líneas de hormigón que se mueven con cada golpe. d.bpm fijo, o d.pasos: [id, bpm, {corta, sueltos, v}]
import{lub,dub,lim}from'./base.js';
export default function(P){
  const g=P.lienzo(P.d.alto?(w,h)=>Math.min(h*P.d.alto,230):(w,h)=>Math.min(w*.52,h*.42)),G=[];let prox=0,fase=0,fijo=P.d.bpm,k=-1,muerto=false,bpm=P.d.bpm||P.pasos[0].v[0],v=1,sueltos=0;
  const golpe=(q,s)=>{G.push({t:P.t,q:q*v});if(G.length>14)G.shift();if(P.son)(s?dub:lub)(v)};
  P.altavoz();if(!P.pasos.length)P.toca({baja(){P.suena()}});else P.toca({baja(){P.suena()}});
  P.vive((dt,t)=>{
    if(P.pasos.length){const j=P.paso();if(j!==k){const o=P.pasos[j].v[1]||{};k=j;v=o.v??1;fijo=P.pasos[j].v[0];if(o.corta&&!muerto){golpe(1,0);muerto=true}else if(!o.corta&&fijo){muerto=false}sueltos=o.sueltos||0;if(sueltos){muerto=true;prox=t+.15}}}
    if(!muerto&&fijo){bpm+=(fijo-bpm)*lim(dt*1.4);if(t>prox){golpe(fase?.62:1,fase);const c=60/bpm;prox=t+(fase?c*.64:c*.36);fase^=1}}
    if(sueltos&&t>prox){golpe(sueltos===2?.62:1,sueltos===2);if(sueltos===3){sueltos=2;prox=t+.75}else sueltos=0}
    const w=P.w,h=P.h,n=Math.round(h/11),cx=w*.5,cy=h*.5;P.limpia('#020304');
    const luz=g.createRadialGradient(w,h*.5,0,w,h*.5,w*.75);luz.addColorStop(0,'#0d2a4488');luz.addColorStop(1,'#0000');g.fillStyle=luz;g.fillRect(0,0,w,h);g.lineWidth=1.15;
    for(let i=1;i<n;i++){const y0=i*h/n,dy=(y0-cy);let br=0;g.beginPath();
      for(let x=0;x<=w;x+=5){const r=Math.hypot(x-cx,dy*1.6);let a=0;for(const q of G){const e=t-q.t,f=e*430,z=(r-f)/46;if(z>-3&&z<3)a+=q.q*Math.exp(-z*z)*Math.cos(z*2.4)*Math.exp(-e*1.5)*(1-r/(w*.95))}br=Math.max(br,Math.abs(a));const y=y0-a*15;x?g.lineTo(x,y):g.moveTo(x,y)}
      g.strokeStyle=`rgba(${150+br*105|0},${188+br*60|0},${220+br*35|0},${.16+lim(br)*.7})`;g.stroke()}
  });
}

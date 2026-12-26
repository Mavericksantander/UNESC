// El planeta en puntos. d.v elige la escena.
import{azar,lim,sua,mez,tono,ruido,clic}from'./base.js';
import{puntos,esfera,CIUDAD,COSTA,tierra}from'./tierra.js';
const rojo='#ff4a3d',verde='#54e08a';
export default function(P){
  const v=P.d.v,R=azar(41+P.d.esc),g=P.lienzo(v==='europa'?(w,h)=>Math.min(w*.62,h*.6):P.pasos.length?(w,h)=>Math.min(w*.6,h*.4):(w,h)=>Math.min(w*.62,h*.62)),A=puntos();
  let lon=v==='amanecer'?-30:8,lat=v==='sur'?-8:14,vx=0,ant=null;
  const E=Array.from({length:240},()=>[R(),R(),R()]);
  const gira=t=>P.toca({baja(x,y){ant=[x,y]},mueve(x,y,a){if(!a||!ant)return;lon-=(x-ant[0])*.35;lat=lim(lat+(y-ant[1])*.25,-70,70);vx=(x-ant[0])*-.35;ant=[x,y]},sube(){ant=null},tecla(){lon+=40}});
  function globo(r,cx,cy,luz){
    for(const[x,y,z]of E){g.fillStyle=`rgba(255,255,255,${.12+z*.4})`;g.fillRect(x*P.w,y*P.h,1.1,1.1)}
    const b=g.createRadialGradient(cx,cy,r*.9,cx,cy,r*1.16);b.addColorStop(0,'#5d93ff30');b.addColorStop(1,'#0000');g.fillStyle=b;g.beginPath();g.arc(cx,cy,r*1.16,0,7);g.fill();g.fillStyle='#04070c';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
    const s=Math.max(1.1,r/118);for(const[a,o]of A){const p=esfera(a,o,lon,lat,r,cx,cy);if(p[2]<.02)continue;const l=luz?luz(a,o):1;g.fillStyle=`rgba(190,208,224,${(.16+p[2]*.55)*l})`;g.fillRect(p[0]-s/2,p[1]-s/2,s,s)}
  }
  if(v==='europa'){
    // Europa: contornos y las firmas que siguen apareciendo; tocar un punto lo hace sonar
    const q=['ginebra','lyon','milan','munich','zurich'].map(k=>[...CIUDAD[k],1]);while(q.length<150){const a=-9+R()*42,b=36+R()*26;if(tierra(a,b))q.push([a,b,.3+R()*.5])}
    const X=a=>(a+13)/46*P.w,Y=b=>P.h*.5+(Math.log(Math.tan(Math.PI/4+50*Math.PI/360))-Math.log(Math.tan(Math.PI/4+b*Math.PI/360)))*P.w/46*57.3;
    P.vive((dt,t)=>{P.limpia('#030507');g.strokeStyle='#ffffff10';g.lineWidth=1;for(let a=-10;a<40;a+=5)P.linea(X(a),0,X(a),P.h);for(let b=30;b<70;b+=5)P.linea(0,Y(b),P.w,Y(b));
      g.lineWidth=1.1;g.lineJoin='round';g.strokeStyle='#8fa6b8b0';g.fillStyle='#10171e';for(const c of COSTA){g.beginPath();c.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));g.fill();g.stroke()}
      const n=Math.min(q.length,5+t*7);for(let i=0;i<n;i++){const[a,b,z]=q[i],e=lim((n-i)/4),k=1+(1-e)*4;g.globalAlpha=e*(.65+.35*Math.sin(t*3+i));P.disco(X(a),Y(b),(1.6+z*2.4)*k*P.w/750,rojo);if(i<5){g.strokeStyle=rojo;g.lineWidth=1;g.beginPath();g.arc(X(a),Y(b),((t*.6+i*.21)%1)*22,0,7);g.globalAlpha=1-((t*.6+i*.21)%1);g.stroke()}}g.globalAlpha=1});return}
  if(v==='rojo'||v==='sur'){
    const C=Object.values(CIUDAD).map(c=>[...c]);let i=0;while(C.length<312){const p=A[R()*A.length|0];if(p[1]>(-40)&&p[1]<66)C.push([p[0]+R()*2,p[1]+R()*2])}
    gira();P.vive((dt,t)=>{
      if(!ant){lon+=vx*.9*(dt?1:0)+dt*3;vx*=.94}P.limpia();const r=P.h*.43,cx=P.w/2,cy=P.h/2;globo(r,cx,cy);
      const n=v==='sur'?312:Math.min(312,t*90);let caen=0;for(let i=0;i<n;i++){const[a,b]=C[i],p=esfera(a,b,lon,lat,r,cx,cy);if(p[2]<0)continue;const o=esfera(a,b,lon,lat,r*1.07,cx,cy),cay=v==='sur'&&i<209&&t>i*.012;g.strokeStyle=cay?rojo:v==='sur'?'#ff4a3d66':rojo;g.lineWidth=1;P.linea(p[0],p[1],o[0],o[1]);g.fillStyle=rojo;g.fillRect(p[0]-1.2,p[1]-1.2,2.4,2.4)}
      if(v==='sur'){g.strokeStyle='#fff';g.lineWidth=1.2;g.setLineDash([5,4]);g.beginPath();let s=0;for(let a=-180;a<=180;a+=4){const p=esfera(a,-40,lon,lat,r,cx,cy);if(p[2]>0){s?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);s=1}else s=0}g.stroke();g.setLineDash([])}
      const m=Math.round(v==='sur'?Math.min(209,t/.012):n);P.letra(String(v==='sur'?m:m),16,P.h-20,{tam:22,peso:500,c:rojo});if(v==='sur')P.letra('/ 312',16+String(m).length*14+8,P.h-19,{tam:13,c:'#ff4a3d99'})});return}
  if(v==='red'){
    // las plataformas disparan en orden y se apagan en el mismo orden
    const N=Array.from({length:108},(_,i)=>({a:i*137.5%360,b:Math.asin(1-2*(i+.5)/108)*57.3,on:i%108<41})),V=N.filter(n=>n.on),B=Array.from({length:120},()=>[-60+R()*150,-20+R()*70,R()]);let k=-1,t0=0,dicho=0;
    P.altavoz();P.vive((dt,t)=>{const j=P.paso();if(j!==k){k=j;t0=t}const e=P.quieto?99:t-t0,fase=P.pasos[k].v[0];lon+=dt*2;P.limpia();const r=P.h*.33,cx=P.w/2,cy=P.h/2;globo(r,cx,cy);
      const mue=fase<1?0:fase<2?Math.min(20,e<1?0:e<2?7:e<3?12:20):20,ap=fase<2?0:Math.min(41,Math.floor(e*3.2));
      B.forEach(([a,b,z],i)=>{if(i<mue)return;const q=esfera(a+Math.sin(t*.5+i%7)*9,b+Math.cos(t*.4+i%7)*5,lon,lat,r*(1.42+z*.22),cx,cy);g.fillStyle=rojo;g.globalAlpha=q[2]>-.3||Math.hypot(q[0]-cx,q[1]-cy)>r?1:0;g.fillRect(q[0]-1.3,q[1]-1.3,2.6,2.6)});g.globalAlpha=1;
      V.forEach((n,i)=>{const q=esfera(n.a+t*2,n.b,lon,lat,r*1.18,cx,cy),oc=q[2]<0&&Math.hypot(q[0]-cx,q[1]-cy)<r;if(oc)return;if(i<ap){const d=e-i/3.2;if(d<.35){g.globalAlpha=1-d/.35;P.disco(q[0],q[1],9*(1-d),'#fff');g.globalAlpha=1;if(P.son&&i>=dicho){dicho=i+1;tono(1900,.05,.05)}}return}
        P.disco(q[0],q[1],3,verde);if(fase===1&&e<3&&(e*2+i*.13)%1<.35){const z=esfera(n.a+t*2,n.b,lon,lat,r*1.5,cx,cy);g.strokeStyle='#54e08acc';g.lineWidth=1;P.linea(q[0],q[1],z[0],z[1])}});
      P.letra(String(41-ap),16,P.h-20,{tam:22,peso:500,c:verde});P.letra('/ 108',16+String(41-ap).length*14+8,P.h-19,{tam:13,c:'#54e08a88'})});return}
  if(v==='amanecer'){
    // arrastrar mueve el Sol: la línea del amanecer cruza el océano hasta la costa
    let s=-8,toc=false;P.toca({baja(x){toc=true;ant=[x]},mueve(x,y,a){if(a&&ant){s-=(x-ant[0])*.22;ant=[x]}},sube(){ant=null},tecla(){toc=true;s-=8}});lat=-24;lon=-52;
    P.vive((dt,t)=>{if(!toc)s=Math.max(-72,s-dt*4);s=lim(s,-110,20);P.limpia();const r=P.w*.62,cx=P.w*.5,cy=P.h*.32+r*.72;globo(r,cx,cy,(a,b)=>.6+1.4*lim(((a-s)+Math.sin(b*.06)*3)/26));
      g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();{const e=esfera(s+48,-20,lon,lat,r,cx,cy),q=g.createRadialGradient(e[0],e[1],0,e[0],e[1],r*.85);q.addColorStop(0,'#3f76b833');q.addColorStop(.7,'#22406a22');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,P.w,P.h)}g.restore();
      g.strokeStyle='#ffd9a0';for(let k=0;k<3;k++){g.globalAlpha=[.9,.35,.15][k];g.lineWidth=[1.4,6,16][k];g.beginPath();let m=0;for(let b=-75;b<=70;b+=3){const p=esfera(s-Math.sin(b*.06)*3,b,lon,lat,r,cx,cy);if(p[2]>0){m?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);m=1}else m=0}g.stroke()}g.globalAlpha=1;
      g.fillStyle='#ffe3b8';if(s<-69){const p=esfera(-70.1,-20.2,lon,lat,r,cx,cy);P.disco(p[0],p[1],2.6+Math.sin(t*3))}});return}
}

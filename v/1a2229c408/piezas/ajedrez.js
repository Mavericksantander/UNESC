// El tablero de casquillos sobre el hormigón, o de piedras sobre la tierra. d.antes: jugadas ya hechas; d.jugada: la que hace el lector; d.repite: las muestra una por una;
// d.toma: 'b' o 'n', puede tomar esas piezas pero vuelven a su sitio; d.caballo: salta por todo el tablero; d.pinta: primero hay que pintar las casillas.
import{azar,lim,sua,mez,metal,clic,ruido}from'./base.js';
const H={p:[.6,.17,0],n:[.92,.27,0,1],b:[1.12,.18,.62],r:[.78,.26,0],q:[1.42,.22,.66],k:[1.75,.23,.7]};
const c=s=>[s.charCodeAt(0)-97,+s[1]-1];
export default function(P){
  const d=P.d,R=azar(7+(d.esc||1)),tierra=!!d.tierra,piezas=[];
  const g=P.lienzo((w,h)=>Math.min(w*.62,h*.6),true);
  const F='rnbqkbnr';
  function arma(){piezas.length=0;const fen=d.fen||'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';fen.split('/').forEach((l,i)=>{let x=0;for(const q of l){if(+q)x+=+q;else piezas.push({k:q.toLowerCase(),b:q!==q.toLowerCase(),x:x++,y:7-i,z:0,s:R()})}});for(const j of d.antes||[])mueve(j,true)}
  const en=(x,y)=>piezas.find(p=>p.x===x&&p.y===y&&!p.fuera);
  function mueve(j,ya){const[a,b]=[c(j.slice(0,2)),c(j.slice(2,4))],p=en(...a),q=en(...b);if(q)q.fuera=true;if(!p)return;if(ya){p.x=b[0];p.y=b[1]}else{p.de=[p.x,p.y];p.x=b[0];p.y=b[1];p.an=0;ult=[a,b]}}
  let ult=null,mano=null,hecha=false,cola=[],espera=0,pint=new Set(),E,Bg;arma();if(d.antes?.length&&!d.repite){const j=d.antes.at(-1);ult=[c(j.slice(0,2)),c(j.slice(2,4))]}
  if(d.repite){piezas.length=0;const v=d.antes;d.antes=[];arma();d.antes=v;P.entra=()=>{cola=[...v];piezas.length=0;const w=d.antes;d.antes=[];arma();d.antes=w;ult=null;espera=1}}
  // cámara: mira el tablero desde el lado de las blancas
  let foc,cx,cy;const incl=.92,dist=13.2;
  P.mide=()=>{foc=Math.min(P.w*1.2,P.h*1.86);cx=P.w/2;cy=P.h*.475;Bg=null};P.mide();
  const pr=(x,y,z)=>{const X=x-4,Y=y-4,co=Math.cos(incl),si=Math.sin(incl),v=Y*si+z*co-.12,e=dist+Y*co-z*si;return[cx+X*foc/e,cy-v*foc/e,foc/e]};
  const inv=(sx,sy)=>{let y=4;for(let i=0;i<24;i++){const q=pr(4,y,0);y+=(q[1]-sy)/q[2]/Math.sin(incl)*.9}const q=pr(4,y,0);return[(sx-cx)/q[2]+4,y]};
  function fondo(){
    Bg=document.createElement('canvas');Bg.width=P.c.width;Bg.height=P.c.height;const b=Bg.getContext('2d');b.scale(P.c.width/P.w,P.c.width/P.w);const r=azar(3);
    b.fillStyle=tierra?'#5a4330':'#5c5d5b';b.fillRect(0,0,P.w,P.h);
    for(let i=0;i<P.w*P.h/26;i++){const v=r();b.fillStyle=tierra?(v>.5?'#7a5e442e':'#2e1f1430'):(v>.5?'#8b8c8826':'#2b2c2c26');const s=1+r()*(tierra?3.4:2.4);b.fillRect(r()*P.w,r()*P.h,s,s*.7)}
    if(!tierra)for(let i=0;i<9;i++){b.strokeStyle='#2f30301c';b.lineWidth=1;b.beginPath();let x=r()*P.w,y=r()*P.h;b.moveTo(x,y);for(let k=0;k<9;k++){x+=(r()-.4)*46;y+=(r()-.4)*22;b.lineTo(x,y)}b.stroke()}
    const v=b.createRadialGradient(cx,cy*.8,P.h*.25,cx,cy,P.w*.72);v.addColorStop(0,'#0000');v.addColorStop(1,'#000b');b.fillStyle=v;b.fillRect(0,0,P.w,P.h);
    const L=(a,z,n=1)=>{for(let q=0;q<n;q++){b.beginPath();for(let k=0;k<=8;k++){const t=k/8,p=pr(mez(a[0],z[0],t)+(r()-.5)*.045,mez(a[1],z[1],t)+(r()-.5)*.045,0);k?b.lineTo(p[0],p[1]):b.moveTo(p[0],p[1])}b.stroke()}};
    b.strokeStyle=tierra?'#24170ccc':'#1a1b1cbb';b.lineWidth=tierra?2.4:1.1;for(let i=0;i<=8;i++){L([i,0],[i,8],tierra?1:2);L([0,i],[8,i],tierra?1:2)}
    if(!tierra)for(let x=0;x<8;x++)for(let y=0;y<8;y++)if((x+y)%2===0&&(!d.pinta||pint.has(x+y*8))){b.strokeStyle='#141516b0';b.lineWidth=1.25;for(let k=0;k<13;k++){const t=(k+.5)/13*1.9-.45;const a=[lim(t,.03,.97),lim(t-.97,.03,.97)],z=[lim(t-.97,.03,.97),lim(t,.03,.97)];L([x+a[0],y+a[1]],[x+z[0],y+z[1]])}}
  }
  function pieza(p,x,y,z){
    const col=p.b?['#7a5a22','#e2bd6a','#fff0bd','#a67c33','#4d3711']:['#17150f','#6d6250','#a3957a','#40392d','#0c0b08'];const o=pr(x,y,0),som=z*.5;
    g.fillStyle=`rgba(0,0,0,${.42-lim(z)*.2})`;g.beginPath();g.ellipse(o[0]+(.16+som*.4)*o[2],o[1]+.05*o[2],(.3+som*.12)*o[2],(.17+som*.05)*o[2],0,0,7);g.fill();
    if(tierra){const q=pr(x,y,z+.12);g.fillStyle=p.b?'#c9beac':'#2f2a27';g.beginPath();g.ellipse(q[0],q[1],(.27+p.s*.06)*q[2],(.2+p.s*.04)*q[2],p.s*3,0,7);g.fill();g.fillStyle=p.b?'#f1e9da99':'#6b605899';g.beginPath();g.ellipse(q[0]-.07*q[2],q[1]-.06*q[2],.13*q[2],.07*q[2],p.s*3,0,7);g.fill();return}
    const[h,r,cu,mu]=H[p.k],a=pr(x,y,z),t=pr(x,y,z+h),ap=.56;
    const cuerpo=(y0,y1,r0,r1)=>{const g2=g.createLinearGradient(a[0]-r0,0,a[0]+r0,0);[0,.22,.38,.7,1].forEach((s,i)=>g2.addColorStop(s,col[[0,1,2,3,4][i]]));g.fillStyle=g2;g.beginPath();g.moveTo(a[0]-r0,y0);g.lineTo(a[0]-r1,y1);g.ellipse(a[0],y1,r1,r1*ap*.6,0,Math.PI,0,true);g.lineTo(a[0]+r0,y0);g.ellipse(a[0],y0,r0,r0*ap,0,0,Math.PI);g.fill()};
    const S=a[2],alto=a[1]-t[1],Y=f=>a[1]-alto*f;
    cuerpo(Y(0),Y(.05),r*1.07*S,r*1.07*S);cuerpo(Y(.05),Y(.1),r*.9*S,r*.9*S);
    if(cu){cuerpo(Y(.09),Y(cu),r*S,r*.95*S);cuerpo(Y(cu),Y(cu+.1),r*.95*S,r*.56*S);cuerpo(Y(cu+.1),Y(1),r*.56*S,r*.54*S)}else cuerpo(Y(.1),Y(1),r*S,r*.97*S);
    const rb=(cu?r*.54:r*.97)*S;g.fillStyle=col[3];g.beginPath();g.ellipse(t[0],t[1],rb,rb*ap,0,0,7);g.fill();g.fillStyle='#070604';g.beginPath();g.ellipse(t[0],t[1],rb*.78,rb*ap*.76,0,0,7);g.fill();
    if(mu){g.fillStyle='#0a0805';g.beginPath();g.moveTo(a[0]-.02*S,a[1]+r*ap*S*.94);g.lineTo(a[0]+.07*S,a[1]+r*ap*S*.9);g.lineTo(a[0]+.03*S,Y(.17)+r*ap*S);g.fill()}
  }
  const salta=p=>{const o=[];for(const[a,b]of[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]]){const x=p.x+a,y=p.y+b;if(x>=0&&x<8&&y>=0&&y<8&&!en(x,y))o.push([x,y])}return o};
  const suyo=p=>d.jugada&&!hecha?(p.x===c(d.jugada)[0]&&p.y===c(d.jugada)[1]):d.caballo?p.k==='n'&&p.b:d.toma?p.b===(d.toma==='b'):false;
  const pinta=(x,y)=>{const[a,b]=inv(x,y).map(Math.floor),k=a+b*8;if(a<0||a>7||b<0||b>7||(a+b)%2||pint.has(k))return;pint.add(k);Bg=null;ruido(.09,.06,{lp:2600,hp:700})};
  function baja(x,y){
    if(d.pinta){pinta(x,y);return pint.size<32}
    let m=null,md=1e9;for(const p of piezas)if(!p.fuera){const a=pr(p.x+.5,p.y+.5,0),b=pr(p.x+.5,p.y+.5,tierra?.2:H[p.k][0]),dx=Math.abs(x-a[0]),dy=y<b[1]?b[1]-y:y>a[1]?y-a[1]:0,q=Math.hypot(dx,dy)-(suyo(p)?14:0)+(a[1]<y-30?9:0);if(q<md){md=q;m=p}}
    if(!m||md>24){if(d.repite){P.entra();espera=.2}return false}
    if(!suyo(m)){m.br=1;tierra?clic(.5):metal(.4);if(d.repite){P.entra();espera=.4}return false}
    mano={p:m,x,y,alto:0};metal(.35)}
  function suelta(x,y){
    if(!mano)return;const p=mano.p,[a,b]=inv(x,y-0).map(Math.floor);let ok=null;
    if(d.jugada&&!hecha){const z=c(d.jugada.slice(2));if(Math.hypot(a-z[0],b-z[1])<1.1)ok=z}else if(d.caballo)ok=salta(p).find(q=>q[0]===a&&q[1]===b);
    const q=inv(x,y);p.de=[q[0]-.5,q[1]-.5];p.alza=.8;p.an=0;if(ok){ult=[[p.x,p.y],ok];const w=en(...ok);if(w)w.fuera=true;p.x=ok[0];p.y=ok[1];if(d.jugada)hecha=true;if(d.sigue&&!cola.length){cola=[d.sigue];espera=2.2}}mano=null;P.usada()}
  P.toca({baja,mueve(x,y,a){if(d.pinta){if(a)pinta(x,y);return}if(mano&&a){mano.x=x;mano.y=y}},sube:suelta,
    tecla(){if(d.pinta){for(let i=0;i<64;i++)if((i%8+(i>>3))%2===0)pint.add(i);Bg=null}else if(d.jugada&&!hecha){mueve(d.jugada);hecha=true;metal(.5);if(d.sigue){cola=[d.sigue];espera=2.2}}else if(d.repite)P.entra()}});
  P.vive(dt=>{
    if(!Bg)fondo();g.drawImage(Bg,0,0,P.w,P.h);if(cola.length&&(espera-=dt||.0)<0||(P.quieto&&cola.length)){do mueve(cola.shift(),P.quieto);while(P.quieto&&cola.length);espera=1.15}
    if(d.pinta&&pint.size<32)return;
    const casa=(x,y,s)=>{const q=[pr(x+.06,y+.06,0),pr(x+.94,y+.06,0),pr(x+.94,y+.94,0),pr(x+.06,y+.94,0)];g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(s===2){g.strokeStyle='#fff9';g.lineWidth=1.4;g.stroke()}else{g.fillStyle=s;g.fill()}};
    if(ult){casa(...ult[0],'#ffffff14');casa(...ult[1],'#ffffff24')}
    if(d.jugada&&!hecha){const a=c(d.jugada),z=c(d.jugada.slice(2));casa(...a,`rgba(255,255,255,${.12+.08*Math.sin(P.t*3)})`);if(mano)casa(...z,2)}
    if(d.caballo){const p=mano?.p||piezas.find(p=>p.k==='n'&&p.b&&(!ult||p.x===ult[1][0]&&p.y===ult[1][1]))||piezas.find(p=>p.k==='n'&&p.b);for(const q of salta(p))casa(...q,mano?2:'#ffffff12')}
    for(const p of piezas.filter(p=>!p.fuera).sort((a,b)=>b.y-a.y||a.x-b.x)){
      let x=p.x+.5,y=p.y+.5,z=0;
      if(mano?.p===p){mano.alto=mez(mano.alto,.8,lim(dt*12));const q=inv(mano.x,mano.y+mano.alto*.35*foc/dist);x=q[0];y=q[1];z=mano.alto}
      else if(p.an!=null){p.an+=dt*2.2||1;const t=sua(p.an);x=mez(p.de[0]+.5,x,t);y=mez(p.de[1]+.5,y,t);z=p.alza?p.alza*(1-t):Math.sin(t*Math.PI)*.9;if(p.an>=1){p.an=null;p.alza=0;tierra?clic(.4):P.t>1&&P.el.classList.contains('usada')&&metal(.6)}}
      else if(p.br){p.br=Math.max(0,p.br-dt*4);z=Math.sin(p.br*Math.PI)*.16}
      pieza(p,x,y,z)}
  });
}

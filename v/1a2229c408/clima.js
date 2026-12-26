// Lo que la escena tiene alrededor, detrás del texto: data-clima="niebla:párrafo donde termina otro:…". Ninguna letra se mueve ni cambia de color.
// Cada dibujo recibe (a: cuánto se ve, t: segundos, dt, k: cuánto del tramo ya se leyó, de 0 a 1). Solo la penumbra va por delante, y deja libre la franja donde se lee.
const D=document,Z=[...D.querySelectorAll('[data-clima]')].flatMap(p=>p.dataset.clima.split(' ').map(x=>{const[q,h]=x.split(':');return{p,q,h:D.getElementById(h),v:0,k:0}}));
const c=D.createElement('canvas'),som=D.createElement('div');c.className='clima';som.className='penumbra';for(const x of[c,som]){x.setAttribute('aria-hidden','true')}
const g=c.getContext('2d'),R=Math.random,PI=Math.PI,min=Math.min,max=Math.max,sin=Math.sin,tope=(v,a=0,b=1)=>min(b,max(a,v)),tr=(v,a,b)=>tope((v-a)/(b-a));let W,H,M,P={},viva=false,t0=0;
const claro=()=>D.body.classList.contains('claro'),tinta=(a,osc='255,255,255',cl='30,40,50')=>`rgba(${claro()?cl:osc},${a})`,suave=(t,v)=>.5+.5*sin(t*v)*sin(t*v*.37+1.3);
const mide=()=>{const k=min(1.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;M=max(W,H);c.width=W*k;c.height=H*k;g.setTransform(k,0,0,k,0,0);P={}};
const N=(q,n,f)=>P[q]??=Array.from({length:Math.round(n*min(1,W/1100)+n*.25)},f),flota=()=>({x:R()*W,y:R()*H,z:.35+R()*.65,f:R()*6.28}),tapa=(f,y=0,h=H)=>{g.fillStyle=f;g.fillRect(0,y,W,h)};
const brillo=(x,y,r,col,a,cl=col)=>{if(a<.002)return;const b=g.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,tinta(a,col,cl));b.addColorStop(.45,tinta(a*.42,col,cl));b.addColorStop(1,tinta(0,col,cl));g.fillStyle=b;g.fillRect(x-r,y-r,r*2,r*2)};
const baja=(y0,y1,...L)=>{const b=g.createLinearGradient(0,y0,0,y1);L.forEach((x,i)=>b.addColorStop(i/(L.length-1),x));return b};
const curva=(a,sube,luz)=>{const r=M*1.5,y=H*(1.02-sube)+r,x=W*.5;g.save();const b=g.createRadialGradient(x,y,r*.94,x,y,r*1.05);b.addColorStop(0,`rgba(18,52,96,${a*.5})`);b.addColorStop(.42,`rgba(70,140,205,${a*(.42+luz*.2)})`);b.addColorStop(.55,`rgba(178,216,250,${a*(.36+luz*.22)})`);b.addColorStop(.62,`rgba(80,150,230,${a*.22})`);b.addColorStop(1,'rgba(40,90,180,0)');tapa(b);g.restore()};
const llama=(x,y,h,a,t)=>{const s=h*(1+.09*sin(t*7.3)+.06*sin(t*12.1)),d=sin(t*3.1)*h*.07;brillo(x,y-s*.5,h*7,'255,176,92',a*.2,'214,120,40');g.beginPath();g.moveTo(x-h*.17,y);g.quadraticCurveTo(x-h*.3,y-s*.45,x+d,y-s);g.quadraticCurveTo(x+h*.3,y-s*.45,x+h*.17,y);g.closePath();g.fillStyle=baja(y,y-s,`rgba(120,150,255,${a*.5})`,`rgba(255,205,120,${a*.9})`,`rgba(255,240,200,${a*.8})`);g.fill()};
// alta, delgada, de brazos y cuello largos: sólida en el centro y translúcida en los bordes. s: el instante en que se vuelve sólida
const CUERPO=[[0,-.93,.036,.06],[0,-.845,.017,.06],[-.05,-.775,.05,.032],[.05,-.775,.05,.032],[0,-.68,.078,.13],[0,-.53,.052,.12],[-.034,-.26,.03,.27],[.034,-.26,.03,.27],[-.1,-.58,.019,.25],[.1,-.58,.019,.25]];
const figura=(x,y,h,a,s,t)=>{const col=claro()?'50,84,112':'150,196,228';for(let i=s?0:2;i>=0;i--)for(const[u,v,rx,ry]of CUERPO){const d=s?0:sin(v*13+t*3.1+i*2.2)*.022*(i+.6);g.save();g.translate(x+(u+d)*h,y+v*h);g.scale(rx*h*1.35,ry*h*1.12);const b=g.createRadialGradient(0,0,0,0,0,1);b.addColorStop(0,`rgba(${col},${a*(s?.62:.2)})`);b.addColorStop(.55,`rgba(${col},${a*(s?.42:.11)})`);b.addColorStop(1,`rgba(${col},0)`);g.fillStyle=b;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()}for(const[i,j]of[[-.017,-.945],[.017,-.945],[0,-.915]])brillo(x+i*h,y+j*h,h*.026,'150,215,255',a,'30,110,190')};
const dibuja={
  nieve(a,t,dt){for(const p of N('nieve',70,flota)){p.y+=dt*(18+p.z*32);p.x+=sin(t*.6+p.f)*dt*16;if(p.y>H+5){p.y=-5;p.x=R()*W}g.fillStyle=tinta(a*.55*p.z,'235,242,250','90,110,130');g.beginPath();g.arc(p.x,p.y,.7+p.z*1.5,0,7);g.fill()}},
  polvo(a,t,dt){const l=g.createLinearGradient(0,0,W,0);l.addColorStop(0,'rgba(196,122,80,0)');l.addColorStop(suave(t,.23)*.6+.2,`rgba(196,122,80,${a*.27})`);l.addColorStop(1,'rgba(196,122,80,0)');tapa(l);for(const p of N('polvo',90,flota)){p.x+=dt*(60+p.z*150);p.y+=sin(t+p.f)*dt*9;if(p.x>W+6){p.x=-6;p.y=R()*H}g.fillStyle=tinta(a*.6*p.z,'224,172,128','130,86,56');g.fillRect(p.x,p.y,3*p.z,1.3)}},
  incendio(a,t){tapa(baja(H*.45,H,'rgba(255,96,24,0)',`rgba(255,104,36,${a*(.13+.05*suave(t,1.7))})`))},
  niebla(a,t){for(let i=0;i<5;i++)brillo(((t*(5+i*2)+i*W*.31)%(W*1.6))-W*.3,H*(.3+.16*i),M*.42,'190,205,215',a*.12,'120,135,145')},
  humo(a,t){for(let i=0;i<6;i++){const f=(t*.045+i/6)%1;brillo(W*(.12+.16*i)+sin(t*.3+i)*40,H*(1.15-f*1.2),W*.12+f*W*.2+60,'158,154,150',a*.27*sin(f*PI),'90,88,86')}},
  // la luz que falla baja poco y despacio: nada en la página destella más de dos veces por segundo
  parpadeo(a,t){const f=max(0,sin(t*1.9)*sin(t*5.3)*sin(t*.71)-.25);tapa(tinta(a*(.05+f*.18),'200,222,235','20,30,40'))},
  amanecer(a,t,dt,k){brillo(W*.5,H*(1.25-k*.5),M*.95,'255,176,108',a*(.14+k*.3),'255,170,90')},
  estrellas(a,t){for(const p of N('estrellas',170,flota)){g.fillStyle=tinta(a*p.z*(.45+.45*suave(t+p.f*9,.7)),'255,255,255','40,50,70');const r=p.z>.93?1.6:.9;g.fillRect(p.x,p.y,r,r)}},
  azul(a,t){brillo(W*1.02,H*.42,M*.78,'70,140,255',a*(.27+.05*suave(t,.9)),'60,120,230')},
  verde(a){const x=W>900?W*.5+(W*.5-20)*.86:W-16;brillo(x,H*.3,130,'70,255,140',a*.28,'20,150,70');brillo(x,H*.3,7,'150,255,190',a,'20,150,70')},
  orbita(a,t,dt,k){dibuja.estrellas(a*.6,t);curva(a,.2+k*.05,k)},
  // la nave sube con la lectura: tierra, aire y vacío
  subida(a,t,dt,k){const v=[tr(k,.35,0),min(tr(k,.12,.45),tr(k,.9,.6)),tr(k,.7,1)];tapa(baja(0,H,`rgba(110,74,44,${a*.12*v[0]})`,`rgba(140,92,52,${a*.4*v[0]})`));tapa(baja(0,H,`rgba(40,96,190,${a*.42*v[1]})`,`rgba(120,190,255,${a*.36*v[1]})`));if(v[2]>0){dibuja.estrellas(a*v[2],t);curva(a*v[2],.2,.4)}},
  cielo(a,t,dt,k){tapa(baja(0,H,`rgba(84,150,226,${a*(.18+.26*k)})`,`rgba(170,210,244,${a*(.08+.18*k)})`,'rgba(170,210,244,0)'))},
  sal(a,t,dt,k){tapa(tinta(a*(.05+.13*sin(k*PI)),'244,246,250','0,0,0'));brillo(W*.5,-H*.1,M*.9,'250,250,252',a*.2,'120,120,120')},
  tabaco(a,t){brillo(W*.5,-H*.12,M*.85,'232,178,84',a*.24,'214,150,40');for(let i=0;i<4;i++){const f=(t*.03+i/4)%1;brillo(W*(.2+f*.7),H*(.24+.13*i+.05*sin(t*.4+i*2)),W*.16+90,'214,196,160',a*.1*sin(f*PI),'120,96,60')}},
  vapor(a,t){const x=W>900?W*.5+(W*.5-20)*.8:W*.92,y=H*.86;g.lineCap='round';for(let i=0;i<3;i++){g.beginPath();for(let j=0;j<=26;j++){const q=j/26,X=x+(i-1)*11+sin(q*5.2-t*1.1+i*1.7)*q*17,Y=y-q*H*.26;j?g.lineTo(X,Y):g.moveTo(X,Y)}g.strokeStyle=baja(y,y-H*.26,tinta(0),tinta(a*.24),tinta(0));g.lineWidth=4;g.stroke()}},
  // tres ventanas altas: las franjas cruzan la página con las horas que pasan
  franjas(a,t,dt,k){for(let i=0;i<3;i++){const x=W*(-.22+k*.75+i*.3),w=W*.1+34;g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w+H*.42,H);g.lineTo(x+H*.42,H);g.closePath();g.fillStyle=baja(0,H,tinta(a*.17,'255,226,176','190,140,60'),tinta(a*.05,'255,226,176','190,140,60'));g.fill()}},
  postes(a,t){const T=2.6,L=max(420,W*.55),o=(t/T%1)*L,y=H*.93,h=H*.3;tapa(baja(H*.62,H,'rgba(196,150,92,0)',`rgba(196,150,92,${a*.15})`));g.strokeStyle=tinta(a*.25,'205,196,180','70,60,45');for(let i=-1;i<W/L+2;i++){const x=W-(i*L+o);g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.stroke();g.lineWidth=2.5;g.beginPath();g.moveTo(x-26,y-h*.93);g.lineTo(x+26,y-h*.93);g.stroke();g.lineWidth=1;for(const d of[-24,24]){g.beginPath();g.moveTo(x+d,y-h*.94);g.quadraticCurveTo(x+d+L/2,y-h*.6,x+d+L,y-h*.94);g.stroke()}}g.lineWidth=1;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()},
  fase(a,t){const s=.75+.25*sin(t*.8);tapa(tinta(a*.075*s,'60,235,215','0,110,100'));brillo(0,H*.8,M*.6,'50,225,210',a*.2*s,'0,130,120');brillo(W,H*.25,M*.6,'60,190,240',a*.17*s,'0,110,140')},
  // sólidos un instante cada 2,3 segundos, el intervalo que da Echo en la escena 41
  espectro(a,t,dt,k){const s=t%2.3<.42,h=min(H*.62,430),L=W>900?[.085,.915]:[.12,.9];L.forEach((x,i)=>figura(W*x+sin(t*.35+i*2)*16,H*(.9-.03*i),h*(1-.12*i),a*(W>900?.8:.42),s,t+i))},
  ojos(a,t){const y=H*.3,x=W>900?W*.93:W*.86,m=t%7<.16?.1:1;for(const d of[-13,13])brillo(x+d,y,15,'255,255,255',a*.85*m,'60,70,80')},
  punto(a,t,dt,k){const x=W*(-.05+1.1*k),y=H*(.34+.04*sin(k*9));brillo(x,y,46,'255,40,24',a*.35);brillo(x,y,5,'255,96,80',a)},
  hojas(a,t,dt,k){for(const p of N('hojas',26,()=>({...flota(),r:60+R()*130}))){const x=p.x+sin(t*.35+p.f)*14,y=p.y+sin(t*.27+p.f*2)*9;brillo(x,y,p.r,k>.6?'255,186,110':'214,226,150',a*(.05+.06*p.z)*(1.1-k*.45),'70,96,40')}},
  // 138 latidos por minuto, los que cuenta Sekhmet; baja con la lectura
  pulso(a,t,dt,k){z_pulso+=dt*(138-62*tr(k,.05,.45)+40*tr(k,.62,.7))/60;const f=z_pulso%1,v=Math.exp(-f*5)+.6*Math.exp(-max(0,f-.3)*7)*(f>.3),b=g.createRadialGradient(W/2,H/2,min(W,H)*.35,W/2,H/2,M*.75);b.addColorStop(0,'rgba(190,40,52,0)');b.addColorStop(1,`rgba(190,40,52,${a*(.07+.12*min(1,v))})`);tapa(b)},
  onda(a,t,dt,k){for(let i=0;i<3;i++){const f=k*1.25-i*.14;if(f>0&&f<1){g.strokeStyle=tinta(a*.36*(1-f),'190,215,235','60,80,100');g.lineWidth=1.5;g.beginPath();g.arc(W/2,H*.6,f*M*.6,0,7);g.stroke()}}},
  // dos velas al pie; se gastan con la lectura y se apagan una después de la otra
  velas(a,t,dt,k){[[.4,.97],[.6,.76]].forEach(([x,fin],i)=>{const alto=H*(.13-.075*k),X=W*(W>900?(i?.9:.1):(i?.84:.16)),Y=H*.97;g.fillStyle=tinta(a*.34,'236,226,204','150,130,96');g.fillRect(X-9,Y-alto,18,alto);const v=tr(k,fin,fin-.05);if(v>0)llama(X,Y-alto-2,27,a*v,t+i*3);else brillo(X,Y-alto-10,30,'170,170,170',a*.1)});if(k>.9)tapa(baja(0,H,tinta(a*tr(k,.9,1)*.12,'150,170,190'),tinta(0)))},
  // naves en columna, finas y lejanas, todas a la vez
  columnas(a,t,dt,k){tapa(baja(0,H,`rgba(150,176,200,${a*.3})`,`rgba(150,176,200,${a*.16})`));for(const p of N('columnas',60,flota)){if(p.f/6.28>k*1.15+.12)continue;const h=H*(.05+.14*p.z),y=((p.y+t*(4+p.z*5))%(H*.9))-h;g.fillStyle=tinta(a*(.5+.5*p.z),'4,6,10','30,40,52');g.strokeStyle=tinta(a*.16*p.z,'190,212,232','30,40,52');g.beginPath();g.rect(p.x,y,1.5+3.5*p.z,h);g.fill();g.stroke()}},
  grieta(a,t,dt,k){const L=N('grieta',44,()=>({j:R()-.5}));g.beginPath();const n=L.length,u=n*tope(k*1.05);for(let i=0;i<=u&&i<n;i++){const x=W*i/(n-1),y=H*.13+L[i].j*30+sin(i*.8)*13;i?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle=tinta(a*.5,'196,190,180','60,56,50');g.lineWidth=1.5;g.stroke();for(const p of N('cal',26,flota)){p.y+=dt*(40+60*p.z);if(p.y>H*.75||p.x>W*k){p.y=H*.13;p.x=R()*W*k}g.fillStyle=tinta(a*.42*p.z*(1-p.y/H),'210,204,192','90,84,74');g.fillRect(p.x,p.y,1.4,1.4)}},
  nocturna(a,t){tapa(claro()?`rgba(20,90,40,${a*.14})`:`rgba(40,190,90,${a*.13})`);brillo(W/2,H*.5,M*.55,'110,255,150',a*.12,'20,110,50');for(let i=0;i<170;i++){g.fillStyle=`rgba(150,255,180,${a*.13*R()})`;g.fillRect(R()*W,R()*H,1.5,1.5)}g.fillStyle=`rgba(0,0,0,${a*.16})`;for(let y=(t*18)%4-4;y<H;y+=4)g.fillRect(0,y,W,1)},
  // la luz de afuera entra por la escotilla y se angosta hasta que cierra
  escotilla(a,t,dt,k){const w=W*.26*(1-k)+1,x=W*.5,b=g.createLinearGradient(x-w*2,0,x+w*2,0);b.addColorStop(0,'rgba(255,240,214,0)');b.addColorStop(.35,`rgba(255,240,214,${a*.13})`);b.addColorStop(.5,`rgba(255,248,232,${a*.21})`);b.addColorStop(.65,`rgba(255,240,214,${a*.13})`);b.addColorStop(1,'rgba(255,240,214,0)');tapa(claro()?`rgba(0,0,0,${a*.05*k})`:b)},
  // cinco pares de botas y, entre ellas, unas chicas que van derecho a la rampa
  huellas(a,t,dt,k){const n=15,h=H*.82/n,pie=(x,y,s,v)=>{g.fillStyle=tinta(a*v,'188,160,126','110,84,56');g.beginPath();g.ellipse(x,y-s*.42,s*.3,s*.46,0,0,7);g.ellipse(x,y+s*.42,s*.24,s*.25,0,0,7);g.fill()};for(let i=0;i<n*tope(k*1.3);i++){const y=H*.95-i*h;for(let q=0;q<5;q++){const x=W*(.5+(q-2)*.155)+sin(i*.9+q*2)*9;pie(x+(i%2?11:-11),y+q*7%19,17,.17)}if(i<n-3)pie(W*.577+(i%2?6:-6),y,9.5,.5)}g.strokeStyle=tinta(a*.3,'188,160,126','110,84,56');g.lineWidth=3;for(const x of[.3,.7]){g.beginPath();g.moveTo(W*x,H*.02);g.lineTo(W*x,H*.12);g.stroke()}},
};
let z_pulso=0,ant=0;const paso=ms=>{
  if(!viva)return;requestAnimationFrame(paso);if(D.hidden||ms-ant<23)return;const dt=min(.05,(ms-ant)/1000);ant=ms;t0+=dt;g.clearRect(0,0,W,H);let al=0,s=0;
  for(const z of Z){z.v+=((z.on?1:0)-z.v)*min(1,dt*1.3);z.k+=(z.m-z.k)*min(1,dt*4);if(z.v>.01){al=1;if(z.q==='penumbra')s=max(s,z.v);else dibuja[z.q](z.v,t0,dt,z.k)}}
  som.style.opacity=s;if(!al){viva=false;g.clearRect(0,0,W,H)}};
const mira=()=>{pide=0;const l=H*.66;for(const z of Z){const y=z.p.getBoundingClientRect().top,f=z.h.getBoundingClientRect().bottom;z.on=y<l&&f>H*.12;z.m=tope((l-y)/max(1,f-y));if(z.on&&z.v<.01)z.k=z.m;if(z.on&&!viva){viva=true;ant=performance.now();requestAnimationFrame(paso)}}};
let pide=0;const avisa=()=>{if(!pide)pide=requestAnimationFrame(mira)};
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){D.body.prepend(som,c);mide();addEventListener('scroll',avisa,{passive:true});addEventListener('resize',()=>{mide();avisa()});mira()}

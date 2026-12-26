// Un reproductor oficial de YouTube con su crédito. A YouTube no se le pide nada hasta el primer toca().
//   quieto --toca()--> activo (cargando, anuncio o canción) --para(), pausa, final, reproducción bloqueada o error--> quieto
//   quieto --play dentro del reproductor--> activo
// «activo» parte cuando se pide y no cuando YouTube confirma: durante un anuncio YouTube informa que el video no ha empezado, pero algo suena y tiene que poder callarse.
let api=null;
const carga=()=>api??=new Promise((si,no)=>{const s=document.createElement('script');window.onYouTubeIframeAPIReady=si;s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{api=null;s.remove();no(new Error('YouTube no responde'))};document.head.append(s)});
const nodo=(k,...h)=>{const n=document.createElement(k);n.append(...h);return n};
// d: yt (el video), titulo, fuente, fin (segundo en que termina). al: a quién avisar cuando suena, para, acaba, pasa el tiempo o falla.
export function tubo(d,al){
  const caja=nodo('div'),a=nodo('a',`${d.fuente} en YouTube`),figura=nodo('figure',caja,nodo('figcaption',`${d.titulo}. `,a));
  figura.className='tubo';a.href=`https://www.youtube.com/watch?v=${d.yt}`;a.target='_blank';a.rel='noopener';
  let Y=null,lista=null,inicio=false,base=null,vol=null,reloj=0;
  const pon=v=>{vol=v;if(v!=null)Y?.setVolume(v*100)};
  const aquieta=aviso=>{clearInterval(reloj);if(t.activo){t.activo=false;al[aviso]?.()}};
  const fallo=e=>{clearInterval(reloj);t.activo=false;Y=lista=null;caja.replaceChildren(nodo('p','YouTube no permite verlo en esta página. Ábrelo desde el enlace de abajo.'));al.falla(e)};
  const monta=()=>carga().then(()=>new Promise((si,no)=>{
    const hueco=nodo('div'),tarda=setTimeout(()=>no(new Error('YouTube no responde')),20000);caja.replaceChildren(hueco);
    const y=new YT.Player(hueco,{host:'https://www.youtube-nocookie.com',videoId:d.yt,width:'100%',height:'100%',playerVars:{playsinline:1,rel:0,hl:'es',...(d.fin?{end:Math.floor(d.fin)}:{})},
      events:{onReady(){clearTimeout(tarda);Y=y;pon(vol);y.getIframe().title=d.titulo;si()},
        onError({data}){clearTimeout(tarda);const e=new Error('YouTube '+data);Y?fallo(e):no(e)}, // un video bloqueado avisa después de estar listo
        onAutoplayBlocked(){aquieta('para')}, // queda a la vista el botón de YouTube
        onStateChange({data}){if(data===1){clearInterval(reloj);t.activo=true;al.suena?.();reloj=setInterval(()=>al.pasa?.(),250)}else if(data===2)aquieta('para');else if(data===0)aquieta('acaba')}}})})).catch(fallo);
  const t={figura,activo:false,get t(){return Y?.getCurrentTime()??0},get volumen(){return vol??1},set volumen(v){pon(v)},
    toca(v=null){t.activo=true;pon(base=v);(lista??=monta()).then(()=>{if(!t.activo||!Y)return;if(inicio){inicio=false;Y.seekTo(0,true)}Y.playVideo()})},
    para(){Y?.pauseVideo();pon(base);aquieta('para')},
    corta(){t.para();inicio=true}}; // la próxima vez empieza desde el comienzo
  return t;
}

// De dónde sale la música en la web pública: el reproductor oficial de cada canción, bajo su línea. arma.py lo copia como sonido.js.
import{tubo}from'./tubo.js';
const T=new Map();let t=null;
const S={al:{},
  toca(p){const n=T.get(p)??abre(p);if(t!==n)t?.corta();t=n;n.toca(+p.dataset.vol)},
  para(){t?.para()},corta(){t?.corta()},
  get parado(){return !t?.activo},get t(){return t?.t??0},get volumen(){return t?.volumen??1},set volumen(v){if(t)t.volumen=v}};
function abre(p){
  const n=tubo(p.dataset,{suena(){if(t!==n){t?.corta();t=n}S.al.suena(p)},para(){S.al.para(p)},acaba(){S.al.acaba(p)},pasa(){if(t===n)S.al.pasa()},falla(){if(t===n)S.al.falla()}});
  T.set(p,n);p.after(n.figura);return n;
}
export default S;

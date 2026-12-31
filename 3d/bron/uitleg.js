// Visuele uitleg op de skier: druk onder de voeten, lijnen evenwijdig aan de helling, pijlen, gemarkeerde lichaamsdelen en de balanslijn.
import {Group,Mesh,PlaneGeometry,CylinderGeometry,ConeGeometry,SphereGeometry,MeshBasicMaterial,Sprite,SpriteMaterial,CanvasTexture,Color,Vector3,Quaternion} from 'three';
import {gloed} from './omgeving.js';
const V=()=>new Vector3(),UP=new Vector3(0,1,0),GOED='#22b573',FOUT='#e5324b',ORANJE='#ff7a1f',BLAUW='#38a8ff';
const ringT=()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.strokeStyle='#fff';x.lineWidth=9;x.beginPath();x.arc(48,48,34,0,7);x.stroke();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(48,48,28,0,7);x.fill();return new CanvasTexture(c)};
export function Uitleg(S,HEL){
const g=new Group();g.visible=false;S.add(g);const mat=(c,o=.95)=>new MeshBasicMaterial({color:c,transparent:true,opacity:o,depthTest:false,depthWrite:false,fog:false,toneMapped:false});
const norm=new Vector3(0,Math.cos(HEL),Math.sin(HEL)),dal=new Vector3(0,-Math.sin(HEL),Math.cos(HEL)),gt=gloed();
const pads=['L','R'].map(()=>{const p=new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map:gt,transparent:true,depthWrite:false,fog:false,toneMapped:false}));p.renderOrder=2;g.add(p);return p});
const cg=new CylinderGeometry(1,1,1,10),kg=new ConeGeometry(1,1,18),bg=new SphereGeometry(1,16,12);
const lijn=()=>{const m=new Mesh(cg,mat(GOED));m.renderOrder=20;g.add(m);return m},L={schouders:lijn(),handen:lijn(),heupen:lijn(),skis:lijn()},valt=lijn();
const bol=new Mesh(bg,mat('#ffffff')),punt=new Mesh(bg,mat(GOED,.9));bol.renderOrder=punt.renderOrder=21;g.add(bol,punt);
const pijl=()=>{const p=new Group(),m=mat(ORANJE),a=new Mesh(cg,m),b=new Mesh(kg,m);a.renderOrder=b.renderOrder=22;p.add(a,b);p.userData={a,b,m,lv:V(),lf:V(),n:0};g.add(p);return p},P={borst:pijl(),reis:pijl(),kant:pijl(),hoog:pijl(),voor:pijl()};
const rt=ringT(),M=Array.from({length:8},()=>{const s=new Sprite(new SpriteMaterial({map:rt,color:ORANJE,transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false}));s.renderOrder=24;s.visible=false;g.add(s);return s});
const q=new Quaternion(),d=V(),m=V(),kl=new Color(),k2=new Color();
const span=(o,a,b,r,uit=0)=>{d.subVectors(b,a);const l=d.length();if(l<1e-4){o.visible=false;return}d.normalize();m.addVectors(a,b).multiplyScalar(.5);o.position.copy(m);o.quaternion.setFromUnitVectors(UP,d);o.scale.set(r,l+uit*2,r);o.visible=true};
const wijs=(p,van,ri,len,kleur,dik=.020)=>{const {a,b,m:mm}=p.userData;if(len<.06){p.visible=false;return}p.visible=true;p.position.copy(van);q.setFromUnitVectors(UP,d.copy(ri).normalize());p.quaternion.copy(q);const kop=Math.min(.15,len*.5);a.scale.set(dik,len-kop,dik);a.position.y=(len-kop)/2;b.scale.set(dik*2.9,kop,dik*2.9);b.position.y=len-kop/2;mm.color.set(kleur)};
const J={},pos=(f,n)=>{const v=J[n]||(J[n]=V());f.n[n]&&f.n[n].getWorldPosition(v);return v};let hv=null,hs=0;
const st={schuin:0,borst:0,plat:true};
return {g,st,update(f,o,dr,t){g.visible=!!(o&&f);if(!g.visible)return;f.o.updateWorldMatrix(true,true);
const sL=pos(f,'armL').clone(),sR=pos(f,'armR').clone(),hL=pos(f,'handL').clone(),hR=pos(f,'handR').clone(),dL=pos(f,'dijL').clone(),dR=pos(f,'dijR').clone(),kL=pos(f,'scheenL').clone(),kR=pos(f,'scheenR').clone(),eL=pos(f,'voetL').clone(),eR=pos(f,'voetR').clone(),ko=pos(f,'hoofd').clone();
const heup=dL.clone().add(dR).multiplyScalar(.5),sch=sL.clone().add(sR).multiplyScalar(.5),en=eL.clone().add(eR).multiplyScalar(.5),kn=kL.clone().add(kR).multiplyScalar(.5);
const [l,tot,va]=dr||[.5,1,.12],ld=[l,1-l];
// richting van de ski uit de voet zelf
const vq=new Quaternion(),ri=k=>{f.n['voet'+k].getWorldQuaternion(vq);return new Vector3(0,1,0).applyQuaternion(vq).normalize()},skiR=ri(l>.5?'L':'R');
[eL,eR].forEach((e,i)=>{const p=pads[i],on=o.druk;p.visible=!!on;if(!on)return;const w=ld[i]*tot,r=ri('LR'[i]);p.position.copy(e).addScaledVector(norm,-e.clone().sub(en).dot(norm)*0-.078).addScaledVector(r,.02+va*.16);
 const hoogte=p.position.y+p.position.z*Math.tan(HEL);p.position.addScaledVector(norm,-hoogte*Math.cos(HEL)+.014);
 const x=new Vector3().crossVectors(r,norm).normalize(),y=new Vector3().crossVectors(norm,x).normalize();p.matrixAutoUpdate=true;p.up.copy(y);p.lookAt(p.position.clone().add(norm));p.rotateZ(0);const s=.30+w*.50;p.scale.set(s*.95,s*1.75,1);kl.set(BLAUW).lerp(k2.set('#ff3d0a'),Math.min(1,Math.max(0,(w-.25)/.55)));p.material.color.copy(kl);p.material.opacity=Math.min(1,.45+.75*w)});
const hoek=(a,b)=>Math.asin(Math.max(-1,Math.min(1,b.clone().sub(a).normalize().dot(norm))))*57.3;
const los=Math.abs(eL.clone().sub(eR).dot(norm))>.07;
st.rood=[];for(const [k,a,b,tol] of[['schouders',sR,sL,10],['handen',hR,hL,13],['heupen',dR,dL,15],['skis',eR,eL,14]]){const on=o.lijnen&&!(k==='skis'&&(los||o.geenSkis))&&!(k==='handen'&&o.geenHanden);if(!on){L[k].visible=false;continue}const h=hoek(a,b);span(L[k],a,b,.0095,.17);L[k].material.color.set(Math.abs(h)<=tol?GOED:FOUT);if(Math.abs(h)>tol)st.rood.push(k+Math.round(h));if(k==='schouders')st.schuin=h}
st.plat=Math.abs(hoek(sR,sL))<=10;
// waar valt je gewicht
const cm=heup.clone().multiplyScalar(.56).add(sch.clone().multiplyScalar(.30)).add(kn.clone().multiplyScalar(.14));
if(o.balans){const g0=new Vector3(0,-1,0),hh=(cm.y+cm.z*Math.tan(HEL)),op=cm.clone().add(g0.multiplyScalar(hh));valt.material.color.set('#ffffff');valt.material.opacity=.75;span(valt,cm,op,.006);bol.position.copy(cm);bol.scale.setScalar(.036);bol.visible=punt.visible=true;punt.position.copy(op);punt.scale.set(.05,.018,.05);punt.material.color.set(va<-.5?FOUT:GOED)}else valt.visible=bol.visible=punt.visible=false;
// pijlen
const pp=o.pijlen||[],heeft=k=>pp.includes(k),as=sL.clone().sub(sR).normalize(),wv=sch.clone().sub(heup).normalize(),borst=new Vector3().crossVectors(as,wv).normalize();const bl=borst.clone().addScaledVector(norm,-borst.dot(norm)).normalize(),bh=Math.acos(Math.max(-1,Math.min(1,bl.dot(dal))))*57.3;st.borst=bh;
if(heeft('borst'))wijs(P.borst,sch.clone().addScaledVector(wv,-.12).addScaledVector(bl,.16),bl,.52,o.borstVrij&&!o.markFout?BLAUW:bh<=(o.borstMax||48)?GOED:FOUT);if(heeft('borst')&&!o.borstVrij&&bh>(o.borstMax||48))st.rood.push('borst'+Math.round(bh));else P.borst.visible=false;
if(heeft('reis')){const s2=ri('L').add(ri('R')).normalize();wijs(P.reis,en.clone().addScaledVector(s2,.80).addScaledVector(norm,.02),s2,.55,'#ffd34d',.022)}else P.reis.visible=false;
const zij=new Vector3().crossVectors(norm,skiR).normalize(),lat=heup.clone().sub(en).dot(zij);if(heeft('kant'))wijs(P.kant,heup.clone().addScaledVector(zij,Math.sign(lat)*.17),zij.clone().multiplyScalar(Math.sign(lat)),Math.min(.5,Math.abs(lat)*2.1),ORANJE);else P.kant.visible=false;
const hh=heup.clone().sub(en).dot(norm);if(hv!==null&&Math.abs(hh-hv)<.2&&Math.abs(hh-hv)>1e-5)hs+=((hh-hv)/Math.max(.004,o.dt||.016)-hs)*.25;hv=hh;if(heeft('hoog'))wijs(P.hoog,heup.clone().addScaledVector(zij,-(Math.sign(lat)||1)*.34).addScaledVector(norm,hs>0?-.05:.25),norm.clone().multiplyScalar(Math.sign(hs)||1),Math.min(.42,.10+Math.abs(hs)*.8),BLAUW);else P.hoog.visible=false;
if(heeft('voor'))wijs(P.voor,kn.clone().lerp(en,.45).addScaledVector(skiR,-.02),skiR.clone().addScaledVector(norm,-.22).normalize(),.34,va<-.5?FOUT:ORANJE,.018);else P.voor.visible=false;
// markeringen
const plek={knie:[kL,kR],scheen:[kL.clone().lerp(eL,.55),kR.clone().lerp(eR,.55)],heup:[heup],hand:[hL,hR],borst:[sch.clone().addScaledVector(wv,-.12).addScaledVector(borst,.13)],hoofd:[ko.clone().addScaledVector(wv,.16)],voet:[eL,eR],dalski:[l>.5?eL:eR],binnen:[l>.5?eR:eL]};let i=0;(o.marks||[]).forEach(k=>(plek[k]||[]).forEach(v=>{if(i>=M.length)return;const s=M[i++];s.visible=true;s.position.copy(v);s.material.color.set(o.markFout?FOUT:ORANJE);const u=.5+.5*Math.sin(t*5);s.scale.setScalar(.20+.05*u);s.material.opacity=.72+.28*u}));for(;i<M.length;i++)M[i].visible=false}}}

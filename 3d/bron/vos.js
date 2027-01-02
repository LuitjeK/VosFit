// Flits, de vos van je profiel: zit, kijkt, knippert, kwispelt, geniet van aaien, danst en slaapt. Eigen scene in dezelfde 3D-motor.
import {Scene,PerspectiveCamera,HemisphereLight,DirectionalLight,Mesh,PlaneGeometry,ShadowMaterial,MeshBasicMaterial,SphereGeometry,BackSide,PMREMGenerator,Group,Vector3,MeshStandardMaterial} from 'three';
import {vachtU,pels,schil,zetVacht,VACHT,vosOog} from './stijl.js';
export const KLEUR={rood:['#ee6a1f','#fffdf8','#3a2a2a','#33293a'],pool:['#eef3f9','#ffffff','#9fb3cf','#c3d0e2'],zilver:['#8e9aad','#f2f4f7','#3a3f4c','#3a3f4c'],woestijn:['#e2b77c','#fff7ea','#b07a4a','#b98a55'],zwart:['#343a4a','#e9edf3','#1d2029','#1d2029'],goud:['#eab02e','#fff6d6','#9a6a00','#a87408'],regenboog:['#ffffff','#ffffff','#5b4a8c','#5b4a8c']};
const SPUL=['sjaal','muts','bril','medaille','choco','ski'],zacht=x=>x<0?0:x>1?1:x*x*(3-2*x);
export function maakVos(R,lader,url,hd,lagen=()=>14){
const S=new Scene(),C=new PerspectiveCamera(22,1,.1,20);S.add(new HemisphereLight('#ffffff','#b9a08c',1.85));const z=new DirectionalLight('#fffaf2',2.6);z.position.set(-1,3.2,1.9);z.castShadow=true;z.shadow.mapSize.set(1024,1024);Object.assign(z.shadow.camera,{left:-.8,right:.8,top:1.2,bottom:-.6,near:.5,far:7});z.shadow.radius=4;z.shadow.bias=-.0006;z.shadow.normalBias=.012;S.add(z);const rand=new DirectionalLight('#ffd9a8',1.1);rand.position.set(1.6,1.2,-1.6);S.add(rand);
const grond=new Mesh(new PlaneGeometry(4,4),new ShadowMaterial({opacity:.28}));grond.rotation.x=-Math.PI/2;grond.receiveShadow=true;S.add(grond);
let env=null;try{const E=new Scene();E.add(new Mesh(new SphereGeometry(5),new MeshBasicMaterial({color:'#e9d3b8',side:BackSide})));const p=new PMREMGenerator(R);env=p.fromScene(E,.1).texture;p.dispose()}catch(e){}
const U={r:{value:0}},N={},M={},vos=new Group(),lijf=new Group(),G={};S.add(vos);vos.add(lijf);
const spil=(naam,x,y,zz,ouder)=>{const g=new Group();g.position.set(x,y,zz);g.userData.p=new Vector3(x,y,zz);ouder.add(g);return G[naam]=g};
spil('kop',0,.585,.03,vos);spil('staart',-.03,.09,-.22,lijf);spil('armR',-.075,.455,.055,lijf);spil('armL',.075,.455,.055,lijf);spil('oorR',-.084,.74,.037,G.kop);spil('oorL',.084,.74,.037,G.kop);
G.oorR.position.sub(G.kop.userData.p);G.oorL.position.sub(G.kop.userData.p);
const hang=(o,g)=>{o.position.sub(g.userData.p);g.add(o)};
let klaar=null,items=[],kleur='rood',slaapt=false,sl=0,wakker=0,aai=-9,dans=-9,t=0,knip=2,oor=[0,0],oorT=3,blik=0,blikD=0,blikT=4,kwis=0,rust=false,vooraf=null;
// nieuwe stijl: vacht in laagjes, wollen sjaal en muts
const HU=hd?{vos:vachtU(),sjaal:vachtU(.030),muts:vachtU(.030),pompon:vachtU(.055)}:null,SL=[];
function stof(sc){const P=(c,r,x={})=>new MeshStandardMaterial({color:c,roughness:r,...x}),HM={oogwit:P('#ffffff',.22,{map:vosOog(1.24)}),neus:P('#15131a',.3),lid:P('#cf6a22',.85),rand:P('#21130f',.6),mond:P('#2c1510',.8)},L=[],b={};for(const k in HU){const h=k!=='vos';b[k]=[pels(HU[k],0,h),pels(HU[k],1,h)]}HU.sjaal.cV.value.set('#c62c46');HU.muts.cV.value.set('#c62c46');HU.pompon.cV.value.set('#f6efe2');
 sc.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;o.frustumCulled=false;if(n==='vacht')o.material=b.vos[0];else if(n==='pels'){L.push([o,b.vos[1]]);o.visible=false}else if(b[n]){o.material=b[n][0];L.push([o,b[n][1]])}else if(HM[n])o.material=HM[n]});for(const [o,q] of L){const x=schil(o,q);SL.push(x);if(!o.visible)o.parent.remove(o)}for(const k in HM)M[k]=HM[k];S.environment=env;S.environmentIntensity=.55}
const telLagen=()=>{if(!hd)return;const n=lagen();SL.forEach(x=>{x.count=n});for(const k in HU)HU[k].uLagen.value=n};
const laad=()=>klaar||(klaar=lader.loadAsync(url).then(m=>{if(hd){stof(m.scene);telLagen()}for(const o of [...m.scene.children]){N[o.name]=o;const n=o.name;if(!hd)o.traverse(q=>{if(q.isMesh){q.castShadow=q.receiveShadow=true;const a=q.material;M[a.name]=M[a.name]||a;q.material=M[a.name];q.material.metalness=0}});
 if(hd)o.traverse(q=>{if(q.isMesh){if(!q.isInstancedMesh){q.castShadow=q.receiveShadow=true}if(q.material.name&&!M[q.material.name])M[q.material.name]=q.material;else if(M[q.material.name])q.material=M[q.material.name]}});
 if(/^(hoofd|leden|muts|bril|kop.*|gezicht)$/.test(n))hang(o,G.kop);else if(/^oren/.test(n)){const g=n.endsWith('L')?G.oorL:G.oorR;hang(o,g)}else if(/^staart(_schil|_lagen)?$/.test(n))hang(o,G.staart);else if(/^arm[LR]/.test(n))hang(o,G[n.slice(0,4)]);else if(n==='choco'||n==='ski')S.add(o);else lijf.add(o)}
 if(!hd)M.vacht.onBeforeCompile=s=>{s.uniforms.r=U.r;s.vertexShader='varying vec3 vw;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvw=position;');s.fragmentShader='varying vec3 vw;uniform float r;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(r>.5){float t=clamp((1.02-vw.y)*.92+vw.x*.12,0.,1.)*5.;vec3 a=vec3(1.,.12,.12),b=vec3(1.,.40,.07),c=vec3(1.,.77,.15),d=vec3(.14,.69,.25),e=vec3(.10,.45,1.),f=vec3(.39,.2,1.);diffuseColor.rgb=mix(mix(mix(mix(mix(a,b,clamp(t,0.,1.)),c,clamp(t-1.,0.,1.)),d,clamp(t-2.,0.,1.)),e,clamp(t-3.,0.,1.)),f,clamp(t-4.,0.,1.));}')};
 kleed();return true}).catch(e=>{klaar=null;throw e}));
function kleed(){if(!N.lijf)return;const f=KLEUR[kleur]||KLEUR.rood,g=kleur==='goud';if(hd){zetVacht(HU.vos,kleur);HU.vos.uBoog.value=kleur==='regenboog'?2:0;M.lid.color.set(kleur==='regenboog'?'#e2504a':(VACHT[kleur]||VACHT.rood)[0]);telLagen()}else{U.r.value=kleur==='regenboog'?1:0;M.vacht.color.set(f[0]);M.vacht.roughness=g?.38:.8;M.vacht.metalness=g?.25:0;M.vacht.envMap=g?env:null;M.vacht.needsUpdate=true;M.wit.color.set(f[1]);M.oortip.color.set(f[2]);M.sok.color.set(f[3])}const gb=items.includes('goud');M.bril.color.set(gb?'#b8860b':'#1b2a4a');M.glas.color.set(gb?'#ffd34d':'#8fd3ff');for(const k of['goud','glas'])M[k].envMap=env;stand()}
let pose='zit';
function stand(){const p=pose,zt=p==='zit',j=p==='juich',s=p==='slaap',w=(n,v)=>{if(N[n])N[n].visible=v;if(N[n+'_lagen'])N[n+'_lagen'].visible=v;if(N[n+'_schil_lagen'])N[n+'_schil_lagen'].visible=v},gr=kleur==='woestijn';for(const n of['lijf','bef','poten'])w(n,zt);for(const n of['lijf_j','bef_j','armL','armR','achter'])w(n,j);for(const n of['lijf_s','staart_s','poot_s'])w(n,s);w('staart',!s);for(const k of'LR'){w('oren'+k,!gr);w('oren_groot'+k,gr)}for(const k of SPUL)w(k,items.includes(k)||k==='bril'&&items.includes('goud'));if(s){w('sjaal',false);w('medaille',false)}
 if(N.medaille)N.medaille.position.z=j?.062:0;if(N.choco)N.choco.position.set(s?-.10:0,0,s?.10:0);
 if(s){G.kop.position.set(.155,.115,.215);G.kop.rotation.set(.22,-.34,-.30)}else G.kop.position.copy(G.kop.userData.p)}
const wissel=p=>{if(p!==pose){pose=p;stand()}};
return {S,C,laad,hd:!!hd,lagen:telLagen,get slaapt(){return pose==='slaap'},get danst(){return t-dans<4.2},
zet(o){if(o.k)kleur=o.k;if(o.items)items=o.items;if('slaapt'in o)slaapt=o.slaapt;if('rust'in o)rust=o.rust;kleed();if(rust)wissel(slaapt?'slaap':'zit')},
aai(){if(t-dans<4.2)return;if(pose==='slaap')wakker=t+25;aai=t},
dans(){wakker=t+25;dans=t},
beeld(w,h){C.aspect=1;C.setViewOffset(1,1,0,1-h/w,1,h/w);C.updateProjectionMatrix()},
kijk(az){C.position.set(Math.sin(az)*3,.78,Math.cos(az)*3);C.lookAt(-.03*Math.cos(az),.47,0)},
_masker(aan,alleen){grond.visible=!aan&&!alleen;for(const k in N){const it=SPUL.includes(k.replace('_lagen',''));if(aan&&it)N[k].visible=N[k].visible&&true;N[k].traverse(q=>{if(hd){if(q.isMesh)q.material.colorWrite=it||!aan;if(!it)q.renderOrder=aan?-1:0;return}if(q.isMesh&&!it){q.renderOrder=aan?-1:0;q.material=aan?(q.userData.mk||(q.userData.mk=Object.assign(q.material.clone(),{colorWrite:false}))):q.userData.oud||q.material}})}},
_grond(v){grond.visible=v},_N:N,_t(x){t=x;dans=aai=-9},_dans(x){t=x;dans=0},
tik(dt){if(!N.lijf)return;t+=dt;const d=t-dans,a=t-aai,dansend=d<4.2,blij=dansend?1:zacht(a/.25)*zacht((2.6-a)/.6),slaap=slaapt&&t>=wakker&&!dansend;
 wissel(dansend?'juich':slaap?'slaap':'zit');
 // knipperen, oren, rondkijken
 if((knip-=dt)<-.13)knip=1.8+Math.random()*3.6;const dicht=pose==='slaap'||knip<0||blij>.5&&!dansend||dansend&&d%1.05>.5;if(N.leden)N.leden.visible=dicht;
 if((oorT-=dt)<0){oorT=2+Math.random()*4;oor[Math.random()*2|0]=1}oor=oor.map(o=>Math.max(0,o-dt*2.6));if((blikT-=dt)<0){blikT=2.5+Math.random()*4;blikD=Math.random()<.45?0:(Math.random()-.5)*.62}blik+=(blikD*(1-blij)-blik)*Math.min(1,dt*3);
 const ad=Math.sin(t*(pose==='slaap'?1.25:1.9)),tr=(o,k)=>Math.sin(o*Math.PI*3)*o*k;G.oorL.rotation.z=tr(oor[0],-.22)-blij*.10;G.oorR.rotation.z=tr(oor[1],.22)+blij*.10;
 if(hd)HU.vos.uTik.value.set(-G.oorL.rotation.z*.16,-G.oorR.rotation.z*.16);lijf.scale.set(1+ad*.006,1+ad*(pose==='slaap'?.022:.007),1+ad*.010);
 kwis+=((dansend?1.15:blij*.95+.10)-kwis)*Math.min(1,dt*5);const kw=Math.sin(t*(3+blij*9))*.26*kwis;G.staart.rotation.set(0,kw,kw*.35);
 vos.position.y=0;vos.rotation.set(0,0,0);vos.scale.set(1,1,1);
 if(pose==='slaap'){G.kop.position.y=.115+ad*.003;return}
 G.kop.position.y=G.kop.userData.p.y+ad*.0035;G.kop.rotation.set(Math.sin(t*.7)*.018-blij*.10,blik,Math.sin(t*.53)*.022+(dansend?0:blij*Math.sin(a*4.2)*.13));
 if(dansend){const u=d/4.2,uit=Math.min(1,(4.2-d)/.35)*Math.min(1,d/.2),b=d*Math.PI*2/1.05*1,h=Math.abs(Math.sin(b*1.0)),plat=1-h;vos.position.y=h*.135*uit;const q=(plat>.72?(plat-.72)*.32:-(1-plat)*.035)*uit;vos.scale.set(1+q*.7,1-q,1+q*.7);vos.rotation.z=Math.sin(b*.5)*.10*uit;vos.rotation.y=u>.42&&u<.72?zacht((u-.42)/.30)*Math.PI*2:Math.sin(b*.5)*.28*uit;const zw=Math.sin(b*2)*.30;G.armL.rotation.z=zw*uit+.10;G.armR.rotation.z=-zw*uit-.10}}}}

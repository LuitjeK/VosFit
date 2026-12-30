import {WebGLRenderer,Scene,PerspectiveCamera,AnimationMixer,DirectionalLight,HemisphereLight,Color,Mesh,Group,PlaneGeometry,BoxGeometry,LatheGeometry,Vector2,Vector4,CircleGeometry,ConeGeometry,CylinderGeometry,ShadowMaterial,MeshStandardMaterial,MeshBasicMaterial,BufferGeometry,BufferAttribute,Fog,PCFShadowMap,LoopRepeat} from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import INFO from './info.json';
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js';
// VosFit 3D: een skier, een 3D-venster dat meeverhuist naar het scherm waar het nodig is.
// Gebruik: VF3.mount(vak,{mode,K,vos}), VF3.zet({...}), VF3.weg()
const BASIS=new URL('.',document.currentScript.src).href;
const VOS={rood:['#ee6a1f','#ffd9c2'],pool:['#f4f7fb','#b9c8dc'],zilver:['#8e9aad','#dfe5ee'],woestijn:['#e2b77c','#b07a4a'],zwart:['#3a4054','#e88a8a'],goud:['#f2b632','#9a6a00'],regenboog:['#ffffff','#ffffff']};
let vos='rood',K={},tab='squat',traag=false,spier=false,naast=false,helm=true,az=0,azDoel=null,skiTonen=true,stil=false,dicht=1;
const cv=document.createElement('canvas');cv.className='d3c';cv.setAttribute('aria-hidden','true');
let R=null,doos=null,loopt=0,kapot=false,bijDraai=null;
try{R=new WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){kapot=true}
let dpr=Math.min(2,devicePixelRatio||1);
if(R){R.setPixelRatio(dpr);R.shadowMap.enabled=true;R.shadowMap.type=PCFShadowMap}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();kapot=true;api.weg();api.stuk&&api.stuk()});
const S=new Scene(),C=new PerspectiveCamera(30,1,.1,120);
const hemi=new HemisphereLight('#ffffff','#b9cde6',2.1),zon=new DirectionalLight('#fff6e8',2.3);zon.position.set(-2.6,4.6,3.4);zon.castShadow=true;zon.shadow.mapSize.set(1024,1024);zon.shadow.radius=5;zon.shadow.normalBias=.02;Object.assign(zon.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:12});S.add(hemi,zon,zon.target);
// thuis: schaduw op een matje
const thuis=new Group();S.add(thuis);
const mat=new Mesh(new CircleGeometry(1,64),new MeshStandardMaterial({color:'#ffffff',roughness:1}));mat.rotation.x=-Math.PI/2;mat.position.y=-.004;thuis.add(mat);
const sch=new Mesh(new PlaneGeometry(12,12),new ShadowMaterial({opacity:.16}));sch.rotation.x=-Math.PI/2;sch.receiveShadow=true;thuis.add(sch);
// piste
const HEL=13*Math.PI/180,piste=new Group();piste.rotation.x=HEL;S.add(piste);const VAART=1.95,LUS=3.2,ZIJ=1.25;
const std=c=>new MeshStandardMaterial({color:c,roughness:.95});
const sneeuw=new Mesh(new PlaneGeometry(90,90),new MeshBasicMaterial({color:'#f1f6fc'}));sneeuw.rotation.x=-Math.PI/2;sneeuw.position.set(0,-.012,22);const sn2=new Mesh(new PlaneGeometry(14,14),new ShadowMaterial({opacity:.2,color:'#1b2a4a'}));sn2.rotation.x=-Math.PI/2;sn2.position.y=-.006;sn2.receiveShadow=true;piste.add(sneeuw,sn2);
const rij=[];const zet=(o,x,z,len)=>{o.position.x=x;o.rotation.x=-HEL;o.userData={z,len};rij.push(o);piste.add(o)};
const groen=std('#2f6b5a'),wit=std('#ffffff'),stam=std('#6b4226');
const boom=h=>{const g=new Group(),st=new Mesh(new CylinderGeometry(.09*h,.11*h,.3*h,8),stam);st.position.y=.12*h;g.add(st);for(let i=0;i<3;i++){const c=new Mesh(new ConeGeometry(h*(.32-.07*i),h*.42,10),groen);c.position.y=h*(.40+.23*i);g.add(c)}const t=new Mesh(new ConeGeometry(h*.085,h*.16,10),wit);t.position.y=h*.99;g.add(t);return g};
[[-4.6,2.3,0],[5,2.7,3],[-6.4,3,6],[4.4,2.1,9],[-4.9,2.6,12],[6.6,3.1,14],[-7.4,2.7,17],[5.2,2.4,19.5]].forEach(([x,h,z])=>zet(boom(h),x,z,22));
const paal=new CylinderGeometry(.028,.028,.95,8),blauw=std('#2f6fd6');for(let i=0;i<8;i++)for(const x of[-2.75,2.75]){const p=new Mesh(paal,blauw);p.position.y=.46;zet(p,x,i*2.75,22)}
const berg=new Group();[[-9,9,9],[7,12,12],[19,8.5,9],[-22,11,12],[30,11,12]].forEach(([x,h,r])=>{const m=new Mesh(new ConeGeometry(r,h,5),new MeshBasicMaterial({color:'#a9c2e0',fog:false}));m.position.set(x,h/2-1,-42);m.rotation.y=.4+x;const t=new Mesh(new ConeGeometry(r*.27,h*.27,5),new MeshBasicMaterial({color:'#ffffff',fog:false}));t.position.set(x,h-1-h*.133,-41.9);t.rotation.y=.4+x;berg.add(m,t)});berg.position.y=5;berg.visible=false;S.add(berg);
const NS=44,sporen=[-1,1].map(sd=>{const g=new BufferGeometry(),p=new Float32Array((NS+1)*6),ix=[];for(let i=0;i<NS;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new BufferAttribute(p,3));g.setIndex(ix);const m=new Mesh(g,new MeshBasicMaterial({color:'#cddbec',side:2}));m.frustumCulled=false;m.userData.sd=sd;piste.add(m);return m});
const mist=new Fog('#e6eff9',9,24);
// de skiër
// oefeningen thuis. k/v/o/n = hoek bij begin, van voren, van opzij en zo wel/zo niet; b = afstand tussen de twee; st = onder elkaar;
// wd = breedte die in beeld moet; r = afstand; cy = kijkhoogte; m = grootte van de vloer; sa/sh/sb = spieren (bovenbeen voor, billen, achterkant, kuit / heup / buik, schuin, schouder)
const OZ=-1.12,LIG={mat:1,wd:2.2,r:.86,cy:.30,ky:.95,m:1.05,st:.8},ZIJ_={...LIG,v:-1.57,o:-.75,k:-1.57,n:-1.57};
const Q=[1,.0,0,0],QB=[1,1,0,0],BH=[0,1,1,0],KU=[0,0,0,1],HA=[0,0,1,0];
const OEF={marcheren:{k:OZ,r:1.08,cy:.82},armcirkels:{k:-.6,wd:1.9,cy:.88,r:1.12,ky:1.1},heupcirkels:{k:-.35,r:1.08,cy:.82},lichtsquat:{k:OZ,r:1.08,cy:.82},zijstappen:{k:0,m:.95,r:1.08,cy:.82},
squat:{k:OZ,b:.52,sa:QB},muurzit:{k:OZ,n:OZ,b:.62,m:.95,muur:1,sa:Q},uitval:{k:OZ,b:.5,m:1,sa:QB},zijuitval:{k:0,b:1,m:1.02,br:1.7,sa:QB},kuit:{k:OZ,n:-2.75,sk:-2.75,b:.45,m:.8,r:1.1,cy:.86,sa:KU},
vliegtuigje:{k:OZ,n:OZ,b:.85,br:1.5,m:1,wd:1.95,sa:BH,sk:-1.9},bruggetje:{...LIG,k:-1.3,n:-1.3,sa:BH},beenzij:{...ZIJ_,cy:.4,sh:1},plank:{...LIG,k:-1.3,n:-1.3,sb:[1,0,.8]},zijplank:{...ZIJ_,st:1.22,r:.95,cy:.55,sb:[.6,1,.4],sh:.8},
eenbeen:{k:-.75,n:-.7,b:.75,br:1.5,wd:1.8,m:.8,r:1.08,cy:.84,sa:[0,1,0,.7],sh:1,sk:-2.5},schaats:{k:0,b:1,br:1.7,wd:2.2,m:1.05,sa:QB,sh:.8},
kniemuur:{k:-1.95,o:-1.95,n:-1.95,b:.62,m:.95,muur:-1,r:1.08,cy:.82,sa:KU,sk:-2.2},quadrek:{k:OZ,n:OZ,b:.55,m:.8,r:1.1,cy:.85,sa:Q},hamrek:{k:OZ,n:OZ,b:.8,br:1.5,mat:1,m:1.05,r:.86,cy:.42,ky:.95,wd:1.75,sa:HA},heuprek:{k:OZ,n:OZ,b:.62,br:1.35,mat:1,m:1,sa:Q},kuitrek:{k:-1.95,o:-1.95,n:-1.95,b:.72,br:1.4,m:1,muur:-1,r:1.1,cy:.82,wd:1.9,sa:KU,sk:-2.3}};
// waarde op tijd t uit een baan (15 per seconde)
const op=(p,k,t)=>{const a=p[k],f=Math.min(a.length-1.0001,Math.max(0,t*15)),i=f|0;return a[i]+(a[i+1]-a[i])*(f-i)};
const PIS=INFO.piste,isP=()=>!!PIS[tab];
const muurM=new MeshStandardMaterial({color:'#e3c9a6',roughness:1,emissive:'#e3c9a6',emissiveIntensity:.28}),plintM=new MeshStandardMaterial({color:'#a86f42',roughness:1}),matM=new MeshStandardMaterial({color:'#e5b33a',roughness:.95});
const U={sa:{value:new Vector4()},sh:{value:0},sb:{value:new Vector4()},spier:{value:0},tijd:{value:0}},LB={},lader=new GLTFLoader();let A=null,B=null,laadt=0;
function klaar(g,b){const m={};g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;if(o.material&&!m[o.material.name])m[o.material.name]=o.material;o.material=m[o.material.name]}});
 for(const q of Object.values(m)){q.metalness=0}
 const br=m.broek;br.onBeforeCompile=s=>{s.uniforms.uS=U.spier;s.uniforms.uA=U.sa;s.uniforms.uH=U.sh;s.uniforms.uT=U.tijd;s.vertexShader='attribute vec4 _spier;attribute float _heup;uniform vec4 uA;uniform float uH;varying float vS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS=min(1.,dot(_spier,uA)+_heup*uH);');s.fragmentShader='uniform float uS;uniform float uT;varying float vS;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat sp=smoothstep(.08,.85,vS)*uS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.02),sp);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.12,.01)*sp*(.35+.25*sin(uT*3.));')};
 m.jas.onBeforeCompile=s=>{s.uniforms.uS=U.spier;s.uniforms.uT=U.tijd;s.uniforms.uB=U.sb;s.vertexShader='attribute vec4 _romp;uniform vec4 uB;varying float vS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS=min(1.,dot(_romp,uB));');s.fragmentShader='uniform float uS;uniform float uT;varying float vS;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat sp=smoothstep(.08,.85,vS)*uS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.02),sp);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.12,.01)*sp*(.35+.25*sin(uT*3.));')};
 m.vacht.onBeforeCompile=s=>{s.uniforms.uR=VR;s.vertexShader='varying vec3 vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=normal;');s.fragmentShader='uniform float uR;varying vec3 vO;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(uR>.5){float h=fract(.5+.33*vO.x+.2*vO.y);diffuseColor.rgb=.12+.88*clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}')};
 return {scene:g.scene,clips:g.animations,m}}
const VR={value:0};
const haal=b=>LB[b]||(LB[b]=lader.loadAsync(`${BASIS}${b}.glb`).then(g=>klaar(g,b)).catch(e=>{delete LB[b];throw e}));
const figuur=bron=>{const o=clone(bron.scene),mix=new AnimationMixer(o),act={};bron.clips.forEach(c=>{act[c.name]=mix.clipAction(c).setLoop(LoopRepeat,Infinity)});const n={};o.traverse(x=>{n[x.name]=x});const wand=new Group(),w1=new Mesh(new PlaneGeometry(1.05,1.75),muurM),w2=new Mesh(new PlaneGeometry(1.05,.11),plintM);w1.position.y=.875;w2.position.set(0,.055,.004);muurM.side=plintM.side=2;w1.receiveShadow=true;wand.add(w1,w2);wand.visible=false;const kleed_=new Mesh(new BoxGeometry(.66,.014,1.98),matM);kleed_.position.y=.004;kleed_.receiveShadow=true;kleed_.visible=false;o.add(kleed_);o.add(wand);S.add(o);return {wand,kleedje:kleed_,lijf:K.lijf,o,mix,act,n,m:bron.m,nu:null}};
const speel=(f,naam)=>{if(f.nu===naam)return;f.mix.stopAllAction();f.act[naam].reset().play();f.nu=naam};
let lijfNu='';const SETS={};
async function setVan(b){if(SETS[b])return SETS[b];const bron=await haal(b);if(SETS[b])return SETS[b];const oud=K;K={...K,lijf:b};const x={A:figuur(bron),B:figuur(bron)};K=oud;x.A.o.visible=x.B.o.visible=false;return SETS[b]=x}
function kiesSet(x){if(A&&A!==x.A){A.o.visible=B.o.visible=false}A=x.A;B=x.B;A.o.visible=true;lijfNu=A.lijf}
async function laadLijf(){const b=K.lijf,nr=++laadt,x=await setVan(b);if(nr!==laadt)return false;kiesSet(x);return true}
function kleed(){if(!A)return;const m=A.m,z=(n,c)=>m[n]&&c&&m[n].color.set(c),v=K.hoofd!=='mens',op=isP()||(tab==='ik'&&helm),V=VOS[vos]||VOS.rood;VR.value=vos==='regenboog'?1:0;
 z('jas',K.jas);z('broek',K.broek);z('helm',K.helm);z('glas',K.glas);z('haar',K.haar);z('ski',K.ski);z('stok',K.stok);z('sjaal',K.sjaal);z('rugzak',K.rugzak);z('vacht',V[0]);z('oorin',V[1]);z('hand',v||isP()?'#20283d':'#f0c3a0');z('kraag',v?'#d8324f':'#ffffff');
 const buiten=!OEF[tab];
 for(const f of[A,B]){const w=(n,a)=>{if(f.n[n])f.n[n].visible=!!a};w('hoofd_vos',v);w('hoofd_mens',!v);w('oren',v&&vos!=='woestijn');w('oren_groot',v&&vos==='woestijn');w('helm',op);w('haar_kort',!v&&!op);w('staartjes',!v&&K.kapsel==='staartjes');w('haar_lang',!v&&K.kapsel==='lang');
  w('bril_mens',!v&&K.bril);w('bril_vos',v&&K.bril);w('baard',!v&&K.baard);w('sproeten',!v&&K.sproeten);w('sjaal',buiten&&K.sjaal);w('kraag',!(buiten&&K.sjaal));w('rugzak',buiten&&K.rugzak);for(const s of['skiL','skiR'])w(s,isP());for(const s of['stokL','stokR'])w(s,isP()&&PIS[tab].stok)}}
const hoek=k=>{const O=OEF[tab];if(k==='schuin'||k==='begin'&&!O)return isP()?(/^(stokinzet|hockeystop|draaislip|bergski|zijslip|bergop|blad|slingers)$/.test(tab)?-.16:-.42):-.25;if(k==='opzij')return O&&O.o!==undefined?O.o:OZ;if(k==='voren')return O&&O.v||0;if(k==='naast')return O?O.n||0:0;if(k==='spier')return O&&O.sk!==undefined?O.sk:null;return O?O.k:-.25};
function toon(){if(!A)return;const P=isP(),O=OEF[tab],n2=!!(O&&O.b||O&&O.st)&&naast;thuis.visible=!P;piste.visible=berg.visible=P;A.o.rotation.x=P?HEL:0;B.o.rotation.x=0;S.fog=P?mist:null;
 B.o.visible=n2;const kl=/^(meisje|jongen)$/.test(K.lijf)?.8:1,b=n2&&!O.st?O.b*kl:0,a=n2?O.n||0:0,dx=Math.cos(a)*b,dz=-Math.sin(a)*b;A.o.position.set(-dx,n2&&O.st?O.st:0,-dz);B.o.position.set(dx,0,dz);
 for(const f of[A,B]){const m=O&&O.muur;f.wand.visible=!!m;if(m){f.wand.position.z=INFO.muur[f.lijf][tab]+(m>0?-.004:.004);f.wand.rotation.y=m>0?0:Math.PI}f.kleedje.visible=!!(O&&O.mat)}
 const nm=O?tab:P?tab:'zwaai';speel(A,nm);if(n2)speel(B,tab+'fout');if(n2){A.act[tab].time=0;B.act[tab+'fout'].time=0}
 mat.scale.setScalar(n2&&!O.st?O.b+.75:O?O.m||.86:.62);U.spier.value=O&&spier?1:0;if(O){U.sa.value.set(...(O.sa||[0,0,0,0]));U.sh.value=O.sh||0;U.sb.value.set(...(O.sb||[0,0,0]),0)}
 if(P){const p=PIS[tab];bulten.forEach(x=>x.visible=!!p.bult);if(p.bult){const R_=p.T*VAART/4;bulten.forEach(x=>x.scale.set(1.15,p.bult/.22,R_))}}}
// bulten: precies de vorm waar de ski's overheen gaan
const bg=new LatheGeometry(Array.from({length:14},(_,i)=>{const q=1-i/13;return new Vector2(Math.max(.0001,q),.22*Math.cos(q*Math.PI/2)**2)}),28),bulten=Array.from({length:14},()=>{const m=new Mesh(bg,std('#b4c6de'));m.receiveShadow=true;m.visible=false;piste.add(m);return m});
let sleep=null;cv.addEventListener('pointerdown',e=>{sleep=e.clientX;azDoel=null;try{cv.setPointerCapture(e.pointerId)}catch(x){}});cv.addEventListener('pointermove',e=>{if(sleep===null)return;az-=(e.clientX-sleep)*.011;sleep=e.clientX;bijDraai&&bijDraai()});['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{sleep=null}));
function maat(){if(!doos||!R)return;if(R.getPixelRatio()!==dpr)R.setPixelRatio(dpr);const w=doos.clientWidth,h=doos.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}const ro=new ResizeObserver(maat);let vorig=performance.now(),skiT=0,tel=0,telT=vorig,slecht=0;
function beeld(nu){if(!doos){loopt=0;return}loopt=requestAnimationFrame(beeld);const ruw=nu-vorig,dt=Math.min(.1,ruw/1000);vorig=nu;if(ruw>600){tel=0;telT=nu}else tel++;
 // traag toestel: eerst minder scherp, daarna terug naar de tekening
 if(nu-telT>2500){const fps=tel*1000/(nu-telT);api.fps=fps;tel=0;telT=nu;if(fps<24){slecht++;if(slecht>=2&&dpr>1){dpr=1;R.setPixelRatio(1);maat();slecht=0}else if(slecht>=3&&fps<12&&!api.altijd){kapot=true;api.weg();api.stuk&&api.stuk();return}}else slecht=0}
 if(!A)return;const s=stil?0:dt*(traag?.35:1);A.mix.update(s);if(B.o.visible)B.mix.update(s);U.tijd.value=nu/1000;if(isP()){const p=PIS[tab];if(p.w){const t1=A.act[tab].time,t0=((t1-s)%p.T+p.T)%p.T;afst+=t1>=t0?op(p,'w',t1)-op(p,'w',t0):p.w[p.w.length-1]-op(p,'w',t0)+op(p,'w',t1)}else afst+=s*VAART}
 if(azDoel!==null){az+=(azDoel-az)*Math.min(1,dt*7);if(Math.abs(azDoel-az)<.002){az=azDoel;azDoel=null}}
 camera(dt);R.render(S,C)}
function camera(){const h=1.65; // zelfde camera voor iedereen, zodat een kind ook echt kleiner is
 let r,ky,cy;
 if(isP()){const p=PIS[tab],LUS=p.T,ZIJ=p.A;skiT=A.act[tab].time;rij.forEach(o=>{const z=6.5-((o.userData.z+afst)%o.userData.len);o.position.z=z;o.scale.setScalar(Math.max(.001,Math.min(1,(z+15.5)/2)));o.visible=Math.hypot(o.position.x-C.position.x,z-C.position.z)>3.7});
  if(p.w)sporen.forEach(m=>{const a=m.geometry.attributes.position,tot=p.w[p.w.length-1],w0=op(p,'w',skiT);let zz=null;for(let i=0;i<=NS;i++){let t=skiT-i*.14,r_=0;while(t<0){t+=p.T;r_++}const w=op(p,'w',t)-r_*tot-w0,x=op(p,'x',t),ps=op(p,'psi',t),h1=Math.min(p.T-.001,t+.05),h0=Math.max(0,t-.05),gx=op(p,'x',h1)-op(p,'x',h0),gw=op(p,'w',h1)-op(p,'w',h0),g=Math.hypot(gx,gw),be=g<.002?0:Math.abs(Math.sin(ps-Math.atan2(gx,gw))),br=.035+.52*be*be,cx=x+m.userData.sd*.12*Math.cos(ps),cz=w-m.userData.sd*.12*Math.sin(ps),nx=g<.002?1:gw/g,nz=g<.002?0:-gx/g;a.setXYZ(i*2,cx-nx*br,-.003,cz-nz*br);a.setXYZ(i*2+1,cx+nx*br,-.003,cz+nz*br)}a.needsUpdate=true});
  else sporen.forEach(m=>{const p=m.geometry.attributes.position,w=2*Math.PI/LUS;for(let i=0;i<=NS;i++){const z=-i*.22,t=skiT+z/VAART,x=ZIJ*Math.sin(w*t)+m.userData.sd*.12;p.setXYZ(i*2,x-.035,-.003,z);p.setXYZ(i*2+1,x+.035,-.003,z)}p.needsUpdate=true});
  if(p.bult)bulten.forEach((m,i)=>{const H=LUS/2,k=Math.floor(skiT/H)-10+i;m.position.set(0,-.004,(k*H-skiT)*VAART)});
  r=5.7*Math.max(1,1.0/C.aspect);ky=.95;cy=h*.46;ky+=(1-Math.cos(az))*1.1}
 else if(tab==='ik'){r=h*2.75*Math.max(1,.62/C.aspect);ky=h*.66;cy=h*.56}
 else{const n=B.o.visible,O=OEF[tab],kind=n&&!O.st&&/^(meisje|jongen)$/.test(K.lijf)?.8:1;
  if(n&&O.st){r=h*2.35*Math.max(1,O.wd/2.08/C.aspect)*(O.st>1?1.3:1.02);cy=O.st>1?1.02:.78;ky=O.st>1?1.5:1.35}
  else{r=h*2.35*(O.r||1)*Math.max(1,(n?O.b*2+(O.br||1.2):Math.max(O.wd||1.79,(O.m||.86)*1.87))/2.08/(O.r||1)/C.aspect)*kind;r*=O.cy?1:dicht;ky=(O.ky||h*.72);cy=(O.cy||h*.47)-(n?h*.05:0)}}
 const mx=isP()?PIS[tab].x?op(PIS[tab],'x',skiT)*.7:PIS[tab].A*.62*Math.sin(2*Math.PI*skiT/PIS[tab].T):0;C.position.set(mx+Math.sin(az)*r,ky,Math.cos(az)*r);C.lookAt(mx,cy,0);zon.position.x=mx-2.6;zon.target.position.x=mx}
let afst=0;
let beurt=0,duoNr=0,duoV=null,hoofd=null;
// tekent een figuur eenmalig (kleine plaatjes, samen trainen) en zet daarna het gewone beeld terug
function eenmalig(set,o,doel){const z={A,B,K,vos,tab,spier,naast,helm,az,dicht,skiT};kiesSet(set);K=o.K;vos=o.vos;tab=o.mode;spier=naast=false;helm=o.helm!==false;dicht=1;kleed();toon();
 const nm=o.beweging||(isP()||OEF[tab]?tab:'zwaai');if(o.beweging)speel(A,nm);if(o.spier){spier=true;U.spier.value=1}const c=A.act[nm];c.time=(o.t%c.getClip().duration+c.getClip().duration)%c.getClip().duration;A.mix.update(0);az=o.az!==undefined?o.az:hoek('begin');
 const w=doel.width,h=doel.height,pr=R.getPixelRatio();if(R.getPixelRatio()!==1)R.setPixelRatio(1);if(cv.width!==w||cv.height!==h)R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();camera();R.render(S,C);const x=doel.getContext('2d');x.clearRect(0,0,w,h);x.drawImage(cv,0,0,w,h);
 ({K,vos,tab,spier,naast,helm,az,dicht,skiT}=z);if(z.A){kiesSet({A:z.A,B:z.B});kleed();const ta=A.nu&&A.act[A.nu].time;toon();A.nu&&(A.act[A.nu].time=ta)}if(doos){R.setPixelRatio(pr);maat();camera();R.render(S,C)}}
const api={get kapot(){return kapot},get vak(){return doos},get duo(){return !!duoV},fps:0,altijd:false,stuk:null,kan:m=>!!(OEF[m]||PIS[m]),
 async mount(vak,o){if(kapot)return false;api.duoWeg();const nr=++beurt;api.zet({...o,kant:0},true);azDoel=null;traag=!!o.traag;
  try{if(lijfNu!==K.lijf||!A){if(!await laadLijf())return false}}catch(e){return false}
  if(nr!==beurt||kapot)return false;if(doos&&doos!==vak)api.weg(true);doos=vak;bijDraai=o.bijDraai||null;dicht=o.dicht?.84:1;az=hoek(o.kant||'begin');cv.style.pointerEvents=o.vast?'none':'';kleed();toon();A.act[A.nu].time=0;vak.appendChild(cv);vak.classList.add('is3d');ro.disconnect();ro.observe(vak);maat();vorig=performance.now();tel=0;telT=vorig;if(!loopt)loopt=requestAnimationFrame(beeld);return true},
 weg(houd){if(!houd)beurt++;if(!doos)return;doos.classList.remove('is3d');cv.remove();ro.disconnect();doos=null},
 async zet(o,rustig){if(o.K)K=o.K;if(o.vos)vos=o.vos;if(o.mode)tab=o.mode;if('traag'in o)traag=o.traag;if('spier'in o)spier=o.spier;if('naast'in o)naast=o.naast;if('helm'in o)helm=o.helm;if('stil'in o)stil=o.stil;if(rustig)return;if(o.kant){const h=hoek(o.kant);if(h!==null)azDoel=h}if(doos&&lijfNu!==K.lijf)try{if(!await laadLijf())return}catch(e){return}const nm=A&&A.nu,ta=nm&&!('naast'in o&&o.naast)?A.act[nm].time:0;kleed();toon();if(A&&A.nu===nm&&!B.o.visible)A.act[nm].time=ta},
 // klein stilstaand plaatje; geeft een data-url
 async foto(o,px){if(kapot)return null;const set=await setVan(o.K.lijf);if(kapot||duoV)return null;const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*(o.ratio||1));const n=isPmode(o.mode)?null:o.mode,cl=set.A.act[o.mode].getClip().duration;eenmalig(set,{...o,t:cl*(o.deel??.68)},c);return c.toDataURL('image/webp',.85)},
 // samen trainen: twee figuren tegelijk, elk in een eigen vak
 async duoStart(L){if(kapot)return false;api.weg();const nr=++duoNr;let sets;try{sets=[await setVan(L[0].K.lijf),await setVan(L[1].K.lijf)]}catch(e){return false}if(nr!==duoNr)return false;api.duoWeg(true);
  duoV=L.map((x,i)=>{const c=document.createElement('canvas');c.className='d3c';c.style.pointerEvents='none';const b=x.vak.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1);c.width=Math.max(50,Math.round(b.width*q));c.height=Math.max(50,Math.round(b.height*q));x.vak.appendChild(c);x.vak.classList.add('is3d');return {...x,c,set:sets[i]}});
  const t0=performance.now();let v=0;const lus=nu=>{if(!duoV)return;requestAnimationFrame(lus);if(nu-v<30)return;v=nu;const t=(nu-t0)/1000;duoV.forEach(x=>eenmalig(x.set,{K:x.K,vos:x.vos,mode:x.mode,t,helm:false},x.c))};requestAnimationFrame(lus);return true},
 duoWeg(houd){if(!houd)duoNr++;if(!duoV)return;duoV.forEach(x=>{x.c.remove();x.vak.classList.remove('is3d')});duoV=null},
 _test(t,a){stil=true;for(const f of[A,B])if(f.nu)f.act[f.nu].time=t;A.mix.update(0);B.mix.update(0);if(a!==undefined){az=a;azDoel=null}}};
const isPmode=m=>!!PIS[m];
window.VF3=api;

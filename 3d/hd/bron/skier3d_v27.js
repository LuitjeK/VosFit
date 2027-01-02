import {WebGLRenderer,Scene,PerspectiveCamera,AnimationMixer,DirectionalLight,HemisphereLight,Color,Mesh,Group,PlaneGeometry,BoxGeometry,LatheGeometry,Vector2,Vector4,CircleGeometry,ConeGeometry,CylinderGeometry,ShadowMaterial,MeshStandardMaterial,MeshBasicMaterial,BufferGeometry,BufferAttribute,Fog,PCFShadowMap,LoopRepeat,NeutralToneMapping} from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {omgeving} from './omgeving.js';
import {Uitleg} from './uitleg.js';
import {maakVos} from './vos.js';
import INFO from './info.json';
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js';
// VosFit 3D: een skier, een 3D-venster dat meeverhuist naar het scherm waar het nodig is.
// Gebruik: VF3.mount(vak,{mode,K,vos}), VF3.zet({...}), VF3.weg()
const BASIS=new URL('.',document.currentScript.src).href;
const VOS={rood:['#ee6a1f','#ffd9c2'],pool:['#f4f7fb','#b9c8dc'],zilver:['#8e9aad','#dfe5ee'],woestijn:['#e2b77c','#b07a4a'],zwart:['#3a4054','#e88a8a'],goud:['#f2b632','#9a6a00'],regenboog:['#ffffff','#ffffff']};
let vos='rood',K={},tab='squat',traag=false,spier=false,naast=false,helm=true,az=0,azDoel=null,skiTonen=true,stil=false,dicht=1,tempo=1,fout=null,verg=false,uit=null,stopOp=null,naStop=null;
const cv=document.createElement('canvas');cv.className='d3c';cv.setAttribute('aria-hidden','true');
let R=null,doos=null,loopt=0,kapot=false,bijDraai=null;
try{R=new WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){kapot=true}
let dpr=Math.min(2,devicePixelRatio||1);
if(R){R.setPixelRatio(dpr);R.shadowMap.enabled=true;R.shadowMap.type=PCFShadowMap;R.toneMapping=NeutralToneMapping;R.toneMappingExposure=1.04}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();kapot=true;api.weg();api.stuk&&api.stuk()});
const S=new Scene(),C=new PerspectiveCamera(30,1,.1,260);
const hemi=new HemisphereLight('#eef6ff','#b4c8e2',1.7),zon=new DirectionalLight('#fff6ea',2.6);zon.position.set(-2.6,4.6,3.4);zon.castShadow=true;{const g_=(navigator.hardwareConcurrency||4)>4?2048:1024;zon.shadow.mapSize.set(g_,g_)};zon.shadow.radius=5;zon.shadow.normalBias=.02;Object.assign(zon.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:12});S.add(hemi,zon,zon.target);
// thuis: schaduw op een matje
const thuis=new Group();S.add(thuis);
const mat=new Mesh(new CircleGeometry(1,64),new MeshStandardMaterial({color:'#ffffff',roughness:1}));mat.rotation.x=-Math.PI/2;mat.position.y=-.004;thuis.add(mat);
const sch=new Mesh(new PlaneGeometry(12,12),new ShadowMaterial({opacity:.16}));sch.rotation.x=-Math.PI/2;sch.receiveShadow=true;thuis.add(sch);
// piste
const HEL=13*Math.PI/180,VAART=1.95;let OMG=null,piste=new Group(),berg=new Group();const std=c=>new MeshStandardMaterial({color:c,roughness:.95});if(R){OMG=omgeving(S,R,HEL);piste=OMG.piste;berg=OMG.ver;piste.visible=berg.visible=false}
const NS=44,sporen=[-1,1,-1,1].map((sd,nr)=>{const g=new BufferGeometry(),p=new Float32Array((NS+1)*6),ix=[];for(let i=0;i<NS;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new BufferAttribute(p,3));g.setIndex(ix);const m=new Mesh(g,new MeshBasicMaterial({color:'#a9c1de',side:2,transparent:true,opacity:.45,depthWrite:false}));m.frustumCulled=false;m.userData.sd=sd;m.userData.b=nr>1;m.renderOrder=1;piste.add(m);return m});
const mist=new Fog('#d9e8f7',16,46);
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
 for(const [k,q] of Object.entries(m)){q.metalness=0;if(OMG&&/^(helm|glas|gesp|skirand|skischoen|ski)$/.test(k)){q.envMap=OMG.spiegel;q.envMapIntensity=k==='glas'?.9:.45}}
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
 z('jas',K.jas);z('accent',K.jas==='#ffcf3f'||K.jas==='#e9edf3'?'#1b2a4a':'#ffffff');z('broek',K.broek);z('helm',K.helm);z('glas',K.glas);z('haar',K.haar);z('ski',K.ski);z('stok',K.stok);z('sjaal',K.sjaal);z('rugzak',K.rugzak);z('vacht',V[0]);z('oorin',V[1]);z('hand',v||isP()?'#20283d':'#f0c3a0');z('kraag',v?'#d8324f':'#ffffff');
 const buiten=!OEF[tab];
 for(const f of[A,B]){const w=(n,a)=>{if(f.n[n])f.n[n].visible=!!a};w('hoofd_vos',v);w('hoofd_mens',!v);w('oren',v&&vos!=='woestijn');w('oren_groot',v&&vos==='woestijn');w('helm',op);w('haar_kort',!v&&!op);w('staartjes',!v&&K.kapsel==='staartjes');w('haar_lang',!v&&K.kapsel==='lang');
  w('bril_mens',!v&&K.bril);w('bril_vos',v&&K.bril);w('baard',!v&&K.baard);w('sproeten',!v&&K.sproeten);w('sjaal',buiten&&K.sjaal);w('kraag',!(buiten&&K.sjaal));for(const s of['L','R']){w('schoen'+s,!isP());w('skischoen'+s,isP());w('schacht'+s,isP())}w('rugzak',buiten&&K.rugzak);for(const s of['skiL','skiR'])w(s,isP());for(const s of['stokL','stokR'])w(s,isP()&&PIS[tab].stok)}}
const hoek=k=>{const O=OEF[tab];if(k==='achter')return O?(O.v||0)+Math.PI:Math.PI;if(k==='schuin'||k==='begin'&&!O)return isP()?(/^(stokinzet|hockeystop|draaislip|bergski|zijslip|bergop|blad|slingers)$/.test(tab)?-.16:-.42):-.25;if(k==='opzij')return O&&O.o!==undefined?O.o:OZ;if(k==='voren')return O&&O.v||0;if(k==='naast')return O?O.n||0:0;if(k==='spier')return O&&O.sk!==undefined?O.sk:null;return O?O.k:-.25};
function toon(){if(!A)return;const P=isP(),O=OEF[tab],n2=!!(O&&O.b||O&&O.st)&&naast;thuis.visible=!P;piste.visible=berg.visible=P;const V2=P&&verg&&fout&&!!B.act[tab+'_'+fout];A.o.rotation.x=B.o.rotation.x=P?HEL:0;S.fog=P?mist:null;
 B.o.visible=n2||!!V2;const kl=/^(meisje|jongen)$/.test(K.lijf)?.8:1,b=n2&&!O.st?O.b*kl:0,a=n2?O.n||0:0,dx=Math.cos(a)*b,dz=-Math.sin(a)*b;A.o.position.set(-dx,n2&&O.st?O.st:0,-dz);B.o.position.set(dx,0,dz);if(V2){A.o.position.set(-1.02,0,0);B.o.position.set(1.02,0,0)}
 for(const f of[A,B]){const m=O&&O.muur;f.wand.visible=!!m;if(m){f.wand.position.z=INFO.muur[f.lijf][tab]+(m>0?-.004:.004);f.wand.rotation.y=m>0?0:Math.PI}f.kleedje.visible=!!(O&&O.mat)}
 const nm=O?tab:P?(fout&&!verg&&A.act[tab+'_'+fout]?tab+'_'+fout:tab):'zwaai',tv=A.nu?A.act[A.nu].time:0,zelfde=A.nu&&A.nu.split('_')[0]===nm.split('_')[0];speel(A,nm);if(zelfde)A.act[nm].time=tv;if(V2&&B.act[tab+'_'+fout]){speel(B,tab+'_'+fout);B.act[B.nu].time=A.act[nm].time}if(n2)speel(B,tab+'fout');if(n2){A.act[tab].time=0;B.act[tab+'fout'].time=0}
 mat.scale.setScalar(n2&&!O.st?O.b+.75:O?O.m||.86:.62);U.spier.value=O&&spier||P&&uit&&uit.spier?1:0;if(P&&uit&&uit.spier){U.sa.value.set(...(uit.spier.sa||[0,0,0,0]));U.sh.value=uit.spier.sh||0;U.sb.value.set(...(uit.spier.sb||[0,0,0]),0)}if(O){U.sa.value.set(...(O.sa||[0,0,0,0]));U.sh.value=O.sh||0;U.sb.value.set(...(O.sb||[0,0,0]),0)}
 if(P){const p=PIS[tab];bulten.forEach(x=>x.visible=!!p.bult);if(p.bult){const R_=p.T*VAART/4;bulten.forEach(x=>x.scale.set(1.15,p.bult/.22,R_))}}}
// bulten: precies de vorm waar de ski's overheen gaan
const bg=new LatheGeometry(Array.from({length:14},(_,i)=>{const q=1-i/13;return new Vector2(Math.max(.0001,q),.22*Math.cos(q*Math.PI/2)**2)}),28),bulten=Array.from({length:14},()=>{const m=new Mesh(bg,std('#d9e5f5'));m.receiveShadow=true;m.visible=false;piste.add(m);return m});
const UA=Uitleg(S,HEL),UB=Uitleg(S,HEL);
// fouten: eigen bestand, pas geladen in de les
const FL={};const laadFouten=b=>FL[b]||(FL[b]=Promise.all([lader.loadAsync(`${BASIS}${b}-fouten.glb`),setVan(b)]).then(([g,x])=>{for(const f of[x.A,x.B])g.animations.forEach(c=>{f.act[c.name]=f.mix.clipAction(c).setLoop(LoopRepeat,Infinity)});return true}).catch(e=>{delete FL[b];throw e}));
let sleep=null;cv.addEventListener('pointerdown',e=>{sleep=e.clientX;azDoel=null;try{cv.setPointerCapture(e.pointerId)}catch(x){}});cv.addEventListener('pointermove',e=>{if(sleep===null)return;az-=(e.clientX-sleep)*.011;sleep=e.clientX;bijDraai&&bijDraai()});['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{sleep=null}));
function maat(){if(!doos||!R)return;if(R.getPixelRatio()!==dpr)R.setPixelRatio(dpr);const w=doos.clientWidth,h=doos.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();if(FL_)FL_.beeld(w,h)}const ro=new ResizeObserver(maat);let FL_=null,vosM=false,vosZ=0;const flits=()=>FL_||(FL_=maakVos(R,lader,BASIS+'vos.glb'));
let vorig=performance.now(),licht_=false,skiT=0,tel=0,telT=vorig,slecht=0;
function beeld(nu){if(!doos){loopt=0;return}loopt=requestAnimationFrame(beeld);const ruw=nu-vorig,dt=Math.min(.1,ruw/1000);vorig=nu;if(ruw>600){tel=0;telT=nu}else tel++;
 // traag toestel: eerst minder scherp, daarna terug naar de tekening
 if(nu-telT>2500){const fps=tel*1000/(nu-telT);api.fps=fps;tel=0;telT=nu;if(fps<24){slecht++;if(slecht>=1&&!licht_){licht_=true;OMG&&OMG.licht();zon.shadow.mapSize.set(512,512);zon.shadow.map&&(zon.shadow.map.dispose(),zon.shadow.map=null);slecht=0}else if(slecht>=2&&dpr>1){dpr=1;R.setPixelRatio(1);maat();slecht=0}else if(slecht>=3&&fps<9&&!api.altijd){kapot=true;api.weg();api.stuk&&api.stuk();return}}else slecht=0}
 if(vosM){vosZ+=dt;if(vosZ>5&&Math.abs(az)>.001){az=Math.atan2(Math.sin(az),Math.cos(az));az-=az*Math.min(1,dt*2.5)}FL_.kijk(az);if(!stil)FL_.tik(dt);R.render(FL_.S,FL_.C);return}
 if(!A)return;let s=stil?0:dt*(traag?.35:tempo);if(stopOp!==null&&!stil&&A.nu){const D_=A.act[A.nu].getClip().duration,n_=A.act[A.nu].time,rest=((stopOp*D_-n_)%D_+D_)%D_;if(rest<=s||rest>D_-.004){s=rest>D_-.004?0:rest;stil=true;stopOp=null;const f_=naStop;naStop=null;f_&&setTimeout(f_,0)}}A.mix.update(s);if(B.o.visible){if(verg&&B.nu)B.act[B.nu].time=A.act[A.nu].time/A.act[A.nu].getClip().duration*B.act[B.nu].getClip().duration;B.mix.update(verg?0:s)}U.tijd.value=nu/1000;if(isP()){const p=PIS[tab];if(p.w){const t1=A.act[A.nu].time,t0=((t1-s)%p.T+p.T)%p.T;afst+=t1>=t0?op(p,'w',t1)-op(p,'w',t0):p.w[p.w.length-1]-op(p,'w',t0)+op(p,'w',t1)}else afst+=s*VAART}
 if(azDoel!==null){az+=(azDoel-az)*Math.min(1,dt*7);if(Math.abs(azDoel-az)<.002){az=azDoel;azDoel=null}}
 camera(dt);leg(s,nu/1000);if(api.opTik)api.opTik(api.stand());R.render(S,C)}
// druk, pijlen, lijnen en opspattende sneeuw
const drukOp=(naam,u)=>{const a=INFO.fout[naam]||(PIS[naam]&&PIS[naam].druk);if(!a)return null;const f=u*(a.length-1),i=Math.min(a.length-2,f|0),k=f-i;return a[i].map((x,j)=>x+(a[i+1][j]-x)*k)};
function leg(s,t){const P=isP();if(!P||!A.nu){UA.g.visible=UB.g.visible=false;return}const c=A.act[A.nu],u=c.time/c.getClip().duration;if(uit)uit.dt=Math.max(.001,s);UA.update(A,uit,drukOp(A.nu,u),t);UB.update(B,uit&&B.o.visible?{...uit,markFout:true}:null,B.nu&&drukOp(B.nu,u),t);
 const p=PIS[tab];if(s>0&&OMG){const e=Math.min(.999,u+.012),v=p.w?Math.hypot(op(p,'w',e*p.T)-op(p,'w',u*p.T),op(p,'x',e*p.T)-op(p,'x',u*p.T))/(.012*p.T):VAART,ps=p.psi?op(p,'psi',u*p.T):Math.atan2(p.A*6.283/p.T*Math.cos(6.283*u),VAART),dr=drukOp(A.nu,u)||[.5,1,0];let sl;if(p.w){const gx=op(p,'x',e*p.T)-op(p,'x',u*p.T),gw=op(p,'w',e*p.T)-op(p,'w',u*p.T);sl=Math.hypot(gx,gw)<.002?0:Math.abs(Math.sin(ps-Math.atan2(gx,gw)))}else sl=Math.abs(Math.sin(6.283*u))*Math.min(1,p.A*39.5/p.T/p.T/4.8)*.55;const k=Math.min(1.3,v*sl*.62)*dr[1],bx=A.o.position.x+(p.x?op(p,'x',u*p.T):p.A*Math.sin(6.283*u));OMG.spatten(s,[{x:bx,z:.05+A.o.position.z,r:ps}],k>.12?k:0,p.x?0:Math.sin(6.283*u)*1.2*k,p.x?v*sl*.8:.5,v)}}
function camera(){const h=1.65; // zelfde camera voor iedereen, zodat een kind ook echt kleiner is
 let r,ky,cy;
 if(isP()){const p=PIS[tab],LUS=p.T,ZIJ=p.A;if(B.o.visible){/* goed staat altijd links in beeld, fout rechts */const a=p.bult?0:az;[[A,-1.08],[B,1.08]].forEach(([f,k])=>{const x=Math.cos(a)*k,z=-Math.sin(a)*k*1.05;f.o.position.set(x,-z*Math.tan(HEL),z)})}skiT=A.act[A.nu].time;OMG&&OMG.scroll(afst,C);sporen.forEach(m=>{m.visible=!m.userData.b||B.o.visible;const f=m.userData.b?B.o:A.o;m.position.x=f.position.x;m.position.z=f.position.z/Math.cos(HEL)});
  if(p.w)sporen.forEach(m=>{const a=m.geometry.attributes.position,tot=p.w[p.w.length-1],w0=op(p,'w',skiT);let zz=null;for(let i=0;i<=NS;i++){let t=skiT-i*.14,r_=0;while(t<0){t+=p.T;r_++}const w=op(p,'w',t)-r_*tot-w0,x=op(p,'x',t),ps=op(p,'psi',t),h1=Math.min(p.T-.001,t+.05),h0=Math.max(0,t-.05),gx=op(p,'x',h1)-op(p,'x',h0),gw=op(p,'w',h1)-op(p,'w',h0),g=Math.hypot(gx,gw),be=g<.002?0:Math.abs(Math.sin(ps-Math.atan2(gx,gw))),br=.035+.52*be*be,cx=x+m.userData.sd*.12*Math.cos(ps),cz=w-m.userData.sd*.12*Math.sin(ps),nx=g<.002?1:gw/g,nz=g<.002?0:-gx/g;a.setXYZ(i*2,cx-nx*br,-.003,cz-nz*br);a.setXYZ(i*2+1,cx+nx*br,-.003,cz+nz*br)}a.needsUpdate=true});
  else sporen.forEach(m=>{const p=m.geometry.attributes.position,w=2*Math.PI/LUS;for(let i=0;i<=NS;i++){const z=-i*.22,t=skiT+z/VAART,x=ZIJ*Math.sin(w*t)+m.userData.sd*.12;p.setXYZ(i*2,x-.035,-.003,z);p.setXYZ(i*2+1,x+.035,-.003,z)}p.needsUpdate=true});
  if(p.bult)bulten.forEach((m,i)=>{const H=LUS/2,k=Math.floor(skiT/H)-10+i;m.position.set(0,-.004,(k*H-skiT)*VAART)});
  const v2=B.o.visible;r=(v2?6.9+.7*Math.abs(Math.sin(az)):5.9)*Math.max(1,(v2?1.10:1.0)/C.aspect);ky=1.0;cy=h*.60;ky+=(1-Math.cos(az))*1.1;const gz=-Math.cos(az)*r*Math.tan(HEL);ky=Math.max(ky,gz+1.0)}
 else if(tab==='ik'){r=h*2.75*Math.max(1,.62/C.aspect);ky=h*.66;cy=h*.56}
 else{const n=B.o.visible,O=OEF[tab],kind=n&&!O.st&&/^(meisje|jongen)$/.test(K.lijf)?.8:1;
  if(n&&O.st){r=h*2.35*Math.max(1,O.wd/2.08/C.aspect)*(O.st>1?1.3:1.02);cy=O.st>1?1.02:.78;ky=O.st>1?1.5:1.35}
  else{r=h*2.35*(O.r||1)*Math.max(1,(n?O.b*2+(O.br||1.2):Math.max(O.wd||1.79,(O.m||.86)*1.87))/2.08/(O.r||1)/C.aspect)*kind;r*=O.cy?1:dicht;ky=(O.ky||h*.72);cy=(O.cy||h*.47)-(n?h*.05:0)}}
 const mx=isP()?PIS[tab].x?op(PIS[tab],'x',skiT)*.7:PIS[tab].A*.62*Math.sin(2*Math.PI*skiT/PIS[tab].T):0;C.position.set(mx+Math.sin(az)*r,ky,Math.cos(az)*r);C.lookAt(mx,cy,0);zon.position.x=mx-2.6;zon.target.position.x=mx}
let afst=0;
let beurt=0,duoNr=0,duoV=null,hoofd=null;
// tekent een figuur eenmalig (kleine plaatjes, samen trainen) en zet daarna het gewone beeld terug
function eenmalig(set,o,doel){const z={A,B,K,vos,tab,spier,naast,helm,az,dicht,skiT,fout,verg,uit};fout=o.fout||null;verg=!!o.verg;uit=o.uitleg||null;UA.g.visible=UB.g.visible=false;OMG&&OMG.schoon();kiesSet(set);K=o.K;vos=o.vos;tab=o.mode;spier=naast=false;helm=o.helm!==false;dicht=1;kleed();toon();
 const nm=o.beweging||(isP()?A.nu:OEF[tab]?tab:'zwaai');if(o.beweging)speel(A,nm);if(o.spier){spier=true;U.spier.value=1}const c=A.act[nm];c.time=(o.t%c.getClip().duration+c.getClip().duration)%c.getClip().duration;A.mix.update(0);if(B.o.visible&&B.nu&&isP()){B.act[B.nu].time=c.time;B.mix.update(0)}az=o.az!==undefined?o.az:hoek('begin');if(uit)leg(0,.3);
 const w=doel.width,h=doel.height,pr=R.getPixelRatio();if(R.getPixelRatio()!==1)R.setPixelRatio(1);if(cv.width!==w||cv.height!==h)R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();camera();R.render(S,C);const x=doel.getContext('2d');x.clearRect(0,0,w,h);x.drawImage(cv,0,0,w,h);
 ({K,vos,tab,spier,naast,helm,az,dicht,skiT,fout,verg,uit}=z);UA.g.visible=UB.g.visible=false;if(z.A){kiesSet({A:z.A,B:z.B});kleed();const ta=A.nu&&A.act[A.nu].time;toon();A.nu&&(A.act[A.nu].time=ta)}if(doos){R.setPixelRatio(pr);maat();camera();R.render(S,C)}}
const api={get kapot(){return kapot},get vak(){return doos},get duo(){return !!duoV},fps:0,altijd:false,stuk:null,kan:m=>!!(OEF[m]||PIS[m]),
 // de vos van je profiel; draaien en aaien gaan via de knop in het Vossenhol
 async mountVos(vak,o){if(kapot)return false;api.duoWeg();const nr=++beurt,V=flits();try{await V.laad()}catch(e){return false}if(nr!==beurt||kapot)return false;if(doos&&doos!==vak)api.weg(true);vosM=true;stil=!!o.stil;az=0;azDoel=null;V.zet({...o,rust:stil});doos=vak;V.beeld(vak.clientWidth||1,vak.clientHeight||1);cv.style.pointerEvents='none';vak.appendChild(cv);vak.classList.add('is3d');ro.disconnect();ro.observe(vak);maat();if(stil)V.tik(0);if(o.dans)V.dans();vorig=performance.now();tel=0;telT=vorig;if(!loopt)loopt=requestAnimationFrame(beeld);return true},
 zetVos(o){if(FL_&&vosM)FL_.zet(o)},aai(){if(!vosM||!doos||stil)return false;vosZ=9;FL_.aai();return true},dans(){if(!vosM||!doos||stil)return false;vosZ=9;FL_.dans();return true},draai(d){if(vosM){vosZ=0;az-=d}},get _vos(){return FL_},_vosBeeld(a){az=a;FL_.kijk(az);FL_.tik(0);R.render(FL_.S,FL_.C);return cv.toDataURL()},get vosSlaapt(){return !!(vosM&&FL_&&FL_.slaapt)},
 async mount(vak,o){if(kapot)return false;vosM=false;api.duoWeg();const nr=++beurt;fout=null;verg=false;uit=null;tempo=1;api.zet({...o,kant:0},true);azDoel=null;traag=!!o.traag;
  try{if(lijfNu!==K.lijf||!A){if(!await laadLijf())return false}}catch(e){return false}
  if(nr!==beurt||kapot)return false;if(doos&&doos!==vak)api.weg(true);doos=vak;bijDraai=o.bijDraai||null;dicht=o.dicht?.84:1;az=hoek(o.kant||'begin');cv.style.pointerEvents=o.vast?'none':'';kleed();toon();A.act[A.nu].time=0;vak.appendChild(cv);vak.classList.add('is3d');ro.disconnect();ro.observe(vak);maat();vorig=performance.now();tel=0;telT=vorig;if(!loopt)loopt=requestAnimationFrame(beeld);return true},
 weg(houd){if(!houd)beurt++;if(!doos)return;doos.classList.remove('is3d');cv.remove();ro.disconnect();doos=null},
 async zet(o,rustig){if(o.K)K=o.K;if(o.vos)vos=o.vos;if(o.mode)tab=o.mode;if('traag'in o)traag=o.traag;if('spier'in o)spier=o.spier;if('naast'in o)naast=o.naast;if('helm'in o)helm=o.helm;if('stil'in o){stil=o.stil;stopOp=null}if('tempo'in o)tempo=o.tempo;if('uitleg'in o)uit=o.uitleg;if('fout'in o)fout=o.fout;if('verg'in o)verg=o.verg;if(rustig)return;if(o.kant){const h=hoek(o.kant);if(h!==null)azDoel=h}if(doos&&lijfNu!==K.lijf)try{if(!await laadLijf())return}catch(e){return}const nm=A&&A.nu,ta=nm&&!('naast'in o&&o.naast)?A.act[nm].time:0;kleed();toon();if(A&&A.nu===nm&&!B.o.visible)A.act[nm].time=ta},
 // speler voor de les: stand, spoelen, stilzetten op een moment
 stand(){if(!A||!A.nu)return null;const c=A.act[A.nu],D=c.getClip().duration,u=c.time/D,n=verg&&B.nu?B.nu:A.nu;return {u,uB:verg&&B.nu?B.act[B.nu].time/B.act[B.nu].getClip().duration:null,mt:[A.nu,B.nu,A.act[A.nu].weight,B.nu?B.act[B.nu].isRunning():0],T:D,stil,voor:Math.cos(az)>0,druk:drukOp(A.nu,u),drukB:verg&&B.nu?drukOp(B.nu,u):null,rood:UA.st.rood,borst:UA.st.borst}},
 spoel(u){if(!A||!A.nu)return;const D=A.act[A.nu].getClip().duration,n=((u%1)+1)%1*D;if(isP()){const p=PIS[tab];afst+=p.w?op(p,'w',n)-op(p,'w',A.act[A.nu].time):(n-A.act[A.nu].time)*VAART}for(const f of[A,B])if(f.nu)f.act[f.nu].time=n;A.mix.update(0);B.mix.update(0);OMG&&OMG.schoon()},
 naarMoment(u,cb){stil=false;stopOp=u;naStop=cb||null},
 fouten:()=>laadFouten(K.lijf).then(()=>{if(doos&&fout){toon();A.act[A.nu].paused=false}return true}),opTik:null,
 // klein stilstaand plaatje; geeft een data-url
 async foto(o,px){if(kapot)return null;const set=await setVan(o.K.lijf);if(o.fout)await laadFouten(o.K.lijf);if(kapot||duoV)return null;const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*(o.ratio||1));const n=isPmode(o.mode)?null:o.mode,cl=set.A.act[o.mode].getClip().duration;eenmalig(set,{...o,t:cl*(o.deel??.68)},c);return c.toDataURL('image/webp',.85)},
 // samen trainen: twee figuren tegelijk, elk in een eigen vak
 async duoStart(L){if(kapot)return false;api.weg();const nr=++duoNr;let sets;try{sets=[await setVan(L[0].K.lijf),await setVan(L[1].K.lijf)]}catch(e){return false}if(nr!==duoNr)return false;api.duoWeg(true);
  duoV=L.map((x,i)=>{const c=document.createElement('canvas');c.className='d3c';c.style.pointerEvents='none';const b=x.vak.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1);c.width=Math.max(50,Math.round(b.width*q));c.height=Math.max(50,Math.round(b.height*q));x.vak.appendChild(c);x.vak.classList.add('is3d');return {...x,c,set:sets[i]}});
  const t0=performance.now();let v=0;const lus=nu=>{if(!duoV)return;requestAnimationFrame(lus);if(nu-v<30)return;v=nu;const t=(nu-t0)/1000;duoV.forEach(x=>eenmalig(x.set,{K:x.K,vos:x.vos,mode:x.mode,t,helm:false},x.c))};requestAnimationFrame(lus);return true},
 duoWeg(houd){if(!houd)duoNr++;if(!duoV)return;duoV.forEach(x=>{x.c.remove();x.vak.classList.remove('is3d')});duoV=null},
 _test(t,a){stil=true;stopOp=null;for(const f of[A,B])if(f.nu)f.act[f.nu].time=t;A.mix.update(0);B.mix.update(0);if(a!==undefined){az=a;azDoel=null}}};
const isPmode=m=>!!PIS[m];
window.VF3=api;

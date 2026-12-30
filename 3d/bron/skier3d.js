import {WebGLRenderer,Scene,PerspectiveCamera,AnimationMixer,DirectionalLight,HemisphereLight,Color,Mesh,Group,PlaneGeometry,CircleGeometry,ConeGeometry,CylinderGeometry,ShadowMaterial,MeshStandardMaterial,MeshBasicMaterial,BufferGeometry,BufferAttribute,Fog,PCFShadowMap,LoopRepeat} from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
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
// oefeningen thuis: k = standaard kijkhoek, n = kijkhoek bij zo wel/zo niet, b = afstand tussen de twee
const OEF={squat:{k:'opzij',n:'voren',b:.52,m:.86},muurzit:{k:'opzij',n:'opzij',b:.62,m:.95,muur:1},uitval:{k:'opzij',n:'voren',b:.5,m:1},zijuitval:{k:'voren',n:'voren',b:1.0,m:1.02,br:1.7},kuit:{k:'opzij',n:'achter',b:.45,m:.8,kuit:1,h:1.1}};
const muurM=new MeshStandardMaterial({color:'#e3c9a6',roughness:1}),plintM=new MeshStandardMaterial({color:'#a86f42',roughness:1});
const MUUR={meisje:.256,jongen:.267,vrouw:.337,man:.370};
const U={kuit:{value:0},spier:{value:0},tijd:{value:0}},LB={},lader=new GLTFLoader();let A=null,B=null,laadt=0;
function klaar(g,b){const m={};g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;if(o.material&&!m[o.material.name])m[o.material.name]=o.material;o.material=m[o.material.name]}});
 for(const q of Object.values(m)){q.metalness=0}
 const br=m.broek;br.onBeforeCompile=s=>{s.uniforms.uS=U.spier;s.uniforms.uK=U.kuit;s.uniforms.uT=U.tijd;s.vertexShader='attribute float _spier;attribute float _kuit;uniform float uK;varying float vS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS=mix(_spier,_kuit,uK);');s.fragmentShader='uniform float uS;uniform float uT;varying float vS;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat sp=smoothstep(.08,.85,vS)*uS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.02),sp);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.12,.01)*sp*(.35+.25*sin(uT*3.));')};
 m.vacht.onBeforeCompile=s=>{s.uniforms.uR=VR;s.vertexShader='varying vec3 vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=normal;');s.fragmentShader='uniform float uR;varying vec3 vO;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(uR>.5){float h=fract(.5+.33*vO.x+.2*vO.y);diffuseColor.rgb=.12+.88*clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}')};
 return {scene:g.scene,clips:g.animations,m}}
const VR={value:0};
const haal=b=>LB[b]||(LB[b]=lader.loadAsync(`${BASIS}${b}.glb`).then(g=>klaar(g,b)).catch(e=>{delete LB[b];throw e}));
const figuur=bron=>{const o=clone(bron.scene),mix=new AnimationMixer(o),act={};bron.clips.forEach(c=>{act[c.name]=mix.clipAction(c).setLoop(LoopRepeat,Infinity)});const n={};o.traverse(x=>{n[x.name]=x});const wand=new Group(),w1=new Mesh(new PlaneGeometry(1.05,1.75),muurM),w2=new Mesh(new PlaneGeometry(1.05,.11),plintM);w1.position.y=.875;w2.position.set(0,.055,.004);muurM.side=plintM.side=2;w1.receiveShadow=true;wand.add(w1,w2);wand.position.z=-MUUR[K.lijf]-.004;wand.visible=false;o.add(wand);S.add(o);return {wand,o,mix,act,n,m:bron.m,nu:null}};
const speel=(f,naam)=>{if(f.nu===naam)return;f.mix.stopAllAction();f.act[naam].reset().play();f.nu=naam};
let lijfNu='';
async function laadLijf(){const b=K.lijf,nr=++laadt,bron=await haal(b);if(nr!==laadt)return false;[A,B].forEach(f=>{if(f){f.mix.stopAllAction();S.remove(f.o)}});A=figuur(bron);B=figuur(bron);lijfNu=b;return true}
function kleed(){if(!A)return;const m=A.m,z=(n,c)=>m[n]&&c&&m[n].color.set(c),v=K.hoofd!=='mens',op=tab==='piste'||(tab==='ik'&&helm),V=VOS[vos]||VOS.rood;VR.value=vos==='regenboog'?1:0;
 z('jas',K.jas);z('broek',K.broek);z('helm',K.helm);z('glas',K.glas);z('haar',K.haar);z('ski',K.ski);z('stok',K.stok);z('sjaal',K.sjaal);z('rugzak',K.rugzak);z('vacht',V[0]);z('oorin',V[1]);z('hand',v||tab==='piste'?'#20283d':'#f0c3a0');z('kraag',v?'#d8324f':'#ffffff');
 const buiten=!OEF[tab];
 for(const f of[A,B]){const w=(n,a)=>{if(f.n[n])f.n[n].visible=!!a};w('hoofd_vos',v);w('hoofd_mens',!v);w('oren',v&&vos!=='woestijn');w('oren_groot',v&&vos==='woestijn');w('helm',op);w('haar_kort',!v&&!op);w('staartjes',!v&&K.kapsel==='staartjes');w('haar_lang',!v&&K.kapsel==='lang');
  w('bril_mens',!v&&K.bril);w('bril_vos',v&&K.bril);w('baard',!v&&K.baard);w('sproeten',!v&&K.sproeten);w('sjaal',buiten&&K.sjaal);w('kraag',!(buiten&&K.sjaal));w('rugzak',buiten&&K.rugzak);for(const s of['skiL','skiR','stokL','stokR'])w(s,tab==='piste')}}
const HOEK={achter:-2.75,opzij:-1.12,voren:0,schuin:-.42,ik:-.25};
function toon(){if(!A)return;const O=OEF[tab],n2=!!O&&naast;thuis.visible=tab!=='piste';piste.visible=berg.visible=tab==='piste';A.o.rotation.x=tab==='piste'?HEL:0;S.fog=tab==='piste'?mist:null;
 B.o.visible=n2;const kl=/^(meisje|jongen)$/.test(K.lijf)?.8:1,b=n2?O.b*kl:0,a=n2?HOEK[O.n]:0,dx=Math.cos(a)*b,dz=-Math.sin(a)*b;A.o.position.set(-dx,0,-dz);B.o.position.set(dx,0,dz);A.wand.visible=B.wand.visible=!!(O&&O.muur);
 speel(A,O?tab:tab==='piste'?'hooglaag':'zwaai');speel(B,O?tab+'fout':'squatfout');if(n2){A.act[tab].time=0;B.act[tab+'fout'].time=0}
 mat.scale.setScalar(n2?O.b+.75:O?O.m:.62);U.spier.value=O&&spier?1:0;U.kuit.value=O&&O.kuit?1:0}
let sleep=null;cv.addEventListener('pointerdown',e=>{sleep=e.clientX;azDoel=null;try{cv.setPointerCapture(e.pointerId)}catch(x){}});cv.addEventListener('pointermove',e=>{if(sleep===null)return;az-=(e.clientX-sleep)*.011;sleep=e.clientX;bijDraai&&bijDraai()});['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{sleep=null}));
function maat(){if(!doos||!R)return;const w=doos.clientWidth,h=doos.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}const ro=new ResizeObserver(maat);let vorig=performance.now(),skiT=0,tel=0,telT=vorig,slecht=0;
function beeld(nu){if(!doos){loopt=0;return}loopt=requestAnimationFrame(beeld);const ruw=nu-vorig,dt=Math.min(.1,ruw/1000);vorig=nu;if(ruw>600){tel=0;telT=nu}else tel++;
 // traag toestel: eerst minder scherp, daarna terug naar de tekening
 if(nu-telT>2500){const fps=tel*1000/(nu-telT);api.fps=fps;tel=0;telT=nu;if(fps<24){slecht++;if(slecht>=2&&dpr>1){dpr=1;R.setPixelRatio(1);maat();slecht=0}else if(slecht>=3&&fps<12&&!api.altijd){kapot=true;api.weg();api.stuk&&api.stuk();return}}else slecht=0}
 if(!A)return;const s=stil?0:dt*(traag?.35:1);A.mix.update(s);if(B.o.visible)B.mix.update(s);U.tijd.value=nu/1000;
 if(azDoel!==null){az+=(azDoel-az)*Math.min(1,dt*7);if(Math.abs(azDoel-az)<.002){az=azDoel;azDoel=null}}
 const h=1.65; // zelfde camera voor iedereen, zodat een kind ook echt kleiner is
 let r,ky,cy;
 if(tab==='piste'){skiT=A.act.hooglaag.time;afst+=s*VAART;rij.forEach(o=>{const z=6.5-((o.userData.z+afst)%o.userData.len);o.position.z=z;o.scale.setScalar(Math.max(.001,Math.min(1,(z+15.5)/2)));o.visible=Math.hypot(o.position.x-C.position.x,z-C.position.z)>3.7});
  sporen.forEach(m=>{const p=m.geometry.attributes.position,w=2*Math.PI/LUS;for(let i=0;i<=NS;i++){const z=-i*.22,t=skiT+z/VAART,x=ZIJ*Math.sin(w*t)+m.userData.sd*.12;p.setXYZ(i*2,x-.035,-.003,z);p.setXYZ(i*2+1,x+.035,-.003,z)}p.needsUpdate=true});
  r=5.7*Math.max(1,1.0/C.aspect)*(.55+.45*h/1.65);ky=.95;cy=h*.46;ky+=(1-Math.cos(az))*1.1}
 else if(tab==='ik'){r=h*2.75*Math.max(1,.62/C.aspect);ky=h*.66;cy=h*.56}
 else{const n=B.o.visible,O=OEF[tab];r=h*2.35*(O.h||1)*Math.max(1,(n?(O.b*2+(O.br||1.2))/2.08:Math.max(.86,O.m*.9))/C.aspect)*(n&&/^(meisje|jongen)$/.test(K.lijf)?.8:1);r*=O.h?1:dicht;ky=h*.72;cy=h*((O.h?.52:.47)-(n?.05:0))}
 const mx=tab==='piste'?ZIJ*.62*Math.sin(2*Math.PI*skiT/LUS):0;C.position.set(mx+Math.sin(az)*r,ky,Math.cos(az)*r);C.lookAt(mx,cy,0);zon.position.x=mx-2.6;zon.target.position.x=mx;R.render(S,C)}
let afst=0;
let beurt=0;
const api={get kapot(){return kapot},get vak(){return doos},fps:0,altijd:false,stuk:null,
 async mount(vak,o){if(kapot)return false;const nr=++beurt;api.zet(o,true);az=HOEK[o.kant||(OEF[o.mode]||{k:'schuin'}).k];azDoel=null;traag=!!o.traag;
  try{if(lijfNu!==K.lijf||!A){if(!await laadLijf())return false}}catch(e){return false}
  if(nr!==beurt||kapot)return false;if(doos&&doos!==vak)api.weg(true);doos=vak;bijDraai=o.bijDraai||null;dicht=o.dicht?.84:1;cv.style.pointerEvents=o.vast?'none':'';kleed();toon();vak.appendChild(cv);vak.classList.add('is3d');ro.disconnect();ro.observe(vak);maat();vorig=performance.now();tel=0;telT=vorig;if(!loopt)loopt=requestAnimationFrame(beeld);return true},
 weg(houd){if(!houd)beurt++;if(!doos)return;doos.classList.remove('is3d');cv.remove();ro.disconnect();doos=null},
 async zet(o,rustig){if(o.K)K=o.K;if(o.vos)vos=o.vos;if(o.mode)tab=o.mode;if('traag'in o)traag=o.traag;if('spier'in o)spier=o.spier;if('naast'in o)naast=o.naast;if('helm'in o)helm=o.helm;if('stil'in o)stil=o.stil;if(rustig)return;if(o.kant)azDoel=HOEK[o.kant];if(doos&&lijfNu!==K.lijf)try{if(!await laadLijf())return}catch(e){return}kleed();toon()},
 _test(t,a){stil=true;A.mix.setTime(t);B.mix.setTime(t);if(a!==undefined){az=a;azDoel=null}}};
window.VF3=api;

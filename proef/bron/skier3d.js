import {WebGLRenderer,Scene,PerspectiveCamera,AnimationMixer,DirectionalLight,HemisphereLight,Color,Mesh,Group,PlaneGeometry,CircleGeometry,ConeGeometry,CylinderGeometry,ShadowMaterial,MeshStandardMaterial,MeshBasicMaterial,BufferGeometry,BufferAttribute,Fog,PCFShadowMap,LoopRepeat} from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js';
const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const JAS=[['#ee6a1f','Oranje'],['#2f6fd6','Blauw'],['#d8324f','Rood'],['#2f6b5a','Groen'],['#8a5bd6','Paars'],['#ffcf3f','Geel']];
const BROEK=[['#1b2a4a','Donkerblauw'],['#5d6379','Grijs'],['#7a1f33','Bordeaux'],['#2f6b5a','Groen'],['#e9edf3','Wit']];
const HELM=[['#d8324f','Rood'],['#ffffff','Wit'],['#1b2a4a','Donkerblauw'],['#ffcf3f','Geel'],['#2f6fd6','Blauw']];
const VOS={rood:['#ee6a1f','#ffd9c2','Rode vos'],pool:['#f4f7fb','#b9c8dc','Poolvos'],zilver:['#8e9aad','#dfe5ee','Zilvervos'],woestijn:['#e2b77c','#b07a4a','Woestijnvos'],zwart:['#3a4054','#e88a8a','Zwarte vos'],goud:['#f2b632','#9a6a00','Gouden vos'],regenboog:['#ffffff','#ffffff','Regenboogvos']};
const lees=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
// alleen lezen: de vos van het actieve VosFit-profiel op dit toestel
let vos='rood',vosnaam='';try{const a=localStorage.getItem('vosfit-active')||'p1',f=(lees('vosfit-ch',{})[a]||{}).fox||{};vos=f.k==='sneeuw'?'pool':VOS[f.k]?f.k:'rood';vosnaam=String(f.n||'').slice(0,16)}catch(e){}
const K=Object.assign({lijf:'man',hoofd:'vos',kapsel:'kort',jas:JAS[1][0],broek:BROEK[0][0],helm:HELM[0][0]},lees('proef-skier',{}));
if(!['meisje','jongen','vrouw','man'].includes(K.lijf))K.lijf='man';
const bewaar=()=>{try{localStorage.setItem('proef-skier',JSON.stringify(K))}catch(e){}};
let tab='squat',traag=false,spier=false,naast=false,pauze=RM,az=0,azDoel=null,kant='opzij';
const doos=$('beeld'),cv=$('cv');let R;
try{R=new WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){$('fout').hidden=false;$('fout').textContent='Dit toestel kan geen 3D tonen. In de app zie je dan straks de oude tekening.';$('laad').hidden=true;throw e}
R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=PCFShadowMap;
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
const U={spier:{value:0},tijd:{value:0}},LB={},lader=new GLTFLoader();let A=null,B=null,laadt=0;
function klaar(g,b){const m={};g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;if(o.material&&!m[o.material.name])m[o.material.name]=o.material;o.material=m[o.material.name]}});
 for(const q of Object.values(m)){q.metalness=0}
 const br=m.broek;br.onBeforeCompile=s=>{s.uniforms.uS=U.spier;s.uniforms.uT=U.tijd;s.vertexShader='attribute float _spier;varying float vS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS=_spier;');s.fragmentShader='uniform float uS;uniform float uT;varying float vS;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat sp=smoothstep(.08,.85,vS)*uS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.02),sp);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.12,.01)*sp*(.35+.25*sin(uT*3.));')};
 m.vacht.onBeforeCompile=s=>{s.uniforms.uR=VR;s.vertexShader='varying vec3 vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=normal;');s.fragmentShader='uniform float uR;varying vec3 vO;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(uR>.5){float h=fract(.5+.33*vO.x+.2*vO.y);diffuseColor.rgb=.12+.88*clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}')};
 return {scene:g.scene,clips:g.animations,m}}
const VR={value:vos==='regenboog'?1:0};
const haal=b=>LB[b]||(LB[b]=lader.loadAsync(`${b}.glb`).then(g=>klaar(g,b)).catch(e=>{delete LB[b];throw e}));
const figuur=bron=>{const o=clone(bron.scene),mix=new AnimationMixer(o),act={};bron.clips.forEach(c=>{act[c.name]=mix.clipAction(c).setLoop(LoopRepeat,Infinity)});const n={};o.traverse(x=>{n[x.name]=x});S.add(o);return {o,mix,act,n,m:bron.m,nu:null}};
const speel=(f,naam)=>{if(f.nu===naam)return;const t=f.nu?f.act[f.nu].time:0;f.mix.stopAllAction();f.act[naam].reset().play();f.nu=naam;if(naam.startsWith('squat')&&t)f.act[naam].time=0};
async function laadLijf(){const b=K.lijf,nr=++laadt,t0=performance.now();$('laad').hidden=!!A;$('fout').hidden=true;
 try{const bron=await haal(b);if(nr!==laadt)return;[A,B].forEach(f=>{if(f){f.mix.stopAllAction();S.remove(f.o)}});A=figuur(bron);B=figuur(bron);$('laad').hidden=true;laadMs=laadMs||performance.now()-t0;kleed();toon()}
 catch(e){if(nr!==laadt)return;$('laad').hidden=true;$('fout').hidden=false;$('fout').textContent='Laden lukt niet. Controleer je internet en open de pagina opnieuw.'}}
let laadMs=0;
function kleed(){if(!A)return;const m=A.m,z=(n,c)=>m[n]&&m[n].color.set(c),v=K.hoofd==='vos',op=tab!=='squat',V=VOS[vos];
 z('jas',K.jas);z('broek',K.broek);z('helm',K.helm);z('vacht',V[0]);z('oorin',V[1]);z('hand',v||tab==='piste'?'#20283d':'#f0c3a0');z('kraag',v?'#d8324f':'#ffffff');
 for(const f of[A,B]){const w=(n,a)=>{if(f.n[n])f.n[n].visible=a};w('hoofd_vos',v);w('hoofd_mens',!v);w('oren',v&&vos!=='woestijn');w('oren_groot',v&&vos==='woestijn');w('helm',op);w('haar_kort',!v&&!op);w('staartjes',!v&&K.kapsel==='staartjes');w('haar_lang',!v&&K.kapsel==='lang');for(const s of['skiL','skiR','stokL','stokR'])w(s,tab==='piste')}}
const HOEK={opzij:-1.12,voren:0};
function toon(){if(!A)return;const n2=tab==='squat'&&naast;thuis.visible=tab!=='piste';piste.visible=berg.visible=tab==='piste';A.o.rotation.x=tab==='piste'?HEL:0;S.fog=tab==='piste'?mist:null;doos.dataset.t=tab;
 B.o.visible=n2;const b=n2?.52:0;A.o.position.x=-b;B.o.position.x=b;
 speel(A,tab==='squat'?'squat':tab==='piste'?'hooglaag':'zwaai');speel(B,'squatfout');if(n2){A.act.squat.time=0;B.act.squatfout.time=0}
 mat.scale.setScalar(n2?1.25:tab==='ik'?.62:.86);$('wel').hidden=$('niet').hidden=!n2;U.spier.value=tab==='squat'&&spier?1:0;ui()}
function ui(){document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===tab));document.querySelectorAll('[data-p]').forEach(p=>p.hidden=p.dataset.p!==tab);
 document.querySelectorAll('[data-kant]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kant===kant&&!naast));document.querySelectorAll('[data-k=traag]').forEach(b=>b.setAttribute('aria-pressed',traag));$('bspier').setAttribute('aria-pressed',spier);$('bnaast').setAttribute('aria-pressed',naast);$('spiert').hidden=!(spier&&tab==='squat');
 document.querySelectorAll('[data-k=pauze]').forEach(b=>{b.hidden=!RM;b.textContent=pauze?'Speel af':'Pauze'});
 document.querySelectorAll('[data-z]').forEach(b=>b.setAttribute('aria-pressed',K[b.dataset.z]===b.dataset.w));$('kapsels').hidden=K.hoofd!=='mens'}
function draai(k){kant=k;azDoel=HOEK[k]}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){tab=d.tab;if(tab==='squat')naast?draai('voren'):draai('opzij');else azDoel=tab==='ik'?-.25:-.42;if(tab!=='squat')kant='';kleed();toon();return}
 if(d.kant){naast=false;draai(d.kant);toon();return}
 if(d.k==='traag'){traag=!traag;ui();return}if(d.k==='pauze'){pauze=!pauze;ui();return}
 if(b.id==='bspier'){spier=!spier;toon();return}if(b.id==='bnaast'){naast=!naast;draai(naast?'voren':'opzij');toon();return}
 if(d.z){const oud=K.lijf;K[d.z]=d.w;bewaar();if(K.lijf!==oud){ui();laadLijf()}else{kleed();ui()}}});
const st=(id,L,z)=>{$(id).innerHTML=L.map(([c,n])=>`<button type="button" class="st" data-z="${z}" data-w="${c}" aria-label="${n}" title="${n}" style="--c:${c}"></button>`).join('')};st('jas',JAS,'jas');st('broek',BROEK,'broek');st('helm',HELM,'helm');
$('vosl').textContent=vosnaam?`${vosnaam} (${VOS[vos][2].toLowerCase()})`:VOS[vos][2];
let sleep=null;cv.addEventListener('pointerdown',e=>{sleep=e.clientX;azDoel=null;try{cv.setPointerCapture(e.pointerId)}catch(x){}});cv.addEventListener('pointermove',e=>{if(sleep===null)return;az-=(e.clientX-sleep)*.011;sleep=e.clientX;if(kant){kant='';ui()}});['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{sleep=null}));
function maat(){const w=doos.clientWidth,h=doos.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}new ResizeObserver(maat).observe(doos);maat();
az=HOEK.opzij;let vorig=performance.now(),skiT=0,tel=0,telT=vorig;
function beeld(nu){requestAnimationFrame(beeld);const dt=Math.min(.1,(nu-vorig)/1000);vorig=nu;tel++;if(nu-telT>1500){$('meet').textContent=`${Math.round(tel*1000/(nu-telT))} beelden per seconde, model geladen in ${laadMs<100?'minder dan 0,1':(laadMs/1000).toFixed(1).replace('.',',')} sec`;tel=0;telT=nu}
 if(!A)return;const s=pauze?0:dt*(traag?.35:1);A.mix.update(s);if(B.o.visible)B.mix.update(s);U.tijd.value=nu/1000;
 if(azDoel!==null){az+=(azDoel-az)*(RM?1:Math.min(1,dt*7));if(Math.abs(azDoel-az)<.002){az=azDoel;azDoel=null}}
 const h=1.65; // zelfde camera voor iedereen, zodat een kind ook echt kleiner is
 let r,ky,cy;
 if(tab==='piste'){skiT=A.act.hooglaag.time;afst+=s*VAART;rij.forEach(o=>{const z=6.5-((o.userData.z+afst)%o.userData.len);o.position.z=z;o.scale.setScalar(Math.max(.001,Math.min(1,(z+15.5)/2)));o.visible=Math.hypot(o.position.x-C.position.x,z-C.position.z)>3.7});
  sporen.forEach(m=>{const p=m.geometry.attributes.position,w=2*Math.PI/LUS;for(let i=0;i<=NS;i++){const z=-i*.22,t=skiT+z/VAART,x=ZIJ*Math.sin(w*t)+m.userData.sd*.12;p.setXYZ(i*2,x-.035,-.003,z);p.setXYZ(i*2+1,x+.035,-.003,z)}p.needsUpdate=true});
  r=5.7*Math.max(1,1.0/C.aspect)*(.55+.45*h/1.65);ky=.95;cy=h*.46;ky+=(1-Math.cos(az))*1.1}
 else if(tab==='ik'){r=h*2.75*Math.max(1,.62/C.aspect);ky=h*.66;cy=h*.56}
 else{const n=B.o.visible;r=n?h*2.35*Math.max(1,1.15/C.aspect*(1.65/h*.55+.45)):h*2.35*Math.max(1,.86/C.aspect);ky=h*.72;cy=h*.47}
 const mx=tab==='piste'?ZIJ*.62*Math.sin(2*Math.PI*skiT/LUS):0;C.position.set(mx+Math.sin(az)*r,ky,Math.cos(az)*r);C.lookAt(mx,cy,0);zon.position.x=mx-2.6;zon.target.position.x=mx;R.render(S,C)}
let afst=0;ui();laadLijf().then(()=>{window.klaar3d=true});requestAnimationFrame(beeld);
window.__p={get A(){return A},K,zetTijd(t){pauze=true;A.mix.setTime(t);B.mix.setTime(t)},az(a){az=a;azDoel=null}};

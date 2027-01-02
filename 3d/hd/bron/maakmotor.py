# v28: nieuwe stijl in de bestaande motor. Oude stijl blijft voor thuis en voor trage toestellen.
s=open('skier3d_v27.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
r("NeutralToneMapping} from 'three';","NeutralToneMapping,ACESFilmicToneMapping} from 'three';")
r("import INFO from './info.json';","import INFO from './info.json';\nimport {ZON,metPers,vachtU,pels,schil,zetVacht,VACHT,skiT as skiPlaat,wereld,stoffen} from './stijl.js';\nimport {TextureLoader,Vector3} from 'three';")
# twee werelden: oud en nieuw
r("// thuis: schaduw op een matje","""// nieuwe stijl: eigen scene met panorama, vacht en echte stoffen
const V3='28',VL3='29',BV=[['Hoog',14,2,2048],['Middel',9,1.5,1024],['Licht',5,1,1024]],LS='vosfit-3d';let niv=0,hdOk=true;
try{const x=JSON.parse(localStorage.getItem(LS)||'null');if(x&&Date.now()-x.d<14*864e5){if(x.n>=3)hdOk=false;else niv=x.n}else if((navigator.deviceMemory||8)<=3)niv=1;const q=new URLSearchParams(location.search).get('stijl');if(q==='oud')hdOk=false;if(q==='nieuw')hdOk=true}catch(e){}
const onthoud=n=>{try{localStorage.setItem(LS,JSON.stringify({n,d:Date.now()}))}catch(e){}};
const SH=new Scene(),zonH=new DirectionalLight('#fff0d8',3.4);zonH.castShadow=true;zonH.shadow.radius=3;zonH.shadow.normalBias=.012;zonH.shadow.bias=-.0004;Object.assign(zonH.shadow.camera,{left:-2.6,right:2.6,top:2.4,bottom:-2.4,near:.5,far:14});SH.add(zonH,zonH.target);
// thuis: schaduw op een matje""")
r("piste=OMG.piste;berg=OMG.ver;piste.visible=berg.visible=false}","piste=OMG.piste;berg=OMG.ver;piste.visible=berg.visible=false}let bulten=[];")
# sporen en bulten per wereld
i=s.index("const NS=44,sporen=");j=s.index("const mist=new Fog")
s=s[:i]+"""const NS=44,maakSporen=(ouder,kl,o)=>[-1,1,-1,1].map((sd,nr)=>{const g=new BufferGeometry(),p=new Float32Array((NS+1)*6),ix=[];for(let i=0;i<NS;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new BufferAttribute(p,3));g.setIndex(ix);const m=new Mesh(g,new MeshBasicMaterial({color:kl,side:2,transparent:true,opacity:o,depthWrite:false}));m.frustumCulled=false;m.userData.sd=sd;m.userData.b=nr>1;m.renderOrder=1;ouder.add(m);return m});let sporen=maakSporen(piste,'#a9c1de',.45);
"""+s[j:]
r("const bg=new LatheGeometry(","const bg=new LatheGeometry(")
r(",bulten=Array.from({length:14},()=>{const m=new Mesh(bg,std('#d9e5f5'));m.receiveShadow=true;m.visible=false;piste.add(m);return m});",""",maakBulten=(ouder,mt)=>Array.from({length:14},()=>{const m=new Mesh(bg,mt);m.receiveShadow=true;m.visible=false;ouder.add(m);return m});bulten=maakBulten(piste,std('#d9e5f5'));
// wisselen tussen de twee stijlen
const OUD={S,OMG,piste,berg,sporen,bulten,thuis,mat,zon};let W=OUD,NIEUW=null,nieuwL=null;
const haalNieuw=()=>nieuwL||(nieuwL=wereld(SH,R,HEL,BASIS+'hd/',V3).then(o=>{const th=new Group(),m2=mat.clone(),s2=sch.clone();m2.material=new MeshStandardMaterial({color:'#f3f6fb',roughness:1});s2.material=new ShadowMaterial({opacity:.22});th.add(m2,s2);SH.add(th);NIEUW={S:SH,OMG:o,piste:o.piste,berg:o.ver,sporen:maakSporen(o.piste,'#7f9cc8',.42),bulten:maakBulten(o.piste,o.sneeuw(true)),thuis:th,mat:m2,zon:zonH};o.licht(niv);schaduwH();return NIEUW}).catch(e=>{nieuwL=null;throw e}));
const schaduwH=()=>{const q=BV[niv][3];zonH.shadow.mapSize.set(q,q);if(zonH.shadow.map){zonH.shadow.map.dispose();zonH.shadow.map=null}};
function wissel(w){if(W===w)return;W=w;OMG=w.OMG;piste=w.piste;berg=w.berg;sporen=w.sporen;bulten=w.bulten;w.S.add(UA.g,UB.g);if(R){R.toneMapping=w===OUD?NeutralToneMapping:ACESFilmicToneMapping;R.toneMappingExposure=w===OUD?1.04:1.12}}
// teken met de juiste wereld
function plaat(){if(W===NIEUW){const k=A.n.heup;if(k){k.getWorldPosition(hp_);hp_.y-=.3}zonH.target.position.copy(hp_);zonH.position.copy(hp_).addScaledVector(ZON,6);const P=isP();W.OMG.ver.visible=P;OMG.hoogte(R.domElement.height/(2*Math.tan(C.fov*Math.PI/360)))}R.render(W.S,C)}const hp_=new Vector3();
const lagen=()=>{for(const k in SETS)if(SETS[k].hd)for(const f of[SETS[k].A,SETS[k].B])zetLagen(f)},zetLagen=f=>{f.schil.forEach(x=>{x.count=BV[niv][1];x.receiveShadow=niv===0});f.m._u.uLagen.value=haarU.uLagen.value=sjaalU.uLagen.value=BV[niv][1]};
function niveau(n,bewaar){niv=n;lagen();FL_&&FL_.lagen&&FL_.lagen();if(NIEUW){NIEUW.OMG.licht(n);schaduwH()}if(W===NIEUW)dpr=Math.min(BV[n][2],devicePixelRatio||1);if(doos)maat();if(bewaar)onthoud(n)}
async function terugNaarOud(){hdOk=false;onthoud(3);dpr=Math.min(1.5,devicePixelRatio||1);if(await laadLijf()){const t=A.nu;kleed();toon();maat()}}""")
# laden
r("const LUS=p.T" if False else "const haal=b=>LB[b]||","""function klaarH(g,b,tx){const m=stoffen(tx),u=vachtU(),m0=pels(u,0),m1=pels(u,1),h0=pels(haarU,0,1),h1=pels(haarU,1,1),sj0=pels(sjaalU,0,1),sj1=pels(sjaalU,1,1);g.scene.traverse(o=>{if(!o.isMesh)return;const n=o.material.name.replace(/\\.\\d+$/,'');o.frustumCulled=false;o.castShadow=o.receiveShadow=true;if(n==='vacht')o.material=m0;else if(n==='pels'){o.visible=false;o.castShadow=false;o.userData.lagen=1}else if(n==='haar'){o.material=h0;o.userData.lagen=2}else if(n==='sjaal'){o.material=sj0;o.userData.lagen=3}else if(m[n])o.material=m[n];else console.warn('stof',n)});
 const gloei=(q,at,som)=>{q.onBeforeCompile=s=>{Object.assign(s.uniforms,{uS:U.spier,uT:U.tijd,uA:U.sa,uH:U.sh,uB:U.sb});s.vertexShader=at+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nvS=min(1.,'+som+');');s.fragmentShader='uniform float uS;uniform float uT;varying float vS;\\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\\nfloat sp=smoothstep(.08,.85,vS)*uS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.02),sp);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\\ntotalEmissiveRadiance+=vec3(1.,.12,.01)*sp*(.35+.25*sin(uT*3.));')}};
 gloei(m.broek,'attribute vec4 _spier;attribute float _heup;uniform vec4 uA;uniform float uH;varying float vS;\\n','dot(_spier,uA)+_heup*uH');m.jas=m.jas;gloei(m.jas,'attribute vec4 _romp;uniform vec4 uB;varying float vS;\\n','dot(_romp,uB)');m.broek.customProgramCacheKey=()=>'broekH';m.jas.customProgramCacheKey=()=>'jasH';
 Object.assign(m,{_u:u,_m1:m1,_h1:h1,_s1:sj1});return {scene:g.scene,clips:g.animations,m,hd:true}}
const haarU=vachtU(.030),sjaalU=vachtU(.030);haarU.cW.value.set('#fff');
metPers(lader);const tl=new TextureLoader(),haalH=b=>LB['+'+b]||(LB['+'+b]=Promise.all([lader.loadAsync(`${BASIS}hd/${b}.glb?v=${VL3}`),...['jas_normal','jas_ao','broek_normal','broek_ao'].map(n=>tl.loadAsync(`${BASIS}hd/${b}_${n}.webp?v=${V3}`).then(t=>{t.flipY=false;t.anisotropy=8;return t})),haalNieuw()]).then(([g,a,b_,c,d])=>klaarH(g,b,[a,b_,c,d])).catch(e=>{delete LB['+'+b];throw e}));
const haal=b=>LB[b]||""")
r("o.add(kleed_);o.add(wand);S.add(o);return {wand,","o.add(kleed_);o.add(wand);(bron.hd?SH:S).add(o);const schillen=[];if(bron.hd){const l=[];o.traverse(x=>{if(x.userData.lagen)l.push(x)});for(const x of l){const q=schil(x,x.userData.lagen===2?bron.m._h1:x.userData.lagen===3?bron.m._s1:bron.m._m1);q.userData.van=x;schillen.push(q)}}return {hd:!!bron.hd,schil:schillen,wand,")
r("async function setVan(b){if(SETS[b])return SETS[b];const bron=await haal(b);if(SETS[b])return SETS[b];const oud=K;K={...K,lijf:b};const x={A:figuur(bron),B:figuur(bron)};K=oud;x.A.o.visible=x.B.o.visible=false;return SETS[b]=x}",
"""const wilHd=(m=tab)=>hdOk&&!OEF[m];
async function setVan(b,h=wilHd()){const k=(h?'+':'')+b;if(SETS[k])return SETS[k];let bron;try{bron=await(h?haalH(b):haal(b))}catch(e){if(h)return setVan(b,false);throw e}if(SETS[k])return SETS[k];const oud=K;K={...K,lijf:b};const x={A:figuur(bron),B:figuur(bron),hd:h,k};K=oud;x.A.o.visible=x.B.o.visible=false;if(h)for(const f of[x.A,x.B])zetLagen(f);return SETS[k]=x}""")
r("A=x.A;B=x.B;A.o.visible=true;lijfNu=A.lijf}","A=x.A;B=x.B;A.o.visible=true;lijfNu=A.lijf;hdNu=!!x.hd;wissel(hdNu?NIEUW:OUD)}let hdNu=false;const andere=()=>lijfNu!==K.lijf||!A||hdNu!==wilHd()&&!(wilHd()&&!SETS['+'+K.lijf]&&mislukt);let mislukt=false;")
r("x=await setVan(b);if(nr!==laadt)return false;kiesSet(x);return true}","h=wilHd(),x=await setVan(b,h);if(nr!==laadt)return false;if(h!==x.hd)mislukt=true;else if(h)mislukt=false;const d=Math.min(x.hd?BV[niv][2]:licht_?1.5:2,devicePixelRatio||1);kiesSet(x);if(d!==dpr){dpr=d;if(doos)maat()}return true}")
# kleding
r("function kleed(){if(!A)return;const m=A.m,","""function kleedH(){const m=A.m,z=(n,c)=>m[n]&&c&&m[n].color.set(c),v=K.hoofd!=='mens',buiten=isP()||tab==='ik'&&helm,bril=K.op==='bril',helmOp=buiten&&!bril,licht=K.jas==='#ffcf3f'||K.jas==='#e9edf3';
 z('jas',K.jas);m.jas.color.lerp(new Color('#10182a'),.16);z('broek',K.broek);z('helm',K.helm);z('lens',K.glas);m.lens.color.lerp(new Color('#2b3a78'),.25);z('haar2',K.haar);z('pool',K.stok);sjaalU.cV.value.set(K.sjaal||'#d8324f');z('rugzak',K.rugzak);z('logo',licht?'#1b2a4a':'#f4f6fa');z('lid',vos==='regenboog'?'#e2504a':(VACHT[vos]||VACHT.rood)[0]);haarU.cV.value.set(K.haar||'#6b4226');if(m._ski!==K.ski&&K.ski){m._ski=K.ski;skiPlaat(K.ski,m.skitop.map)}zetVacht(m._u,vos);m._u.uBoog.value=vos==='regenboog'?1:0;m._u.uHelm.value=helmOp&&v?1:0;m.huid.userData.spr.value=K.sproeten?1:0;
 for(const f of[A,B]){const w=(n,a)=>{if(f.n[n])f.n[n].visible=!!a};w('kop',v);w('gezicht',v);w('hoofd_mens',!v);w('haar_kort',!v&&!helmOp);w('staartjes',!v&&K.kapsel==='staartjes');w('haar_lang',!v&&K.kapsel==='lang');w('baard',!v&&K.baard);w('bril_mens',!v&&K.bril);w('bril_vos',v&&K.bril);w('helm',helmOp);w('skibril',buiten);w('sjaal',K.sjaal);w('rugzak',K.rugzak);
  for(const q of f.schil)q.visible=q.userData.van.name==='kop_schil'?v:q.userData.van.visible;for(const k of['L','R']){w('ski'+k,isP());w('stok'+k,isP()&&PIS[tab].stok)}pasHoofd(f,helmOp,v)}}
// helm en skibril: de bril zit ruimer over een helm, en alles wat kleiner op een mensenhoofd
const HC=new Vector3(0,.158,0);function pasHoofd(f,h,v){for(const n of['helm','skibril']){const o=f.n[n];if(!o)continue;if(!o.userData.p){o.userData.p=o.position.clone();o.userData.s=o.scale.clone()}const k=(n==='skibril'&&h?1.10:1)*(v?1:MENS[0]);o.scale.copy(o.userData.s).multiplyScalar(k);o.position.copy(o.userData.p).sub(HC).multiplyScalar(k).add(HC);if(!v){o.position.y+=MENS[1];o.position.z+=MENS[2]}}}const MENS=[.90,0,0];
function kleed(){if(!A)return;if(A.hd)return kleedH();const m=A.m,""")
r("z('helm',K.helm);z('glas',K.glas);z('haar',K.haar);z('ski',K.ski)","z('helm',K.helm);z('glas',K.glas);z('haar',K.haar);z('ski',K.ski)")
r("w('helm',op);w('haar_kort',!v&&!op)","w('helm',op&&(K.op!=='bril'||!isP()||true));w('haar_kort',!v&&!op)")
# beeld
r("thuis.visible=!P;piste.visible=berg.visible=P;","W.thuis.visible=!P;piste.visible=berg.visible=P;if(W.OMG&&W.OMG.boog)W.OMG.boog.visible=P&&boogAan&&!V2_();")
r("S.fog=P?mist:null;","S.fog=P&&!A.hd?mist:null;")
r(" mat.scale.setScalar("," W.mat.scale.setScalar(")
r("R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();if(FL_)","R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();if(FL_)")
r("R.render(S,C)}\n// druk, pijlen","plaat()}\nlet boogAan=false;const V2_=()=>isP()&&verg&&fout;\n// druk, pijlen")
r("C.updateProjectionMatrix();camera();R.render(S,C);const x=doel","C.updateProjectionMatrix();camera();plaat();const x=doel")
r("maat();camera();R.render(S,C)}}","maat();camera();plaat()}}")
# snelheid bewaken
r("if(nu-telT>2500){const fps=tel*1000/(nu-telT);api.fps=fps;tel=0;telT=nu;if(fps<24)","if(nu-telT>2500){const fps=tel*1000/(nu-telT);api.fps=fps;tel=0;telT=nu;if(hdNu&&!vosM){if(fps<27&&!api.altijd&&nu-sinds>4000){if(++slecht>=2){slecht=0;if(niv<2)niveau(niv+1,true);else if(fps<25)terugNaarOud();else onthoud(2)}}else slecht=0}else if(fps<24)")
r("let vorig=performance.now(),licht_=false,","let sinds=0,vorig=performance.now(),licht_=false,")
# camera en zon
r("zon.position.x=mx-2.6;zon.target.position.x=mx}","if(W===OUD){zon.position.x=mx-2.6;zon.target.position.x=mx}else if(isP()&&OMG.boog.visible){const p=PIS[tab],t0=skiT;if(p.w){const tot=p.w[p.w.length-1],w0=op(p,'w',t0);OMG.lijn(q=>{let t=t0+q,r_=0;while(t>=p.T){t-=p.T;r_++}return [op(p,'x',t),op(p,'w',t)+r_*tot-w0]},p.T)}else OMG.lijn(q=>[p.A*Math.sin(2*Math.PI*(t0+q)/p.T),q*VAART],p.T)}}")
# oude sneeuw schoof de verkeerde kant op: wordt in omgeving.js hersteld
# duo en foto
r("function eenmalig(set,o,doel){const z={A,B,","function eenmalig(set,o,doel){const z={hdNu,boogAan,A,B,")
r("tab=o.mode;spier=naast=false;","tab=o.mode;boogAan=!!o.boog;spier=naast=false;")
r("fout,verg,uit}=z);UA.g.visible","fout,verg,uit,boogAan}=z);UA.g.visible")
r("kiesSet({A:z.A,B:z.B});","kiesSet({A:z.A,B:z.B,hd:z.hdNu});")
r("sets=[await setVan(L[0].K.lijf),await setVan(L[1].K.lijf)]","sets=[await setVan(L[0].K.lijf,wilHd(L[0].mode)),await setVan(L[1].K.lijf,wilHd(L[1].mode))]")
r("const set=await setVan(o.K.lijf);if(o.fout)await laadFouten(o.K.lijf);","const set=await setVan(o.K.lijf,wilHd(o.mode));if(o.fout)await laadFouten(o.K.lijf);")
r("FL[b]||(FL[b]=Promise.all([lader.loadAsync(`${BASIS}${b}-fouten.glb`),setVan(b)]).then","FL[(wilHd()?'+':'')+b]||(FL[(wilHd()?'+':'')+b]=Promise.all([lader.loadAsync(`${BASIS}${b}-fouten.glb`),setVan(b)]).then")
r(".catch(e=>{delete FL[b];throw e}));\nlet sleep",".catch(e=>{delete FL[b];delete FL['+'+b];throw e}));\nlet sleep")
r("fout=null;verg=false;uit=null;tempo=1;api.zet(","fout=null;verg=false;uit=null;boogAan=false;tempo=1;sinds=performance.now();api.zet(")
r("try{if(lijfNu!==K.lijf||!A){if(!await laadLijf())return false}}","try{if(andere()){if(!await laadLijf())return false}}")
r("if('verg'in o)verg=o.verg;","if('verg'in o)verg=o.verg;if('boog'in o)boogAan=o.boog;")
r("if(doos&&lijfNu!==K.lijf)try","if(doos&&andere())try")
# metingen voor de coachlabels
r(" spoel(u){"," // punten op het scherm voor de hoeklijn; piek = de diepste stand in deze oefening\n coach(){if(!A||!A.nu||!isP())return null;const q=meetHoek(A),k=(hdNu?'+':'')+lijfNu+A.nu;if(PIEK[k]===undefined){const a=A.act[A.nu],t0=a.time,D=a.getClip().duration;let h=0;for(let i=0;i<24;i++){a.time=D*i/24;A.mix.update(0);h=Math.max(h,Math.abs(meetHoek(A).hoek))}a.time=t0;A.mix.update(0);PIEK[k]=h}const S_=q.hoek>0?1:-1,sc=(n,dx,dy)=>{const v=A.n[n].getWorldPosition(new Vector3());v.x+=dx;v.y+=dy;v.project(C);return [(v.x+1)/2,(1-v.y)/2]};return {hoek:q.hoek,piek:PIEK[k],a:sc('voet'+(S_>0?'R':'L'),0,-.05),b:sc('arm'+(S_>0?'L':'R'),S_*.10,.02),sd:S_,voor:Math.cos(az)}},\n get hd(){return hdNu},get niv(){return niv},niveau,_oud:terugNaarOud,_W:()=>({W,A,B,C,K,NIEUW,MENS}),\n spoel(u){")
r("const isPmode=m=>!!PIS[m];","const isPmode=m=>!!PIS[m],PIEK={};const meetHoek=f=>{f.o.updateWorldMatrix(true,true);const g=n=>f.n[n].getWorldPosition(new Vector3()),h=g('heup'),v=g('voetL').add(g('voetR')).multiplyScalar(.5),d=h.sub(v);d.z=0;return {hoek:Math.atan2(d.x,d.y)*57.3}};")
# sproeten op de huid
r("m.broek.customProgramCacheKey","""const spr={value:0};m.huid.userData.spr=spr;m.huid.onBeforeCompile=s=>{s.uniforms.uSp=spr;s.uniforms.uN=u.uN;s.vertexShader='varying vec3 vH;\\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nvH=position;');s.fragmentShader='varying vec3 vH;uniform float uSp;uniform mediump sampler3D uN;\\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\\nvec2 g_=vec2(abs(vH.x)-.052,vH.y-HY);float wang=exp(-dot(g_,g_)/.0007)*step(0.,vH.z);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.33,.24),wang*.34);float nw=exp(-(vH.x*vH.x/.0042+(vH.y-HY-.012)*(vH.y-HY-.012)/.0005))*step(0.,vH.z);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.19,.08),uSp*nw*.75*smoothstep(.60,.70,texture(uN,vH*7.3).r));'.replace(/HY/g,HY))};m.huid.customProgramCacheKey=()=>'huidH';
 m.broek.customProgramCacheKey""")
r("const haarU=vachtU","const HY='.118';const haarU=vachtU")
open('skier3d.js','w').write(s)
o=open('omgeving.js').read()
if "U.uOff.value=-off" in o:open('omgeving.js','w').write(o.replace("U.uOff.value=-off","U.uOff.value=((off%700)+700)%700"))
s=open('skier3d.js').read()
r("cl=set.A.act[o.mode].getClip()","cl=(set.A.act[o.mode]||set.A.act.zwaai).getClip()")
open('skier3d.js','w').write(s)
s=open('skier3d.js').read()
r("kleed();const ta=A.nu&&A.act[A.nu].time;toon();A.nu&&(A.act[A.nu].time=ta)}","if(!OEF[tab]||A.act[tab]){kleed();const ta=A.nu&&A.act[A.nu].time;toon();A.nu&&(A.act[A.nu].time=ta)}}else{set.A.o.visible=set.B.o.visible=false;A=B=null;lijfNu=''}")
open('skier3d.js','w').write(s)
s=open('skier3d.js').read()
r("function plaat(){","function plaat(){if(api._cam){const c=api._cam;C.position.set(c[0],c[1],c[2]);C.lookAt(c[3],c[4],c[5]);C.updateMatrixWorld()}")
open('skier3d.js','w').write(s)

s=open('skier3d.js').read()
r("const flits=()=>FL_||(FL_=maakVos(R,lader,BASIS+'vos.glb'));","const flits=()=>{if(FL_&&FL_.hd&&!hdOk)FL_=null;return FL_||(FL_=hdOk?maakVos(R,lader,BASIS+'hd/flits.glb?v='+V3,true,()=>BV[niv][1]):maakVos(R,lader,BASIS+'vos.glb'))};")
r("const nr=++beurt,V=flits();try{await V.laad()}catch(e){return false}","const nr=++beurt;let V=flits();try{await V.laad()}catch(e){if(!V.hd)return false;FL_=V=maakVos(R,lader,BASIS+'vos.glb');try{await V.laad()}catch(x){FL_=null;return false}}")
r("R.render(FL_.S,FL_.C);return}","vosBeeld();return}")
r("R.render(FL_.S,FL_.C);return cv","vosBeeld();return cv")
r("let boogAan=false;","let boogAan=false;const vosBeeld=()=>{const a=R.toneMapping,b=R.toneMappingExposure;R.toneMapping=NeutralToneMapping;R.toneMappingExposure=FL_.hd?1.0:1.04;R.render(FL_.S,FL_.C);R.toneMapping=a;R.toneMappingExposure=b};")
# trage telefoon: ook Flits stapt terug
r("else if(fps<24)","else if(vosM&&FL_&&FL_.hd){if(fps<27&&!api.altijd&&nu-sinds>4000){if(++slecht>=2){slecht=0;if(niv<2)niveau(niv+1,true);else if(fps<22){onthoud(3);hdOk=false;const v=doos,o=vosO;FL_=null;api.mountVos(v,o);return}}}else slecht=0}else if(fps<24)")
r("vosM=true;stil=!!o.stil;","vosM=true;vosO=o;sinds=performance.now();stil=!!o.stil;")
r("let vosM" if "let vosM" in s else "let FL_=null,vosM=false,","let FL_=null,vosO=null,vosM=false,")
# hoogtes ten opzichte van de nek
r("m.huid.customProgramCacheKey","u.uNek.value=spr.nek=-(g.scene.getObjectByName('hoofd_mens').position.y);m.huid.customProgramCacheKey")
r("s.uniforms.uSp=spr;","s.uniforms.uSp=spr;s.uniforms.uNek=u.uNek;")
r("uniform float uSp;uniform mediump","uniform float uSp;uniform float uNek;uniform mediump")
r("const HY='.118';","const HY='uNek-.142';")
open('skier3d.js','w').write(s)
s=open('skier3d.js').read()
r("C.position.set(mx+Math.sin(az)*r,ky,Math.cos(az)*r);C.lookAt(mx,cy,0);","""const fv=W===NIEUW&&isP()?26:30;if(C.fov!==fv){C.fov=fv;C.updateProjectionMatrix()}let mx2=mx;
 if(fv===26){const v2=B.o.visible;r=(v2?8.0+.8*Math.abs(Math.sin(az)):5.8)*Math.max(1,(v2?tab==='vliegtuig'?1.36:1.10:.98)/C.aspect);mx2=mx/(PIS[tab].x?.7:.62)*(v2?.6:C.aspect<1.3?.85:.6);ky=-Math.cos(az)*r*Math.tan(HEL)+1.08+.175*(1-Math.cos(az))+Math.abs(Math.sin(az))*.1;cy=v2?.80:.96}
 C.position.set(mx2+Math.sin(az)*r,ky,Math.cos(az)*r);C.lookAt(mx2,cy,0);""")
open('skier3d.js','w').write(s)
s=open('skier3d.js').read()
r("C.lookAt(mx2,cy,0);","C.lookAt(mx2,cy,0);if(fv===26){C.updateMatrixWorld();OMG.scroll(afst,C)}")
r("const laadFouten=b=>FL[(wilHd()?'+':'')+b]||(FL[(wilHd()?'+':'')+b]=","const laadFouten=(b,h=wilHd())=>FL[(h?'+':'')+b]||(FL[(h?'+':'')+b]=")
r("-fouten.glb`),setVan(b)])","-fouten.glb`),setVan(b,h)])")
r("await laadFouten(o.K.lijf);","await laadFouten(o.K.lijf,wilHd(o.mode));")
open('skier3d.js','w').write(s)
s=open('skier3d.js').read()
r("dt=Math.min(.1,ruw/1000)","dt=Math.max(0,Math.min(.1,ruw/1000))")
open('skier3d.js','w').write(s)

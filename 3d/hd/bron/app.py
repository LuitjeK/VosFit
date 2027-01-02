import subprocess
NIEUW='SKI.push(\n{lv:0,T:3200,A:26,x3:1,arms:\'poles\',n:\'Dalski druk, bergski tik\',h2:\'Ski schuin over de piste. Zet druk op je dalski en til je bergski 5 keer rustig op. Maak een bocht en doe hetzelfde de andere kant op.\',t:\'Tel hardop tot 5. Blijf met je bovenlijf boven je dalski, je knieën buigen mee.\',safe:\'Kijk omhoog voordat je de piste oversteekt.\'},\n{lv:1,T:3200,A:26,x3:1,arms:\'poles\',n:\'Zijwaarts slippen\',h2:\'Sta dwars op de helling. Zet je ski\\\'s platter en glijd zijwaarts naar beneden. Kant ze weer en je staat stil.\',t:\'Alleen je knieën en enkels doen het werk. Gewicht op je dalski.\',safe:\'Kies een lege, vlakke piste.\'},\n{lv:1,T:3200,A:26,x3:1,arms:\'poles\',n:\'Vallend blad\',h2:\'Slip schuin naar voren en daarna schuin naar achteren, zoals een blad dat uit een boom valt.\',t:\'Iets meer druk voorop: je gaat vooruit. Iets naar achteren: je gaat achteruit.\',safe:\'Kijk om voordat je achteruit glijdt.\'},\n{lv:1,T:3200,A:26,x3:1,arms:\'poles\',n:\'Slingers\',h2:\'Ski dwars over de piste. Stuur steeds een beetje naar het dal en weer terug, zonder de bocht af te maken.\',t:\'Zo oefen je het begin van de bocht. Kom even omhoog als je naar het dal stuurt.\',safe:\'Kijk omhoog voordat je oversteekt.\'},\n{lv:1,T:3200,A:26,x3:1,arms:\'poles\',n:\'Hockeystop\',h2:\'Ski recht naar beneden. Draai je ski\\\'s snel dwars, zak door je knieën en kant ze.\',t:\'Je bovenlijf blijft naar het dal kijken, alleen je benen draaien. Oefen naar twee kanten.\',safe:\'Begin langzaam en zorg dat er niemand vlak achter of onder je is.\'},\n{lv:1,T:3200,A:26,x3:1,arms:\'poles\',n:\'Duizend stapjes\',h2:\'Maak kleine, snelle pasjes terwijl je door de bocht skiet.\',t:\'Blijf laag en midden op je ski\\\'s. Kun je niet stappen, dan sta je te ver achterover.\',safe:\'Rustig tempo op een vlakke piste.\'},\n{lv:1,T:3200,A:26,x3:1,arms:\'poles\',n:\'Stokken slepen\',h2:\'Laat de punten van beide stokken de hele bocht over de sneeuw slepen.\',t:\'Komt de buitenste stok los, dan hang je naar binnen. Zo houd je je schouders evenwijdig aan de helling.\',safe:\'Houd de stokken achter en naast je, nooit voor je ski\\\'s.\'},\n{lv:1,T:3200,A:26,x3:1,arms:\'poles\',n:\'Treinsporen\',h2:\'Kantel je ski\\\'s alleen van de ene op de andere kant, zonder te draaien. Kijk om: zie je twee dunne sporen?\',t:\'Beide knieën kantelen evenveel. Je ski\\\'s maken zelf de bocht.\',safe:\'Alleen op een brede, vlakke en rustige piste. Je krijgt al snel vaart.\'},\n{lv:1,T:3200,A:26,x3:1,arms:\'poles\',n:\'Helikopter\',h2:\'Glijd langzaam en draai een heel rondje om je as, daarna de andere kant op.\',t:\'Houd je ski\\\'s plat. Kijk alvast naar de kant waar je heen draait.\',safe:\'Alleen op een bijna vlak, leeg stuk. Kijk eerst goed om je heen.\'},\n{lv:2,T:3200,A:26,x3:1,arms:\'poles\',n:\'Draaislippen\',h2:\'Glijd recht naar beneden en draai je ski\\\'s van links dwars naar rechts dwars. Je blijft op één lijn.\',t:\'Borst en heupen naar het dal, je benen draaien eronder. Dit is de basis voor korte bochten.\',safe:\'Kies een brede piste die niet ijzig is.\'},\n{lv:2,T:3200,A:26,x3:1,arms:\'poles\',n:\'Bocht bergop\',h2:\'Maak je bocht zo ver af dat je de berg weer op glijdt en vanzelf stilstaat.\',t:\'Blijf op je dalski staan tot het einde. Zo rem je zonder te slippen.\',safe:\'Je steekt de piste over: kijk eerst omhoog.\'},\n{lv:2,T:3200,A:26,x3:1,arms:\'poles\',n:\'Javelin\',h2:\'Til in de bocht je binnenste ski op en kruis de punt over je buitenste ski.\',t:\'Je heupen draaien zo vanzelf naar het dal. Eerst Ooievaar en Op één ski oefenen.\',safe:\'Alleen op een rustige, vlakke piste. Zet je ski eerst recht voordat je hem neerzet.\'});\n'
p='/home/claude/vosfit/index.html'
s=subprocess.check_output(['git','-C','/home/claude/vosfit','show','2bf5e5e:index.html']).decode()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
# --- spiegel in het vossenhol
r('''    <button type="button" class="hb " data-r="inst" id="hb-inst"''','''    <button type="button" class="hb " data-r="skier" id="hb-skier" style="left:1.03%;top:47.2%;width:25.64%;height:23.4%"><svg class="spieg" viewBox="0 0 100 132" aria-hidden="true"><rect x="16" y="2" width="68" height="112" rx="30" fill="#e5b33a" stroke="#1b2a4a" stroke-width="2.5"/><rect x="24" y="10" width="52" height="96" rx="23" fill="#d9ecf9"/><path d="M33 40 52 18M35 54 64 21" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><g stroke-linecap="round" fill="none"><path d="M30 101h15M55 101h15" stroke="#ffcf3f" stroke-width="4"/><path d="M45 78 40 97M55 78 60 97" stroke="#1b2a4a" stroke-width="9"/><path id="hskj" d="M50 58v16" stroke="#2f6fd6" stroke-width="20"/><path id="hska" d="M43 55 34 72M57 55 66 72" stroke="#2f6fd6" stroke-width="7"/></g><circle cx="50" cy="38" r="10.5" fill="#f0c3a0"/><path id="hskh" d="M38.500 38a11.500 11.500 0 0 1 23 0Z" fill="#d8324f"/></svg><span class="sign">Mijn skiër</span></button>
    <button type="button" class="hb " data-r="inst" id="hb-inst"''')
r('''  <div class="room wrap" data-room="badges" hidden>''','''  <div class="room wrap" data-room="skier" hidden>
  <section class="card" id="skcard">
    <div class="skh"><h2>Mijn skiër</h2><button type="button" class="linkb" id="skrand">Verras me</button></div>
    <p id="skwie" class="skp" hidden>Kies eerst wie je bent.</p>
    <div class="d3vak skv" id="skvak"><p class="skw">Je skiër komt eraan...</p></div>
    <div class="seg skt" id="sktabs" role="tablist" aria-label="Wat wil je aanpassen?"><button type="button" role="tab" data-t="lijf">Lijf</button><button type="button" role="tab" data-t="gezicht">Gezicht</button><button type="button" role="tab" data-t="kleding">Kleding</button><button type="button" role="tab" data-t="ski">Ski's</button></div>
    <div id="skopt"></div>
    <button type="button" class="go" id="skok">Klaar, dit ben ik</button>
  </section>
  </div>
  <div class="room wrap" data-room="badges" hidden>''')
# --- stijl
r('''/* ===== tablet in brede stand (telefoon blijft zoals hij is) ===== */''','''/* ===== 3D-skier ===== */
#hb-skier{z-index:1}.spieg{position:absolute;left:0;top:0;width:100%;height:100%}
.d3vak{position:relative;overflow:hidden;background:linear-gradient(#cfe6f7,#eef6fd);color:#1b2a4a}
.d3c{position:absolute;inset:0;width:100%!important;height:100%!important;display:block;touch-action:pan-y;cursor:grab;border-radius:inherit}
.is3d>svg,.is3d>p{display:none!important}.flip>.d3c,[data-w="1"]:not(.flip)>.d3c{transform:scaleX(-1)}[data-w="1"].flip>.d3c{transform:none}.d3f{width:100%;height:100%;display:block;object-fit:cover;border-radius:inherit}.metfoto>svg,.is3d>.d3f{display:none!important}.strip .pic,.ch span[data-f]{overflow:hidden}.ch span[data-f]{display:block;border-radius:14px;background:linear-gradient(#cfe6f7,#eef6fd)}.ch span.metfoto{width:54px;height:54px}.cpic.is3d,.dpic.is3d{position:relative;overflow:hidden}.cpic.is3d{aspect-ratio:1}
.bigpic.is3d{position:relative;aspect-ratio:1;overflow:hidden}.pmid.krap #ptip{display:none}.pmid.krapper #phow{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.pmid.krapper #pname{font-size:22px}
.exinfo .d3vak{border-radius:18px;height:min(80vw,320px);margin:10px 0;display:grid;place-items:center}.exinfo .d3vak>svg{width:min(60%,200px)}
.ski .d3vak{border-radius:14px;aspect-ratio:140/118}.ski .d3vak>svg{width:100%;height:100%;max-height:none}
.d3k{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.geen3d .d3k{display:none}.d3k .d3n{margin:0;font-weight:800;color:light-dark(#b8263f,#ff9aa8)}.d3k .d3n[hidden]{display:none}.d3k button,.sko button{min-height:48px;border-radius:14px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:600 calc(16px*var(--fs)) Fredoka,sans-serif;padding:0 8px}.d3k .br{grid-column:1/-1}
.d3k button[aria-pressed=true],.sko button[aria-pressed=true]{background:var(--sel);border-color:var(--sel);color:#fff}
.d3l{position:absolute;z-index:1;pointer-events:none;border-radius:999px;color:#fff;font:600 15px Fredoka,sans-serif;padding:3px 12px;bottom:10px;transform:translateX(-50%);max-width:47%;width:max-content;text-align:center;line-height:1.25;border-radius:14px}.d3l.sp{left:50%;max-width:94%;background:#fff;color:#b8470b}
.let{margin:8px 0;padding-left:20px;font-size:calc(15px*var(--fs))}.let li{margin:4px 0}
.skh{display:flex;justify-content:space-between;align-items:center;gap:10px}.skh h2{margin:0}.skp{font-weight:800;margin:6px 0 0}
#skcard{overflow:visible}.skv{height:min(44dvh,400px);min-height:220px;border-radius:24px;margin:10px 0;position:sticky;top:calc(74px + env(safe-area-inset-top));z-index:3;display:grid;place-items:center;text-align:center;box-shadow:0 0 0 10px var(--card)}
.skt{margin:0 0 6px}.skt button{padding:0 2px;font-size:clamp(13px,calc(4vw*var(--fs)),calc(17px*var(--fs)));letter-spacing:-.01em}.sko h3{font:600 calc(17px*var(--fs)) Fredoka,sans-serif;margin:14px 0 8px}.skg{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px}
.sks{display:flex;flex-wrap:wrap;gap:12px;padding:3px}.sko .sks button.st{width:48px;min-height:48px;border-radius:50%;padding:0;background:var(--c);border:2px solid #0003}.sko .sks button.st[aria-pressed=true]{background:var(--c);box-shadow:0 0 0 3px var(--card),0 0 0 6px var(--fox)}
@media(orientation:landscape) and (max-height:500px){.skv{position:relative;top:0;height:220px}}
@media(orientation:landscape) and (min-width:960px) and (min-height:541px){#skcard{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);column-gap:22px;align-items:start}#skcard>*{grid-column:2}#skcard>.skh,#skcard>#skwie{grid-column:1/-1}#skcard>.skv{grid-column:1;grid-row:3/span 4;height:min(58dvh,520px)}}
/* ===== tablet in brede stand (telefoon blijft zoals hij is) ===== */''')
# --- oefeningen
r('''box.innerHTML=`<b>${e.n}</b><div class="chips ic">''','''box.innerHTML=`<b>${e.n}</b>${e.d3&&!D3uit()?`<div class="d3vak" data-d3="${e.d3}" data-f="${e.d3}">${fig(e)}</div>${d3knop(e.d3)}`:''}<div class="chips ic">''')
r('''feet:1,g:'Benen',n:'Kuitheffen\'''','''feet:1,g:'Benen',n:'Kuitheffen\'''')
r("const WU=EX.filter(e=>e.wu)","""// 3D-beweging per oefening (namen uit 3d/skier3d.js)
const D3N={'Marcheren':'marcheren','Armcirkels':'armcirkels','Heupcirkels':'heupcirkels','Lichte squats':'lichtsquat','Zijstappen':'zijstappen','Squat':'squat','Muurzit':'muurzit','Uitvalspas':'uitval','Zijwaartse uitvalspas':'zijuitval','Kuitheffen':'kuit','Vliegtuigje':'vliegtuigje','Bruggetje op één been':'bruggetje','Been zijwaarts heffen':'beenzij','Plank':'plank','Zijplank':'zijplank','Op één been':'eenbeen','Schaatssprongen':'schaats','Knie naar de muur':'kniemuur','Bovenbeen rekken':'quadrek','Achterkant been rekken':'hamrek','Heup rekken':'heuprek','Kuit rekken':'kuitrek'};
EX.forEach(e=>e.d3=D3N[e.n]||'');
const WU=EX.filter(e=>e.wu)""")
r("function scene(d,ts){","""['ploeg','vliegtuig','parallel','hooglaag','knieen','dienblad','ooievaar','stokinzet','schuifelen','eenski','sprongen','bulten','bergski','zijslip','blad','slingers','hockeystop','stapjes','slepen','treinsporen','helikopter','draaislip','bergop','javelin'].forEach((k,i)=>SKI[i].d3=k);
function scene(d,ts){""")
r('''id="ski${i}"><svg viewBox="0 0 140 100" aria-hidden="true" data-s="${i}">${scene(d,800)}</svg><div>''','''id="ski${i}">${d.d3?`<div><div class="d3vak" data-d3="${d.d3}">`:''}<svg viewBox="0 0 140 100" aria-hidden="true" data-s="${i}">${scene(d,800)}</svg>${d.d3?`</div>${d3knop(d.d3)}</div>`:''}<div>''')
r('''<p class="how">${d.h2}</p><p>${d.t}</p>${d.safe''','''<p class="how">${d.h2}</p><p>${d.t}</p>${d.d3==='hooglaag'?SKILET:d.d3==='stokinzet'?SKIKORT:''}${d.safe''')
r("$('ppic').innerHTML=fig(s.e);","$('ppic').innerHTML=fig(s.e);$('ppic').classList.remove('is3d');$('ppic').parentElement.classList.remove('krap','krapper');$('ppic').dataset.d3=!DUO&&s.e.d3||'';$('ppic').dataset.w=d3i(s.e.d3).w||'';if(DUO)d3duo(s);d3kijk();")
r("function close(){clearInterval(tick);","function close(){$('ppic').dataset.d3='';if(window.VF3)VF3.duoWeg();clearInterval(tick);")
r("renderVerz();if(k){if(k==='inst')renderFs();","renderVerz();if(k==='skier')renderSkier();d3kijk();if(k){if(k==='inst')renderFs();")
r("function renderFox(){renderFoxPick();","function renderFox(){renderFoxPick();hutSkier();if(curR==='skier')renderSkier();")
r("function renderStrip(){","""// ===== 3D-skier (3d/skier3d.js); lukt 3D niet, dan blijft de tekening staan =====
const SKILET='<ul class="let"><li>Druk op je buitenste ski. Dat wordt in de bocht je dalski.</li><li>Schouders, handen, heupen en ski\\'s lopen evenwijdig aan de helling.</li><li>Knieën en heup de bocht in, schenen tegen de voorkant van je schoen, handen breed voor je.</li></ul>';
const SKIKORT='<ul class="let"><li>Je borst, heupen en blik blijven naar het dal wijzen. Alleen je benen draaien.</li><li>Kant je ski\\'s met je knieën en benen, je bovenlijf blijft rustig.</li><li>Prik je stok aan de dalkant, strek even en draai je ski\\'s om de stok heen.</li></ul>';
const SKK={lijf:[['meisje','Meisje'],['jongen','Jongen'],['vrouw','Vrouw'],['man','Man']],hoofd:[['vos','Mijn vos'],['mens','Mens']],kapsel:[['kort','Kort'],['staartjes','Staartjes'],['lang','Lang']],
haar:[['#6b4226','Bruin'],['#2b2320','Zwart'],['#e0b45c','Blond'],['#b5522b','Rood'],['#9aa0aa','Grijs'],['#e87fb0','Roze']],
jas:[['#2f6fd6','Blauw'],['#ee6a1f','Oranje'],['#d8324f','Rood'],['#2f6b5a','Groen'],['#8a5bd6','Paars'],['#ffcf3f','Geel'],['#e87fb0','Roze']],
broek:[['#1b2a4a','Donkerblauw'],['#5d6379','Grijs'],['#7a1f33','Bordeaux'],['#2f6b5a','Groen'],['#e9edf3','Wit']],
helm:[['#d8324f','Rood'],['#ffffff','Wit'],['#1b2a4a','Donkerblauw'],['#ffcf3f','Geel'],['#2f6fd6','Blauw'],['#e87fb0','Roze']],
glas:[['#8fd3ff','Lichtblauw'],['#ffb03a','Oranje'],['#c98ae8','Paars'],['#4a5570','Donker']],
ski:[['#ffcf3f','Geel'],['#ee6a1f','Oranje'],['#d8324f','Rood'],['#2f6fd6','Blauw'],['#2f6b5a','Groen'],['#1b2a4a','Donkerblauw']],
stok:[['#c9d2e0','Zilver'],['#1b2a4a','Donkerblauw'],['#d8324f','Rood'],['#ffcf3f','Geel']],
sjaal:[['','Geen'],['#d8324f','Rood'],['#ffcf3f','Geel'],['#2f6b5a','Groen'],['#8a5bd6','Paars']],
rugzak:[['','Geen'],['#2f6b5a','Groen'],['#d8324f','Rood'],['#2f6fd6','Blauw'],['#1b2a4a','Donkerblauw']]};
const SKT={lijf:[['Wie ben je?','lijf'],['Hoofd','hoofd']],gezicht:[['Kapsel','kapsel',1],['Haarkleur','haar',1],['Extra\\'s','ja']],kleding:[['Jas','jas'],['Broek','broek'],['Helm','helm'],['Skibril','glas']],ski:[['Ski\\'s','ski'],['Stokken','stok'],['Sjaal','sjaal'],['Rugzak','rugzak']]};
const skierOf=(pid=act)=>{const x=chOf(pid).sk||{},o={bril:!!x.bril,baard:!!x.baard,sproeten:!!x.sproeten};for(const k in SKK)o[k]=SKK[k].some(v=>v[0]===x[k])?x[k]:SKK[k][0][0];if(!x.lijf)o.lijf=isWelp(pid)?'meisje':'man';return o};
// per oefening: k = begint van opzij of van voren, sp = welke spieren, f = wat gaat er fout, st = goed en fout onder elkaar, w = rechterkant doet het werk (dan spiegelen bij Links)
const BB='Bovenbenen en billen werken',KB='knie naar binnen',D3I={marcheren:{k:'opzij'},armcirkels:{},heupcirkels:{},lichtsquat:{k:'opzij'},zijstappen:{k:'voren'},squat:{k:'opzij',n:'voren',sp:BB,f:'knieën naar binnen'},muurzit:{k:'opzij',n:'opzij',sp:'Bovenbenen werken',f:'voeten te dicht bij de muur'},uitval:{k:'opzij',n:'voren',sp:BB,f:KB,w:1},zijuitval:{k:'voren',n:'voren',sp:BB,f:KB},kuit:{k:'opzij',sp:'Kuiten werken',f:'enkels zakken naar buiten'},
vliegtuigje:{k:'opzij',n:'opzij',sp:'Billen en hamstrings werken',f:'je been zakt en alleen je lijf buigt',w:1},bruggetje:{sp:'Billen en hamstrings werken',f:'heupen blijven te laag',st:1,w:1},beenzij:{k:'voren',n:'voren',sp:'Buitenkant heup werkt',f:'tenen wijzen naar het plafond',st:1},plank:{sp:'Buik en schouders werken',f:'heupen zakken door',st:1},zijplank:{k:'voren',n:'voren',sp:'Zijkant van je romp werkt',f:'heup zakt door',st:1,w:1},eenbeen:{sp:'Heup, bil en kuit werken',f:'knie naar binnen en scheef hangen',w:1},schaats:{k:'voren',n:'voren',sp:BB,f:'landen met je knie naar binnen'},
kniemuur:{k:'opzij',n:'opzij',sp:'Kuit en enkel worden soepel',f:'hiel komt los',w:1},quadrek:{k:'opzij',n:'opzij',sp:'Voorkant bovenbeen rekt',f:'knie naar voren, rug krom',w:1},hamrek:{k:'opzij',n:'opzij',sp:'Achterkant bovenbeen rekt',f:'op en neer veren'},heuprek:{k:'opzij',n:'opzij',sp:'Voorkant van je heup rekt',f:'voorover leunen'},kuitrek:{k:'opzij',n:'opzij',sp:'Kuit rekt',f:'hiel komt los',w:1}};
const d3i=m=>D3I[m]||{};
let skTab='lijf',d3laad=null,d3stuk=RM,d3nu=null,d3o={},d3bezig=null;
const D3uit=()=>d3stuk;
const d3klaar=()=>d3laad||(d3laad=new Promise((ok,nee)=>{const s=document.createElement('script');s.src='3d/skier3d.js';s.onload=()=>{if(!window.VF3||VF3.kapot){d3stuk=true;document.body.classList.add('geen3d');nee();return}VF3.stuk=()=>{d3stuk=true;d3nu=null;document.body.classList.add('geen3d');if(curR==='skier')renderSkier()};ok(VF3)};s.onerror=()=>{s.remove();d3laad=null;nee()};document.head.appendChild(s)}));
const d3knop=m=>{if(D3uit())return '';const i=d3i(m),b=(q,t,br)=>`<button type="button" data-q="${q}" aria-pressed="false"${br?' class="br"':''}>${t}</button>`;return `<div class="d3k" data-d3k="${m}">${b('voren','Van voren')}${b('opzij','Van opzij')}${b('traag','Slow motion',!i.sp)}${i.sp?b('spier','Spieren'):''}${i.f?b('naast','Zo wel, zo niet',1)+'<p class="d3n br" role="status" hidden></p>':''}</div>`};
// kiest steeds het 3D-vak dat in beeld is; er is maar een 3D-venster
function d3kies(){if(!$('welcome').hidden)return null;if(curR==='skier'&&curV==='vos'&&$('play').hidden)return $('skvak');if(!$('play').hidden)return $('ppic').dataset.d3?$('ppic'):null;if(!$('chal').hidden)return $('cpic').dataset.d3&&!$('cpic').hidden?$('cpic'):null;if(!$('done').hidden||!$('samen').hidden)return null;
const m=innerHeight*.42,z=[...document.querySelectorAll('.d3vak[data-d3]')].filter(x=>!x.closest('details:not([open])')).map(x=>[x,x.getBoundingClientRect()]).filter(([,b])=>b.height>0&&b.bottom>60&&b.top<innerHeight-60);if(d3pref&&z.some(([x])=>x===d3pref))return d3pref;d3pref=null;z.sort((p,q)=>Math.abs((p[1].top+p[1].bottom)/2-m)-Math.abs((q[1].top+q[1].bottom)/2-m));return z.length?z[0][0]:null}
let d3wacht=0,d3pref=null;
async function d3kijk(){if(document.hidden)return;if(!$('chal').hidden)$('cpic').classList.toggle('flip',side===1);fotos();const v=d3kies(),ik=v&&v.id==='skvak';if(d3stuk&&!(ik&&RM&&!(window.VF3&&VF3.kapot)))return;
if(v===d3nu&&(!v||v.classList.contains('is3d')))return;if(v===d3bezig&&v)return;if(!v){d3bezig=null;d3nu=null;if(window.VF3)VF3.weg();return}
if(Date.now()<d3wacht)return;d3bezig=v;let goed=false;try{const V=await d3klaar();if(d3kies()===v){d3o={kant:ik?'':d3i(v.dataset.d3).k||''};goed=await V.mount(v,{mode:ik?skMode():v.dataset.d3,K:skierOf(),vos:foxOf().k,kant:'begin',traag:false,spier:false,naast:false,helm:!ik||skTab!=='lijf'&&skTab!=='gezicht',stil:RM,dicht:v.id==='ppic',vast:v.id==='ppic'||v.id==='cpic',bijDraai:()=>{if(d3o.kant){d3o.kant='';d3ui()}}});if(goed){d3nu=v;d3ui();if(v.id==='ppic'){const m=v.parentElement;if(v.offsetHeight<150)m.classList.add('krap');if(v.offsetHeight<110)m.classList.add('krapper')}}}}catch(e){}
if(d3bezig===v)d3bezig=null;if(!goed&&d3kies()===v){d3wacht=Date.now()+4000;const w=v.querySelector('.skw');if(w)w.textContent=d3stuk||(window.VF3&&VF3.kapot)?'Dit toestel kan geen 3D tonen. Je keuzes worden wel bewaard.':'Laden lukt nog niet. Heb je internet?'}}
setInterval(d3kijk,300);
function d3ui(){const v=d3nu;if(!v)return;const k=v.parentElement.querySelector('.d3k');v.querySelectorAll('.d3l').forEach(x=>x.remove());if(!k)return;k.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.q==='voren'||b.dataset.q==='opzij'?d3o.kant===b.dataset.q&&!d3o.naast:!!d3o[b.dataset.q]));
if(d3o.naast)v.insertAdjacentHTML('beforeend',d3i(v.dataset.d3).st?'<span class="d3l" style="left:50%;top:10px;bottom:auto;background:#2f6b5a">Zo wel</span><span class="d3l" style="left:50%;background:#b8263f">Zo niet</span>':'<span class="d3l" style="left:25%;background:#2f6b5a">Zo wel</span><span class="d3l" style="left:75%;background:#b8263f">Zo niet</span>');const nt=k.querySelector('.d3n');if(nt){nt.hidden=!d3o.naast;nt.textContent='Zo niet: '+d3i(v.dataset.d3).f+'.'}if(d3o.spier&&!d3o.naast)v.insertAdjacentHTML('beforeend','<span class="d3l sp">'+d3i(v.dataset.d3).sp+'</span>')}
addEventListener('scroll',()=>{d3pref=null},{passive:true});
document.addEventListener('click',async e=>{const b=e.target.closest('.d3k button');if(!b)return;const v=b.closest('.d3k').parentElement.querySelector('.d3vak');if(v!==d3nu){d3pref=v;await d3kijk();if(v!==d3nu)return}const q=b.dataset.q;
if(q==='voren'||q==='opzij'){d3o.kant=q;d3o.naast=false}else d3o[q]=!d3o[q];const z={traag:!!d3o.traag,spier:!!d3o.spier,naast:!!d3o.naast};if(q==='naast'){const i=d3i(v.dataset.d3);d3o.kant=(d3o.naast?i.n:i.k)||''};if(q==='voren'||q==='opzij')z.kant=q;if(q==='naast')z.kant=d3o.naast?'naast':'begin';if(q==='spier'&&d3o.spier&&!d3o.naast)z.kant='spier';VF3.zet(z);d3ui()});
const skMode=()=>skTab==='ski'?'hooglaag':'ik';
// kleine plaatjes: een foto van je eigen skier in die oefening, een voor een gemaakt als ze in beeld zijn
const FOTO=new Map();let fotoBezig=false;
async function fotos(){if(fotoBezig||!$('play').hidden||!$('welcome').hidden||(window.VF3&&VF3.kapot))return;const k=skierOf(),vs=foxOf().k,sl=JSON.stringify(k)+vs;
const el=[...document.querySelectorAll('[data-f]')].find(x=>x.dataset.fk!==x.dataset.f+sl&&!x.classList.contains('is3d')&&x.getClientRects().length&&!x.closest('details:not([open])')&&(b=>b.bottom>-200&&b.top<innerHeight+300)(x.getBoundingClientRect()));if(!el)return;
if(Date.now()<d3wacht&&!window.VF3)return;fotoBezig=true;const key=el.dataset.f+sl;try{const V=await d3laadFoto();let u=FOTO.get(key);if(!u){const ski=!D3I[el.dataset.f];u=await V.foto({mode:el.dataset.f,K:k,vos:vs,ratio:ski?118/140:1},ski?560:200);if(u){if(FOTO.size>120)FOTO.clear();FOTO.set(key,u)}}
if(u){let im=el.querySelector('.d3f');if(!im){im=new Image();im.className='d3f';im.alt='';el.appendChild(im)}im.src=u;el.dataset.fk=key;el.classList.add('metfoto');setTimeout(fotos,30)}}catch(e){d3wacht=Date.now()+4000}fotoBezig=false}
const d3laadFoto=()=>window.VF3?Promise.resolve(VF3):RM?new Promise((ok,nee)=>d3klaar().then(ok,nee)):d3klaar();
// samen trainen: twee skiers tegelijk
function d3duo(s){if(d3stuk||!DUO)return;const D=DUO,b=D.pid?skierOf(D.pid):{...Object.fromEntries(Object.entries(SKK).map(([k,v])=>[k,v[0][0]])),lijf:D.welp?'meisje':'man',jas:'#ee6a1f'},vA=$('duoA').querySelector('.dpic'),vB=$('duoB').querySelector('.dpic');
[[vA,s.e],[vB,s.e2]].forEach(([v,e])=>{v.classList.remove('is3d');v.dataset.w=d3i(e.d3).w||''});d3klaar().then(V=>{if(DUO===D&&S[cur]===s&&!$('play').hidden)V.duoStart([{vak:vA,mode:s.e.d3,K:skierOf(),vos:foxOf().k},{vak:vB,mode:s.e2.d3,K:b,vos:normFox(D.k)}])}).catch(()=>{})}
function hutSkier(){const k=skierOf();$('hskj').setAttribute('stroke',k.jas);$('hska').setAttribute('stroke',k.jas);$('hskh').setAttribute('fill',k.helm)}
function renderSkier(){const k=skierOf();$('skwie').hidden=!!(chOf(act).sk||{}).lijf;$('sktabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===skTab));
$('skopt').innerHTML='<div class="sko">'+SKT[skTab].filter(x=>!x[2]||k.hoofd==='mens').map(([n,q])=>`<h3>${n}</h3>`+(q==='ja'?`<div class="skg">${[['bril','Bril'],...(k.hoofd==='mens'?[['baard','Baard'],['sproeten','Sproeten']]:[])].map(([w,t])=>`<button type="button" data-ja="${w}" aria-pressed="${k[w]}">${t}</button>`).join('')}</div>`:SKK[q].some(v=>v[0][0]==='#')?`<div class="sks">${SKK[q].map(([w,t])=>w?`<button type="button" class="st" data-z="${q}" data-w="${w}" aria-label="${t}" title="${t}" aria-pressed="${k[q]===w}" style="--c:${w}"></button>`:`<button type="button" data-z="${q}" data-w="" aria-pressed="${!k[q]}">${t}</button>`).join('')}</div>`:`<div class="skg"${q==='lijf'?' style="grid-template-columns:1fr 1fr"':''}>${SKK[q].map(([w,t])=>`<button type="button" data-z="${q}" data-w="${w}" aria-pressed="${k[q]===w}">${t}</button>`).join('')}</div>`)).join('')+(skTab==='gezicht'&&k.hoofd!=='mens'?'<p class="skp">Kies bij Lijf een mensenhoofd voor kapsels, een baard en sproeten.</p>':'')+'</div>';
if(window.VF3&&d3nu===$('skvak'))VF3.zet({K:k,vos:foxOf().k,mode:skMode(),helm:skTab!=='lijf'&&skTab!=='gezicht'})}
const skZet=o=>{const c=chOf(act);c.sk={...(c.sk||{}),...o};saveCh();hutSkier();renderSkier()};
$('sktabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const m=skMode();skTab=b.dataset.t;renderSkier();if(m!==skMode()&&window.VF3)VF3.zet({kant:'begin'})});
$('skopt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const q=b.dataset,s=q.z?`[data-z="${q.z}"][data-w="${q.w}"]`:`[data-ja="${q.ja}"]`;skZet(q.z?{[q.z]:q.w}:{[q.ja]:!skierOf()[q.ja]});const n=$('skopt').querySelector(s);if(n)n.focus({preventScroll:true})});
$('skrand').addEventListener('click',()=>{const o={},kies=a=>a[Math.floor(Math.random()*a.length)][0];['kapsel','haar','jas','broek','helm','glas','ski','stok','sjaal','rugzak'].forEach(q=>o[q]=kies(SKK[q]));skZet(o)});
$('skok').addEventListener('click',()=>{const k=skierOf();skZet({lijf:k.lijf});room('')});
function renderStrip(){""")
r('<div class="pic">${fig(e)}</div>','<div class="pic" data-f="${e.d3}">${fig(e)}</div>')
r("if(!$('zpi').innerHTML){","if(!$('zpi').innerHTML){$('zpi').dataset.f='zijplank';$('ebi').dataset.f='eenbeen';['plank','muurzit'].forEach((m,i)=>{const v=document.querySelectorAll('.ch')[i].querySelector('svg'),w=document.createElement('span');w.dataset.f=m;v.replaceWith(w);w.appendChild(v)});")
r("$('cpic').innerHTML=fig(ex);","$('cpic').innerHTML=fig(ex);$('cpic').classList.remove('is3d','flip');$('cpic').dataset.d3=ex.d3;$('cpic').dataset.w=d3i(ex.d3).w||'';")
r("h2:'Spring tussen twee bochten met beide ski\\'s tegelijk een stukje omhoog en land zacht.',t:'Land met gebogen knieën en blijf in balans.'","h2:'Spring tussen twee bochten met de achterkant van je ski\\'s omhoog. De punten blijven in de sneeuw en je draait eromheen.',t:'Duw je schenen tegen de voorkant van je schoen. Komen je punten los, dan hang je te ver naar achteren.'")
r("{lv:2,T:3200,A:28,lift:1,arms:'poles',n:'Binnenste ski optillen',h2:'Til midden in de bocht je binnenste ski een paar centimeter op en zet hem weer neer.',t:'Lukt dit, dan sta je goed op je buitenste ski.'","{lv:1,T:3200,A:28,lift:1,arms:'poles',n:'Ooievaar',h2:'Til in de bocht de achterkant van je binnenste ski op. De punt blijft in de sneeuw.',t:'Lukt dit rustig, dan sta je goed op je dalski. Val je naar binnen, dan leun je te veel de bocht in.'")
i=s.index("['ploeg','vliegtuig','parallel'")
s=s[:i]+NIEUW+s[i:]
r('<svg viewBox="0 0 140 100" aria-hidden="true" data-s="${i}">${scene(d,800)}</svg>','${d.x3?'+"`<p class=\"x3t\">Het filmpje zie je op een toestel met 3D.</p>`"+':`<svg viewBox="0 0 140 100" aria-hidden="true" data-s="${i}">${scene(d,800)}</svg>`}')
r(".metfoto>svg,.is3d>.d3f",".x3t{display:grid;place-items:center;height:100%;margin:0;padding:20px;text-align:center;font-weight:700}.metfoto>.x3t,.metfoto>svg,.is3d>.d3f")
s=s.replace("s:'Binnenste ski optillen'","s:'Ooievaar'")
# verdiende badges blijven staan nu er oefeningen bij komen
r("const chOf=id=>CH[id]","for(const id in CH){const c=CH[id];if(!c||c.skv||!c.ski)continue;const oud=[['Ploegbochten (pizza)','Vliegtuig','Van ploeg naar parallel'],['Hoog en laag','Handen op de knieën','Zonder stokken'],['Binnenste ski optillen','Stokinzet bij korte bochten','Schuifelen'],['Op één ski','Sprongetjes in de bocht','Bulten opvangen']];c.bdg=oud.flatMap((L,i)=>L.every(n=>c.ski.includes(n))?[i]:[]);c.ski=c.ski.map(n=>n==='Binnenste ski optillen'?'Ooievaar':n);c.skv=1}\nconst lvKlaar=(c,lv)=>(c.bdg||[]).includes(lv)||SKI.filter(d=>d.lv===lv).every(d=>(c.ski||[]).includes(d.n));\nconst chOf=id=>CH[id]")
r("return LVS.filter((L,lv)=>{const all=SKI.filter(d=>d.lv===lv);return all.length&&all.every(d=>dn.includes(d.n))}).length","return LVS.filter((L,lv)=>lvKlaar(chOf(pid),lv)).length")
r("k=all.filter(d=>dn.includes(d.n)).length,got=k===all.length;","k=all.filter(d=>dn.includes(d.n)).length,got=lvKlaar(chOf(act),lv);")
r("got?'badge verdiend!':`${k} van ${all.length} gelukt`","(got?'badge verdiend! ':'')+(got&&k===all.length?'':`${k} van ${all.length} gelukt`)")
r("const all=SKI.filter(x=>x.lv===d.lv);if(all.every(x=>dn.includes(x.n))){famPush","const cc=chOf(act);cc.skv=1;if(!(cc.bdg||[]).includes(d.lv)&&lvKlaar(cc,d.lv)){cc.bdg=[...(cc.bdg||[]),d.lv];famPush")
r("const all=SKI.filter(d=>d.lv===lv);if(all.length&&all.every(d=>(c.ski||[]).includes(d.n)))items.push","if(lvKlaar(c,lv))items.push")
# skiles per oefening
r('<button type="button" class="okb" data-ok="${i}" aria-pressed="false">Gelukt!</button>','${d.d3?`<button type="button" class="lesb" data-les="${i}">Start de les</button> `:\'\'}<button type="button" class="okb" data-ok="${i}" aria-pressed="false">Gelukt!</button>')
r("function d3kies(){","""// de les zit in een eigen bestand en wordt pas geladen als je hem opent
let lesOpen=false,lesLaad=null;
const lesHaal=()=>lesLaad||(lesLaad=new Promise((ok,nee)=>{const s=document.createElement('script');s.src='3d/les.js';s.onload=()=>ok(window.VFLes);s.onerror=()=>{s.remove();lesLaad=null;nee()};document.head.appendChild(s)}));
window.VFB={SKI,RM,skierOf:()=>skierOf(),foxOf:()=>foxOf(),d3klaar:()=>d3stuk&&!(RM&&!(window.VF3&&VF3.kapot))?Promise.reject():d3klaar(),isOk:i=>skiDone().includes(SKI[i].n),ok:i=>document.querySelector(`.okb[data-ok="${i}"]`).click(),dicht(){lesOpen=false;d3kijk()}};
document.addEventListener('click',async e=>{const b=e.target.closest('.lesb');if(!b||lesOpen)return;const t=b.textContent;b.disabled=true;b.textContent='Laden…';try{const l=await lesHaal();lesOpen=true;d3bezig=null;d3nu=null;if(window.VF3&&VF3.vak)VF3.weg();b.disabled=false;b.textContent=t;b.focus({preventScroll:true});l.open(+b.dataset.les)}catch(x){lesOpen=false;b.disabled=false;b.textContent='Geen internet. Probeer opnieuw';setTimeout(()=>{b.textContent=t},3000)}});
function d3kies(){if(lesOpen)return null;""")
r("async function fotos(){if(fotoBezig||","async function fotos(){if(fotoBezig||lesOpen||")
r("document.body.classList.add('geen3d');if(curR==='skier')renderSkier()}","document.body.classList.add('geen3d');if(window.VFLes)VFLes.stuk();if(curR==='skier')renderSkier()}")
r(".okb{margin-top:10px;",".lesb{margin-top:10px;min-height:48px;padding:0 18px;border:0;border-radius:12px;background:var(--btn);color:#fff;font-weight:800;margin-right:6px}.okb{margin-top:10px;")
# je eigen vos in 3D: plaatjes overal, levend in het Vossenhol
import re,json
VBN=json.load(open('/home/claude/web/vb.json'))
IM=lambda n:f'<image href="3d/vos/{n}.webp" x="-4.34" y="-5.2" width="46.8" height="46.8"/>'
i0=s.index('<symbol id="v-base"');i1=s.index('<linearGradient id="vgold"')
s=s[:i0]+f'<symbol id="v-base" viewBox="0 0 40 40">{IM("rood")}</symbol>\n'+s[i1:]
for n in('bril','goud','sjaal','muts','ski','choco','medaille'):
    s,k=re.subn(rf'<symbol id="v-{n}" viewBox="0 0 40 40">.*?</symbol>',lambda m:f'<symbol id="v-{n}" viewBox="0 0 40 40">{IM("brilgoud" if n=="goud" else n)}</symbol>',s,flags=re.S);assert k==1,n
r("const VB={bril:'11 5 18 10',sjaal:'12 19 17 12',muts:'10 -1.5 20 13',ski:'27 5 14 34',choco:'3.5 24.5 12 13.5',medaille:'14 21 12 12',goud:'11 4 18 10'};","const VB="+json.dumps({k:v for k,v in VBN.items() if k!='muts-groot'}).replace('"',"'")+";")
r("""const foxBody=k=>`<g style="${foxVars(k)}">${FOXES[normFox(k)].big?'<use href="#v-oren"/>':''}<use href="#v-base"/></g>`;""","""// alle plaatjes van de vos hebben dezelfde uitsnede, dus kleding past vanzelf als laag erop
const vosIm=n=>`<image href="3d/vos/${n}.webp" x="-4.34" y="-5.2" width="46.8" height="46.8"/>`;
const foxBody=k=>vosIm(normFox(k)+'-klein');
const nacht=()=>{const u=new Date().getHours();return u>=21||u<6};
const vosAan=()=>ITEMS.map(i=>i.id).filter(wear);""")
i0=s.index("function foxInner(){");i1=s.index("\n",i0)
s=s[:i0]+"""function foxInner(){const fk=foxOf().k,w=id=>wear(id)?vosIm(id):'';return w('ski')+vosIm(fk)+w('medaille')+w('sjaal')+(wear('muts')?vosIm(FOXES[fk].big?'muts-groot':'muts'):'')+(wear('goud')?vosIm('brilgoud'):w('bril'))+w('choco')}
// in het Vossenhol: 's avonds slaapt hij; zonder 3D zie je daar een plaatje van
let vosNacht=null;function holVos(){const n=nacht(),k=foxOf().k,v=$('holvos');vosNacht=n;v.parentElement.querySelector('svg').innerHTML=n?(wear('ski')?vosIm('ski'):'')+vosIm(k+'-slaap'):foxInner();if(window.VF3&&d3nu&&d3nu.classList.contains('holvos'))VF3.zetVos({k,items:vosAan(),slaapt:n&&d3nu===v})}
function holZz(){const v=$('holvos'),n=nacht();if(vosNacht!==n)holVos();v.parentElement.classList.toggle('slaapt',v.classList.contains('is3d')&&window.VF3?VF3.vosSlaapt:n)}"""+s[i1:]
r("document.querySelectorAll('svg.vos').forEach(s=>s.innerHTML=h);","document.querySelectorAll('svg.vos').forEach(s=>s.innerHTML=h);holVos();")
r('<svg class="vos holfox" viewBox="0 0 40 40" aria-hidden="true"></svg>','<div class="holfox" aria-hidden="true"><div class="holvos" id="holvos"></div><svg class="vos" viewBox="0 0 40 40"></svg><span class="zz"><i>z</i><i>z</i><i>z</i></span></div>')
r('gap:4px"><svg class="vos" viewBox="0 0 40 40" width="140" aria-hidden="true"><use href="#fox"/></svg>','gap:4px"><div class="donevos" aria-hidden="true"><div class="holvos" id="donevos"></div><svg class="vos" viewBox="0 0 40 40" width="150"><use href="#fox"/></svg></div>')
r(".holfox.dance{",".holfox{aspect-ratio:1}.holfox svg{display:block;width:100%;height:100%;overflow:visible}.holvos{position:absolute;left:-10.84%;width:117%;top:-42.3%;height:146.25%}.holvos canvas{width:100%!important;height:100%!important;display:block}.holvos.is3d~svg{visibility:hidden}.holfox:has(.is3d){animation:none}.donevos{position:relative;width:150px;height:150px}.donevos svg{display:block;overflow:visible}.zz{display:none}.slaapt .zz{display:block}.zz i{position:absolute;left:74%;top:42%;font:600 26px Fredoka,sans-serif;color:#fff;opacity:0;animation:zzz 3.6s ease-out infinite}.zz i:nth-child(2){animation-delay:1.2s}.zz i:nth-child(3){animation-delay:2.4s}@keyframes zzz{0%{opacity:0;transform:translate(0,0) scale(.6)}25%{opacity:.95}100%{opacity:0;transform:translate(26px,-64px) scale(1.25)}}#holaai{touch-action:pan-y}#hb-skier,#hb-kleding{z-index:1}.holfox.dance{")
r(".holfox,#holgift{animation:none!important;transition:none!important}",".holfox,#holgift{animation:none!important;transition:none!important}.zz i{animation:none!important;opacity:.9}.zz i:nth-child(2){transform:translate(12px,-22px)}.zz i:nth-child(3){transform:translate(26px,-46px)}")
r("if(!$('done').hidden||!$('samen').hidden)return null;","if(!$('done').hidden)return $('donevos');if(!$('samen').hidden)return null;if(curV==='vos'&&!curR)return $('holvos');")
r("async function d3kijk(){if(document.hidden)return;","async function d3kijk(){if(document.hidden)return;if(curV==='vos'&&!curR)holZz();")
r("if(Date.now()<d3wacht)return;d3bezig=v;let goed=false;try{const V=await d3klaar();if(d3kies()===v){","if(Date.now()<d3wacht)return;d3bezig=v;let goed=false;try{const V=await d3klaar();if(d3kies()===v&&v.classList.contains('holvos')){goed=await V.mountVos(v,{k:foxOf().k,items:vosAan(),slaapt:v.id==='holvos'&&nacht(),dans:v.id==='donevos'});if(goed)d3nu=v}else if(d3kies()===v){")
r("if(b.id==='holaai'){if(RM)room('vos');else{foxDance('.holfox');beep(880,120)}return}","if(b.id==='holaai'){if(aaiWeg)return;if(RM)room('vos');else{if(!(window.VF3&&VF3.aai()))foxDance('.holfox');beep(880,120)}return}")
r("$('hol').addEventListener('click',e=>{","""// veeg over de vos om hem te draaien, tik om te aaien
let aaiX=null,aaiD=0,aaiWeg=false;$('holaai').addEventListener('pointerdown',e=>{aaiX=e.clientX;aaiD=0;aaiWeg=false;try{e.currentTarget.setPointerCapture(e.pointerId)}catch(x){}});$('holaai').addEventListener('pointermove',e=>{if(aaiX===null)return;const d=e.clientX-aaiX;aaiD+=Math.abs(d);aaiX=e.clientX;if(aaiD>8&&window.VF3){aaiWeg=true;VF3.draai(d*.012)}});['pointerup','pointercancel'].forEach(t=>$('holaai').addEventListener(t,()=>{aaiX=null;setTimeout(()=>{aaiWeg=false},60)}));
$('hol').addEventListener('click',e=>{""")
r("if(nw||nsb.length||boxPending()>0)setTimeout(()=>foxDance('#done .vos'),300)","d3kijk();setTimeout(()=>{if(!$('donevos').classList.contains('is3d'))foxDance('#done .vos')},900)")
r(".holfox{left:6.500%;",".holfox{left:10%;")
r("if(d3stuk&&!(ik&&RM&&!(window.VF3&&VF3.kapot)))return;","if(d3stuk&&!(ik&&RM&&!(window.VF3&&VF3.kapot))){const w=ik&&v.querySelector('.skw');if(w)w.textContent='Dit toestel kan geen 3D tonen. Je keuzes worden wel bewaard.';return}")
# v28: nieuwe stijl
r("glas:[['#8fd3ff'","op:[['helm','Helm met skibril'],['bril','Alleen skibril']],\nglas:[['#8fd3ff'")
r("['Broek','broek'],['Helm','helm']","['Broek','broek'],['Op je hoofd','op'],['Kleur helm','helm']")
r("['kapsel','haar','jas','broek','helm',","['kapsel','haar','jas','broek','op','helm',")
# v29: vliegtuig met vleugels gelijk met de berg
r("Armen wijd als vleugels. Kantel je vleugels mee in de bocht, buitenste vleugel omlaag.","Armen wijd als vleugels. Houd je vleugels in de bocht gelijk met de berg.")
r("Zo voel je hoe je je gewicht naar de buitenste ski brengt.","Zo blijft je bovenlijf rustig en voel je je gewicht op je buitenste ski.")
open(p,'w').write(s)
w='/home/claude/vosfit/sw.js';t=subprocess.check_output(['git','-C','/home/claude/vosfit','show','2bf5e5e:sw.js']).decode()
t=t.replace("vosfit-v20","vosfit-v29").replace("'icon-512.png'];","'icon-512.png'];\n// 3D-skier: lukt dit niet, dan werkt de app gewoon met de tekeningen\nconst DRIED=['3d/skier3d.js','3d/meisje.glb','3d/jongen.glb','3d/vrouw.glb','3d/man.glb','3d/les.js',...['meisje','jongen','vrouw','man'].map(b=>'3d/'+b+'-fouten.glb')];")
VP=['rood','pool','zilver','woestijn','zwart','goud','regenboog'];VL=[k+x for k in VP for x in('','-klein','-slaap')]+['bril','sjaal','muts','muts-groot','ski','choco','medaille','brilgoud']
t=t.replace("const DRIED=[","const DRIED=[...'"+' '.join(VL)+"'.split(' ').map(n=>'3d/vos/'+n+'.webp'),'3d/vos.glb',");assert '3d/vos.glb' in t
t=t.replace("c.addAll(FILES))","c.addAll(FILES).then(()=>Promise.all(DRIED.map(f=>c.add(f).catch(()=>{})))))")
# nieuwe stijl: bestanden blijven staan tussen versies en worden een keer gehaald
t=t.replace("'3d/vos.glb',","'3d/vos.glb',",1)
t=t.replace("self.addEventListener('install'","// nieuwe stijl: grote bestanden met een versienummer, die hoeven maar een keer over het net\nconst HD='vosfit-hd-1';\nself.addEventListener('install'",1)
assert "ks.filter(k=>k!==CACHE)" in t;t=t.replace("ks.filter(k=>k!==CACHE)","ks.filter(k=>k!==CACHE&&k!==HD)")
x="  if(e.request.method!=='GET')return;\n";assert t.count(x)==1
t=t.replace(x,x+"  if(e.request.url.includes('/3d/hd/')){e.respondWith(caches.open(HD).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const p=new URL(e.request.url).pathname;c.put(e.request,n.clone()).then(()=>c.keys()).then(ks=>ks.forEach(k=>{if(k.url!==e.request.url&&new URL(k.url).pathname===p)c.delete(k)})).catch(()=>{})}return n}))));return}\n")
open(w,'w').write(t)

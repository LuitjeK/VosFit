# vaste plaatjes van de vos: per kleur, slapend, en elk spul als losse laag die precies past
from kijk import *
import base64,io,os,json
import numpy as np
O='/home/claude/vosfit/3d/vos/';os.makedirs(O,exist_ok=True)
D=lambda u:Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
K=['rood','pool','zilver','woestijn','zwart','goud','regenboog'];VB={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    g=b.new_page(device_scale_factor=2);g.on('pageerror',lambda e:print('PE',e));g.goto('http://localhost:8123/proef/x');g.set_content('<div id=v style="width:512px;height:512px"></div>');g.add_script_tag(url='http://localhost:8123/3d/skier3d.js')
    g.evaluate("VF3.altijd=true");g.evaluate("VF3.mountVos(document.getElementById('v'),{k:'rood',items:[],slaapt:false,stil:true})")
    zet=lambda **k:g.evaluate("o=>VF3.zetVos({rust:true,...o})",k)
    B=lambda:D(g.evaluate("VF3._vosBeeld(0)"))
    def bewaar(im,n,px,q=86):im.resize((px,px),Image.LANCZOS).save(O+n+'.webp',quality=q,method=6,alpha_quality=90)
    for k in K:
        zet(k=k,items=[],slaapt=False);g.evaluate("VF3._vos._t(5);VF3._vos._grond(true)");bewaar(B(),k,512);g.evaluate("VF3._vos._grond(false)");bewaar(B(),k+'-klein',160)
        zet(slaapt=True);g.evaluate("VF3._vos._grond(true)");bewaar(B(),k+'-slaap',512)
    for n,it,k in(('bril','bril','rood'),('goud','goud','rood'),('sjaal','sjaal','rood'),('muts','muts','rood'),('muts-groot','muts','woestijn'),('ski','ski','rood'),('choco','choco','rood'),('medaille','medaille','rood')):
        zet(k=k,items=[it],slaapt=False);g.evaluate("VF3._vos._t(5);VF3._vos._masker(true)")
        if it=='ski':g.evaluate("Object.values(VF3._vos._N).forEach(o=>{if(!['ski'].includes(o.name))o.visible=false})")
        im=B();bewaar(im,'brilgoud' if n=='goud' else n,384);g.evaluate("location")
        a=np.array(im)[...,3]>40;y,x=np.where(a);W=im.width;f=46.8/W;x0,x1,y0,y1=x.min()*f-4.34,x.max()*f-4.34,y.min()*f-5.2,y.max()*f-5.2;w,h=x1-x0+1.2,y1-y0+1.2;VB[n]=f"{x0-.6:.1f} {y0-.6:.1f} {w:.1f} {h:.1f}"
        g.evaluate("Object.values(VF3._vos._N).forEach(o=>o.traverse(q=>{if(q.isMesh&&q.userData.mk){q.material=q.userData.oud}}))") if False else None
        g.reload() if False else None
print(json.dumps(VB))
json.dump(VB,open('/home/claude/web/vb.json','w'))

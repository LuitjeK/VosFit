# Flits met echte vacht: zelfde houdingen en spullen als flits.py, kop uit hd.py, lijf als een stuk met vachtlagen
import os,math
src=open('flits.py').read();a=src.index("for o in out:print(");exec(src[:a])
from mathutils import noise as NZ
hd=open('hd.py').read()
for n in('def n3','def dicht','def verplaats','def kopie','def actief','mix_=lambda'):
    i=hd.index(n);j=min(x for x in(hd.find('\ndef ',i+5),hd.find('\nmix_',i+5),hd.find('\n',i+5) if n.startswith('mix') else 10**9) if x>0);exec(hd[i:j])
import rig as RG_
plat=RG_.plat
# oude vos weg, spullen blijven
SP=('sjaal','muts','bril','medaille','choco','ski');houd=[]
for o in out:
    if o.name in SP:houd.append(o)
    else:bpy.data.objects.remove(o,do_unlink=True)
for n,c,r in(('pels','#ffffff',.9),('oogwit','#f6f1e8',.25),('neus','#15131a',.28),('lid','#c4561a',.8),('mond','#3a1c17',.7),('rand','#2a1712',.6)):M[n]=mat(c,r,n)
ss=lambda x,a,c:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(c-a))))
def vast(o,bot,naam=None):
    if naam:o.name=naam
    actief(o);bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);houd.append(o);return o
B={'k':.150/1.16};H=.150;nk=V((0,-.045,.665))-V((0,-.022,.020+H*.90))
i=hd.index("    # ---- vossenkop\n");j=hd.index("    # ---- skibril op het voorhoofd")
KP='\n'.join(l[4:] for l in hd[i:j].split('\n'))
# vriendelijker: grotere ogen, wenkbrauwen lichter en hoger
for a_,b_ in(("OR=.232","OR=.268"),("caps(f(sd*.20,-.84,.34),f(sd*.56,-.70,.40),H*.15,H*.13)","caps(f(sd*.20,-.80,.42),f(sd*.56,-.64,.47),H*.12,H*.10)"),("f(sd*.385,-.800,.085)","f(sd*.395,-.790,.085)"),("r-=H*.085*(1-ss_(d,.10,.27))","r-=H*.085*(1-ss_(d,.13,.31))"),("(1-ss_(de,.185,.245))","(1-ss_(de,.215,.275))"),("H*(.120 if boven else -.150)","H*(.185 if boven else -.215)"),("(1-ss_(de,.19,.36))","(1-ss_(de,.24,.42))")):
    assert KP.count(a_)==1,(KP.count(a_),a_);KP=KP.replace(a_,b_)
exec(KP)
K0=f
# dichte oogleden
le=[]
for sd,e in zip((-1,1),OOG):
    e=e+V((0,H*.065,0));b_=ball(e,H*.300);bpy.ops.object.transform_apply(location=True,rotation=False,scale=True);bm=bmesh.new();bm.from_mesh(b_.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=e+V((0,H*.02,0)),plane_no=(0,1,0),clear_outer=True);bm.to_mesh(b_.data);bm.free();b_.data.materials.append(M['lid']);bpy.ops.object.shade_smooth();le.append(b_)
    w=[];g_=lambda t:e+V((H*.25*math.sin(t),-H*(.300-.035*(1-math.cos(t))*2.2),-H*(.10*math.cos(t)-.02)))
    for k in range(8):w+=caps(g_(-1.1+2.2*k/8),g_(-1.1+2.2*(k+1)/8),H*.020,H*.020)
    le.append(P(w,M['rand'],240,H*.014))
vast(join(le,'leden'),0,'leden')
def pels_(obs,naam,t,verf,vx=.0075,t2=None):
    """een vachtdeel: onderlaag + schil voor de haarlagen"""
    o=dicht(obs,vx,4,naam);s=kopie(o,naam+'_schil')
    for x,m,n in((o,M['vacht'],t),(s,M['pels'],t2 or t)):
        tri(x,n);plat(x);x.data.materials.clear();x.data.materials.append(m);me=x.data
        mx=me.attributes.new('_MIX','FLOAT_COLOR','POINT');km=me.attributes.new('_KAM','FLOAT_VECTOR','POINT');dk=me.attributes.new('_DEK','FLOAT','POINT');og=me.attributes.new('_OOR','FLOAT','POINT')
        for v in me.vertices:
            w_,d_,l_,k=verf(v.co,v.normal,.05*n3(v.co,38));mx.data[v.index].color=(w_,d_,l_,0);k=V(k);k=k-v.normal*k.dot(v.normal)*.85;km.data[v.index].vector=k.normalized() if k.length>1e-4 else (0,0,-1)
        houd.append(x)
RAD=lambda p,c,r,s:math.sqrt(sum(((p[i]-c[i])/(r*s[i]))**2 for i in range(3)))
# zittend lijf met bef, sokken en achterpoten
def lijf_verf(juich):
    def w(p,n,g):
        bef=max(1-ss(RAD(p,(0,-.066,.41),.118,(.94,1.0,1.30))+g*2,.86,1.12),1-ss(RAD(p,(0,-.085,.28),.094,(.86,1.0,1.7))+g*2,.86,1.12))*ss(-n.y,-.2,.25)
        poot=0 if juich else (1-ss(p.z+g,.115,.175))*(1-ss(abs(abs(p.x)-.072),.048,.062))*ss(-p.y,.055,.085)
        ach=(1-ss(p.z+g*.25,.070,.092))*ss(-p.y+g*.3,.018,.045)*ss(abs(p.x),.088,.105)
        don=max(poot,ach);l=.80-.25*ss(p.z,.45,.56);l=mix_(l,.95,bef*ss(p.z,.30,.40));l=mix_(l,.45,ss(-p.y,.05,.10)*(1-ss(p.z,.24,.34)));l=mix_(l,.20,don);l=mix_(l,.10,1-ss(p.z,.012,.035))
        return bef*(1-don),don,l,(p.x*1.2,.25 if p.y>-.05 else -.05,-1)
    return w
romp=lambda:caps(V((0,-.01,.49)),V((0,.09,.17)),.108,.175)+[ball(V((sd*.128,.07,.135)),.128,(.78,1.12,1.0)) for sd in(-1,1)]
hp=lambda:[ball(V((sd*.158,-.085,.036)),.056,(.95,1.55,.68)) for sd in(-1,1)]
bf=lambda:[ball(V((0,-.060,.41)),.104,(.94,.74,1.30)),ball(V((0,-.074,.29)),.078,(.80,.74,1.6))]
o=romp()+bf()+hp()
for sd in(-1,1):
    o+=caps(V((sd*.072,-.085,.36)),V((sd*.072,-.135,.12)),.060,.047)+caps(V((sd*.072,-.128,.165)),V((sd*.072,-.143,.045)),.047,.044)+[ball(V((sd*.072,-.168,.034)),.050,(1.0,1.25,.70))]
    for q in(-1,0,1):o.append(ball(V((sd*.072+q*.027,-.212-.006*(q==0),.026)),.0215,(1,1.15,1)));o.append(ball(V((sd*.158+q*.026,-.158-.006*(q==0),.026)),.021,(1,1.15,1)))
pels_(o,'lijf',9000,lijf_verf(0),.0065,5200)
o=romp()+[ball(V((0,-.05,.25)),.135,(1,.9,1.1)),ball(V((0,-.072,.41)),.104,(.90,.74,1.30)),ball(V((0,-.085,.27)),.100,(.92,.86,1.35))]+hp()
for sd in(-1,1):
    for q in(-1,0,1):o.append(ball(V((sd*.158+q*.026,-.158-.006*(q==0),.026)),.021,(1,1.15,1)))
pels_(o,'lijf_j',8000,lijf_verf(1),.0065,4600)
for sd in(-1,1):
    s0=V((sd*.075,-.055,.455));p1=s0+V((sd*.135,-.055,.075));p2=p1+V((sd*.055,-.030,.120));d1=(p2-s0).normalized()
    o=caps(s0,p1,.056,.048)+caps(p1,p2,.049,.047)+[ball(p2+V((0,0,.012)),.050)]+[ball(p2+V((sd*.012*q_+q_*.026,-.004,.052-.008*abs(q_))),.0205) for q_ in(-1,0,1)]
    pels_(o,'arm'+'RL'[sd>0],1800,lambda p,n,g:(0,ss((p-p1).dot(d1)+g*.4,-.01,.05),mix_(.60,.18,ss((p-p1).dot(d1),0,.10)),tuple(-d1)),.006,1200)
# staart
def staartverf(S,c0,c1):
    Q=[V(a) for a,_ in S]
    def w(p,n,g):
        k=min(range(len(Q)),key=lambda i:(Q[i]-p).length);d=(Q[min(len(Q)-1,k+1)]-Q[max(0,k-1)]).normalized();u=k/(len(Q)-1);return ss(u+g*1.2,c0,c1),0,.55+.55*ss(u,.15,.45)-.2*ss(u,.9,1),tuple(d)
    return w
G_=G;o=[]
for (a,r),(b,q) in zip(G_,G_[1:]):o+=caps(V(a),V(b),max(.010,r*.90),max(.010,q*.90))
pels_(o,'staart',3600,staartverf(G_,.66,.74),.007,2600)
# slapen
B2=B_;o=[]
for (a,r_),(b,q) in zip(B2,B2[1:]):o+=caps(V(a),V(b),r_,q)
o+=[ball(V((-.02,.02,.09)),.15,(1.1,1,.62)),ball(V((-.15,-.06,.115)),.115,(1.15,.95,.95))]+caps(V((.265,-.11,.045)),V((.285,-.215,.036)),.042,.042)
pels_(o,'lijf_s',6500,lambda p,n,g:(0,ss(p.x+.9*-(p.y+.10),.27,.31)*(1-ss(p.z,.07,.10)),mix_(.85,.25,ss(p.x+.9*-(p.y+.10),.27,.31)),(-1,.2+p.x,-.35)),.007,4200)
o=[]
for (a,r_),(b,q) in zip(Q_,Q_[1:]):o+=caps(V(a),V(b),max(.01,r_*.92),max(.01,q*.92))
pels_(o,'staart_s',3000,staartverf(Q_,.60,.68),.007,2200)
i=hd.index('def haarvacht');j=hd.index('def mens(');exec(hd[i:j])
for o in houd:
    if o.name in('sjaal','muts'):haarvacht(o,.22 if o.name=='sjaal' else .20,lambda c:(c.x,.1,-.6))
for o in houd:print(o.name,len(o.data.polygons))
bpy.ops.object.select_all(action='DESELECT')
for o in houd:o.select_set(True)
bpy.ops.export_scene.gltf(filepath='/home/claude/hd2/flits.glb',use_selection=True,export_format='GLB',export_apply=True,export_yup=True,export_attributes=True)

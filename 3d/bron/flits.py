# Flits: zittende vos in dezelfde stijl als de 3D-skier
from char import *
import bpy,math
exec(open('rig.py').read().split('def tri(')[0].split('LIJF=')[0].replace('from char import *',''))
s=open('rig.py').read();i=s.index('def tri(');j=s.index('def vorm(');exec(s[i:j])
for o in list(bpy.data.objects):bpy.data.objects.remove(o,do_unlink=True)
M={n:mat(h,r,n) for n,h,r in(('vacht','#ee6a1f',.8),('wit','#fffdf8',.8),('donker','#20283d',.45),('sok','#33293a',.75),('oog','#c9822b',.3),('oortip','#3a2a2a',.8),('oorin','#ffd9c2',.8),('sjaal','#d8324f',.9),('muts','#d8324f',.95),('pompon','#fffdf9',.95),('bril','#1b2a4a',.35),('glas','#8fd3ff',.1),('lint','#3d7be0',.6),('goud','#e5b33a',.3),('mok','#fffcf8',.4),('cacao','#6b3f24',.5),('ski','#ee6a20',.35),('skirand','#1b2a4b',.4))}
P=lambda obs,m,n,vx=None:tri(fuse(obs,m,vx,4),n)
out=[]
def nm(l,n):
    o=join(l,n);out.append(o);return o
# lijf
romp=caps(V((0,-.01,.47)),V((0,.09,.17)),.112,.175)+[ball(V((sd*.128,.07,.135)),.128,(.78,1.12,1.0)) for sd in(-1,1)]
for sd in(-1,1):romp+=caps(V((sd*.072,-.085,.36)),V((sd*.072,-.135,.12)),.062,.046)
nm([P(romp,M['vacht'],5200,.011)],'lijf')
nm([P([ball(V((0,-.066,.41)),.108,(.94,.74,1.30)),ball(V((0,-.080,.29)),.080,(.80,.74,1.6))],M['wit'],1500,.009)],'bef')
pt=[]
for sd in(-1,1):
    pt.append(P(caps(V((sd*.072,-.128,.165)),V((sd*.072,-.143,.045)),.0535,.047)+[ball(V((sd*.072,-.168,.036)),.050,(1.0,1.25,.72))],M['sok'],900,.008))
    pt.append(P([ball(V((sd*.158,-.085,.036)),.056,(.95,1.55,.68))],M['sok'],500))
nm(pt,'poten')
# staart, krult links omhoog
T=[((-.03,.22,.09),.060),((-.17,.25,.095),.088),((-.30,.20,.16),.112),((-.375,.13,.28),.118),((-.375,.09,.40),.098)]
def glad(T,n=7):
    L=[]
    for i in range(len(T)-1):
        p=[T[max(0,i-1)],T[i],T[i+1],T[min(len(T)-1,i+2)]]
        for k in range(n):
            t=k/n;w=(-.5*t+t*t-.5*t**3,1-2.5*t*t+1.5*t**3,.5*t+2*t*t-1.5*t**3,-.5*t*t+.5*t**3)
            L.append((tuple(sum(w[j]*p[j][0][c] for j in range(4)) for c in range(3)),sum(w[j]*p[j][1] for j in range(4))))
    return L+[T[-1]]
G=glad(T+[((-.325,.075,.50),.064),((-.265,.07,.585),.014)]);T=G[:29];W_=[(a,r+.002) for a,r in G[28:]]
ob=[]
for (a,r),(b,q) in zip(T,T[1:]):ob+=caps(V(a),V(b),r,q)
nm([P(ob,M['vacht'],2200,.011),P([x for (a,r),(b,q) in zip(W_,W_[1:]) for x in caps(V(a),V(b),r,q)],M['wit'],1400,.008)],'staart')
# hoofd
H=.150;hc=V((0,-.045,.665));f=lambda x,y,z:hc+V((x*H,y*H,z*H))
vo=[P([ball(hc,H,(1.12,.95,.93))]+caps(f(0,-.55,-.24),f(0,-1.0,-.30),H*.50,H*.24)+[ball(f(sd*.62,-.12,-.34),H*.46,(1.05,.9,.75)) for sd in(-1,1)],M['vacht'],3200,H*.045)]
vo.append(P(caps(f(0,-.70,-.42),f(0,-1.06,-.37),H*.36,H*.205)+[ball(f(sd*.50,-.52,-.40),H*.46,(1.12,.72,.72)) for sd in(-1,1)]+[ball(f(sd*.80,-.34,-.40),H*.34,(1.0,.75,.80)) for sd in(-1,1)],M['wit'],2400,H*.04))
vo.append(P([ball(f(0,-1.26,-.22),H*.125,(1.25,.9,.95))],M['donker'],300))
for sd in(-1,1):
    vo+=[P([ball(f(sd*.405,-.86,.10),H*.185,(.92,.50,1.18))],M['wit'],500),P([ball(f(sd*.392,-.925,.09),H*.140,(.92,.40,1.12))],M['oog'],400),P([ball(f(sd*.385,-.962,.09),H*.098,(.92,.36,1.15))],M['donker'],300),P([ball(f(sd*.385+.045,-1.005,.145),H*.034)],M['wit'],80),
         P([cone(f(sd*.80,-.10,-.28),f(sd*1.30,-.02,-.50),H*.24,H*.02)],M['vacht'],160),P([cone(f(sd*.78,-.22,-.48),f(sd*1.16,-.12,-.74),H*.20,H*.02)],M['wit'],160)]
mo=[]
for k in range(8):
    x=-.19+.38*k/8;x2=x+.38/8;mo+=caps(f(x,-1.17+abs(x),-.40+x*x*1.5),f(x2,-1.17+abs(x2),-.40+x2*x2*1.5),H*.020,H*.020)
vo.append(P(mo,M['donker'],200,H*.02));nm(vo,'hoofd')
for n,g in(('oren',1.),('oren_groot',1.45)):
    for sd in(-1,1):
        e=[]
        a=f(sd*.56,.05,.50);t=a+V((sd*H*.36,H*.02,H*1.02))*g if g==1 else a+V((sd*H*.62,H*.02,H*1.30));dk=.8+.2*g
        e+=[P(caps(a,t,H*.38*dk,H*.045),M['vacht'],800,H*.045),P([cone(t+(a-t)*.30,t+(t-a)*.045,H*.155*dk,H*.045)],M['oortip'],250),P(caps(f(sd*.575,-.21,.62),t+V((0,-H*.085,-H*.22*g)),H*.235*dk,H*.03),M['oorin'],350)]
        nm(e,n+'RL'[sd>0])
# oogleden met wimperlijn: voor knipperen, genieten en slapen
le=[]
for sd in(-1,1):
    le.append(P([ball(f(sd*.402,-.895,.10),H*.196,(.96,.80,1.17))],M['vacht'],350))
    w=[]
    for k in range(7):
        a_,b_=[(-1+2*q/7)*1.15 for q in(k,k+1)]
        g=lambda t:f(sd*.402+.165*math.sin(t),-1.035+.10*(1-math.cos(t))*1.3,.10-.135*math.cos(t)+.03)
        w+=caps(g(a_),g(b_),H*.018,H*.018)
    le.append(P(w,M['donker'],160,H*.018))
nm(le,'leden')
# juichen: zelfde lijf zonder voorpoten, met twee losse armen omhoog
rj=caps(V((0,-.01,.47)),V((0,.09,.17)),.112,.175)+[ball(V((sd*.128,.07,.135)),.128,(.78,1.12,1.0)) for sd in(-1,1)]+[ball(V((0,-.05,.25)),.135,(1,.9,1.1))]
nm([P(rj,M['vacht'],3600,.011)],'lijf_j')
nm([P([ball(V((0,-.078,.41)),.108,(.90,.74,1.30)),ball(V((0,-.105,.27)),.102,(.92,.86,1.35))],M['wit'],1100,.009)],'bef_j')
for sd in(-1,1):
    s0=V((sd*.075,-.055,.455));p1=s0+V((sd*.135,-.055,.075));p2=p1+V((sd*.055,-.030,.120))
    nm([P(caps(s0,p1,.056,.048),M['vacht'],700,.009),P(caps(p1-(p1-s0)*.02,p2,.0565,.049)+[ball(p2+V((0,0,.012)),.054)],M['sok'],700,.008)],'arm'+'RL'[sd>0])
nm([P([ball(V((sd*.158,-.085,.036)),.056,(.95,1.55,.68))],M['sok'],500) for sd in(-1,1)],'achter')
# slapen: opgerold op het kleed, staart om de neus
B_=glad([((.19,-.055,.105),.098),((.165,.075,.130),.128),((.02,.150,.145),.146),((-.140,.095,.150),.158),((-.185,-.030,.125),.132)],5)
o=[]
for (a,r_),(b,q) in zip(B_,B_[1:]):o+=caps(V(a),V(b),r_,q)
o+=[ball(V((-.02,.02,.09)),.15,(1.1,1,.62)),ball(V((-.15,-.06,.115)),.115,(1.15,.95,.95))]
nm([P(o,M['vacht'],3600,.011)],'lijf_s')
Q_=glad([((-.250,-.045,.085),.066),((-.265,-.150,.085),.080),((-.175,-.245,.082),.082),((-.045,-.285,.074),.074),((.060,-.290,.062),.056),((.135,-.275,.050),.016)],6)
o=[];c_=19
for (a,r_),(b,q) in zip(Q_[:c_+1],Q_[1:c_+1]):o+=caps(V(a),V(b),r_,q)
w=[]
for (a,r_),(b,q) in zip(Q_[c_:],Q_[c_+1:]):w+=caps(V(a),V(b),r_+.002,q+.002)
nm([P(o,M['vacht'],2000,.010),P(w,M['wit'],900,.008)],'staart_s')
nm([P(caps(V((.265,-.11,.045)),V((.285,-.215,.036)),.042,.042),M['sok'],400,.008)],'poot_s')
# spullen
nk=V((0,-.03,.535));o=[]
for k in range(18):
    a,b=k/18*6.283,(k+1)/18*6.283;R=.118;o+=caps(nk+V((R*math.sin(a),-R*.95*math.cos(a),-.018*math.cos(a))),nk+V((R*math.sin(b),-R*.95*math.cos(b),-.018*math.cos(b))),.036,.036)
o+=caps(nk+V((.055,-.115,-.03)),nk+V((.085,-.150,-.19)),.030,.036);nm([P(o,M['sjaal'],1800,.009)],'sjaal')
bpy.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=20,radius=H*1.09,location=f(0,.06,.10));k=bpy.context.object;k.scale=(1.06,.98,1.06)
import bmesh
bpy.ops.object.transform_apply(location=True,rotation=False,scale=True);b=bmesh.new();b.from_mesh(k.data);bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=f(0,-.6,.52),plane_no=(0,.12,1),clear_inner=True);b.to_mesh(k.data);k.data.materials.append(M['muts']);bpy.ops.object.shade_smooth()
rn=[]
for q in range(20):
    a,b=q/20*6.283,(q+1)/20*6.283;g=lambda a:f(.99*math.sin(a),.05-.93*math.cos(a),.50+.09*math.cos(a)*-1);rn+=caps(g(a),g(b),H*.115,H*.115)
nm([k,P(rn,M['pompon'],1200,H*.05),P([ball(f(0,.1,1.34),H*.25)],M['pompon'],300)],'muts')
gl=[P([ball(f(0,-.90,.56),H*.36,(1.95,.62,.80))],M['bril'],500),P([ball(f(0,-1.0,.57),H*.30,(1.95,.62,.74))],M['glas'],500)];o=[]
for q in range(20):
    a,b=q/20*6.283,(q+1)/20*6.283;g=lambda a:f(1.05*math.sin(a),.03-.90*math.cos(a),.52-.06*math.cos(a)*-1);o+=caps(g(a),g(b),H*.07,H*.07)
gl.append(P(o,M['bril'],700,H*.04));nm(gl,'bril')
c=V((0,-.152,.335));m=[P(caps(nk+V((sd*.085,-.075,-.02)),c+V((0,-.004,.03)),.0085,.0085),M['lint'],200) for sd in(-1,1)]
bpy.ops.mesh.primitive_cylinder_add(radius=.040,depth=.014,vertices=32,location=c,rotation=(math.pi/2,0,0));k=bpy.context.object;k.data.materials.append(M['goud']);bv=k.modifiers.new('b','BEVEL');bv.width=.004;bv.segments=2;bpy.context.view_layer.objects.active=k;bpy.ops.object.modifier_apply(modifier='b');nm(m+[k],'medaille')
c=V((-.27,-.17,.055));bpy.ops.mesh.primitive_cylinder_add(radius=.052,depth=.105,vertices=32,location=c);k=bpy.context.object;k.data.materials.append(M['mok']);bv=k.modifiers.new('b','BEVEL');bv.width=.006;bv.segments=2;bpy.context.view_layer.objects.active=k;bpy.ops.object.modifier_apply(modifier='b')
bpy.ops.mesh.primitive_cylinder_add(radius=.044,depth=.006,vertices=32,location=c+V((0,0,.0525)));k2=bpy.context.object;k2.data.materials.append(M['cacao'])
bpy.ops.mesh.primitive_cylinder_add(radius=.0535,depth=.026,vertices=32,location=c+V((0,0,-.01)));k3=bpy.context.object;k3.data.materials.append(M['sjaal'])
bpy.ops.mesh.primitive_torus_add(major_radius=.027,minor_radius=.008,location=c+V((-.055,0,0)),rotation=(math.pi/2,0,0));k4=bpy.context.object;k4.data.materials.append(M['mok']);nm([k,k2,k3,k4],'choco')
sk=[]
for q in range(2):
    x=.30+q*.075
    sk.append(P(caps(V((x,.16,.02)),V((x+.03,.24,.80)),.024,.024)+caps(V((x+.03,.24,.80)),V((x+.03,.20,.87)),.024,.018),M['ski'],600,.008))
    k=sk[-1];bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY');k.scale=(1.15,.38,1)
nm(sk,'ski')
for o in out:print(o.name,sum(len(p.vertices)-2 for p in o.data.polygons))
bpy.ops.object.select_all(action='DESELECT')
for o in out:o.select_set(True)
bpy.ops.export_scene.gltf(filepath='/home/claude/blend/flits.glb',use_selection=True,export_format='GLB',export_apply=True,export_yup=True)

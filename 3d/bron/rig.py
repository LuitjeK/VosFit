import sys
from char import *
from mathutils import Matrix, Quaternion
import bmesh
LIJF={ # t=bovenbeen s=onderbeen r=romp a=bovenarm o=onderarm, sch=schouder, hp=heup, ta=taille, k=hoofd, d=dikte
'meisje':dict(t=.315,s=.305,r=.375,a=.205,o=.19,sch=.125,hp=.066,ta=.098,bo=.112,k=.128,d=.80),
'jongen':dict(t=.325,s=.315,r=.385,a=.21,o=.195,sch=.135,hp=.066,ta=.104,bo=.118,k=.128,d=.84),
'vrouw':dict(t=.415,s=.40,r=.455,a=.265,o=.245,sch=.150,hp=.084,ta=.108,bo=.128,k=.130,d=.92),
'man':dict(t=.435,s=.425,r=.495,a=.285,o=.265,sch=.185,hp=.080,ta=.130,bo=.150,k=.132,d=1.0)}
for _k in('meisje','jongen'):
    for _m in('t','s','r','a','o','sch'):LIJF[_k][_m]*=.90   # kinderen duidelijk kleiner dan volwassenen
    LIJF[_k]['k']*=.95
ENK=.095
def tri(o,n):
    bpy.context.view_layer.objects.active=o;c=sum(len(p.vertices)-2 for p in o.data.polygons)
    if c>n:
        m=o.modifiers.new('d','DECIMATE');m.ratio=n/c;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.modifier_apply(modifier='d')
    bpy.ops.object.shade_smooth();return o
def join(obs,naam):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]
    if len(obs)>1:bpy.ops.object.join()
    o=bpy.context.object;o.name=naam;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);return o
def vorm(b,q):
    """gewrichten uit een houding. q: hz heuphoogte, hy heup naar achter, lean, enk stand, knie, hand-doelen (tov schouder), rol romp"""
    B=LIJF[b];J={}
    J['heup']=hip=V((q.get('hx',0),q['hy'],q['hz']));l=q['lean'];r=q.get('rrol',0)
    up=(Matrix.Rotation(r,3,'Y')@V((0,-math.sin(l),math.cos(l)))).normalized();rt=(Matrix.Rotation(r,3,'Y')@V((1,0,0)));rt=(rt-up*rt.dot(up)).normalized()
    Z=Matrix.Rotation(q.get('ryaw',0),3,'Z');up=Z@up;rt=Z@rt;J['fw']=(Z@V((0,-1,0)))
    J['up']=up;J['rt']=rt;J['borst']=hip+up*B['r']*.42;J['nek']=hip+up*B['r']
    hl=l*q.get('kijk',.35);J['hup']=(Matrix.Rotation(r*.4,3,'Y')@V((0,-math.sin(hl),math.cos(hl)))).normalized()
    J['hrt']=Matrix.Rotation(q.get('hyaw',0),3,'Z')@V((1,0,0));kt=q.get('kant',0);J['vup']=vu=V((math.sin(kt),0,math.cos(kt)))
    for i,sd in enumerate((-1,1)):
        n='RL'[i]
        a=V((sd*q['st'],q.get('voor',0)*(1 if sd*kt>0 else -1),.037*abs(math.sin(kt))))+vu*ENK;h=hip+V((sd*B['hp'],0,0));J['vd'+n]=V((0,-1,0));J['vv'+n]=vu
        if 'voet' in q:a,J['vd'+n],J['vv'+n]=q['voet'](sd)
        if (a-h).length>(B['t']+B['s'])*1.002:print('TEVER',b,round((a-h).length/(B['t']+B['s']),3),sd)
        J['dij'+n]=h;J['enk'+n]=a;J['kp'+n]=V(q['kp'](sd)) if 'kp' in q else V((sd*q.get('knie',.10),-1,.0))
        J['knie'+n]=ik(h,a,B['t'],B['s'],J['kp'+n])
        s=hip+up*(B['r']*.89)+rt*sd*B['sch'];J['sch'+n]=s
        hv=q['hand'](sd,s,B,J);J['ep'+n]=ep=V(q.get('elb',(.35,.6,-.7)));ep=V((sd*ep.x,ep.y,ep.z));J['ep'+n]=ep
        d=hv-s;m=(B['a']+B['o'])*.985
        if d.length>m:hv=s+d.normalized()*m
        J['pols'+n]=hv;J['elb'+n]=ik(s,hv,B['a'],B['o'],ep)
    return J
def armen(hoek,wijd=.12,len_=.97):
    def f(sd,s,B,J):
        d=V((sd*wijd,-math.sin(hoek),-math.cos(hoek))).normalized();return s+d*(B['a']+B['o'])*len_
    return f
def rustq(b):
    B=LIJF[b];return dict(hz=ENK+(B['t']+B['s'])*.988,hy=.0,lean=.0,st=B['hp']+.03,hand=lambda sd,s,B,J:s+V((sd*.72,-.05,-.70)).normalized()*(B['a']+B['o'])*.97)
def frame(d,p):
    d=d.normalized();z=(p-d*p.dot(d)).normalized();x=d.cross(z);return Matrix((x,d,z)).transposed()
BOT=[('basis',None),('heup','basis'),('borst','heup'),('hoofd','borst')]+[(k+n,p if p in('heup','borst') else p+n) for n in 'RL' for k,p in(('dij','heup'),('scheen','dij'),('voet','scheen'),('arm','borst'),('onder','arm'),('hand','onder'))]
def bones(J):
    F={'basis':(V((0,0,0)),V((0,0,1)),V((0,-1,0))),'heup':(J['heup'],J['up'],J['rt']),'borst':(J['borst'],J['up'],J['rt']),'hoofd':(J['nek'],J['hup'],J['hrt'])}
    for n in 'RL':
        F['dij'+n]=(J['dij'+n],J['knie'+n]-J['dij'+n],J['kp'+n]);F['scheen'+n]=(J['knie'+n],J['enk'+n]-J['knie'+n],J['kp'+n]);F['voet'+n]=(J['enk'+n],J['vd'+n],J['vv'+n])
        F['arm'+n]=(J['sch'+n],J['elb'+n]-J['sch'+n],J['ep'+n]);F['onder'+n]=(J['elb'+n],J['pols'+n]-J['elb'+n],J['ep'+n]);F['hand'+n]=(J['pols'+n],J['pols'+n]-J['elb'+n],J['ep'+n])
    return {k:Matrix.Translation(h)@frame(d,p).to_4x4() for k,(h,d,p) in F.items()}
def seg(p,a,b):
    d=b-a;t=max(0,min(1,(p-a).dot(d)/d.length_squared));return (p-a-d*t).length
def weeg(o,J,S,kant,macht=5):
    """gewichten op afstand tot botten; kant=True: linkerbotten alleen links"""
    vg={k:o.vertex_groups.new(name=k) for k,_,_ in S}
    for v in o.data.vertices:
        w=[]
        for k,a,b in S:
            f=1
            if kant and k[-1] in 'RL':
                x=v.co.x*(1 if k[-1]=='L' else -1);f=max(0,min(1,(x+.018)/.036))
            w.append((f/(seg(v.co,a,b)+.004)**macht,k))
        w=sorted(w,reverse=True)[:4];t=sum(x for x,_ in w)
        for x,k in w:
            if x/t>.01:vg[k].add([v.index],x/t,'REPLACE')
def plat(o):
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
def maak(b,uit):
    reset();B=LIJF[b];D=B['d'];J=vorm(b,rustq(b));R=bones(J)
    M={n:mat(h,r,n) for n,h,r in(('jas','#2f6fd6',.7),('broek','#1b2a4a',.8),('huid','#f0c3a0',.55),('haar','#6b4226',.75),('donker','#20283d',.45),('wit','#ffffff',.6),('wang','#ee9a86',.7),('vacht','#ee6a1f',.8),('oorin','#ffd9c2',.8),('helm','#d8324f',.25),('glas','#8fd3ff',.08),('schoen','#2a2f45',.5),('hand','#f0c3a0',.6),('ski','#ffcf3f',.3),('stok','#c9d2e0',.35),('kraag','#ffffff',.7),('montuur','#20283d',.35),('sproet','#c98a62',.8),('sjaal','#d8324f',.9),('rugzak','#2f6b5a',.8))}
    # skelet
    arm=bpy.data.armatures.new('skelet');A=bpy.data.objects.new('skelet',arm);bpy.context.collection.objects.link(A);bpy.context.view_layer.objects.active=A;bpy.ops.object.mode_set(mode='EDIT')
    for k,p in BOT:
        e=arm.edit_bones.new(k);e.head=(0,0,0);e.tail=(0,.1,0);e.matrix=R[k];e.length=.1
        if p:e.parent=arm.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT');rest={k:arm.bones[k].matrix_local.copy() for k,_ in BOT}
    LL=B['t']+B['s'];ez=lambda x:x*x*(3-2*x);mix=lambda a,c,t:a+(c-a)*t;H0=ENK+LL*.985
    def ski(u):
        """hoog en laag: groot tussen de bochten, klein in de bocht.
        In de bocht: heup naar binnen, buitenste been langer en belast, binnenste been korter en iets voor,
        schouders, handen, heupen en ski's evenwijdig aan de helling, bovenlijf richting dal, schenen naar voren."""
        w=2*math.pi*u;sn,cs=math.sin(w),math.cos(w);t=cs*cs;AM=1.25;V_=1.95*3.2
        psi=math.atan2(AM*2*math.pi*cs,V_)*.92;hh=mix(.76,.95,t);hx=-sn*.33*LL;kt=math.atan2(hx,hh*LL)*1.08
        def hand(sd,s,B,J):
            l=B['a']+B['o'];return s+J['rt']*sd*l*.40+J['fw']*l*.55+V((0,0,-l*.56))
        return dict(basis=Matrix.Translation((AM*sn,0,.008))@Matrix.Rotation(psi,4,'Z'),hz=ENK+LL*hh,hx=hx,hy=LL*mix(.135,.03,t),lean=math.radians(mix(37,19,t)),
            rrol=sn*math.radians(2),ryaw=-psi*.38,hyaw=-psi*.45,kijk=.25,st=B['hp']+.05,kant=kt,voor=-.045*(LL/.86)*min(1,abs(sn)*1.6),knie=.05+0*sn,hand=hand,elb=(.75,.45,-.45))
    q0=ski(.125);q0.pop('basis');W0=bones(vorm(b,q0))
    huid=[];vast=[]
    # broek
    L=[]
    for n in 'RL':
        L+=caps(J['dij'+n],J['knie'+n],.083*D+.006,.064*D)+caps(J['knie'+n],J['enk'+n]+V((0,0,.02)),.064*D,.052*D)
    hr=.108*D+(.012 if b in('vrouw','meisje') else 0)
    br=tri(fuse(L+[ball(J['heup']+V((0,.008,-.005)),hr,(1.12,.95,.85))],M['broek'],.011,8),3000);br.name='broek'
    plat(br)
    weeg(br,J,[('heup',J['heup']+V((0,0,.10)),J['heup']+V((0,0,.03)))]+[x for n in 'RL' for x in(('dij'+n,J['dij'+n]-V((0,0,.02)),J['knie'+n]),('scheen'+n,J['knie'+n],J['enk'+n]))],True,4)
    # spiermasker: voorkant bovenbeen en billen
    at=br.data.attributes.new('_SPIER','FLOAT','POINT')
    ss=lambda x,a,c:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(c-a))))
    for v in br.data.vertices:
        n='L' if v.co.x>0 else 'R';h,k=J['dij'+n],J['knie'+n];u=(h.z-v.co.z)/(h.z-k.z);ny=v.normal.y
        q=ss(u,.02,.22)*(1-ss(u,.78,.98))*ss(-ny,.0,.55);g=(1-ss(abs(u-.02),.12,.36))*ss(ny,.05,.5);at.data[v.index].value=max(q,g)
    ku=br.data.attributes.new('_KUIT','FLOAT','POINT')
    for v in br.data.vertices:
        n='L' if v.co.x>0 else 'R';k,e=J['knie'+n],J['enk'+n];u=(k.z-v.co.z)/(k.z-e.z);ku.data[v.index].value=ss(u,.03,.22)*(1-ss(u,.50,.78))*ss(v.normal.y,-.1,.5)
    huid.append(br)
    # jas
    up=J['up'];h=J['heup'];nk=J['nek'];T=caps(h+up*.05,h+up*B['r']*.40,hr*.98,B['ta'])+caps(h+up*B['r']*.40,h+up*B['r']*.74,B['ta'],B['bo'])
    for o in T:o.scale.y*=1.0
    T+=[ball(h+up*B['r']*.86,B['sch']*.62,(1.5,.95,.72))]
    for n in 'RL':T+=caps(J['sch'+n],J['elb'+n],.060*D+.004,.050*D)+caps(J['elb'+n],J['pols'+n],.050*D,.043*D)
    ja=tri(fuse(T,M['jas'],.0105,8),3600);ja.name='jas'
    plat(ja)
    weeg(ja,J,[('heup',h-V((0,0,.05)),h+up*B['r']*.22),('borst',h+up*B['r']*.48,nk-up*.06)]+[x for n in 'RL' for x in(('arm'+n,J['sch'+n]+(J['elb'+n]-J['sch'+n])*.12,J['elb'+n]),('onder'+n,J['elb'+n],J['pols'+n]))],True,4)
    huid.append(ja)
    for o in huid:
        o.parent=A;m=o.modifiers.new('a','ARMATURE');m.object=A
    def vastmaak(o,bot,naam=None):
        if naam:o.name=naam
        w=o.matrix_world.copy();o.parent=A;o.parent_type='BONE';o.parent_bone=bot;bpy.context.view_layer.update();o.matrix_world=w;return o
    vastmaak(tri(fuse(caps(nk-up*.05,nk+up*.012,.062*D+.008,.056*D+.006),M['kraag'],.006,4),260),'borst','kraag')
    for n,sd in(('R',-1),('L',1)):
        a=J['enk'+n];w=.8+.2*D
        s1=fuse(caps(a+V((0,.012,.03)),a+V((0,.012,-.03)),.056*w,.056*w)+caps(a+V((0,.03,-.048)),a+V((0,-.115*w,-.055)),.047*w,.042*w),M['schoen'],.008,4)
        for v in s1.data.vertices:v.co.z=max(v.co.z,-s1.location.z+.004)
        vastmaak(tri(s1,700),'voet'+n,'schoen'+n)
        d=(J['pols'+n]-J['elb'+n]).normalized();c=J['pols'+n]+d*.045
        pol=J['ep'+n].normalized();ha=[ball(c,.050*w,(.9,1,1.05))]+caps(c+V((-sd*.02,-.035,.0)),c+V((-sd*.03,-.055,-.02)),.019,.016)
        vastmaak(tri(fuse(ha,M['hand'],.006,3),420),'hand'+n,'hand'+n)
        # ski: in rust recht vooruit onder de voet
        pts=[(.62*w,0),(-.62*w,0),(-.74*w,.025),(-.83*w,.075)];sk=[]
        for (y1,z1),(y2,z2) in zip(pts,pts[1:]):
            bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;dd=V((0,y2-y1,z2-z1));o.scale=(.074,dd.length+.006,.016);o.location=(a.x,(y1+y2)/2,-.006+(z1+z2)/2);o.rotation_euler=(math.atan2(-(z2-z1),-(y2-y1)),0,0);o.data.materials.append(M['ski']);sk.append(o)
        bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=(.06,.30*w,.022);o.location=(a.x,-.03,.010);o.data.materials.append(M['donker']);sk.append(o)
        vastmaak(join(sk,'ski'+n),'voet'+n)
        # stok langs een vaste richting in de hand; richting wordt in de skihouding naar achter/omlaag
        st=(rest['hand'+n].to_3x3()@W0['hand'+n].to_3x3().inverted()@V((sd*.16,.66,-.73)).normalized());sl=(W0['hand'+n].translation.z+.02)/.70;e=c+st*sl
        k1=cone(c-st*.09,e,.0095,.006);k1.data.materials.append(M['stok']);k2=cone(c-st*.10,c+st*.05,.016,.014);k2.data.materials.append(M['donker']);k3=cone(e-st*.075,e-st*.06,.034,.030);k3.data.materials.append(M['donker'])
        for q in(k1,k2,k3):q.data.polygons  # noqa
        vastmaak(tri(join([k1,k2,k3],'stok'+n),260),'hand'+n)
    # hoofd
    H=B['k'];hc=nk+V((0,-.012,.035+H*.93));f=lambda x,y,z:hc+V((x*H,y*H,z*H))
    P=lambda obs,m,n,vx=None:tri(fuse(obs,m,vx,3),n)
    ho=[P([ball(hc,H,(.95,.95,1.04))],M['huid'],900),P([ball(f(0,-.98,-.13),H*.10)],M['huid'],120)]
    for sd in(-1,1):
        ho+=[P([ball(f(sd*.33,-.895,.03),H*.105,(.85,.45,1.25))],M['donker'],140),P([ball(f(sd*.33+.03,-.945,.085),H*.032)],M['wit'],50),P([ball(f(sd*.54,-.745,-.24),H*.13,(1,.4,.7))],M['wang'],90),P([ball(f(sd*.94,0,-.05),H*.16,(.6,1,1.2))],M['huid'],140)]
    def lach(cy,cz,br,st,m):
        o=[]
        for i in range(6):
            q=[]
            for j in(i,i+1):
                t=math.radians(-55+110*j/6);x=br*math.sin(t);z=cz-br*.45*math.cos(t);q.append(f(x,cy(x,z),z))
            o+=caps(q[0],q[1],H*st,H*st)
        return P(o,m,260)
    ho.append(lach(lambda x,z:-math.sqrt(max(.01,.905-x*x*1.0-z*z*.84)),-.30,.27,.028,M['donker']))
    vastmaak(join(ho,'hoofd_mens'),'hoofd')
    # vos: kop met snuit
    vo=[P([ball(hc,H,(1.10,.95,.93))]+caps(f(0,-.55,-.24),f(0,-1.0,-.30),H*.50,H*.24)+[ball(f(sd*.62,-.12,-.34),H*.46,(1.05,.9,.75)) for sd in(-1,1)],M['vacht'],1700,H*.055)]
    vo.append(P(caps(f(0,-.70,-.42),f(0,-1.06,-.37),H*.36,H*.205)+[ball(f(sd*.56,-.42,-.47),H*.40,(1.1,.75,.62)) for sd in(-1,1)],M['wit'],900,H*.05))
    vo.append(P([ball(f(0,-1.26,-.22),H*.125,(1.25,.9,.95))],M['donker'],200))
    for sd in(-1,1):
        vo+=[P([ball(f(sd*.40,-.83,.13),H*.125,(.85,.5,1.2))],M['donker'],160),P([ball(f(sd*.40+.035,-.885,.195),H*.036)],M['wit'],50),P([ball(f(sd*.40,-.74,.40),H*.10,(1.2,.5,.55))],M['wit'],90)]
    vo.append(lach(lambda x,z:-1.17+abs(x)*1.0,-.40,.17,.022,M['donker']))
    vastmaak(join(vo,'hoofd_vos'),'hoofd')
    for nm,g in(('oren',1),('oren_groot',1.45)):
        o=[]
        for sd in(-1,1):
            t=f(sd*(.60+.25*g),.02,.52+.92*g)
            o.append(P(caps(f(sd*.56,.05,.50),t,H*.37*(.8+.2*g),H*.05),M['vacht'],500,H*.05))
            o.append(P(caps(f(sd*.575,-.21,.62),t+V((0,-H*.085,-H*.20*g)),H*.235*(.8+.2*g),H*.03),M['oorin'],200))
        vastmaak(join(o,nm),'hoofd')
    def kap(r,m,cut,naam,sc=(1,1,1),extra=()):
        bpy.ops.object.select_all(action='DESELECT');o=ball(hc,r);o.scale=sc;bpy.ops.object.transform_apply(location=False,rotation=True,scale=True);bm=bmesh.new();bm.from_mesh(o.data)
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if (v.co.y<-.12*r and v.co.z<cut*r) or v.co.z<-.42*r],context='VERTS');bm.to_mesh(o.data);bm.free()
        s=o.modifiers.new('t','SOLIDIFY');s.thickness=r*.10;bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier='t');bpy.ops.object.shade_smooth();o.data.materials.append(m)
        return vastmaak(join([tri(o,1100)]+list(extra),naam),'hoofd')
    hm=M['haar']
    kap(H*1.09,hm,.50,'haar_kort',(.97,.97,1.05))
    vastmaak(join([P(caps(f(sd*.90,.22,-.12),f(sd*1.22,.18,-.45),H*.12,H*.20)+caps(f(sd*1.22,.18,-.45),f(sd*1.16,.10,-1.15),H*.20,H*.07),hm,420,H*.05) for sd in(-1,1)],'staartjes'),'hoofd')
    vastmaak(P(caps(f(0,.42,.2),f(0,.52,-.85),H*.74,H*.50)+caps(f(0,.50,-.85),f(0,.52,-1.30),H*.50,H*.30),hm,1000,H*.06),'hoofd','haar_lang')
    gl=[P([ball(f(0,-.97,.50),H*.36,(1.9,.6,.82))],M['donker'],400),P([ball(f(0,-1.07,.50),H*.30,(1.9,.6,.75))],M['glas'],400)]
    kap(H*1.16,M['helm'],.36,'helm',(1.04,1,1),gl)
    # gezicht en extra's
    def ring(c,r,d,m,sy=1):
        pt=[c+V((r*math.cos(a),0,r*sy*math.sin(a))) for a in [i*math.pi/7 for i in range(15)]];o=[]
        for p,q in zip(pt,pt[1:]):o+=caps(p,q,d,d)
        return P(o,m,300,H*.022)
    for nm,ex,ey,ez_,rr,oor in(('bril_mens',.345,-1.02,.03,.235,.93),('bril_vos',.42,-1.0,.13,.25,1.02)):
        g=[ring(f(sd*ex,ey,ez_),H*rr,H*.034,M['montuur'],.92) for sd in(-1,1)]+[P(caps(f(-ex+rr,ey,ez_+.05),f(ex-rr,ey,ez_+.05),H*.03,H*.03),M['montuur'],60)]
        g+=[P(caps(f(sd*(ex+rr),ey+.02,ez_+.04),f(sd*oor,-.05,ez_+.06),H*.03,H*.03),M['montuur'],80) for sd in(-1,1)]
        vastmaak(join(g,nm),'hoofd')
    sp=[];
    for sd in(-1,1):
        for x,z in((.42,-.12),(.53,-.17),(.47,-.23),(.33,-.18),(.60,-.10)):
            y=-math.sqrt(max(.01,.905-x*x-z*z*.84));sp.append(P([ball(f(sd*x,y,z),H*.026,(1,.6,1))],M['sproet'],40))
    vastmaak(join(sp,'sproeten'),'hoofd')
    bpy.ops.object.select_all(action='DESELECT');o=ball(hc,H*1.065);o.scale=(.95,.95,1.04);bpy.ops.object.transform_apply(location=False,rotation=True,scale=True);bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=1)
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z>-.16*H+.10*H*(abs(v.co.x)/H) or v.co.y>.05*H or ((v.co.x/(.40*H))**2+((v.co.z+.33*H)/(.17*H))**2<1 and v.co.y<0)],context='VERTS');bm.to_mesh(o.data);bm.free()
    sd_=o.modifiers.new('t','SOLIDIFY');sd_.thickness=H*.07;bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier='t');o.data.materials.append(hm);tri(o,900);vastmaak(o,'hoofd','baard')
    nb=nk+up*.0;R_=.075*D+.012;pt=[nb+V((R_*math.cos(a),R_*.92*math.sin(a)-.004,-.012+.012*math.sin(a))) for a in [i*math.pi/8 for i in range(17)]];o=[]
    for p,q in zip(pt,pt[1:]):o+=caps(p,q,.032*D+.004,.032*D+.004)
    k=nb+V((.035,-R_-.02,-.03));o+=caps(k,k+V((.012,-.035,-B['r']*.16)),.030*D+.004,.030*D)+caps(k+V((.012,-.035,-B['r']*.16)),k+V((.016,-.040,-B['r']*.36)),.030*D,.033*D)
    vastmaak(tri(fuse(o,M['sjaal'],.009,4),900),'borst','sjaal')
    rb=h+up*B['r']*.60+V((0,B['bo']+.055*D,0));o=caps(rb+V((0,0,-B['r']*.17)),rb+V((0,0,B['r']*.17)),.088*D,.075*D)
    for q in o:q.scale.x*=1.35
    o+=[ball(rb+V((0,.055*D,-B['r']*.12)),.06*D,(1.4,.8,.9))];rg=[tri(fuse(o,M['rugzak'],.010,5),900)]
    for sd in(-1,1):
        a=[(.62,.085,.80),(.60,.0,.99),(.60,-.075,.93),(.62,-B['bo']/D*.98,.74),(.70,-B['bo']/D*.80,.50),(.80,.02,.40)];q=[h+up*B['r']*z+V((sd*x*B['sch']*.92,y*D,0)) for x,y,z in a];z_=[]
        for i,j in zip(q,q[1:]):z_+=caps(i,j,.014*D,.014*D)
        rg.append(P(z_,M['donker'],260,.007))
    vastmaak(join(rg,'rugzak'),'borst')
    # bewegingen
    sc=bpy.context.scene;sc.render.fps=15;A.animation_data_create()
    for pb in A.pose.bones:pb.rotation_mode='QUATERNION'
    par=dict(BOT)
    def actie(naam,n,fn):
        ac=bpy.data.actions.new(naam);ac.use_fake_user=True;A.animation_data.action=ac;vorig={}
        for i in range(n+1):
            q=fn(i/n);W=bones(vorm(b,q));ba=q.get('basis',Matrix.Identity(4));W={k:ba@m for k,m in W.items()}
            for k,p in BOT:
                pm=(W[p]@rest[p].inverted()@rest[k]) if p else rest[k]
                loc,rot,_=(pm.inverted()@W[k]).decompose()
                if k in vorig and vorig[k].dot(rot)<0:rot.negate()
                vorig[k]=rot.copy();pb=A.pose.bones[k];pb.rotation_quaternion=rot;pb.keyframe_insert('rotation_quaternion',frame=i)
                if k in('basis','heup'):pb.location=loc;pb.keyframe_insert('location',frame=i)
        return ac
    def tt(u):
        x=u*4.4;return ez(x/3) if x<3 else 1 if x<3.3 else 1-ez((x-3.3)/1) if x<4.3 else 0
    def squat(kn):
        def g(u):
            t=tt(u);return dict(hz=mix(H0,ENK+B['s']*.93+.015,t),hy=mix(.01,B['t']*.66,t**.9 if t else 0),lean=mix(.02,math.radians(37),t),kijk=.2,st=B['hp']+.055,knie=mix(.14,kn,t),hand=armen(mix(.08,math.radians(84),ez(t)),mix(.10,.0,t),.96),elb=(.5,.4,-.75))
        return g
    actie('squat',66,squat(.22));actie('squatfout',66,squat(-.06))
    actie('hooglaag',48,ski)
    VW=.115*(.8+.2*D)
    def voet(x,y,p=0,rol=0):
        # p = hiel omhoog (draait om de bal van de voet), rol = enkel zijwaarts
        d=V((0,-math.cos(p),-math.sin(p)));v=Matrix.Rotation(rol,3,'Y')@V((0,-math.sin(p),math.cos(p)));b=V((x,y-VW,0));return b-d*VW+v*ENK,d,v
    def heuphand(sd,s_,B,J):return J['heup']+V((sd*(hr+.055),-.015,.085))
    HE=(.75,.75,-.1);BR=B['hp']+.035
    def muur(fout):
        def g(u):
            a=.004*math.sin(2*math.pi*u);d=B['t']*(.50 if fout else .985);hz=ENK+B['s']*(1.10 if fout else 1.0)
            return dict(hz=hz+a*.3,hy=B['t']*.5,lean=.01+a,kijk=0,st=BR,voet=lambda sd:voet(sd*(BR+.02),B['t']*.5-d,.30 if fout else 0),kp=lambda sd:(sd*.12,-1,.25),hand=armen(.42,.36,.95),elb=(1,.15,-.3))
        return g
    actie('muurzit',45,muur(0));actie('muurzitfout',45,muur(1))
    def uitval(kn):
        def g(u):
            t=tt(u);yv=-B['t']*.97;ya=.07+B['s']*.97
            return dict(hz=mix(ENK+LL*.80,.112*D+B['t']*.965,t),hy=mix(.045,.0,t),lean=mix(.03,.07,t),kijk=.2,st=BR,
                voet=lambda sd:voet(sd*BR,yv) if sd<0 else voet(sd*BR,ya+VW,mix(math.radians(40),math.radians(64),t)),
                kp=lambda sd:(sd*mix(.08,kn,t),-1,0) if sd<0 else (0,-1,-1),hand=heuphand,elb=HE)
        return g
    actie('uitval',66,uitval(.08));actie('uitvalfout',66,uitval(-.36))
    def zij(kn):
        def g(u):
            k=-1 if u<.5 else 1;t=tt((u*2)%1);W_=.51*LL
            return dict(hx=k*t*.32*LL,hz=ENK+LL*mix(.885,.60,t),hy=mix(.01,.27*LL,t),lean=mix(.04,math.radians(40),t),kijk=.2,st=W_,voet=lambda sd:voet(sd*W_,0),
                kp=lambda sd:(sd*(mix(.10,kn,t) if sd==k else .05),-1,0),hand=armen(mix(math.radians(38),math.radians(80),t),-.18,.80),elb=(.8,.3,-.6))
        return g
    actie('zijuitval',132,zij(.16));actie('zijuitvalfout',132,zij(-.55))
    def kuit(fout):
        def g(u):
            # vlot omhoog, in 3 tellen zakken
            x=u*4.4;t=ez(x) if x<1 else 1 if x<1.35 else 1-ez((x-1.35)/3) if x<4.35 else 0
            p=t*math.radians(37);ro=.50*t if fout else 0;e=voet(BR,.03,p,ro)[0]
            return dict(hz=e.z+LL*.996,hy=mix(.03,e.y-.02,t),lean=.02,kijk=0,st=BR,voet=lambda sd:voet(sd*BR,.03,p,sd*ro),kp=lambda sd:(sd*.08,-1,0),hand=heuphand,elb=HE)
        return g
    actie('kuit',66,kuit(0));actie('kuitfout',66,kuit(1))
    def rust(u):
        s=math.sin(2*math.pi*u);z=math.sin(8*math.pi*u)*.10
        def hand(sd,p,B,J):
            l=B['a']+B['o']
            if sd<0:return p+V((-.26+z,-.16,.50)).normalized()*l*.86
            return p+V((.30,-.06+.02*s,-.95)).normalized()*l*.96
        return dict(hz=H0-.008*(1+s),hy=.0,lean=.02+.01*s,st=B['hp']+.03,hand=hand,rrol=.03*s,elb=(.8,.3,-.6))
    actie('zwaai',60,rust)
    A.animation_data.action=None
    for pb in A.pose.bones:pb.location=(0,0,0);pb.rotation_quaternion=(1,0,0,0)
    bpy.ops.export_scene.gltf(filepath=uit,export_format='GLB',export_yup=True,export_animations=True,export_animation_mode='ACTIONS',export_attributes=True,export_skins=True,export_apply=False,export_force_sampling=True,export_optimize_animation_size=True,export_def_bones=False,export_texcoords=False,export_rest_position_armature=True,export_frame_range=False)
    return A
if __name__=='__main__':
    for b in (sys.argv[1:] or LIJF):maak(b,f'/home/claude/blend/{b}.glb')

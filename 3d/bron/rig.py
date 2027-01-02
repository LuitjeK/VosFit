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
    if 'up' in q:up=V(q['up']).normalized();rt=V(q['rt']);rt=(rt-up*rt.dot(up)).normalized();J['fw']=rt.cross(up)
    prt=rt if 'up' in q else Matrix.Rotation(q.get('pyaw',0),3,'Z')@V((1,0,0))
    J['up']=up;J['rt']=rt;J['borst']=hip+up*B['r']*.42;J['nek']=hip+up*B['r']
    hl=l*q.get('kijk',.35);J['hup']=(Matrix.Rotation(r*.4,3,'Y')@V((0,-math.sin(hl),math.cos(hl)))).normalized()
    J['hrt']=Matrix.Rotation(q.get('hyaw',0),3,'Z')@V((1,0,0))
    if 'hup' in q:J['hup']=V(q['hup']).normalized()
    if 'hrt' in q:J['hrt']=V(q['hrt'])
    kt=q.get('kant',0);J['vup']=vu=V((math.sin(kt),0,math.cos(kt)))
    for i,sd in enumerate((-1,1)):
        n='RL'[i]
        a=V((sd*q['st'],q.get('voor',0)*(1 if sd*kt>0 else -1),.037*abs(math.sin(kt))))+vu*ENK;h=hip+prt*sd*B['hp'];J['vd'+n]=V((0,-1,0));J['vv'+n]=vu
        if 'voet' in q:a,J['vd'+n],J['vv'+n]=q['voet'](sd)
        if (a-h).length>(B['t']+B['s'])*1.002:print('TEVER',b,q.get('naam'),round((a-h).length/(B['t']+B['s']),3),sd)
        J['dij'+n]=h;J['enk'+n]=a;J['kp'+n]=V(q['kp'](sd)) if 'kp' in q else V((sd*q.get('knie',.10),-1,.0))
        J['knie'+n]=ik(h,a,B['t'],B['s'],J['kp'+n])
        s=hip+up*(B['r']*.89)+rt*sd*B['sch'];J['sch'+n]=s
        hv=q['hand'](sd,s,B,J);J['ep'+n]=ep=V(q.get('elb',(.35,.6,-.7)));ep=Z@V((sd*ep.x,ep.y,ep.z))   # ellebogen draaien met de romp mee
        if 'ep' in q:ep=V(q['ep'](sd))
        J['ep'+n]=ep;J['hr'+n]=q['handrol'](sd) if 'handrol' in q else 0
        d=hv-s;m=(B['a']+B['o'])*.985
        if d.length>m*1.04:print('ARM',b,q.get('naam'),round(d.length/m,2),sd)
        if d.length>m:hv=s+d.normalized()*m
        J['pols'+n]=hv
        if 'stokpunt' in q:J['pd'+n]=q['stokpunt'](sd,hv)
        J['elb'+n]=ik(s,hv,B['a'],B['o'],ep)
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
    M={k:Matrix.Translation(h)@frame(d,p).to_4x4() for k,(h,d,p) in F.items()}
    for n in 'RL':
        if J.get('hr'+n):
            m=M['hand'+n];t=m.translation.copy();M['hand'+n]=Matrix.Translation(t)@Matrix.Rotation(J['hr'+n],4,J['rt'])@Matrix.Translation(-t)@m
    for n in 'RL':
        if J.get('pd'+n) is not None:
            m=M['hand'+n];t=m.translation.copy();nu_=(m.to_3x3()@POOL[n]).normalized();Q=nu_.rotation_difference(J['pd'+n].normalized());M['hand'+n]=Matrix.Translation(t)@Q.to_matrix().to_4x4()@m.to_3x3().to_4x4()
    return M
POOL={}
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
INFO=dict(muur={},piste={},fout={})
def maak(b,uit):
    MU=INFO['muur'][b]={}
    reset();B=LIJF[b];D=B['d'];J=vorm(b,rustq(b));R=bones(J)
    M={n:mat(h,r,n) for n,h,r in(('jas','#2f6fd6',.7),('broek','#1b2a4a',.8),('huid','#f0c3a0',.55),('haar','#6b4226',.75),('donker','#20283d',.45),('wit','#fffdf8',.75),('wang','#ee9a86',.7),('vacht','#ee6a1f',.8),('oorin','#ffd9c2',.8),('helm','#d8324f',.25),('glas','#8fd3ff',.08),('schoen','#2a2f45',.5),('hand','#f0c3a0',.6),('ski','#ffcf3f',.3),('stok','#c9d2e0',.35),('kraag','#ffffff',.7),('montuur','#20283d',.35),('sproet','#c98a62',.8),('sjaal','#d8324f',.9),('rugzak','#2f6b5a',.8),('accent','#ffffff',.6),('skischoen','#e9edf3',.32),('gesp','#c9d2e0',.25),('zool','#20283d',.6),('oortip','#3a2a2a',.8),('oog','#c9822b',.3),('skirand','#5d6b80',.25),('skilogo','#fdfeff',.4))}
    # skelet
    arm=bpy.data.armatures.new('skelet');A=bpy.data.objects.new('skelet',arm);bpy.context.collection.objects.link(A);bpy.context.view_layer.objects.active=A;bpy.ops.object.mode_set(mode='EDIT')
    for k,p in BOT:
        e=arm.edit_bones.new(k);e.head=(0,0,0);e.tail=(0,.1,0);e.matrix=R[k];e.length=.1
        if p:e.parent=arm.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT');rest={k:arm.bones[k].matrix_local.copy() for k,_ in BOT}
    LL=B['t']+B['s'];ez=lambda x:x*x*(3-2*x);mix=lambda a,c,t:a+(c-a)*t;H0=ENK+LL*.985
    def ski(u,o={}):
        """Basis van alle piste-oefeningen: heup en knieen de bocht in, schouders, handen en heupen evenwijdig aan de helling,
        gewicht op de buitenste ski, schenen naar voren, bovenlijf richting dal. o = wat deze oefening anders doet."""
        T=o.get('T',3.2);AM=1.25*o.get('A',28)/28;w=2*math.pi*u;om=2*math.pi/T;sn,cs=math.sin(w),math.cos(w);t=cs*cs;V_=1.95
        k=min(1.0,max(.42,AM*om*om/4.8));psi=math.atan2(AM*om*cs,V_)*(.92 if o.get('fout')!='slip' else 1.55);arms=o.get('arms','poles')
        hoog={'wave':(.76,.95),'low':(.73,.77),None:(.80,.87)}[o.get('h')];hh=mix(hoog[0],hoog[1],t)
        pl={1:1.0,2:ez(t),0:0.0}[o.get('plow',0)];lean=mix(37,19,t) if o.get('h')=='wave' else 50 if o.get('h')=='low' else mix(34,28,t)
        up_=0;bz=0;bp=0;voorw=0;hl=0
        if o.get('hop'):
            f=((u*2+.17)%1.0)/.34   # sprongetje precies tussen twee bochten
            if f<1:
                # achterkant van de ski's omhoog, punten blijven in de sneeuw: gewicht naar voren over de punten
                h_=math.sin(math.pi*f);bp=-math.radians(17)*h_;hl=.80*(.8+.2*D)*math.sin(-bp);voorw=.17*LL*h_;hh=mix(hh,.80,h_);lean+=9*h_;up_=0
            else:hh=mix(hh,.76,math.exp(-((f-1.15)/.35)**2)*.8)
        if o.get('bump'):bz=.22*t;hh=.95-bz/LL;bp=math.atan(.22*om/V_*-2*cs*sn);lean=mix(26,44,t)
        hx=-sn*.33*LL*k*(1-pl)+sn*.05*LL*pl;kt=math.atan2(hx,hh*LL)*1.08;st0=B['hp']+.05;binnen=-1 if sn>0 else 1
        li=0
        if o.get('lift')==1:li=.11*ss(abs(sn),.50,.78)
        if o.get('lift')==2:li=.16*ss(abs(sn),.06,.34)
        oo=ss(abs(sn),.30,.62) if o.get('lift')==3 else 0;ja_=ss(abs(sn),.28,.66) if o.get('lift')==4 else 0
        dal=.38;hy_=0;py=0;rr=sn*math.radians(2+8*pl)
        if o.get('hop') or o.get('bump'):dal=.90;py=-psi*.55
        if arms=='plant':
            # korte bochten: romp, bekken en hoofd blijven naar het dal, de benen draaien en kanten eronder als een slinger.
            # Meeste kant na de vallijn, stok prikken, dan even strekken en omkanten.
            dal=1.0;py=-psi*.72;la=w-.40;hh=mix(.755,.865,.5+.5*math.cos(2*(w-.75)));dx=-min(AM*.90,.50*LL)*math.sin(la)
            hx=dx*math.cos(psi);hy_=-dx*math.sin(psi);kt=math.atan2(hx,hh*LL)*1.12;binnen=-1 if math.sin(la)>0 else 1;rr=math.sin(la)*math.radians(3);lean=33
        hz=ENK+LL*hh+hl;hy_-=voorw
        def voet_(sd):
            x=sd*(st0+.135*pl+kbreed);ga=.255*pl;
            if fo=='smal':x=sd*(st0+.03);ga=.07
            if fo=='slip':ga=-.0
            y=(-.045*(LL/.86)*min(1,abs(sn)*1.6)*(1 if sd==binnen else -1))*(1-pl)
            if o.get('shuf'):y=sd*.14*(LL/.86)*math.sin(4*w)
            rol=mix(kt,math.atan2(hx+sd*B['hp']-x,hz-hl-ENK)*1.15,pl);v=V((math.sin(rol),0,math.cos(rol)));d=V((-sd*math.sin(ga),-math.cos(ga)*math.cos(bp),math.sin(bp)))
            extra=0
            if sd==binnen and oo:p_=math.radians(17)*oo;d=V((0,-math.cos(p_),-math.sin(p_)));extra=.80*(.8+.2*D)*math.sin(p_)
            if sd==binnen and ja_:
                f_=math.radians(38)*ja_;d=V((-binnen*math.sin(f_),-math.cos(f_),.10*ja_));extra=.17*ja_;y-=.13*(LL/.86)*ja_;v=(v+(V((0,0,1))-v)*ja_*.7)
            if o.get('stap'):extra=.075*max(0,math.sin(2*math.pi*o['stap']*u+(0 if sd>0 else math.pi)))
            d.normalize();v=(v-d*v.dot(d)).normalized();e=V((x,y,.037*abs(math.sin(rol))))+v*ENK
            if sd==binnen:e.z+=li
            e.z+=hl+extra
            return e,d,v
        if o.get('lift')==4:dal=.8;py=-psi*.4
        if o.get('dal') is not None:dal=o['dal']
        fo=o.get('fout');va=.12;inz=binnen;sterkte=min(1,abs(hx)/(.12*LL))
        L_u=.5+.36*min(1,abs(sn)*1.25)*(1 if not pl else .62);L_u=max(L_u,mix(L_u,1,min(1,max(li/.10,oo,ja_)))) ;kbreed=0;kijk_=.25;armz=0;armb=0
        if o.get('stap'):L_u=mix(L_u,.5+.5*(1 if math.sin(2*math.pi*o['stap']*u+(0 if binnen<0 else math.pi))>0 else -1),.6)
        if fo=='achter':hy_+=.21*LL;lean=6;armz=.18;armb=-.25;va=-.85
        if fo=='binnen':rr=inz*math.radians(21)*sterkte;L_u=1-L_u*.92;hx*=1.06
        if fo=='mee':dal=-.42;py=psi*.12;rr=-inz*math.radians(-6)*sterkte
        if fo=='stijf':hh=.935;lean=9;hz=ENK+LL*hh+hl;va=-.25
        if fo=='kijk':lean=47;kijk_=1.75;va=.35
        if fo=='wijd':kbreed=.115
        if fo=='armen':armz=.24;armb=-.42;va=-.35
        if fo=='slip':pass
        # vliegtuig: schouders en vleugels gelijk met de berg; bij de fout hangen ze als een echt vliegtuig de bocht in
        if arms=='wings' and fo!='binnen':rr=inz*math.radians(10)*sterkte if fo=='scheef' else 0
        def plantk(sd):
            q=cs*(-sd);return ss(q,.55,.92) if arms=='plant' else ss(q,.72,.96)*.85 if o.get('prik') and fo not in('achter','armen') else 0   # stok aan de binnenkant van de nieuwe bocht
        def hand(sd,s,B,J):
            l=B['a']+B['o'];rt=J['rt'];fw=J['fw'];Z=V((0,0,1))
            if arms=='wings':return s+rt*sd*l*.93+Z*(sd*sn*(.28 if fo=='scheef' else 0)*l)+fw*.08
            if arms=='sleep':q_=s+rt*sd*l*.55+fw*l*.42;q_.z=s.z-l*.60;return q_
            if fo=='armen':return s+rt*sd*l*.34-fw*l*.22-Z*l*.86
            if arms=='tray':return s+fw*l*.70-Z*l*.42-rt*sd*(B['sch']-.11)
            if arms=='knees':n='L' if sd>0 else 'R';return J['knie'+n]+V((sd*.015,-.035,.085*D))
            p=s+rt*sd*l*.40+fw*l*(.55+armb)-Z*l*(.56+armz);g=plantk(sd);return p+(s+rt*sd*l*.22+fw*l*.80-Z*l*.40-p)*g
        ex_={}
        if arms=='sleep':ex_['stokpunt']=lambda sd,hv:V((sd*.80,.60,0)).normalized()*math.sqrt(max(.01,SLn**2-(hv.z)**2))+V((0,0,-hv.z-.004))
        return dict(**ex_,basis=Matrix.Translation((AM*sn,0,.008+bz+up_))@Matrix.Rotation(psi,4,'Z'),hz=hz,hx=hx,hy=LL*mix(.135,.03,max(0,min(1,(hh-.76)/.19)))+(.05*LL if o.get('h')=='low' else 0)+hy_,lean=math.radians(lean),pyaw=py,
            druk=(L_u if (-inz)>0 else 1-L_u,0 if hl>.05 else 1,va),rrol=rr,ryaw=-psi*dal,hyaw=-psi*max(dal,.45),kijk=kijk_,st=st0,voet=voet_,kp=lambda sd:(sd*.05-math.sin(kt)*0,-1,0),hand=hand,elb=(.75,.45,-.45),handrol=lambda sd:plantk(sd)*math.radians(-40))
    q0=ski(.125,dict(h='wave'));q0.pop('basis');q0.pop('handrol');W0=bones(vorm(b,q0))
    for n_,sd_ in(('R',-1),('L',1)):POOL[n_]=(W0['hand'+n_].to_3x3().inverted()@V((sd_*.16,.66,-.73)).normalized())
    SLn=(W0['handR'].translation.z+.02)/.70
    huid=[];vast=[]
    # broek
    L=[]
    for n in 'RL':
        L+=caps(J['dij'+n],J['knie'+n],.083*D+.006,.064*D)+caps(J['knie'+n],J['enk'+n]+V((0,0,.02)),.064*D,.052*D)
    hr=.108*D+(.012 if b in('vrouw','meisje') else 0)
    br=tri(fuse(L+[ball(J['heup']+V((0,.008,-.005)),hr,(1.12,.95,.85))],M['broek'],.011,8),3000);br.name='broek'
    plat(br)
    def strook(o,punten,richt,br_,m,n=60,op=.0035):
        """platte strook over het oppervlak: raakt o vanuit richting richt"""
        dg=bpy.context.evaluated_depsgraph_get();vs=[]
        for p in punten:
            ok,loc,no,_=o.ray_cast(V(p)-V(richt)*.6,V(richt),distance=1.2)
            if ok:vs.append((loc,no))
        if len(vs)<3:return None
        me=bpy.data.meshes.new('strook');bm=bmesh.new();rijen=[]
        for i,(p,no) in enumerate(vs):
            a_=vs[max(0,i-1)][0];b_=vs[min(len(vs)-1,i+1)][0];zij=(b_-a_).cross(no).normalized();rijen.append([bm.verts.new(p+no*op-zij*br_),bm.verts.new(p+no*(op+.002)),bm.verts.new(p+no*op+zij*br_)])
        for a_,b_ in zip(rijen,rijen[1:]):
            for i in(0,1):bm.faces.new((a_[i],b_[i],b_[i+1],a_[i+1]))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();ob=bpy.data.objects.new('strook',me);bpy.context.collection.objects.link(ob);me.materials.append(m)
        nn=sum((f_.normal for f_ in me.polygons),V((0,0,0)))
        if nn.dot(V(richt))>0:
            me.flip_normals()
        for f_ in me.polygons:f_.use_smooth=True
        return ob
    ZS=[]
    for n,sd in(('R',-1),('L',1)):
        h_,k_,e_=J['dij'+n],J['knie'+n],J['enk'+n];pt=[h_+(k_-h_)*t_ for t_ in [i/9 for i in range(1,9)]]+[k_+(e_-k_)*t_ for t_ in [i/9 for i in range(0,8)]]
        q=strook(br,pt,(-sd,0,0),.0085*D+.002,M['accent'])
        if q:ZS.append(q)
    br=join([br]+ZS,'broek')
    weeg(br,J,[('heup',J['heup']+V((0,0,.10)),J['heup']+V((0,0,.03)))]+[x for n in 'RL' for x in(('dij'+n,J['dij'+n]-V((0,0,.02)),J['knie'+n]),('scheen'+n,J['knie'+n],J['enk'+n]))],True,4)
    # spiermasker: voorkant bovenbeen en billen
    ss=lambda x,a,c:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(c-a))))
    at=br.data.attributes.new('_SPIER','FLOAT_COLOR','POINT');he=br.data.attributes.new('_HEUP','FLOAT','POINT')  # voorkant bovenbeen, billen, achterkant bovenbeen, kuit
    for v in br.data.vertices:
        n='L' if v.co.x>0 else 'R';sx=1 if v.co.x>0 else -1;h,k,e=J['dij'+n],J['knie'+n],J['enk'+n];u=(h.z-v.co.z)/(h.z-k.z);w=(k.z-v.co.z)/(k.z-e.z);ny=v.normal.y
        at.data[v.index].color=(ss(u,.02,.22)*(1-ss(u,.78,.98))*ss(-ny,.0,.55),(1-ss(abs(u-.02),.12,.36))*ss(ny,.05,.5),ss(u,.12,.30)*(1-ss(u,.80,.98))*ss(ny,.0,.5),ss(w,.03,.22)*(1-ss(w,.50,.78))*ss(ny,-.1,.5))
        he.data[v.index].value=(1-ss(abs(u-.0),.16,.40))*ss(v.normal.x*sx,.25,.8)
    huid.append(br)
    # jas
    up=J['up'];h=J['heup'];nk=J['nek'];T=caps(h+up*.05,h+up*B['r']*.40,hr*.98,B['ta'])+caps(h+up*B['r']*.40,h+up*B['r']*.74,B['ta'],B['bo'])
    for o in T:o.scale.y*=1.0
    T+=[ball(h+up*B['r']*.86,B['sch']*.62,(1.5,.95,.72))]
    for n in 'RL':T+=caps(J['sch'+n],J['elb'+n],.060*D+.004,.050*D)+caps(J['elb'+n],J['pols'+n],.050*D,.043*D)
    ja=tri(fuse(T,M['jas'],.0105,8),3600);ja.name='jas'
    plat(ja)
    ZS=[strook(ja,[h+up*B['r']*t_ for t_ in [.02+.9*i/22 for i in range(23)]],(0,1,0),.0055,M['accent'])]
    for sd in(-1,1):
        ZS.append(strook(ja,[h+up*B['r']*(.70+.10*i/9)+V((sd*B['bo']*(.12+.62*i/9),0,0)) for i in range(10)],(0,1,0),.0095*D+.002,M['accent']))
        ZS.append(strook(ja,[h+up*B['r']*(.17+.07*i/6)+V((sd*(hr*.42+hr*.36*i/6),0,0)) for i in range(7)],(0,1,0),.0035,M['donker']))
        n='L' if sd>0 else 'R';a_,b_,c_=J['sch'+n],J['elb'+n],J['pols'+n];zr=(b_-a_).normalized().cross(V((0,1,0))).normalized()*sd;zr=zr if zr.z>0 else -zr
        ZS.append(strook(ja,[a_+(b_-a_)*(.12+.8*i/8) for i in range(9)]+[b_+(c_-b_)*(.1+.75*i/7) for i in range(8)],tuple(-zr),.0075*D+.002,M['accent']))
    ja=join([ja]+[z_ for z_ in ZS if z_],'jas')
    weeg(ja,J,[('heup',h-V((0,0,.05)),h+up*B['r']*.22),('borst',h+up*B['r']*.48,nk-up*.06)]+[x for n in 'RL' for x in(('arm'+n,J['sch'+n]+(J['elb'+n]-J['sch'+n])*.12,J['elb'+n]),('onder'+n,J['elb'+n],J['pols'+n]))],True,4)
    ro=ja.data.attributes.new('_ROMP','FLOAT_COLOR','POINT')  # buik, schuine buik, schouders
    for v in ja.data.vertices:
        z=(v.co.z-J['heup'].z)/B['r'];y,x=v.normal.y,abs(v.normal.x);bij=1-ss(abs(v.co.x),B['bo'],B['bo']+.05);bu=ss(z,.02,.14)*(1-ss(z,.58,.72))*bij
        ro.data[v.index].color=(bu*ss(-y,.15,.6),bu*ss(x,.35,.8),ss(z,.72,.82)*ss(abs(v.co.x),B['sch']*.75,B['sch'])*(1-ss(abs(v.co.x),B['sch']+.08,B['sch']+.14)),0)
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
        sc_=.8+.2*D;sh_=fuse(caps(a+V((0,.035,-.010)),a+V((0,.035,-.040)),.056*sc_,.054*sc_)+caps(a+V((0,.03,-.035)),a+V((0,-.105*sc_,-.052)),.054*sc_,.043*sc_)+caps(a+V((0,-.02,-.02)),a+V((0,-.09*sc_,-.045)),.048*sc_,.038*sc_),M['skischoen'],.0075,3)
        for v in sh_.data.vertices:v.co.z=max(v.co.z,-sh_.location.z+.014)
        dl=[tri(sh_,900)]
        bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=(.074*sc_,.255*sc_,.016);o.location=(a.x,-.036*sc_,.012);o.data.materials.append(M['zool']);dl.append(o)
        for y_,z_ in((-.045,.062),(-.082,.049)):
            bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=(.080*sc_,.013,.010);o.location=(a.x+sd*.006,y_*sc_,z_*sc_+.012);o.data.materials.append(M['gesp']);dl.append(o)
        vastmaak(join(dl,'skischoen'+n),'voet'+n)
        kd=(J['knie'+n]-a).normalized();a0=a+V((0,.004,-.01));b0=a+kd*(.185*sc_)
        sc2=[tri(fuse(caps(a0,b0,.058*sc_,.064*sc_)+caps(b0-kd*.03+V((0,-.012,0)),b0+kd*.028+V((0,-.012,0)),.060*sc_,.050*sc_),M['skischoen'],.0085,3),900)]
        for t_ in(.42,.80):
            p_=a0+(b0-a0)*t_
            for q_ in range(1):
                bpy.ops.mesh.primitive_torus_add(major_radius=.0625*sc_,minor_radius=.0062,major_segments=28,minor_segments=6,location=p_);o=bpy.context.object;o.rotation_mode='QUATERNION';o.rotation_quaternion=kd.to_track_quat('Z','Y');o.data.materials.append(M['gesp']);sc2.append(o)
        o=tri(fuse([cone(b0+kd*.012,b0+kd*.045,.063*sc_,.066*sc_)],M['zool'],None),200);sc2.append(o)
        vastmaak(join(sc2,'schacht'+n),'scheen'+n)
        d=(J['pols'+n]-J['elb'+n]).normalized();c=J['pols'+n]+d*.045
        pol=J['ep'+n].normalized();ha=[ball(c,.050*w,(.9,1,1.05))]+caps(c+V((-sd*.02,-.035,.0)),c+V((-sd*.03,-.055,-.02)),.019,.016)
        vastmaak(tri(fuse(ha,M['hand'],.006,3),420),'hand'+n,'hand'+n)
        # ski: getailleerd, opgebogen punt, staalkant, binding
        me=bpy.data.meshes.new('ski');bm=bmesh.new();N_=26;rij_=[]
        for i in range(N_+1):
            t_=i/N_;y_=(.64-1.47*t_)*w;hb=.0335+.0105*(2*t_-.96)**2 if t_<.93 else .0;hb=(.0335+.0125*abs(2*t_-.98)**2)
            if t_>.90:hb*=math.sqrt(max(.0,1-((t_-.90)/.10)**2))*.98+.02
            if t_<.03:hb*=.80+.2*(t_/.03)
            z_=.085*max(0,(t_-.84)/.16)**1.8+.016*max(0,(.05-t_)/.05)**2;dk=.0125 if t_<.86 else .0075
            rij_.append([bm.verts.new((a.x-hb,y_,z_)),bm.verts.new((a.x-hb*.86,y_,z_+dk)),bm.verts.new((a.x-hb*.30,y_,z_+dk+.0008)),bm.verts.new((a.x+hb*.30,y_,z_+dk+.0008)),bm.verts.new((a.x+hb*.86,y_,z_+dk)),bm.verts.new((a.x+hb,y_,z_))])
        for i,(p_,q_) in enumerate(zip(rij_,rij_[1:])):
            for k_ in range(6):
                f_=bm.faces.new((p_[k_],p_[(k_+1)%6],q_[(k_+1)%6],q_[k_]));f_.material_index=1 if k_ in(0,4,5) else 2 if k_==2 and (4<i<9 or 17<i<23) else 0
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();o=bpy.data.objects.new('ski',me);bpy.context.collection.objects.link(o)
        for m_ in('ski','skirand','skilogo'):me.materials.append(M[m_])
        sk=[o]
        for y_,l_,h__ in((-.155,.060,.030),(.112,.075,.036)):
            bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=(.050,l_*w,h__);o.location=(a.x,y_*w,.013+h__/2);bv=o.modifiers.new('b','BEVEL');bv.width=.007;bv.segments=2;bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier='b');o.data.materials.append(M['donker']);sk.append(o)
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
        vo+=[P([ball(f(sd*.405,-.86,.10),H*.185,(.92,.50,1.18))],M['wit'],320),P([ball(f(sd*.392,-.925,.09),H*.140,(.92,.40,1.12))],M['oog'],240),P([ball(f(sd*.385,-.962,.09),H*.098,(.92,.36,1.15))],M['donker'],200),P([ball(f(sd*.385+.045,-1.005,.145),H*.034)],M['wit'],50),P([ball(f(sd*.415,-.845,.265),H*.185,(1.10,.56,.42))],M['vacht'],200),P([cone(f(sd*.80,-.10,-.28),f(sd*1.30,-.02,-.50),H*.24,H*.02)],M['vacht'],120),P([cone(f(sd*.78,-.22,-.48),f(sd*1.16,-.12,-.74),H*.20,H*.02)],M['wit'],120)]
    vo.append(lach(lambda x,z:-1.17+abs(x)*1.0,-.40,.17,.022,M['donker']))
    vastmaak(join(vo,'hoofd_vos'),'hoofd')
    for nm,g in(('oren',1),('oren_groot',1.45)):
        o=[]
        for sd in(-1,1):
            t=f(sd*(.60+.25*g),.02,.52+.92*g)
            o.append(P(caps(f(sd*.56,.05,.50),t,H*.37*(.8+.2*g),H*.05),M['vacht'],500,H*.05))
            o.append(P([cone(t+(f(sd*.56,.05,.50)-t)*.30,t+(t-f(sd*.56,.05,.50))*.045,H*.150*(.8+.2*g),H*.045)],M['oortip'],160))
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
    vt_=[P(caps(f(x_,-.55,1.02-.10*abs(x_)),f(x_,.12,1.17-.12*abs(x_)),H*.045,H*.045),M['donker'],80) for x_ in(-.34,0,.34)]
    gl=vt_+[P([ball(f(0,-.97,.50),H*.36,(1.9,.6,.82))],M['donker'],400),P([ball(f(0,-1.07,.50),H*.30,(1.9,.6,.75))],M['glas'],400)]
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
    FOUT=dict(ploeg=('achter','smal'),vliegtuig=('scheef','binnen'),parallel=('wijd','binnen'),hooglaag=('stijf','achter'),knieen=('achter','kijk'),dienblad=('mee','armen'),ooievaar=('binnen','achter'),stokinzet=('mee','achter'),schuifelen=('achter','stijf'),eenski=('binnen','mee'),sprongen=('achter','stijf'),bulten=('stijf','achter'),bergski=('binnen','stijf'),zijslip=('binnen','mee'),blad=('stijf','kijk'),slingers=('mee','stijf'),hockeystop=('mee','binnen'),stapjes=('achter','stijf'),slepen=('binnen','armen'),treinsporen=('slip','wijd'),helikopter=('achter','stijf'),draaislip=('mee','binnen'),bergop=('mee','achter'),javelin=('binnen','mee'))
    DR={}
    def actie(naam,n,fn):
        DR[naam]=[]
        ac=bpy.data.actions.new(naam);ac.use_fake_user=True;A.animation_data.action=ac;vorig={}
        for i in range(n+1):
            q=fn(i/n);q['naam']=naam
            if 'druk' in q:DR[naam].append([round(x_,2) for x_ in q['druk']])
            W=bones(vorm(b,q));ba=q.get('basis',Matrix.Identity(4));W={k:ba@m for k,m in W.items()}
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
    SKI_=dict(hooglaag=dict(T=3.2,A=28,h='wave',prik=1),ploeg=dict(T=3.6,A=16,plow=1),vliegtuig=dict(T=3.4,A=18,plow=1,arms='wings'),parallel=dict(T=3.6,A=18,plow=2),
        knieen=dict(T=3.2,A=26,h='low',arms='knees'),dienblad=dict(T=3.0,A=26,arms='tray'),stokinzet=dict(T=1.4,A=11,arms='plant'),schuifelen=dict(T=3.2,A=24,shuf=1),
        eenski=dict(T=3.4,A=28,lift=2),sprongen=dict(T=1.8,A=14,hop=1),bulten=dict(T=1.6,A=12,bump=1),
        ooievaar=dict(T=3.2,A=26,lift=3),javelin=dict(T=3.6,A=28,lift=4),stapjes=dict(T=4.8,A=30,stap=12),slepen=dict(T=3.4,A=26,arms='sleep'),treinsporen=dict(T=4.8,A=24,dal=.12))
    for nm,o in SKI_.items():
        n=round(o['T']*15);actie(nm,n,lambda u,o=o:ski(u,o));INFO['piste'][nm]=dict(T=n/15,A=1.25*o['A']/28,stok=o.get('arms','poles') in('poles','plant','sleep'),bult=.22 if o.get('bump') else 0,druk=DR[nm])
        for fk in FOUT[nm]:actie(nm+'_'+fk,n,lambda u,o=dict(o,fout=fk):ski(u,o));INFO['fout'][nm+'_'+fk]=DR[nm+'_'+fk]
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
    MU['muurzit']=-(B['t']*.5+B['bo']+.014)
    X=V((1,0,0));Z=V((0,0,1));AL=B['a']+B['o'];W3=lambda x,y,z:V((x,y,z))
    draai=lambda be:(V((0,-math.cos(be),-math.sin(be))),V((0,-math.sin(be),math.cos(be))))   # voetstand als het hele been om de heup draait
    zijw=lambda sd,s_,k=.95:s_+V((sd,.10,.02)).normalized()*AL*k
    # 1 marcheren
    def march(u):
        def lift(sd):x=(u+(0 if sd<0 else .5))%1;return math.sin(math.pi*x/.5) if x<.5 else 0
        hz=H0-.004
        def vt(sd):
            h=lift(sd);th=math.radians(82)*h;sh_=math.radians(8)*h;hp_=V((sd*B['hp'],.01,hz));e=hp_+V((0,-math.sin(th),-math.cos(th)))*B['t']*.992+V((0,math.sin(sh_),-math.cos(sh_)))*B['s']*.992
            d,v=draai(.35*h);g=voet(sd*BR,0)[0];return (g+(e-g)*min(1,h*1.6) if h<.625 else e),d,v
        return dict(hz=hz,hy=.01,lean=.03,kijk=0,st=BR,voet=vt,kp=lambda sd:(0,-1,.2),hand=lambda sd,s_,B_,J_:s_+V((sd*.10,-math.sin(.15+.95*(lift(-sd)-lift(sd)*.7)),-math.cos(.15+.95*(lift(-sd)-lift(sd)*.7)))).normalized()*AL*.82,elb=(.25,.9,-.3))
    actie('marcheren',21,march)
    # 2 armcirkels: eerst naar voren, dan naar achteren
    def armc(u):
        al=(4*math.pi*u*2 if u<.5 else 4*math.pi*(1-u)*2)
        return dict(hz=H0,hy=.01,lean=.02,kijk=0,st=BR,hand=lambda sd,s_,B_,J_:s_+V((sd*.30,-math.sin(al),-math.cos(al))).normalized()*AL*.97,ep=lambda sd:(sd,.02,.0))
    actie('armcirkels',150,armc)
    # 3 heupcirkels, twee rondjes elke kant op
    def heupc(u):
        ph=2*math.pi*(1-math.cos(2*math.pi*u));x,y=.075*D*math.cos(ph),.060*D*math.sin(ph)
        return dict(hz=ENK+LL*.955,hx=x,hy=y,lean=y*1.6,rrol=-x*1.9,kijk=.1,st=B['hp']+.10,hand=heuphand,elb=HE)
    actie('heupcirkels',120,heupc)
    # 4 lichte squats
    def licht(u):
        t=tt(u);return dict(hz=mix(H0,ENK+LL*.84,t),hy=mix(.01,B['t']*.36,t),lean=mix(.02,math.radians(20),t),kijk=.2,st=B['hp']+.055,knie=.18,hand=armen(mix(.08,math.radians(62),t),mix(.10,.0,t),.96),elb=(.5,.4,-.75))
    actie('lichtsquat',66,licht)
    # 5 zijstappen, om en om
    def zijst(u):
        k=-1 if u<.5 else 1;x=(u*2)%1;p=ez(min(1,x/.36)) if x<.5 else 1-ez(min(1,(x-.5)/.36));op=math.sin(math.pi*min(1,x/.36)) if x<.36 else math.sin(math.pi*(x-.5)/.36) if .5<x<.86 else 0;W_=.40*LL
        return dict(hz=ENK+LL*mix(.975,.93,p)-.012*op,hx=k*p*W_*.5,hy=.02,lean=.06,kijk=0,st=BR,voet=lambda sd:(voet(sd*BR+(k*W_*p if sd==k else 0),0)[0]+V((0,0,.05*op if sd==k else 0)),*voet(0,0)[1:]),
            hand=lambda sd,s_,B_,J_:s_+V((sd*(.25+.75*p),-.35,-1+.75*p)).normalized()*AL*.88,elb=(.7,.5,-.5))
    actie('zijstappen',48,zijst)
    # 6 vliegtuigje: standbeen rechts
    def vlieg(fout):
        def g(u):
            t=tt(u);le=mix(.04,math.radians(98 if fout else 78),t);be=mix(.05,math.radians(34 if fout else 80),t);hx=-B['hp']*.55*t;kn=.975 if not fout else mix(.975,.93,t)
            def vt(sd):
                if sd<0:return voet(-B['hp'],0)
                hp_=V((hx+B['hp'],.035*t,ENK+LL*kn));gr=voet(BR,0)[0];e=hp_+V((0,math.sin(be),-math.cos(be)))*LL*.985;f=min(1,t*6);d,v=draai(be+.25*t);return gr+(e-gr)*ez(f),d,v
            q_=dict(hz=ENK+LL*kn,hx=hx,hy=.035*t,lean=le,kijk=.80,st=BR,voet=vt,kp=lambda sd:(.0,-1,0) if sd<0 else (0,-math.cos(be),-math.sin(be)),hand=lambda sd,s_,B_,J_:s_+(V((sd*.10,0,-1))*(1-t)+(J_['rt']*sd-J_['up']*.25)*t).normalized()*AL*.96,elb=(.3,.7,-.4))
            if fout:q_['prt_rol']=.5*t
            return q_
        return g
    actie('vliegtuigje',66,vlieg(0));actie('vliegtuigjefout',66,vlieg(1))
    # 7 bruggetje op een been: rechtervoet op de grond, linkerbeen gestrekt
    def brug(fout):
        zs=B['bo']*.93+.012;zl=hr*.92+.012;R_=B['r']*.89;ky=-.30*LL
        def g(u):
            t=tt(u)*(.30 if fout else 1);kz=ENK+B['s']*.93;zh=mix(zl,zs+(kz-zs)*R_/(R_+B['t']*.92),t);si=(zs-zh)/R_;up_=V((0,math.sqrt(1-si*si),si));y0=.10;hy=y0-(up_.y-1)*-R_
            hp_=V((0,y0+R_-up_.y*R_,zh));an=math.radians(mix(52,40,t));l=V((0,-math.cos(an),math.sin(an)));d=V((0,math.sin(an),math.cos(an)))
            return dict(hz=zh,hy=hp_.y,lean=0,up=up_,rt=X,hup=(0,.95,.30),hrt=X,st=BR,voet=lambda sd:voet(sd*BR,hp_.y*0+y0-.44*LL) if sd<0 else (hp_+X*B['hp']+l*LL*.985,d,-l),kp=lambda sd:(0,-.35,1) if sd<0 else d,
                hand=lambda sd,s_,B_,J_:V((s_.x+sd*.13,s_.y-AL*.93,.055)),ep=lambda sd:(sd,0,.05))
        return g
    actie('bruggetje',66,brug(0));actie('bruggetjefout',66,brug(1))
    # 8 been zijwaarts heffen: ligt op rechterzij, linkerbeen omhoog
    F_=V((-1,0,0))
    def beenz(fout):
        def g(u):
            t=tt(u);zh=B['hp']+.083*D+.012;up_=V((0,.985,.17)).normalized();hp_=V((0,.05,zh));an=math.radians(mix(3,36,t));l1=V((0,-1,-(zh-B['hp']-.062*D)/LL)).normalized()
            l2=V((-.35*t if fout else 0,-math.cos(an),math.sin(an))).normalized();df=(F_ if not fout else V((-.45,.35,.85)));df=(df-l2*df.dot(l2)).normalized()
            return dict(hz=zh,hy=.05,lean=0,up=up_,rt=Z,hup=(0,.88,.48),hrt=Z,st=BR,voet=lambda sd:(hp_+J0(sd,up_)+(l1 if sd<0 else l2)*LL*.985,F_ if sd<0 else df,-(l1 if sd<0 else l2)),kp=lambda sd:F_ if sd<0 else df,
                hand=lambda sd,s_,B_,J_:(J_['nek']+J_['hup']*.13+V((-.03,.0,-.10))) if sd<0 else V((-.26*D,s_.y-.17*D,.055)),ep=lambda sd:(-.15,1,-.35) if sd<0 else (-.3,.1,1))
        return g
    def J0(sd,up_):
        rt_=(Z-up_*Z.dot(up_)).normalized();return rt_*sd*B['hp']
    actie('beenzij',66,beenz(0));actie('beenzijfout',66,beenz(1))
    # 9 plank
    zel=B['a']+.050*D+.012
    def plank(fout):
        az_=.95*VW+.30*ENK;R_=B['r']*.89;G=R_+LL*.985;fi=math.asin((zel-az_)/G);ys=-.5*G*math.cos(fi)+.13*(LL/.86)
        def g(u):
            a=.004*math.sin(2*math.pi*u);S_=V((0,ys,zel));E_=V((0,ys+G*math.cos(fi),az_));m=S_+(E_-S_)*(R_/G);m.z+=a-(.135*(LL/.86) if fout else 0);up_=(S_-m).normalized();l=(E_-m).normalized();hp_=S_-up_*R_
            d=V((0,-.30,-.95)).normalized();v=V((0,-.95,.30)).normalized();fr=V((0,l.z,-l.y))
            return dict(hz=hp_.z,hy=hp_.y,lean=0,up=up_,rt=X,hup=(0,-1,.02 if not fout else -.35),hrt=X,st=BR,voet=lambda sd:(V((sd*B['hp'],E_.y,E_.z)),d,v),kp=lambda sd:fr,hand=lambda sd,s_,B_,J_:s_+V((-sd*.05,-B['o'],-B['a'])),ep=lambda sd:(sd*.1,1,-1))
        return g
    actie('plank',45,plank(0));actie('plankfout',45,plank(1))
    # 10 zijplank op rechterelleboog
    def zijp(fout):
        R_=B['r']*.89;G=R_+LL*.985;fi=.3
        for _ in range(30):
            zc=zel+math.cos(fi)*B['sch'];zv=.058*D+math.cos(fi)*B['hp'];fi=math.asin((zc-zv)/G)
        yc=.5*G*math.cos(fi)-.10*(LL/.86)
        def g(u):
            a=.004*math.sin(2*math.pi*u);S_=V((0,yc,zc));E_=V((0,yc-G*math.cos(fi),zv));m=S_+(E_-S_)*(R_/G);m.z+=a-(.17*(LL/.86) if fout else 0);up_=(S_-m).normalized();l=(E_-m).normalized();hp_=S_-up_*R_;rt_=(Z-up_*Z.dot(up_)).normalized();lr=(Z-l*Z.dot(l)).normalized()
            return dict(hz=hp_.z,hy=hp_.y,lean=0,up=up_,rt=rt_,hup=(0,up_.y,up_.z+.05),hrt=rt_,st=BR,voet=lambda sd:(E_+lr*sd*B['hp']*.98,F_,-l),kp=lambda sd:F_,hand=lambda sd,s_,B_,J_:s_+(V((-B['o'],0,-B['a'])) if sd<0 else V((0,-.05,1)).normalized()*AL*.97),ep=lambda sd:(1,0,-1) if sd<0 else (1,.2,0))
        return g
    actie('zijplank',45,zijp(0));actie('zijplankfout',45,zijp(1))
    # 11 op een been: staat op rechts
    def bal(fout):
        def g(u):
            w=2*math.pi*u;a=math.sin(w);hx=-B['hp']*.62+.006*a+(.05 if fout else 0);hz=ENK+LL*(.955 if fout else .978)
            th=math.radians(48+2*a);hp_=V((hx+B['hp'],.01,hz));e=hp_+V((0,-math.sin(th),-math.cos(th)))*B['t']*.99+V((0,math.sin(.30),-math.cos(.30)))*B['s']*.99;d,v=draai(.30)
            return dict(hz=hz,hx=hx,hy=.01,lean=.02,rrol=.02*a-(.20 if fout else 0),kijk=0,st=BR,voet=lambda sd:voet(-B['hp'],0) if sd<0 else (e,d,v),kp=lambda sd:(.42 if fout else 0,-1,0) if sd<0 else (0,-1,.2),hand=lambda sd,s_,B_,J_:s_+(J_['rt']*sd+V((0,-.12,.05+sd*.05*a))).normalized()*AL*.95,elb=(.2,.6,-.7))
        return g
    actie('eenbeen',60,bal(0));actie('eenbeenfout',60,bal(1))
    # 12 schaatssprongen: naar links, naar rechts
    def schaats(fout):
        def g(u):
            x=u*2;k=-1 if x<1 else 1;y=x%1;f=min(1,y/.42);p=ez(f);g_=k*(2*p-1)   # -1 = op rechterbeen, 1 = op linkerbeen
            vl=math.sin(math.pi*f) if f<1 else 0;W_=.42*LL;land=math.exp(-((y-.52)/.13)**2) if y>.3 else 0;hz=ENK+LL*(mix(.80,.92,vl)-.08*land)+.11*vl
            def vt(sd):
                op=(1+sd*g_)/2      # 1 = dit is het standbeen
                gr=voet(sd*W_*1.0,0)[0]+V((0,0,.13*vl));vr=V((g_*W_*.42+sd*B['hp']*.2-0*sd,.36*LL,ENK+.24*LL+.05*vl));d,v=draai(mix(.95,0,ez(op)));return vr+(gr-vr)*ez(op),d,v
            return dict(hz=hz,hx=g_*W_*.86,hy=.10*LL,lean=math.radians(30+8*land),rrol=g_*.05,kijk=.2,st=BR,voet=vt,kp=lambda sd:(-sd*.45*ez(max(0,sd*g_)) if fout else 0,-1,0),
                hand=lambda sd,s_,B_,J_:s_+V((sd*.28-g_*.25,-.60*sd*g_-.15,-.72)).normalized()*AL*.80,elb=(.4,.8,-.3))
        return g
    actie('schaats',48,schaats(0));actie('schaatsfout',48,schaats(1))
    # 13 knie naar de muur: rechts voor
    MU['kniemuur']=VW+.045+.085*(LL/.86)
    def kniem(fout):
        def g(u):
            t=tt(u);ps=math.radians(mix(6,24,t));te=math.radians(mix(26,30,t));p=.34*t if fout else 0;a_=voet(-B['hp'],0,p)[0];kn=a_+V((0,-math.sin(ps),math.cos(ps)))*B['s'];hp_=kn+V((0,math.sin(te),math.cos(te)))*B['t']*.995;yw=-MU['kniemuur']
            ya=min(hp_.y+math.sqrt(max(.01,(LL*.985)**2-(hp_.z-ENK-.04)**2)),.52*LL);e=voet(B['hp'],ya,.28)
            return dict(hz=hp_.z,hy=hp_.y,lean=.10+.05*t,kijk=.3,st=BR,voet=lambda sd:voet(-B['hp'],0,p) if sd<0 else e,kp=lambda sd:(0,-1,0),hand=lambda sd,s_,B_,J_:V((sd*B['sch']*.95,yw+.045+.055*D+.01,s_.z-.10)),elb=(.5,.2,-1))
        return g
    actie('kniemuur',66,kniem(0));actie('kniemuurfout',66,kniem(1))
    # 14 bovenbeen rekken: staat op links, rechterhiel naar de bil
    def quadr(fout):
        def g(u):
            a=math.sin(2*math.pi*u);th=math.radians(42 if fout else -4+1.5*a);ps=math.radians(118 if fout else 158);hx=B['hp']*.5;hz=ENK+LL*.985;hp_=V((hx-B['hp'],.01,hz));kn=hp_+V((-.14 if fout else 0,-math.sin(th),-math.cos(th))).normalized()*B['t']*.992;e=kn+V((0,math.sin(ps+th*0),-math.cos(ps))).normalized()*B['s']*.992;d,v=draai(ps+.35)
            return dict(hz=hz,hx=hx,hy=.01,lean=.22 if fout else .02,kijk=0,st=BR,voet=lambda sd:(e,d,v) if sd<0 else voet(B['hp'],0),kp=lambda sd:(-.2 if fout else 0,-.6,-1) if sd<0 else (0,-1,0),hand=lambda sd,s_,B_,J_:e+V((-.015,.055,.03)) if sd<0 else s_+V((1,-.25,.12+.03*a)).normalized()*AL*.95,elb=(.6,1,.1))
        return g
    actie('quadrek',60,quadr(0));actie('quadrekfout',60,quadr(1))
    # 15 achterkant been: zit met gestrekte benen
    def hamr(fout):
        def g(u):
            a=math.sin(2*math.pi*u*(4 if fout else 1));le=math.radians((44+10*a) if fout else 47+1.2*a);zh=hr*.90+.012;yh=.33*LL;l=V((0,-1,-(zh-.075)/LL)).normalized()
            return dict(hz=zh,hy=yh,lean=le,kijk=.75,st=BR,voet=lambda sd:(V((sd*B['hp'],yh,zh))+l*LL*.985,V((0,-.10,1)).normalized(),V((0,1,.10)).normalized()),kp=lambda sd:(0,0,1),
                hand=lambda sd,s_,B_,J_:s_+(V((sd*B['hp'],yh-LL*.97,.21))-s_).normalized()*min(AL*.96,(V((sd*B['hp'],yh-LL*.97,.21))-s_).length),elb=(.8,.3,.2))
        return g
    actie('hamrek',60,hamr(0));actie('hamrekfout',60,hamr(1))
    # 16 heup rekken: rechterknie op de grond, linkervoet voor
    def heupr(fout):
        def g(u):
            a=math.sin(2*math.pi*u);te=math.radians((12 if fout else 27)+1.5*a);zk=.066*D+.012;hz=zk+B['t']*.985*math.cos(te);yk=B['t']*.985*math.sin(te);d=V((0,.88,-.475)).normalized();v=V((0,-.475,-.88)).normalized()
            fk=ENK+B['s']*.97;c_=max(-.99,min(.99,(fk-hz)/B['t']));yv=-B['t']*math.sqrt(1-c_*c_)*.985
            return dict(hz=hz,hy=0,lean=math.radians(32) if fout else -.02,kijk=.3,st=BR,voet=lambda sd:(V((-B['hp'],yk+B['s']*.985,.075)),d,v) if sd<0 else voet(B['hp'],yv),kp=lambda sd:(0,-.5,-1) if sd<0 else (0,-1,.3),hand=heuphand,elb=HE)
        return g
    actie('heuprek',60,heupr(0));actie('heuprekfout',60,heupr(1))
    # 17 kuit rekken: rechterbeen achter
    MU['kuitrek']=.66*LL
    def kuitr(fout):
        def g(u):
            a=math.sin(2*math.pi*u);p=.45 if fout else 0;yb=.50*LL;e=voet(-B['hp'],yb,p);le=math.radians(23+.6*a);hp_=V((0,e[0].y-math.sin(le)*LL*.985,e[0].z+math.cos(le)*LL*.985));yw=-MU['kuitrek']
            return dict(hz=hp_.z,hy=hp_.y,lean=math.radians(17),kijk=.3,st=BR,voet=lambda sd:e if sd<0 else voet(B['hp'],-.16*LL),kp=lambda sd:(0,-1,0),hand=lambda sd,s_,B_,J_:V((sd*B['sch']*.95,yw+.045+.055*D+.01,s_.z-.03)),elb=(.5,.2,-1))
        return g
    actie('kuitrek',60,kuitr(0));actie('kuitrekfout',60,kuitr(1))
    # ---- oefeningen met een eigen baan (dwars, slippen, stoppen, draaien) ----
    # psi = richting van de ski's (0 = naar het dal), x = opzij, w = afstand naar beneden
    def golf(ks):
        """vloeiende lijn door [tijd,waarde]"""
        def f(t):
            for (a,p),(c,q) in zip(ks,ks[1:]):
                if t<=c:return p+(q-p)*ez((t-a)/(c-a))
            return ks[-1][1]
        return f
    def baan(naam,T,psi,v,kant,hh,slip=0,dal=.6,bek=.35,lean=33,voet_x=None,xf=None,wf=None,sterk=.069,stand=0):
        """v = snelheid, slip = 1: glijdt recht naar beneden in plaats van langs de ski's; kant = extra kanten tegen de berg"""
        n=round(T*15);sub=20;X_=[0.];Wd=[0.];x=w_=0.
        for i in range(n):
            for j in range(sub):
                t=(i+j/sub)/15;ri=psi(t)*(1-slip);x+=v(t)*math.sin(ri)/15/sub;w_+=v(t)*math.cos(ri)/15/sub
            X_.append(x);Wd.append(w_)
        if xf:X_=[xf(i/15) for i in range(n+1)]
        if wf:Wd=[wf(i/15) for i in range(n+1)]
        drift=X_[-1]-X_[0];X_=[a-drift*i/n for i,a in enumerate(X_)];mid=(max(X_)+min(X_))/2;X_=[a-mid for a in X_]
        def maakg(fo):
         def g(u):
            t=u*T;i=min(n,round(u*n));ps=psi(t);dp=(psi(min(T,t+.04))-psi(max(0,t-.04)))/.08;berg=math.sin(ps)
            lat=max(-.33,min(.33,v(t)*dp*sterk*(1-slip)+kant(t)*berg));h_=hh(t) if fo!='stijf' else .93;hx=lat*LL;kt=math.atan2(hx,h_*LL)*1.10;hoog=1 if (lat if abs(lat)>.02 else berg)>0 else -1;st0=B['hp']+.05+stand;hz=ENK+LL*h_
            def vt(sd):
                m=dict(z=0,p=0,yaw=0,y=0);m.update(voet_x(sd,t,ps) if voet_x else {})
                lead=-.040*(LL/.86)*(1 if sd==hoog else -1)*min(1,abs(lat)*8);p=m['p'];d=V((math.sin(m['yaw']),-math.cos(m['yaw'])*math.cos(p),math.sin(p))).normalized();v_=V((math.sin(kt),0,math.cos(kt)));v_=(v_-d*v_.dot(d)).normalized()
                return V((sd*st0,lead+m['y'],.037*abs(math.sin(kt))+m['z']))+v_*ENK,d,v_
            def hand(sd,s_,B_,J_):l=AL;return s_+J_['rt']*sd*l*.42+J_['fw']*l*(.55 if fo!='achter' else .28)-Z*l*(.54 if fo!='achter' else .74)
            ln=lean(t) if callable(lean) else lean;dl=dal(t) if callable(dal) else dal
            sm=math.atan2(math.sin(ps),math.cos(ps));rr=-lat*.20;hyx=0;va=.12;ki=.25;zijn=1 if (lat if abs(lat)>.02 else berg)>0 else -1;sterk_=min(1,max(abs(lat)*7,abs(berg)*.9))
            dal_=.5+.32*min(1,abs(lat)*5+abs(berg)*.35)
            m_=voet_x(zijn,t,ps) if voet_x else {}
            if m_.get('z',0)>.03:dal_=1.0
            if fo=='achter':hyx=.21*LL;ln=6;va=-.85
            if fo=='binnen':rr=zijn*math.radians(20)*sterk_;dal_=1-dal_*.95
            if fo=='mee':dl=-.40
            if fo=='stijf':ln=9;va=-.25
            if fo=='kijk':ln=47;ki=1.75;va=.35
            if naam=='blad' and fo is None:va=.12+.45*math.cos(2*math.pi*t/T)
            return dict(basis=Matrix.Translation((X_[i],0,.008))@Matrix.Rotation(ps,4,'Z'),hz=hz,hx=hx,hy=LL*mix(.135,.03,max(0,min(1,(h_-.76)/.19)))+hyx,lean=math.radians(ln),druk=(dal_ if zijn<0 else 1-dal_,1,va),pyaw=-sm*bek*(max(-.3,dl/.6) if dl<.6 else 1),rrol=rr,ryaw=-sm*dl,hyaw=-sm*max(dl,.45)*.95,kijk=ki,st=st0,voet=vt,kp=lambda sd:(sd*.05,-1,0),hand=hand,elb=(.75,.45,-.45))
         return g
        actie(naam,n,maakg(None));INFO['piste'][naam]=dict(T=n/15,A=1,stok=True,bult=0,x=[round(a,3) for a in X_],w=[round(a,3) for a in Wd],psi=[round(psi(i/15),3) for i in range(n+1)],slip=1 if slip else 0,druk=DR[naam])
        for fk in FOUT[naam]:actie(naam+'_'+fk,n,maakg(fk));INFO['fout'][naam+'_'+fk]=DR[naam+'_'+fk]
    G_=math.radians;W8=.8+.2*D
    # bergski 5 keer optillen: schuin over de piste, druk op de dalski
    def tik(sd,t,ps):
        th=t%5.6;b_=1 if math.sin(ps)>0 else -1
        if sd!=b_ or th>4.2 or th<.2:return {}
        k=math.sin(math.pi*((th-.2)/.8%1))**1.3;return dict(z=.19*k)
    baan('bergski',11.2,golf([(0,G_(66)),(4.2,G_(66)),(5.6,G_(-66)),(9.8,G_(-66)),(11.2,G_(66))]),lambda t:.92,golf([(0,.13),(4.2,.13),(4.9,.02),(5.6,.13),(9.8,.13),(10.5,.02),(11.2,.13)]),golf([(0,.83),(4.2,.83),(4.9,.90),(5.6,.83),(9.8,.83),(10.5,.90),(11.2,.83)]),voet_x=tik,dal=.45,sterk=.10)
    # zijwaarts slippen: glijden, remmen, andere kant
    sv=golf([(0,.0),(.7,1.0),(1.7,1.0),(2.2,0),(2.8,0),(3.4,.9),(4.6,.9),(5.0,.0)]);S5=5.0
    baan('zijslip',10,golf([(0,G_(84)),(3.3,G_(84)),(4.7,G_(-84)),(8.3,G_(-84)),(9.7,G_(84)),(10,G_(84))]),lambda t:sv(t%S5),lambda t:mix(.25,.05,min(1,sv(t%S5)/.8)),lambda t:mix(.77,.85,min(1,sv(t%S5)/.8)),slip=1,dal=.55)
    # vallend blad: slippen naar voren en naar achteren
    om=2*math.pi/5.2
    baan('blad',5.2,lambda t:G_(86)-G_(17)*math.cos(om*t),lambda t:.55,lambda t:.06,lambda t:.84,slip=1,dal=.45,lean=lambda t:33+6*math.cos(om*t),xf=lambda t:1.0*math.sin(om*t),wf=lambda t:.55*t)
    # slingers: halve bochten langs de helling
    baan('slingers',8,golf([(0,G_(74)),(.8,G_(28)),(1.6,G_(74)),(2.4,G_(28)),(3.2,G_(74)),(4,G_(-74)),(4.8,G_(-28)),(5.6,G_(-74)),(6.4,G_(-28)),(7.2,G_(-74)),(8,G_(74))]),lambda t:1.35,lambda t:.07,golf([(0,.78),(.7,.88),(1.6,.78),(2.3,.88),(3.2,.78),(3.6,.89),(4,.80),(4.7,.88),(5.6,.78),(6.3,.88),(7.2,.78),(7.6,.89),(8,.78)]),dal=.45)
    # hockeystop: recht naar beneden, ski's snel dwars, stil
    hp5=golf([(0,G_(86)),(.5,G_(80)),(1.2,0),(2.1,0),(2.55,G_(-86)),(4.0,G_(-86)),(4.5,G_(-80)),(5.2,0),(6.1,0),(6.55,G_(86)),(8,G_(86))]);hv=golf([(0,0),(.5,.1),(1.3,1.7),(2.3,2.3),(3.2,0),(4,0)])
    baan('hockeystop',8,hp5,lambda t:hv(t%4),lambda t:golf([(0,.16),(.6,.04),(2.3,.04),(2.7,.27),(3.2,.27),(3.8,.18),(4,.16)])(t%4),lambda t:golf([(0,.84),(1.2,.86),(2.0,.86),(2.25,.93),(2.75,.70),(3.3,.72),(4,.84)])(t%4),slip=1,dal=.92,bek=.6,lean=27)
    # draaislippen: recht naar beneden, benen draaien onder een stil bovenlijf
    baan('draaislip',4.4,golf([(0,G_(84)),(.6,G_(84)),(2.2,G_(-84)),(2.8,G_(-84)),(4.4,G_(84))]),lambda t:1.05,lambda t:.035,golf([(0,.80),(.6,.80),(1.4,.89),(2.2,.80),(2.8,.80),(3.6,.89),(4.4,.80)]),slip=1,dal=1.0,bek=.70,lean=27)
    # bocht bergop: afmaken tot je stilstaat
    bv=golf([(0,0),(.4,0),(1.5,1.7),(2.4,1.8),(3.7,0),(4.4,0)])
    baan('bergop',8.8,golf([(0,G_(100)),(.5,G_(92)),(1.7,G_(18)),(3.6,G_(-100)),(4.4,G_(-100)),(4.9,G_(-92)),(6.1,G_(-18)),(8.0,G_(100)),(8.8,G_(100))]),lambda t:bv(t%4.4),lambda t:golf([(0,.13),(1.2,.02),(2.6,.05),(3.7,.14),(4.4,.13)])(t%4.4),lambda t:golf([(0,.85),(1.2,.89),(2.8,.76),(3.7,.80),(4.4,.85)])(t%4.4),dal=.45,sterk=.10)
    # helikopter: rondje van 360 graden op een vlak stuk
    baan('helikopter',5.0,lambda t:2*math.pi*(t/5-.035*math.sin(4*math.pi*t/5)),lambda t:1.25,lambda t:.0,lambda t:.85-.02*math.cos(4*math.pi*t/5),slip=1,dal=0,bek=0,lean=27)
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
    import json
    if len(INFO['muur'])==4:json.dump(INFO,open('/home/claude/web/info.json','w'),indent=1)

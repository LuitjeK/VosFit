# Gedetailleerde skier op hetzelfde skelet: plooien en stof gebakken in textuur, vachtkop, skibril, handschoenen, skischoenen
import sys,os,math,numpy as np
import rig
from rig import *
from mathutils import noise as NZ
OUT='/home/claude/hd2/';os.makedirs(OUT,exist_ok=True)
PISTE='hooglaag,ploeg,vliegtuig,parallel,knieen,dienblad,stokinzet,schuifelen,eenski,sprongen,bulten,ooievaar,javelin,stapjes,slepen,treinsporen,bergski,zijslip,blad,slingers,hockeystop,draaislip,bergop,helikopter,zwaai'
WIL=set((os.environ.get('WIL') or PISTE).split(','))
G=math.exp
def n3(p,f,s=0):return NZ.noise(V((p.x*f+s,p.y*f-s*.7,p.z*f+s*1.3)))
def dicht(obs,vx,sm=3,naam='d'):
    o=fuse(obs,bpy.data.materials[0],vx,sm);plat(o);o.name=naam;return o
def verplaats(o,fn):
    me=o.data;no=[v.normal.copy() for v in me.vertices]
    for v,n in zip(me.vertices,no):v.co=v.co+n*fn(v.co,n)
    me.update()
def kopie(o,naam):
    c=o.copy();c.data=o.data.copy();c.name=naam;bpy.context.collection.objects.link(c);return c
def actief(o,*mee):
    bpy.ops.object.select_all(action='DESELECT')
    for x in mee:x.select_set(True)
    o.select_set(True);bpy.context.view_layer.objects.active=o
def uv(o,hoek=66):
    actief(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(hoek),island_margin=.006);bpy.ops.object.mode_set(mode='OBJECT')
def bak(hoog,laag,naam,px=1024,weef=900,wd=.10,korrel=0):
    """normaal en schaduw van het fijne model naar het lichte model"""
    sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=12;sc.cycles.use_denoising=False;sc.render.bake.use_selected_to_active=True;sc.render.bake.cage_extrusion=.016;sc.render.bake.max_ray_distance=.04;sc.render.bake.margin=10
    m=bpy.data.materials.new(naam+'_h');m.use_nodes=True;N=m.node_tree;b=N.nodes['Principled BSDF'];tc=N.nodes.new('ShaderNodeTexCoord');bu=N.nodes.new('ShaderNodeBump');bu.inputs['Distance'].default_value=.0009;bu.inputs['Strength'].default_value=wd*6
    a=N.nodes.new('ShaderNodeTexNoise');a.inputs['Scale'].default_value=weef;a.inputs['Detail'].default_value=2;N.links.new(tc.outputs['Object'],a.inputs['Vector']);N.links.new(a.outputs[0],bu.inputs['Height']);N.links.new(bu.outputs[0],b.inputs['Normal']);hoog.data.materials.clear();hoog.data.materials.append(m)
    l=bpy.data.materials.new(naam+'_l');l.use_nodes=True;laag.data.materials.clear();laag.data.materials.append(l);t=l.node_tree.nodes.new('ShaderNodeTexImage');l.node_tree.nodes.active=t
    for soort in(('NORMAL','AO') if not os.environ.get('SNEL') else ()):
        im=bpy.data.images.new(naam+soort,px,px,float_buffer=False);im.colorspace_settings.name='Non-Color';t.image=im;actief(laag,hoog);sc.cycles.samples=12 if soort=='NORMAL' else 24;bpy.ops.object.bake(type=soort);im.filepath_raw=OUT+f'{naam}_{soort.lower()}.png';im.file_format='PNG';im.save()
def gladgewicht(o,corr,n=5):
    me=o.data;G_=[g.name for g in o.vertex_groups];W=np.zeros((len(me.vertices),len(G_)))
    for v in me.vertices:
        for g in v.groups:W[v.index,g.group]=g.weight
        corr(v,W[v.index],G_)
    W/=W.sum(1,keepdims=True)+1e-9;E=np.array([e.vertices[:] for e in me.edges]);dg=np.bincount(E.ravel(),minlength=len(W))[:,None]+1e-9
    for _ in range(n):
        S_=np.zeros_like(W);np.add.at(S_,E[:,0],W[E[:,1]]);np.add.at(S_,E[:,1],W[E[:,0]]);W=.5*W+.5*S_/dg
    k=np.argsort(-W,1)[:,:4];D_=np.zeros_like(W);np.put_along_axis(D_,k,np.take_along_axis(W,k,1),1);D_[D_<.01]=0;D_/=D_.sum(1,keepdims=True)
    for g in o.vertex_groups:g.remove(range(len(W)))
    for i in range(len(W)):
        for j in np.nonzero(D_[i])[0]:o.vertex_groups[int(j)].add([i],float(D_[i,j]),'REPLACE')
def plooi(p,as_,M):
    """plooien dwars op een ledemaat; M = lijst (punt langs as in m, breedte, sterkte)"""
    a,b=as_;d=(b-a);L=d.length;d=d/L;s=(p-a).dot(d);w=n3(p,9)*1.5+n3(p,21,5)*.5
    r=0
    for s0,br,k in M:
        g=G(-((s-s0)/br)**2)
        if g>.03:
            q=math.sin((s-s0)/.0185*math.pi*.62+w*2.6);r+=k*g*(abs(q)**.75*(1 if q>0 else -.55))*(.55+.75*max(0,n3(p,7,9)+.35))
    return r
def hd_bouw(b,A,J,R,B,M,huid,vast,strook):
    D=B['d'];QS=.55+.45*(B['s']/.425);QH=.72+.28*D;ss=lambda x,a,c:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(c-a))));up=J['up'];h=J['heup'];nk=J['nek'];new=lambda n,c,r:M.setdefault(n,mat(c,r,n))
    for n,c,r in(('rits','#0e1420',.5),('logo','#f4f6fa',.6),('zool','#15181f',.7),('schaal','#1c2436',.35),('klep','#2c3a58',.32),('messing','#c9a35a',.3),('staal','#c5ccd6',.25),('lens','#5a6bd8',.08),('band','#161c2b',.7),('oogwit','#f6f1e8',.25),('iris','#b5711d',.15),('pupil','#0b0a0c',.08),('neus','#15131a',.28),('lid','#c4561a',.8),('mond','#3a1c17',.7),('rand','#2a1712',.6),('pels','#ffffff',.9),('helm','#20304c',.3),('helmrand','#10141d',.6),('mensoog','#ffffff',.2),('haar2','#6b4226',.9),('lip','#c9766a',.5),('handsch','#171b26',.75),('grip','#14161c',.6),('pool','#2a2f3a',.35),('skitop','#1b2233',.3),('skikant','#c8b48a',.3)):new(n,c,r)
    SEGB=[('heup',h+V((0,0,.10)),h+V((0,0,.03)))]+[x for n in 'RL' for x in(('dij'+n,J['dij'+n]-V((0,0,.02)),J['knie'+n]),('scheen'+n,J['knie'+n],J['enk'+n]))]
    # ---- broek
    L=[]
    for n in 'RL':
        a,k,e=J['dij'+n],J['knie'+n],J['enk'+n];L+=caps(a,k,.096*D,.078*D)+caps(k,e+V((0,0,.155*QS)),.077*D,.080*QS)+caps(e+V((0,0,.175*QS)),e+V((0,0,.135*QS)),.083*QS,.088*QS)
    hr=.122*D+(.012 if b in('vrouw','meisje') else 0)
    o=dicht(L+[ball(h+V((0,.008,-.005)),hr,(1.14,.97,.85))],.0055,4,'broek_h')
    def fb(p,n):
        q='L' if p.x>0 else 'R';a,k,e=J['dij'+q],J['knie'+q],J['enk'+q];l1=(k-a).length;r=.0035*n3(p,11)+.002*n3(p,26,3)
        if p.z>k.z:r+=plooi(p,(a,k),[(.02,.07,.0040),(l1-.03,.07,.0075),(l1*.5,.12,.003)])
        else:r+=plooi(p,(k,e),[(.03,.06,.007),((e-k).length-.19,.09,.0105),(.17,.09,.004)])
        return r
    verplaats(o,lambda p,n:fb(p,n)*1.05-.014*ss(p.z,h.z-.075*D,h.z-.03));lo=kopie(o,'broek');tri(lo,7500);uv(lo);bak(o,lo,b+'_broek',weef=1100,wd=.12);bpy.data.objects.remove(o,do_unlink=True)
    lo.data.materials.clear();lo.data.materials.append(M['broek']);weeg(lo,J,SEGB,True,4)
    at=lo.data.attributes.new('_SPIER','FLOAT_COLOR','POINT');he=lo.data.attributes.new('_HEUP','FLOAT','POINT')
    for v in lo.data.vertices:
        n='L' if v.co.x>0 else 'R';sx=1 if v.co.x>0 else -1;h_,k,e=J['dij'+n],J['knie'+n],J['enk'+n];u=(h_.z-v.co.z)/(h_.z-k.z);w=(k.z-v.co.z)/(k.z-e.z);ny=v.normal.y
        at.data[v.index].color=(ss(u,.02,.22)*(1-ss(u,.78,.98))*ss(-ny,.0,.55),(1-ss(abs(u-.02),.12,.36))*ss(ny,.05,.5),ss(u,.12,.30)*(1-ss(u,.80,.98))*ss(ny,.0,.5),ss(w,.03,.22)*(1-ss(w,.50,.78))*ss(ny,-.1,.5));he.data[v.index].value=(1-ss(abs(u),.16,.40))*ss(v.normal.x*sx,.25,.8)
    huid.append(lo)
    # ---- jas met capuchon
    T=caps(h+up*.0,h+up*B['r']*.40,hr*1.12,B['ta']*1.16)+caps(h+up*B['r']*.40,h+up*B['r']*.74,B['ta']*1.16,B['bo']*1.07)+caps(h-up*.030,h+up*.03,hr*1.10,hr*1.12)+[x for n in 'RL' for x in caps(J['dij'+n]+V((0,.004,.03)),J['dij'+n]+V(((.010 if n=='L' else -.010),.004,-.050*D)),.110*D,.116*D)]
    T+=[ball(h+up*B['r']*.855,B['sch']*.63,(1.52,1.0,.76))]
    for n in 'RL':
        s_,e_,p_=J['sch'+n],J['elb'+n],J['pols'+n];T+=caps(s_,e_,.075*D,.064*D)+caps(e_,p_-(p_-e_).normalized()*(.075*D+.012),.063*D,.053*D)
    # capuchon: dikke rol om de nek, naar achter een zak
    ka=nk+V((0,.012,.0));pt=[ka+V((.098*math.sin(t),-.082*math.cos(t)+.012,-.018+.030*(1-math.cos(t))))*QH for t in [i*2*math.pi/18 for i in range(19)]]
    for i,(p,q) in enumerate(zip(pt,pt[1:])):
        r=(.030+.016*(1-math.cos((i+.5)*2*math.pi/18))/2)*QH;T+=caps(p,q,r,r)
    T+=[ball(nk+V((0,.120,-.055))*QH,.085*QH,(1.25,.72,1.1))]
    o=dicht(T,.0055,4,'jas_h')
    zt_=lambda p:(p-h).dot(up)
    def fj(p,n):
        q='L' if p.x>0 else 'R';r=.0038*n3(p,10,2)+.0018*n3(p,27,7);s_,e_,w_=J['sch'+q],J['elb'+q],J['pols'+q]
        if seg(p,s_,w_)<.10*D and abs(p.x)>B['sch']*.98:
            l1=(e_-s_).length;r+=plooi(p,(s_,e_),[(l1-.01,.060,.0065),(.05,.05,.0028),(l1*.55,.07,.0014)]) if seg(p,s_,e_)<seg(p,e_,w_) else plooi(p,(e_,w_),[(.02,.05,.0055),((w_-e_).length-.06,.04,.0045),(.13,.06,.0014)])
        else:
            z=(p-h).dot(up);ax=(h,h+up);dg=(p-h).dot(up)*1.0+p.x*(.55 if p.x>0 else -.55);r+=.0032*math.sin(dg/.030+n3(p,8,3)*3)*G(-((zt_(p)-B['r']*.42)/.13)**2);r+=plooi(p,ax,[(B['r']*.30,.10,.0060),(.02,.05,.0055),(B['r']*.72,.07,.0030)])*(.45+.8*abs(n.x))
        zt=(p-h).dot(up)
        if abs(p.x)<.011 and n.y<-.2 and zt<B['r']*.93:r=r*.3-.0035*(1-abs(p.x)/.011)
        if zt<.0:r+=.0035*(1 if -.040<zt<-.012 else 0)
        return r
    verplaats(o,lambda p,n:fj(p,n)*1.35);lo=kopie(o,'jas');tri(lo,13000);uv(lo);bak(o,lo,b+'_jas',weef=1000,wd=.11);bpy.data.objects.remove(o,do_unlink=True);lo.data.materials.clear();lo.data.materials.append(M['jas'])
    Z=[strook(lo,[h+up*B['r']*t for t in [-.06+.98*i/40 for i in range(41)]],(0,1,0),.0042,M['rits'],op=.0022)]
    for sd in(-1,1):Z.append(strook(lo,[h+up*B['r']*(.14+.13*i/9)+V((sd*(.100-.022*i/9),0,0)) for i in range(10)],(0,1,0),.0030,M['rits'],op=.0018))
    def berg(c,gr,richt,rt,hg,ob,m):
        """bergje als logo, geprojecteerd op de stof"""
        vs=[];me=bpy.data.meshes.new('logo');bm=bmesh.new()
        for poly in([(-1,-.5),(-.35,.45),(-.12,.10),(-.30,-.02),(-.44,.08),(-.66,-.5)],[(-.42,-.5),(.18,.62),(1,-.5),(.62,-.5),(.34,-.06),(.18,.10),(.02,-.10),(-.16,-.5)]):
            f=[]
            for x,y in poly:
                p=c+rt*x*gr+hg*y*gr;ok,loc,no,_=ob.ray_cast(p-richt*.3,richt,distance=.6)
                if not ok:return None
                f.append(bm.verts.new(loc+no*.0045))
            bm.faces.new(f)
        bmesh.ops.triangulate(bm,faces=bm.faces);bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=2,use_grid_fill=True);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();x=bpy.data.objects.new('logo',me);bpy.context.collection.objects.link(x);me.materials.append(m)
        for v in me.vertices:
            ok,loc,no,_=ob.ray_cast(v.co-richt*.3,richt,distance=.6)
            if ok:v.co=loc+no*.0042
        if sum((f.normal for f in me.polygons),V((0,0,0))).dot(richt)>0:me.flip_normals()
        for f in me.polygons:f.use_smooth=True
        return x
    Z.append(berg(h+up*B['r']*.70+V((.078,0,0)),.027,V((0,1,0)),V((1,0,0)),V((0,0,1)),lo,M['logo']))
    Z=[z for z in Z if z]
    for z in Z:
        if not z.data.uv_layers:z.data.uv_layers.new(name=lo.data.uv_layers[0].name)
    lo=join([lo]+Z,'jas')
    weeg(lo,J,[('heup',h-V((0,0,.05)),h+up*B['r']*.22),('borst',h+up*B['r']*.48,nk-up*.06)]+[x for n in 'RL' for x in(('arm'+n,J['sch'+n]+(J['elb'+n]-J['sch'+n])*.12,J['elb'+n]),('onder'+n,J['elb'+n],J['pols'+n]))],True,4)
    def cj(v,w,G_):
        q='L' if v.co.x>0 else 'R';p=v.co;da=min(seg(p,J['sch'+q],J['elb'+q]),seg(p,J['elb'+q],J['pols'+q]))-.066*D;z=(p-h).dot(up)/B['r'];rb=hr*1.10+(B['ta']*1.16-hr*1.10)*min(1,max(0,z/.4)) if z<.4 else B['ta']*1.16+(B['bo']*1.07-B['ta']*1.16)*min(1,(z-.4)/.34)
        ax=h+up*max(0,min(B['r']*.74,(p-h).dot(up)));dt=(p-ax).length-rb;arm=1-ss(da-dt,-.016,.016)
        for i,g in enumerate(G_):w[i]=(w[i]+1e-5)*(arm if g.startswith(('arm','onder')) else 1-arm)
    gladgewicht(lo,cj)
    ro=lo.data.attributes.new('_ROMP','FLOAT_COLOR','POINT')
    for v in lo.data.vertices:
        z=(v.co.z-J['heup'].z)/B['r'];y,x=v.normal.y,abs(v.normal.x);bij=1-ss(abs(v.co.x),B['bo'],B['bo']+.05);bu=ss(z,.02,.14)*(1-ss(z,.58,.72))*bij
        ro.data[v.index].color=(bu*ss(-y,.15,.6),bu*ss(x,.35,.8),ss(z,.72,.82)*ss(abs(v.co.x),B['sch']*.75,B['sch'])*(1-ss(abs(v.co.x),B['sch']+.08,B['sch']+.14)),0)
    huid.append(lo)
    for o in huid:
        o.parent=A;m=o.modifiers.new('a','ARMATURE');m.object=A
    rest={k:A.data.bones[k].matrix_local.copy() for k,_ in BOT};W0=R
    def maatje(o,c,q):
        for v in o.data.vertices:v.co=c+(v.co-c)*q
        o.data.update();return o
    for n,sd in(('R',-1),('L',1)):
        # ---- skischoen: kuip, schacht, tong, vier gespen, klittenband
        a=J['enk'+n];kd=(J['knie'+n]-a).normalized();F_=lambda p,m,vx=.0035,t=1500:tri(fuse(p,M[m],vx,3),t)
        sh=F_(caps(a+V((0,.040,-.018)),a+V((0,.040,-.045)),.056,.056)+caps(a+V((0,.030,-.040)),a+V((0,-.125,-.055)),.054,.045)+caps(a+V((0,-.03,-.010)),a+V((0,-.110,-.045)),.050,.040),'schaal',.0045,2200)
        for v in sh.data.vertices:v.co.z=max(v.co.z,-sh.location.z+.016)
        dl=[sh]
        def blok(l,s,m,rot=None,bv=.003):
            bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=s;o.location=l
            if rot is not None:o.rotation_mode='QUATERNION';o.rotation_quaternion=rot
            x=o.modifiers.new('b','BEVEL');x.width=min(bv,min(s)*.45);x.segments=2;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);bpy.ops.object.modifier_apply(modifier='b');bpy.ops.object.shade_smooth();o.data.materials.append(M[m]);return o
        dl.append(blok((a.x,-.035,.011),(.082,.285,.020),'zool',bv=.006))
        dl.append(F_(caps(a+V((0,-.045,.032)),a+V((0,-.118,-.012)),.032,.026),'klep',.004,500))
        def gesp(c,nr,b_,z_as,ob):
            """beugel over de schoen met hendel"""
            rb=[];zx=z_as.cross(V((0,-1,0))).normalized();vr=zx.cross(z_as).normalized()
            vr=vr if vr.y<0 else -vr
            for i in range(13):
                t=math.radians(-92+184*i/12);rb.append(c+zx*math.sin(t)*b_[0]+vr*math.cos(t)*b_[1])
            pr=[]
            for p,q in zip(rb,rb[1:]):
                d=(q-p);m=(p+q)/2;rt_=(Matrix((d.normalized(),z_as,d.normalized().cross(z_as))).transposed()).to_quaternion();pr.append(blok(m,(d.length*1.12,.011,.0045),'staal' if nr%2 else 'messing',rt_,.0012))
            m=rb[8 if sd>0 else 4];t_=(rb[9 if sd>0 else 3]-rb[7 if sd>0 else 5]).normalized();rt_=(Matrix((t_,z_as,t_.cross(z_as))).transposed()).to_quaternion();pr.append(blok(m+(m-c).normalized()*.006,(.040,.017,.007),'messing',rt_,.002));ob+=pr
        for i,(y,z) in enumerate(((-.062,-.030),(-.098,-.040))):gesp(a+V((0,y*.35,z-.012)),i,(.060-.004*i,.045-y*.62),V((0,-.35,.94)).normalized(),dl)
        vast(maatje(join(dl,'skischoen'+n),V((a.x,a.y,0)),QS),'voet'+n)
        a0=a+V((0,.004,-.02));b0=a+kd*.200;s2=[F_(caps(a0,b0,.062,.069)+caps(a0+V((0,-.012,.04)),b0+V((0,-.020,0)),.055,.057),'schaal',.0045,2000),F_(caps(a0+V((0,-.030,.05)),b0+kd*.030+V((0,-.032,0)),.040,.046),'klep',.0045,700)]
        for i,t in enumerate((.36,.66)):gesp(a0+(b0-a0)*t+V((0,-.008,0)),i+1,(.070,.078),kd,s2)
        bpy.ops.mesh.primitive_torus_add(major_radius=.071,minor_radius=.006,major_segments=36,minor_segments=6,location=a0+(b0-a0)*.90+V((0,-.010,0)));o=bpy.context.object;o.scale=(1,1.10,2.6);o.rotation_mode='QUATERNION';o.rotation_quaternion=kd.to_track_quat('Z','Y');bpy.ops.object.transform_apply(location=False,rotation=True,scale=True);o.data.materials.append(M['band']);s2.append(o)
        vast(maatje(join(s2,'schacht'+n),V((a.x,a.y,0)),QS),'scheen'+n)
        # ---- handschoen: vingers om de stok
        d=(J['pols'+n]-J['elb'+n]).normalized();c=J['pols'+n]+d*.050
        st=(rest['hand'+n].to_3x3()@W0['hand'+n].to_3x3().inverted()@V((sd*.16,.66,-.73)).normalized());ax=-st
        ri=(d-ax*d.dot(ax)).normalized();bu=ax.cross(ri).normalized()
        cn=c+ri*.018;cs_=J['pols'+n]+(cn-J['pols'+n])*QH;H_=[ball(c-ri*.010,.040,(1,1,1))]+caps(c-ri*.012-ax*.018,c-ri*.006+ax*.022,.032,.034)
        for i in range(4):
            g=cn+ax*(.030-.0205*i);pv=None
            for k in range(7):
                t=math.radians(-95+210*k/6);p=g+(ri*math.cos(t)+bu*math.sin(t)*sd)*.0235
                if pv:H_+=caps(pv,p,.0118,.0114)
                pv=p
        H_+=caps(c-ri*.008+ax*.030-bu*sd*.014,cn+ax*.046+bu*sd*.010,.0155,.0125)
        hs=[F_(H_,'handsch',.0032,2600),F_(caps(J['pols'+n]-d*.050/QH,J['pols'+n]+d*.022,.061*D/QH,.045),'handsch',.005,700),F_(caps(J['pols'+n]-d*.016/QH,J['pols'+n]-d*.008/QH,.0575*D/QH,.0565*D/QH),'band',.005,400)]
        vast(maatje(join(hs,'hand'+n),J['pols'+n],QH),'hand'+n)
        # ---- stok
        sl=(W0['hand'+n].translation.z+.02)/.70;e=cs_+st*sl
        k=[cone(cs_-st*.06,e,.0075,.0045),cone(cs_+ax*.062,cs_-ax*.066,.0150,.0125),cone(cs_+ax*.078,cs_+ax*.060,.0195,.0180),cone(e-st*.070,e-st*.060,.032,.026),cone(e-st*.058,e-st*.050,.014,.008),cone(cs_-ax*.10,cs_-ax*.30,.0079,.0074)]
        for o,m in zip(k,('pool','grip','grip','grip','grip','logo')):o.data.materials.append(M[m]);actief(o);bpy.ops.object.shade_smooth()
        k=[x for x in k];vast(join(k[:5],'stok'+n),'hand'+n);bpy.data.objects.remove(k[5],do_unlink=True)
        # ---- ski
        me=bpy.data.meshes.new('ski');bm=bmesh.new();N_=44;rij=[];uvl=bm.loops.layers.uv.new('UVMap')
        for i in range(N_+1):
            t=i/N_;y=.66-1.52*t;hb=.0345+.0150*abs(2*t-1)**2
            if t>.91:hb*=math.sqrt(max(0,1-((t-.91)/.09)**2))*.98+.02
            if t<.03:hb*=.82+.18*(t/.03)
            z=.085*max(0,(t-.85)/.15)**1.8+.020*max(0,(.06-t)/.06)**2;dk=.0125 if t<.87 else .0125-.006*(t-.87)/.13
            rij.append([(a.x-hb,y,z),(a.x-hb*.985,y,z+.0035),(a.x-hb*.90,y,z+dk),(a.x,y,z+dk+.0016),(a.x+hb*.90,y,z+dk),(a.x+hb*.985,y,z+.0035),(a.x+hb,y,z)])
        vv=[[bm.verts.new(p) for p in r] for r in rij]
        for i,(p,q) in enumerate(zip(vv,vv[1:])):
            for k_ in range(7):
                f=bm.faces.new((p[k_],p[(k_+1)%7],q[(k_+1)%7],q[k_]));f.material_index=0 if k_ in(2,3) else 1;f.smooth=k_ in(2,3)
                for l in f.loops:l[uvl].uv=((l.vert.co.x-a.x)/.1+.5,(.66-l.vert.co.y)/1.52)
        bm.faces.new(vv[0]).material_index=1;bm.faces.new(vv[-1][::-1]).material_index=1;bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();o=bpy.data.objects.new('ski',me);bpy.context.collection.objects.link(o);me.materials.append(M['skitop']);me.materials.append(M['skikant']);sk=[o]
        for y,s in((-.170,(.060,.052,.030)),(-.140,(.050,.030,.044)),(.122,(.056,.070,.034)),(.155,(.030,.060,.026)),(-.02,(.046,.26,.006))):sk.append(blok((a.x,y,.014+s[2]/2),s,'zool',bv=.005))
        for y in(-.178,.150):sk.append(blok((a.x,y,.036),(.026,.030,.018),'staal',bv=.004))
        for o in sk[1:]:
            for l in list(o.data.uv_layers):o.data.uv_layers.remove(l)
            o.data.uv_layers.new(name='UVMap')
        vast(maatje(join(sk,'ski'+n),V((a.x,a.y,0)),QS),'voet'+n)
    # ---- vossenkop
    H=B['k']*1.16;hc=nk+V((0,-.022,.020+H*.90));f=lambda x,y,z:hc+V((x*H,y*H,z*H));PR=lambda ob,m,vx,t:tri(fuse(ob,M[m],vx,3),t)
    K=[ball(hc,H,(1.03,.93,.92)),ball(f(0,.10,.30),H*.80,(1.1,1,.85))]+caps(f(0,-.50,-.20),f(0,-1.08,-.34),H*.47,H*.200)+caps(f(0,-.60,.20),f(0,-1.12,-.20),H*.36,H*.125)+caps(f(0,-.45,-.48),f(0,-.98,-.54),H*.30,H*.115)
    for sd in(-1,1):
        K+=[ball(f(sd*.58,-.28,-.34),H*.50,(1.05,.85,.80)),ball(f(sd*.17,-.98,-.36),H*.20,(1,1,.8))]+caps(f(sd*.20,-.84,.34),f(sd*.56,-.70,.40),H*.15,H*.13)
        for (x,y,z),(x2,y2,z2),r in(((.74,-.18,-.16),(1.24,-.04,-.20),.25),((.74,-.20,-.34),(1.27,-.10,-.50),.27),((.68,-.24,-.52),(1.10,-.18,-.82),.25),((.52,-.30,-.58),(.74,-.28,-.86),.22),((.70,-.10,.05),(1.10,.10,.06),.20)):K.append(cone(f(sd*x,y,z),f(sd*x2,y2,z2),H*r,H*.015))
        a_=f(sd*.50,.10,.55);t_=f(sd*.80,.10,1.72);K+=caps(a_,a_+(t_-a_)*.55,H*.40,H*.27)+caps(a_+(t_-a_)*.55,t_,H*.27,H*.035)
    for x,y in((-.10,.0),(.06,-.05),(.0,.10)):K.append(cone(f(x,y-.15,.95),f(x*2.2,y-.28,1.30),H*.13,H*.01))
    o=dicht(K,.0040,3,'kop_h');OOG=[f(sd*.385,-.800,.085) for sd in(-1,1)]
    def fk(p,n):
        r=0;x,y,z=(p-hc)/H;sd=1 if x>0 else -1
        # oorschelp uithollen
        a_=V((sd*.50,.10,.55));t_=V((sd*.80,.10,1.72));q=V((x,y,z));t=(q-a_).dot(t_-a_)/(t_-a_).length_squared;zij=(q-a_-(t_-a_)*t);zx=abs(zij.x)
        if t>.02 and zij.y<0:r-=H*.34*(1-t)*ss_(t,.02,.22)*(1-ss_(t,.80,.96))*(1-ss_(zx,.10+.10*(1-t),.17+.16*(1-t)))
        for e in OOG:
            d=(p-e).length/H;r-=H*.085*(1-ss_(d,.10,.27))
        return r
    ss_=lambda x,a,c:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(c-a))))
    verplaats(o,fk)
    lo2=kopie(o,'kop_schil')
    lo=tri(o,9500);lo.name='kop';tri(lo2,5000)
    def verf(lo):
        plat(lo);lo.data.materials.clear();lo.data.materials.append(M['vacht'] if lo.name=='kop' else M['pels']);dk=lo.data.attributes.new('_DEK','FLOAT','POINT');og=lo.data.attributes.new('_OOR','FLOAT','POINT')
        mx=lo.data.attributes.new('_MIX','FLOAT_COLOR','POINT');km=lo.data.attributes.new('_KAM','FLOAT_VECTOR','POINT')
        for v in lo.data.vertices:
            x,y,z=(v.co-hc)/H;ax_=abs(x);sd=1 if x>0 else -1;g=.05*n3(v.co,40)
            grens=-.20+.30*ss_(ax_,.10,.50)*(1-ss_(ax_,.72,1.05))-.20*ss_(-y,.92,1.12)*(1-ss_(ax_,.05,.22))    # wit: wangen, zijkant snuit, kin
            wit=ss_(grens-z+g,-.05,.06)*ss_(-y,-.25,.12)
            if z<-.45:wit=max(wit,ss_(-y,-.35,.05))
            t=((V((x,y,z))-V((sd*.50,.10,.55))).dot(V((sd*.30,0,1.17))))/1.4589;zij=V((x,y,z))-V((sd*.50,.10,.55))-V((sd*.30,0,1.17))*t
            oor=ss_(t,.10,.25)*(1-ss_(zij.length,.42,.56));top=oor*ss_(t+g,.66,.82);bin=oor*(1-ss_(abs(zij.x),.10+.11*(1-t),.15+.15*(1-t)))*ss_(-zij.y-.02,0,.10)*ss_(z,.55,.75)
            don=max(top*(1-bin*.3),0);de=min((v.co-e).length/H for e in OOG);don=max(don,.9*(1-ss_(de,.185,.245))*(1-ss_(abs(z-.085),.19,.30)))
            sn=ss_(-y,.80,1.05)*(1-ss_(ax_,.25,.4));l=.50+.50*ss_(ax_,.55,1.0)*(1-ss_(z,.2,.5));l*=1-.80*sn;l*=1-.75*(1-ss_(de,.19,.36));l=mix_(l,.34,oor*(1-bin));l=mix_(l,.95,bin*(1-ss_(t,.45,.7)))
            if z<-.35:l=max(l,.75*(1-sn))
            mz=-.470-.035*math.sin(min(1,ax_/.34)*2.6)+.115*min(1,ax_/.34)**2.2
            if y<-.5:l*=.10+.90*ss_(max(abs(z-mz),ax_-.36),.03,.13)
            mx.data[v.index].color=(wit*(1-oor),don,l,bin)
            k=V((x*.9,.9+y*.3,-.55)) if oor<.3 else V((sd*.2,.1,1));k=k-v.normal*k.dot(v.normal)*.8
            if bin>.4:k=V((-sd*.5,-.6,.9))
            km.data[v.index].vector=k.normalized()
            og.data[v.index].value=max(0,min(1.05,t))*oor*sd
            dk.data[v.index].value=ss_(z+.62*(y+.9)-.52,-.05,.05)*(1-oor)
    verf(lo);verf(lo2);vast(lo2,'hoofd','kop_schil')
    vast(lo,'hoofd','kop')
    g=[]
    for sd,e in zip((-1,1),OOG):
        kijk=(V((sd*.10,-1,-.02))).normalized();rt_=V((0,0,1)).cross(kijk).normalized()
        e=e+V((0,H*.065,0));OR=.232;bol=ball(e,H*OR);bpy.ops.object.transform_apply(location=True,rotation=False,scale=True);bm=bmesh.new();bm.from_mesh(bol.data);bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=1,use_grid_fill=True)
        for v in bm.verts:v.co=e+(v.co-e).normalized()*H*OR
        ul=bm.loops.layers.uv.verify();hg_=rt_.cross(kijk).normalized();hg_=hg_ if hg_.z>0 else -hg_
        for q in bm.faces:
            for l in q.loops:
                d_=(l.vert.co-e).normalized();a_=math.acos(max(-1,min(1,d_.dot(kijk))))/1.4;w_=V((d_.dot(rt_),d_.dot(hg_)));w_=w_/max(1e-5,w_.length)*min(1,a_)*.5;l[ul].uv=(.5+w_.x,.5-w_.y)
        bm.to_mesh(bol.data);bm.free();bol.data.materials.clear();bol.data.materials.append(M['oogwit']);actief(bol);bpy.ops.object.shade_smooth();g.append(bol)
        for boven in(1,0):
            o=ball(e,H*(OR+.022 if boven else OR+.014));bpy.ops.object.transform_apply(location=True,rotation=False,scale=True);bm=bmesh.new();bm.from_mesh(o.data)
            no=V((sd*.20 if boven else -sd*.12,.30 if boven else .45,1 if boven else -1)).normalized();co=e+V((0,-H*.20,H*(.120 if boven else -.150)))
            bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=co,plane_no=no,clear_inner=True);bm.to_mesh(o.data);bm.free();s=o.modifiers.new('s','SOLIDIFY');s.thickness=H*.022;actief(o);bpy.ops.object.modifier_apply(modifier='s');bpy.ops.object.shade_smooth();o.data.materials.append(M['lid' if boven else 'rand']);g.append(o)
    nz=PR([ball(f(0,-1.255,-.215),H*.128,(1.28,.85,.90)),ball(f(0,-1.27,-.29),H*.06,(1,.9,1.2))]+[ball(f(sd*.075,-1.26,-.235),H*.07) for sd in(-1,1)],'neus',.0022,700);g.append(nz)
    mo=[]
    for sd in(-1,1):
        q=[];
        for i in range(9):
            t=i/8;x=sd*.34*t;z=-.470-.035*math.sin(t*2.6)+.115*t**2.2;ok,loc,no,_=bpy.data.objects['kop'].ray_cast(f(x*1.0,-2.2,z),V((0,1,0)),distance=1) if False else (0,0,0,0);q.append(V((x,z)))
        mo.append(q)
    dep=bpy.context.evaluated_depsgraph_get()
    from mathutils.bvhtree import BVHTree
    bv=BVHTree.FromObject(lo,dep);mw=lo.matrix_world;mi=mw.inverted();L_=[]
    for q in mo:
        pv=None
        for c in q:
            p=f(c.x,-2.4,c.y);r_=bv.ray_cast(mi@p,(mi.to_3x3()@V((0,1,0))).normalized());
            if r_[0] is None:continue
            x=mw@r_[0]+V((0,-.0052,0))
            if pv:L_+=caps(pv,x,H*.016,H*.016)
            pv=x
    L_+=caps(f(0,-1.245,-.34),f(0,-1.20,-.455),H*.012,H*.014);g.append(PR(L_,'mond',None,900))
    vast(join(g,'gezicht'),'hoofd')
    # ---- skibril op het voorhoofd, gebogen glas met schuimrand en band
    def bril(u,v,uit,k=1):
        """u -1..1 links rechts, v -1..1 hoog"""
        th=u*math.radians(63)*k;hg=.245*k*(1-.16*abs(u)**3)-(.10*k*G(-(u/.16)**2) if v<0 else 0);z=.655+v*hg
        ra=.985+uit;nz_=max(.25,1-(max(0,z-.15)**2)*.36);return f(math.sin(th)*1.06*ra*nz_**.5,-math.cos(th)*.985*ra*nz_**.62-.04,z)
    def blad(k,uit,m,bol=0,n=30,q=12):
        me=bpy.data.meshes.new('b');bm=bmesh.new();rr=[]
        for j in range(q+1):
            r=[]
            for i in range(n+1):
                u=-1+2*i/n;v=-1+2*j/q;s=max(abs(u)**3.2,0);vv=v*math.sqrt(max(0,1-s**1.6))**.62 if abs(u)<1 else 0;r.append(bm.verts.new(bril(u,vv,uit+bol*(1-u*u)*(1-v*v),k)))
            rr.append(r)
        for p,r in zip(rr,rr[1:]):
            for i in range(n):
                try:bm.faces.new((p[i],p[i+1],r[i+1],r[i]))
                except:pass
        bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0004);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();o=bpy.data.objects.new('b',me);bpy.context.collection.objects.link(o);me.materials.append(M[m])
        if sum((x.normal for x in me.polygons),V((0,0,0))).y>0:me.flip_normals()
        for x in me.polygons:x.use_smooth=True
        return o
    rand=[]
    for i in range(48):
        def rp(t,k,uit):
            c_,s_=math.cos(t),math.sin(t);u=math.copysign(abs(c_)**.62,c_);v=math.copysign(abs(s_)**.62,s_);return bril(u*.985,v,uit,k)
        a_,b_=i/48*2*math.pi,(i+1)/48*2*math.pi;rand+=caps(rp(a_,1.05,.13),rp(b_,1.05,.13),H*.062,H*.062)+caps(rp(a_,1.05,.05),rp(b_,1.05,.05),H*.070,H*.070)
    gl=[PR(rand,'band',.0042,3200),blad(1.03,.150,'lens',.055)]
    bd=[]
    for i in range(29):
        t0,t1=[math.radians(62+236*q/29) for q in(i,i+1)]
        g2=lambda t:f(math.sin(t)*(1.13 if math.cos(t)>0 else 1.10),-math.cos(t)*(1.03 if math.cos(t)>0 else .93)+.02,.655-.07*(1-math.cos(t)));p,q=g2(t0),g2(t1);d=q-p;rt_=Matrix((d.normalized(),V((0,0,1)),d.normalized().cross(V((0,0,1))))).transposed().to_quaternion();bd.append(blok((p+q)/2,(d.length*1.15,H*.20,H*.035),'band',rt_,.0015))
    vast(join(gl+bd,'skibril'),'hoofd')
    bpy.ops.mesh.primitive_uv_sphere_add(segments=56,ring_count=36,radius=H*1.13,location=f(0,.05,.10));k=bpy.context.object;k.scale=(1.03,1.0,1.03);bpy.ops.object.transform_apply(location=True,rotation=False,scale=True);bm=bmesh.new();bm.from_mesh(k.data)
    bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=f(0,-.9,.52),plane_no=V((0,.62,1)).normalized(),clear_inner=True)
    for v in bm.verts:
        q=(v.co-hc)/H;v.co+=(v.co-hc).normalized()*H*(.035*max(0,math.cos(q.x*9))*ss_(q.z,.75,1.0)-.02*ss_(abs(q.x),.28,.34)*(1-ss_(abs(q.x),.36,.44))*ss_(q.z,.6,.8))
    bm.to_mesh(k.data);bm.free();x=k.modifiers.new('s','SOLIDIFY');x.thickness=H*.07;x.offset=-1;actief(k);bpy.ops.object.modifier_apply(modifier='s');bpy.ops.object.shade_smooth();k.data.materials.append(M['helm']);hl=[k]
    bv2=BVHTree.FromObject(k,bpy.context.evaluated_depsgraph_get());rn=[];no_=V((0,.62,1)).normalized();c0=f(0,-.9,.52)
    for i in range(49):
        a_=i/48*2*math.pi;d=V((math.sin(a_),-math.cos(a_),0));d=(d-no_*d.dot(no_)).normalized();p0=f(0,.05,.10);p0=p0-no_*(p0-c0).dot(no_)+no_*H*.01;r_=bv2.ray_cast(p0+d*H*3,-d)
        if r_[0]:rn.append(r_[0])
    q_=[]
    for a_,b_ in zip(rn,rn[1:]):q_+=caps(a_,b_,H*.045,H*.045)
    hl.append(PR(q_,'helmrand',.004,1600))
    for x_ in(-.33,-.11,.11,.33):
        r_=bv2.ray_cast(f(x_,-.25,2.5),V((0,0,-1)))
        if r_[0]:hl.append(blok(r_[0]+V((0,0,.000)),(H*.07,H*.42,H*.035),'helmrand',None,.002))
    vast(join(hl,'helm'),'hoofd')
mix_=lambda a,c,t:a+(c-a)*t
def haarvacht(o,len_,kam):
    """haar krijgt dezelfde vachtlagen als de vos"""
    me=o.data;mx=me.attributes.new('_MIX','FLOAT_COLOR','POINT');km=me.attributes.new('_KAM','FLOAT_VECTOR','POINT');dk=me.attributes.new('_DEK','FLOAT','POINT');og=me.attributes.new('_OOR','FLOAT','POINT')
    for v in me.vertices:
        k=V(kam(v.co));k=k-v.normal*k.dot(v.normal)*.85;mx.data[v.index].color=(0,0,len_,0);km.data[v.index].vector=k.normalized() if k.length>1e-4 else (0,0,-1)
def mens(b,J,B,M,vast):
    nk=J['nek'];H=B['k'];hc=nk+V((0,-.012,.035+H*.93));f=lambda x,y,z:hc+V((x*H,y*H,z*H));kind=b in('meisje','jongen');PR=lambda ob,m,vx,t:tri(fuse(ob,M[m],vx,3),t);ss_=lambda x,a,c:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(c-a))))
    K=[ball(f(0,.04,.12),H*.97,(.95,1.0,1.0)),ball(f(0,-.22,-.38),H*.72,(.98,.98,.90)),ball(f(0,-.50,-.74),H*.26,(1.15,1,.8))]+caps(f(0,-.84,.12),f(0,-1.02,-.17),H*.075,H*.105)+caps(f(-.34,-.80,.31),f(.34,-.80,.31),H*.13,H*.13)
    for sd in(-1,1):K+=[ball(f(sd*.40,-.55,-.27),H*.34,(1,.85,.95)),ball(f(sd*.075,-1.0,-.19),H*.065),ball(f(sd*.935,.10,-.04),H*.20,(.42,.85,1.25))]
    o=dicht(K,.0036,14,'mens_h');OOG=[f(sd*.345,-.755,.055) for sd in(-1,1)]
    def fm(p,n):
        q=(p-hc)/H;r=0
        for e in OOG:r-=H*.075*(1-ss_((p-e).length/H,.08,.25))
        r-=H*.012*(1-ss_(abs(q.z+.475+.05*math.cos(q.x*5)),.0,.035))*(1-ss_(abs(q.x),.20,.30))*ss_(-q.y,.5,.7)
        return r
    verplaats(o,fm);lo=tri(o,5200);lo.name='hoofd_mens';plat(lo);lo.data.materials.clear();lo.data.materials.append(M['huid']);g=[lo]
    for sd,e in zip((-1,1),OOG):
        kijk=V((sd*.03,-1,-.01)).normalized();rt_=V((0,0,1)).cross(kijk).normalized();OR=.196;e=e+V((0,H*.045,0));bol=ball(e,H*OR);bpy.ops.object.transform_apply(location=True,rotation=False,scale=True);bm=bmesh.new();bm.from_mesh(bol.data);ul=bm.loops.layers.uv.verify();hg=rt_.cross(kijk).normalized();hg=hg if hg.z>0 else -hg
        for q in bm.faces:
            for l in q.loops:
                d=(l.vert.co-e).normalized();a=math.acos(max(-1,min(1,d.dot(kijk))))/1.45;w=V((d.dot(rt_),d.dot(hg)));w=w/max(1e-5,w.length)*min(1,a)*.5;l[ul].uv=(.5+w.x,.5-w.y)
        bm.to_mesh(bol.data);bm.free();bol.data.materials.clear();bol.data.materials.append(M['mensoog']);actief(bol);bpy.ops.object.shade_smooth();g.append(bol)
        for boven in(1,0):
            o=ball(e,H*(OR+.018 if boven else OR+.012));bpy.ops.object.transform_apply(location=True,rotation=False,scale=True);bm=bmesh.new();bm.from_mesh(o.data);no=V((-sd*.04,.30 if boven else .40,1 if boven else -1)).normalized();co=e+V((0,-H*.16,H*(.108 if boven else -.118)))
            bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=co,plane_no=no,clear_inner=True);bm.to_mesh(o.data);bm.free();x=o.modifiers.new('s','SOLIDIFY');x.thickness=H*.016;actief(o);bpy.ops.object.modifier_apply(modifier='s');bpy.ops.object.shade_smooth();o.data.materials.append(M['huid']);g.append(o)
        from mathutils.bvhtree import BVHTree
        pt=[];n_=10
        for i in range(n_+1):
            t=-1.15+2.3*i/n_;pt.append(e+V((math.sin(t)*H*OR*1.02,-math.cos(t)*H*OR*1.06,H*(.104-.066*t*t))))
        g.append(PR([q for p,w in zip(pt,pt[1:]) for q in caps(p,w,H*.015,H*.015)],'rand',None,260))
    lo.data.update();bv=BVHTree.FromObject(lo,bpy.context.evaluated_depsgraph_get())
    for sd in(-1,1):
        br=[]
        for i in range(10):
            t=i/9;r_=bv.ray_cast(f(sd*(.17+.40*t),-3,.345+.075*math.sin(t*2.5)-.02*t),V((0,1,0)));br.append(r_[0]+V((0,-H*.004,0)))
        g.append(PR([q for i,(p,w) in enumerate(zip(br,br[1:])) for q in caps(p,w,H*(.036-.018*i/9),H*(.036-.018*(i+1)/9))],'haar2',.0018,500))
    def lijn(z0,dz,rr,m,x1):
        pt=[]
        for i in range(13):
            x=-x1+2*x1*i/12;z=z0-dz*math.cos(x/x1*1.45);r_=bv.ray_cast(f(x,-3,z),V((0,1,0)))
            if r_[0]:pt.append(r_[0]+V((0,-H*.002,0)))
        return PR([q for i,(p,w) in enumerate(zip(pt,pt[1:])) for q in caps(p,w,H*rr*(.5+.5*math.sin(math.pi*(i+.5)/12)),H*rr*(.5+.5*math.sin(math.pi*(i+1)/12)))],m,.0014,700)
    g+=[lijn(-.440,.075,.013,'mond',.27),lijn(-.476,.085,.030,'lip',.18),lijn(-.415,.055,.020,'lip',.17)]
    for n_ in('haar_kort','baard'):bpy.data.objects.remove(bpy.data.objects[n_],do_unlink=True)
    def uitkop(naam,obs,masker,len_,kam,t,dik):
        q=dicht(obs,.0042,5,naam);
        if dik:verplaats(q,lambda p,n:dik*max(0,min(1,masker((p-hc)/H)*6)))
        bm=bmesh.new();bm.from_mesh(q.data);bmesh.ops.delete(bm,geom=[v for v in bm.verts if masker((v.co-hc)/H)<0],context='VERTS');los=set(bm.verts);gr=[]
        while los:
            st=[los.pop()];c=list(st)
            while st:
                for e in st.pop().link_edges:
                    for w in e.verts:
                        if w in los:los.discard(w);st.append(w);c.append(w)
            gr.append(c)
        mx_=max(len(c) for c in gr);weg=[v for c in gr if len(c)<.15*mx_ for v in c]
        if weg:bmesh.ops.delete(bm,geom=weg,context='VERTS')
        for _ in range(14):
            nw={}
            for v in bm.verts:
                if v.is_boundary:
                    nb=[e.other_vert(v).co for e in v.link_edges if e.is_boundary]
                    if nb:nw[v]=v.co*.4+sum(nb,V((0,0,0)))/len(nb)*.6
            for v,c in nw.items():v.co=c
        bm.to_mesh(q.data);bm.free();tri(q,t);plat(q);q.data.materials.clear();q.data.materials.append(M['haar']);haarvacht(q,len_,kam)
        for v in q.data.vertices:
            c=list(q.data.attributes['_MIX'].data[v.index].color);c[2]=len_*ss_(masker((v.co-hc)/H),-.01,.16);q.data.attributes['_MIX'].data[v.index].color=c
        vast(q,'hoofd',naam)
    def mh(q):
        x,y,z=q;ax=abs(x);voor=ss_(-y,-.05,.55);lijn_=.50+.04*math.cos(x*3+.9)-.42*ss_(ax,.48,.86);zij=.02-.20*ss_(y,.05,.25);ach=-.62;g_=mix_(mix_(ach,zij,ss_(-y,-.45,-.15)),lijn_,voor)
        if ax>.72 and -.18<y<.34:g_=max(g_,.14)
        return (z-g_)*.9
    sw=[]
    for a_,b_,r1,r2 in((( -.52,-.62,.70),(.10,-.80,.80),.17,.20),((.10,-.80,.80),(.66,-.52,.66),.20,.13),((-.50,-.40,.84),(.30,-.55,.95),.20,.22),((-.30,-.05,.98),(.35,-.15,1.0),.22,.22)):sw+=caps(f(*a_),f(*b_),H*r1,H*r2)
    uitkop('haar_kort',[ball(f(0,.07,.14),H*1.03,(.95,1.0,1.0)),ball(f(0,.25,-.20),H*.86,(1.0,.95,1.0))]+sw,mh,.42,lambda c:((c.x-hc.x)*2+.35,(c.y-hc.y)*2.5-.1,-.75),2600,0)
    def mb(q):
        x,y,z=q;ax=abs(x);kaak=-.30-.30*ss_(-y,.30,.72)+.34*ss_(ax,.55,.90);m_=(kaak-z)*.9;snor=(1-(x/.37)**2-((z+.325+.35*x*x)/.085)**2)*.08 if y<-.6 else -1;mond=(1-(x/.29)**2-((z+.455)/.075)**2)*.08
        m_=max(m_,snor) if ax<.45 else m_;
        if y<-.6 and mond>0:m_=-mond
        return min(m_,(.25-y))
    uitkop('baard',[ball(f(0,.04,.12),H*.97,(.95,1.0,1.0)),ball(f(0,-.22,-.38),H*.725,(.985,.985,.905)),ball(f(0,-.50,-.74),H*.27,(1.15,1,.8)),ball(f(.40,-.55,-.27),H*.34,(1,.85,.95)),ball(f(-.40,-.55,-.27),H*.34,(1,.85,.95))],mb,.26,lambda c:((c.x-hc.x)*2,-.3,-1),1900,.0025)
    vast(join(g,'hoofd_mens'),'hoofd')
src=open('/home/claude/blend/rig.py').read();i0=src.index("def maak(b,uit):");i1=src.index("if __name__=='__main__':");m=src[i0:i1]
a=m.index("    L=[]\n    for n in 'RL':\n        L+=caps(J['dij'+n]");b_=m.index("    def strook(");c=m.index("    ZS=[]\n    for n,sd in(('R',-1),('L',1)):\n        h_");d=m.index("    # bewegingen")
e_=m.index("    # hoofd\n    H=B['k']")
m=m[:a]+m[b_:c]+"""    def vastmaak(o,bot,naam=None):
        if naam:o.name=naam
        w=o.matrix_world.copy();o.parent=A;o.parent_type='BONE';o.parent_bone=bot;bpy.context.view_layer.update();o.matrix_world=w;return o
    ss=lambda x,a,c:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(c-a))))
    hr=.108*D+(.012 if b in("vrouw","meisje") else 0);up=J['up'];h=J['heup'];nk=J['nek']
"""+m[e_:d]+"""    for n_ in('hoofd_vos','hoofd_mens','oren','oren_groot','helm','sproeten'):bpy.data.objects.remove(bpy.data.objects[n_],do_unlink=True)
    kh=nk+V((0,0,.035+B['k']*.93))
    for n_,l_ in(('staartjes',.45),('haar_lang',.45),('sjaal',.22)):
        o_=bpy.data.objects[n_];mw=o_.matrix_world.copy();haarvacht(o_,l_,lambda c:((c.x)*3,(c.y)*2+.2,-1.0))
    hd_bouw(b,A,J,W0 if 'W0' in dir() else R,B,M,huid,vastmaak,strook)
    mens(b,J,B,M,vastmaak)
    from mathutils.bvhtree import BVHTree as BT_
    o_=bpy.data.objects['rugzak'];ja=bpy.data.objects['jas'];bd=[]
    for k_,ms in enumerate(o_.data.materials):
        if ms and ms.name.startswith('donker'):
            bm=bmesh.new();bm.from_mesh(o_.data);bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.material_index==k_],context='FACES');bm.to_mesh(o_.data);bm.free();break
    bt=BT_.FromObject(ja,bpy.context.evaluated_depsgraph_get());rb_=h+up*B['r'];sb=B['sch']*.60
    for sd in(-1,1):
        P_=[]
        for i in range(9):
            q=bt.ray_cast(V((sd*sb,rb_.y+.10-.17*i/8,rb_.z+.3)),V((0,0,-1)));
            if q[0]:P_.append((q[0],q[1]))
        z0=P_[-1][0].z
        for i in range(1,15):
            u=i/14;q=bt.ray_cast(V((sd*(sb+.030*D*max(0,u-.45)**1.5*3),-1,z0-(z0-(h+up*B['r']*.34).z)*u)),V((0,1,0)))
            if q[0]:P_.append((q[0],q[1]))
        me=bpy.data.meshes.new('band');bm=bmesh.new();rr=[]
        for i,(c,n_) in enumerate(P_):
            t_=(P_[min(len(P_)-1,i+1)][0]-P_[max(0,i-1)][0]).normalized();z_=t_.cross(n_).normalized();rr.append([bm.verts.new(c+z_*w_+n_*o__) for w_,o__ in((-.021*D,-.004),(-.018*D,.010),(.018*D,.010),(.021*D,-.004))])
        for a_,b_ in zip(rr,rr[1:]):
            for k in range(3):bm.faces.new((a_[k],a_[k+1],b_[k+1],b_[k])).smooth=True
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();x=bpy.data.objects.new('band',me);bpy.context.collection.objects.link(x);me.materials.append(M['donker']);so=x.modifiers.new('s','SOLIDIFY');so.thickness=.002;actief(x);bpy.ops.object.modifier_apply(modifier='s');bd.append(x)
    for x in bd:vastmaak(x,'borst')
    bpy.context.view_layer.update();actief(o_,*bd);bpy.ops.object.join()
    bpy.data.objects.remove(bpy.data.objects['bril_vos'],do_unlink=True);H_=B['k']*1.16;hv=nk+V((0,-.022,.020+H_*.90));fv=lambda x,y,z:hv+V((x*H_,y*H_,z*H_));q_=[]
    for sd in(-1,1):
        c_=fv(sd*.40,-1.10,.085);pt=[c_+V((H_*.30*math.sin(t),H_*.16*abs(math.sin(t))*(1 if math.sin(t)*sd>0 else -.3),H_*.27*math.cos(t))) for t in [i/24*2*math.pi for i in range(25)]];q_+=[x for p,w in zip(pt,pt[1:]) for x in caps(p,w,H_*.032,H_*.032)]
        tp=[c_+V((sd*H_*.29,H_*.15,H_*.04)),fv(sd*.98,-.55,.17),fv(sd*1.16,.05,.20)];q_+=caps(tp[0],tp[1],H_*.03,H_*.03)+caps(tp[1],tp[2],H_*.03,H_*.024)
    pt=[fv(-.12+.24*i/6,-1.10-.10*math.sin(i/6*math.pi),.13+.03*math.sin(i/6*math.pi)) for i in range(7)];q_+=[x for p,w in zip(pt,pt[1:]) for x in caps(p,w,H_*.03,H_*.03)]
    vastmaak(tri(fuse(q_,M['montuur'],.0028,3),2600),'hoofd','bril_vos')
"""+m[d:]
m=m.replace("    def actie(naam,n,fn):\n","    def actie(naam,n,fn):\n        if naam not in WIL:DR[naam]=[];return\n").replace("export_texcoords=False","export_texcoords=True")
assert 'return None' in m
if os.environ.get('SRC'):print(m[:200]);print([l for l in m.split('\n') if 'W0' in l][:6])
exec(m)
if __name__=='__main__':
    for x in (sys.argv[1:] or ['man']):maak(x,OUT+x+'.glb')

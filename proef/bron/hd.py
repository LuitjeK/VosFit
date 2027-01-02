# Gedetailleerde skier op hetzelfde skelet: plooien en stof gebakken in textuur, vachtkop, skibril, handschoenen, skischoenen
import sys,os,math,numpy as np
import rig
from rig import *
from mathutils import noise as NZ
OUT='/home/claude/hd/';os.makedirs(OUT,exist_ok=True)
WIL=set((os.environ.get('WIL') or 'carve,treinsporen,hooglaag,stokinzet,zwaai').split(','))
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
    D=B['d'];up=J['up'];h=J['heup'];nk=J['nek'];new=lambda n,c,r:M.setdefault(n,mat(c,r,n))
    for n,c,r in(('rits','#0e1420',.5),('logo','#f4f6fa',.6),('zool','#15181f',.7),('schaal','#1c2436',.35),('klep','#2c3a58',.32),('messing','#c9a35a',.3),('staal','#c5ccd6',.25),('lens','#5a6bd8',.08),('band','#161c2b',.7),('oogwit','#f6f1e8',.25),('iris','#b5711d',.15),('pupil','#0b0a0c',.08),('neus','#15131a',.28),('lid','#c4561a',.8),('mond','#3a1c17',.7),('rand','#2a1712',.6),('pels','#ffffff',.9),('helm','#20304c',.3),('helmrand','#10141d',.6),('handsch','#171b26',.75),('grip','#14161c',.6),('pool','#2a2f3a',.35),('skitop','#1b2233',.3),('skikant','#c8b48a',.3)):new(n,c,r)
    SEGB=[('heup',h+V((0,0,.10)),h+V((0,0,.03)))]+[x for n in 'RL' for x in(('dij'+n,J['dij'+n]-V((0,0,.02)),J['knie'+n]),('scheen'+n,J['knie'+n],J['enk'+n]))]
    # ---- broek
    L=[]
    for n in 'RL':
        a,k,e=J['dij'+n],J['knie'+n],J['enk'+n];L+=caps(a,k,.096*D,.078*D)+caps(k,e+V((0,0,.155)),.077*D,.080*D)+caps(e+V((0,0,.175)),e+V((0,0,.135)),.083*D,.088*D)
    hr=.122*D
    o=dicht(L+[ball(h+V((0,.008,-.005)),hr,(1.14,.97,.85))],.0055,4,'broek_h')
    def fb(p,n):
        q='L' if p.x>0 else 'R';a,k,e=J['dij'+q],J['knie'+q],J['enk'+q];l1=(k-a).length;r=.0035*n3(p,11)+.002*n3(p,26,3)
        if p.z>k.z:r+=plooi(p,(a,k),[(.02,.07,.0055),(l1-.03,.07,.0075),(l1*.5,.12,.003)])
        else:r+=plooi(p,(k,e),[(.03,.06,.007),((e-k).length-.19,.09,.0105),(.17,.09,.004)])
        return r
    verplaats(o,lambda p,n:fb(p,n)*1.55);lo=kopie(o,'broek');tri(lo,7500);uv(lo);bak(o,lo,'broek',weef=1100,wd=.12);bpy.data.objects.remove(o,do_unlink=True)
    lo.data.materials.clear();lo.data.materials.append(M['broek']);weeg(lo,J,SEGB,True,4);huid.append(lo)
    # ---- jas met capuchon
    T=caps(h+up*.0,h+up*B['r']*.40,hr*1.10,B['ta']*1.16)+caps(h+up*B['r']*.40,h+up*B['r']*.74,B['ta']*1.16,B['bo']*1.07)+caps(h-up*.030,h+up*.03,hr*1.07,hr*1.10)
    T+=[ball(h+up*B['r']*.855,B['sch']*.63,(1.52,1.0,.76))]
    for n in 'RL':
        s_,e_,p_=J['sch'+n],J['elb'+n],J['pols'+n];T+=caps(s_,e_,.075*D,.064*D)+caps(e_,p_-(p_-e_)*.06,.063*D,.053*D)+caps(p_-(p_-e_)*.14,p_-(p_-e_)*.03,.054*D,.056*D)
    # capuchon: dikke rol om de nek, naar achter een zak
    ka=nk+V((0,.012,.0));pt=[ka+V((.098*math.sin(t),-.082*math.cos(t)+.012,-.018+.030*(1-math.cos(t)))) for t in [i*2*math.pi/18 for i in range(19)]]
    for i,(p,q) in enumerate(zip(pt,pt[1:])):
        r=.030+.016*(1-math.cos((i+.5)*2*math.pi/18))/2;T+=caps(p,q,r,r)
    T+=[ball(nk+V((0,.120,-.055)),.085,(1.25,.72,1.1))]
    o=dicht(T,.0055,4,'jas_h')
    zt_=lambda p:(p-h).dot(up)
    def fj(p,n):
        q='L' if p.x>0 else 'R';r=.0038*n3(p,10,2)+.0018*n3(p,27,7);s_,e_,w_=J['sch'+q],J['elb'+q],J['pols'+q]
        if seg(p,s_,w_)<.10*D and abs(p.x)>B['sch']*.98:
            l1=(e_-s_).length;r+=plooi(p,(s_,e_),[(l1-.01,.075,.0085),(.05,.06,.005),(l1*.55,.09,.003)]) if seg(p,s_,e_)<seg(p,e_,w_) else plooi(p,(e_,w_),[(.02,.06,.0075),((w_-e_).length-.06,.05,.0075),(.13,.08,.003)])
        else:
            z=(p-h).dot(up);ax=(h,h+up);dg=(p-h).dot(up)*1.0+p.x*(.55 if p.x>0 else -.55);r+=.0032*math.sin(dg/.030+n3(p,8,3)*3)*G(-((zt_(p)-B['r']*.42)/.13)**2);r+=plooi(p,ax,[(B['r']*.30,.10,.0060),(.02,.05,.0055),(B['r']*.72,.07,.0030)])*(.45+.8*abs(n.x))
        zt=(p-h).dot(up)
        if abs(p.x)<.011 and n.y<-.2 and zt<B['r']*.93:r=r*.3-.0035*(1-abs(p.x)/.011)
        if zt<.0:r+=.0035*(1 if -.040<zt<-.012 else 0)
        return r
    verplaats(o,lambda p,n:fj(p,n)*1.65);lo=kopie(o,'jas');tri(lo,13000);uv(lo);bak(o,lo,'jas',weef=1000,wd=.11);bpy.data.objects.remove(o,do_unlink=True);lo.data.materials.clear();lo.data.materials.append(M['jas'])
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
                f.append(bm.verts.new(loc+no*.0035))
            bm.faces.new(f)
        bmesh.ops.triangulate(bm,faces=bm.faces);bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=2,use_grid_fill=True);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();x=bpy.data.objects.new('logo',me);bpy.context.collection.objects.link(x);me.materials.append(m)
        for v in me.vertices:
            ok,loc,no,_=ob.ray_cast(v.co-richt*.3,richt,distance=.6)
            if ok:v.co=loc+no*.0022
        if sum((f.normal for f in me.polygons),V((0,0,0))).dot(richt)>0:me.flip_normals()
        for f in me.polygons:f.use_smooth=True
        return x
    Z.append(berg(h+up*B['r']*.70+V((.078,0,0)),.027,V((0,1,0)),V((1,0,0)),V((0,0,1)),lo,M['logo']))
    Z=[z for z in Z if z]
    for z in Z:
        if not z.data.uv_layers:z.data.uv_layers.new(name=lo.data.uv_layers[0].name)
    lo=join([lo]+Z,'jas')
    weeg(lo,J,[('heup',h-V((0,0,.05)),h+up*B['r']*.22),('borst',h+up*B['r']*.48,nk-up*.06)]+[x for n in 'RL' for x in(('arm'+n,J['sch'+n]+(J['elb'+n]-J['sch'+n])*.12,J['elb'+n]),('onder'+n,J['elb'+n],J['pols'+n]))],True,4);huid.append(lo)
    for o in huid:
        o.parent=A;m=o.modifiers.new('a','ARMATURE');m.object=A
    rest={k:A.data.bones[k].matrix_local.copy() for k,_ in BOT};W0=R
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
        vast(join(dl,'skischoen'+n),'voet'+n)
        a0=a+V((0,.004,-.02));b0=a+kd*.200;s2=[F_(caps(a0,b0,.062,.069)+caps(a0+V((0,-.012,.04)),b0+V((0,-.020,0)),.055,.057),'schaal',.0045,2000),F_(caps(a0+V((0,-.030,.05)),b0+kd*.030+V((0,-.032,0)),.040,.046),'klep',.0045,700)]
        for i,t in enumerate((.36,.66)):gesp(a0+(b0-a0)*t+V((0,-.008,0)),i+1,(.070,.078),kd,s2)
        bpy.ops.mesh.primitive_torus_add(major_radius=.071,minor_radius=.006,major_segments=36,minor_segments=6,location=a0+(b0-a0)*.90+V((0,-.010,0)));o=bpy.context.object;o.scale=(1,1.10,2.6);o.rotation_mode='QUATERNION';o.rotation_quaternion=kd.to_track_quat('Z','Y');bpy.ops.object.transform_apply(location=False,rotation=True,scale=True);o.data.materials.append(M['band']);s2.append(o)
        vast(join(s2,'schacht'+n),'scheen'+n)
        # ---- handschoen: vingers om de stok
        d=(J['pols'+n]-J['elb'+n]).normalized();c=J['pols'+n]+d*.050
        st=(rest['hand'+n].to_3x3()@W0['hand'+n].to_3x3().inverted()@V((sd*.16,.66,-.73)).normalized());ax=-st
        ri=(d-ax*d.dot(ax)).normalized();bu=ax.cross(ri).normalized()
        cn=c+ri*.018;H_=[ball(c-ri*.010,.040,(1,1,1))]+caps(c-ri*.012-ax*.018,c-ri*.006+ax*.022,.032,.034)
        for i in range(4):
            g=cn+ax*(.030-.0205*i);pv=None
            for k in range(7):
                t=math.radians(-95+210*k/6);p=g+(ri*math.cos(t)+bu*math.sin(t)*sd)*.0235
                if pv:H_+=caps(pv,p,.0118,.0114)
                pv=p
        H_+=caps(c-ri*.008+ax*.030-bu*sd*.014,cn+ax*.046+bu*sd*.010,.0155,.0125)
        hs=[F_(H_,'handsch',.0032,2600),F_(caps(J['pols'+n]-d*.035,J['pols'+n]+d*.022,.048,.042),'handsch',.005,500),F_(caps(J['pols'+n]-d*.040,J['pols'+n]-d*.028,.0505,.0505),'band',.005,300)]
        vast(join(hs,'hand'+n),'hand'+n)
        # ---- stok
        sl=(W0['hand'+n].translation.z+.02)/.70;e=cn+st*sl
        k=[cone(cn-st*.06,e,.0075,.0045),cone(cn+ax*.062,cn-ax*.066,.0150,.0125),cone(cn+ax*.078,cn+ax*.060,.0195,.0180),cone(e-st*.070,e-st*.060,.032,.026),cone(e-st*.058,e-st*.050,.014,.008),cone(cn-ax*.10,cn-ax*.30,.0079,.0074)]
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
        vast(join(sk,'ski'+n),'voet'+n)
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
        plat(lo);lo.data.materials.clear();lo.data.materials.append(M['vacht'] if lo.name=='kop' else M['pels']);dk=lo.data.attributes.new('_DEK','FLOAT','POINT')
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
src=open('/home/claude/blend/rig.py').read();i0=src.index("def maak(b,uit):");i1=src.index("if __name__=='__main__':");m=src[i0:i1]
a=m.index("    L=[]\n    for n in 'RL':\n        L+=caps(J['dij'+n]");b_=m.index("    def strook(");c=m.index("    ZS=[]\n    for n,sd in(('R',-1),('L',1)):\n        h_");d=m.index("    # bewegingen")
m=m[:a]+m[b_:c]+"""    def vastmaak(o,bot,naam=None):
        if naam:o.name=naam
        w=o.matrix_world.copy();o.parent=A;o.parent_type='BONE';o.parent_bone=bot;bpy.context.view_layer.update();o.matrix_world=w;return o
    ss=lambda x,a,c:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(c-a))))
    hr=.108*D+(.012 if b in("vrouw","meisje") else 0)
    hd_bouw(b,A,J,W0 if 'W0' in dir() else R,B,M,huid,vastmaak,strook)
"""+m[d:]
m=m.replace("    def actie(naam,n,fn):\n","    def actie(naam,n,fn):\n        if naam not in WIL:DR[naam]=[];return\n").replace("export_texcoords=False","export_texcoords=True")
assert 'return None' in m
q_="hx=-sn*.33*LL*k*(1-pl)";assert m.count(q_)==1;m=m.replace(q_,"hh=mix(.645,.89,t) if 'diep' in o else hh;hx=-sn*o.get('diep',.33)*LL*k*(1-pl)")
m=m.replace("SKI_=dict(hooglaag","SKI_=dict(carve=dict(T=3.4,A=32,diep=.66,dal=.34),hooglaag").replace("FOUT=dict(ploeg","FOUT=dict(carve=(),ploeg")
if os.environ.get('SRC'):print(m[:200]);print([l for l in m.split('\n') if 'W0' in l][:6])
exec(m)
if __name__=='__main__':
    for x in (sys.argv[1:] or ['man']):maak(x,OUT+x+'.glb')

# realistisch berglandschap: hoogtekaart met erosie, sneeuw en rots, naaldbos; als panorama voor in de app
import bpy,math,sys,random,numpy as np
from mathutils import Vector as V,noise as NZ
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES'
W=int(sys.argv[1]);SP=int(sys.argv[2]);uit=sys.argv[3];TN=math.tan(math.radians(13));rng=np.random.default_rng(7)
TB={}
# ruis op een raster
def val(x,y,sd):
    i=np.floor(x).astype(np.int64);j=np.floor(y).astype(np.int64);f=x-i;g=y-j;u=f*f*f*(f*(f*6-15)+10);v=g*g*g*(g*(g*6-15)+10)
    T=TB.setdefault(sd,None) if TB.get(sd) is not None else TB.__setitem__(sd,np.random.default_rng(sd).random((512,512))) or TB[sd];h=lambda a,b:T[a&511,b&511];return (h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v
def graat(x,y,f,okt,sd):
    h=0;a=1;w=1;s=0
    for o in range(okt):
        n=1-np.abs(val(x*f+o*11.3,y*f+o*7.7,sd+o)*2-1);n=n*n;h=h+n*a*w;s+=a;w=np.clip(n*1.5+.12,0,1);a*=.44;f*=2.03
    return h/s
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def hoogte(x,y):
    # camera op 0,0; berg op naar +y, dal naar -y
    wx=x+38*(val(x/90,y/90,91)-.5);wy=y+38*(val(x/90+5,y/90+9,92)-.5);r=np.hypot(x,y)
    b=np.where(y>0,y*TN*np.where(y<150,1,0)+np.where(y>=150,150*TN,0),np.maximum(-70,y*TN))
    e=ss(90,420,r);zij=ss(30,120,np.abs(x))
    return b+e*graat(wx,wy,1/330,9,5)**1.15*(390+60*ss(-50,300,y))-e*45+zij*ss(40,200,r)*14*val(x/40,y/40,17)+ss(18,60,np.abs(x))*2.2*val(x/9,y/9,18)*ss(12,40,r)
n=900;t=np.linspace(-1,1,n);ax=np.sign(t)*np.abs(t)**1.9*900;X,Y=np.meshgrid(ax,ax);Z=hoogte(X,Y)
me=bpy.data.meshes.new('t');vs=np.stack([X,Y,Z],-1).reshape(-1,3).astype(np.float32);I=np.arange(n*n).reshape(n,n);F=np.stack([I[:-1,:-1],I[:-1,1:],I[1:,1:],I[1:,:-1]],-1).reshape(-1,4)
me.vertices.add(len(vs));me.vertices.foreach_set('co',vs.ravel());me.loops.add(F.size);me.loops.foreach_set('vertex_index',F.ravel().astype(np.int32));me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,F.size,4,dtype=np.int32));me.update();me.validate()
me.polygons.foreach_set('use_smooth',np.ones(len(F),bool));te=bpy.data.objects.new('t',me);sc.collection.objects.link(te)
def M_(naam):
    m=bpy.data.materials.new(naam);m.use_nodes=True;return m,m.node_tree.nodes,m.node_tree.links
m,N,L=M_('berg');b=N['Principled BSDF'];geo=N.new('ShaderNodeNewGeometry');sep=N.new('ShaderNodeSeparateXYZ');L.new(geo.outputs['Normal'],sep.inputs[0])
tc=N.new('ShaderNodeTexCoord');n1=N.new('ShaderNodeTexNoise');n1.inputs['Scale'].default_value=.055;n1.inputs['Detail'].default_value=12;n1.inputs['Roughness'].default_value=.62;L.new(tc.outputs['Object'],n1.inputs['Vector'])
ad=N.new('ShaderNodeMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=.55;L.new(n1.outputs[0],ad.inputs[0]);L.new(sep.outputs['Z'],ad.inputs[2])
rp=N.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].position=.66;rp.color_ramp.elements[1].position=.80;L.new(ad.outputs[0],rp.inputs[0])
n2=N.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=.35;n2.inputs['Detail'].default_value=10;L.new(tc.outputs['Object'],n2.inputs['Vector']);r2=N.new('ShaderNodeValToRGB');r2.color_ramp.elements[0].color=(.055,.060,.075,1);r2.color_ramp.elements[1].color=(.25,.25,.28,1);r2.color_ramp.elements[0].position=.3;r2.color_ramp.elements[1].position=.72;L.new(n2.outputs[0],r2.inputs[0])
mx=N.new('ShaderNodeMixRGB');L.new(rp.outputs[0],mx.inputs[0]);L.new(r2.outputs[0],mx.inputs[1]);mx.inputs[2].default_value=(.90,.93,.97,1);L.new(mx.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.8
bu=N.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.55;bu.inputs['Distance'].default_value=3;L.new(n1.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal']);me.materials.append(m)
# spar met takken en sneeuw
def spar(sd):
    R=random.Random(sd);v=[];f=[];mi=[];h=1.
    def blad(a,z,l,hang,br):
        c,s=math.cos(a),math.sin(a);as_=[]
        def q(pts,m):k=len(v);v.extend(pts);f.append(tuple(range(k,k+len(pts))));mi.append(m)
        P_=lambda r,w,dz:(c*r-s*w,s*r+c*w,z+dz);hg=lambda t:-hang*t*t+.02*t;nt=max(4,int(l/.017))
        for i in range(nt):
            t=(i+.6)/nt;tl=br*1.55*(1-t*.62)*R.uniform(.75,1.15);b=.0068
            for sd in(-1,1):
                r0=l*t;r1=r0+tl*.75;w1=sd*tl;d0=hg(t);d1=d0-.012-R.random()*.012;q([P_(r0-b,0,d0),P_(r1-b*.3,w1,d1),P_(r1+b*.9,w1*.97,d1),P_(r0+b,0,d0)],0)
                q([P_(r0-b,0,d0-.010),P_(r1,w1*.8,d1-.016),P_(r0+b,0,d0-.010)],0)
        # sneeuw op de tak
        if R.random()<.90:
            k=len(v);n_=6;t0=R.uniform(.10,.30);t1=R.uniform(.80,1.0);ww=br*R.uniform(.62,1.05)
            for i in range(n_+1):
                t=t0+(t1-t0)*i/n_;w=ww*math.sin(math.pi*(i/n_*.86+.07))**.6*R.uniform(.75,1.15)*(1-t*.35);d=hg(t);v.extend([P_(l*t,-w,d-.008),P_(l*t,-w*.55,d+.012),P_(l*t,w*.55,d+.012),P_(l*t,w,d-.008)])
            for i in range(n_):
                for g in range(3):f.append((k+i*4+g,k+i*4+4+g,k+i*4+5+g,k+i*4+1+g));mi.append(2)
    la=34
    for i in range(la):
        t=i/la;z=.07+.90*t**.95;l=.235*(1-t)**.82*(.82+.36*R.random())+.012;nr=max(5,int(13*(1-t)+4))
        for j in range(nr):blad(j/nr*6.283+R.random()*.5+i*1.3,z+R.uniform(-.01,.01),l*R.uniform(.75,1.08),.10*(1-t)+.03,.040*(1-t)+.014)
    k=len(v)
    for z,r in((0,.016),(.95,.002)):
        for j in range(6):v.append((math.cos(j/6*6.283)*r,math.sin(j/6*6.283)*r,z))
    for j in range(6):f.append((k+j,k+(j+1)%6,k+6+(j+1)%6,k+6+j));mi.append(1)
    me=bpy.data.meshes.new('spar');me.from_pydata(v,[],f);me.materials.append(NA);me.materials.append(ST);me.materials.append(SN)
    for p,q in zip(me.polygons,mi):p.material_index=q;p.use_smooth=q==2
    return me
NA,N,L=M_('naald');b=N['Principled BSDF'];geo=N.new('ShaderNodeNewGeometry');sep=N.new('ShaderNodeSeparateXYZ');tc=N.new('ShaderNodeTexCoord');n1=N.new('ShaderNodeTexNoise');n1.inputs['Scale'].default_value=26;n1.inputs['Detail'].default_value=6;L.new(tc.outputs['Object'],n1.inputs['Vector']);L.new(geo.outputs['Normal'],sep.inputs[0])
ab=N.new('ShaderNodeMath');ab.operation='ABSOLUTE';L.new(sep.outputs['Z'],ab.inputs[0]);ad=N.new('ShaderNodeMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=1.1;L.new(n1.outputs[0],ad.inputs[0]);L.new(ab.outputs[0],ad.inputs[2]);rp=N.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].position=.98 if False else .95;rp.color_ramp.elements[1].position=1.0;dv=N.new('ShaderNodeMath');dv.operation='MULTIPLY';dv.inputs[1].default_value=.66;L.new(ad.outputs[0],dv.inputs[0]);L.new(dv.outputs[0],rp.inputs[0])
mx=N.new('ShaderNodeMixRGB');L.new(rp.outputs[0],mx.inputs[0]);mx.inputs[1].default_value=(.022,.050,.032,1);mx.inputs[2].default_value=(.86,.90,.96,1);L.new(mx.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.9
n9=N.new('ShaderNodeTexNoise');n9.inputs['Scale'].default_value=150;L.new(tc.outputs['Object'],n9.inputs['Vector']);bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.8;bp.inputs['Distance'].default_value=.02;L.new(n9.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
SN,N,L=M_('sneeuw');N['Principled BSDF'].inputs['Base Color'].default_value=(.88,.91,.96,1);ST,N,L=M_('stam');N['Principled BSDF'].inputs['Base Color'].default_value=(.06,.035,.02,1)
# zon en lucht
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;WN=w.node_tree.nodes;bg=WN['Background'];sk=WN.new('ShaderNodeTexSky');print([e.identifier for e in sk.bl_rna.properties['sky_type'].enum_items]);sk.sun_disc=False
ZON=V((-.62,-.56,.55)).normalized()  # x links, y = -z van three
sk.sun_elevation=math.asin(ZON.z);sk.sun_rotation=math.atan2(ZON.x,ZON.y);w.node_tree.links.new(sk.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.13
sl=bpy.data.lights.new('z','SUN');sl.energy=3.4;sl.angle=.01;sl.color=(1,.90,.76);so=bpy.data.objects.new('z',sl);so.rotation_euler=ZON.to_track_quat('Z','Y').to_euler();sc.collection.objects.link(so)
sparren=[spar(i) for i in range(4)]
if uit.startswith('boom'):
    # losse bomen als plaatje, zelfde zonlicht
    te.hide_render=True;sc.render.film_transparent=True;sc.render.resolution_x=W;sc.render.resolution_y=W*2;c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=1.08;co=bpy.data.objects.new('c',c);co.location=(0,-6,.51);co.rotation_euler=(math.pi/2,0,0);sc.collection.objects.link(co);sc.camera=co
    sc.cycles.samples=SP;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard';sc.view_settings.exposure=-.1
    for i,sm in enumerate(sparren[:3]):
        o=bpy.data.objects.new('b',sm);sc.collection.objects.link(o);sc.render.filepath=f'/home/claude/hd/boom{i}.png';bpy.ops.render.render(write_still=True);bpy.data.objects.remove(o)
    sys.exit()
R=random.Random(3);q=np.random.default_rng(3);m_=40000;a=q.random(m_)*6.283;r=26+440*q.random(m_)**1.35;x=np.cos(a)*r;y=np.sin(a)*r;z=hoogte(x,y);hel=np.hypot(hoogte(x+2,y)-z,hoogte(x,y+2)-z)/2;dens=val(x/34.+50,y/34.+50,33)
ok=(np.abs(x)>21+np.maximum(0,np.abs(y)-20)*.16)&(hel<1.0)&(dens>.50)&(z-np.where(y<150,y*TN,150*TN)<85);ix=np.nonzero(ok)[0][:5200];print('bomen',len(ix))
for k,i in enumerate(ix):
    o=bpy.data.objects.new('b',sparren[k%4]);s=R.uniform(6,11.5);o.scale=(s*R.uniform(.85,1.1),)*2+(s,);o.location=(x[i],y[i],z[i]-.2);o.rotation_euler=(0,0,R.random()*6.283);sc.collection.objects.link(o)
# waas in de verte
vl=w.node_tree.nodes
c=bpy.data.cameras.new('c');c.type='PANO';c.panorama_type='EQUIRECTANGULAR';c.latitude_min=math.radians(-25);c.latitude_max=math.radians(65);c.clip_end=5000;co=bpy.data.objects.new('c',c);co.location=(0,0,1.5);co.rotation_euler=(math.pi/2,0,0);sc.collection.objects.link(co);sc.camera=co
sc.render.resolution_x=W;sc.render.resolution_y=W//4;sc.cycles.samples=SP;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard'
vll=sc.view_layers[0];vll.use_pass_mist=True;w.mist_settings.start=60;w.mist_settings.depth=1100;w.mist_settings.falloff='LINEAR'
im=sc.render.image_settings;
im.file_format='PNG';im.color_depth='16';sc.render.filepath=f'/home/claude/hd/{uit}.png';bpy.ops.render.render(write_still=True)

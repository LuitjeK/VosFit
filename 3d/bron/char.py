import bpy, math, sys
from mathutils import Vector as V
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def hexc(h):
    h=h.lstrip('#');f=lambda c:(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)
    return tuple(f(int(h[i:i+2],16)/255) for i in(0,2,4))+(1,)
def mat(h,r=.6,name='m'):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=hexc(h);b.inputs['Roughness'].default_value=r;return m
def ball(p,r,s=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=r,location=p);o=bpy.context.object;o.scale=s;return o
def cone(a,b,r1,r2):
    a,b=V(a),V(b);d=b-a
    bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=r1,radius2=r2,depth=d.length,location=(a+b)/2)
    o=bpy.context.object;o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y');return o
def caps(a,b,r1,r2): return [ball(a,r1),ball(b,r2),cone(a,b,r1,r2)]
def fuse(obs,m,vox=.012,sm=6):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]
    if len(obs)>1:bpy.ops.object.join()
    o=bpy.context.object;bpy.ops.object.transform_apply(location=False,rotation=True,scale=True)
    if vox:
        r=o.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=vox
        s=o.modifiers.new('s','SMOOTH');s.iterations=sm;s.factor=.5
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
    for md in list(o.modifiers):bpy.ops.object.modifier_apply(modifier=md.name)
    bpy.ops.object.shade_smooth();o.data.materials.clear();o.data.materials.append(m);return o
# lichaam kijkt naar -Y. pose: dict met gewrichten
def ik(a,c,l1,l2,bend):
    a,c=V(a),V(c);d=c-a;D=min(d.length,(l1+l2)*.999);x=(l1*l1-l2*l2+D*D)/(2*D);h=math.sqrt(max(0,l1*l1-x*x))
    u=d.normalized();b=V(bend);b=(b-u*b.dot(u)).normalized();return a+u*x+b*h
def character(at=(0,0,0),style='speels',jacket='#ee6a1f',pants='#1b2a4a',helm='#d8324f',skin='#f0c3a0',hair='#6b4226',ponytail=False,pose=None,gear='helm',skis=False,scale=1,rot=0,fur='#ee6a1f'):
    before=set(bpy.data.objects)
    S={'speels':dict(leg=.34,th=.085,ca=.07,tor=.40,ch=.165,arm=.235,ar=.06,head=.215),
       'sportief':dict(leg=.45,th=.085,ca=.062,tor=.50,ch=.165,arm=.285,ar=.052,head=.128),
       'vos':dict(leg=.30,th=.085,ca=.07,tor=.40,ch=.165,arm=.23,ar=.058,head=.21)}[style]
    P=dict(drop=0,hipback=0,lean=0,hands=None,stance=.12,side=0,roll=0);P.update(pose or {})
    ank=.10;L=S['leg'];hz=ank+2*L-.01-P['drop']*L
    hip=V((P['side'],P['hipback'],hz));ln=math.radians(P['lean']);r=math.radians(P['roll'])
    up=V((math.sin(r),-math.sin(ln),math.cos(ln))).normalized();sh=hip+up*S['tor']
    jm,pm,sm=mat(jacket),mat(pants,.7),mat(skin,.5);dark=mat('#20283d',.45);white=mat('#ffffff',.6)
    legs=[];boots=[];feet=[]
    for sd in(-1,1):
        a=V((sd*P['stance'],0,ank+.03));h=hip+V((sd*.085,0,0));k=ik(h,a,L,L,(sd*P.get('knie',.18),-1,0))
        legs+=caps(h,k,S['th']*1.12,S['th'])+caps(k,a,S['th'],S['ca']);feet.append(a)
        boots.append(fuse(caps(a+V((0,.01,.03)),a+V((0,0,-.06)),S['ca']*1.12,S['ca']*1.1)+caps(a+V((0,.02,-.065)),a+V((0,-.13,-.075)),.062,.055),dark,.01,3))
    fuse(legs+[ball(hip,.145,(1.1,.95,.8))],pm)
    if P.get('spier'):
        gl=mat('#ff5a2a',.4);n=gl.node_tree.nodes['Principled BSDF'];n.inputs['Emission Color'].default_value=hexc('#ff4a1a');n.inputs['Emission Strength'].default_value=.55
        for sd in(-1,1):
            h=hip+V((sd*.085,0,0));a=V((sd*P['stance'],0,ank+.03));k=ik(h,a,L,L,(sd*P.get('knie',.18),-1,0));o=(k-h);fr=V((0,-.6,1)).normalized()*.03
            fuse(caps(h+o*.25+fr,h+o*.82+fr,.082,.07),gl)
        fuse([ball(hip+V((sd*.075,.052,-.005)),.112) for sd in(-1,1)],gl)
    tor=caps(hip+up*.06,sh-up*.10,.155,S['ch'])+[ball(sh-up*.04,.12,(1.45,.9,.7))]
    hands=[]
    for i,sd in enumerate((-1,1)):
        s=sh+V((sd*.175,0,0))-up*.045
        hd=V(P['hands'][i]) if P['hands'] else V((sd*.30,-.03,sh.z-S['arm']*1.85))
        d=hd-s
        if d.length>S['arm']*1.98:hd=s+d.normalized()*S['arm']*1.98
        e=ik(s,hd,S['arm'],S['arm'],(sd*.7,.5,-.5));tor+=caps(s,e,S['ar']*1.15,S['ar'])+caps(e,hd,S['ar'],S['ar']*.86);hands.append(hd)
        fuse([ball(hd+(hd-e).normalized()*.045,S['ar']*1.12)],dark if gear=='helm' or style=='vos' else sm,None)
    fuse(tor,jm)
    # witte streep + kraag
    c=sh+up*.035;fuse(caps(c-up*.05,c+up*.0,.095,.085),white if style!='vos' else mat('#d8324f'),None)
    H=S['head'];hc=sh+up*(.05+H*.92);hc=hc+V((0,-.015-.03*math.sin(ln),0))
    f=lambda x,y,z:hc+V((x*H,y*H,z*H))
    if style=='vos':
        fm=mat(fur,.75);ball_=fuse([ball(hc,H,(1.08,.95,.92))],fm,None)
        fuse([ball(f(0,-.62,-.32),H*.52,(1.25,.95,.75))],white,None)
        fuse([ball(f(0,-1.13,-.2),H*.13,(1.2,.9,.9))],dark,None)
        for sd in(-1,1):
            fuse([cone(f(sd*.55,.05,.62),f(sd*.82,.05,1.42),H*.40,H*.04)],fm,None)
            fuse([cone(f(sd*.57,-.16,.68),f(sd*.79,-.14,1.22),H*.24,H*.02)],mat('#ffd9c2'),None)
            fuse([ball(f(sd*.42,-.84,.14),H*.115,(.85,.5,1.15))],dark,None)
        pth=[(0,.10,-.02),(.05,.24,.0),(.12,.36,.10),(.18,.42,.25),(.21,.41,.40)];rr=[.04,.065,.09,.095,.075];tl=[]
        for i in range(4):tl+=caps(hip+V(pth[i]),hip+V(pth[i+1]),rr[i],rr[i+1])
        fuse(tl,fm);fuse(caps(hip+V((.21,.41,.41)),hip+V((.20,.37,.53)),.078,.028),white)
    else:
        fuse([ball(hc,H,(.96,.95,1.03))],sm,None)
        for sd in(-1,1):
            if gear!='bril':fuse([ball(f(sd*.33,-.90,.02),H*.10,(.85,.45,1.25))],dark,None)
            fuse([ball(f(sd*.52,-.76,-.25),H*.13,(1,.4,.7))],mat('#ee9a86'),None)
            fuse([ball(f(sd*.96,0,-.05),H*.15)],sm,None)
        fuse([ball(f(0,-.98,-.12),H*.09)],sm,None)
        # glimlach
        cu=bpy.data.curves.new('s','CURVE');cu.dimensions='3D';cu.bevel_depth=H*.03;sp=cu.splines.new('POLY');sp.points.add(8)
        for i in range(9):
            a=math.radians(-40+10*i);x=.27*math.sin(a)*1.3;z=-.30-.13*math.cos(a);y=-math.sqrt(max(0,.93-x*x-z*z*.9));p=f(x,y,z);sp.points[i].co=(*p,1)
        o=bpy.data.objects.new('s',cu);bpy.context.collection.objects.link(o);cu.materials.append(dark)
        hm=mat(hair,.8)
        if gear=='helm':
            shell(hc,H*1.13,mat(helm,.25),.12)
            fuse([ball(f(0,-.93,.52),H*.36,(1.75,.55,.8))],mat('#20283d',.3),None);fuse([ball(f(0,-1.03,.52),H*.30,(1.75,.55,.75))],mat('#8fd3ff',.08),None)
        else: shell(hc,H*1.09,hm,.30)
        if ponytail:
            for sd in(-1,1):fuse(caps(f(sd*.9,.15,-.35),f(sd*1.08,.05,-1.15),H*.17,H*.10),hm,None)
    if skis:
        for a in feet:
            pts=[(.50,0),(-.55,0),(-.68,.03),(-.76,.09)]
            for (y1,z1),(y2,z2) in zip(pts,pts[1:]):
                bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;d=V((0,y2-y1,z2-z1));o.scale=(.085,d.length+.01,.018)
                o.location=(a.x,(y1+y2)/2,.012+(z1+z2)/2);o.rotation_euler=(math.atan2(-(z2-z1),-(y2-y1)) if z2!=z1 else 0,0,0);o.data.materials.append(mat('#ffcf3f',.25))
        for h,sd in zip(hands,(-1,1)):
            fuse(caps(h+V((0,-.03,.09)),h+V((sd*.10,.42,-.42)),.010,.008),mat('#c9d2e0',.3),None)
    new=[o for o in bpy.data.objects if o not in before]
    e=bpy.data.objects.new('root',None);bpy.context.collection.objects.link(e)
    for o in new:o.parent=e
    e.location=at;e.scale=(scale,)*3;e.rotation_euler=(0,0,math.radians(rot));return e
def shell(c,r,m,cut):
    o=ball(c,r);bpy.ops.object.transform_apply(location=False,rotation=True,scale=True);me=o.data
    import bmesh;b=bmesh.new();b.from_mesh(me)
    # weg: gezicht (voor en onder de haarlijn) en nek
    k=[v for v in b.verts if (v.co.y<-.05*r and v.co.z<cut*2.2*r) or v.co.z<-.45*r]
    bmesh.ops.delete(b,geom=k,context='VERTS');b.to_mesh(me);b.free()
    s=o.modifiers.new('t','SOLIDIFY');s.thickness=r*.08;bpy.ops.object.shade_smooth();me.materials.append(m)
def stage(w,h,cam,look,lens=50,bg='#d9ecf9',ground='#f4f8fd',samples=40,transparent=False):
    sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=samples;sc.cycles.use_denoising=True;sc.render.resolution_x=w;sc.render.resolution_y=h
    sc.view_settings.view_transform='Standard';sc.render.film_transparent=transparent
    wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;n=wd.node_tree.nodes['Background'];n.inputs[0].default_value=hexc(bg);n.inputs[1].default_value=.75
    if ground:
        bpy.ops.mesh.primitive_plane_add(size=60);bpy.context.object.data.materials.append(mat(ground,.9))
    bpy.ops.object.light_add(type='AREA',location=(-2.5,-3,4));l=bpy.context.object;l.data.energy=190;l.data.size=2.5;l.rotation_euler=(V((0,0,.6))-l.location).to_track_quat('-Z','Y').to_euler()
    bpy.ops.object.camera_add(location=cam);c=bpy.context.object;c.data.lens=lens;c.rotation_euler=(V(look)-V(cam)).to_track_quat('-Z','Y').to_euler();sc.camera=c
def render(p):bpy.context.scene.render.filepath=p;bpy.ops.render.render(write_still=True)
SQ=dict(drop=.75,hipback=.24,lean=34,stance=.15)
def sq(h,y):return dict(SQ,hands=[(-.13,y,h),(.13,y,h)])

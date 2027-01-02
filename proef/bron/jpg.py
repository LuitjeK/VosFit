from PIL import Image,ImageFilter
import numpy as np
a=Image.open('/home/claude/hd/pano.png').convert('RGB');x=np.array(a).astype(float)/255;H,W=x.shape[:2]
# lichte waas aan de horizon, zachte wolkenslierten en iets warmer licht
la=65-90*np.arange(H)/H
rng=np.random.default_rng(5)
def nz(f,s):
    from PIL import Image as I
    g=(rng.random((max(2,int(H/W*f*s)),f))*255).astype('uint8');g=np.concatenate([g,g[:,:1]],1);return np.array(I.fromarray(g).resize((W,H),I.BICUBIC)).astype(float)/255
n=nz(9,5)*.45+nz(22,6)*.28+nz(60,7)*.17+nz(150,7)*.10
lucht=np.clip((x[...,2]-x[...,0]-.10)*6,0,1)*(x[...,2]>.45)
wolk=np.clip((n-.50)*4.2,0,1)*np.clip((la-6)/14,0,1)[:,None]*lucht*.62
x=x*(1-wolk[...,None])+np.array([.97,.975,.99])*wolk[...,None]
m=np.exp(-((la-3)/9)**2)[:,None]*.16;x=x*(1-m[...,None])+np.array([.84,.90,.97])*m[...,None]
x=np.clip(x*np.array([1.03,1.0,.985]),0,1)
b=Image.fromarray((x*255).astype('uint8')).filter(ImageFilter.GaussianBlur(W/4096*1.3));b.save('/home/claude/hd/pano.jpg',quality=88)

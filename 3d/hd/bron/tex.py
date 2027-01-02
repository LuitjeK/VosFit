# textuurplaatjes klaarzetten: schaduw iets zachter, webp
import sys,os,numpy as np
from PIL import Image,ImageFilter
for b in sys.argv[1:]:
    for q in('jas','broek'):
        A=np.asarray(Image.open(f'/home/claude/hd2/{b}_{q}_ao.png').convert('L'));N_=np.asarray(Image.open(f'/home/claude/hd2/{b}_{q}_normal.png').convert('RGB'));fout=(A<26)|(N_[...,2]<132);fout=np.asarray(Image.fromarray((fout*255).astype('uint8')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(4)))/255
        for s in('normal','ao'):
            i=Image.open(f'/home/claude/hd2/{b}_{q}_{s}.png').convert('RGB')
            a_=np.asarray(i).astype(float);vl=np.array([128,128,255]) if s=='normal' else np.maximum(a_,150);i=Image.fromarray((a_*(1-fout[...,None])+vl*fout[...,None]).astype('uint8'))
            if s=='ao':i=Image.fromarray((255*(.34+.66*np.asarray(i.convert('L'))/255)).astype('uint8'));i=i.resize((512,512),3)
            f=f'/home/claude/vosfit/3d/hd/{b}_{q}_{s}.webp';i.save(f,quality=86 if s=='normal' else 74,method=6);print(f,os.path.getsize(f))

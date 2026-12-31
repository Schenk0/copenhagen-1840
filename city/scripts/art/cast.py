"""Model street residents. Usage: blender -b -P cast.py -- CACHE DEST [person ids]."""
import sys,time
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from sewing import *
from expression import combine,split_face
from portraits import Sitter,portraits
from dress import dress
from baggage import satchel,basket,apron
from hats import hat as put_on
from lasts import boots,trousers
from tailoring import jacket,sleeves,collar
from watch import uniform
from torve import trader
from habit import outfit

# Coat cut, wool, legs, neck cloth, girth, hat and boots.
men=[
    ('frock','273c48','aa9472','432b29',.066,'silk',False),
    ('vest','714330','443b31','73452c',.48,'flat',True),
    ('frock','443b34','393533','272220',.1,'stove',False),
    ('vest','6e634c','534635','593629',.91,'knit',False),
    ('short','313f4a','887c5e','c9b894',.13,'tar',True),
    ('tails','302f29','b5a488','e6ddc9',0,'beaver',False),
]
walking_suits={i for i,(cut,*_) in enumerate(men) if cut in ('frock','tails')}


def errand_boy(p):
    # Klæstrup shows a peaked cap, short dark coat and pale stockings.
    colour='384449'
    boots(p,stockings=True)
    trousers(p,'42403a',high=True)
    jacket(p,colour,'short',.06)
    sleeves(p,colour,WOOL+COAT)
    collar(p,colour,'ad643d')
    put_on(p,'school')
    # The adult rig is reduced to a height of 1.36 m in the scene. The
    # growing child's skull has nearly reached its adult dimensions.
    for i,(x,z,y) in enumerate(p.pos):
        part=int(p.roles[i][0]*32)
        if part in (HEAD,EYE):
            p.pos[i]=(1.225*x,1.183*z,1.633+(y-1.633)*1.163)


def fit(cache,which,coarse=False):
    p=Pattern(8184+which*23,coarse)
    sitter=Sitter(cache,p,which)
    sitter.face()
    sitter.hands(20<=which<=22)
    if which in (23,24):
        elder=which==23
        colour='242423' if elder else '40332f'
        boots(p)
        trousers(p,'342f2b' if elder else '877765')
        start=len(p.pos)
        jacket(p,colour,'tails' if elder else 'frock',.199 if elder else .053)
        sleeves(p,colour,WOOL+COAT)
        collar(p,colour,'e4d7b8' if elder else '302a28')
        for i in range(start,len(p.pos)):
            part,code=p.roles[i]
            if int((1-code)*128)==PRINT+VEST:
                p.roles[i]=(part,1-(WOOL+.5)/128)
                p.rgba[i]=(*rgb('302e2a' if elder else '352d29'),1.)
    elif which>=20:
        outfit(p,which)
    elif which==19:
        errand_boy(p)
    elif which>=14:
        boots(p,woman=True)
        trader(p,which)
    elif which in (12,13):
        uniform(p)
    elif which<6:
        cut,coat,legs,neck,bulk,hat,high=men[which]
        walking=which in walking_suits
        boots(p,high=high,walking=walking)
        trousers(p,legs,high,cut in ['short','vest'],walking)
        jacket(p,coat,cut,bulk,walking)
        if cut=='vest':
            sleeves(p,'d4c7a6',COTTON,'rolled' if high else 'shirt')
        else:
            sleeves(p,coat,WOOL+COAT,'walking' if walking else 'coat')
        collar(p,coat,neck,cut!='vest')
        put_on(p,hat)
        if which==0:satchel(p)
        if which==1:apron(p)
    else:
        boots(p,woman=True)
        dress(p,which)
        if which in (7,11):basket(p,which==11)
    return p


def main():
    directory,dest,*people=sys.argv[sys.argv.index('--')+1:]
    empty()
    rays=int(os.environ.get('RAYS','18'))
    lod=int(os.environ.get('LOD','1'))
    for i in list(map(int,people)) or range(len(portraits)):
        start=time.time()
        pattern=fit(Path(directory),i)
        full=pattern.object('person'+str(i),rays)
        if lod:
            # Thin open strands resist collapse. Omit them before reducing
            # or Blender can spend the entire budget on flyaway hairs.
            mid=reduce(full,9750,full.name+'_mid',pattern.flyaways)
            tags=mid.data.uv_layers['Part'].data
            skin=sum(int((1-tags[face.loop_start].uv.y)*128)==FACE for face in mid.data.polygons)
            if skin<96:
                raise ValueError(f'{mid.name} lost its facial silhouette during decimation')
            proxy=fit(Path(directory),i,True).object('proxy',3)
            reduce(proxy,1850,full.name+'_far')
            bpy.data.objects.remove(proxy,do_unlink=True)
        face,(locks,lashes)=split_face(full,pattern)
        if lod:
            reduce(full,20400,full.name+'_close',locks)
            combine(reduce(face,5700,face.name+'_close',lashes))
            if i in walking_suits:
                # Preserve the hair, finger joints and trim at full detail.
                # Collapse the fine sampling grid used for the crease bake.
                name,pattern_mesh=full.name,full.data
                suit=reduce(full,96000,name+'_fit')
                bpy.data.objects.remove(full,do_unlink=True)
                bpy.data.meshes.remove(pattern_mesh)
                suit.name=suit.data.name=name
        combine(face)
        print('Finished',i,len(pattern.pos),round(time.time()-start,2),'seconds',flush=True)
    export(dest)


if __name__=='__main__':main()

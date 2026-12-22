"""Model street residents. Usage: blender -b -P cast.py -- CACHE DEST [person ids]."""
import sys,time
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from sewing import *
from portraits import Sitter,portraits
from dress import dress
from baggage import satchel,basket,apron
from hats import hat as put_on
from lasts import boots,trousers
from tailoring import jacket,sleeves,collar
from watch import uniform
from torve import trader

# Coat cut, wool, legs, neck cloth, girth, hat and boots.
men=[
    ('frock','263446','706856','ebe0ca',.05,'stove',False),
    ('vest','714330','443b31','73452c',.48,'flat',True),
    ('frock','443b34','393533','272220',.1,'stove',False),
    ('vest','6e634c','534635','593629',.91,'knit',False),
    ('short','313f4a','887c5e','c9b894',.13,'tar',True),
    ('tails','302f29','b5a488','e6ddc9',0,'beaver',False),
]


def fit(cache,which,coarse=False):
    p=Pattern(8184+which*23,coarse)
    sitter=Sitter(cache,p,which)
    sitter.face()
    sitter.hands(which in (7,11))
    if which>=14:
        boots(p,woman=True)
        trader(p,which)
    elif which in (12,13):
        uniform(p)
    elif which<6:
        cut,coat,legs,neck,bulk,hat,high=men[which]
        boots(p,high=high)
        trousers(p,legs,high,cut in ['short','vest'])
        jacket(p,coat,cut,bulk)
        if cut=='vest':
            sleeves(p,'d4c7a6',COTTON,'rolled' if high else 'shirt')
        else:
            sleeves(p,coat,WOOL+COAT)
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
            reduce(full,23800,full.name+'_close')
            reduce(full,9750,full.name+'_mid')
            proxy=fit(Path(directory),i,True).object('proxy',3)
            reduce(proxy,1850,full.name+'_far')
            bpy.data.objects.remove(proxy,do_unlink=True)
        print('Finished',i,len(pattern.pos),round(time.time()-start,2),'seconds',flush=True)
    export(dest)


if __name__=='__main__':main()

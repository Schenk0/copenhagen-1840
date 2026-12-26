"""A seamless data tile of twisted locks, guard hairs and colour mottling."""
from pathlib import Path
from sys import argv
from PIL import Image
import numpy as np
from scipy.ndimage import gaussian_filter,map_coordinates
from scipy.spatial import cKDTree

rng=np.random.default_rng(832)
N=384
grid=np.indices((N,N))/N

def grain(width):
    data=gaussian_filter(rng.normal(size=(N,N)),width,mode='wrap')
    return data/data.std()

warp=np.stack([grain(6)*2.8+grain(1.48)*.9,grain(8)*3.1+grain(1.2)*.61])
d=cKDTree(rng.random((1091,2)),boxsize=1).query((grid+warp/N).transpose(1,2,0)%1,k=2)[0]
rolls=np.sqrt(np.clip((d[:,:,1]-d[:,:,0])/.014,0,1))
curls=map_coordinates(grain((.522,2.77)),grid*N+warp*1.35,mode='grid-wrap')
wool=.26+rolls*.39+.074*curls+.044*grain(.74)
hair=.496+.146*grain((.22,8.2))+.067*grain((.31,1.4))
flecks=.498+.167*grain(15)+.061*grain(2)+.052*grain(.41)
rgb=np.stack([wool,hair,flecks],axis=-1)
Image.fromarray(np.uint8(np.clip(rgb,0,1)*255)).save(Path(argv[1])/'grain.webp',lossless=True)

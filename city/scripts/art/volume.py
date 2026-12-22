"""Small signed-distance sculpting tools for continuous organic surfaces.

Work on one side of the sagittal plane, in metres. Only evaluate a primitive
in its bounding box. March a reflected copy at the end so normals continue
across the crest and belly. Positive distances are outside the skin.
"""
import numpy as np
from math import cos,sin,hypot,atan2
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import gaussian_filter
from skimage.measure import marching_cubes
from fast_simplification import simplify


class Volume:
    def __init__(self,box,step):
        self.step=step
        self.axes=[np.arange(a,b+step,step,dtype=np.float32) for a,b in box]
        self.data=np.full([len(v) for v in self.axes],.3,dtype=np.float32)

    def crop(self,lower,upper,blend):
        margin=blend+4*self.step
        sl=[]
        for axis,a,b in zip(self.axes,lower,upper):
            i,j=np.searchsorted(axis,[a-margin,b+margin])
            sl.append(slice(i,j))
        return self.data[tuple(sl)],np.ix_(*(v[s] for v,s in zip(self.axes,sl)))

    @staticmethod
    def add(data,value,blend,cut=False):
        if cut:
            value=-value
        if blend>0:
            s=np.maximum(0.,blend-np.abs(data-value))
            s=s*s*(.25/blend)
        else:
            s=0.
        data[:]=np.maximum(data,value)+s if cut else np.minimum(data,value)-s

    def oval(self,p,r,angle=0,blend=.018,cut=False,tilt=0):
        dx,dy,dz=r
        c,s=cos(angle),sin(angle)
        cs,sn=cos(tilt),sin(tilt)
        width=hypot(cs*dx,sn*dz)
        margin=(hypot(c*width,s*dy),hypot(s*width,c*dy),hypot(sn*dx,cs*dz))
        data,(x,y,z)=self.crop(np.subtract(p,margin),np.add(p,margin),blend)
        x,y,z=x-p[0],y-p[1],z-p[2]
        t=x*c+y*s
        a=(t*cs+z*sn)/dx if tilt else t/dx
        b=(y*c-x*s)/dy
        d=(z*cs-t*sn)/dz if tilt else z/dz
        u=a*a+b*b+d*d
        # First-order Euclidean distance, even on a long slim muscle.
        length=np.sqrt(a*a/(dx*dx)+b*b/(dy*dy)+d*d/(dz*dz))
        value=(u-1)/(np.sqrt(u)+1.00001)*np.sqrt(u+.00001)/np.maximum(.002,length)
        self.add(data,value,blend,cut)

    def line(self,a,b,width,radius=None,blend=.019,cut=False):
        mid=np.add(a,b)*.5
        dx,dy,dz=np.subtract(b,a)
        self.oval(mid,(.5*hypot(dx,dy,dz),width,radius or width),atan2(dy,dx),blend,cut,atan2(dz,hypot(dx,dy)))

    def loft(self,points,blend=.044,p=(0.,0.,0.),angle=0.,cut=False):
        # distance along centre line, lower and upper silhouette, half-breadth,
        # and optionally the displacement from the centre plane.
        c,s=cos(angle),sin(angle)
        values=np.array([list(row) if len(row)>4 else [*row,0.] for row in points])
        stations=values[:,0]
        other=values[:,1:]
        x=stations[:,None]*c-other[:,:2]*s+p[0]
        y=stations[:,None]*s+other[:,:2]*c+p[1]
        lower=(x.min()-.019,y.min()-.019,p[2]+(other[:,3]-other[:,2]).min())
        upper=(x.max()+.019,y.max()+.019,p[2]+(other[:,3]+other[:,2]).max())
        data,(x,y,z)=self.crop(lower,upper,blend)
        x,y=x-p[0],y-p[1]
        u=x*c+y*s
        v=y*c-x*s
        t=np.clip(u,stations[0],stations[-1])
        a,b,d,w=np.moveaxis(PchipInterpolator(stations,other)(t).astype(np.float32),-1,0)
        r=np.maximum(.0005,(b-a)*.5)
        z=z-p[2]
        v=(v-(b+a)*.5)/r
        lateral=(z-w)/d
        u2=v*v+lateral*lateral
        f=np.maximum(.1,np.sqrt((v/r)**2+(lateral/d)**2))
        value=(np.sqrt(u2)-1)*np.sqrt(u2+.0001)/f
        # End closure beyond the first and last section.
        delta=np.maximum(stations[0]-u,u-stations[-1]).astype(np.float32)
        d=np.minimum(0.,np.maximum(delta,value))+np.sqrt(np.maximum(0.,value)**2+np.maximum(0.,delta)**2)
        self.add(data,d,blend,cut)

    def skin(self,count,sigma=.58):
        if sigma:
            gaussian_filter(self.data,sigma,output=self.data,mode='mirror')
        # Mirror only the extracted surface. Vertices on the symmetry plane
        # are welded exactly and need no later cleanup in Blender.
        # Blend over the broad muscle groups, preserving the eyelids,
        # nostrils, tendons and the joint at the back of the knee.
        if sigma:
            r=round((.95-self.axes[0][0])/self.step)
            sub=self.data[:r]
            more=gaussian_filter(sub,sigma*2.88,mode='mirror')
            u=np.clip((.947-self.axes[0][:r])/.244,0,1)
            t=np.clip((self.axes[1]-.483)/.317,0,1)
            sub+=(more-sub)*(u[:,None]*t[None,:])[:,:,None]
        v,f,_,_=marching_cubes(self.data,0.,spacing=(self.step,)*3,allow_degenerate=False,gradient_direction='ascent')
        v+=np.array([a[0] for a in self.axes])
        z=v[:,2]
        seam=np.abs(z)<self.step*.004
        z[seam]=0
        other=np.flatnonzero(~seam)
        reverse=np.arange(len(v),dtype=np.int32)
        reverse[other]=np.arange(len(other))+len(v)
        points=np.concatenate([v,v[other]*[1.,1.,-1.]])
        faces=np.concatenate([f,reverse[f[:,::-1]]])
        print(len(faces),'triangles before retopology',flush=True)
        if count<len(faces):
            points,faces=simplify(points,faces,target_count=count,agg=6.9)
        # Relax small irregularities introduced by triangle decimation.
        from scipy.sparse import coo_array
        n=len(points)
        w=np.ones(len(faces)*3,dtype=np.float32)
        edges=(faces.ravel(),faces[:,[1,2,0]].ravel())
        matrix=coo_array((w,edges),shape=(n,n)).tocsr()
        degree=np.maximum(matrix.sum(axis=1),1)[:,None]
        for k in [.35,.35,-.34,.33,.32,-.34]:
            points+=k*(matrix@points/degree-points)
        # Face winding is the same on the two halves.
        a,b,c=points[faces].transpose(1,0,2)
        volume=(a*np.cross(b,c)).sum()/6
        if volume<0:faces=faces[:,::-1]
        print('Enclosed volume %.4f, %d faces'%(abs(volume),len(faces)),flush=True)
        return points,faces

"""Fit portrait expressions to each face in Blender. Relative vertex
offsets follow the same simplification as the rest of the clothed mesh."""
from sewing import *
import bmesh
from mathutils.kdtree import KDTree
from functools import lru_cache


@lru_cache(None)
def unit(path):
    return np.loadtxt(path)


# Rows at the waterline in the pinned MakeHuman mesh, nose to temple.
lashes=[
    ([63,102,60,57,54,1,0,6,9,12,15,18],[69,72,53,5080,50,47,44,41,36,33,30,5078,27,24]),
    ([6847,6886,6844,6841,6838,6785,6784,6790,6793,6796,6799,6802],
     [6853,6856,6837,11695,6834,6831,6828,6825,6820,6817,6814,11693,6811,6808])]


class Movement:
    def __init__(self,source,region):
        self.source=source
        self.values={}
        offset=np.array([.102,-.1,source.scale])
        if source.which==19:offset*=np.array([1.225,1.183,1.163])
        for name,recipe in {
            'Blink':{'eye-left-closure':1.,'eye-right-closure':1.},
            'Smile':{'mouth-corner-puller':.439,'mouth-compression':.096,
                     'eye-left-slit':.117,'eye-right-slit':.117},
            'Speech':{'mouth-parling':.487,'mouth-open':.129},
            'Interest':{'eyebrows-left-extern-up':.441,'eyebrows-right-extern-up':.566,
                        'eyebrows-left-down':-.341,'eyebrows-right-down':-.511},
        }.items():
            delta=np.zeros_like(source.obj)
            for key,amount in recipe.items():
                target=unit(source.cache/(region+'-'+key+'.target'))
                delta[target[:,0].astype(int)]+=target[:,1:]*amount
            if name=='Blink':
                # Meet the lower lid at the height of this face's eye.
                for side,(up,low) in zip(sides,lashes):
                    gap=source.obj[up[5],1]-source.obj[low[6],1]
                    delta[source.obj[:,0]*side>0]*=(gap+.011)/-delta[up[5],1]
            if name=='Smile':
                delta[:,1]*=np.clip(.924-.46*source.obj[:,0],.787,1.)
            self.values[name]=delta[:,[0,2,1]]*offset

    def record(self,ids,start):
        for name,delta in self.values.items():
            self.source.pattern.shapes[name]=[(start,delta[ids])]

        tree=KDTree(len(ids))
        for i in ids:
            tree.insert(self.source.at(self.source.obj[i]),int(i))
        tree.balance()
        self.landmarks=tree

    def brow(self,start):
        p=self.source.pattern
        field=self.values['Interest']
        # Bind the moving hairs to the three nearest skin vertices.
        delta=[]
        for x,z,y in p.pos[start:]:
            points=self.landmarks.find_n((x,y,-z),3)
            weights=[1/(d+.0001) for _,i,d in points]
            delta.append(sum(field[i]*w for (_,i,d),w in zip(points,weights))/sum(weights))
        p.shapes['Interest'].append((start,np.asarray(delta)))

    def mouth(self):
        # The source body has a hollow mouth. Model the dark oral cavity
        # and a shallow arch of worn upper teeth behind the moving lips.
        sitter=self.source
        p=sitter.pattern
        x,y,z=sitter.at(sitter.obj[520])
        # Trace the open boundary from the centre of the upper lip.
        rim=[537,538,539,531,532,5359,533,525,524,528,3730,526,527,3709,529,530,536,535,534,
             540,7279,7280,7281,7275,7274,10377,7272,7271,10398,7273,7269,7270,7278,11961,7277,7276,7283,7282]
        ring=[sitter.at(sitter.obj[i]) for i in rim]
        centre=Vector((x,y-.002,z-.027))
        n=len(rim)
        back=[centre+Vector((-.023*sin(i*tau/n),.012*cos(i*tau/n),.008)) for i in range(n)]
        wall=[a.lerp(b,.55) for a,b in zip(ring,back)]
        faces=[]
        for i in range(n):
            j=(i+1)%n
            faces.extend([(i,j,j+n,i+n),(i+n,j+n,j+2*n,i+2*n),(i+2*n,j+2*n,3*n)])
        start=len(p.pos)
        p.mesh(ring+wall+back+[centre],faces,'481e1d',HEAD,FLESH)
        for name in ['Speech','Smile']:
            delta=self.values[name][rim]
            p.shapes[name].append((start,np.vstack((delta,delta*.45,np.zeros((n+1,3))))))
        p.bead((x,y-.009,z-.014),(.015,.0056,.0039),'753532',HEAD,FLESH,18,8)
        shade='b4a387' if sitter.slot in (6,2) else 'cfc4b0'
        rnd=Random(550+sitter.which)
        for side in sides:
            margin=0
            for i,width in enumerate([.0077,.0066,.0051]):
                half=width*.496
                offset=margin+half
                bottom=-.00184+i*.00042+rnd.uniform(-.00016,.00018)
                rows=[]
                for height,size in [(0,.68),(.00033,.922),(.00087,.994),(.0032,1.),(.0061,.77)]:
                    row=[]
                    for k in range(13):
                        angle=k*tau/13
                        u=offset+half*size*sin(angle)
                        q=z-.00548-21*u*u+.00133*size*cos(angle)
                        row.append((x+side*u,y+bottom+height,q))
                    rows.append(row)
                p.seam(rows,shade,HEAD,FLESH,reverse=side<0,cap=True)
                margin+=width

    def eyes(self):
        sitter=self.source
        p=sitter.pattern
        rnd=Random(519+sitter.which)
        root=mix(sitter.hair,'271d19',.26)
        for side,rows in zip(sides,lashes):
            for upper,ids in zip([True,False],rows):
                ring=[sitter.at(sitter.obj[i]) for i in ids]
                start=len(p.pos)
                line=curve(ring,3)
                for q in line:q.z+=.00029
                def scale(t):return .55*sin(pi*t)**.754+.56*t
                if upper:
                    p.tube(line,[.00067*scale(i/(len(line)-1)) for i in range(len(line))],
                           root,HEAD,HAIR,5)
                else:
                    p.tube(line,.000262,mix(sitter.colour,'bc7661',.46),HEAD,FLESH,5)
                n=46 if upper else 18
                for j in range(n):
                    t=.091+.845*(j+rnd.uniform(.07,.96))/n
                    k=t*(len(line)-1)
                    x=line[int(k)].lerp(line[int(k)+1],k%1)
                    size=rnd.uniform(.0034,.0068)*scale(t)*(1. if upper else .716)
                    curl=rnd.uniform(.086,.435)
                    growth=.65*t-.129
                    strand=[]
                    for v in [0,.342,.721,1]:
                        shift=Vector((side*(growth+v*.262),(.112+v*curl if upper else -.523),.715-.146*v))
                        strand.append(x+shift*(size*v))
                    shade=mix(root,sitter.colour,rnd.uniform(.013,.121) if upper else rnd.uniform(.191,.442))
                    p.tube(strand,[.000196,.000174,.000111,.000027],shade,HEAD,HAIR,4,cap=False)
                # The eyelashes travel with the margin of the moving lid.
                chain=np.array([q.x for q in ring])*side
                x=np.array([q[0] for q in p.pos[start:]])*side
                for name,field in self.values.items():
                    if name in ('Speech','Interest'):continue
                    delta=np.stack([np.interp(x,chain,field[ids,axis]) for axis in range(3)],axis=1)
                    p.shapes[name].append((start,delta))


def split_face(actor,pattern):
    # Split after the occlusion bake. A separate mesh keeps morph targets
    # off the stationary parts of the costume and the shadow impostor.
    moving=np.zeros(len(pattern.pos),dtype=bool)
    for parts in pattern.shapes.values():
        for start,values in parts:
            moving[start:start+len(values)]=True
    face=actor.copy()
    face.data=actor.data.copy()
    face.name=face.data.name=actor.name.replace('person','expression')
    bpy.context.scene.collection.objects.link(face)
    hair=[]
    for item in (actor,face):
        mesh=item.data
        bm=bmesh.new()
        bm.from_mesh(mesh)
        remove=moving if item==actor else ~moving
        # Removing the expression vertices changes the indices on both
        # meshes. Keep the fine strands identifiable for the next level.
        bm.verts.ensure_lookup_table()
        strands=[bm.verts[i] for i in pattern.flyaways if not remove[i]]
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if remove[v.index]],context='VERTS')
        bm.verts.index_update()
        hair.append([v.index for v in strands if v.is_valid])
        bm.to_mesh(mesh)
        bm.free()
        mesh.update()
    return face,hair


def combine(item):
    mesh=item.data
    basis=item.shape_key_add(name='Basis',from_mix=False)
    n=len(mesh.vertices)
    p=np.empty(3*n,dtype=np.float32)
    d=np.empty(3*n,dtype=np.float32)
    basis.data.foreach_get('co',p)
    for name in ['Blink','Smile','Speech','Interest']:
        mesh.attributes[name].data.foreach_get('vector',d)
        target=item.shape_key_add(name=name,from_mix=False)
        target.value=0.
        target.data.foreach_set('co',p+d)
        mesh.attributes.remove(mesh.attributes[name])

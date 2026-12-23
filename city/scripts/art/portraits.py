"""Fit the parts of the CC0 MakeHuman core needed for faces and hands.
The rest of the figures, including hair, are modelled for this street."""
from functools import lru_cache
import numpy as np
from sewing import *
from expression import Movement

# Skin atlas slot, interpolation from young adult to old, additional shapes,
# hair colour, iris (blue/brown), whiskers. These are fictional passers-by.
portraits = [
    (0,.09,{'chin-width-incr':.4,'nose-curve-convex':.36,'head-rectangular':.37,'mouth-angles-up':.12,
      'chin-height-decr':.219,'head-diamond':.274,'nose-point-width-decr':.174,'eye-height2-decr':.113,'mouth-lowerlip-volume-incr':.057},'50382a',0,1),
    (1,.31,{'chin-cleft-incr':.71,'head-round':.45,'cheek-volume-incr':.22,'nose-scale-horiz-incr':.28,
      'head-triangular':.38,'chin-height-decr':.121,'eye-corner2-up':.26,'nose-width3-incr':.191,'mouth-scale-horiz-incr':.189},'75563b',0,2),
    (2,.85,{'head-fat-decr':.29,'nose-hump-incr':.52,'mouth-laugh-lines-in':.3,'eye-bag-incr':.47,
      'chin-bones-incr':.38,'chin-height-incr':.336,'eye-eyefold-down':.176,'nose-point-down':.213,'mouth-angles-down':.139},'b2a693',0,1),
    (1,.47,{'chin-prominent-incr':.22,'head-fat-incr':.53,'nose-point-up':.29,'cheek-volume-incr':.35,
      'head-round':.273,'nose-flaring-incr':.296,'chin-height-decr':.438,'mouth-dimples-in':.252,'eye-scale-decr':.129},'48382b',1,0),
    (3,.24,{'mouth-angles-up':.31,'head-oval':.23,'chin-prominent-incr':.46,
      'head-invertedtriangular':.254,'nose-scale-depth-incr':.244,'chin-height-incr':.15,'eye-corner2-up':.31},'2c211c',1,1),
    (0,.02,{'chin-width-decr':.34,'cheek-bones-incr':.41,'nose-scale-vert-decr':.17,
      'head-invertedtriangular':.284,'mouth-scale-horiz-decr':.216,'chin-prominent-decr':.229,'nose-curve-concave':.28,'eye-eyefold-down':.171},'b08c54',0,0),
    (4,.19,{'mouth-angles-up':.16,'head-oval':.17,'nose-scale-horiz-decr':.17,
      'head-diamond':.229,'nose-scale-depth-decr':.322,'chin-width-decr':.184,'eye-corner2-up':.215,'mouth-cupidsbow-width-incr':.244},'5a3524',1,0),
    (7,.06,{'head-round':.38,'mouth-upperlip-volume-incr':.33,'nose-point-up':.45,'cheek-volume-incr':.37,
      'nose-curve-concave':.246,'chin-height-decr':.366,'mouth-lowerlip-volume-incr':.175,'eye-eyefold-down':.149,'mouth-dimples-in':.287},'976b3c',0,0),
    (5,.4,{'head-fat-incr':.44,'cheek-bones-incr':.31,'chin-height-incr':.36,'nose-scale-vert-incr':.21,
      'nose-width2-incr':.41,'head-triangular':.297,'mouth-scale-horiz-incr':.31,'eye-height2-decr':.297},'5b493a',1,0),
    (6,.9,{'eye-bag-incr':.26,'mouth-angles-down':.16,'nose-point-down':.25,'head-fat-decr':.25,
      'chin-prominent-incr':.413,'nose-scale-depth-incr':.219,'eye-eyefold-down':.215,'mouth-scale-horiz-decr':.276},'c5b9ab',0,0),
    (4,.23,{'nose-hump-incr':.51,'head-square':.31,'mouth-scale-horiz-incr':.25,
      'head-invertedtriangular':.185,'chin-width-decr':.381,'eye-corner2-up':.221,'mouth-upperlip-volume-incr':.19},'34271f',1,0),
    (5,.52,{'head-rectangular':.45,'nose-scale-vert-decr':.24,'eye-corner1-up':.18,'mouth-laugh-lines-in':.51,
      'nose-scale-depth-decr':.239,'head-square':.28,'eye-scale-decr':.282,'chin-width-incr':.271,'mouth-scale-horiz-decr':.191},'8c785f',0,0),
    (1,.073,{'chin-width-incr':.26,'head-oval':.18,'nose-curve-convex':.257,'nose-scale-vert-incr':.16,
      'nose-width2-incr':.186,'head-round':.294,'mouth-cupidsbow-width-incr':.155,'eye-scale-decr':.146,'chin-bones-incr':.196},'73513a',0,1),
    (0,.162,{'chin-cleft-incr':.52,'head-rectangular':.56,'cheek-volume-incr':.21,'nose-hump-incr':.35,
      'head-square':.317,'chin-prominent-incr':.232,'nose-flaring-incr':.169,'eye-height2-decr':.187},'433021',1,2),
    (6,.835,{'head-fat-incr':.52,'mouth-laugh-lines-in':.62,'chin-cleft-incr':.21,'nose-hump-incr':.43,
      'chin-bones-incr':.314,'head-triangular':.285,'nose-width3-incr':.27,'eye-eyefold-down':.177},'ab9f8c',0,0),
    (7,.22,{'chin-width-incr':.38,'head-square':.19,'nose-hump-incr':.191,'mouth-angles-up':.51,
      'head-diamond':.277,'nose-point-width-decr':.321,'chin-height-decr':.207,'mouth-upperlip-volume-incr':.21},'52301b',1,0),
    (4,.385,{'head-round':.35,'eye-corner1-down':.293,'cheek-volume-incr':.53,'nose-curve-convex':.41,
      'nose-scale-depth-incr':.201,'head-triangular':.173,'chin-width-incr':.276,'eye-eyefold-down':.161},'5b3a23',0,0),
    (5,.325,{'head-rectangular':.26,'nose-point-up':.38,'mouth-upperlip-volume-incr':.24,'chin-height-incr':.54,
      'head-invertedtriangular':.293,'nose-curve-concave':.147,'mouth-scale-horiz-incr':.198,'eye-corner2-up':.149},'493225',0,0),
    (6,.721,{'cheek-volume-incr':.63,'eye-bag-incr':.52,'nose-scale-horiz-incr':.61,'mouth-angles-up':.21,
      'head-triangular':.362,'nose-flaring-incr':.277,'chin-height-decr':.212,'mouth-dimples-in':.322},'837564',1,0),
    (0,0,{'head-round':.35,'nose-scale-vert-decr':.2,'mouth-angles-up':.42,'cheek-volume-incr':.26,
      'nose-scale-depth-decr':.299,'chin-height-decr':.376,'nose-point-up':.244,'mouth-scale-horiz-decr':.226,'eye-corner2-up':.117},'80522f',0,0),
    (1,.417,{'chin-bones-incr':.41,'nose-curve-convex':.52,'mouth-laugh-lines-in':.21,
      'head-rectangular':.324,'eye-height2-decr':.22},'625548',1,2),
    (4,.209,{'nose-scale-depth-decr':.252,'nose-point-up':.194,'head-diamond':.24,
      'chin-width-decr':.215,'eye-corner2-up':.336,'mouth-angles-up':.215},'603e2a',0,0),
    (0,.177,{'head-round':.372,'nose-width3-incr':.27,'chin-prominent-incr':.217,
      'eye-eyefold-down':.163,'mouth-dimples-in':.185},'59452f',0,1),
    (2,.771,{'head-square':.351,'chin-width-incr':.411,'nose-point-down':.203,
      'nose-scale-horiz-incr':.184,'cheek-volume-incr':.199,'eye-bag-incr':.544,
      'eye-height2-decr':.281,'mouth-laugh-lines-in':.398},'b5b0a7',0,1),
    (0,.032,{'head-oval':.243,'head-diamond':.261,'chin-prominent-decr':.171,
      'cheek-bones-incr':.193,'nose-curve-concave':.187,'mouth-angles-up':.087,
      'nose-scale-horiz-decr':.164,'eye-corner2-up':.173},'533626',1,1),
]
complexions=['d8a384','c69373','d8a888','855640','e6b69b','d7a88a','bc9279','dbaf96']


@lru_cache(None)
def source(file):
    points=[]
    faces={}
    group='base'
    uv=[]
    for row in file.read_text().splitlines():
        t,*q=row.split() or ['#']
        if t=='v':points.append([float(a) for a in q])
        if t=='vt':uv.append(list(map(float,q)))
        if t=='g':group=q[0];faces.setdefault(group,[])
        if t=='f':faces.setdefault(group,[]).append([tuple(int(i)-1 for i in v.split('/')[:2]) for v in q])
    return np.array(points),np.array(uv),faces


@lru_cache(None)
def target(filename):
    return np.loadtxt(filename)


@lru_cache(None)
def iris_data(cache):
    root=cache/'eyes/high-poly'
    src=(root/'high-poly.mhclo').read_text().split('verts 0')[1]
    mapping=np.array([list(map(float,row.split())) for row in src.strip().splitlines() if row.strip()])
    _,uv,parts=source(root/'high-poly.obj')
    # The outer shell is a transparent cornea in the core asset. The game
    # supplies the corneal specular directly on the iris instead.
    polygons=[face for group in parts.values() for face in group
              if not all(uv[j,0]>.863 and uv[j,1]<.145 for i,j in face)]
    return mapping,uv,polygons


class Sitter:
    def __init__(self,cache,pattern,which):
        slot,age,adjust,hair,iris,sideburn=portraits[which]
        self.cache=cache
        self.kerchief=15<=which<=18 or which in (7,8,9,11,14)
        self.slot=slot
        self.iris=iris
        self.which=which
        self.gender='female' if slot>=4 else 'male'
        self.hair=hair
        self.sideburn=sideburn
        self.colour=complexions[slot]
        self.pattern=pattern
        base,uv,f=source(cache/'base.obj')
        self.obj=points=base.copy()
        region="african" if slot==3 else "caucasian"
        stem=region+'-'+self.gender+'-'
        stages={stem+'child':1} if which==19 else {stem+'young':1-age,stem+'old':age}
        for shape,amount in {**stages,**adjust}.items():
            if not amount:continue
            for key in [s+shape for s in (['l-','r-'] if shape.startswith(('cheek-','eye-')) else [''])]:
                values=target(cache/(key+'.target'))
                points[values[:,0].astype(int)]+=values[:,1:]*amount
        # Let the bridge and lip line deviate a little from symmetry.
        # The eyes and their joint helpers remain in register.
        centre=points[455]
        dx,dy,dz=(points-centre).T.copy()
        nose=np.exp(-((dy-.26)/.204)**2-((dz-.117)/.171)**2-(dx/.137)**2)
        lip=np.exp(-(dy/.147)**2-(dz/.216)**2-(dx/.335)**2)
        points[:,0]+=.019*sin(2.446*which+.6)*nose
        points[:,1]+=.087*sin(1.861*which+.7)*lip*dx
        self.uv=uv
        self.parts=f
        self.faces=np.array(f['body'])
        living=np.unique(self.faces[:,:,0])
        self.top=points[living,1].max()
        self.centre=self.joint('l-eye')
        self.scale=min(.109,max(.094,.112/(self.top-self.centre[1])))
        self.eye=self.at(self.centre)
        self.bvh=None
        self.movement=None if pattern.coarse else Movement(self,region)

    def joint(self,name):
        return self.obj[np.array(self.parts['joint-'+name])[:,:,0].ravel()].mean(axis=0)

    def at(self,p):
        x,y,z=p
        return Vector((x*.102,1.746+(y-self.top)*self.scale,.079+(z-self.centre[2])*.1))

    def face(self,carved=False):
        points=self.obj
        part=self.pattern
        bodies=self.faces
        mins=points[bodies[:,:,0],1].min(axis=1)
        subset=bodies[mins>self.centre[1]-1.77]
        # The facial section has its own UV island. Ignore the old eye helpers.
        s=self.uv[subset[:,:,1],0].mean(axis=1)
        skin=subset[s>.61]
        # Replace the mouth interior, which has its own UV island outside
        # our skin crop and can poke through a deeply furrowed cheek.
        if self.movement:skin=skin[self.uv[skin[:,0,1],1]>=.14]
        neck=subset[(s>.22)&(s<.61)]
        neck=neck[(np.abs(points[neck[:,:,0],0]).max(axis=1)<.774)&(mins[mins>self.centre[1]-1.77][(s>.22)&(s<.61)]>self.centre[1]-1.384)]
        vs=np.unique(skin[:,:,0])
        offset=dict(zip(vs,range(len(vs))))
        def clothed(i):
            v=self.at(points[i])
            k=step(1.581,1.546,v.y)*step(.039,-.012,v.z)
            radius=math.hypot(v.x,v.z-.008)
            if radius>.058:
                q=lerp(1.,.058/radius,k)
                v.x*=q
                v.z=(v.z-.008)*q+.008
            return v
        positions=[clothed(i) for i in vs]
        faces=[[offset[i] for i,j in face] for face in skin]
        self.bvh=BVHTree.FromPolygons(positions,faces)
        # Atlas tiles are 768 x 1408 in the source UV layout. Coordinates
        # are given to Blender preflipped, for Three's ordinary TextureLoader.
        def sample(i):
            x,y=self.uv[i]
            u=sat((x-.625)/.375)
            v=sat((y-.140625)/.6875)
            return ((.004+.992*u+self.slot%4)/4, (.003+.994*(1-v)+self.slot//4)/2)
        uvs=[[sample(j) for i,j in f] for f in skin]
        start=len(part.pos)
        if self.movement:self.movement.record(vs,start)
        part.mesh(positions,faces,'ffffff',HEAD,FACE,uvfaces=uvs)
        if self.gender=='male' and self.which!=19:
            # The cool cast along a shaved jaw stops at the mouth.
            depth=[.161,.273,.136,.248,.232,.088,.155,.188][self.which%8]
            lip=self.at(self.obj[520]).y
            for i,(x,y,z) in enumerate(positions):
                side=step(.014,.041,abs(x))
                beard=step(1.586+.037*side,1.574+.033*side,y)*step(-.018,.027,z)
                lipline=(1-step(.019,.032,abs(x)))*(1-step(.006,.019,abs(y-lip)))
                shade=depth*beard*(1-lipline)
                rgba=part.rgba[start+i]
                part.rgba[start+i]=tuple(d*c for d,c in zip(rgba,(1-shade,1-.679*shade,1-.479*shade,1.)))
        vs=np.unique(neck[:,:,0])
        lookup=dict(zip(vs,range(len(vs))))
        part.mesh([clothed(i) for i in vs],[[lookup[i] for i,j in f] for f in neck],self.colour,NECK,FLESH)
        # Extend the neck into the high coat collar, also on the older figures.
        part.ellipse([(0,1.421,.001,.064,.059),(0,1.475,.001,.054,.052),(0,1.531,.001,.051,.05),
                      (0,1.57,.013,.046,.048)],self.colour,NECK,FLESH,26)
        if carved:
            x,y,z=self.eye
            for side in sides:
                part.bead((side*abs(x),y,z),.0123,'ffffff',EYE,GLASS)
            return
        indices,uv,eye_faces=iris_data(self.cache)
        values=(points[indices[:,:3].astype(int)]*indices[:,3:6,None]).sum(axis=1)+indices[:,6:]
        eyes=[self.at(p) for p in values]
        for c in eyes:
            c.z+=.00135*step(.081,.095,c.z)
        part.mesh(eyes,[[i for i,j in f] for f in eye_faces],'ffffff',EYE,GLASS,
            uvfaces=[[((uv[j][0]+self.iris)*.5,1-uv[j][1]) for i,j in f] for f in eye_faces])
        if self.movement:
            self.movement.eyes()
            self.movement.mouth()
        self.eyebrows()
        if self.which in (23,24):
            from barber import comb
            comb(self,self.which==23)
        elif self.gender=='female':self.coiffure()
        else:self.crop()

    def front(self,x,y,depth=0.):
        p,n,_,_=self.bvh.ray_cast((x,y,.27),(0,0,-1),.47)
        if p is None:return Vector((x,y,.068))
        return p+n*depth

    def eyebrows(self):
        px,h,z=self.eye
        rnd=Random(733+self.which)
        female=self.gender=='female'
        thick=(.0052 if female else .0067)*rnd.uniform(.82,1.14)
        length=.0455 if female else .047
        hair=mix(self.hair,'231d18',.094)
        p=self.pattern
        for sign in sides:
            rise=(.0061 if female else .0036)+rnd.uniform(-.0014,.0011)
            height=(.013 if female else .0104)+rnd.uniform(-.00087,.00083)
            end=rnd.uniform(-.0049,-.0027)
            def at(t,lift):
                x=.0095+length*t
                amount=(1-.776*t**1.3)*step(-.037,.156,t)
                y=h+height+rise*sin(3.43*t-.286)+end*t*t+lift*thick*amount
                return self.front(sign*x,y,.000217)
            # Vary the roots along the ridge and sweep the tapered ends
            # over the temples. The powdered underlayer follows the skin.
            start=len(p.pos)
            arc=[[at(k/22,(j/6-.5)*.732) for k in range(23)] for j in range(7)]
            p.seam(arc,mix(hair,self.colour,.638),HEAD,HAIR,closed=False,reverse=sign<0)
            for i in range(117):
                t=(i+rnd.random())/133
                base=rnd.uniform(-.679,.144)
                r=rnd.uniform(.000096,.000247)*(1-.32*t)
                shift=.281*step(.514,.067,t)
                colour=mix(hair,'af8f72',rnd.uniform(.091,.309))
                sweep=.054+.049*t+.053*rnd.random()
                tip=base+.357+shift-.366*t+.171*rnd.random()
                line=[at(t,base),at(t+sweep*.281,base*.605+tip*.395+.119),
                      at(t+sweep*.649,tip+.015),at(t+sweep,tip-.062-.217*t)]
                p.tube(line,[r*.42,r,r*.75,.000037],colour,HEAD,HAIR,3,cap=False)
            if self.movement:self.movement.brow(start)

    def crop(self):
        # The nape and temples show below the hat. Trace the skull from
        # outside to avoid the eyes, ear canals and interior of the mouth.
        p=self.pattern
        rnd=Random(319+self.which)
        groom=self.which in (0,2,5,12,13,20)
        crown=1.714
        def hairline(t):
            c=cos(t)
            cheek=step(.24,.57,c)
            nape=step(-.182,-.645,c)
            return (1.646+.043*cheek-.081*nape+.0047*sin(6*t)+.0023*cos(13*t+.64)+.0014*sin(25*t)
                   -(.014 if not groom else 0)*nape-.019*exp(-((c-.192)/.129)**2))
        def at(t,y,offset):
            ray=Vector((sin(t),0,cos(t)))
            centre=Vector((0,y,.006))
            hit=self.bvh.ray_cast(centre+ray*.185,-ray,.147)[0]
            if hit is None:hit=centre+ray*.069
            return hit+ray*offset

        def comb(t,y):
            bulk=step(hairline(t)-.001,hairline(t)+.031,y)*step(1.71,1.66,y)
            wave=.0018*cos(10*t+sin(54*y))+.0015*sin(18*t-69*y)
            d=-.0002+bulk*((.0094 if groom else .013)+wave)
            return at(t,y,d)
        n=100
        rows=[]
        for j in range(20):
            row=[]
            for i in range(n):
                t=tau*i/n
                ray=lerp(t+.216*sin(t),t,step(0,19,j))
                y=lerp(hairline(ray),crown,j/19)
                row.append(comb(ray,y))
            rows.append(row)
        p.seam(rows,tint(rgb(self.hair),.85),HEAD,HAIR,cap=True)
        if not p.coarse:
            # Comb overlapping locks into longer waves, leaving individual
            # tapered tips in the silhouette and a few flyaways at the neck.
            for i in range(97):
                theta=tau*i/97+rnd.uniform(-.015,.015)
                if cos(theta)>.83:continue
                phase=rnd.uniform(0,tau)
                edge=hairline(theta)+rnd.uniform(-.009,.006)
                length=min(rnd.uniform(.094,.152),1.698-edge)
                if length<.021:continue
                sweep=.21*sin(theta)+.157+rnd.uniform(-.045,.045)
                curl=rnd.uniform(.023,.055)*(1 if groom else 1.287)
                span=rnd.uniform(.025,.079)
                rise=rnd.uniform(.0019,.0049)
                c=mix(self.hair,'241913' if i%2 else 'b49670',rnd.uniform(.012,.148))
                def curl_at(q,j,fuzz=False):
                    y=edge+length*q
                    t=theta+curl*(sin(q*8+phase)-sin(phase))-.77*sweep*q
                    tuft=max(.015,sat(sin(pi*q))**.61)
                    t+=j*span*tuft
                    ray=Vector((sin(t),0,cos(t)))
                    d=(-.0009+rise*tuft*(1.37-j*j))*(step(1.693,1.665,y))
                    return comb(t,y)+ray*(d+(.0012 if fuzz else 0))
                p.seam([[curl_at(k/14,j) for j in [-1,0,1]] for k in range(15)],
                    c,HEAD,HAIR,closed=False)
                for _ in range(1+(self.which==0)):
                    start=rnd.uniform(-.043,.11)
                    side=rnd.uniform(-.66,.66)
                    fuzz=[curl_at(start+.61*k/7,side+.137*sin(6*k/7),True) for k in range(8)]
                    p.tube(fuzz,[.00007,.00023,.00034,.00041,.00039,.00028,.00022,.00007],
                         mix(c,'a5754b',rnd.uniform(.002,.146)),HEAD,HAIR,n=4,cap=False)
        # Overlap two rows of waved locks under the hat. Beneath the ear
        # the comb turns back on itself, with loose ends catching the sun.
        if not p.coarse and groom:
            for layer,count in enumerate((32,17)):
                for j in range(count):
                    theta=lerp(2.093,tau-2.104,(j+.23*rnd.random())/(count-1))
                    sweep=(1 if theta<3.27 else -1)*rnd.uniform(.134,.231)
                    span=rnd.uniform(.043,.079)
                    depth=rnd.uniform(.0028,.0068)
                    colour=mix(self.hair,'906035' if j%3 else '211718',rnd.uniform(.025,.153))
                    finish=hairline(theta)+rnd.uniform(-.011,.019)+layer*.028
                    high=min(1.686,finish+rnd.uniform(.061,.123))
                    if high-finish<.032:continue
                    drift=rnd.uniform(-1.37,1.14)
                    def wave(u,v):
                        t=theta+sweep*(.42-u+.37*sin(6.6*u+drift))
                        width=.02+sin(pi*u)**.676
                        t+=span*width*v
                        ray=Vector((sin(t),0,cos(t)))
                        y=lerp(high,finish,u)+.0065*v*width+.003*sin(u*7.+drift)
                        y+=.003*step(.793,1.,u)
                        bulge=sin(pi*u)**.644*(1.-v*v*.634)
                        relief=depth*(bulge+.465*step(.544,.819,u)-.553*step(.931,1.,u))
                        return comb(t,y)+ray*relief
                    columns=(-1.,-.43,.11,.58,1.)
                    p.seam([[wave(i/14,v) for v in columns] for i in range(15)],
                           colour,HEAD,HAIR,closed=False,reverse=True)
                    for k in range(6 if self.which==0 else 1):
                        v=rnd.uniform(-.67,.67)
                        w=rnd.uniform(-.313,.293)
                        line=[]
                        for i in range(11):
                            u=lerp(.162,.998,i/10)
                            tip=step(.71,1.,u)
                            pt=wave(u,v+w*sin(pi*u))
                            lift=rnd.uniform(.00011,.00039)+.0011+.0038*tip
                            pt+=Vector((sin(theta)*lift,-.004*tip,cos(theta)*lift))
                            line.append(pt)
                        p.tube(line,[.00005,.00013,.00029,.00032,.00031,.00033,.00024,
                            .00019,.00014,.00008,.00002],mix(colour,'ae7a4f' if k%2 else '2b1810',rnd.uniform(.091,.399)),
                            HEAD,HAIR,n=3,cap=False)
            if self.which==0:
                # The last wisps follow the comb down past the hairline.
                for j in range(128):
                    end=1.927+j*.0191+rnd.uniform(-.015,.015)
                    y=hairline(end)+rnd.uniform(-.012,.003)
                    length=rnd.uniform(.021,.071)
                    slope=.076*sin(end)+rnd.uniform(-.194,.126)
                    direction=rnd.uniform(-1.6,2.1)
                    points=[]
                    for i in range(9):
                        u=i/8
                        t=end+u*slope+.034*sin(u*5+direction)
                        lift=.0016+.013*u*step(1.,.51,u)+.002*step(.23,.66,u)
                        points.append(comb(t,y+length*u)+Vector((sin(t)*lift,0,cos(t)*lift)))
                    shade=mix(self.hair,'301e14' if j%2 else 'b28b61',rnd.uniform(.091,.266))
                    p.tube(points,[.00003,.00021,.00041,.00043,.00051,.00042,.00028,
                                    .00022,.000048],shade,HEAD,HAIR,3,cap=False)
        if self.sideburn:
            for s in sides:
                span=.148 if self.sideburn==1 else .21
                def whisker(u,v):
                    y=1.664-u*(.081 if self.sideburn==1 else .102)+.0062*v*u
                    t=1.378+.026*sin(u*7.1)-(.13 if self.sideburn==1 else .241)*u**3
                    ray=s*(t+span*v*(1-.59*u**3))
                    return at(ray,y,.0013+.0031*max(0,sin(u*pi))*(1-v*v)-.0018*v*v)
                p.seam([[whisker(j/16,i/4) for i in range(-4,5)] for j in range(17)],
                    mix(self.hair,self.colour,.145),HEAD,HAIR,closed=False,reverse=s>0)
                for i in range(54):
                    a=rnd.uniform(.154,.864)
                    l=rnd.uniform(.087,.205)
                    w=rnd.uniform(-1.1,1.1)
                    points=[whisker(a+l*k/5,w+.11*cos(k*.73+i)) for k in range(6)]
                    colour=mix(self.hair,'c6a579' if i%2 else '291d14',rnd.uniform(.014,.22))
                    p.tube(points,[.0001,.00069,.00079,.00066,.00034,.00007],colour,HEAD,HAIR,n=4,cap=False)

    def coiffure(self):
        # The centre part opens the forehead. Trace the skull, then sweep
        # each side past the ear and into a bun pinned low at the nape.
        p=self.pattern
        rnd=Random(353+self.which)
        ringlets=self.which in (6,10,15,21)
        base=Vector((0,self.eye.y+.022,.011))
        def root(theta,t,depth=0.):
            a,c=sin(theta),cos(theta)
            front=step(.24,.922,c)
            nape=step(.026,-.668,c)
            line=.117+.358*front-.924*nape-.037*exp(-(a/.097)**2)
            line+=.013*sin(theta*7+1)+.021*cos(theta*12-.5)
            v=lerp(line,1.56,t)
            wave=.13*sin(theta*3-5*t)+t*.78
            th=theta+wave*step(.08,.51,t)
            ray=Vector((cos(v)*sin(th),sin(v),cos(v)*cos(th)))
            hit=self.bvh.ray_cast(base+ray*.218,-ray,.209)[0]
            if hit is None:hit=base+ray*.082
            bulk=-.0013+step(.0,.118,t)*(.0083+.0016*cos(theta*15-8*t))
            bulk+=.0023*abs(a)**4*step(0,.26,t)
            if self.kerchief:bulk-=step(-.02,.16,t)*.012
            return hit+ray*(depth+bulk)
        seg=94
        rows=[[root(a,j/14) for a in [(i/seg-.5)*tau for i in range(seg)]] for j in range(15)]
        p.seam(rows,tint(rgb(self.hair),.847),HEAD,HAIR)
        p.bead((.0,1.651,-.102),(.071,.061,.041),self.hair,HEAD,HAIR,22,12)
        for s in sides:
            n=8 if self.kerchief else 16
            for i in range(n):
                width=i/17
                c=mix(self.hair,'36211b' if i%2 else 'b79873',rnd.uniform(.01,.17))
                d=rnd.uniform(.0034,.0053)
                stroke=[]
                for j in range(23):
                    t=j/22
                    a=.043+2.057*t-.457*width*t+.027*sin(i+6*t)
                    h=.024+.341*width+.015*sin(pi*t*3+i)-.194*t
                    if a>1.3:h+=.279*step(1.3,1.907,a)
                    u=.0057+.0064*cos(2*pi*width)*sin(t*pi)+.0034*sin(t*9.34+i)
                    if self.kerchief:u-=.012*step(.89,.375,a)+.005
                    v=root(a*s,h,u)
                    stroke.append(v)
                p.tube(stroke,[d*(.256+.752*sin(j*pi/22)**.46) for j in range(23)],c,HEAD,HAIR,n=6)
                if p.coarse:continue
                for k in range(1 if self.kerchief else 2):
                    lock=[pt+Vector((s*d*sin(pi*j/22)*.76,k*.0014-.0007,d*(.63+.32*sin(j*.36+i)))) for j,pt in enumerate(stroke)]
                    p.tube(lock,[.00043*sin(j*pi/22)**.38 for j in range(23)],
                           mix(c,'ad8759' if k else '261c18',rnd.uniform(.06,.232)),HEAD,HAIR,4,cap=False)
            # Uneven falling locks tucked beside the cheek and a few soft,
            # tapered curls in front of the ear under the bonnet.
            for i in range(8 if ringlets else 4):
                swing=.0086 if ringlets else .0043
                d=rnd.uniform(.0034,.0061)
                stem=1.654+.0082*cos(i*1.52)
                length=(.092 if ringlets else .047)+rnd.uniform(-.015,.009)
                curls=[]
                for j in range(23):
                    f=j/22
                    y=stem-length*f
                    r=.068+.008*sin(pi*f)+.0084*i/7-.0091*f
                    a=f*(7.73-.194*i)+i*.477
                    curls.append(Vector(((r+swing*cos(a))*s,y+.004*sin(a),.048+.0037*i-.015*f+.0081*sin(a))))
                p.tube(curls,[d*(1.-k/22.01)**.51 for k in range(23)],mix(self.hair,'885735',.018*i),HEAD,HAIR,7)
                if p.coarse:continue
                for k in range(2):
                    fly=[pt+Vector((s*d*.49*sin(k+6.6*j/22),.002*k,d*.731)) for j,pt in enumerate(curls)]
                    p.tube(fly,[.000487*(1-j/22)**.53 for j in range(23)],mix(self.hair,'d9ba84',rnd.uniform(.06,.215)),HEAD,HAIR,4,cap=False)

    def hands(self,riding=False):
        wrist=self.joint('l-hand')
        forward=self.joint('l-finger-2-1')-self.joint('l-finger-5-1')
        down=self.joint('l-finger-3-1')-wrist
        down/=np.linalg.norm(down)
        out=np.cross(forward,down)
        out/=np.linalg.norm(out)
        forward=np.cross(down,out)
        basis=np.column_stack([out,down,forward])
        local=(self.obj-wrist)@basis
        q=self.faces
        inside=(local[:,1]>-.23)&(np.abs(local[:,0])<.85)&(np.abs(local[:,2])<.94)&(self.obj[:,0]>3.1)
        cut=q[inside[q[:,:,0]].any(axis=1)]
        ids=np.unique(cut[:,:,0])
        lookup=dict(zip(ids,range(len(ids))))
        faces=[[lookup[i] for i,j in face] for face in cut]
        scale=.185/max(local[ids,1])
        # Label vertices by the nearest phalanx. Codes 19 through 23
        # correspond to thumb through little finger in costume.ts. The
        # cuff, palm and hands closed around riding reins share code 24.
        rest=local[ids]*scale
        near=[]
        if not riding:
            for digit in range(1,6):
                joints=[(self.joint(f'l-finger-{digit}-{j}')-wrist)@basis*scale for j in range(1,5)]
                segments=[]
                for a,b in zip(joints,joints[1:]):
                    d=b-a
                    t=np.clip((rest-a)@d/(d@d),0,1)
                    segments.append(np.linalg.norm(rest-(a+t[:,None]*d),axis=1))
                near.append(np.minimum.reduce(segments))
            digits=np.argmin(near,axis=0)

        def sample(i):
            x,y=self.uv[i]
            x,y=2048*x,2048*(1.-y)
            if y<1400:u,v=416+x-1492,(y-280)*416/144
            else:u,v=x-1152,y-1632
            return ((u/480+self.slot%4)/4,(v/416+self.slot//4)/2)
        uvs=[[sample(j) for i,j in f] for f in cut]
        positions=[]
        colour=[]
        parts=[]
        for i,(x,d,z) in enumerate(rest):
            digit=None if riding else digits[i]
            part=24 if digit is None or d<(.026 if digit==0 else .067) else 19+digit
            parts.append(part)
            # Narrow the fan of the fingers toward the centre of the palm.
            # The rig supplies the curl, except in the fitted riding gloves.
            tip=step(.082,.166,d)
            depth=step(.034,.065,z)*step(.026,.09,d)
            if riding:
                d-=.021*depth
                z-=.009*depth
                curl=11.4*step(.062,.035,z)+.41
                a=max(0,d-.091)
                theta=curl*a
                d+=sin(theta)/curl-a+x*sin(theta)
                x=x*cos(theta)+(cos(theta)-1)/curl
            z-=.398*tip*(z+.011)
            z-=.017*depth
            x+=.012*step(-.018,-.054,x)*step(.029,.05,z)
            x+=.004*tip
            positions.append((.254+x,.864-d,.047+z-.012*d))
            # Flush over the knuckles and where long sleeves leave the wrist.
            flush=.043*tip+.061*exp(-((d-.094)/.013)**2)+.026*exp(-((d-.022)/.031)**2)
            colour.append((1.,1.-flush,1.-1.21*flush,1.))
        for s in sides:
            points=[(s*x,y,z) for x,y,z in positions]
            if riding and self.which!=22:
                self.pattern.mesh(points,faces,'d1bc96',HAND,COTTON,reverse=s<0)
                continue
            p=self.pattern
            start=len(p.pos)
            p.mesh(points,faces,'ffffff',24,FLESH,reverse=s<0,uvfaces=uvs)
            for i,part in enumerate(parts):
                p.roles[start+i]=((part+.5)/32,p.roles[start+i][1])
                p.rgba[start+i]=colour[i]

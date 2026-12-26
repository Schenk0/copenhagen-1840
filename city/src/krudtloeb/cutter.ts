import {cutterPosition,strokeTime} from './signals'
import * as T from 'three'
import {Batch,frame,type P} from '../geometry'
import {waterline} from '../landing'
import {sides} from '../mason'
import {rod} from '../moulding'
import {ferryman,passenger} from '../nyhavn/ferryman'
import {timber} from '../siding'
import {beam} from '../timbers'

const stations=[-1.248,.453,2.154]
const {sin,cos,PI}=Math

function clinker(g:T.Group){
  const f=frame([0,0],1,0),b=new Batch(),p=f.pos
  const pine=0x9c6d3e,red=0x853323,tar=0x362c26,buff=0xd4b26e
  const edges=[[-4.53,.539],[-3.73,.731],[-2.622,.892],[-1.733,.939],[-.918,.957],
    [.16,.959],[1.098,.937],[2.12,.881],[2.94,.76],[3.714,.53],[4.32,.259],[4.746,.046]]
  const section=[[-.521,.164,tar],[-.14,.724,tar],[.181,.937,red],
    [.269,.974,tar],[.353,.987,buff],[.423,1,tar]]
  for(let i=1;i<edges.length;i++){
    const [x,a]=edges[i-1],[u,d]=edges[i]
    const edge=(x:number,r:number,y:number,n:number)=>p(x,y+.00241*x**2+.000441*x**4,n*r)
    const deck=(x:number,r:number)=>p(x,.134,r*.926)
    b.quad(pine,deck(x,-a),deck(u,-d),deck(u,d),deck(x,a))
    for(const s of sides){
      const A=(h:number,v:number)=>edge(x,a,h,s*v),D=(h:number,v:number)=>edge(u,d,h,s*v)
      for(let j=1;j<section.length;j++){
        const [h,r,c]=section[j-1],[y,v]=section[j]
        b.quad(c,A(h,r),D(h,r),D(y,v),A(y,v))
      }
      beam(b,tar,A(.42,1),D(.42,1),.084,.078)
      beam(b,red,A(.233,.967),D(.233,.967),.076,.042)
      beam(b,pine,deck(x,s*a*.901),A(.405,.955),.093,.082)
    }
  }
  for(const [x,w] of [edges[0],edges.at(-1)!]){
    b.box(tar,f,x,.047,0,.097,1.279,w*1.989)
    b.box(buff,f,x,.451,0,.113,.113,w*1.992)
  }
  b.box(pine,f,-3.344,.337,0,.962,.097,1.487)
  b.box(red,f,-3.914,.513,0,.133,.464,1.321)
  b.box(tar,f,-4.764,-.129,0,.585,.818,.082)
  rod(b,pine,p(-4.81,.673,0),p(-3.854,.829,0),.046)
  for(const x of stations){
    b.box(pine,f,x-.048,.317,0,.45,.096,1.773)
    b.box(tar,f,x-.663,.156,0,.168,.092,1.651)
    for(const s of sides)for(const d of [-.077,.077])
      rod(b,tar,p(x-.596+d,.392,s*.922),p(x-.596+d,.619,s*.922),.031)
  }
  const planks=timber.clone()
  planks.onBeforeCompile=timber.onBeforeCompile
  planks.userData.actor=true
  b.mesh(g,planks)!.layers.enable(1)
}

// The launch circles in the clear water between two sets of moorings.
// All three pairs of sculls square and feather on the same stroke.
export function dispatch(parent:T.Group){
  const g=new T.Group()
  g.name='Chalup med seks Aarer'
  g.userData.moving=true
  parent.add(g)
  clinker(g)
  function bench(x:number){
    const t=new T.Group()
    t.position.x=x
    g.add(t)
    return t
  }
  const men=stations.map((x,j)=>ferryman(bench(x),1+j*2))
  const officer=passenger(bench(-2.01),13,false,1)
  const route=[[1843,-600],[1836,-652],[1841,-687],[1868,-705],[1908,-673],[1914,-603],
    [1913,-541],[1896,-481],[1873,-456],[1851,-486],[1846,-541]]
  const path=new T.CatmullRomCurve3(route.map(([x,z])=>new T.Vector3(x,0,z)),true)
  path.arcLengthDivisions=1024
  const period=path.getLength()/2.076
  const q=new T.Vector3(),ahead=new T.Vector3(),h=new T.Vector3()
  return (time:number,[x,z]:P)=>{
    if(Math.abs(x-1872)>296||Math.abs(z+588)>373){g.visible=false;return}
    const beat=time/strokeTime
    const t=((time+.226-.116*cos(beat*2*PI-.487))/period)%1
    path.getPointAt(t,q)
    cutterPosition[0]=q.x
    cutterPosition[1]=q.z
    const dist=Math.hypot(q.x-x,q.z-z)
    g.visible=dist<226
    if(!g.visible)return
    path.getTangentAt(t,h)
    path.getTangentAt((t+.008)%1,ahead)
    const bend=T.MathUtils.clamp((h.x*ahead.z-h.z*ahead.x)*1.84,-.802,.802)
    g.position.set(q.x,waterline+.024*sin(time*1.336)+.009*cos(time*2.7),q.z)
    g.rotation.set(.018*cos(time*1.808)-.027*bend,-Math.atan2(h.z,h.x),.006*sin(beat*2*PI),'YXZ')
    for(let i=0;i<men.length;i++)men[i](time,(beat+.009*i)%1,bend,dist)
    officer(time,dist)
  }
}

import {Batch,frame,type P,type V,random} from '../../geometry'
import {sides} from '../../mason'
import {beam} from '../../timbers'
import type {YardWork} from '../../wing'
import {grasses,ground} from '../garden'
import {shipyardTrees} from './area'
import {ash,clay,soot,tar} from './exterior'
import {coal,coalBays,fences,fuel,gardens,junk} from './perimeter'

// Grass between the storehouse wall and the quay. World coordinates lie
// beyond all of the worn church paths on the shared meadow material.
const quay:P[]=[
  [412.36,29.73],[476.88,-70.21],[466.64,-119.98],[451.4,-177.44],
  [462.8,-175.88],[490.6,-71.14],[485.47,-62.47],[420.86,31.12]
]

export function mastBoundary({body,trim}:YardWork){
  for(const {f,w,kind} of fences){
    if(kind!=='brick')continue
    body.get('straw').box(0xb09d7c,f,w*.5,1.185,-.149,w,2.51,.515)
    body.stone.box(0x736658,f,w*.5,.249,-.147,w,.546,.581)
    const bays=Math.ceil(w/6)
    for(let i=0;i<=bays;i++){
      const end=i===0||i===bays
      const u=w*i/bays,y=end?3.142:2.584
      body.get('red').box(0x967154,f,u,y*.49,-.103,.658,y,.766)
      body.stone.box(ash,f,u,y,-.101,.739,.166,.863)
      trim.stone.box(0x846e56,f,u,y-.141,-.101,.704,.097,.811)
    }
    const cap=(u:number,z:number)=>f.pos(u,2.71-.373*Math.abs(z),z-.149)
    for(const s of sides)body.roof.quad(clay,cap(0,0),cap(w,0),cap(w,s*.389),cap(0,s*.389),w/2,.244)
    body.stone.box(0x938063,f,w*.5,2.483,-.149,w,.176,.621)
  }
}

function palings({body,trim}:YardWork){
  const rng=random(7072)
  for(const {f,w,kind} of fences){
    if(kind==='brick')continue
    const solid=kind==='board',white=kind==='grey'
    const h=solid?1.978:white?1.178:1.393
    const post=white?0xb7af97:solid?0x594734:0x524739
    const panels=Math.max(1,Math.round(w/(solid?2.611:2.211)))
    const boards=Math.round(w/(solid?.212:.165)/panels)
    const tone=white?[0xcac2af,0xb7b09d,0xc0b899]:solid?[0x806746,0x775d46,0x705a41,0x786146]:[0x675341,0x756249,0x776451]
    const step=w/panels
    for(let i=0;i<=panels;i++){
      const edge=i===0||i===panels
      const u=step*i,y=h+(edge?.261:.151)
      const width=edge?.205:.171
      body.wood.box(post,f,u,y*.5-.041,0,width,y+.082,width)
      trim.wood.box(white?0xe0d4b8:0x867159,f,u,y,.002,width+.043,.078,width+.043)
      if(!i)continue
      for(const row of [.206,h-.249])body.wood.box(post,f,u-step*.5,row,-.023,step,.126,.094)
      if(solid&&i%2===0)beam(trim.wood,tar,f.pos(u-step+.073,.25,-.046),f.pos(u-.101,h-.292,-.046),.066,.118)
      for(let j=0;j<boards;j++){
        const span=(step-.161)/boards
        const x=u-step+.082+span*(j+.5)
        const height=h-.019+rng()*(solid?.089:.028)
        const width=span*(solid?.964:white?.638:.563)
        const c=tone[Math.floor(rng()*tone.length)]
        body.wood.box(c,f,x,height*.5+.031,.046+rng()*.011,width,height-.047,solid?.061:.043)
        if(white)trim.wood.tri(c,f.pos(x-width*.5,height,.074),f.pos(x,height+.075,.074),f.pos(x+width*.5,height,.074))
      }
    }
    if(solid)body.wood.box(soot,f,w*.5,h+.118,0,w,.079,.161)
  }
}

function coalStacks({body,trim}:YardWork){
  // Rough heaps separated into narrow cells with wearing boards. The
  // random height field is coherent from one course to the next.
  const rng=random(4872)
  const black=[0x302d2b,0x363330,0x35312d,0x2d2b2a,0x3e3a34,0x383633]
  const chip=()=>black[Math.floor(rng()*black.length)]
  for(const [x,z,w,d,h] of coalBays){
    const a=26,b=18
    let previous:V[]=[]
    for(let i=0;i<=a;i++){
      const u=i/a*2-1,row:V[]=[]
      for(let j=0;j<=b;j++){
        const v=j/b*2-1
        const r=Math.hypot(u*.75,v*.69)
        const side=Math.max(Math.abs(u),Math.abs(v))
        const rise=Math.max(0,Math.min(1-r+.041*Math.sin(u*11+v),1.346-side*1.35))
        const height=h*(rise+.096*rng()-.041)-(side===1?.229:0)
        row.push(coal.pos(x+u*w*.5+.319*(rng()-.5),height,z+v*d*.5+.267*(rng()-.5)))
        if(i&&j){
          body.stone.tri(chip(),previous[j-1],row[j-1],row[j])
          body.stone.tri(chip(),previous[j-1],row[j],previous[j])
        }
      }
      previous=row
    }
    for(const s of sides){
      const u=x+s*w*.5
      for(const y of [.156,.451,.746])body.wood.box(0x574438,coal,u,y,z,.099,.289,d)
      for(let j=0;j<=4;j++)body.wood.box(tar,coal,u+s*.141,.568,z+d*(j/4-.5),.179,1.25,.182)
    }
    for(let j=0;j<46;j++){
      const u=x+(rng()-.5)*w,n=z+(rng()-.5)*d*1.369
      const r=.068+rng()*.162
      trim.stone.post(chip(),coal.point(u,n),.011,r*.78,r,r*.49,5)
    }
  }
}

export function enclosures(work:YardWork){
  const turf=new Batch(),rng=random(1824)
  for(const lawn of [...gardens,quay])turf.surface(0xffffff,lawn,()=>.0157,p=>p)
  turf.mesh(work.body.group,ground,false)
  work.body.stone.surface(0x524e46,fuel,()=>.015)
  work.body.stone.surface(0x836951,junk,()=>.015)
  const grass=grasses(work,frame([0,0],1,0),rng)
  for(const [x,z] of shipyardTrees){
    if(x>600)continue
    for(let j=0;j<18;j++){
      const a=rng()*Math.PI*2,r=.231+rng()**1.31*1.117
      grass.tussock(x+Math.cos(a)*r,-z+Math.sin(a)*r,.721+.632*rng())
    }
  }
  for(const {f,w,kind} of fences){
    if(kind==='brick')continue
    for(let i=0;i<w*2.7;i++){
      const [x,z]=f.point(w*rng(),(.085+.311*rng())*(rng()<.313?-1:1))
      grass.tussock(x,-z,.832+rng()*.734)
    }
  }
  for(let i=0;i<3;i++){
    const [x,z]=quay[i],[u,n]=quay[i+1]
    for(let j=0;j<229;j++){
      const t=rng()
      grass.tussock(x+t*(u-x)+rng()**2*.794,-z-t*(n-z),.771+rng()*.961)
    }
  }
  grass.finish()
  palings(work)
  coalStacks(work)
}

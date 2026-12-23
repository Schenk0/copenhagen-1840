import type {Group} from 'three'
import {along,dist,type P,type V} from '../geometry'
import {sides,Work,wall,plankDoor} from '../mason'
import {course,rod} from '../moulding'
import type {YardWork} from '../wing'
import {pierced,casement,lunette,type Hole} from '../palace/masonry'
import {arcade,cream,ochre,limestone,plinth,string} from './arcade'
import {bayFrame,eaves,rainPipe} from './elevation'
import {strips,type Strip} from './bendPlan'
import {pt} from './site'

const {round,max}=Math
const lip=10.964
const ridge=14.524
const roof=0x789688
const sill=7.535
const vertex=([x,z]:P,y:number):V=>[x,y,z]
function halfway(a:P,b:P):P{
  return [(a[0]+b[0])/2,(a[1]+b[1])/2]
}

function storeys(work:YardWork,[a,b]:P[],seed:number,inside:boolean){
  const f=along(a,b),width=dist(a,b)
  const {body,trim}=work
  const bays=max(1,round(width/(inside?4.662:4.247)))
  const step=width/bays
  const windows:Hole[]=[]
  const gate=!inside&&bays>6
  const centre=step*(Math.floor(bays*.5)+.5)
  for(let i=0;i<bays;i++){
    const x=(i+.5)*step
    if(step<2.681)continue
    windows.push({x,y:sill,w:1.602,h:2.217})
    if(!gate||x!==centre)
      windows.push({x,y:inside?1.649:4.172,w:1.548,h:inside?2.667:1.336})
  }
  const fan={x:centre,y:4.338,w:2.39,h:1.112}
  pierced(body.stone,f,width,cream,lip,gate?[...windows,fan]:windows)
  for(const [i,o] of windows.entries()){
    casement(work,f,o,seed+i,'plain',o.h>1.5?0xefe9d9:0xe6e0cb)
    if(o.y===sill)bayFrame(work,f,o.x,step-.498,6.464,lip)
  }
  if(gate){
    plankDoor(body,f,centre,2.4,.109,fan.y,0x54645d)
    lunette(work,f,fan,seed+131,cream)
    for(const s of sides)body.stone.box(limestone,f,centre+s*1.323,2.179,.103,.313,4.454,.236)
  }
  const base=(l:number,r:number)=>{
    body.stone.box(plinth,f,(l+r)*.5,.319,.047,r-l,.797,.181)
    course(body.stone,ochre,f,l,r,.764,[[-.079,.036],[-.074,.146],[.031,.127],[.067,-.057]])
  }
  if(gate){base(0,centre-1.339);base(centre+1.339,width)}
  else base(0,width)
  course(body.stone,limestone,f,0,width,string,[[-.23,.002],[-.129,.143],[-.047,.149],[.023,.266],[.143,.281],[.15,-.019]])
  eaves(work,f,width,lip)
  for(let j=1;j<bays;j++){
    const x=j*step
    body.stone.box(ochre,f,x,3.519,.023,.416,5.451,.121)
    if(inside)continue
    for(let i=0;i<8;i++)trim.stone.box(0x9f907c,f,x,1.171+.587*i,.087,.391,.023,.012)
    if(j%4===1)rainPipe(work,f,x+.139,lip)
  }
  if(!inside&&bays===1&&seed%3===0)rainPipe(work,f,width*.093,lip)
}

// The low roof follows the changing span between the curving elevations.
// Near the bridge the last two bays run into the gallery roof.
function covering({body,trim}:YardWork,{back,outside,gate,index,s}:Strip){
  const [a,b]=back,[d,c]=outside
  const [p,q]=[halfway(a,c),halfway(b,d)]
  const h=(i:number)=>!gate||i<8?ridge:i===8?13.04:lip+.568
  const [i,j]=gate&&index>=7?[index,index+1]:[0,0]
  const left=s>0
  const l=vertex(p,h(left?j:i)),r=vertex(q,h(left?i:j))
  const b1=body.get('sheet')
  for(const [u,v] of [[a,b],[c,d]]){
    const from=vertex(u,lip),to=vertex(v,lip)
    b1.quad(roof,from,l,r,to,dist(u,v)*.41,dist(u,p)*.429)
    const n=round(dist(u,v)/.74)
    for(let k=0;k<n;k++){
      const t=k/n
      const p1:V=[u[0]+(v[0]-u[0])*t,lip,u[1]+(v[1]-u[1])*t]
      const p2:V=[l[0]+(r[0]-l[0])*t,l[1]+(r[1]-l[1])*t,l[2]+(r[2]-l[2])*t]
      rod(trim.iron,0x647065,p1,p2,.013,4)
    }
  }
  rod(body.iron,0x6a796c,l,r,.058,7)
}

function apron(w:YardWork,b:Strip){
  const {body,trim}=w
  const {front,back,a}=b
  const [left,right]=front
  const [l,r]=back
  const width=a.step*a.count
  arcade(w,a,true,true)
  const path=[left,right,r,l]
  body.get('graniteSetts').surface(0xdac6a7,path,()=>.066,([x,z])=>[.827*x,.827*z])
  body.stone.surface(ochre,path,()=>6.091)
  body.get('sheet').surface(0x796f63,path,()=>7.163)
  body.stone.box(plinth,a.f,width*.5,.014,-.079,width,.117,.226)
  for(const [u,v] of [[left,l],[right,r]]){
    const p=along(u,v)
    const depth=dist(u,v)
    const head=depth-.482
    const radius=(head-.91)*.5
    for(let k=0;k<14;k++){
      const at=(i:number,n:number)=>{
        const angle=i*Math.PI/14
        return p.pos(.91+radius*(1+Math.cos(angle)),3.79+1.573*Math.sin(angle),n)
      }
      const u1=at(k,-.153),u2=at(k+1,-.153)
      body.stone.quad(ochre,u1,u2,at(k+1,.153),at(k,.153))
      for(const z of [-.153,.153]){
        const v1=at(k,z),v2=at(k+1,z)
        trim.stone.quad(cream,v1,v2,[v2[0],6.104,v2[2]],[v1[0],6.104,v1[2]])
      }
    }
    body.stone.box(cream,p,depth-.08,3.021,0,.253,6.112,.59)
    trim.stone.box(limestone,p,depth-.181,3.706,0,.443,.201,.714)
    trim.stone.box(plinth,p,depth-.134,.295,0,.418,.722,.723)
  }
}

function endWall(w:YardWork,s:number,gate:boolean){
  const end=gate?[pt(40.756*s,269.118),pt(41.967*s,275.773)]:
    [pt(70.235*s,116.36),pt(84.69*s,116.36)]
  if((gate&&s>0)||(!gate&&s<0))end.reverse()
  const f=along(end[0],end[1])
  const width=dist(end[0],end[1])
  storeys(w,end,1572+s,true)
  w.body.stone.tri(cream,f.pos(0,lip,0),f.pos(width*.5,gate?lip+.568:ridge,0),f.pos(width,lip,0))
  if(gate)return
  const low=along(pt(s*65.52,116.36),pt(s*70.235,116.36))
  wall(w.body.stone,ochre,low,0,4.715,-.101,7.193)
  for(const u of sides){
    const door=along(low.point(2.357,0),low.point(2.357+u,0))
    plankDoor(w.body,door,0,1.864,.097,3.125,0x5b6256)
  }
}

export function bends(parent:Group){
  for(const s of sides)for(const gate of [false,true]){
    const w={body:new Work('honed'),trim:new Work('honed')}
    const seed=(gate?1921:1648)+s*21
    for(const b of strips){
      if(b.gate!==gate||b.s!==s)continue
      apron(w,b)
      storeys(w,b.back,seed+b.index*13,true)
      if(dist(b.outside[0],b.outside[1])>.1)storeys(w,b.outside,seed+b.index*23,false)
      covering(w,b)
    }
    endWall(w,s,gate)
    const c=gate?pt(s*56,255):pt(s*72,143)
    w.body.finish(parent,'The low stable ranges',c,483)
    w.trim.finish(parent,'The curved arcade',c,135)
  }
}

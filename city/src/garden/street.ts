import type {Group} from 'three'
import {Batch,along,type Frame} from '../geometry'
import {elevation,onDuty} from '../holmen/yard/exterior'
import {arch,archFace,legend,sides,shifted,wall,Work} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {pediment} from '../order'
import {lunette} from '../palace/masonry'
import {blind,canvas} from '../shop'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {booths,frontage,gate,portals} from './site'

const iron=0x323631,cap=0xdbccb0,ochre=0xcdb89b,ash=0x95816f
const tenancies=['Conditor','Strømper','','Bøger','Frugt','','Tobak','','Conditor','Thee','','','','']
const paint=[0x304c44,0x5c4333,0x4c4941,0x384849]

function shop(w:YardWork,i:number,linen:Batch){
  const u=booths[i],f=frontage(u),p=f.pos
  const {body,trim}=w,tone=paint[i%4],colour=i%4===0?0xe0d4bc:0xd9c8ac
  const b=2.284,d=4.942
  const front=shifted(f,-b,0),rear=along(f.point(b,-d),f.point(-b,-d))
  const sw=!!tenancies[i]
  elevation(w,front,b*2,{eave:3.942,paint:colour,sash:tone,base:.165,drain:false},[
    {type:'door',x:b-1.397,w:.782,h:2.245,y:.073,tone},
    {x:b,w:1.298,y:.821,h:1.494,type:sw?'store':'hatch',tone},
    {type:'door',x:b+1.397,w:.782,h:2.245,y:.073,tone},
    {x:b,w:1.269,y:2.985,h:.636,rise:.634,type:'cellar'}
  ])
  lunette(w,front,{x:b,w:1.269,y:2.985,h:.636},1005+i,tone)
  elevation(w,rear,b*2,{eave:3.939,paint:colour,sash:tone,base:.18,drain:false},
    i===8||i===0?[{type:'door',x:b-1.106,w:1.183,h:2.27,y:.05,tone},{x:b+.743,w:1.451,y:.98,h:1.379,tone}]
      :[{x:b,w:1.132,y:1.182,h:1.156,tone}])
  for(const s of sides){
    const g=along(f.point(s*b,0),f.point(s*b,-d))
    wall(body.get('render'),colour,g,0,d,-.07,3.988)
    body.stone.box(ash,g,d*.5,.101,0,d,.222,.116)
    body.stone.box(cap,g,d*.5,3.944,0,d+.31,.18,.27)
    const x=(b+.273)*s
    body.get('sheet').quad(0x5e5952,p(x,4.008,.296),p(0,5.076,.296),p(0,5.076,-d-.294),p(x,4.008,-d-.294),3.46,6.51)
    body.iron.box(0x605245,g,d*.5,4.015,s*.229,d+.588,.087,.132)
    for(let j=0;j<8;j++){
      const n=.252-j*.761
      rod(trim.iron,0x615951,p(x,4.022,n),p(0,5.099,n),.019,4)
    }
  }
  for(const g of [front,rear]){
    body.stone.tri(colour,g.pos(0,3.861,0),g.pos(b,4.964,0),g.pos(2*b,3.861,0))
    pediment(body,g,b,3.963,.161,2.351,.931,0xd4c4ae)
    body.stone.tri(colour,g.pos(.384,4.084,.166),g.pos(b,4.784,.166),g.pos(b*2-.384,4.084,.166))
  }
  if(sw){
    legend(trim,f,0,2.666,.098,2.739,.407,[tenancies[i]],true)
    if(i===4||i===8||i===3)blind(linen,trim.iron,f,0,2.099,2.454,.577,i)
    else body.wood.box(tone,f,0,.822,.182,1.687,.084,.499)
    const put=dress(f)
    if(i===3)for(let k=-2;k<=2;k++)put('books',k*.272,.858,.233,k*.073,.731)
    if(i===4)for(let k=-5;k<=5;k++)put(k%2?'apple':'lemon',k*.112,.867,.28,k*.763)
    if(i===0||i===8)put('roseTray',-.19,.877,.198,0,.64)
    if(i===3||i===4||i===0||i===8)body.wood.box(tone,f,0,.811,.196,1.677,.113,.52)
    onDuty(f.point(-.128,1.014),f.point(.056,0),[6,17,7,10,9,24,8,7,5,24][i],'browse')
    if(i===3||i===8||i===0)onDuty(f.point(.879,1.367),f.point(-.132,.737),i?10:17,'talk')
  }
}

function rail({body,trim}:YardWork,left:number,right:number){
  const width=right-left
  if(width<.4)return
  const n=.728
  body.stone.box(ash,gate,(left+right)*.5,.226,n,width,.474,.424)
  body.stone.box(0xb5a590,gate,(left+right)*.5,.485,n,width,.083,.466)
  const count=Math.ceil(width/6.4)
  for(let i=0;i<=count;i++){
    const u=left+width*i/count
    body.stone.box(ochre,gate,u,1.345,n,.492,2.742,.567)
    for(const [h,y,w]of [[.28,.573,.62],[.613,.091,.662],[2.53,.1,.572],[2.653,.148,.629],[2.721,.039,.672]])
      trim.stone.box(cap,gate,u,h,n,w,y,w)
  }
  for(const y of [.613,2.138,2.253])body.iron.box(iron,gate,(left+right)/2,y,n,width,.045,.045)
  const steps=Math.ceil(width/.172)
  for(let i=1;i<steps;i++){
    const u=left+width*i/steps
    trim.iron.box(iron,gate,u,1.461,n,.026,1.846,.026)
    trim.iron.post(iron,gate.point(u,n),2.37,2.489,.045,.002,4)
  }
}

function portal(w:YardWork,u:number,monument:boolean){
  const f=frontage(u),{body,trim}=w
  const start=monument?3.742:2.819
  for(const s of sides){
    const x=s*2.995
    body.stone.box(ochre,f,x,start*.5,-.443,.803,start,.872)
    for(let i=0;i<11;i++)trim.stone.box(cap,f,x,.16+i*.272,-.451,.819,.243,.936)
    for(const [y,h,width]of [[.23,.491,1.034],[.514,.089,1.123],[2.943,.102,.946],[3.042,.118,1.014]])
      body.stone.box(y<.3?ash:cap,f,x,y,-.436,width,h,width)
    if(!monument)sphere(trim.stone,0xd9cdb5,f,x,3.401,-.433,.317,11)
    const l=along(f.point(2.584*s,-.525),f.point(2.743*s,-3.01))
    for(let i=0;i<17;i++){
      const a=i*.152
      const high=2.479+.278*Math.cos(i*.409)
      trim.iron.box(iron,l,a,high/2+.102,0,.032,high,.036)
      trim.iron.post(i%4?iron:0xcf9540,l.point(a,0),high+.052,high+.223,.047,.005,5)
    }
    for(const y of [.27,.427,1.689,2.201])body.iron.box(iron,l,1.239,y,0,2.506,.073,.073)
    body.iron.box(iron,l,2.51,1.348,0,.113,2.637,.113)
  }
  if(monument){
    const a=archFace(f,0,3.034,2.589,2.358)
    arch(body.stone,cap,a,0,.679,-.893,.993,19)
    for(const s of sides){
      const x=s*3
      for(let i=0;i<8;i++){
        const y=3.092+i*.323
        const reach=Math.sqrt(Math.max(0,1-((y-3.034)/3.089)**2))*3.161
        const edge=Math.min(reach,2.691)
        trim.stone.box(ochre,f,s*(3.429+edge)*.5,y+.162,-.457,3.429-edge,.317,.847)
      }
      body.stone.box(cap,f,x,4.561,-.443,.824,3.086,.86)
    }
    for(const [a,d] of [[5.459,.118],[5.824,.14],[6.092,.271],[6.256,.398]])
      body.stone.box(cap,f,0,a,-.462,6.813+2*d,.222,.83+2*d)
    body.stone.box(ochre,f,0,5.994,-.447,6.806,.538,.813)
    course(trim.stone,ash,f,-3.511,3.511,6.014,[[0,.01],[.117,.283],[.142,.177],[.174,.06]])
  }
}

export function street(parent:Group){
  for(const [i,l]of portals.entries()){
    const r=portals[i+1]??393.05
    const w={body:new Work(),trim:new Work()},cloth=new Batch()
    portal(w,l,i===1)
    let previous=l+3.46
    for(const [j,x]of booths.entries()){
      if(x<l||x>r)continue
      rail(w,previous,x-2.287)
      shop(w,j,cloth)
      previous=x+2.287
    }
    rail(w,previous,r-(i===3?0:3.43))
    if(i===0)rail(w,.24,l-3.46)
    cloth.mesh(w.trim.group,canvas)
    const at=gate.point((l+r)*.5,0)
    w.body.finish(parent,'Kronprinsessegade',at,534)
    w.trim.finish(parent,'Butikspavillonerne',at,181)
  }
}

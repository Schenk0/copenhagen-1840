import {type Frame,along} from '../geometry'
import {cornice,sides,shifted,wall} from '../mason'
import {course,raised} from '../moulding'
import {dress} from '../models'
import {pilaster} from '../order'
import {shaft} from '../palace/dressed'
import {casement} from '../palace/sashes'
import {beds,pierced,type Hole} from '../palace/masonry'
import {pitched,dormer} from '../pitched'
import {rainPipe} from '../ridebane/elevation'
import {front,type YardWork,type Exterior} from '../wing'
import {half,width,depth,moltke,levetzau,type Palace} from './site'
import {archedLight,cellar} from './windows'
import {attic} from './attic'

export const cream=0xe6d7b8,buff=0xc4b491,tile=0x343338,paint=0x463c33
const high=16.247,projection=7.851
const piers=[-7.151,-3.212,-2.061,2.061,3.212,7.151]
const ash=0xaa9576,ochre=0xc8b48e

function parapet({body}:YardWork,f:Frame,length:number,n:number){
  const count=Math.floor(length/.443)
  for(const [dy,h,d,c] of [[.126,.252,.531,ochre],[1.087,.215,.481,buff],[1.219,.071,.576,cream]]){
    body.stone.box(c,f,length/2,high+dy,n,length,h,d)
  }
  for(let i=0;i<count;i++){
    const u=(i+.5)*length/count
    const at=(y:number,r:number)=>sides.flatMap(s=>sides.map(t=>f.pos(u+s*r,high+y,n+s*t*.193)))
    let a=at(.247,.179)
    for(const [y,r] of [[.342,.183],[.445,.121],[.784,.103],[.931,.192],[.985,.184]]){
      const b=at(y,r)
      for(let j=0;j<4;j++)body.stone.quad(j===3?cream:buff,a[j],b[j],b[(j+1)%4],a[(j+1)%4])
      a=b
    }
  }
}

function balcony(work:YardWork,h:Palace){
  const {body,trim}=work,cut=body.get('honed')
  const f=shifted(h.f,half,.119),put=dress(f)
  for(const x of piers){
    const p=f.point(x,.783)
    body.stone.box(buff,f,x,6.927,.752,1.121,.973,1.225)
    body.stone.box(cream,f,x,7.414,.773,1.208,.182,1.268)
    body.stone.box(ash,f,x,7.554,.773,1.125,.114,1.138)
    shaft(cut,cream,p,[[7.603,.547],[7.698,.547],[7.761,.461],[7.91,.427],
      [9.47,.424],[11.74,.407],[14.249,.363],[14.316,.397]],24)
    body.stone.post(buff,p,14.297,15.224,.361,.502,16)
    put('corinthian',x,14.254,.783,0,1.099)
    for(const [y,r] of [[7.71,.568],[7.827,.486],[14.262,.396]])
      trim.stone.post(cream,p,y-.041,y+.041,r,r,24)
    body.stone.box(cream,f,x,15.285,.783,1.167,.183,1.164)
    body.stone.box(buff,f,x,high+.67,.793,1.014,1.338,.964)
  }
  for(const j of [0,2,4]){
    const x=(piers[j]+piers[j+1])*.5,span=piers[j+1]-piers[j]-1.104
    put('amalieBalcony',x,6.558,1.207,0,[span/2.822,1.06,1])
  }
  const b=2*projection
  for(const [y,dy,n] of [[6.257,.264,1.417],[6.416,.164,1.486],[15.644,.579,1.417],[16.093,.326,1.774]])
    body.stone.box(cream,f,0,y,n*.5-.059,b+.537,dy,n+.198)
  for(const [y,n] of [[6.389,1.474],[15.936,1.745]]){
    course(cut,cream,f,-projection-.342,projection+.342,y,[
      [-.194,n-.277],[-.138,n+.015],[-.056,n+.074],[.032,n+.071],
      [.057,n+.154],[.138,n+.181],[.154,n-.188]
    ])
  }
  parapet(work,shifted(f,-projection,0),b,.852)
  for(const side of sides){
    const close=along(f.point(side*projection,-.119),f.point(side*projection,.811))
    wall(body.stone,buff,close,0,.93,-.092,6.232)
    wall(body.stone,buff,close,0,.119,6.232,high)
    put(side>0?'mercury':'neptune',side*7.158,high+1.314,.797,Math.PI+side*.357,1.151)
    body.stone.box(ochre,f,side*2.791,high+1.374,.817,1.251,.327,.892)
    put(side>0?'carvingKing':'carvingQueen',side*2.791,high+1.65,.989,-side*.39,1.171)
  }
  put('amalieArms',0,18.596,.831)
  if(h===levetzau){
    // Simplified raised portcullis on the dexter field.
    for(const i of [-1,0,1]){
      const x=.475+i*.189
      cut.box(cream,f,x,18.65,1.334,.071,.768,.109)
      cut.box(ochre,f,.475,18.64+i*.18,1.348,.671,.064,.108)
    }
  }
}

// The three central openings sit in the projecting stone base. Free
// columns above it stand away from the much taller windows of the hall.
function section(work:YardWork,h:Palace,f:Frame,length:number,index:number){
  const {body,trim}=work,center=index===1,first=index===0
  const windows=center?[projection-4.94,projection,projection+4.94]:
    [2.061,5.448,length-5.448,length-2.061]
  const cuts:Hole[]=[]
  const hall=shifted(f,0,-.811),outer=shifted(f,0,.142)
  const entrance=center&&h!==moltke
  for(const [i,x] of windows.entries()){
    const id=h.number+index*71+i*7
    const end=first?i<2:i>1
    const face=center?hall:end?outer:f
    const door=entrance?.36:2.078
    const lower={x,w:center?2.134:1.817,y:door,h:(center?4.264:4.901)-door}
    const upper={x,w:center?2.121:1.821,y:center?6.584:7.232,h:center?4.173:3.325}
    const rise=center?1.062:.217
    archedLight(work,f,lower,id,rise,entrance)
    cuts.push({...lower,h:lower.h+rise})
    if(center){
      archedLight(work,face,upper,id+1,1.059,false)
      cuts.push({...upper,h:upper.h+1.059})
      dress(face)('amalieCarving',x,12.598,.069,0,[1.09,1.367,1.049])
    }else{
      const little={x,w:1.943,y:13.328,h:1.397}
      cuts.push(upper,little)
      const shade=h===moltke?first&&end:h===levetzau?!first&&!end:!first&&i===3
      casement(work,face,upper,id+1,'plain',0xf3edda,shade)
      casement(work,face,little,id+2,'plain')
      if(end){
        dress(face)('festoon',x,11.978,.078,0,[.712,1.452,1.116])
        raised(body.stone,buff,face,x,11.91,-.028,2.434,1.569,.078,.032)
        trim.stone.box(cream,face,x,12.746,.053,2.48,.107,.174)
      }
    }
    if(!entrance){
      const o={x,w:1.789,y:.369,h:.841}
      cuts.push(o)
      cellar(work,f,o,id+5)
    }
  }
  const shade=[0xd3c2a3,0xd3c6b0,0xcbbb9e,0xc5b69d][h.number%4]
  const order=6.21
  pierced(body.stone,f,length,0xbca989,order,cuts)
  beds(work,f,length,cuts,.269,.429,14)
  body.stone.box(0x9e8e7c,f,length/2,.132,.022,length,.361,.109)
  if(!entrance)body.stone.box(buff,f,length/2,1.467,.047,length,.174,.198)
  course(body.stone,cream,f,0,length,6.156,[[-.323,-.017],[-.317,.206],[-.209,.233],[-.153,.363],[.089,.451],[.136,-.014]])
  if(center){
    pierced(body.stone,hall,length,shade,high,cuts,order)
    return
  }
  // The outermost pair of bays advances slightly. Continue the edge
  // through the cornice and behind the paired pilasters.
  const half=length/2
  for(const [left,right] of [[0,half],[half,length]]){
    const end=first===(left===0)
    const face=shifted(end?outer:f,left,0)
    const windows=cuts.filter(o=>o.x>left&&o.x<right).map(o=>({...o,x:o.x-left}))
    pierced(body.stone,face,half,shade,high,windows,order)
    cornice(body,face,half,high,cream,true)
    parapet(work,face,half,.187)
  }
  const outerEdge=first?0:length
  for(const u of [outerEdge,half]){
    body.stone.quad(shade,f.pos(u,order,0),f.pos(u,high,0),outer.pos(u,high,0),outer.pos(u,order,0))
  }
  for(const u of [.447,3.763,half-.283]){
    const x=first?u:length-u
    const face=outer
    pilaster(body,trim,face,x,6.281,15.54,cream)
    body.stone.box(ash,face,x,6.436,.103,.927,.258,.384)
    body.stone.box(buff,face,x,high+.63,.166,.95,1.264,.932)
    const put=dress(face)
    if(u===3.763)put(first?'mercury':'neptune',x,high+1.25,.182,Math.PI,1.037)
    else put('urn',x,high+1.242,.176,0,1.638)
  }
  pilaster(body,trim,f,first?length-.448:.448,6.281,15.54,cream)
  rainPipe(work,f,first?half+.234:half-.234,high,.358)
}
export function palace(work:YardWork,h:Palace){
  const {body}=work
  const side=half-projection
  section(work,h,h.f,side,0)
  section(work,h,shifted(h.f,side,.93),2*projection,1)
  section(work,h,shifted(h.f,half+projection,0),side,2)
  balcony(work,h)
  const garden:Exterior={family:'render',colour:0xd9c8a9,cellar:true,wood:paint,bays:11,door:[5],
    rows:[[2.069,4.931],[7.132,10.578],[13.336,14.779]],surrounds:true}
  const back=along(h.main.p[2],h.main.p[3])
  front(work,back,width,high,garden,h.number+14)
  for(const i of [1,3]){
    const p=along(h.main.p[i],h.main.p[(i+1)%4])
    front(work,p,depth,high,{...garden,bays:5,door:[],blind:i===1?[0]:[4]},h.number+18*i)
  }
  for(const x of [half-6.49,half-2.118,half+2.118,half+6.49])
    pilaster(work.body,work.trim,back,x,6.369,15.694,cream)
  body.stone.box(cream,back,half,6.227,.079,width,.338,.539)
  body.stone.box(cream,back,half,.209,.266,2.307,.223,.702)
  const stack=pitched(body,h.main.p,high,6.098,tile,.419)
  for(const q of [.05,.284,.499,.718,.955])stack(q,buff,1.033)
  for(const s of sides){
    attic(work,h.f,half+s*14.284,high,h.number+9+s,false)
    attic(work,h.f,half+s*4.741,high,h.number+7+s,true)
    dormer(body,back,half+s*9.748,high,-.379,h.number+22,true,tile)
  }
}

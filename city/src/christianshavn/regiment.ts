import {along,dist,type Frame} from '../geometry'
import {arch,archFace,sides} from '../mason'
import {pediment} from '../precinct'
import {pitched} from '../pitched'
import {rod} from '../moulding'
import {buildWing,front,type YardWork,type Exterior} from '../wing'
import {quarters,farm,barracks} from './site'

const buff=0xbea680,brick=0xd2b48a,ledge=0xd6c6ab,tar=0x43382e
const eaves=14.623,clay=0x784c3c

function stable(w:YardWork,f:Frame,x:number){
  const at=archFace(f,x,2.486,1.441,.777)
  const {body,trim}=w
  const sill=0x9a8b79
  for(const s of sides){
    body.get('straw').box(buff,f,x+s*1.013,1.612,.089,.783,2.256,.191)
    body.get('straw').box(brick,f,x+s*1.549,1.284,.152,.277,2.599,.344)
    body.stone.box(sill,f,x+s*1.578,.267,.176,.394,.578,.41)
    trim.stone.box(ledge,f,x+s*1.573,2.427,.161,.347,.153,.391)
  }
  arch(body.get('straw'),brick,at,-.044,.277,.077,.263,15)
  body.wood.box(tar,f,x,1.239,.248,2.878,2.493,.142)
  for(let i=0;i<16;i++){
    const a=i/16*Math.PI,b=(i+1)/16*Math.PI
    body.wood.tri(0x302a26,at(a,0,.291),at(b,0,.291),f.pos(x,2.42,.291))
    const u=x+(i-7.5)*.177
    trim.wood.box(i%2?0x4e473c:0x584e42,f,u,1.256,.324,.168,2.461,.068)
    if(i%2===1)rod(trim.iron,0x453e30,at(a,0,.356),f.pos(x,2.419,.356),.022)
  }
  for(const s of sides){
    for(const y of [.34,1.158,2.184])trim.iron.box(0x35312d,f,x+s*.827,y,.371,1.319,.072,.054)
    trim.wood.box(0x49382e,f,x+s*.052,1.257,.371,.097,2.511,.071)
  }
}

export function artillery(w:YardWork){
  const {body,trim}=w
  const style:Exterior={family:'straw',colour:brick,sash:0xd9d3c4,wood:0x514b44,
    cap:ledge,bays:5,rows:[[1.476,2.741],[4.31,6.703],[7.879,10.123],[11.467,13.531]]}
  const {p}=barracks
  const ends={...style,bays:6}
  const rear={...style,bays:23,door:[5,17]}
  for(let i=1;i<4;i++){
    const a=p[i],b=p[(i+1)%4]
    front(w,along(a,b),dist(a,b),eaves,i===2?rear:ends,3124+i*154)
  }
  // Twin projecting gables and a short recessed centre in front of the
  // long roof ridge. The footprint follows the first construction phase.
  const stack=pitched(body,p,eaves,7.23,clay,.272)
  for(let j=0;j<7;j++)stack((.5+j)/7,0xae9475,1.043)
  for(const [i,r] of quarters.slice(1).entries()){
    const {w:width,p,face:f}=r
    const centre=i===2
    const bays=centre?7:5
    front(w,f,width,eaves,{...style,bays},5281+121*i)
    for(const k of [1,3]){
      const a=p[k],b=p[(k+1)%4]
      front(w,along(a,b),dist(a,b),eaves,{...style,bays:4,closed:centre},5583+k*71+261*i)
    }
    body.stone.box(buff,f,width*.5,3.546,.033,width,.314,.161)
    body.stone.box(ledge,f,width*.5,3.701,.131,width+.087,.118,.275)
    if(centre){
      pitched(body,p,eaves,3.014,clay)
      stable(w,f,width/2)
      continue
    }
    for(const j of [1,3])stable(w,f,width*(j+.5)/bays)
    for(const s of sides){
      const x=width*.5+s*(width*.5-.489)
      body.get('straw').box(buff,f,x,eaves*.5,.087,.845,eaves,.248)
      trim.stone.box(ledge,f,x,eaves-.47,.121,1.03,.181,.413)
    }
    const half=width*.5,rise=3.967
    const height=eaves+rise
    pediment(body,f,half,eaves+.064,.083,half,rise,ledge,brick)
    for(const s of sides){
      const x=half+s*(half+.296)
      body.roof.quad(clay,f.pos(x,eaves,-.244),f.pos(half,height,-.244),
        f.pos(half,height,-21.184),f.pos(x,eaves,-21.184),5.18,10.562)
      const u=half+s*1.27
      body.wood.box(0x514438,f,u,eaves+1.537,.128,1.287,1.618,.163)
      for(const d of [-.621,0,.621])trim.wood.box(ledge,f,u+d,eaves+1.537,.225,.083,1.615,.062)
      for(let j=0;j<4;j++)trim.wood.box(ledge,f,u,eaves+.743+j*.524,.225,1.332,.079,.062)
    }
  }
  for(const [i,r] of farm.entries()){
    const lodge=i===4,bays=Math.round(r.w/3.2)
    const details:Exterior={family:lodge?'render':'straw',colour:lodge?0xe7c489:0xbba486,
      rows:[[1.11,2.795]],bays,door:[1,bays-2],sash:0xbcaf98,wood:0x4f4b39}
    buildWing(w,r,{front:details,back:{...details,door:[]},roof:{high:lodge?3.46:4.327,
      rise:Math.min(5.428,r.depth*.387),tile:lodge?0xa64c32:0x97573e,stacks:lodge?[.478]:[.176,.763]}},3165+i*156)
  }
}

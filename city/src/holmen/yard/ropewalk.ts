import {along,random,type Frame} from '../../geometry'
import {archFace,bead,sides} from '../../mason'
import {dress} from '../../models'
import {raised,rod} from '../../moulding'
import {beam} from '../../timbers'
import type {YardWork} from '../../wing'
import {overheadGate} from '../../world'
import {lime,iron,sandstone} from '../stonework'
import {ropeClear,ropeDoor,ropeEnds} from './area'
import {ash,clay,elevation,gabled,onDuty,oxblood,rows,tar,teal} from './exterior'
import {hemp,rope,tarShed,yarn} from './grounds'
import {timberHall,warehouse} from './houses'
import {face,rectangle} from './plan'

const buff=0xc4a46f,red=0x9c5038
const eave=4.653,rise=5.185

// Looking through the cross passage reveals the scale of the hall. The
// tight lines run uninterrupted from one gable to the other, above the
// floor and clear of the two opposed doors.
function ropes(work:YardWork){
  const {body,trim}=work
  const {f,w,depth}=rope
  const mid=-depth/2
  for(const s of sides){
    const x=ropeDoor+s*ropeClear
    const a=along(f.point(x,0),f.point(x,-depth))
    for(let i=0;i<5;i++){
      const n=-depth*i/4
      body.wood.box(tar,f,x,eave*.5,n,.282,eave,.297)
      body.stone.box(ash,f,x,.227,n,.441,.491,.44)
      for(const d of sides)beam(body.wood,tar,f.pos(x,eave-1.046,n),f.pos(x,eave-.238,n+d*.961),.144,.174)
    }
    for(const y of [.429,1.116,3.257,4.228])body.wood.box(0x655241,a,depth*.5,y,0,depth,.176,.162)
    for(let i=1;i<19;i++){
      const h=i*5.61
      const u=x+s*h
      body.wood.box(tar,f,u,eave-.328,mid,.193,.279,depth)
      for(const n of [mid-3.114,mid+3.114]){
        body.wood.box(tar,f,u,2.218,n,.184,4.639,.201)
        trim.wood.box(0x8c7049,f,u,1.116,n,.131,.171,2.419)
      }
    }
    for(const n of [-2.143,-4.841,-8.173,-10.567]){
      for(let j=0;j<3;j++){
        const span=90.712
        const d=n+j*.178
        rod(trim.wood,j===0?0xc2a06e:0x9d8159,f.pos(x,1.286,d),f.pos(x+s*span,1.286,d),.039,6)
      }
    }
  }
  for(const i of [0,2]){
    const {f:side,w:span}=face(rope,i)
    const x=i===0?ropeDoor:span-ropeDoor
    const p=side.pos
    const top=3.764
    body.wood.box(tar,side,x,top+.496,.033,2*ropeClear,.993,.317)
    for(const s of sides){
      const u=x+ropeClear*s
      body.wood.box(tar,side,u,top*.5,.087,.266,top,.218)
      body.wood.box(teal,side,u+s*1.669,1.872,.135,3.329,3.658,.145)
      for(let j=0;j<13;j++)trim.wood.box(0x514b38,side,u+s*(.177+j*.249),1.892,.194,.236,3.562,.071)
      for(const y of [.484,2.452,3.357])trim.iron.box(iron,side,u+s*.821,y,.233,1.563,.086,.084)
      beam(body.wood,teal,p(u,.369,.251),p(u+s*3.054,3.376,.251),.124,.126)
      dress(side)('lantern',u+s*3.77,3.338,.186,0,.916)
    }
    body.wood.box(ash,side,x,top+.378,.143,2*ropeClear+.239,.144,.319)
    body.wood.box(tar,side,x,eave-.158,.162,2*ropeClear+.239,.197,.297)
  }
  overheadGate(rectangle(f,ropeDoor-ropeClear,ropeDoor+ropeClear,.312,-depth-.312),3.676)
}

function end(work:YardWork,i:number){
  const {f,w}=face(rope,i)
  const {body,trim}=work
  const lights=rows(w,5,[[1.212,1.862]],1.061)
  lights[2]={x:w*.5,type:'hatch',y:.073,h:3.383,w:2.245,tone:teal}
  elevation(work,f,w,{paint:0xe1d2b1,eave,base:.108,sash:0x8e8477},lights)
  for(const s of sides){
    const u=w*.5+s*2.7
    raised(body.stone,sandstone,f,u,eave+1.014,.016,1.209,1.551,.145,.061)
    body.wood.box(tar,f,u,eave+1.025,.186,.928,1.222,.087)
    for(let j=0;j<6;j++)trim.wood.box(teal,f,u,eave+.524+j*.19,.243,.817,.144,.066)
  }
  const at=archFace(f,w*.5,eave+2.263,.981,.981),q=f.pos(w*.5,eave+2.263,.021)
  for(let j=0;j<32;j++)body.wood.tri(tar,q,at(j*Math.PI/16,0,.011),at((j+1)*Math.PI/16,0,.011))
  for(let j=0;j<16;j++)rod(trim.wood,ash,q,at(j*Math.PI/8,0,.037),.026)
  bead(body.stone,lime,at,0,.059,.191)
}

export function ropewalk(work:YardWork){
  const {body}=work
  const rng=random(1641)
  for(const [j,h] of ropeEnds.entries()){
    for(const i of [0,2]){
      const {f,w}=face(h,i)
      const n=Math.round(w/3.394)
      const lights=rows(w,n,[[1.372,1.774]],1.307)
      const bays=lights.filter((v,k)=>{
        if(j===0?v.x>w-4.11:v.x<4.11){
          if(!i)return false
        }
        if(i===2&&(j===0?v.x<4.11:v.x>w-4.11))return false
        if(!i&&j&&v.x>w-hemp.w)return false
        if(k%15===7)Object.assign(v,{type:'hatch',y:.118,w:2.425,h:3.123,tone:oxblood})
        else if(rng()<.179)Object.assign(v,{type:'hatch',tone:teal})
        else v.type='store'
        return true
      })
      const last=j&&i===0?hemp.w:0
      elevation(work,f,w-last,{paint:buff,eave,sash:0x7d7159,base:.151},bays)
      for(let k=0;k<=n;k+=4){
        const x=w*k/n
        if(x>w-last)continue
        body.stone.box(0xdac6a0,f,x,eave*.5,.052,.364,eave-.083,.171)
        body.stone.box(ash,f,x,.24,.082,.459,.526,.229)
      }
      for(let k=1;k<n;k+=7){
        const x=w*(k+.49)/n
        if(x>w-last)continue
        const y=eave+1.376
        const high=f.pos(x,y+.418,-1.744)
        body.wood.box(tar,f,x,y-.107,-1.024,.981,.609,.162)
        for(const s of sides){
          const u=x+s*.633
          body.roof.tri(red,f.pos(x,y+.418,-.972),f.pos(u,y+.02,-.962),high)
        }
      }
    }
  }
  gabled(work,rope,eave,rise,red,0xe1d2b1)
  end(work,1)
  end(work,3)
  ropes(work)
  warehouse(work,hemp,{paint:0xdccea8,eave:5.838,bays:7,rise:3.841,hatches:[1,5],tile:clay,ends:true,closed:[2]})
  warehouse(work,yarn,{paint:0xbc9767,eave:4.503,bays:9,rise:4.409,hatches:[2,5,7],tile:0x874329})
  timberHall(work,tarShed,6,3.5,2.922,0x6a4831)
  onDuty(rope.f.point(ropeDoor-2.905,1.731),rope.f.point(ropeDoor-.614,3.48),3,'watch')
}

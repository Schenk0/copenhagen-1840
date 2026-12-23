import {random} from '../../geometry'
import {archFace,bead,sides,wall} from '../../mason'
import {dress} from '../../models'
import {beam} from '../../timbers'
import {pitched} from '../../pitched'
import type {YardWork} from '../../wing'
import {ash,clay,elevation,gabled,pine,rows,soot,stacks,tar,teal} from './exterior'
import {face,type House} from './plan'

type Office={
  bays:number,paint:number,eave:number,rise:number,door:number,
  roof?:number,one?:boolean,wood?:boolean,backdoor?:number,chimney?:number[]
}

export function office(work:YardWork,h:House,d:Office){
  const {body,trim}=work
  const {paint,eave,rise,one}=d
  const top=d.roof??clay
  for(let i=0;i<4;i++){
    const {w,f}=face(h,i)
    const n=i%2?Math.max(2,Math.round(w/3.24)):d.bays
    const lights=rows(w,n,one?[[1.011,eave-1.621]]:
      [[eave*.179,eave*.273],[eave*.613,eave*.263]],Math.min(w/n*.563,1.289))
    const entry=i===0?d.door:i===2?d.backdoor:undefined
    if(entry!==undefined&&entry>=0){
      const x=lights[entry].x
      lights[entry]={x,y:one?.21:.446,type:'door',w:1.381,h:one?2.176:eave*.407,tone:teal}
      for(const s of sides)body.stone.box(ash,f,x+s*.773,1.377,.042,.168,2.894,.163)
    }
    elevation(work,f,w,{paint,eave,base:one?.228:.421,sash:0xbba990,drain:true,cap:d.wood?tar:0xd9c298},lights)
    if(!one)body.stone.box(ash,f,w*.5,eave*.528,.05,w,.152,.168)
    if(!d.wood)continue
    for(let j=0;j<=n;j++){
      const u=w*j/n
      body.wood.box(tar,f,u,eave*.5,.062,.141,eave,.146)
      if(j<n&&(j===0||j===n-1)){
        const sign=j?-1:1
        const a=u+(j?w/n:0)
        beam(trim.wood,tar,f.pos(a,.49,.063),f.pos(a+sign*.775,eave*.456,.063),.092,.147)
      }
    }
    for(const y of [.458,eave*.5,eave-.192])body.wood.box(tar,f,w*.5,y,.068,w,.161,.143)
  }
  pitched(body,h.p,eave,rise,top,.298)
  stacks(work,h,eave+rise,d.chimney??[.457])
}

type Warehouse={
  eave:number,rise:number,paint:number,bays:number,upper?:boolean,tile?:number,ends?:boolean,
  hatches:number[],frame?:number,plaster?:boolean,closed?:number[]
}

// Practical stores face the working yards. Wide loading bays, iron
// shutters and gable doors distinguish them from the officers’ houses.
export function warehouse(work:YardWork,h:House,d:Warehouse){
  const {body,trim}=work
  const rng=random(Math.round((h.f.x+h.f.z)*23.76))
  const {eave,paint,rise,upper}=d
  const tile=d.tile??clay
  for(let i=0;i<4;i++){
    if(d.closed?.includes(i))continue
    const {w,f}=face(h,i)
    const count=i%2?Math.max(1,2*Math.floor(w/6.684)+1):d.bays
    const lights=rows(w,count,upper?[[1.114,eave*.273],[eave*.631,eave*.236]]:
      [[eave*.341,eave*.392]],Math.min(1.352,w/count*.493))
    const doors=i%2?d.ends?[Math.floor(count*.5)]:[]:d.hatches
    for(const [j,g] of lights.entries()){
      const hatch=doors.includes(j%count)
      if(hatch){
        const y=j<count?.129:eave*.514
        lights[j]={x:g.x,y,w:Math.min(w/count*.78,j<count?2.726:2.021),
          h:j<count?Math.min(eave-.542,upper?3.13:3.433):eave*.351,type:'hatch',tone:d.frame??teal}
      }else if(rng()<.236){
        g.type='hatch'
        g.tone=d.frame??0x69543e
      }else g.type='store'
    }
    elevation(work,f,w,{paint,eave,base:.166,sash:d.frame??0x877967,cap:d.plaster?0xd4c19e:soot},lights)
    if(upper)body.stone.box(ash,f,w*.5,eave*.492,.036,w,.143,.173)
    for(const j of doors){
      const v=lights[j]
      body.wood.box(soot,f,v.x,v.y+v.h+.093,.073,v.w+.348,.165,.211)
      if(!upper)continue
      body.wood.box(tar,f,v.x,eave-.399,.809,.173,.181,1.873)
      beam(trim.wood,soot,f.pos(v.x,eave-.126,.153),f.pos(v.x,eave-.413,1.141),.086,.092)
    }
    if(!upper&&w>9.7&&!d.plaster){
      for(let j=0;j<=count;j++)body.wood.box(tar,f,w*j/count,eave*.5,.04,.113,eave,.142)
    }
  }
  gabled(work,h,eave,rise,tile,paint)
  for(const i of [1,3]){
    if(d.closed?.includes(i))continue
    const {f,w}=face(h,i)
    const width=Math.min(w*.239,2.127)
    body.wood.box(tar,f,w*.5,eave+rise*.341,.045,width,rise*.503,.166)
    for(let j=0;j<7;j++){
      trim.wood.box(d.frame??pine,f,w*.5,eave+rise*(.154+j*.058),.132,width-.093,rise*.046,.107)
    }
  }
}

// A long diagonal brace every third frame, worn vertical boards and a
// deep open bay beneath the tie beams. Stacks of deals show the scale.
export function timberHall(work:YardWork,h:House,bays:number,height:number,rise:number,colour:number,roof=clay){
  const {body,trim}=work
  const {f,w,depth}=h
  const rng=random(Math.round(h.f.x*55+h.f.z))
  const step=w/bays
  const p=f.pos
  const timbers=dress(f)
  for(let i=0;i<4;i++){
    const {w,f}=face(h,i)
    if(i!==0){
      wall(body.wood,tar,f,0,w,-.076,height)
      const boards=Math.ceil(w/.249),width=w/boards
      for(let j=0;j<boards;j++){
        const c=[0x715137,colour,colour,colour,0x765540,0x806344][Math.floor(rng()*6)]
        wall(body.wood,c,f,j*width,(j+1)*width-.011,0,height,.021+rng()*.012)
      }
    }
    if(i===2){
      for(let j=0;j<2*bays;j++)body.wood.box(tar,f,j*step*.5,height*.5,.047,.107,height,.114)
    }
    if(i%2){
      for(let j=0;j<=4;j++)body.wood.box(tar,f,j*w*.25,height*.5,.069,.156,height,.138)
      for(const s of sides){
        beam(body.wood,tar,f.pos(w*.5,.132,.076),f.pos(w*.5*(1+s),height-.134,.076),.157,.183)
        for(const y of [.544,height-.596]){
          trim.iron.box(0x342f2b,f,w*(.5+s*.421),y,.093,w*.157,.087,.033)
          trim.iron.box(0x423e38,f,w*(.5+s*.484),y,.106,.114,.236,.065)
        }
      }
    }
    for(const y of [.119,height-.177])body.wood.box(tar,f,w*.5,y,.043,w,.264,.296)
  }
  wall(body.wood,0x211c16,f,0,w,-.04,height,-depth*.689)
  for(let j=0;j<=bays;j++){
    const x=j*step
    body.wood.box(tar,f,x,height*.5,.073,.231,height,.262)
    body.stone.box(ash,f,x,.143,.094,.341,.373,.338)
    if(j===bays)break
    for(const s of sides){
      const u=s===1?x:x+step
      beam(body.wood,0x62482f,p(u,height-.966,.027),p(u+s*.794,height-.161,.027),.124,.154)
    }
    const blocked=j%5===1||j%5===2
    if(blocked){
      const count=Math.ceil(step/.332)
      for(let i=0;i<count;i++){
        const w=step/count
        body.wood.box(rng()<.25?0x674a34:colour,f,x+(i+.5)*w,height*.5,-.106,w-.005,height,.127)
      }
      for(const y of [.37,height-.445])body.wood.box(tar,f,x+step/2,y,-.021,step,.161,.136)
      beam(trim.wood,tar,p(x+.175,.461,-.025),p(x+step-.175,height-.58,-.025),.113,.168)
    }else{
      const k=x+step*.5
      if(j%3!==0){
        timbers(j%2?'deals':'roundwood',k,.029,-1.042,.008,.91)
        if(j%4===0)timbers('deals',k,.783,-1.07,.011,.826)
      }
      for(const y of [.618,.91])body.wood.box(soot,f,k,y,.116,step,.111,.139)
      for(const u of [x,x+step])trim.wood.box(soot,f,u,height*.44,-depth*.329,.141,height*.911,depth*.638)
    }
  }
  gabled(work,h,height,rise,roof,colour)
  for(const i of [1,3]){
    const {f,w}=face(h,i)
    const at=archFace(f,w*.5,height+.638,w*.13,rise*.34)
    for(let j=0;j<12;j++)body.wood.tri(tar,f.pos(w*.5,height+.638,.054),at(j*Math.PI/12,0,.054),at((j+1)*Math.PI/12,0,.054))
    bead(body.wood,ash,at,0,.039,.096)
    body.wood.box(ash,f,w*.5,height+.611,.064,w*.287,.096,.131)
  }
}

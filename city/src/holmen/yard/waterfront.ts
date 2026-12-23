import {sides} from '../../mason'
import {dress} from '../../models'
import {pitched} from '../../pitched'
import type {YardWork} from '../../wing'
import {ash,clay,elevation,gabled,onDuty,oxblood,rows,slate,stacks,tar,teal} from './exterior'
import {captain,cooper,limeHouse,oldArchive,outfitter,pitch,quarters,sailLoft,sailmakers,salvage,stables,wash} from './grounds'
import {office,timberHall,warehouse} from './houses'
import {face} from './plan'
import {hoist} from './stores'

function laundry(work:YardWork){
  const {body}=work
  const height=10.042
  for(let i=0;i<4;i++){
    const {f,w}=face(wash,i)
    const count=i%2?3:5
    const lights=rows(w,count,[[.986,1.914],[4.29,1.93],[7.459,1.706]],1.186)
    if(i===2)lights[2]={x:w*.5,type:'door',y:.243,h:2.717,w:1.637,tone:oxblood}
    elevation(work,f,w,{eave:height,paint:0xc9ac83,sash:0xa49373,base:.217,drain:true},lights)
    for(const y of [3.341,6.712])body.stone.box(ash,f,w*.5,y,.044,w,.129,.143)
  }
  gabled(work,wash,height,3.719,clay,0xc9ac83)
  stacks(work,wash,height+3.719,[.17],0x997861)
}

export function residences(work:YardWork){
  laundry(work)
  office(work,captain,{bays:13,paint:0xd2ba85,eave:6.906,rise:3.441,door:6,wood:true,roof:slate,chimney:[.133,.466,.844]})
  for(const h of quarters){
    for(const i of [1,3]){
      const {f,w}=face(h,i)
      elevation(work,f,w,{paint:0xc5a974,eave:6.906},rows(w,3,[[1.18,1.894],[4.226,1.812]],1.196))
      for(let j=0;j<=3;j++)work.body.wood.box(tar,f,w*j/3,3.45,.063,.149,6.892,.131)
    }
    pitched(work.body,h.p,6.906,3.441,slate,.334)
  }
  const p=captain.f.point
  onDuty(p(captain.w*.5-1.733,.821),p(captain.w*.5+1,7.77),12,'sentry')
  office(work,outfitter,{bays:4,paint:0xe4d6b8,eave:7.533,rise:3.912,door:1,backdoor:2})
  timberHall(work,cooper,7,3.522,3.08,0x846142)
  timberHall(work,salvage,5,3.166,2.68,0x65583f)
  warehouse(work,stables,{bays:9,paint:0xb99d73,eave:3.84,rise:3.912,hatches:[1,4,7],frame:0x5b4530})
}

function sailStore(work:YardWork){
  const {body}=work
  const height=7.846
  for(let i=0;i<4;i++){
    const {w,f}=face(sailLoft,i)
    const n=i%2?3:21
    const lights=rows(w,n,[[1.271,1.886],[4.923,1.821]],1.307)
    const hatches=i===3?[0,1,2]:i===1?[1]:[2,6,10,14,18]
    for(const [j,v] of lights.entries()){
      if(!hatches.includes(j%n)){
        v.type='store'
        v.tone=0x9a6f45
        continue
      }
      lights[j]={x:v.x,y:j<n?.157:4.149,w:i%2?2.773:2.066,h:j<n?3.19:2.731,type:'hatch',tone:j%4?tar:oxblood}
      if(j<n&&i%2===0&&j%8===2)hoist(work,f,v.x,height,clay)
    }
    elevation(work,f,w,{eave:height,paint:0xd9af65,sash:teal,base:.135,drain:true},lights)
    for(let j=0;j<=n;j++){
      const u=j*w/n
      if(j%4!==0&&j!==n)continue
      body.stone.box(0xc79757,f,u,height*.5,.027,.328,height-.177,.17)
      body.stone.box(ash,f,u,.36,.078,.494,.725,.262)
    }
    body.stone.box(0xc8ae7e,f,w*.5,3.981,.072,w,.142,.252)
  }
  pitched(body,sailLoft.p,height,5.384,clay,.438)
  const g=dress(sailLoft.f)
  for(const [u,z] of [[5.2,1.11],[20.67,1.04],[42.08,1.2],[62,1.08]]){
    g('lumber',u,.023,z,.03,.919)
    g('hawser',u+1.041,.902,z,.209,.755)
  }
}

export function dockWarehouses(work:YardWork){
  sailStore(work)
  warehouse(work,sailmakers,{eave:6.906,rise:4.97,bays:11,hatches:[2,7],upper:true,ends:true,paint:0xcc9e66,plaster:true})
  office(work,oldArchive,{bays:7,paint:0xdaccad,eave:7.61,rise:4.841,door:3,roof:0x884739,chimney:[.254,.724]})
  warehouse(work,pitch,{bays:5,paint:0xb7a891,eave:3.923,rise:4.403,hatches:[1,3],ends:true,frame:tar,plaster:true})
  warehouse(work,limeHouse,{bays:3,paint:0xe9dfca,eave:3.275,rise:2.533,hatches:[0],tile:0x86513c})
  for(const s of sides){
    const x=oldArchive.w*.5+s*2.881
    dress(oldArchive.f)('plantpot',x,.031,.573,.131,1.023)
  }
}

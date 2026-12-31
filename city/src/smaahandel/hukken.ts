import type {Group} from 'three'
import {along,dist,type Frame,type V} from '../geometry'
import {arch,archFace,sides,wall,Work} from '../mason'
import {rod} from '../moulding'
import {groundContact} from '../traffic'
import {anna,coachHouse} from './plan'

// Five segment-headed entrances facing Hukken and one in the street gable.
function doors(w:Work,f:Frame,x:number,width:number,base:number,head:number,bow:number,colour:number){
  const half=width/2
  const height=(u:number)=>head+bow*Math.sqrt(Math.max(0,1-(u/half)**2))
  const arched=archFace(f,x,head,half,bow)
  arch(w.get('red'),0x93664a,arched,0,.154,-.02,.089,13,1)
  for(const s of sides){
    for(let i=0;i<8;i++){
      const left=(i+.034)*half/8,right=(i+.984)*half/8
      const plank=(u:number,y:number)=>f.pos(x+s*u,y,.059)
      w.wood.quad(i%3===0?0x604e3a:colour,plank(left,base),plank(left,height(left)),
        plank(right,height(right)),plank(right,base),.184,(head-base)/1.8)
    }
    const edge=x+s*half
    w.wood.box(0x413325,f,edge,(base+head)*.5,.063,.078,head-base,.095)
    for(const y of [base+.18*(head-base),head-.178*(head-base)]){
      w.iron.box(0x38322d,f,edge-s*half*.451,y,.103,half*.91,.06,.044)
      w.iron.box(0x342923,f,edge+s*.023,y,.099,.063,.143,.117)
    }
    w.stone.box(0x857663,f,edge+s*.144,base+.159,.091,.224,.36,.25)
  }
  w.wood.box(0x504231,f,x,(base+head+bow)*.5,.086,.073,head+bow-base,.072)
  w.iron.box(0x3f352b,f,x,base+.862,.131,.396,.059,.059)
}

export function hearseHouse(parent:Group){
  const body=new Work(),eave=3.884,rise=3.865,plaster=0xc6aa88
  const ridge:V[]=[],foot:V[]=[]
  for(const [i,p] of coachHouse.entries()){
    const q=coachHouse[(i+1)%4],f=along(p,q),w=dist(p,q)
    const b=body.get('render')
    wall(b,plaster,f,0,w,.396,eave)
    body.stone.box(0x726455,f,w*.5,.204,-.095,w,.409,.248)
    body.stone.box(0x978770,f,w*.5,.461,-.072,w,.128,.26)
    foot.push(f.pos(0,eave,0))
    if(i%2){
      const top=f.pos(w/2,eave+rise,0)
      ridge.push(top)
      b.tri(plaster,f.pos(0,eave,0),top,f.pos(w,eave,0),[0,21],[w*.185,22],[w*.37,21])
      if(i===1){
        doors(body,f,w*.705,2.911,.022,2.912,.406,0x684d38)
        doors(body,f,w*.305,1.367,1.896,2.922,.228,0x4e3e32)
        doors(body,f,w*.609,1.21,4.217,5.319,.182,0x544835)
        body.wood.box(0x61513c,f,w*.609,4.192,.134,1.571,.099,.327)
        body.iron.post(0x4f4236,f.point(w/2,.016),6.631,6.886,.112,.112,8)
      }
    }else{
      if(!i)for(let j=0;j<5;j++)doors(body,f,(j+.5)*w/5,2.667,.021,2.88,.386,j%2?0x5c4c39:0x544233)
      body.stone.box(0xd0bea5,f,w*.5,eave-.211,-.074,w,.192,.376)
      body.wood.box(0x695442,f,w*.5,eave-.083,-.018,w+.057,.136,.398)
    }
  }
  for(const i of [0,2]){
    const a=foot[i],b=foot[i+1],u=ridge[1-i/2],v=ridge[i/2]
    body.roof.quad(0x985139,a,u,v,b,3.012,8.36)
    rod(body.wood,0x855339,a,u,.086)
    rod(body.wood,0x855339,b,v,.086)
  }
  rod(body.wood,0xa36141,ridge[0],ridge[1],.132,9)
  const {dx,dz}=along(coachHouse[0],coachHouse[1]),p=anna.point(-26.61,-83.58)
  groundContact(p,Math.atan2(dz,dx),18.1,10.96,.736)
  body.finish(parent,'Hukken · Ligvognshuset',p,281)
}

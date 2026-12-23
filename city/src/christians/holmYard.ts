import {stables} from './holmStable'
import {holmHome} from './holmHome'
import {writingDesk} from '../ledger'
import {dress} from '../models'
import {shifted} from '../mason'
import {Group} from 'three'
import {resident} from '../crowd'
import {Chapel} from '../latin/craft'
import {hoisting} from '../nyhavn/tackle'
import {buildHolmStore,tackle} from './holmStore'
import {desk,road,width} from './holmPlan'
import {axis,pt} from './site'

export function holmsYard(parent:Group){
  const store=new Group()
  store.name='Holms Pakhus'
  parent.add(store)
  buildHolmStore(store)
  const w=new Chapel()
  holmHome(w)
  stables(w,parent)
  const whole=shifted(road,-width/2,0)
  w.body.drain(whole,width,width/2,562)
  for(const x of [width/2-9.948,width/2,width/2+9.948]){
    const count=x===width/2?15:9
    for(let i=0;i<count;i++){
      const u=x+.182*(i-count*.5+.5)
      w.trim.wood.box(i%3?0x8b7350:0x736047,whole,u,.094,1.39,.178,.047,.891)
      if(i%4===0)for(const d of [1.124,1.686])w.fine.iron.post(0x382e24,whole.point(u,d),.114,.122,.016,.017,6)
    }
  }
  const lamp=dress(road)
  for(const s of [-1,1])lamp('oil',s*1.871,3.257,.05,0,.943)
  hoisting(w,tackle,16.297)
  const [u,n]=desk
  const f=shifted(axis,u,n+.284),put=dress(f)
  put('table',0,.027,-.284,0,[1.3,1.207,.944])
  const clerk=writingDesk(f,(name,x,z=0,turn=0,k=1)=>put(name,x,.992,-.284+z,turn,k))
  put('volumes',.532,.992,-.199,.415,.716)
  resident(clerk,Math.atan2(axis.dz,-axis.dx),24,'write',.027)
  w.body.finish(parent,'Jacob Holm & Sønner',pt(19.2,69.3),217)
  w.trim.finish(parent,'Holms Gaard · porte',pt(19.2,69.3),118)
  w.fine.finish(parent,'Holms Gaard · jern',pt(19.2,69.3),71)
}

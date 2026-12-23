import {overheadGate} from '../../world'
import type {YardWork} from '../../wing'
import {doorLeft,doorRight,sheds} from './area'
import {clay,gabled,onDuty,stacks,tar} from './exterior'
import {boatyard,cauldron,foreman,frost,launches,secondary,spars,surgeon} from './grounds'
import {office,timberHall,warehouse} from './houses'
import {house} from './plan'

export function buildingBoats(work:YardWork){
  const {f,depth}=boatyard
  for(const [i,h] of sheds.entries())timberHall(work,h,i===0?27:4,3.893,4.122,0x806445,0xa34b2e)
  const entrance=house(f.point(doorLeft,0),f.point(doorRight,0),depth)
  gabled(work,entrance,3.893,4.122,0xa34b2e,0x806445)
  for(const n of [0,-depth*.5,-depth])work.body.wood.box(tar,f,(doorLeft+doorRight)*.5,3.618,n,entrance.w,.35,.293)
  overheadGate(entrance.p,3.414)
  timberHall(work,launches,12,4.364,4.983,0x745139)
  office(work,surgeon,{bays:4,paint:0xe1c48f,eave:3.691,rise:3.013,one:true,door:2})
  warehouse(work,cauldron,{bays:3,paint:0x997853,eave:4.121,rise:3.314,plaster:true,hatches:[1],tile:0x91482d})
  stacks(work,cauldron,8.382,[.56],0x725244)
}

export function masts(work:YardWork){
  const {w,f,depth}=spars
  const a=house(f.point(0,0),f.point(w,0),depth*.5)
  const b=house(f.point(w,-depth),f.point(0,-depth),depth*.5)
  for(const h of [a,b])timberHall(work,h,8,4.169,4.447,0x74503a)
  timberHall(work,secondary,7,3.187,3.115,0x705038,0x8a472f)
  office(work,foreman,{eave:3.517,paint:0xd9bf83,rise:2.991,bays:4,one:true,wood:true,door:1,roof:clay})
  office(work,frost,{eave:3.626,paint:0xd8c092,rise:3.055,bays:3,one:true,door:1,chimney:[.337,.683]})
  onDuty(frost.f.point(2.519,.853),frost.f.point(6.31,5.114),13,'sentry')
}

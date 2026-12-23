import {frame} from '../../geometry'
import {archFace,bead,sides} from '../../mason'
import {rod} from '../../moulding'
import {pitched} from '../../pitched'
import {sphere,turnings} from '../../trinity/carving'
import type {YardWork} from '../../wing'
import {overheadGate} from '../../world'
import {bronze,iron,lime} from '../stonework'
import {belfry,drawbridge,inspector} from './gatePlan'
import {elevation,onDuty,rows,tar,teal} from './exterior'
import {face,rectangle} from './plan'

function bell({body,trim}:YardWork){
  const f=frame(belfry,drawbridge.dx,drawbridge.dz)
  for(const s of sides){
    const u=s*.638
    body.wood.box(tar,f,u,3.233,0,.224,6.544,.249)
    body.stone.box(0x9a8b7d,f,u,.171,0,.351,.405,.361)
    for(const t of sides){
      rod(body.wood,tar,f.pos(u+s*.621,.057,t*1.392),f.pos(u,6.156,t*.073),.143,4)
      rod(trim.iron,iron,f.pos(u,4.499,t*.117),f.pos(u+s*.447,1.128,t*1.081),.017)
      trim.iron.box(iron,f,u,5.902,t*.114,.587,.13,.31)
    }
  }
  body.wood.box(teal,f,0,6.318,0,1.621,.277,.371)
  body.wood.box(0x8c7862,f,0,6.52,0,1.873,.164,.811)
  turnings(body.iron,bronze,f,0,0,[
    [5.312,.48],[5.385,.493],[5.421,.441],[5.488,.403],[5.566,.341],[5.831,.3],
    [5.873,.325],[5.914,.279],[6.017,.241],[6.093,.071],[6.153,.069]
  ],18)
  sphere(body.iron,iron,f,0,5.284,0,.08)
  rod(trim.wood,0x927c51,f.pos(.35,6.099,.24),f.pos(.366,.889,.184),.022)
}

function fence({body,trim}:YardWork){
  const f=frame(drawbridge.point(13.261,0),drawbridge.dz,-drawbridge.dx)
  overheadGate(rectangle(f,-2.681,2.681,.179,-.179),2.892)
  const brow=archFace(f,0,2.942,2.81,.632)
  bead(body.wood,teal,brow,0,-.103,.21,26)
  bead(trim.wood,0xb19c7d,brow,.182,-.132,.063,26)
  for(const s of sides){
    const u=2.74*s
    body.wood.box(teal,f,u,1.554,0,.274,3.197,.319)
    body.wood.box(teal,f,u,.282,0,.366,.632,.418)
    for(let i=0;i<17;i++){
      const n=-.065-i*.142
      const top=2.341+Math.sin(i*.153)*.178
      body.wood.box(teal,f,u,top*.517,n,.059,top-.153,.059)
      trim.iron.post(iron,f.point(u,n),top-.092,top+.035,.043,.005,4)
    }
    for(const y of [.191,1.82,2.181])body.wood.box(teal,f,u,y,-1.216,.094,.084,2.427)
    rod(trim.iron,iron,f.pos(u,.177,-.201),f.pos(u,1.82,-2.268),.031)
  }
}

export function portersLodge(work:YardWork){
  bell(work)
  fence(work)
  for(let i=0;i<4;i++){
    const {f,w}=face(inspector,i)
    const lights=rows(w,i%2?1:2,[[1.093,1.158]],.819)
    if(i===0)lights[0]={x:lights[0].x,y:.16,h:2.11,w:1.101,type:'door'}
    elevation(work,f,w,{paint:0xe6d6b7,eave:2.816,cap:lime,base:.167},lights)
  }
  const fire=pitched(work.body,inspector.p,2.816,1.677,0x734730,.213)
  fire(.78,0xb0a18a,.516)
  onDuty(inspector.f.point(.63,1.406),drawbridge.point(7.43,0),4,'watch')
}

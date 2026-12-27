import type {Group} from 'three'
import {along,type P} from '../geometry'
import {Work,legend,sides} from '../mason'
import {rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {dip} from './dip'
import {garden} from './garden'
import {house} from './house'
import {parish} from './parish'
import {axis,centre,entry} from './plan'
import {winding} from './winding'

function sign(w:Work){
  const x=4.077,y=4.122,p=axis.pos
  legend(w,axis,2.717,2.953,.084,2.458,.401,['LUND · LYSESTØBER'])
  legend(w,axis,entry.x,2.963,.067,.506,.248,['296'],true)
  const iron=0x343632,brass=0xc1924b
  rod(w.iron,iron,p(x,y-.484,.05),p(x,y+.127,.05),.036,7)
  rod(w.iron,iron,p(x,y-.389,.06),p(x-.291,y,.91),.018,6)
  const f=along(axis.point(x,.021),axis.point(x-.418,1.268))
  rod(w.iron,iron,f.pos(0,y,0),f.pos(1.437,y,0),.026,7)
  const base=y-.948
  for(const s of sides)rod(w.iron,iron,f.pos(.864+s*.337,y,0),f.pos(.864+s*.337,base,0),.012,5)
  w.iron.box(brass,f,.864,base,0,.78,.073,.152)
  w.wood.box(iron,f,.864,base-.054,0,.688,.046,.138)
  for(const s of [-1,0,1]){
    const u=.864+s*.219,top=base+(s?.503:.697)
    turnings(w.wood,0xffe6ae,f,u,0,[[base,.064],[top-.057,.051],[top,.012]],9)
    turnings(w.iron,brass,f,u,0,[[top,0],[top+.031,.041],[top+.081,.037],[top+.155,0]],8)
    w.iron.post(brass,f.point(u,0),base+.032,base+.097,.074,.079,9)
  }
}

export function buildLys(parent:Group){
  house(parent)
  parish(parent)
  garden(parent)
  const w=new Work()
  sign(w)
  w.finish(parent,'Lund',centre,66)
  const candles=dip(parent),yarn=winding(parent)
  return (time:number,eye:P)=>{
    candles(time,eye)
    yarn(time,eye)
  }
}

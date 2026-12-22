import {resident} from './crowd'
import {type Batch,frame,type Frame} from './geometry'
import {dress} from './models'
import {stand} from './placement'
import type {MarketCloth} from './marketCloth'

// Klæstrup's view of the trading booths shows small sellers in the open
// ends of the sheds and goods on both the street and the counter.
type Visit=[u:number,n:number,outfit:number,turn:number,action:'talk'|'browse']
const customers:Partial<Record<number,Visit[]>>={
  0:[[0,.733,9,.04,'browse']],
  2:[[-.662,.91,6,-.36,'talk']],
  6:[[.322,.737,4,.078,'browse']],
  9:[[-.83,.747,8,.078,'browse']],
  10:[[.67,.91,7,.311,'talk']],
  15:[[.108,.83,11,.16,'talk']],
  21:[[-.609,.81,9,.136,'browse']],
  22:[[-.461,.732,3,.145,'browse']],
  23:[[-.569,.87,7,.239,'talk']],
  24:[[.672,.741,6,-.14,'browse']],
  25:[[-.476,.809,10,.15,'browse'],[.802,1.081,5,.47,'talk']],
}

export function trade(id:number,f:Frame,end:number,front:number,eaves:number,
  wood:Batch,iron:Batch,cloth:MarketCloth){
  const turn=-Math.atan2(f.dz,f.dx)
  for(const [x,n,outfit,angle,action] of customers[id]??[]){
    resident(f.point(x,front+n),turn+angle,outfit,action)
  }

  const g=frame(f.point(end,0),-f.dz,f.dx)
  const side=turn-Math.PI/2
  const put=dress(g), set=stand(g)
  if(id===26){
    // Leave this gable open. Its seller occupies the short end while the
    // main counter and the other worker face the aisle to the east.
    wood.box(0x46342a,g,0,eaves-.053,.019,front*2+.14,.148,.131)
    cloth.awning(wood,iron,g,0,front*2,eaves,126)
    set('trestle',.14,-.27,.27,.998)
    resident(g.point(.14,-.27),side+Math.PI+.27,16,'sell')
    set('stand',-.741,.101,.23,1.06)
    put('greens',-.741,.512,.101,-.518,.89)
    set('wicker',.74,-.133,.538)
    set('stand',.803,.36,-.251,.897)
    put('asparagus',.803,.432,.36,-.034,.971)
    set('potatoes',.127,.534,.186,.886)
    set('eggs',-.516,.719,.141,.954)
    put('leeks',.689,.037,.81,-.107,.826)
    put('braid',-.844,eaves-.684,.067,-.124,.908)
    put('braid',-.65,eaves-.736,.058,.201,.999)
    put('braid',.851,eaves-.644,.068,.51,.851)
    resident(g.point(.435,1.217),side+.137,7,'talk')
  }else if(id===23){
    set('barrelBasket',-.331,.363,.171)
    set('stand',.517,.383,-.235,.843)
    put('greens',.517,.407,.383,.146,.986)
    set('wicker',.403,1.056,.437,.962)
    resident(g.point(-.31,1.043),side+.094,18,'stoop')
  }else if(id===0){
    // Keep the chalk letters visible above the pile of second-hand cloth.
    set('case',-.484,.277,.072,1.039)
    put('rugs',-.511,.366,.261,-.139,1.061)
    set('barrelBasket',.481,.347,-.134,.972)
    set('stand',.948,.47,-.215,.911)
    put('pitcher',.948,.44,.47,.688,1.3)
    resident(g.point(-.496,.811),side-.03,3,'stoop')
  }
}

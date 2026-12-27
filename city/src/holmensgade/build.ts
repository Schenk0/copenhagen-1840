import type {Group} from 'three'
import {along,type Frame} from '../geometry'
import {legend,sides,Work} from '../mason'
import {raised,rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {stocking} from './goods'
import {house} from './house'
import {knitter} from './knitter'
import {brass,iron,oak} from './loom'
import {axis,centre,merchants} from './plan'

function board(w:Work,f:Frame,x:number,h:number,width:number,lines:string[]){
  const height=lines.length>1?.717:.525
  legend(w,f,x,h,.296,width,height,lines,lines.length>1)
  for(const s of sides){
    const u=x+s*(width*.5-.147)
    w.wood.box(oak,f,u,h,.128,.116,height*.804,.273)
    w.wood.box(0x5d402c,f,x,h+s*(height*.5+.026),.216,width+.141,.058,.227)
    w.iron.box(brass,f,x,h+s*(height*.5+.032),.333,width+.119,.011,.021)
    rod(w.iron,iron,f.pos(u,h+.412,.028),f.pos(u,h+.192,.214),.022,7)
  }
}

// A large sample at right angles to the street, visible before the
// painted name can be read. The iron arm is stayed back to the pier.
function stockingSign(w:Work){
  const f=along(axis.point(2.396,0),axis.point(2.579,1))
  const p=f.pos
  raised(w.iron,iron,axis,2.407,3.519,.062,.141,.628,.081,.013)
  rod(w.iron,iron,p(.046,3.644,0),p(1.184,3.644,0),.026,8)
  rod(w.iron,iron,p(.071,3.246,0),p(.598,3.645,0),.017,7)
  for(let i=0;i<14;i++){
    const at=(j:number)=>p(.748+.184*Math.cos(j*.449),3.49+.146*Math.sin(j*.449),0)
    rod(w.iron,iron,at(i),at(i+1),.012,5)
  }
  rod(w.iron,brass,p(1.127,3.644,0),p(1.199,3.644,0),.043,9)
  for(const x of [.592,.8])rod(w.iron,brass,p(x,3.644,0),p(x,3.372,0),.011,6)
  w.wood.box(oak,f,.694,3.359,0,.313,.047,.034)
  const cloth=new Textiles()
  stocking(cloth,f,.695,3.365,0,1.267,0xf2dda4,0x9c392a)
  cloth.finish(w.group)
}

// Seven sugarloaves below the board and goods painted on a pair of open
// shutters, after the City Museum model of Øst's shop around 1830.
function sugarloaves(w:Work){
  const f=merchants.east,p=f.pos,u=4.719,green=0x304c44,ivory=0xf5dfab
  raised(w.iron,iron,f,u,3.257,.043,.115,.554,.061,.012)
  rod(w.iron,iron,p(u,3.491,.052),p(u,3.491,1.121),.029,8)
  rod(w.iron,iron,p(u,3.028,.051),p(u,3.49,.409),.017,6)
  const arm=along(f.point(u,0),f.point(u,1))
  w.wood.box(green,arm,.75,3.307,0,.718,.354,.068)
  for(const h of [3.466,3.169])w.wood.box(brass,arm,.75,h,0,.731,.024,.079)
  for(let i=0;i<7;i++){
    const q=arm.point(.453+i*.099,0)
    w.wood.post(ivory,q,2.862,3.135,.045,.009,9)
    w.iron.post(brass,q,2.845,2.864,.048,.048,9)
  }
  for(const s of sides){
    const x=3.539+s*.943
    raised(w.wood,green,f,x,2.407,.049,.485,2.036,.068,.011)
    for(const dy of [-.444,.48])raised(w.wood,0x446450,f,x,2.407+dy,.116,.398,.838,.021,.014)
    for(const h of [1.617,3.243])w.iron.box(iron,f,x,h,.144,.423,.031,.019)
    // Painted conical loaves and footed jars, in the plane of the wood.
    for(const i of [-1,0,1]){
      const a=x+i*.106,y=2.936-.129*Math.abs(i)
      w.wood.quad(ivory,p(a-.048,2.633,.138),p(a-.009,y,.138),p(a+.009,y,.138),p(a+.048,2.633,.138))
    }
    for(const i of [-1,1]){
      const a=x+i*.087
      w.wood.quad(0xd19b56,p(a-.051,1.755,.138),p(a-.07,2.037,.138),p(a+.07,2.037,.138),p(a+.051,1.755,.138))
      for(const h of [1.755,1.941,2.038])w.wood.box(ivory,f,a,h,.141,.129,.019,.009)
    }
  }
}

export function buildHolmensgade(parent:Group){
  house(parent)
  const w=new Work()
  board(w,axis,5.204,3.534,3.755,['M. H. LUND  ·  STRØMPEFABRIK'])
  board(w,axis,1.429,3.542,1.236,['Nº 215'])
  board(w,merchants.west,4.228,4.057,4.213,['HOLLENSEN','OST- OG VESTINDISKE VARER'])
  board(w,merchants.east,3.626,3.976,4.125,['JOHANNES BOESEN','URTEKRÆMMER'])
  stockingSign(w)
  sugarloaves(w)
  w.finish(parent,'Laxegades Skilte',centre,66)
  return knitter(parent)
}

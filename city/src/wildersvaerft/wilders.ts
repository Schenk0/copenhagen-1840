import {barrow} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {benchTools,block,boards,brass,hands,hemp,iron,line,oak,pine,red,tar,yaw} from '../fladen/kit'
import {tackle,winch} from '../fladen/tackle'
import {face,path} from '../frelsers/site'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {haulingBed} from './bed'
import {dryer,lift} from './plan'

const {PI,sin}=Math

// Timber dogs on low transoms catch the curved piece as the crew
// lower it. The crossing route runs past the front of the windlass.
function purchase(w:YardWork){
  const f=lift,p=f.pos,b=w.body.wood,top=8.215
  const {set,man}=hands(f)
  haulingBed(w,f,11.738,2.117)
  for(const s of sides){
    const u=s*6.663
    beam(b,tar,p(u,.198,-2.974),p(u,.198,2.974),.508,.389)
    block(f,u,0,.603,5.947)
    for(const k of sides){
      const n=k*2.445
      beam(b,k>0?pine:oak,p(u,.352,n),p(u,top+.773,-k*.446),.357,.364)
      beam(b,oak,p(u,top-2.614,k*.761),p(u*.643,top,k*.161),.216,.247)
      const g=at(f,u,n)
      b.box(tar,g,0,.469,k*.284,.448,.256,.252)
      w.trim.iron.box(iron,g,0,.396,k*.259,.051,.591,.275)
    }
    for(const h of [1.124,4.213,7.452]){
      const span=(top+.114-h)*.668
      b.box(oak,f,u+s*.213,h,0,.124,.24,span)
      for(const d of sides)
        rod(w.trim.iron,iron,p(u+s*.271,h,d*span*.414),p(u+s*.313,h,d*span*.414),.059,7)
    }
    for(let i=0;i<5;i++)ring(w.trim.wood,hemp,f,u,top+.244+i*.067,0,.444,.044,PI/2,11)
    beam(b,tar,p(3.127*s,.131,-.913),p(3.127*s,.131,.913),.426,.278)
    for(const k of sides)b.box(oak,f,3.127*s,.397,k*.517,.345,.359,.176)
    b.box(pine,f,3.127*s,.338,0,.319,.171,.877)
  }
  block(f,0,0,11.86,1.843)
  beam(b,oak,p(-7.321,top,0),p(7.321,top,0),.467,.501)
  for(const x of [-6.001,-.237,.237,6.001]){
    w.trim.iron.box(iron,f,x,top,0,.127,.533,.495)
    if(Math.abs(x)<1)b.box(iron,f,x,top-.312,0,.101,.563,.268)
  }
  const head=top-.616
  const drive=at(f,-8.468,0,PI/2)
  block(drive,0,0,2.772,1.816)
  line(b,hemp,p(-.164,head,.114),p(-6.984,top-.103,.313),.038,.063)
  rod(b,tar,p(-6.981,top-.178,.197),p(-6.981,top-.178,.462),.155,12)
  line(b,hemp,p(-7.052,top-.065,.342),p(-8.238,1.111,.271),.038,.022)
  const hoist=tackle(w,f,head,true),turn=winch(w,drive)
  man(-9.895,1.128,-8.446,1.186,4,'tend')
  man(-9.914,-1.147,-8.473,-1.126,3,'tend')
  man(-3.781,2.263,-2.314,.263,3,'watch')
  man(2.799,-1.727,2.442,-.426,5,'watch')
  set('hawser',5.068,1.981,.35)
  set('pail',4.131,2.376,-.227)
  return (time:number,dt:number,d:number)=>turn(hoist(time,dt,d))
}

// A sail taken off for mending. Its corners tie to two spars on
// braced shoes. Take in the foot, let air through behind the sail.
function airing(w:YardWork){
  const f=dryer,b=w.body.wood,p=f.pos,cloth=new MarketCloth()
  function clothAt(u:number,v:number){
    const rise=sin(PI*u)
    const head=8.521-1.566*u-.661*rise
    const foot=3.117+.182*u-.254*rise
    const x=(u-.5)*(9.464-.356*v)-.185*v
    const loft=rise*(.624*sin(PI*v)+.411*v)
    return p(x,head+(foot-head)*v,.142+loft+.066*v*rise*sin(u*54+v))
  }
  cloth.patch(44,16,9.464,{field:0xe6cba3,trim:0x957151,braid:0},(u,v)=>({
    p:clothAt(u,v),grain:[u*9.464,v*(5.404-1.748*u)],slack:.764*v*sin(PI*u),hem:Math.min(v,1-v)*5
  }))
  cloth.mesh(w.body.group)
  for(const v of [0,1])for(let i=0;i<22;i++)
    rod(b,hemp,clothAt(i/22,v),clothAt((i+1)/22,v),.036,5)
  for(let i=1;i<17;i++){
    const [x,y,z]=clothAt(i/17,.701)
    rod(w.trim.wood,tar,[x,y,z],[x+.094,y-.348,z+.096],.014,4)
  }
  for(const i of [0,1]){
    const x=i?5.145:-5.145,h=8.594-i*1.573
    b.post(oak,f.point(x,0),.163,h+.313,.191,.102,10)
    b.post(red,f.point(x,0),h-.15,h+.191,.153,.127,10)
    b.post(brass,f.point(x,0),h+.312,h+.439,.146,.119,8)
    b.box(tar,f,x,.131,0,.447,.253,4.303)
    block(f,x,0,.529,4.32)
    for(const k of sides){
      beam(b,pine,p(x,.217,1.963*k),p(x,2.931,.129*k),.167,.184)
      line(w.trim.wood,tar,p(x,h,.118*k),p(x,.264,1.976*k),.035,.068)
    }
    for(const v of [0,1])rod(b,hemp,p(x,v?2.832:h,0),clothAt(i,v),.044)
  }
  // A pair of spars rests beneath the sail, waiting for the riggers.
  for(const d of sides){
    b.box(tar,f,d*2.166,.177,.012,.266,.327,1.317)
    rod(b,d>0?pine:oak,p(-3.038,.482,d*.212),p(3.127,.482,d*.212),.162,10)
  }
  block(f,0,0,6.263,1.128)
  const {man,set}=hands(f)
  man(2.218,1.166,2.442,.159,4,'watch')
  set('hawser',3.591,1.458,.273)
  set('case',3.55,-.955,-.332)
  set('bundle',2.815,-1.127,-.125)
  set('tub',-3.68,.342,.432)
}

export function careen(w:YardWork){
  airing(w)
  const cart=face(230.513,291.542,221.34,292.823)
  marketCart(cart.point(0,0),yaw(cart),1,'tubs')
  const {man,set}=hands(cart)
  man(3.715,-1.072,3.771,0,5,'watch')
  man(-1.986,-.116,-1.148,.246,4,'tend')
  set('washTub',-1.968,1.048,.216)
  const barge=face(226.894,276.67,218.131,278.313)
  barrow(barge.point(0,0),yaw(barge),'cargo')
  hands(barge).man(-.261,-1.43,.161,.156)
  const stock=face(271.25,262.307,286.29,259.861)
  boards(w,stock,11.861,2.368,5)
  benchTools(w,at(stock,-9.489,1.632,.046),1)
  errands(path([223.361,288.111],[234.462,285.381],[243.551,281.997],
    [254.379,277.457],[267.476,269.316],[276.745,267.053],[274.869,265.933],
    [269.176,266.024],[257.423,270.695],[245.381,277.381],[231.381,284.421],
    [221.842,286.754]),[3,5,4,8,4],1.151,[0,2])
  return purchase(w)
}

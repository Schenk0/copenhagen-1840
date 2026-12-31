import {promenade} from '../company'
import {resident} from '../crowd'
import {dist,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {arch,archFace,legend,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at,lofts} from '../orlog/site'
import {rectangle,stand} from '../placement'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {overheadGate,prop} from '../world'

const [south,north]=lofts
const g=at(south.f,south.w,-south.depth/2)
const span=dist(south.p[1],north.p[0])
const stone=0xc6ac86,cream=0xe5d1a6,ochre=0xd6ac6c,iron=0x42423b,tar=0x47372b,oak=0x865431
const floor=3.992,edge=3.376
const piers=[.509,4.118,12.548,19.936,span-.509]

// The side gates are narrow, the central arch tall enough for horses.
// Set a stone ring into each face and carry the deck on joists between.
function arcade({body,trim}:YardWork,f:Frame,points:number[]){
  const spring=2.329
  for(const x of points){
    body.get('render').box(ochre,f,x,1.22,0,1.059,2.528,1.094)
    body.get('render').box(ochre,f,x,3.027,0,1.059,1.37,1.019)
    for(const [h,w,d] of [[.224,1.327,.529],[.564,1.242,.171],[2.242,1.194,.164],[2.369,1.294,.112]]){
      body.stone.box(h<1?stone:cream,f,x,h,0,w,d,w)
    }
    for(let i=0;i<5;i++){
      trim.stone.box(0xdac297,f,x,.793+.307*i,.513,.779,.281,.251)
    }
    prop(rectangle(f,x,0,1.242,1.242))
  }
  for(let i=1;i<points.length;i++){
    const l=points[i-1],r=points[i],mid=(l+r)/2
    const radius=(r-l-1.059)/2,rise=Math.min(1.041,radius*.594)
    const head=archFace(f,mid,spring,radius,rise)
    const b=body.get('render')
    arch(body.stone,cream,head,0,.291,.421,.192,radius<2?9:15)
    for(let j=0;j<20;j++){
      const a=j*Math.PI/20,z=(j+1)*Math.PI/20
      const top=(q:number,v:number)=>f.pos(mid+Math.cos(q)*radius,floor-.307,v)
      b.quad(ochre,head(a,0,.511),head(z,0,.511),top(z,.511),top(a,.511))
      b.quad(0xad8a5d,head(a,0,-.511),head(z,0,-.511),top(z,-.511),top(a,-.511))
      b.quad(0xab895b,head(a,0,-.511),head(z,0,-.511),head(z,0,.511),head(a,0,.511))
    }
    // Wrought-iron rail with a raised stone pedestal at each break.
    const count=Math.ceil((r-l)/.214)
    for(let j=1;j<count;j++){
      trim.iron.box(iron,f,l+j*(r-l)/count,floor+.543,0,.034,.913,.034)
    }
    trim.iron.box(iron,f,mid,floor+.186,0,r-l,.063,.071)
    body.stone.box(cream,f,mid,floor+.536,0,.226,1.038,.226)
  }
  for(const x of points){
    body.stone.box(stone,f,x,floor+.549,0,.352,1.142,.347)
    body.stone.box(cream,f,x,floor+1.141,0,.433,.121,.442)
  }
  body.stone.box(cream,f,span/2,floor-.219,0,span,.271,1.211)
  body.stone.box(stone,f,span/2,floor-.045,0,span,.122,1.298)
  body.iron.box(iron,f,span/2,floor+1.048,0,span,.099,.108)
}

// A wooden booth tucked into the north end with a service opening
// towards the thoroughfare. There was a beer stall here from 1825.
function beer(w:YardWork){
  const {body,trim}=w
  const f=at(g,20.18,0,-Math.PI/2),put=dress(f),set=stand(f)
  const colour=0xa35031,red=0xba5b38
  body.wood.box(0xdac99a,f,0,1.501,-2.671,5.668,3.102,.157)
  body.wood.box(colour,f,0,2.929,-1.333,5.758,.176,2.909)
  body.wood.box(red,f,0,2.544,-.084,5.734,.712,.219)
  for(const s of sides){
    body.wood.box(0xccaf7d,f,s*2.761,1.384,-1.288,.168,2.802,2.781)
    body.wood.box(red,f,s*2.396,1.391,.018,.906,2.843,.128)
    for(const x of [1.961,2.776])body.wood.box(tar,f,x*s,1.517,.09,.157,3.054,.181)
    beam(trim.wood,oak,f.pos(s*1.956,1.746,.073),f.pos(s*1.448,2.262,.073),.091,.113)
  }
  body.wood.box(colour,f,0,.464,.036,4.25,.977,.452)
  for(let i=-9;i<=9;i++)trim.wood.box(i%3?red:0x874432,f,i*.213,.476,.278,.208,.948,.093)
  body.wood.box(0xbf9963,f,0,.997,.184,4.275,.127,.875)
  for(const y of [.123,.849])trim.wood.box(0xc39659,f,0,y,.371,4.075,.069,.119)
  prop(rectangle(f,0,-1.079,5.786,3.311))
  const cloth=new MarketCloth()
  cloth.awning(trim.wood,trim.iron,f,.113,4.132,2.494,18)
  cloth.mesh(trim.group)
  legend(trim,f,0,2.793,.217,2.32,.481,['Ølbod'])
  for(const s of sides){
    set('cask',s*1.443,-1.618,.172)
    put('pitcher',s*1.332,1.066,.165,s*.314)
    put('flagon',s*1.054,1.063,.249,-.452)
  }
  for(const y of [1.035,1.483]){
    trim.wood.box(oak,f,0,y,-2.358,5.483,.111,.503)
    for(const x of [-1.967,-1.741,-1.516,-.92,.261,1.16,1.436])put('flagon',x,y+.056,-2.214,x,1.138)
  }
  put('board',-.323,1.062,.171,.143)
  set('cask',-2.081,1.107,.194)
  set('tub',-1.771,1.781,.428)
  onDuty(f.point(.312,-.638),f.point(.056,.991),8,'tend')
  onDuty(f.point(-.489,1.168),f.point(.278,-.438),4,'talk')
  // An off-duty pair at a bench, clear of the route under the west arch.
  const table=at(f,2.533,2.984,-.174)
  const furniture=stand(table)
  furniture('table',0,0)
  for(const s of sides)furniture('stool',s*.317,s*.689)
  dress(table)('pitcher',.167,.805,.045,.268)
  dress(table)('board',-.338,.806,.055,-.118)
  onDuty(table.point(-.317,-.689),table.point(.218,.689),3,'sip')
  onDuty(table.point(.317,.689),table.point(-.211,-.689),5,'listen')
}

export function balcony(w:YardWork){
  const {body,trim}=w
  arcade(w,at(g,0,edge),piers)
  arcade(w,at(g,span,-edge,Math.PI),piers.map(x=>span-x).reverse())
  body.wood.box(0x75563b,g,span/2,floor-.094,0,span,.169,2*edge)
  for(let i=1;i<32;i++)body.wood.box(tar,g,span*i/32,floor-.284,0,.217,.271,2*edge)
  for(const x of piers){
    body.wood.box(oak,g,x,floor-.521,0,.431,.237,2*edge)
    for(const s of sides)beam(trim.wood,tar,g.pos(x,2.346,s*edge),g.pos(x,3.445,s*1.577),.172,.198)
  }
  // The southern passage was partitioned off for the smithy's fuel.
  body.wood.box(tar,g,2.075,1.521,0,3.814,3.062,6.382)
  for(const d of sides){
    for(let i=0;i<10;i++)trim.wood.box(0x5d4634,g,.992+i*.266,1.389,3.227*d,.259,2.788,.126)
    for(const y of [.49,1.854])trim.iron.box(iron,g,2.148,y,3.327*d,2.731,.107,.116)
    rod(trim.iron,iron,g.pos(2.128,.391,3.386*d),g.pos(2.128,2.199,3.386*d),.026)
  }
  prop(rectangle(g,2.085,0,3.944,6.635))
  overheadGate(rectangle(g,span/2,0,span,2*edge+1.228),3.249)
  groundContact(g.point(span/2,0),Math.atan2(g.dz,g.dx),span,7.99,.29)
  beer(w)
  resident(g.point(6.711,2.931),Math.atan2(g.dz,-g.dx)+.327,4,'shade',floor)
  const p=g.point
  promenade([p(8,12),p(9.38,8),p(10.03,1),p(9.647,-6.461),p(8.534,-11.01),p(6.368,-10.77),
    p(6.621,-4.78),p(6.831,3.562),p(6.474,8.17)],39,[{at:4.331,clothes:[3]},{at:19.158,clothes:[5]}])
}

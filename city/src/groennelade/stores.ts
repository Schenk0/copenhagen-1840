import {occupy} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {gun} from '../exercise/camp'
import {line,turn} from '../faelled/site'
import {marketCart} from '../farm'
import {type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import type {MarketCloth} from '../marketCloth'
import {sailcloth} from '../husargaard/canvas'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {stores as street} from './site'

const {sin,cos,PI}=Math
const oak=0x845d41,iron=0x443b33,cord=0x93724a,green=0x536052

// A wagon tilt stretches over four bent hoops. The lashings hold the
// sides against the cart rails while the rear curtain catches the wind.
function tilt({body,trim}:YardWork,cloth:MarketCloth,f:Frame){
  const put=dress(f),p=f.pos,width=2.43,r=.739
  marketCart(f.point(0,0),Math.atan2(f.dz,f.dx),3,'tubs')
  const cover={field:0xd9c298,trim:0x594330,braid:0}
  const top=(u:number,v:number,slack=0)=>{
    const a=PI*(v-.5)
    return p(width*(u-.5),1.882+r*cos(a)-.066*slack,.764*sin(a)+.031*sin(4*PI*v)*slack)
  }
  cloth.patch(36,18,width,cover,(u,v)=>{
    const slack=sin(PI*3*u)**2
    return {p:top(u,v,slack),grain:[u*width,2.351*v],slack:.151*slack,hem:.684}
  })
  for(const s of sides){
    cloth.patch(36,6,width,cover,(u,v)=>{
      const slack=sin(PI*3*u)**2
      return {p:p(width*(u-.5),1.882-.594*v-.066*slack*(1-v),
        s*(.764+.041*sin(PI*v)*slack-.103*v)),grain:[width*u,.594*v],slack:.184*slack,hem:.594*(1-v)}
    })
    for(let i=0;i<4;i++){
      const x=width*(i/3-.5)
      rod(body.wood,oak,p(x,.94,s*.58),p(x,1.898,s*.741),.026)
      rod(trim.wood,cord,p(x-.128,1.072,s*.609),p(x+.041,1.402,s*.72),.012,5)
      rod(trim.wood,cord,p(x+.041,1.402,s*.72),p(x+.157,1.113,s*.606),.012,5)
    }
    // Draw the two halves back, leaving the tubs visible in the shade.
    cloth.patch(13,14,.739,cover,(u,v)=>{
      const slip=sin(v*PI*.759),n=s*.756*(1-u+.523*u*slip)
      return {p:p(-1.215+.062*sin(22*u+v)*slip,(1-v)*(1.873+.736*Math.sqrt(1-(1-u)**2))+1.152*v,n),
        grain:[u*.739,1.31*v],slack:.396*v,hem:1.307*(1-v)}
    })
  }
  for(let i=0;i<4;i++)for(let j=0;j<14;j++)
    rod(trim.wood,oak,top(i/3,j/14),top(i/3,(j+1)/14),.023)
  put('hawser',-.41,.017,-1.733,.231,.84)
  prop(rectangle(f,-.41,-1.733,.998,.625,.231))
  onDuty(f.point(.57,-1.437),f.point(.382,0),3,'tend')
  onDuty(f.point(3.783,1.023),f.point(3.975,0),1,'watch')
}

// The wheel is held just clear of its chocks. Two crossed legs at
// either end brace the head timber. The hauling end is belayed at left.
function lift({body,trim}:YardWork,f:Frame){
  const p=f.pos,put=dress(f)
  for(const s of sides){
    const x=s*1.168
    for(const n of sides){
      beam(body.wood,oak,p(1.088*x,.04,n*.698),p(x,3.389,-n*.077),.127,.125)
      for(const y of [.147,.322])trim.iron.box(iron,f,x*1.082,y,n*(.69-y*.224),.145,.059,.148)
    }
    beam(body.wood,green,p(x*1.078,.367,-.749),p(x*1.078,.367,.749),.129,.097)
    beam(body.wood,oak,p(x,2.554,-.172),p(x*.491,3.128,-.113),.091,.095)
    trim.iron.box(iron,f,x,3.179,0,.114,.213,.326)
    body.wood.box(0x593e28,f,x*1.089,.046,0,.264,.129,1.787)
  }
  beam(body.wood,0x6a4832,p(-1.549,3.118,0),p(1.532,3.118,0),.207,.185)
  for(const [h,b] of [[2.823,.14],[2.322,.121]]){
    rod(trim.iron,iron,p(0,h,-.062),p(0,h,.062),b,12)
    for(const s of sides){
      trim.wood.box(0x683e26,f,0,h,s*.074,b*1.83,b*2.31,.067)
      rod(trim.iron,iron,p(0,h,s*.104),p(0,h,s*.131),.028,8)
    }
  }
  for(const s of sides){
    rod(trim.wood,cord,p(s*.103,2.829,0),p(s*.103,2.335,0),.022)
    rod(trim.wood,cord,p(0,3.227,.133*s),p(0,2.887,.106*s),.026)
    rod(trim.wood,cord,p(s*.03,2.264,0),p(s*.476,1.793,.073),.027)
    body.wood.box(oak,f,s*.272,.213,.08,.314,.144,.62)
  }
  rod(trim.wood,cord,p(-.123,2.85,0),p(-1.235,.977,.476),.022)
  for(let j=0;j<4;j++)body.wood.post(cord,f.point(-1.235,.476),.892+.046*j,.934+.046*j,.114)
  put('hindwheel',0,1.162,.073,.043,1.211,0,.027,0xe2c69a)
  body.wood.box(0x4c392d,f,0,.098,.074,2.327,.149,.576)
  put('saw',.685,.159,.124,.269,.873)
  occupy(f,0,0,2.709,1.456,.485)
  onDuty(f.point(.115,1.159),f.point(.013,.073),2,'tend')
  onDuty(f.point(-.822,1.773),f.point(.115,1.159),12,'watch')
}

function rack({body,trim}:YardWork,f:Frame,count:number){
  const put=dress(f),p=f.pos,w=count*.592+.568
  occupy(f,0,0,w,1.29)
  for(const s of sides){
    const x=s*(w/2-.121)
    for(const n of sides){
      body.wood.box(0x66513a,f,x,.728,n*.598,.126,1.454,.132)
      trim.iron.box(iron,f,x,1.366,n*.598,.141,.082,.146)
    }
    body.wood.box(oak,f,x,.141,0,.201,.132,1.562)
    body.wood.box(green,f,0,.213,s*.373,w,.178,.117)
    body.wood.box(green,f,0,1.136,s*.685,w,.102,.127)
    beam(trim.wood,oak,p(x,.168,.69),p(x*.438,1.136,.69),.087,.069)
  }
  body.wood.box(0x5b412c,f,0,.187,0,w,.107,.166)
  for(let i=0;i<count;i++){
    const scale=.888+(i*7%5)*.064
    put('hindwheel',(i+.5-count/2)*.592,.238+.635*scale,0,1.57+.046*sin(i),
      scale,.052+.062*cos(i),0,i%3===0?0xc7c8ac:0xd7b798)
  }
}

export function artillery(w:YardWork,cloth:MarketCloth){
  sailcloth(w,cloth)
  const f=street,p=f.point,set=stand(f)
  tilt(w,cloth,turn(f,9.183,5.31,-.571))
  lift(w,turn(f,9.024,-4.254,1.186))
  rack(w,turn(f,14.098,-5.629,-.371),5)
  set('lumber',12.398,-7.583,-.366)
  set('cask',16.831,-6.27)
  set('chest',12.397,-3.853,.344)
  set('waterPail',8.552,-6.054,.143)

  // Keep the passage beside the stores and the diagonal into Delfingade
  // open. Several carriages stand out of line, ready to go in separately.
  for(const [u,n,a,i] of [[21.39,-5.439,.864,0],[32.87,6.12,-.63,3],[40.17,5.612,-.521,0],
    [47.326,4.608,-.572,1],[59.779,-13.328,.71,3],[68.845,-15.571,.834,0]]){
    const g=turn(f,u,n,a)
    gun(w,g,i)
    prop(rectangle(g,-.449,0,3.982,2.046))
  }
  onDuty(p(20.928,-3.816),p(21.3,-5.14),12,'tend')
  onDuty(p(19.804,-4.607),p(21,-3.8),13,'talk')
  onDuty(p(34.613,6.937),p(33,6.12),3,'stoop')
  onDuty(p(59.371,-11.763),p(61.11,-11.374),12,'watch')
  onDuty(p(60.657,-11.343),p(59.371,-11.763),1,'talk')
  rack(w,turn(f,28.693,9.227,-.066),7)
  rack(w,turn(f,56.92,1.228,-.315),4)
  for(const [u,n] of [[18.362,8.393],[22.594,9.698],[22.486,12.137]]){
    set('deals',u,n,.284)
    set('cask',u-.427,n+1.251)
  }
  set('case',55.918,-.123,.228)
  set('chest',53.96,.415,1.408)
  const put=dress(f)
  for(const s of sides)put('hawser',18.362+.633*s,.759,8.393+.184*s,.284,.831)
  onDuty(p(17.183,6.964),p(18.362,8.393),4,'tend')
  onDuty(p(18.514,6.529),p(17.183,6.964),12,'watch')
  promenade(line(f,[-4.22,-1.81],[5.344,-1.631],[13.792,-1.618],[24.14,-1.886],
    [38.53,-1.441],[47.61,-4.328],[57.21,-7.811],[64.52,-10.217],[65.13,-9.327],
    [56.62,-5.559],[48.585,-2.883],[39.14,1.067],[23.742,1.666],[11.37,1.008],
    [1.32,1.313],[-4.681,.742],[-5.794,-.34]),123,[
      {at:11.42,clothes:[3]},{at:27.28,clothes:[12,13],pause:[25.18,5.2]},
      {at:48.57,clothes:[8]},{at:78.51,clothes:[2,3]},
      {at:97.22,clothes:[12]},{at:118.19,clothes:[4,7],pause:[116.58,4.7]}
    ])
}

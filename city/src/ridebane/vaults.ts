import type {Frame} from '../geometry'
import type {YardWork} from '../wing'
import {along} from '../geometry'
import {archFace,bead,sides} from '../mason'
import {course,rod} from '../moulding'
import {turnings} from '../trinity/carving'
import type {Arcade} from './arcadePlan'

const {PI,sin,cos}=Math
const plaster=0xe6d7bd,cream=0xd4c4a8,sand=0xc6b59b,ash=0x9c9081

/** The curved ceiling behind an arcade bay is the intersection of two
 * barrels with a transverse rib at each pier. */
export function groin(w:YardWork,f:Frame,x:number,n:number,spring:number,rise:number,rx:number,rn:number){
  const plasterwork=w.body.get('whitewash')
  for(const s of sides)for(const t of sides)for(const lengthwise of [true,false]){
    const p=(j:number,end:boolean)=>{
      const a=j*PI/20
      const k=cos(a),far=end?1:k
      return f.pos(x+s*rx*(lengthwise?far:k),spring+rise*sin(a),n+t*rn*(lengthwise?k:far))
    }
    plasterwork.tri(plaster,p(0,false),p(1,true),p(1,false))
    for(let i=1;i<10;i++)plasterwork.quad(plaster,p(i,false),p(i,true),p(i+1,true),p(i+1,false))
  }
}

// Unlit oil lanterns over the principal crossings. Keep the whole
// pendant above the clearance of the covered walk, even at the gates.
function pendant({trim}:YardWork,f:Frame,x:number,n:number,top:number){
  const iron=0x392e24,brass=0xb69256
  const p=(a:number,h:number,r:number)=>f.pos(x+r*cos(a),h,n+r*sin(a))
  rod(trim.iron,iron,p(0,5.082,0),p(0,top+.036,0),.018,5)
  turnings(trim.iron,iron,f,x,n,[[top-.092,.031],[top-.047,.09],[top+.024,.135]],8)
  turnings(trim.iron,iron,f,x,n,[[4.097,.013],[4.214,.079],[4.254,.193],[4.293,.19]],6)
  turnings(trim.get('crownGlass'),0xd9c38b,f,x,n,[[4.28,.181],[4.761,.241]],6)
  turnings(trim.iron,iron,f,x,n,[[4.744,.253],[4.786,.281],[4.864,.141],[4.969,.063],[5.071,.058],[5.114,.013]],6)
  turnings(trim.iron,brass,f,x,n,[[4.785,.282],[4.801,.263]],6)
  for(let i=0;i<6;i++)rod(trim.iron,iron,p(i*PI/3,4.259,.182),p(i*PI/3,4.761,.249),.016,4)
}

export function vaults(w:YardWork,a:Arcade){
  const {f,step,count,pier,depth,reveal}=a
  const spring=3.79,rise=(step-pier)*.5
  const rn=(depth-reveal)*.5,n=rn-depth
  const {body,trim}=w
  const b=body.stone
  for(let i=0;i<count;i++){
    const x=(i+.5)*step
    groin(w,f,x,n,spring,rise,rise,rn)
    if(i%4===2)pendant(w,f,x,n,spring+rise)
    // Flat surfaces over the inside windows, bounded by the groin.
    for(let j=0;j<20;j++){
      const lo=j*PI/20,hi=lo+PI/20
      const p=archFace(f,x,spring,rise,rise)
      b.quad(plaster,p(lo,0,-depth),p(hi,0,-depth),
        f.pos(x+rise*cos(hi),6.173,-depth),f.pos(x+rise*cos(lo),6.173,-depth))
    }
  }
  for(let j=0;j<=count;j++){
    const x=j*step
    const through=along(f.point(x,n),f.point(x,n+1))
    const p=archFace(through,0,spring,rn,rise)
    for(let i=0;i<20;i++){
      const lo=i*PI/20,hi=lo+PI/20
      b.quad(cream,p(lo,0,-pier*.5),p(hi,0,-pier*.5),p(hi,0,pier*.5),p(lo,0,pier*.5))
    }
    bead(b,sand,p,-.126,-.166,.164,18)
    bead(b,sand,p,-.126,-.002,.164,18)
    for(const sign of sides)bead(trim.stone,cream,p,-.061,sign*.166-.041,.081,18)
    if(j===0||j===count)continue
    b.box(sand,f,x,spring*.5,-depth+.091,1.173,spring,.201)
    b.box(cream,f,x,1.979,-depth+.172,.844,spring-.193,.233)
    b.box(ash,f,x,.356,-depth+.146,1.248,.791,.37)
    course(trim.stone,plaster,f,x-.682,x+.682,spring,[
      [-.243,.17],[-.194,.367],[-.106,.394],[-.083,.432],[.046,.463],[.046,.131]
    ])
    trim.stone.box(ash,f,x,.294,-reveal+.006,pier+.096,.653,.258)
  }
}

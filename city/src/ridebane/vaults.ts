import type {Frame} from '../geometry'
import type {YardWork} from '../wing'
import {along} from '../geometry'
import {archFace,bead,sides} from '../mason'
import {course} from '../moulding'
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

export function vaults(w:YardWork,a:Arcade){
  const {f,step,count,pier,depth,reveal}=a
  const spring=3.79,rise=(step-pier)*.5
  const rn=(depth-reveal)*.5,n=rn-depth
  const {body,trim}=w
  const b=body.stone
  for(let i=0;i<count;i++){
    const x=(i+.5)*step
    groin(w,f,x,n,spring,rise,rise,rn)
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

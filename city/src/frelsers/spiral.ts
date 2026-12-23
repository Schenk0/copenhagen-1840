import {type Batch,type P,type V} from '../geometry'
import {rod} from '../moulding'
import {gallery,tau,vase} from './site'
import {angleAt,around,atStep,edgeAt,entrance,heightAt,innerAt,mouth,onSpiral,rise,treadCount,turns} from './helix'
import {gold,ochre,spire,type Frelsers} from './fabric'

const under=0x30453d,wear=0x725440
type Along=(t:number,y:number,n:number)=>V

function band(b:Batch,c:number,at:Along,i:number,end:number,profile:P[]){
  let [y,n]=profile[0]
  for(const [h,v] of profile.slice(1)){
    b.quad(c,at(i,y,n),at(i,h,v),at(end,h,v),at(end,y,n))
    y=h
    n=v
  }
}

// The timber cap sits on an iron rail. Each small inverted arch joins
// two bars. The gilt scrolls at their feet are visible from the street.
export function guard(w:Frelsers,at:Along,t:number,u:number,divisions:number,balcony=false){
  const b=w.bright,f=w.filigree
  band(b,gold,at,t,u,[[1.093,-.035],[1.092,.034],[1.15,.034],[1.151,-.035],[1.093,-.035]])
  band(b,ochre,at,t,u,[[.088,-.03],[.083,.024],[.137,.024],[.14,-.024],[.088,-.03]])
  if(!balcony)band(w.high.wood,0x684632,at,t,u,[[1.144,-.053],[1.144,.053],[1.184,.054],[1.212,.03],[1.212,-.03],[1.184,-.054],[1.144,-.053]])
  for(let i=0;i<divisions;i++){
    const p=(j:number,h:number,n=0)=>at(t+(u-t)*(i+j)/divisions,h,n)
    const size=balcony&&i===0?.026:.014
    rod(b,gold,p(0,0),p(0,1.121),size,5)
    const goldFoot=balcony?.227:.187
    for(const s of [-1,1]){
      const x=.5+.5*s
      rod(f,gold,p(x,.938),p(.5+.333*s,1.015),.013,4)
      rod(f,gold,p(.5+.333*s,1.015),p(.5,1.041),.013,4)
      rod(f,ochre,p(x,goldFoot+.048),p(.5+.25*s,goldFoot),.012,4)
      rod(f,gold,p(.5+.25*s,goldFoot),p(.5,.113),.012,4)
    }
  }
}

function steps(w:Frelsers){
  const sheet=w.steeple.get('sheet'),b=w.high.iron
  for(let i=0;i<treadCount;i++){
    const t=atStep(i),u=atStep(i+1),h=gallery+(i+.5)*rise
    const l=angleAt(t),r=angleAt(u),outer=edgeAt(t)-.017
    const v=(a:number,y:number,n:number)=>around(a,y,n)
    const inside=innerAt(h)-.018
    const lo=i===0?gallery:h-rise
    const len=(r-l)*outer
    const inner=edgeAt(u)-.017
    sheet.quad(wear,v(l,h,outer),v(l,h,inside),v(r,h,inside),v(r,h,inner),len,outer-inside)
    b.quad(0x5b4638,v(l,lo,inside),v(l,h,inside),v(l,h,outer),v(l,lo,outer))
    rod(b,0x8c7557,v(l,h,inside+.02),v(l,h,outer),.013,5)
    b.quad(under,v(l,h,outer),v(l,h-.267,outer),v(r,h-.267,inner),v(r,h,inner))
    band(w.steeple.iron,under,onSpiral,t,u,[
      [-.067,-.086],[.011,.036],[-.046,.072],[-.163,.066],[-.188,.02],
      [-.223,.01],[-.263,-.029],[-.412,-.071],[-.553,-.254],[-.61,-.306],
      [-.646,-.306],[-.684,-.353],[-.709,-1.047]
    ])
    guard(w,onSpiral,t,u,Math.max(2,Math.round(len/.142)))
  }
  rod(w.bright,gold,onSpiral(1,-.027),onSpiral(1,1.214),.034)
  rod(w.bright,gold,onSpiral(1,1.144),around(angleAt(1),vase+1.144,innerAt(vase)),.041)
  for(let j=1;j<=4;j++){
    const r=innerAt(vase)+j*.127
    rod(w.bright,gold,around(angleAt(1),vase-.096,r),around(angleAt(1),vase+1.156,r),.016,6)
  }
}

function spireWall(w:Frelsers){
  const b=w.steeple.get('sheet')
  const joins=[gallery,gallery+2.212,gallery+6.04,gallery+12.9,gallery+18.93,vase+.24]
  const cut=(a:number,y:number)=>around(a,y,innerAt(y))
  const a=entrance-mouth,d=entrance+mouth
  const n=96
  for(let i=0;i<n;i++){
    const l=d+(tau-2*mouth)*i/n,r=d+(tau-2*mouth)*(i+1)/n
    for(let j=1;j<joins.length;j++){
      const lo=joins[j-1],hi=joins[j]
      const u=(l-entrance)*innerAt(lo),v=(r-entrance)*innerAt(lo)
      const k=(l-entrance)*innerAt(hi),t=(r-entrance)*innerAt(hi)
      b.tri(spire,cut(l,lo),cut(l,hi),cut(r,hi),[u,lo],[k,hi],[t,hi])
      b.tri(spire,cut(l,lo),cut(r,hi),cut(r,lo),[u,lo],[t,hi],[v,lo])
    }
  }
  for(let i=0;i<5;i++){
    const l=a+2*mouth*i/5,r=a+2*mouth*(i+1)/5
    for(let j=2;j<joins.length;j++)b.quad(spire,cut(l,joins[j-1]),cut(l,joins[j]),cut(r,joins[j]),cut(r,joins[j-1]),.22,joins[j]-joins[j-1])
    const lintel=joins[1]
    b.quad(under,cut(l,lintel),cut(r,lintel),around(r,lintel,2.52),around(l,lintel,2.52))
  }
  for(const q of [a,d]){
    b.quad(under,cut(q,gallery),cut(q,joins[1]),around(q,joins[1],2.52),around(q,gallery,2.52))
  }
}

function relief(w:Frelsers,t:number,u:number){
  const a=angleAt(t),d=angleAt(u)
  const low=Math.max(gallery+.065,heightAt(u)+.083)
  const top=Math.min(vase+.181,heightAt(Math.min(1,t+1/turns))-.778)
  if(top-low<1.6)return
  const y=top-.215,span=y-low
  const width=innerAt(y)*(d-a)
  const at=(x:number,h:number,n:number)=>around(a+(d-a)*x,h,innerAt(h)+n)
  function edge(x:number,n:number,h:number){
    const points=[at(x,low,n),at(x,h,n)]
    for(let j=1;j<=8;j++){
      const k=j/8
      points.push(at(x+k*(1-2*x),h+4*k*(1-k)*Math.min(.235,width*.123),n))
    }
    points.push(at(1-x,low,n))
    return points
  }
  for(const outer of [true,false]){
    const x=outer?.074:.263,h=y-(outer?.057:span*.219),n=outer?.034:.092
    const inner=x+(outer?.029:.055)/Math.max(width,.618)
    const p=edge(x,n,h),q=edge(inner,n,h-(outer?.032:.091)),f=edge(x,.006,h)
    for(let j=1;j<p.length;j++){
      const c=outer?under:gold
      const b=outer?w.high.iron:w.bright
      b.quad(c,p[j-1],p[j],q[j],q[j-1])
      b.quad(outer?spire:ochre,p[j-1],p[j],f[j],f[j-1])
      b.quad(outer?under:ochre,q[j-1],q[j],f[j],f[j-1])
    }
    if(!outer){
      const o=at(.5,h+Math.min(.235,width*.123),n+.02)
      rod(w.filigree,gold,[o[0],o[1]-.098,o[2]],[o[0],o[1]+.067,o[2]],.063,6)
    }
  }
}

export function spiral(w:Frelsers){
  spireWall(w)
  steps(w)
  // Under the first turn the opening to the gallery interrupts one bay.
  for(const [j,count] of [13,13,11,9,7].entries())for(let i=0;i<count;i++){
    const t=(j-1+i/count)/turns,u=(j-1+(i+1)/count)/turns
    if(j===0&&Math.abs(Math.sin((angleAt((t+u)*.5)-entrance)/2))<.192)continue
    relief(w,t,u)
  }
}

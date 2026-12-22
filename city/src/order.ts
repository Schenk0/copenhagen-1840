import {type Work,sides} from './mason'
import {type Frame} from './geometry'
import {course,rod} from './moulding'
import {dress} from './models'

/** Part of the giant order of pilasters on Hallander's corner. */
export function pilaster(body:Work,trim:Work,f:Frame,u:number,bottom:number,top:number,colour:number){
  const at=dress(f)
  const base=bottom+.357
  const head=top-.675
  body.stone.box(colour,f,u,(bottom+base)*.5,.098,.744,base-bottom,.198)
  body.stone.box(colour,f,u,(base+head)*.5,.081,.585,head-base,.216)
  body.stone.box(colour,f,u,head+.32,.087,.58,.673,.212)
  body.stone.box(colour,f,u,top-.041,.175,.857,.106,.363)
  course(trim.stone,colour,f,u-.375,u+.375,bottom,[
    [.005,.092],[.005,.287],[.126,.287],[.133,.239],[.167,.271],[.214,.274],
    [.229,.227],[.257,.226],[.273,.254],[.32,.254],[.337,.221],[.35,.202]
  ])
  at('acanthus',u,head,.017,0,1,0,0,0xffeee0)
  for(const s of sides)trim.stone.box(colour,f,u+s*.287,(base+head)*.5,.184,.023,head-base,.049)
  const flute=.074
  for(let i=0;i<7;i++){
    const x=u+(i-3)*flute
    const a=base+.032,b=head-.062
    for(let j=0;j<4;j++){
      const point=(k:number,h:number)=>f.pos(x+(k-2)*flute/4,h,.215-Math.sin(k*Math.PI/4)*.024)
      trim.stone.quad(colour,point(j,a),point(j,b),point(j+1,b),point(j+1,a))
    }
    for(const y of [a,b])trim.stone.box(colour,f,x,y,.197,.073,.042,.042)
  }
}

export function ionicColumn(body:Work,trim:Work,f:Frame,u:number,n:number,bottom:number,h:number,c:number,scale=1){
  const p=f.point(u,n),v=body.stone
  const low=bottom+.512*scale,neck=bottom+h-.576*scale
  const d=.976*scale
  v.box(c,f,u,bottom+.096*scale,n,d,.192*scale,d)
  const levels=[[.187,.466],[.236,.497],[.279,.478],[.298,.422],[.352,.391],
    [.373,.395],[.397,.436],[.445,.437],[.469,.398],[.523,.397]]
  for(let i=1;i<levels.length;i++){
    const [y,r]=levels[i-1],[t,s]=levels[i]
    trim.stone.post(c,p,bottom+y*scale,bottom+t*scale,r*scale,s*scale,24)
  }
  v.post(c,p,bottom+.187*scale,low,.401*scale,.384*scale,20)
  v.post(c,p,low,neck,.381*scale,.322*scale,28)
  v.post(c,p,neck,neck+.5*scale,.339*scale,.408*scale,20)
  v.box(c,f,u,neck+scale*.498,n,.921*scale,.152*scale,.937*scale)
  dress(f)('ionic',u,neck,n,0,scale)
  for(let i=0;i<24;i++){
    for(let j=0;j<4;j++){
      const at=(k:number,y:number,r:number)=>{
        const angle=(i+k/4)*Math.PI/12
        const radius=(r-.018*Math.sin(k*Math.PI/4))*scale
        return f.pos(u+Math.cos(angle)*radius,y,n+Math.sin(angle)*radius)
      }
      trim.stone.quad(c,at(j,low,.406),at(j,neck,.347),at(j+1,neck,.347),at(j+1,low,.406))
    }
  }
}

export function balustrade(body:Work,trim:Work,f:Frame,x:number,span:number,n:number,y:number,stone:number){
  const foot=body.stone
  const left=x-span/2,right=x+span/2
  for(const [h,r]of [[0,.103],[.11,.042],[.861,.049],[.926,.115]]){
    foot.box(stone,f,x,y+h,n,span,r,.247)
  }
  const count=Math.floor(span/.314)
  for(let i=0;i<count;i++){
    const u=left+(i+.5)*span/count
    const mid=f.point(u,n)
    for(const [a,b,r,s]of [[.104,.194,.085,.081],[.191,.238,.092,.063],
      [.234,.447,.072,.118],[.445,.516,.117,.086],[.513,.571,.093,.069],
      [.567,.741,.062,.047],[.738,.777,.051,.081],[.774,.854,.083,.086]]){
      trim.stone.post(stone,mid,y+a,y+b,r,s,10)
    }
  }
  for(const u of [left,right])foot.box(stone,f,u,y+.463,n,.216,.915,.229)
}

export function pediment(b:Work,f:Frame,u:number,h:number,n:number,half:number,rise:number,c:number){
  const p=f.pos
  b.stone.tri(c,p(u-half,h,n),p(u,h+rise,n),p(u+half,h,n))
  course(b.stone,c,f,u-half-.103,u+half+.103,h,[[-.091,n-.19],[-.091,n+.017],[-.027,n+.021],[.005,n+.108],[.066,n+.108],[.066,n-.19]])
  for(const side of sides){
    const x=u+side*half
    b.stone.tri(c,p(u,h+rise,n),p(x,h,n-.225),p(x,h,n))
    for(const [z,y,r]of [[-.01,.021,.065],[.035,.068,.052],[.036,.123,.053],[.103,.143,.044]]){
      rod(b.stone,c,p(x+side*.029,h+y-.013,n+z),p(u,h+rise+y,n+z),r,5)
    }
  }
}

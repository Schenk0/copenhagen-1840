import { along,dist,type Frame,type V } from './geometry'
import { type Plan } from './courts'
import { type Work,sides } from './mason'
import { rod,course } from './moulding'
import { prop } from './world'

// Tall fire walls at the sides of the rear plots. Cover the two sloping
// shoulders with coping tiles and expose the brick course beneath them.
export function boundary(b:Work,plan:Plan,y:number){
  const [a,e,x,d]=plan
  const w=dist(a,e)
  const width=dist(a,d),tile=.221
  const c=y>3?0xb2a28c:0x9d8b73
  const outer=b.get('straw')
  for(let i=0;i<4;i++){
    const l=plan[i],r=plan[(i+1)%4]
    const s=along(l,r)
    outer.quad(c,s.pos(0,-.064,0),s.pos(0,y,0),s.pos(dist(l,r),y,0),s.pos(dist(l,r),-.064,0))
    outer.box(c,s,dist(l,r)/2,y-.142,.027,dist(l,r)+.067,.136,.096)
    b.stone.box(0x786a59,s,dist(l,r)/2,.183,.017,dist(l,r),.352,.091)
  }
  const at=(u:number,t:number):V=>{
    const v=u/w
    const floor=t>0?y+.176:y-.047
    const r=t===0?-.228:t===1?.5:1.228
    return [a[0]*(1-v)*(1-r)+e[0]*v*(1-r)+x[0]*v*r+d[0]*(1-v)*r,t===2?y-.047:floor,
      a[1]*(1-v)*(1-r)+e[1]*v*(1-r)+x[1]*v*r+d[1]*(1-v)*r]
  }
  b.roof.quad(0x9b5631,at(0,0),at(0,1),at(w,1),at(w,0),w/2,width)
  b.roof.quad(0x964527,at(0,1),at(0,2),at(w,2),at(w,1),w/2,width)
  rod(b.wood,0x814832,at(0,1),at(w,1),.072,7)
  const k=Math.round(w/tile)
  for(let i=0;i<k;i++)rod(b.wood,0x9b5b3e,at(i*w/k,0),at(i*w/k,1),.026,4)
}

export function obstacle(f:Frame,x:number,n:number,w:number,d:number){
  const p=(s:number,t:number)=>f.point(x+w*s*.5,n+d*t*.5)
  prop([p(-1,-1),p(1,-1),p(1,1),p(-1,1)])
}

export function pediment(b:Work,f:Frame,u:number,base:number,n:number,half:number,rise:number,stone:number,field:number){
  const {pos}=f
  const p=(x:number,y:number,d:number)=>pos(u+x,base+y,n+d)
  const points=[p(-half,0,0),p(0,rise,0),p(half,0,0)] as const
  b.stone.tri(field,...points)
  course(b.stone,stone,f,u-half-.12,u+half+.12,base,[[-.128,-.23],[-.128,n+.162],[-.063,n+.203],[-.03,n+.281],[.064,n+.279],[.087,-.241]])
  for(const s of sides){
    const l=half*s
    b.stone.quad(field,p(l,0,0),p(l,0,-1.62),p(0,rise,-1.62),p(0,rise,0))
    for(const [a,d,r] of [[-.071,.116,.066],[.027,.086,.14],[.091,.23,.062],[.230,.168,.126]]){
      rod(b.stone,stone,p(l*1.04,a-rise*.04,d),p(0,rise+a,d),r,5)
    }
    b.roof.quad(0x64605a,p(l*1.052,.246,.24),p(0,rise+.32,.24),p(0,rise+.32,-2.523),p(l*1.052,.246,-2.523),half*.5,1.65)
  }
}

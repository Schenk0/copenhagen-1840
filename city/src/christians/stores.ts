import {type Frame} from '../geometry'
import {type Chapel,iron} from '../latin/craft'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {archTop,mould,pointed} from '../trinity/carving'
import {glass,warehouse} from '../windows'
import {base,lead} from './lights'

const soot=0x49332b,ground=0x342b23
export function boards(w:Chapel,f:Frame,x:number,n:number,sill:number,half:number,height:number,tone:number,hinge:number){
  const {body,trim,fine}=w
  const count=Math.max(4,Math.round(half*2/.171)),step=half*2/count
  const h=sill+height*.5
  body.wood.box(ground,f,x,h,n,half*2,height,.075)
  for(let i=0;i<count;i++){
    const u=x-half+(i+.5)*step
    trim.wood.box(tone,f,u,h,n+.023,step-.005,height,.073)
  }
  for(const s of sides){
    const y=h+s*height*.363
    trim.wood.box(tone,f,x,y,n+.068,half*1.94,.104,.074)
    trim.iron.box(iron,f,x+hinge*half*.349,y,n+.111,half*1.187,.04,.031)
    trim.iron.box(lead,f,x+hinge*half*.947,y,n+.106,.033,.163,.053)
    for(const k of [.671,.074])rod(fine.iron,lead,f.pos(x+hinge*half*k,y,n+.115),f.pos(x+hinge*half*k,y,n+.136),.014,5)
  }
  beam(trim.wood,tone,f.pos(x+half*hinge*.867,h-height*.339,n+.076),f.pos(x-half*hinge*.887,h+height*.339,n+.076),.089,.042)
}

export function cargoWindow(w:Chapel,f:Frame,x:number,sill:number,r:number,h:number,id:number,colour:number,glazed=false,open=true){
  const {body,trim}=w
  const head=sill+h,at=f.pos,d=-.139
  if(glazed)glass(body.panes,0xd1c4a2,id,at(x-r,sill,d),at(x-r,head,d),at(x+r,head,d),at(x+r,sill,d),warehouse,true)
  else body.wood.box(ground,f,x,(sill+head)*.5,d-.014,2*r,h,.058)
  body.stone.box(base,f,x,sill-.067,-.009,2*r+.162,.139,.366)
  for(const s of sides)trim.wood.box(soot,f,x+r*s,sill+h*.5,d+.037,.076,h,.138)
  if(!open){
    boards(w,f,x,-.087,sill,r,h,colour,id%2?1:-1)
    return
  }
  const tone=glazed?0xc1ac88:iron
  trim.wood.box(tone,f,x,sill+.041,d+.041,2*r,.082,.107)
  trim.wood.box(tone,f,x,head-.041,d+.041,2*r,.082,.107)
  trim.wood.box(tone,f,x,(sill+head)*.5,d+.04,.063,h,.091)
  trim.wood.box(tone,f,x,sill+.527*h,d+.054,r*2,.051,.041)
  if(!glazed)for(const k of [-2,-1,1,2])trim.iron.box(iron,f,x+k*r*.324,sill+h*.5,d+.051,.027,h,.037)
}

export function doorHead(w:Chapel,f:Frame,x:number,r:number,base:number,high:number,c:number){
  const {body,trim}=w,arch=pointed(f,x,base,r,.264)
  archTop(body.stone,c,arch,0,high)
  mould(trim.stone,c,arch,[[0,-.243],[0,.007],[.169,.045],[.189,-.064]])
  for(let i=0;i<16;i++)body.wood.tri(soot,f.pos(x,base,-.153),arch(i/8-1,0,-.153),arch((i+1)/8-1,0,-.153))
  body.wood.box(soot,f,x,base-.027,-.13,r*2,.203,.164)
  for(const s of sides)body.wood.box(soot,f,x+s*r,base*.5,-.102,.122,base,.121)
}

export function pulley(w:Chapel,f:Frame,x:number,y:number,d:number,down:number){
  const {body,trim,fine}=w,p=f.pos,oak=0x715238
  body.wood.box(soot,f,x,y,(d-.33)*.5,.233,.251,d+.516)
  beam(body.wood,oak,p(x,y-.962,-.17),p(x,y-.066,d*.704),.143,.157)
  trim.iron.box(iron,f,x,y,d-.129,.258,.278,.096)
  const n=d-.134
  rod(trim.iron,iron,p(x,y-.103,n),p(x,y-.322,n),.027)
  ring(trim.iron,iron,f,x,y-.317,n,.099,.022)
  trim.wood.box(oak,f,x,y-.504,n,.132,.241,.179)
  for(const s of sides){
    trim.iron.box(iron,f,x+s*.079,y-.523,n,.041,.273,.113)
    rod(trim.wood,0x806344,p(x,y-.512,n+s*.104),p(x,down,n+s*.104),.016)
  }
  ring(fine.iron,lead,f,x,down,n,.101,.027,Math.PI*.5)
}

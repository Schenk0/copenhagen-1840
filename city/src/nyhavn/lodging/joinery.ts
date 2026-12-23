import {along,type Frame} from '../../geometry'
import {course,raised,rod} from '../../moulding'
import {sides} from '../../mason'
import type {YardWork} from '../../wing'
import {point} from './site'

export const ivory=0xf5ebd6, chalk=0xe7dec8, linen=0xd4c9ae, oak=0x6a462e, brass=0xcb9b53
export const side=(a:number,b:number,d:number,e:number)=>along(point(a,b),point(d,e))

// Narrow raised and fielded panels, shared by the internal doors and
// the dado. The bevel and the half-round bead catch very different light.
export function panel({trim}:YardWork,f:Frame,x:number,y:number,n:number,w:number,h:number,c:number){
  raised(trim.wood,c,f,x,y,n,w,h,.018,.012)
  for(const s of sides){
    rod(trim.wood,c,f.pos(x-w*.5-.006,y+s*(h*.5+.005),n+.01),
      f.pos(x+w*.5+.006,y+s*(h*.5+.005),n+.01),.009,5)
    rod(trim.wood,c,f.pos(x+s*(w*.5+.005),y-h*.5,n+.01),
      f.pos(x+s*(w*.5+.005),y+h*.5,n+.01),.009,5)
  }
}

export function leaf(work:YardWork,f:Frame,w:number,y:number,h:number,c:number,handle=true){
  const {body,trim}=work
  body.wood.box(c,f,w*.5,y+h*.5,0,w,h,.054)
  for(const s of sides){
    const face=s===1?f:along(f.point(w,0),f.point(0,0))
    const lower=h*.364
    panel(work,face,w*.5,y+.068+lower*.5,.026,w-.161,lower,c)
    panel(work,face,w*.5,y+lower+.18+(h-lower-.248)*.5,.026,w-.161,h-lower-.248,c)
    for(const z of [.218,h-.246]){
      rod(trim.iron,brass,f.pos(.01,y+z-.063,s*.03),f.pos(.01,y+z+.063,s*.03),.013,7)
    }
    if(!handle)continue
    trim.iron.box(brass,f,w-.063,y+.987,.032*s,.045,.157,.012)
    const p=f.pos(w-.063,y+1.013,s*.092)
    rod(trim.iron,brass,f.pos(w-.063,y+1.013,s*.027),p,.019,9)
    rod(trim.iron,brass,p,f.pos(w-.161,y+1.008,s*.099),.016,7)
    trim.iron.box(0x221b18,f,w-.063,y+.952,s*.039,.011,.021,.005)
  }
}

export function frame(work:YardWork,f:Frame,x:number,y:number,w:number,h:number,c=chalk){
  const {body,trim}=work
  for(const s of sides){
    const u=x+s*(w*.5+.066)
    body.wood.box(c,f,u,y+h*.5,.024,.135,h,.064)
    raised(trim.wood,c,f,u,y+.086,.019,.157,.17,.061,.012)
    rod(trim.wood,c,f.pos(u+s*.041,y+.159,.061),f.pos(u+s*.041,y+h,.061),.017,7)
    rod(trim.wood,c,f.pos(u-s*.042,y+.159,.059),f.pos(u-s*.042,y+h,.059),.011,6)
  }
  course(body.wood,c,f,x-w*.5-.132,x+w*.5+.132,y+h,[
    [0,-.011],[0,.057],[.016,.071],[.031,.057],[.099,.057],[.121,.081],[.141,.088],[.141,-.021]
  ])
}

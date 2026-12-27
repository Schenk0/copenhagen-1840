import type {V} from '../geometry'
import type {Work} from '../mason'
import {rod} from '../moulding'
import {barrel,black,bright,bronze,lens,sight,spyglass,tripod,type Sight} from './optics'
import {floor,pos,stand,telescope,tubeAt} from './plan'
import {mahogany,sill} from './room'
import {brass} from './street'

// Mahogany tube in a brass cradle, with one draw and an auxiliary
// sight. The eyepiece is the origin. The objective hood ends at 1.718.
function refractor(work:Work,axis:Sight,scale:number,base:number){
  const {iron,wood}=work
  const p=(m:number,u=0,v=0)=>axis(m*scale,u*scale,v*scale)
  barrel(wood,p,[[.423,.089,mahogany],[1.606,.099,0x8c4125]],18)
  barrel(iron,p,[
    [0,.02,black],[0,.044,black],[.019,.044,black],[.024,.029,bright],
    [.058,.029,bronze],[.058,.026,bright],[.333,.026,brass],[.333,.05,bronze],
    [.386,.051,black],[.398,.086,bright],[.398,.098,bronze],[.412,.101,bright],
    [.443,.101,brass],[.448,.089,bright]
  ],16)
  lens(iron,p,0,.02,-1)
  barrel(iron,p,[
    [1.578,.098,bronze],[1.583,.106,bright],[1.598,.106,brass],[1.598,.101,bronze],
    [1.659,.101,brass],[1.672,.119,bright],[1.713,.119,brass],[1.718,.114,bright],
    [1.718,.1,brass],[1.672,.1,black],[1.669,.086,bronze]
  ],18)
  lens(iron,p,1.67,.086)
  for(const a of [.824,.931]){
    barrel(iron,p,[[a-.003,.092,brass],[a,.103,bright],[a+.033,.103,brass],[a+.037,.092,bright]],16)
  }
  for(const m of [.497,.758])rod(iron,brass,p(m,.041,.067),p(m,.076,.133),.011*scale)
  spyglass(work,p(.323,.076,.133),p(.796,.076,.133),.024*scale)
  tripod(work,axis,.893*scale,base,.383*scale,scale)
  // Fine motion with a jointed stay running to the collar of the draw.
  const nut=p(.457,0,-.116),handle=p(.349,0,-.418)
  rod(iron,bronze,p(.467,0,-.078),nut,.023*scale,8)
  rod(iron,bright,nut,p(.877,0,-.237),.011*scale)
  rod(iron,brass,nut,handle,.009*scale)
  rod(wood,mahogany,p(.391,0,-.31),handle,.024*scale,8)
}

export function telescopes(work:Work){
  const axis=sight(telescope.eye,tubeAt(1))
  refractor(work,axis,1,floor+stand.top)
  // The shorter window glass stands almost broadside to Silkegade.
  const start:V=pos(13.347,1.625,.71)
  refractor(work,sight(start,pos(14.55,1.862,.719)),.716,sill+.012)
}

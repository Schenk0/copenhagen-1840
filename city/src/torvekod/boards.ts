import type {Frame} from '../geometry'
import {iron,oak,walnut,type Chapel} from '../latin/craft'
import {sides} from '../mason'
import {dimensions,dress} from '../models'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import {prop} from '../world'
import {counterTop} from './scale'

// Four loose boards on folding X-frames. The cross-pin is on the long
// axis and each pair of feet splays towards the edges of the top.
export function boards(w:Chapel,f:Frame,width:number){
  const {pos:p,point}=f
  const angle=Math.atan2(f.dz,f.dx)
  const half=width*.5,end=half-.296
  const pine=[0xae8154,0xa37248,0xb2875a,0x966843]
  for(const [i,tint] of pine.entries()){
    const n=(i-1.5)*.208,h=counterTop-.027
    beam(w.body.wood,tint,p(-half+.008*i,h,n),p(half-.006*(i%3),h,n),.204,.054,.005)
  }
  for(const side of sides){
    const x=side*end
    for(const s of sides){
      const u=x+.036*s
      beam(w.body.wood,s<0?walnut:oak,p(u,.018,.331*s),p(u,.719,-.246*s),.068,.073,.008)
      groundContact(point(u,s*.331),angle,.156,.118)
    }
    beam(w.body.wood,oak,p(x,.733,-.393),p(x,.733,.393),.111,.083,.008)
    rod(w.trim.iron,iron,p(x-.085,.419,0),p(x+.085,.419,0),.021,8)
    beam(w.body.wood,walnut,p(x,.457,0),p(x-.328*side,.763,0),.046,.055,.006)
  }
  beam(w.body.wood,oak,p(-end-.141,.398,0),p(end+.141,.398,0),.066,.075,.006)
  groundContact(point(0,0),angle,width,.921,.387)
  prop(rectangle(f,0,0,width,.836))
}

// Hams hang by the loop modelled on the shank. At the long table leave
// both the balance pointer and the butcher's face clear below the rail.
export function hooks(w:Chapel,f:Frame,open=false){
  const ends=open?1.204:1.966
  const h=open?1.937:2.08,n=open?-.267:-.332
  const put=dress(f)
  if(open)for(const s of sides){
    const x=s*ends
    w.body.wood.post(walnut,f.point(x,n),counterTop-.116,h+.112,.037,.033,9)
    rod(w.body.wood,oak,f.pos(x,1.35,n),f.pos(x-.342*s,h,n),.023)
    w.trim.iron.post(iron,f.point(x,n),h-.042,h+.041,.042,.042,10)
  }
  rod(w.body.wood,oak,f.pos(-ends-.064,h,n),f.pos(ends+.064,h,n),.024,8)
  function hang(name:'links'|'gammon',x:number,turn:number,k:number,tint:number){
    put(name,x,h+.013-dimensions[name][1]*k,n,turn,k,0,0,tint)
  }
  if(open){
    hang('gammon',-.861,.402,1.063,0xffeee6)
    hang('gammon',-.565,-.61,.829,0xeabdb0)
    hang('links',.533,.29,1.017,0xefdcd7)
    hang('links',.782,-.082,.844,0xffffff)
  }else{
    hang('links',-1.648,-.162,1.061,0xffefe9)
    hang('links',-1.384,.203,.903,0xe9bebe)
    hang('gammon',-.919,-.284,1.036,0xeebfb5)
    hang('gammon',1.198,.404,.973,0xfff1e1)
    hang('gammon',1.61,-.273,1.173,0xf6d0bb)
  }
}

export function cuttingBoard(f:Frame,x:number,turn:number){
  const put=dress(f)
  put('block',x,counterTop,-.042,turn)
  put('bacon',x,counterTop+.211,-.014,.29+turn)
  put('knife',x-.053,counterTop+.007,.255,.24-turn,1.31)
}

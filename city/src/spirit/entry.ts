import {resident} from '../crowd'
import type {P} from '../geometry'
import {sides} from '../mason'
import {raised} from '../moulding'
import {mould,pointed,sphere} from '../trinity/carving'
import {type Chapel,brass,cream,gilt} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {leaf} from '../latin/openings'
import {axis,base,inner,loft,pt,side} from './site'

function alms(w:Chapel){
  for(const [x,n,h,t] of [[25.331,-9.376,.791,1],[2.619,-9.322,.729,-1],[5.387,-9.323,.787,-1]]){
    const f=side(x,n,t,0)
    w.body.wood.box(0x5d3d26,f,0,base+h*.5,0,.319,h,.321)
    for(const v of [.059,h-.161,h-.031])w.trim.iron.box(0x3e3730,f,0,base+v,0,.331,.056,.336)
    w.trim.iron.box(0x413930,f,0,base+h,.031,.189,.026,.13)
    w.fine.iron.box(0x2d2018,f,0,base+h+.014,.049,.107,.008,.027)
    for(const q of sides){
      w.trim.iron.box(brass,f,q*.071,base+h-.152,.177,.083,.101,.027)
      w.fine.iron.box(0x31271e,f,q*.071,base+h-.152,.195,.019,.042,.016)
    }
    if(t===1){
      w.body.wood.box(0x432d24,f,0,1.464,-.167,.837,.681,.083)
      raised(w.trim.wood,0x77523c,f,0,1.464,-.117,.823,.653,.071,.061)
      for(const [i,name] of ['HEILIG GEISTES','KIRCHES BLOCK','ANNO 1740'].entries())
        lettering(w.trim.iron,cream,f,0,1.577-.136*i,-.107,name,.063,.593)
    }
  }
}

function sealed(w:Chapel){
  const f=side(4.077,inner-.033,-1,0)
  const {body,trim}=w
  const head=pointed(f,0,2.322,1.214,.619)
  mould(body.stone,0xc3b498,head,[[0,-.013],[0,.124],[.091,.161],[.104,.097],[.271,.097],[.289,-.023]],17)
  for(const s of sides)body.stone.box(0xc4b49f,f,s*1.351,1.272,.054,.283,2.132,.167)
  body.stone.box(0x464136,f,0,2.785,.14,1.051,.647,.103)
  raised(trim.stone,0xb29769,f,0,2.786,.198,1.041,.633,.096,.061)
  lettering(trim.iron,gilt,f,0,2.772,.225,'1651',.132,.663)
}

export function fittings(w:Chapel){
  alms(w)
  sealed(w)
  const f=side(29.201,7.764,0,1)
  for(const s of sides)leaf(w,f,s*.453,.137,base,.891,2.579,0x574735,3)
  w.body.stone.box(cream,f,0,base+2.661,.193,2.237,.147,.396)
  for(const s of sides){
    w.trim.stone.box(0xc3b99e,f,s*.988,base+1.297,.213,.172,2.611,.193)
    sphere(w.trim.iron,brass,f,s*.145,base+1.066,.314,.048,8)
    const p=side(1.412,s*6.79,0,-1)
    w.body.wood.box(0x664f3f,p,0,(loft+base-.349)*.5,.064,3.988,loft-base-.349,.172)
    for(let j=-1;j<=1;j++){
      leaf(w,p,j*1.188,.141,base+.087,1.176,2.777,0x88765d,3)
      sphere(w.trim.iron,brass,p,j*1.188+.417,base+1.314,.301,.043,7)
    }
  }
  for(const s of sides){
    w.body.wood.box(0x6a4830,axis,15.463,base+.532,s*9.564,22.64,1.099,.137)
    w.trim.wood.box(0x865d3e,axis,15.463,base+1.131,s*9.546,22.623,.087,.166)
  }
}

export function parishioners(){
  const direction=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
  const youth=pt(31.454,2.696),sister=pt(24.895,5.533)
  const sexton=pt(5.944,3.966),local=pt(4.743,3.628)
  resident(youth,direction(youth,pt(39.279,4.471)),24,'watch',base)
  resident(sister,direction(sister,pt(26.386,6.411)),8,'wait',base)
  resident(sexton,direction(sexton,local)+.168,23,'talk',base)
  resident(local,direction(local,sexton)-.173,10,'watch',base)
}

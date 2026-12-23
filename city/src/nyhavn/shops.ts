import {along,type Frame} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {shifted,sides} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {ring} from '../timbers'
import type {YardWork} from '../wing'
import {gilding,iron,lime} from '../holmen/stonework'
import {slope,type Front} from './fronts'
import type {House} from './houses'
import {rose,guards,lamb} from './devices'
import {fan,pilasters,tablets} from './larsen'
import {Lettering} from './lettering'
import {frieze,raven} from './raven'
import {lights} from './street'
import {elephant,sugarBaker} from './trades'

const {sin,cos,PI}=Math

function blind(work:YardWork,linen:MarketCloth,f:Frame,x:number,y:number,w:number,colour:number,id:number){
  const reach=1.233+(id%7)*.078,fall=Math.min(y-2.441,1.332)
  const spec={field:id%3?0xffe6bd:0xf6e5cb,trim:colour,braid:id%4}
  const p=f.pos
  for(const s of sides){
    const u=x+w*.5*s
    rod(work.body.iron,iron,p(u,y-.071,.036),p(u,y-fall,reach),.012)
    rod(work.body.iron,iron,p(u,y-fall-.281,.051),p(u,y-fall,reach),.022)
    work.trim.iron.box(iron,f,u,y-fall-.26,.04,.113,.166,.089)
  }
  rod(work.body.wood,0x724a2b,p(x-w*.5-.05,y,.074),p(x+w*.5+.05,y,.074),.056,8)
  rod(work.body.wood,0x866043,p(x-w*.5-.05,y-fall,reach),p(x+w*.5+.05,y-fall,reach),.037)
  const span=Math.hypot(reach-.047,fall)
  const draw=(u:number,v:number,t=0)=>{
    const a=sin(u*PI),s=a*sin(v*PI),q=cos(u*w*16.63+id)*.037+.019*sin(u*w*24.44)
    const sag=(.091+q)*s+.032*a+v*.014*q
    const h=y-fall*v-sag-t*(.145+.034*sin(u*w*17+id))
    const n=.058+(reach-.049)*v-s*.048+t*(.039+q)
    return {p:p(x+(u-.5)*w,h,n),slack:.244*s+t*.447,grain:[u*w,span*v+t*.164] as [number,number],hem:span*(1-v)+.157*(1-t)}
  }
  const cols=Math.ceil(w*16)
  linen.patch(cols,8,w,spec,draw)
  linen.patch(cols,3,w,spec,(u,v)=>draw(u,1,v))
}

// A gilded pocket watch hung from a scrolled iron bracket.
function watch({body,trim}:YardWork,f:Frame,x:number,y:number){
  const side=along(f.point(x,0),f.point(x,1))
  const p=side.pos
  rod(body.iron,iron,p(.046,y+.11,0),p(1.425,y+.11,0),.033)
  rod(body.iron,iron,p(.042,y+.882,0),p(1.361,y+.105,0),.022)
  ring(trim.iron,iron,side,.342,y+.374,0,.225,.017,0,19)
  ring(body.iron,gilding,side,.941,y-.02,0,.125,.031)
  const at=(a:number,r:number,n:number)=>p(.941+r*Math.sin(a),y-.551+r*Math.cos(a),n)
  ring(body.iron,0xd4a048,side,.941,y-.551,0,.432,.085,0,26)
  ring(trim.iron,0x805831,side,.941,y-.551,0,.511,.022,0,32)
  for(const s of sides){
    for(let i=0;i<24;i++)body.stone.tri(lime,at(0,0,s*.044),at(i*PI/12,.412,s*.044),at((i+1)*PI/12,.412,s*.044))
    const n=s*.055
    for(let i=0;i<12;i++)rod(trim.iron,iron,at(i*PI/6,.285,n),at(i*PI/6,.341,n),.014)
    for(const [angle,r] of [[1.5*PI,.298],[8.75*PI/6,.199]])rod(body.iron,iron,at(angle,-.041,n),at(angle,r,n),.023)
  }
}

export function fittings(work:YardWork){
  const linen=new MarketCloth(),paint=new Lettering(work)
  function front(h:Front,d:House){
    const {w,f}=slope(h),{bay,base,level,at}=lights(w,d),course=base+level
    const {trim}=work,join=d.join??0x5d3523,tint=join===0x5d3523?0x8c4430:join
    const set=dress(f)
    if(d.door!==undefined){
      const x=at(d.door),jamb=x+(x>w*.5?-1:1)*bay*.5
      const floor=Math.min(.936,base*.689)
      set('knocker',x-.291,floor+1.106,-.113,0,1.143)
      if(h.lot%3!==0&&h.lot!==13&&h.lot!==2)set('oil',jamb,course-.16,.073,0,.874)
      if(![1,2,8,12,17,21,24,26,34].includes(h.lot)){
        raised(work.body.wood,join,f,x,course-.083,.17,.587,.247,.089,.023)
        paint.letters('Nº '+h.lot,f,x,course-.093,.266,.52,.217,0xf2dda6)
      }
    }
    const cells=d.blinds
    if(cells?.length){
      const x=(at(cells[0])+at(cells[cells.length-1]))*.5
      blind(work,linen,f,x,course-.22,Math.min(w-.358,bay*cells.length-.235),tint,h.lot)
    }
    if(h.lot===274)frieze(work,f,w,course+level)
    if(h.lot===277&&h.portal){
      const {x,spring,rise}=h.portal
      raven(work,f,x,spring+rise+.332)
      fan(work,f,h.portal)
    }
    if(h.lot===278){
      for(const s of sides)work.body.stone.box(lime,f,w*(.5+s*.241),course+level,.044,w*.402,.284,.112)
    }
    if(h.lot===280&&h.portal){
      guards(work,f,h.portal.x,h.portal.w)
      fan(work,f,h.portal)
      set('oil',3.856,3.291,.073,-.314,1.139)
    }
    if(h.lot===1){
      paint.board('S. RAVN  •  HOSEKRÆMMER',f,w*.618,course+.079,w*.678,.421,true)
    }
    if(h.lot===2){
      paint.board('BARBEER',f,at(1)-.243,course-.064,2.184,.412)
      paint.board('J. P. SVANE',f,at(5),1.519,1.489,.254,true)
    }
    if(h.lot===5){
      for(const [i,t] of ['1','6','8','1'].entries()){
        paint.letters(t,f,w*(.91-i*.216),d.eave+2.057,.291,.371,.479,iron)
      }
    }
    if(h.lot===6&&h.portal){
      sugarBaker(work,f,h.portal.x,h.portal.rise+h.portal.spring+.247)
      paint.board('H. P. HARBOE',f,w*.684,course+.052,3.911,.493,true)
    }
    if(h.lot===8)elephant(work,paint,f,at(3),course+.029)
    if(h.lot===17){
      rose(work,f,at(3),course-.013,.17,true)
      paint.board('VÆRTSHUUS',f,at(0),1.607,1.933,.311,true)
      set('lantern',at(0)-1.174,1.39,.182,.774,.853)
    }
    if(h.lot===18)paint.board('ØL  •  VIIN',f,at(4),1.599,1.568,.292)
    if(h.lot===21)rose(work,f,at(3),course-.014,.175)
    if(h.lot===22&&h.portal)guards(work,f,h.portal.x,h.portal.w)
    if(h.lot===23){
      paint.board('J. K. MØLLER  •  VÆRTSHUUS',f,at(0)-.216,1.668,2.455,.291,true)
      set('oil',at(0)-1.564,1.647,.189,.177,.66)
    }
    if(h.lot===24){
      paint.board('R. HOLM  •  SEILMAGER',f,w*.775,course+.044,5.076,.496,true)
    }
    if(h.lot===25){
      paint.letters('17          44',f,w*.5,d.eave+3.173,.279,4.688,.899,0x493328)
      set('oil',1.624,4.119,.221,0,.98)
    }
    if(h.lot===26){
      lamb(work,f,at(2),course)
      paint.letters('HLE      KNH',f,at(2),course+.002,.329,1.176,.154,0xf0cd88)
    }
    if(h.lot===27)paint.board('NICOLAY NISSON  &  Co.',shifted(f,0,.174),w*.566,course+.031,w*.594,.648,true)
    if(h.lot===32&&h.portal){
      fan(work,f,h.portal)
      tablets(work,paint,f,at,course+level)
    }
    if(h.lot===33&&d.coach){
      pilasters(work,f,w,d.eave)
      const {x,spring,rise}=d.coach
      rose(work,f,x,spring+rise+.247,.175,true)
      paint.letters('1737',f,x,spring+rise-.084,.351,.571,.214,0xede0c6)
    }
    if(h.lot===34){
      raised(work.body.stone,0x9c7658,f,at(0),course-.033,.094,.586,.404,.147,.039)
      paint.letters('1737',f,at(0),course-.033,.251,.51,.223,0xf2dda6)
    }
    if(h.lot===35){
      paint.board('VÆRTSHUUS',f,at(6),1.762,1.782,.26,true)
      set('oil',at(6)-1.026,1.647,.189,.177,.86)
    }
    if(h.lot===11){
      paint.board('P. RASMUSSEN   •   SKOEMAGER',f,w*.491,course+.047,w*.772,.603)
      paint.board('ØL  &  BRÆNDEVIIN',f,at(2),1.561,2.184,.321,true)
      set('lantern',at(2)+1.288,1.346,.269,.418,.846)
    }
    if(h.lot===12){
      const x=at(0),y=course+.021
      raised(work.body.stone,0xd2c29f,f,x,y,.167,1.283,.561,.103,.026)
      raised(trim.stone,0x766450,f,x,y,.266,1.162,.458,.026,.008)
      paint.letters('18       03',f,x,y+.081,.305,.971,.198,0xebd2a3)
      paint.letters('Nº       12',f,x,y-.097,.305,.961,.19,0xebd2a3)
      set('flagon',x,y-.16,.322,.292,.811)
      raised(work.body.stone,0xbb823f,f,w*.5,course+level,.047,w*.55,.629,.092,.032)
    }
    if(h.lot===13){
      paint.board('UHRMAGER',f,w*.387,course+.051,w*.564,.542,true)
      watch(work,f,w-bay,course-.26)
    }
  }
  return {front,finish(){
    linen.mesh(work.body.group)
    paint.finish()
  }}
}

import type {Group} from 'three'
import {resident} from '../crowd'
import {along,dist,type Frame} from '../geometry'
import {legend,shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {dormer,pitched} from '../pitched'
import {outline,sphere,tongue} from '../trinity/carving'
import {Chapel,brass,gilt,iron} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {displays} from './display'
import {attic,bare,frontage,type Face} from './facade'
import {pt} from './site'
import {silk,speer,stairs,winther} from './streetPlan'

type Cases=ReturnType<typeof displays>
const bark=0x613e29,pale=0xd6c6a9,coral=0xad5335,ebony=0x34362e
const rows:[number,number][]=[[.81,3.271],[4.761,7.043],[8.216,10.177]]

function sign(w:Chapel,f:Frame,x:number,kind:'book'|'watch'){
  const g=along(f.point(x,0),f.point(x,1)),a=g.pos
  const b=w.trim.iron
  b.box(iron,g,.087,3.637,0,.112,.684,.187)
  rod(b,iron,a(0,3.931,0),a(1.158,3.931,0),.031)
  tongue(b,iron,g,0,3.391,0,[[.101,0],[.271,.077],[.486,.301],[.541,.509],[.481,.571],[.408,.542],[.394,.486],[.467,.466]],.018)
  for(const s of sides){
    const u=.862+s*.194
    rod(b,iron,a(u,3.931,0),a(u,3.621,0),.014)
    outline(b,brass,g,u,3.689,0,.033,.066,.013,10)
  }
  sphere(b,brass,g,1.187,3.931,0,.068,9)
  if(kind==='watch'){
    const x=.86,h=3.339
    outline(b,gilt,g,x,h,0,.318,.318,.066,22)
    outline(b,gilt,g,x,h+.387,0,.068,.071,.016,12)
    for(const s of sides){
      const o=a(x,h,s*.024)
      for(let j=0;j<24;j++){
        const point=(k:number,t:number,n:number)=>a(x-t*Math.sin(k*Math.PI/12),h+t*Math.cos(k*Math.PI/12),n*s)
        w.trim.wood.tri(ebony,o,point(j,.311,.024),point(j+1,.311,.024))
        rod(b,gilt,point(j,j%2?.236:.208,.033),point(j,.266,.033),.009)
        for(const [angle,d] of [[17.5,.157],[18,.229]])if(j===0)rod(b,gilt,o,point(s*angle,d,.048),.011)
      }
    }
  }else{
    for(const s of sides){
      const u=.86+s*.191
      w.trim.wood.box(0x653824,g,u,3.343,0,.377,.517,.142)
      for(const q of sides){
        w.trim.stone.box(0xdac297,g,u,3.343,q*.059,.353,.474,.098)
        for(let i=0;i<8;i++){
          const y=3.489-i*.041
          const t=i===0||i===7?.073:.123
          rod(w.fine.wood,bark,a(u-t,y,q*.109),a(u+t,y,q*.109),.006,5)
        }
      }
      b.box(gilt,g,.86+s*.359,3.348,0,.019,.496,.219)
    }
    rod(b,brass,a(.86,3.581,0),a(.86,3.084,0),.057,8)
  }
}

function nameboard(w:Chapel,f:Frame,x:number,width:number,word:string,c:number){
  const h=3.827
  w.body.wood.box(c,f,x,h,.077,width,.588,.148)
  raised(w.trim.wood,c,f,x,h,.143,width-.072,.481,.047,.021)
  for(const s of sides){
    w.trim.iron.box(brass,f,x,h+s*.211,.196,width-.118,.017,.021)
    sphere(w.trim.iron,brass,f,x+s*(width*.5-.164),h,.194,.044)
  }
  lettering(w.trim.iron,0xffdb87,f,x,h-.091,.209,word,.182,width-.588)
}

function merchants(w:Chapel,cases:Cases){
  const {p:[a,b,c,d],id,bays,door}=speer
  const style:Face={id,high:11.343,door,rows,shade:0xd9b473,sash:0xdedbc3,paint:0x564738,
    trim:0xe5d6b8,trade:true,surround:true}
  const {f,l,gap}=frontage(w,a,b,bays,style)
  bare(w,d,a,style)
  const side={...style,trade:false,door:undefined,surround:false,rows:[[1.493,3.461],[4.783,7.084],[8.278,10.273]] as [number,number][]}
  frontage(w,b,c,3,{...side,shutters:[0],shade:0xcb9b49},1)
  frontage(w,c,d,4,{...side,shade:0xc79549},2)
  cases.windows(f,gap,door,['books','books','books','books','silk','silk'],0x414634)
  const u=gap*1.5
  nameboard(w,f,u,3*gap-.103,'A. T. SPEER    BOGHANDEL',0x353931)
  nameboard(w,f,l-gap,2*gap-.091,'FR. L. MUNCH',0x62382b)
  sign(w,f,gap*3,'book')
  cases.t.awning(w.body.wood,w.trim.iron,shifted(f,l-gap,0),.067,gap*1.981,3.251,26)
  const ridge=pitched(w.body,speer.p,style.high,4.267,coral,.062)
  ridge(.112)
  ridge(.86)
  attic(w,f,l*.5,style.high,4.739,2.447,style.shade,coral)
  const p=f.point(gap*.629,1.258)
  resident(p,Math.atan2(-f.dz,f.dx)+.203,5,'watch')
}

function jewellery(w:Chapel,cases:Cases){
  const {p:[a,b,c,d],id,bays,door}=winther
  const style:Face={id,high:11.137,door,rows,shade:0xd6c7ad,sash:0x695749,paint:0x393d35,
    trim:0xeee0bf,trade:true,surround:true}
  const {f,l,gap}=frontage(w,a,b,bays,style)
  bare(w,b,c,style)
  frontage(w,c,d,4,{...style,door:undefined,trade:false,surround:false},2)
  const lane=frontage(w,d,a,4,{...style,door:undefined},3)
  cases.windows(f,gap,door,['gold','gold','gold','silk','silk'],0x4e3a2b)
  cases.windows(lane.f,lane.gap,-1,['silk','silk','gold','gold'],ebony)
  nameboard(w,f,gap,2*gap-.077,'WINTHER',0x3a332a)
  nameboard(w,f,l-gap,2*gap-.077,'C. A. MØLLER',0x3c453d)
  legend(w.trim,lane.f,lane.l-1.081*lane.gap,3.828,.114,4.332,.472,['Winther.   Juveleer & Guldsmed.'])
  sign(w,f,2*gap,'watch')
  const h=4.391
  for(const [g,w0] of [[f,l],[lane.f,lane.l]] as const){
    course(w.body.stone,style.trim,g,-.127,w0+.127,h,
      [[-.173,-.086],[-.176,.127],[-.061,.193],[.006,.251],[.076,.251],[.109,-.041]])
    for(const x of [.309,w0-.309]){
      for(let j=0;j<8;j++){
        raised(w.trim.stone,j%2?0xc2ad93:0xcebc9d,g,x,.343+.494*j,.017,.541,.477,.167,.037)
      }
    }
  }
  cases.t.awning(w.body.wood,w.trim.iron,shifted(f,l-gap,0),.141,2*gap-.313,3.262,25)
  const roof=pitched(w.body,winther.p,style.high,4.472,0x76513f,.417)
  roof(.239)
  roof(.797)
  dormer(w.body,f,l*.492,style.high,-.429,id+361,true,0x805038)
  const husband=f.point(gap*1.61,1.127),wife=f.point(gap*1.115,1.088)
  resident(husband,Math.atan2(wife[0]-husband[0],wife[1]-husband[1])+.214,2,'talk')
  resident(wife,Math.atan2(-f.dz,f.dx)-.391,10,'watch')
}

function backStreet(w:Chapel){
  const {p:[a,b,c,d],id,bays,door}=silk
  const style:Face={id,high:7.118,door,rows:[[.927,3.087],[4.332,6.248]],shade:0x745e50,sash:0xe3dbc8,
    paint:0x63442c,trim:pale,shutters:[1,3]}
  const {f,l}=frontage(w,a,b,bays,style)
  bare(w,b,c,style)
  frontage(w,c,d,4,{...style,door:undefined,shutters:undefined},2)
  bare(w,d,a,style)
  const ridge=pitched(w.body,silk.p,style.high,3.099,0x8e573d,.123)
  ridge(.317)
  dormer(w.body,f,l*.476,style.high,-.617,396)
  // The old staircase wing is timber framed.
  const stair={...style,high:7.051,shade:0xc7ac80,door:undefined,shutters:undefined}
  for(let j=0;j<4;j++){
    const u=stairs[j],v=stairs[(j+1)%4]
    const g=along(u,v)
    const length=dist(u,v)
    bare(w,u,v,stair)
    for(const y of [.314,3.541,6.934]){
      w.body.wood.box(bark,g,length*.5,y,.023,length,.193,.154)
    }
    for(let k=0;k<=4;k++){
      const x=length*k/4
      w.body.wood.box(bark,g,x,3.547,.032,.136,7.016,.138)
    }
  }
  pitched(w.body,stairs,stair.high,1.841,coral,.299)
}

export function amagertorv(parent:Group){
  const w=new Chapel(),cases=displays(w),centre=pt(55.681,-47.193)
  merchants(w,cases)
  jewellery(w,cases)
  backStreet(w)
  cases.finish()
  w.body.finish(parent,'Gamle Amagertorv · hjørnet',centre,273)
  w.trim.finish(parent,'Gamle Amagertorv · butikkerne',centre,94)
  w.fine.finish(parent,'Gamle Amagertorv · guldsmed',centre,53)
}

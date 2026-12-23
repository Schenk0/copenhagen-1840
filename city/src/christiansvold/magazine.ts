import type {Group} from 'three'
import {type Frame,along,dist} from '../geometry'
import {Work,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {gabled} from '../holmen/yard/exterior'
import {house} from '../holmen/yard/plan'
import {pitched} from '../pitched'
import {plank} from '../defence/undermill'
import {outline,sphere,tongue} from '../trinity/carving'
import type {YardWork} from '../wing'
import {yardLevel as base} from './site'
import {magazines,fortNames,supports} from './works'

const dark=0x40372e,pale=0xc6b399,stone=0x8c7c70,shutter=0x4c5746

function port({body,trim}:YardWork,f:Frame,x:number,h:number,green:boolean){
  const c=green?shutter:0x665c4c
  const p=shifted(f,x,0)
  body.stone.box(0x514539,p,0,h,.024,1.138,1.088,.057)
  body.iron.box(c,p,0,h,.064,1.008,.946,.044)
  for(const s of sides){
    body.stone.box(stone,p,0,h+.551*s,.051,1.317,.14,.132)
    trim.stone.box(pale,p,s*.596,h,.069,.083,1.061,.124)
    trim.iron.box(dark,p,0,h+.369*s,.085,.994,.066,.029)
    trim.iron.box(0x352e26,p,s*.451,h,.094,.069,.971,.037)
    for(let i=0;i<5;i++)
      rod(trim.iron,stone,p.pos((i-2)*.201,h+s*.368,.103),p.pos((i-2)*.201,h+s*.368,.126),.018,5)
  }
  trim.iron.box(0x393126,p,.234,h,.102,.557,.081,.039)
}

// The stone shields over the early doors, crowned and flanked by
// acanthus leaves, stand proud of a heavy lintel.
function shield({body,trim}:YardWork,f:Frame){
  const y=base+4.752
  raised(body.stone,stone,f,0,y,.024,1.433,1.471,.236,.123)
  const b=trim.stone
  for(const [u,v] of [[.352,.434],[.481,.552],[.624,.716]])
    outline(b,pale,f,0,y,.281,u,v,.061,22)
  tongue(b,pale,f,0,y,.25,[[-.38,.66],[-.536,1.105],[-.248,.916],[0,1.173],[.234,.948],[.522,1.1],[.362,.66],[-.38,.66]],.071)
  for(const s of sides){
    for(let i=0;i<4;i++){
      const h=y-.261+i*.272,x=(.599+.124*i)*s
      tongue(b,pale,f,x,h,.241,[[0,-.238],[-.101*s,.165],[.142*s,.472],[.219*s,.286],[0,.16]],.088)
      sphere(b,stone,f,x,h+.255,.337,.096)
    }
  }
}

function build(w:YardWork,i:number){
  const {p,w:length,face:f,depth}=magazines[i]
  const {body,trim}=w
  const late=i>=4,royal=i===2||i===3
  const high=base+(royal?7.46:late?6.421:5.116)
  const rise=late?6.476:royal?4.391:4.673
  const lime=royal?0xca947c:i===0?0xc2b59b:0xc2b198
  const surface=body.get(royal?'render':'straw')
  for(let j=0;j<4;j++){
    const a=p[j],b=p[(j+1)%4]
    const g=along(a,b),l=dist(a,b),end=j%2===1,principal=late?j===3:j===0
    wall(surface,lime,g,0,l,base+.24,high)
    wall(body.stone,stone,g,0,l,base-.193,base+.391)
    body.stone.box(0xa89885,g,l*.5,base+.37,.03,l,.085,.114)
    if(!late||!end)course(body.stone,pale,g,-.079,l+.079,high-.373,[[0,0],[.052,.101],[.108,.104],[.201,.214],[.263,.223],[.355,.29]])
    if(principal){
      const door=shifted(g,l*.5,.016)
      plank(w,door,base+.076,2.104,2.749,shutter)
      for(const s of sides){
        body.stone.box(stone,door,s*1.229,base+1.476,.047,.213,2.998,.316)
        body.stone.box(pale,door,s*1.24,base+2.931,.077,.414,.153,.456)
        trim.iron.box(0x312c29,door,s*.706,base+1.501,.079,1.437,.067,.037)
      }
      body.stone.box(stone,door,0,base+3.031,.089,2.801,.257,.584)
      body.stone.box(pale,door,0,base+.071,.416,2.602,.216,.837)
      if(royal)shield(w,door)
    }
    if(!end){
      const bays=late?3:2
      for(let k=0;k<bays;k++){
        if(late&&k===1&&j===0)continue
        const x=(k+.5)*l/bays
        port(w,g,x,base+(late?2.172:royal?5.803:3.463),royal||!i)
        if(royal&&j===0)port(w,g,x,base+1.42,true)
      }
    }else if(!late){
      port(w,g,l*.5,base+(royal?5.851:3.587),true)
    }else{
      port(w,g,l*.5-.66,high+1.431,false)
      port(w,g,l*.5+.66,high+1.431,false)
    }
  }
  if(late)gabled(w,house(p[0],p[1],depth),high,rise,0x554e46,lime)
  else pitched(body,p,high,rise,i===0?0xaa5134:i===1?0x93492c:0xa94e2d,.732)
  for(const a of supports[i]){
    const face=along(a[0],a[1])
    const span=dist(a[0],a[1]),d=dist(a[0],a[3])
    const h=high-(late?.659:.148)
    surface.box(lime,face,span/2,base+(h-base)*.5,-d/2,span,h-base,d)
    body.stone.box(stone,face,span/2,base+.148,-d/2,span+.066,.442,d+.061)
    body.stone.box(pale,face,span/2,h-.128,-d/2,span+.166,.175,d+.278)
    pitched(body,a,h,.58,late?0x4f4b47:0x9f4d32,.591)
    if(late)body.iron.box(dark,face,span*.5,h-1.026,.018,.219,.384,.043)
  }
  if(i===0){
    const x=length*.5
    body.get('straw').box(0xbfb18b,f,x,base+4.247,-depth-.28,1.19,8.52,.98)
    pitched(body,[f.point(x-.637,-depth+.259),f.point(x+.637,-depth+.259),f.point(x+.637,-depth-1),f.point(x-.637,-depth-1)],base+8.45,.663,0xbd6c47)
  }
}

export function powderHouses(parent:Group){
  for(const [i,r] of magazines.entries()){
    const w={body:new Work(),trim:new Work()}
    build(w,i)
    const at=r.face.point(r.w*.5,-r.depth*.5)
    w.body.finish(parent,fortNames[i]+' Bastion',at,966)
    w.trim.finish(parent,'Krudthus · jern',at,105)
  }
}

import {type Frame} from '../geometry'
import {type Chapel,cream,grey,iron,pier} from '../latin/craft'
import {cornice,sash,shifted,sides} from '../mason'
import {rod} from '../moulding'
import {dormer,pitched} from '../pitched'
import {doorLeaves} from '../nytorv/lights'
import {archTop,mould,outline,pointed} from '../trinity/carving'
import {glass,fanlight} from '../windows'
import {base,face,granite,lead,olive} from './lights'
import {axis,pt,side} from './site'
import {cantorHouse,northHouse} from './yardPlan'

const roof=0x474445,eaves=3.651,top=3.169,stone=0xc4af84
const rear=-.278
function fill(w:Chapel,f:Frame,a:number,b:number,y=.344,h=eaves){
  pier(w.body.get('straw'),stone,f,a,b,y,h,rear*.5,-rear)
}
function door(w:Chapel,f:Frame,garage:boolean){
  const r=.738,low=.327,h=2.823
  const p=pointed(f,0,h,r,.248)
  if(garage){
    archTop(w.body.get('straw'),stone,p,0,eaves)
    for(let i=0;i<16;i++)w.body.wood.tri(olive,f.pos(0,h,-.127),p(i/8-1,0,-.127),p((i+1)/8-1,0,-.127))
    mould(w.trim.wood,olive,p,[[0,-.162],[0,-.063],[.067,-.056],[.075,-.119]])
  }else{
    fill(w,f,-r,r,top)
    glass(w.body.panes,0x584b3e,3924,f.pos(-r,h,-.144),f.pos(-r,top,-.144),f.pos(r,top,-.144),f.pos(r,h,-.144),fanlight)
    for(let i=-1;i<=1;i++)w.trim.wood.box(olive,f,i*.394,(h+top)*.5,-.047,.031,top-h,.048)
    w.trim.wood.box(olive,f,0,top-.041,-.052,2*r,.086,.073)
  }
  doorLeaves(w,f,0,-.209,low,h-low,r,garage?0x676851:olive)
  w.body.wood.box(lead,f,0,h*.5,rear,2*r,h,.064)
  for(const s of sides)w.trim.wood.box(olive,f,s*(r-.028),(top+low)*.5,-.052,.069,top-low,.089)
  w.trim.wood.box(olive,f,0,h,-.057,r*2,.104,.091)
  w.body.stone.box(base,f,0,.187,-.019,1.744,.372,.472)
  w.body.stone.box(granite,f,0,.095,.361,1.93,.19,.433)
}

// The two round-headed openings faced the church. Schottman's four
// painted lights on the long side are blind, even where the cantor's
// otherwise matching lodging on the far side of the drive has glass.
function stores(w:Chapel,f:Frame){
  const {body,trim,fine}=w
  const half=northHouse.width*.5,r=1.173,h=2.437,d=1.642,count=18
  fill(w,f,-half,-d-r,0)
  fill(w,f,-d+r,d-r,0)
  fill(w,f,d+r,half,0)
  for(const s of sides){
    const x=s*d,a=pointed(f,x,h,r,.437),c=0x6a4835
    archTop(body.get('straw'),stone,a,0,eaves)
    mould(trim.wood,0x51392b,a,[[.016,-.239],[.016,-.045],[-.062,-.037],[-.073,-.147]])
    body.wood.box(iron,f,x,h*.5,-.261,2*r,h,.071)
    for(let i=0;i<16;i++)body.wood.tri(iron,f.pos(x,h,-.232),a(i/8-1,0,-.232),a((i+1)/8-1,0,-.232))
    const dx=2*r/count
    for(let j=0;j<count;j++){
      const dz=(j+.5)*dx-r,high=h+.429*Math.sqrt(1-(dz/r)**2)
      const tone=j%5===1?0x66412f:j%4===2?0x815b42:c
      trim.wood.box(tone,f,x+dz,.052+high*.5,-.14,dx-.006,high,.092)
    }
    for(const sign of sides){
      trim.wood.box(0x533926,f,x+sign*(r-.044),h*.5,-.067,.095,h,.132)
      for(const y of [.511,2.079]){
        trim.iron.box(iron,f,x+sign*(r-.434),y,-.068,.836,.062,.047)
        trim.iron.box(lead,f,x+sign*(r-.067),y,-.031,.066,.235,.056)
        const u=x+sign*(r-.874)
        for(let i=-1;i<=1;i+=2)rod(fine.iron,iron,f.pos(u,y+i*.084,-.057),f.pos(u+i*.094,y,-.057),.027,5)
        for(const z of [.468,.871])rod(fine.iron,lead,f.pos(x+sign*z,y,-.057),f.pos(x+sign*z,y,-.007),.021,5)
      }
    }
    trim.wood.box(0x573b29,f,x,1.441,-.077,.059,2.784,.053)
    trim.iron.box(iron,f,x-.128,1.321,-.074,.146,.208,.062)
    outline(fine.iron,lead,f,x-.128,1.243,-.017,.072,.089,.017,13)
    body.stone.box(grey,f,x,.039,-.055,2*r+.095,.078,.469)
  }
}

function cottage(w:Chapel,garage:boolean){
  const {x,n,width,depth}=garage?northHouse:cantorHouse
  const a=width*.5,b=depth*.5,s=garage?1:-1
  const towards=side(x+s*a,n,0,-s),away=side(x-s*a,n,0,s)
  const garden=side(x,n-b,-1,0),street=side(x,n+b,1,0)
  const p=pitched(w.body,[pt(x+a,n+b),pt(x+a,n-b),pt(x-a,n-b),pt(x-a,n+b)],eaves,garage?4.128:4.24,roof,.452)
  if(!garage)p(.544,0xc0ad8e,.871)
  for(const [f,d] of [[towards,b],[away,b],[garden,a],[street,a]] as const){
    cornice(w.body,shifted(f,-d,0),d*2,eaves,face)
    if(!garage||f!==garden){
      w.body.stone.box(granite,f,0,.195,-.121,d*2,.399,.348)
      w.trim.stone.box(base,f,0,.367,-.115,d*2,.093,.341)
    }
  }
  dormer(w.body,towards,0,eaves+.433,-.889,garage?3921:4574,false,roof)
  if(garage){
    stores(w,garden)
    dormer(w.body,garden,0,eaves+.433,-.889,3965,false,roof)
    fill(w,street,-a,a)
  }else{
    for(const f of [garden,street]){
      fill(w,f,-a,a)
      dormer(w.body,f,0,eaves+.433,-.879,f===garden?4452:4103,true,roof)
    }
  }
  // All four sides of the house had a hipped roof. The doors and
  // window bays on the two long faces follow the original elevations.
  for(const f of [towards,away]){
    if(garage&&f===away){
      fill(w,f,-b,b)
      continue
    }
    let edge=-b
    for(let j=-2;j<=2;j++){
      const x=j*1.939,r=j===0?.738:.616
      fill(w,f,edge,x-r)
      edge=x+r
      if(j===0){
        door(w,f,garage)
        continue
      }
      const y=1.067
      fill(w,f,x-r,edge,.343,y)
      fill(w,f,x-r,edge,top)
      if(garage){
        w.body.get('straw').box(0xaa956e,f,x,(top+y)*.5,-.197,r*2,top-y,.093)
        w.body.stone.box(base,f,x,y-.057,.009,r*2+.114,.114,.221)
      }else{
        sash(w.body,w.trim,f,{x,width:r*2,y,h:top-y,id:(f===towards?2934:9371)+j,frame:cream,small:false})
      }
    }
    fill(w,f,edge,b)
  }
  if(garage){
    const f=towards,u=-4.709
    const a=pointed(f,u,.154,.362,.334)
    for(let j=0;j<12;j++)w.body.wood.tri(0x251e19,f.pos(u,.001,.079),a(j/6-1,0,.079),a((j+1)/6-1,0,.079))
    mould(w.trim.stone,base,a,[[.142,.022],[.127,.106],[0,.111],[0,.043]])
    for(let i=-2;i<=2;i++)w.trim.iron.box(lead,f,u+i*.102,.222,.098,.024,.423,.034)
    for(const s of sides)w.body.stone.box(grey,f,u+.417*s,.067,.412,.101,.134,.817)
  }
  w.body.wood.box(iron,axis,x,eaves-.201,n,width-.312,.407,depth-.313)
}

export function keepers(w:Chapel){
  cottage(w,true)
  cottage(w,false)
}

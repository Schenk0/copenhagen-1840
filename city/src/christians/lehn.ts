import {type Group} from 'three'
import {resident} from '../crowd'
import {type Frame} from '../geometry'
import {Chapel,cream,gable,iron} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {leaf} from '../latin/openings'
import {cornice,sash,shifted,sides,wall} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {house} from '../nytorv/houses'
import {breakAt} from '../nytorv/lights'
import {dormer,pitched} from '../pitched'
import {stand} from '../placement'
import {beam} from '../timbers'
import {runoff} from '../traffic'
import {buildWing,front} from '../wing'
import {lehnGarden} from './lehnGarden'
import {gazebo,rear,service,streetHouse} from './lehnPlan'
import {granite,pale,sandstone} from './lights'
import {axis,pt,route,side} from './site'

const tile=0x9b5438,ochre=0xd4aa6b,shade=0xc59961,frame=0x574437,teak=0x57402b
const tar=0x42352b,honey=0xdab879
function panes(w:Chapel,f:Frame,u:number,low:number,high:number,span:number,paint:number){
  const y=(low+high)*.5
  w.trim.wood.box(paint,f,u,y,-.101,span,.058,.052)
  for(const s of sides)w.fine.wood.box(paint,f,u+s*span*.248,y,-.103,.026,high-low,.033)
  for(const k of [1,3,5])w.fine.wood.box(paint,f,u,low+(high-low)*k/6,-.099,span,.021,.029)
}

function townHouse(w:Chapel){
  const high=10.172
  const {f,l,line}=house(w,streetHouse,{
    id:55,bays:9,high,shade:0xd9b47d,sash:0xe9dbb9,paint:0x35473d,edge:0xe3cc9d,
    rows:[[2.24,5.117],[6.184,8.993]],cellar:1.817,basementDoor:7,
    gate:{spring:3.023,rise:.938,paint:0x374337},surround:()=>true,
    roof:{tile,rise:6.317,hip:.027,stacks:[.153,.793]},
  })
  for(const [i,{x,w:span}] of line.entries()){
    if(i>1)panes(w,f,x,2.24,5.117,span,pale)
    panes(w,f,x,6.184,8.993,span,pale)
  }
  const g=shifted(f,l*.5,.014),a=l/6,h=high+2.641,p=g.pos
  const openings=[-2.156,0,2.156].map(x=>({x,w:1.253}))
  breakAt(w,g,-a,a,high+.409,h-.349,openings,ochre)
  for(const [i,{x,w:span}] of openings.entries()){
    sash(w.body,w.trim,g,{x,width:span,y:high+.409,h:h-high-.758,frame:pale,id:459+i,trim:cream})
    panes(w,g,x,high+.409,h-.349,span,pale)
  }
  for(const [lo,hi] of [[high,high+.409],[h-.349,h]])wall(w.body.get('render'),ochre,g,-a,a,lo,hi)
  gable(w.body,g,0,h,.067,a,2.437,0xe1cca4,.981)
  for(const s of sides){
    const u=s*a
    w.body.get('straw').tri(shade,p(u,high,0),p(u,h,0),p(u,h,-3.36))
    w.body.roof.quad(tile,p(u,h+.106,.037),p(0,h+2.576,.037),p(0,h+2.576,-5.983),p(u,h+.106,-5.983),2.01,2.911)
    w.trim.stone.box(cream,g,u,h-1.153,.073,.207,2.29,.164)
  }
  dress(f)('oil',4.397,3.124,.077)
  lettering(w.fine.iron,iron,f,2.356,4.561,.173,'55',.224,.517)
}

const first=21.59,last=53.052,low=106.117,back=112.092,len=last-first
const wing=side(last,low,-1,0),step=len/17
function stair(w:Chapel,x:number){
  const p=wing.pos
  w.body.stone.box(granite,wing,x,.871,.627,2.073,1.776,1.291)
  w.body.stone.box(sandstone,wing,x,1.771,.653,2.161,.163,1.397)
  for(const s of sides){
    for(let i=0;i<10;i++){
      const u=x+s*(1.231+i*.252),h=1.849-(i+1)*.168
      w.body.stone.box(granite,wing,u,h*.5,.661,.252,h,1.234)
      w.trim.stone.box(sandstone,wing,u,h-.038,.664,.278,.078,1.261)
      if(i%2===0)rod(w.trim.iron,iron,p(u,h,1.221),p(u,h+.852,1.221),.019,5)
    }
    rod(w.trim.iron,iron,p(x+s*1.04,2.733,1.221),p(x+s*3.624,.991,1.221),.031)
    rod(w.trim.iron,iron,p(x+s*3.624,.991,1.221),p(x+s*3.624,.137,1.221),.023)
  }
  rod(w.trim.iron,iron,p(x-1.051,2.733,1.221),p(x+1.051,2.733,1.221),.031)
  for(let i=-4;i<=4;i++)rod(w.trim.iron,iron,p(x+i*.231,1.818,1.221),p(x+i*.231,2.728,1.221),.016)
}
function timberWing(w:Chapel){
  const {body,trim}=w
  const face=wing,p=face.pos,y=8.639,m=body.get('render'),doorway=10
  const pitch=(i:number)=>(i+.5)*step
  const windows=[0,1,2,4,5,7,9,10,12,13,15,16]
  const levels=[[2.154,4.783],[5.562,7.963]]
  wall(m,honey,face,0,len,1.687,2.154)
  wall(m,honey,face,0,len,4.783,5.562)
  wall(m,honey,face,0,len,7.963,y)
  body.stone.box(0x9b8a71,face,len*.5,.846,-.059,len,1.702,.177)
  for(const [j,[lo,hi]] of levels.entries()){
    const points=windows.map(v=>({x:pitch(v),w:1.536}))
    breakAt(w,face,0,len,lo,hi,points,honey)
    for(const [i,{x,w:span}] of points.entries()){
      if(!j&&windows[i]===doorway){
        body.wood.box(tar,face,x,3.387,-.132,1.617,3.093,.131)
        leaf(w,face,x,.067,1.849,1.374,2.491,0x806444,3)
        body.wood.box(tar,face,x,4.573,-.087,1.56,.459,.093)
        for(const s of sides)for(const d of sides)
          rod(trim.wood,frame,p(x+s*.351+d*.344,4.377,.031),p(x+s*.351-d*.344,4.781,.031),.018,5)
        body.get('crownGlass').box(0xbcc9c1,face,x,4.58,-.019,1.437,.427,.051)
        dress(face)('latch',x-.457,2.938,.191)
        stair(w,x)
        continue
      }
      sash(body,trim,face,{x,width:span,y:lo,h:hi-lo,frame,id:364+i+j*19,small:true})
      panes(w,face,x,lo,hi,span,frame)
      if(!j&&i%2===0&&windows[i]>3){
        body.wood.box(tar,face,x,.841,.051,1.292,.684,.076)
        for(let k=-3;k<=3;k++)trim.iron.box(iron,face,x+k*.159,.841,.109,.029,.677,.053)
        for(const s of sides)trim.stone.box(sandstone,face,x,.841+s*.363,.107,1.386,.079,.13)
      }
    }
  }
  for(let i=0;i<=17;i++){
    const u=i*step
    body.wood.box(tar,face,u,5.107,.023,.127,7.031,.134)
    beam(trim.wood,frame,p(u,8.083,.076),p(u,8.528,.409),.097,.101)
    if(i===17||windows.includes(i))continue
    for(const h of [2.148,3.433,4.769,5.557,6.764,7.974])body.wood.box(teak,face,pitch(i),h,.022,step,.078,.115)
    trim.wood.box(teak,face,pitch(i),5.113,.011,.078,6.828,.076)
  }
  for(const h of [1.764,5.09,5.336,8.292])body.wood.box(tar,face,len*.5,h,.069,len,.138,.119)
  cornice(body,face,len,y,cream)
  for(const x of [pitch(6),pitch(14)])rod(trim.iron,0x635947,p(x,.217,.223),p(x,8.629,.222),.063)
  const d=back-low,mid=-d*.5
  wall(body.get('render'),shade,side(first,back,1,0),0,len,0,y)
  for(const s of sides){
    const n=s>0?0:-d,bend=n-s*1.113
    body.roof.quad(tile,p(0,y,n+s*.212),p(0,y+2.623,bend),p(len,y+2.623,bend),p(len,y,n+s*.212),1.498,15.287)
    body.roof.quad(tile,p(0,y+2.623,bend),p(0,y+3.625,mid),p(len,y+3.625,mid),p(len,y+2.623,bend),1.038,15.287)
    const u=s>0?0:len
    const a=side(s>0?last:first,s>0?back:low,0,-s)
    front(w,a,d,y,{family:'render',colour:honey,bays:3,cellar:true,rows:[[2.154,4.783],[5.562,7.963]],sash:teak},459)
    for(const edge of [0,-d]){
      const b=edge===0?-1.113:edge+1.113
      body.get('straw').quad(shade,p(u,y,edge),p(u,y+2.623,b),p(u,y+3.625,mid),p(u,y,mid))
    }
  }
  for(const u of [1.72,7.618,13.963,20.217,26.137])dormer(body,face,u,y,-.167,179+Math.floor(u),true,tile)
  for(const u of [4.146,16.477,25.974]){
    body.get('straw').box(0xc0a37c,face,u,y+3.424,mid,.679,3.136,.729)
    body.stone.box(sandstone,face,u,y+5.044,mid,.793,.147,.808)
  }
}

function summerhouse(w:Chapel){
  const {left:a,right:b,low,high}=gazebo
  const h=5.695
  for(const [f,l] of [[side(a,low,0,1),high-low],[side(b,low,-1,0),b-a],[side(b,high,0,-1),high-low]] as const){
    const width=l>6?1.748:1.463
    const {body,trim}=w
    const xs=[l*.25,l*.75]
    front(w,f,l,h,{family:'render',bays:2,rows:[[2.073,4.947]],colour:ochre,sash:frame,cap:cream,cellar:true,centres:xs},612)
    for(const u of xs){
      panes(w,f,u,2.073,4.947,1.384,frame)
      const span=width*.5+.203
      for(const s of sides){
        const x=u+span*s
        trim.stone.box(shade,f,x,3.473,.056,.117,3.419,.128)
        trim.stone.box(0xe4c18c,f,x+s*.078,3.533,.09,.037,2.779,.082)
        for(const j of sides)trim.stone.box(ochre,f,x+s*.076,3.53+j*1.459,.078,.274,.197,.183)
      }
      trim.stone.box(ochre,f,u,5.121,.078,span*2+.243,.139,.191)
    }
    for(const u of [.097,l/2,l-.097]){
      body.stone.box(ochre,f,u,h*.5,.047,.294,h,.175)
      trim.stone.box(sandstone,f,u,1.842,.117,.361,.114,.217)
    }
    course(body.stone,cream,f,-.061,l+.061,h-.129,[[0,.003],[0,.211],[.123,.351],[.193,.363],[.199,-.081]])
    dormer(body,f,l/2,h,-.384,617,true,tile)
  }
  pitched(w.body,[pt(a,low),pt(b,low),pt(b,high),pt(a,high)],h+.123,3.215,tile,.497)
  const g=side(a,low+.861,0,1)
  w.body.wood.box(tar,g,0,.487,1.023,1.478,.988,1.966)
  for(const s of sides){
    const p=g.pos,u=.713*s
    w.body.wood.tri(tar,p(u,.841,.009),p(u,1.669,.009),p(u,.827,2.017))
    beam(w.trim.wood,teak,p(u*.51,1.641,.011),p(u*.51,.865,2.037),.728,.097)
  }
}

function sheds(w:Chapel){
  for(const [i,wing] of service.entries())buildWing(w,wing,{
    front:{family:i?'straw':'render',colour:i?0xb49571:0xb38b61,bays:6,rows:i?[[.884,2.769],[3.893,5.659]]:[[.891,2.653]],
      door:[1,4],shutter:[0,2,3],wood:tar,sash:cream},
    roof:{high:i?6.433:3.664,rise:i?3.138:2.027,tile:i?0x614d43:tile,hip:.109,stacks:[.581]},
  },826+i*67)
  const face={family:'render' as const,colour:0xc2a06c,bays:11,rows:[[1.27,3.217],[4.811,6.593]] as [number,number][],sash:cream}
  buildWing(w,rear,{front:face,back:{...face,colour:0xbfa476,shutter:[1,3,8],door:[0,9]},
    entry:{spring:2.679,rise:.742,colour:tar},roof:{tile,rise:4.361,high:7.551,hip:.076,stacks:[.115,.362,.728],
    dormers:[3.513,8.784,15.674,21.697]}},1627)
  const set=stand(axis)
  set('waterPail',31.027,96.713,.12)
  set('cask',41.326,96.111,.128)
  set('case',42.395,96.368,.193)
  set('sack',42.911,96.574,.426)
  set('ladder',24.873,105.449,.081,.88)
  set('tub',26.193,105.112,-.221,.957)
  runoff(route([39.93,105.989],[39.317,103.627],[37.616,102.543],[33.48,101.727]))
  const first=pt(35.487,102.931),other=pt(36.233,102.074)
  resident(first,Math.atan2(other[0]-first[0],other[1]-first[1]),9,'talk')
  resident(other,Math.atan2(first[0]-other[0],first[1]-other[1]),10,'watch')
}

export function lehnHouse(group:Group){
  const w=new Chapel()
  townHouse(w)
  timberWing(w)
  summerhouse(w)
  sheds(w)
  lehnGarden(w)
  const c=pt(41.211,95.736)
  w.body.finish(group,'Abraham Lehns Gaard',c,261)
  w.trim.finish(group,'Abraham Lehns Gaard · bindingsværk',c,126)
  w.fine.finish(group,'Abraham Lehns Gaard · ruder',c,82)
}

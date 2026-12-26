import {prop} from '../world'
import {type Wing} from '../courts'
import {type Frame,dist,along} from '../geometry'
import {mansard} from '../mansard'
import {shifted} from '../mason'
import {course,raised} from '../moulding'
import {dress} from '../models'
import {pilaster} from '../order'
import {pediment} from '../palace/masonry'
import {dial} from '../spirit/tower'
import {type Chapel} from '../latin/craft'
import {buildWing,front,type Exterior,type YardWork} from '../wing'
import {mansions,outbuildings,wards,walls,screens,benches} from './courts'
import {axis,colours,face,rectangle,signs,sidesOf,span} from './site'

const {chalk,stone,wood,lead}=colours

function mansionRoof(w:YardWork,h:Wing,high:number,rise:number,tile:number,
   spec:Exterior,id:number){
  const [a,b,c,d]=h.p
  const side=dist(b,c),length=dist(a,b)
  for(const [i,{f,w:l}] of sidesOf(h.p).entries()){
    const design=i%2?{...spec,bays:4}:i===2?{...spec,door:[Math.floor(spec.bays*.5)]}:spec
    front(w,f,l,high,design,id+i*23)
  }
  const bays=length>26?[4.521,length*.5,length-4.521]:[3.786,length-3.786]
  mansard(w.body,w.trim,[b,c,d,a],high,rise,tile,
    [[side*.5],bays,[side*.5],bays],length>26?[.151,.497,.821]:[.213,.819],false)
}

function frontispiece(w:YardWork,f:Frame,width:number,high:number,spread:number,royal:boolean){
  const b=w.body.stone,here=dress(f)
  b.box(stone,f,width*.5,high-.275,.317,spread+.34,.68,.893)
  const left=(width-spread)*.5
  const span=spread/3
  for(let i=0;i<4;i++)pilaster(w.body,w.trim,f,left+span*i,1.641,high-.559,chalk)
  pediment(w,f,width*.5,high,spread+.464,1.984,1.081,chalk)
  here(royal?'giltCrown':'shellKey',width*.5,high+.352,.186,0,1.03)
  for(const s of signs)here('festoon',width/2+s*2.114,high+.389,.162,0,[.812,.968,1.099])
}

function office(w:YardWork,b:Wing,id:number,service=false){
  const width=span(b),bays=Math.round(width/(service?3.041:3.296))
  const spec:Exterior={family:'render',colour:service?0xc6a780:0xd9c298,sash:0xdedbc8,wood,
    bays,rows:service?[[1.026,3.376]]:[[1.377,3.706],[5.26,7.356]],door:[1,bays-2],
    shutter:service?[2,bays-3]:[0],surrounds:!service}
  const gap=b.gate?{spring:3.658,rise:.554,colour:wood}:undefined
  buildWing(w,b,{front:spec,back:{...spec,door:[0,bays-1],shutter:[]},
    end:{...spec,bays:3,door:[1]},otherEnd:{...spec,bays:3,door:[]},entry:gap,
    roof:{high:service?4.659:8.362,rise:3.781,tile:id%3?0x8e4a35:lead,hip:.168,
      dormers:[.318*width,.79*width],stacks:[.281,.642]}},id)
}

export function pairedHouses(w:YardWork,h:typeof mansions[number]){
  const colour=h.s>0?0xe0d4bd:0xc9ae84
  const spec:Exterior={family:'render',colour,sash:0xdad7c3,wood,cellar:true,
    bays:5,rows:[[1.953,4.433],[6.396,9.52],[11.501,13.416]],surrounds:true}
  for(const [i,b] of [h.middle,...h.ends].entries()){
    const f=face(b),length=span(b),high=i?14.588:15.265
    mansionRoof(w,b,high,5.842,lead,spec,17*i+h.s+189)
    const cap=w.body.stone,put=dress(f)
    for(const y of [5.219,10.367])course(cap,chalk,f,0,length,y,[[0,-.013],[0,.167],[.139,.237],[.234,.32],[.312,.317],[.313,-.033]])
    for(let j=0;j<5;j++){
      const x=length*(j+.5)/5
      raised(cap,stone,f,x,10.892,.015,1.803,.598,.096,.073)
      raised(cap,colour,f,x,10.892,.114,1.63,.449,.076,.059)
      put('festoon',x,5.526,.134,0,[.513,.846,.918])
    }
    if(!i)frontispiece(w,f,length,high,length*.602,false)
    for(const s of signs){
      const x=length*.5+s*(length*.5-.449)
      cap.box(chalk,f,x,9.953,.107,.727,8.981,.255)
      for(let j=0;j<9;j++)cap.box(stone,f,x,1.745+.384*j,.134,j%2?.62:.813,.346,.221)
    }
  }
  for(const [i,b] of h.gates.entries()){
    const length=span(b)
    const bay:Exterior={family:'render',colour,bays:3,cellar:true,surrounds:true,
      rows:[[2.14,4.461],[6.268,9.257]],wood}
    buildWing(w,b,{front:bay,back:bay,entry:{spring:4.031,rise:.613,colour:wood},
      roof:{high:10.259,rise:3.231,tile:lead,hip:.136,dormers:[length*.5]}},122+23*i)
    const put=dress(face(b))
    put('shellKey',length*.5,4.949,.197,0,.933)
    for(const s of signs)put('urn',length*.5+s*(length*.5-.498),10.267,.121,0,1.62)
  }
  for(const [i,b] of [h.returnWing,h.coach,h.lodge,...h.ranges].entries())
    office(w,b,135+i*31+h.s)
  for(const [a,b] of h.walls)w.body.get('whitewash').box(colour,along(a,b),dist(a,b)/2,1.356,0,dist(a,b),2.75,.243)
}

function bars(w:YardWork,f:Frame,l:number){
  const n=Math.ceil(l/.182)
  for(let i=0;i<n;i++){
    const x=(i+.5)*l/n
    w.body.iron.box(0x443f36,f,x,1.626,0,.039,2.617,.039)
    w.trim.iron.post(0x68614e,f.point(x,0),2.913,3.106,.054,.005,5)
  }
  w.body.stone.box(stone,f,l/2,.154,0,l,.398,.487)
  for(const y of [.563,2.46,2.712])w.body.iron.box(0x352e27,f,l/2,y,0,l,.076,.087)
  for(const x of [0,l]){
    w.body.stone.box(stone,f,x,1.635,0,.712,3.304,.709)
    w.body.stone.box(chalk,f,x,3.214,0,.843,.234,.816)
    dress(f)('urn',x,3.351,0,0,1.297)
  }
}

function clock(w:Chapel,f:Frame,x:number,high:number){
  const board=shifted(f,x,.052)
  const plank=w.body.wood
  const copper=0x51605b
  plank.box(0xc9bd9e,board,0,high+1.231,-1.301,3.827,3.012,2.946)
  pediment(w,board,0,high+2.606,4.121,1.166,2.846,chalk)
  dial(w,board,0,high+1.39,.249,.939)
  const y=high+4.945
  for(const s of signs)for(const t of signs)plank.post(copper,board.point(s*.757,-1.549+t*.587),y-2,y+.46,.121,.113,8)
  const p=board.point(0,-1.549)
  plank.post(copper,p,y+.39,y+.657,1.421,1.239,8)
  plank.post(copper,p,y+.657,y+1.468,1.239,.493,8)
  plank.post(copper,p,y+1.468,y+2.459,.493,.137,8)
  plank.post(0xb78d42,p,y+2.456,y+2.817,.242,.067,8)
  w.body.iron.post(0x897146,p,y-1.189,y-.683,.493,.341,12)
  w.body.iron.post(0x897146,p,y-.694,y-.367,.341,.164,12)
  w.body.iron.post(0x716548,p,y-.38,y+.41,.086,.086,8)
}

export function hospital(w:Chapel){
  const ward:Exterior={family:'render',colour:0xd9bf97,sash:0xded8c8,cap:chalk,
    bays:9,rows:[[1.056,4.048]],surrounds:true,wood:0x5b6254}
  for(const {lodges,main,side,s,lower} of wards){
    for(const [i,h] of lodges.entries()){
      const high=10.835,id=137+i*17+s
      mansionRoof(w,h,high,5.849,0x535254,{...ward,rows:[[2.044,5.089],[6.717,9.824]],cellar:true},id)
      const length=span(h)
      frontispiece(w,face(h),length,high,length/3,false)
      const f=face(h)
      for(const x of [.43,length-.43])pilaster(w.body,w.trim,f,x,1.704,10.35,chalk)
    }
    const p:Exterior={...ward,bays:7,rows:[[.972,3.668],[5.439,8.924]],colour:0xe1cfac}
    buildWing(w,main,{front:p,back:p,entry:{spring:3.377,rise:.478,colour:0x456053},
      roof:{high:9.947,rise:5.688,tile:lead,stacks:[.187,.438,.703],dormers:[4.416,19.442]}},183+s)
    const f=face(main),l=span(main),inside=along(main.p[2],main.p[3])
    pediment(w,f,l*.5,9.93,l*3/7,2.26,2.461,chalk)
    dress(f)('giltCrown',l*.5,10.287,.193,0,1.095)
    for(const d of signs){
      dress(f)('festoon',l*.5+1.734*d,10.021,.116,0,.838)
      pilaster(w.body,w.trim,f,l*.5+d*l*1.5/7,.239,9.487,chalk)
    }
    if(s<0)clock(w,inside,l*.5,9.95)
    for(const [i,b] of [side,...lower].entries()){
      if(b===side&&s>0)continue
      const length=span(b),bays=i?9:25
      const yard={...ward,bays,door:i?[2,6]:[3,12,21],shutter:i?[0,7]:[1,6,9,13,16,19,23]}
      buildWing(w,b,{front:{...ward,bays},back:yard,end:{...ward,bays:4},otherEnd:{...ward,bays:4},
        roof:{high:5.238,rise:4.378,tile:0x925038,hip:.41,
          stacks:i?[.231,.751]:[.064,.286,.442,.695,.932],
          dormers:Array.from({length:i?2:6},(_,j)=>(j+.5)*length/(i?2:6))}},i*243+s+76)
    }
  }
  for(const [i,[a,b]] of screens.entries()){
    const f=along(a,b),l=dist(a,b)
    if(i%3===0)bars(w,f,l)
    if(i%3===1){
      w.body.get('whitewash').box(0xdac29d,f,l*.5,1.923,0,l,3.917,.312)
      w.body.stone.box(stone,f,l*.5,3.897,0,l,.187,.454)
    }
  }
  for(const [x,z] of walls){
    const l=dist(x,z),f=along(x,z)
    w.body.get('whitewash').box(0xceb997,f,l/2,1.427,0,l,2.884,.284)
    w.body.stone.box(chalk,f,l/2,2.881,0,l,.164,.411)
  }
  for(const {x,n,s} of benches){
    prop(rectangle(axis,x,n,.623,2.311))
    for(const d of signs){
      w.body.wood.box(wood,axis,x+d*.141,.503,n,.275,.073,2.311)
      w.body.wood.box(wood,axis,x,.269,n+d*.83,.438,.484,.154)
    }
    w.body.wood.box(0x68634a,axis,x+s*.335,.796,n,.104,.418,2.311)
  }
  for(const [i,h] of outbuildings.entries())office(w,h,i+228,true)
}

import type {Group} from 'three'
import type {Range} from '../christianshavn/site'
import {type Frame,random} from '../geometry'
import {archFace,bead,cornice,shifted,sides,wall,type Wall} from '../mason'
import {light} from '../holmen/stonework'
import {casement,winch} from '../nyhavn/storehouse'
import {hoisting} from '../nyhavn/tackle'
import {pierced,recess,type Hole} from '../palace/masonry'
import {Works} from '../rasphus/building'
import {course,rod} from '../moulding'
import {dormer} from '../rasphus/tile'
import {block,hatch,hood,roof,sidesOf,finish,putty,oak,iron} from './joinery'
import {conradi,wilder,skins,broad,kroyer,arcticStores} from './site'

type Warehouse={
  name:string
  site:Range
  bays:number
  lifts:number[]
  heights:number[]
  rise:number
  tile:number
  face:Wall
  paint:number
  doors:number
  large?:boolean
}

function flue(w:Works,g:Frame,o:Hole,tone:number){
  const {x,y,h,w:span}=o
  recess(w.main.stone,g,o,0x7d6854,.231)
  wall(w.main.wood,0x35291f,g,x-span*.5,x+span*.5,y,y+h,-.201)
  for(const s of sides){
    const u=x+s*span*.251
    w.main.wood.box(tone,g,u,y+h*.5,-.137,span*.492,h-.027,.074)
    for(const dy of [.21,.78])w.trim.iron.box(iron,g,x+s*span*.308,y+dy*h,-.09,span*.412,.043,.039)
    w.trim.wood.box(tone,g,x+s*span*.063,y+h*.5,-.088,.054,h-.031,.043)
  }
}

function hoist(w:Works,f:Frame,x:number,def:Warehouse,y:number,operating:boolean){
  const {rise,site,paint,tile,large,doors}=def
  const span=large?3.691:3.076,half=span*.5,cap=y+(large?2.387:1.955),top=cap+half*.888
  const g=shifted(f,x-half,.082)
  const o={x:half,y:y-.035,h:cap-y-.232,w:large?1.662:1.42}
  pierced(w.main.get('render'),g,span,paint,cap,[o],y-.221)
  hatch(w,g,o,doors,operating?.232:0)
  hood(w,g,span,y-.2,cap,top,site.depth*.5*(top-y)/rise+.279,paint,tile)
  for(const s of sides){
    w.main.stone.box(putty,g,half+s*(half-.149),cap-.082,-.077,.508,.149,.521)
    w.main.stone.box(putty,g,half+s*(half-.154),cap+.034,-.077,.679,.094,.582)
  }
  if(operating&&large){
    const gear={body:w.main,trim:w.joinery}
    const n=1.537
    winch(gear,g,half,cap+.141,n)
    hoisting(gear,{f:g,x:half,y:cap-.118,n,land:def.heights.at(-2)!+.098},site===wilder?7.342:27.914)
  }else block(w,g,half,cap+.141,operating?2.69:cap-.819)
}

function gable(w:Works,g:Frame,width:number,def:Warehouse,y:number,closed:boolean){
  const {rise,paint,tile,doors}=def
  const b=w.main.get(def.face),half=width*.5,top=y+rise
  const a=closed?0:.931
  const lo=(x:number)=>top-x*rise/half
  for(const s of sides){
    const p=g.pos,u=half+s*a,r=half+s*(half+.161)
    b.tri(paint,p(u,y,0),p(u,lo(a),0),p(half+s*half,y,0),[u*.37,20+y*.276],[u*.37,20+lo(a)*.276],[(half+s*half)*.37,20+y*.276])
    for(const [h,n,t] of [[-.011,.024,.115],[.115,.037,.086]]){
      rod(w.main.stone,h>0?tile:putty,p(r,y+h,n),p(half,top+h+.098,n),t,5)
    }
  }
  if(closed)return
  b.tri(paint,g.pos(half-a,lo(a),0),g.pos(half,top,0),g.pos(half+a,lo(a),0),[0,21],[.331,22],[.668,21])
  const o={x:a,y:y+.121,w:1.39,h:Math.min(1.944,rise*.433)}
  const f=shifted(g,half-a,0),upper={x:a,y:y+rise*.501,w:.714,h:rise*.127}
  const lit=upper.y+upper.h<lo(a)-.123
  pierced(b,f,2*a,paint,lo(a),lit?[o,upper]:[o],y)
  hatch(w,f,o,doors,0)
  if(lit)flue(w,f,upper,doors)
  block(w,g,half,y+o.h+.548,y+o.h-.61)
}

function hall(parent:Group,def:Warehouse){
  const {site:r,heights,rise,tile,large,paint,doors}=def
  const w=new Works()
  const eave=heights.at(-1)!
  const colonial=r===conradi
  const fen=def.face==='straw'?0xbda280:0xc2b59b
  const rng=random(Math.round(r.face.x*126))
  for(const [side,{f,width,end}] of sidesOf(r).entries()){
    const n=end?(r.depth>16?5:3):def.bays
    const pitch=width/n
    const lifts=end?[]:def.lifts
    const holes:Hole[]=[]
    const work={body:w.main,trim:w.joinery}
    const blocked=(r===broad&&side===0)||(r===skins&&side===2)
    if(!blocked){
      for(const [j,base] of heights.slice(0,-1).entries()){
        const step=heights[j+1]-base
        for(let i=0;i<n;i++){
          const x=pitch*(i+.5),active=lifts.includes(i)
          const draw=rng()
          if(active){
            const o={x,y:base+.098,w:Math.min(j?1.87:2.182,pitch*.586),h:step-.558}
            holes.push(o)
            const receiver=large&&!side&&i===lifts[0]&&j===heights.length-2
            hatch(w,f,o,doors,receiver?.214:draw<(side?.283:.47)?.071+rng()*.581:0)
            if(!j)w.main.stone.box(0x86715e,f,x,.059,.243,o.w+.388,.159,.614)
            continue
          }
          const high=r===wilder,glazed=j===0||draw<.329
          const o={x,y:base+(j?step*.299:.757),w:Math.min(pitch*.595,high?.914:colonial?1.481:1.096),
            h:step*(j?(high?.496:.468):.599)}
          holes.push(o)
          if(!j&&large){
            const rise=colonial?.462:.186
            light(work,f,{...o,rise},25+i+side*17,'gallery')
            bead(w.joinery.stone,fen,archFace(f,x,o.y+o.h-rise,o.w*.5,rise),0,.017,.127,9)
          }else if(glazed)casement(work,f,o,66+i+side*55+j*31,0x6a5947)
          else flue(w,f,o,doors)
          if(high||def.face==='straw'){
            const q=archFace(f,x,o.y+o.h-.066,o.w*.514,.106)
            bead(w.joinery.stone,fen,q,0,-.013,.111,5)
          }
        }
      }
    }
    const tone=colonial?0xb7a990:paint
    pierced(w.main.get(def.face),f,width,tone,colonial?heights[1]:eave,holes)
    if(colonial){
      pierced(w.main.get('render'),f,width,paint,eave,holes,heights[1])
      course(w.main.stone,putty,f,-.067,width+.067,heights[1],[[-.204,-.036],[-.201,.153],[-.082,.166],[-.043,.31],[.068,.313],[.087,-.031]])
      for(let i=0;i<=n;i++){
        if(!end&&i>0&&i<n&&!lifts.some(v=>Math.abs(i-v-.5)<1.001))continue
        const u=Math.max(.174,Math.min(width-.174,i*pitch))
        w.main.stone.box(0xd0c2a9,f,u,(eave+heights[1])*.5,.034,.397,eave-heights[1],.186)
      }
    }
    w.main.stone.box(0x7b6959,f,width*.5,.109,.013,width,.343,.234)
    if(end){
      gable(w,f,width,def,eave,blocked)
      continue
    }
    let left=0
    for(const [j,k] of lifts.entries()){
      const x=pitch*(k+.5),half=large?1.87:1.579
      cornice(w.main,shifted(f,left,0),x-half-left,eave,putty)
      hoist(w,f,x,def,eave,j===0&&side===0)
      left=x+half
    }
    cornice(w.main,shifted(f,left,0),width-left,eave,putty)
    if(r===wilder){
      for(const i of [1,5,8,13]){
        dormer(w,f,pitch*(i+.5),eave+.581,-.741,oak)
      }
    }
    for(const x of [.614,width-.61])if(!blocked){
      rod(w.joinery.iron,0x6c6454,f.pos(x,.463,.209),f.pos(x,eave,.209),.082,7)
      for(let y=.581;y<eave;y+=2.291)w.trim.iron.box(iron,f,x,y,.164,.215,.058,.259)
    }
  }
  roof(w,r,eave,rise,tile)
  finish(parent,w,def.name,r.face.point(r.w*.5,-r.depth*.5))
}

export function warehouses(parent:Group){
  hall(parent,{name:'Wilders Pakhus',site:wilder,bays:16,lifts:[3,11],heights:[.192,3.951,7.176,10.439],
    rise:7.817,tile:0xa35539,face:'straw',paint:0xd9c8a9,doors:0x735640,large:true})
  hall(parent,{name:'Grønlandske Pakhus',site:conradi,bays:23,lifts:[1,6,11,16,21],heights:[.224,3.898,6.592,9.282,12.077],
    rise:6.944,tile:0x995238,face:'stone',paint:0xded1b4,doors:0x725440,large:true})
  hall(parent,{name:'Skindpakhuset',site:skins,bays:7,lifts:[3],heights:[.147,3.499,6.524,9.597,12.668],
    rise:6.317,tile:0x8e4b33,face:'straw',paint:0xc6ac88,doors:0x654130})
  hall(parent,{name:'Det brede Pakhus',site:broad,bays:6,lifts:[],heights:[.194,3.811,6.566,9.541],
    rise:6.932,tile:0x844635,face:'straw',paint:0xba9d76,doors:0x515543})
  hall(parent,{name:'Krøyers Plads',site:kroyer,bays:19,lifts:[3,10,16],heights:[.153,3.141,6.175],
    rise:5.622,tile:0x935039,face:'render',paint:0xc8b293,doors:0x744434})
  hall(parent,{name:'Kanalpakhuset',site:arcticStores[1],bays:8,lifts:[2],heights:[.143,3.519,6.559],
    rise:7.637,tile:0x754337,face:'straw',paint:0xd9c8a5,doors:0x58432f})
}

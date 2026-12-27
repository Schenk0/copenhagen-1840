import {panes} from '../broend/joinery'
import {along} from '../geometry'
import {cornice,sash,sides} from '../mason'
import {raised,rod} from '../moulding'
import {frame,panel} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {bay,bench,mill,yard} from './plan'

const oak=0x875332,blue=0x4c6061,ash=0xb99c75,ivory=0xeedebc
const cream=0xe2c799,lead=0x483e35,brick=0xa46343,white=0xefe3c9
const w=bay*2,t=yard.depth,h=12.139,high=h+2.467,ceiling=3.33
const opening={x:bay,y:0,w:2.021,h:2.872}
const side=along(mill.point(w,0),mill.point(w,-t))

function glazing(work:YardWork){
  const {body,trim}=work,{x,w,h}=opening
  recess(body.get('whitewash'),mill,opening,ivory,.286)
  frame(work,mill,x,.006,w,h,blue)
  for(const s of sides){
    const u=x+s*(w*.5-.036),m=w*.5-.018
    const f=along(mill.point(u,-.161),mill.point(u+.219*s,-1.167))
    body.wood.box(blue,f,m*.5,.556,0,m,1.055,.084)
    panel(work,f,m*.5,.583,.042,m-.181,.798,blue)
    panes(work,f,{x:m*.5,y:1.101,w:m-.094,h:h-1.189},0,blue,2,3)
    trim.iron.box(0xc69b59,f,m-.064,.967,.052,.045,.153,.032)
    for(const z of [.286,2.411])rod(trim.iron,lead,f.pos(0,z-.071,0),f.pos(0,z+.073,0),.02,6)
  }
  body.stone.box(ash,mill,x,.045,-.084,w+.037,.09,.612)
}

export function workshop(work:YardWork){
  const {body,trim}=work
  const back=along(mill.point(w,-t),mill.point(0,-t))
  const end=along(mill.point(0,-t),mill.point(0,0))
  const walling=body.get('straw')
  for(const [i,f] of [mill,side,back,end].entries()){
    const windows:Hole[]=[],lights:Hole[]=[]
    const length=i%2?t:w,n=i%2?4:3
    for(let k=0;k<n;k++){
      const x=length*(k+.5)/n
      const window={x,y:1.117,w:1.033,h:1.632}
      for(const [y,h] of [[4.052,1.609],[6.879,1.643],[9.682,1.683]])
        windows.push({...window,y,h})
      if(i===0){
        if(k!==1)lights.push({...window,w:.861,x:k===0?.688:w-.688})
      }else if(i===1)lights.push(window)
      else windows.push(window)
    }
    const cap=i===2?high:h
    const holes=[...windows,...lights,...(i===0?[opening]:[])]
    pierced(walling,f,length,0xc3ac78,cap,holes)
    for(const [k,o] of windows.entries())sash(body,trim,f,{...o,width:o.w,id:4109+50*i+k,frame:ivory,room:k%6})
    for(const o of lights){
      recess(body.get('whitewash'),f,o,ivory,.263)
      panes(work,f,o,-.13,ivory,2,4)
      body.stone.box(ash,f,o.x,o.y-.053,0,o.w+.156,.116,.417)
    }
    if(i%2){
      walling.tri(0xc3ac78,f.pos(0,h,0),f.pos(i===1?t:0,high,0),f.pos(t,h,0))
      beam(body.wood,oak,f.pos(0,i===1?h:high,.026),f.pos(t,i===1?high:h,.026),.188,.141)
    }else cornice(body,f,length,cap,cream)
    if(i!==0)body.stone.box(0x93806a,f,length*.5,.204,.014,length,.478,.094)
  }
  const p=mill.pos
  body.roof.quad(0x93492e,p(-.24,h-.107,.351),p(-.24,high+.11,-t-.241),p(w+.24,high+.11,-t-.241),p(w+.24,h-.107,.351),w*.48,t*.525)
  rod(body.iron,0x635b51,p(-.211,h-.093,.346),p(w+.211,h-.093,.346),.083,8)
  rod(body.iron,0x635b51,p(.159,.212,.138),p(.159,h-.043,.138),.054,8)
  const flue=body.get('red')
  flue.box(0xb67552,mill,.971,high-.265,-t+1.273,.768,2.636,.803)
  flue.box(0xb67552,mill,.971,high+.871,-t+1.273,.918,.211,.954)
  trim.stone.box(lead,mill,.971,high+1.058,-t+1.273,.433,.026,.612)
  glazing(work)
}

function boiler({body,trim}:YardWork){
  const f=mill,walling=body.get('red')
  walling.box(brick,f,.997,1.088,-t+1.337,1.395,2.157,1.574)
  walling.box(brick,f,.984,2.681,-t+1.142,1.123,1.521,.981)
  for(const [y,h] of [[.511,.467],[1.488,.719]]){
    raised(body.iron,lead,f,1.033,y,-t+2.12,.936,h,.07,.037)
    for(const s of sides)trim.iron.box(0x292a28,f,1.033+.189*s,y,-t+2.196,.365,h-.09,.041)
    trim.iron.box(lead,f,1.142,y,-t+2.267,.213,.041,.045)
  }
  // The collar of brickwork conceals all but the rim of the copper.
  const x=3.734,z=-3.378
  turnings(walling,brick,f,x,z,[[.012,.603],[.912,.592],[.956,.551],[.956,.386]],16)
  turnings(trim.iron,0xc57e45,f,x,z,[[.938,.442],[.996,.45],[1.017,.465],[1.04,.459],[1.029,.412],[.817,.373],[.816,0]],20)
  raised(trim.iron,lead,f,x,.391,z+.538,.415,.303,.094,.038)
  trim.iron.box(0x2d2722,f,x,.396,z+.641,.261,.182,.009)
}

export function castRoom(work:YardWork){
  const {body,trim}=work,plaster=body.get('whitewash')
  const p=mill.pos
  plaster.box(white,mill,bay,ceiling+.091,-t*.5,w-.092,.182,t-.061)
  plaster.box(white,mill,.211,1.65,-(t+1.163)*.5,.206,3.376,t-1.239)
  plaster.box(white,mill,bay,1.656,-t+.146,w-.141,3.356,.167)
  for(const [f,l,holes] of [
    [mill,w,[opening,...[.688,w-.688].map(x=>({x,y:1.117,w:.861,h:1.632}))]],
    [side,t,Array.from({length:4},(_,i)=>({x:t*(i+.5)/4,y:1.117,w:1.033,h:1.632}))]
  ] as const){
    const inner=along(f.point(l,-.262),f.point(0,-.262))
    pierced(plaster,inner,l,white,ceiling,holes.map(o=>({...o,x:l-o.x})))
  }
  body.get('red').quad(0xc58356,p(.052,.031,0),p(.052,.031,-t+.033),p(w-.059,.031,-t+.033),p(w-.059,.031,0),3.7,2.3)
  boiler(work)
  for(const y of [1.01,1.92,2.718]){
    body.wood.box(ash,mill,2.993,y,-t+.393,2.751,.071,.471)
    for(const x of [1.987,4.145])trim.wood.box(oak,mill,x,y-.107,-t+.361,.09,.202,.193)
  }
  // The bench faces the light. Leave both leaves of the door open.
  const top=bench
  for(const s of sides){
    const x=bay+s*.639
    for(const z of [-.118,-.516])body.wood.box(oak,mill,x,top*.5,z,.079,top,.075)
    body.wood.box(ash,mill,x,.279,-.309,.065,.114,.438)
  }
  for(const v of [.244,top-.106])body.wood.box(oak,mill,bay,v,-.288,1.351,.121,.083)
  body.wood.box(ash,mill,bay,top-.031,-.316,1.524,.062,.589)
  for(const x of [bay-.541,bay+.574]){
    turnings(trim.get('whitewash'),white,mill,x,-.348,[[top,.079],[top+.012,.108],[top+.111,.142],[top+.139,.143],[top+.15,.128],[top+.15,.063],[top+.163,.058],[top+.17,0]],12)
  }
}

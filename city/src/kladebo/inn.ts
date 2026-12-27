import {panes} from '../broend/joinery'
import {position} from '../gates/site'
import {along,dist,type Frame} from '../geometry'
import {arch,archFace,bead,cornice,sash,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {frame,leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {a,b,c,d,e,g,h,j,axis,point,width,gate,left,right,depth,door,room} from './plan'

const {PI}=Math
const black=0x3c3934,smoke=0x595449,oak=0x684431,clay=0x9b472f,oxblood=0x722f21
const cream=0xe7d9bc,chalk=0xd6c9a9,sand=0xc6b28a,stone=0x988875
const high=10.812
export const lights=[9.411,12.033,14.587]
export const opening=(x:number)=>({x,w:1.381,y:.847,h:2.182})
const street={x:gate.x,y:-.094,h:gate.top+.094,w:gate.w}
const aft=along(c,d),len=dist(c,d),back=position(aft,point(gate.x,depth))[0]
const rear={...street,x:back}

function drain({body,trim}:YardWork,f:Frame,x:number,h:number){
  const p=f.pos
  rod(body.iron,smoke,p(x,.261,.115),p(x,h-.19,.115),.059,9)
  rod(trim.iron,black,p(x,.305,.115),p(x,.142,.312),.067,8)
  for(let y=.43;y<h;y+=1.749)trim.iron.box(black,f,x,y,.098,.147,.069,.174)
}

function face(work:YardWork,f:Frame,t:number,s:boolean){
  const {body,trim}=work
  const windows:Hole[]=[]
  const hole=s?street:rear
  for(let i=0;i<8;i++){
    const x=(i+.5)*t/8
    for(const [y,h] of [[4.627,2.369],[8.014,2.035]])
      windows.push({x,y,h,w:s?1.364:1.206})
  }
  const first=back+gate.w*.5+.321, bay=(len-.14-first)/6
  for(const x of (s?[1.337,4.031,6.712]:Array.from({length:6},(_,i)=>first+bay*(i+.5))))
    windows.push({x,y:1.133,h:1.942,w:1.266})
  const front=s?lights.map(opening):[]
  const plaster=body.get('render')
  pierced(plaster,f,t,s?0xcdaf7f:0xc9bb9a,4.035,[hole,...windows.slice(16),...front])
  pierced(plaster,f,t,s?0xe0c897:0xd9c699,high,windows.slice(0,16),4.035)
  for(const [i,o] of windows.entries())
    sash(body,trim,f,{...o,width:o.w,id:457+i,frame:s?0xf0e3c9:stone,
      trim:s&&i<16&&i%2===0?cream:undefined,room:o.y<2?i%5:-1})
  for(const o of front){
    recess(body.get('whitewash'),f,o,cream,room.f)
    panes(work,f,o,-.149,0x684e39,4,4)
    frame(work,f,o.x,o.y,o.w,o.h,chalk)
    body.stone.box(cream,f,o.x,o.y-.069,-.01,o.w+.264,.125,.451)
  }
  for(const [lo,hi] of [[0,hole.x-hole.w*.5],[hole.x+hole.w*.5,t]])
    body.stone.box(stone,f,(lo+hi)*.5,.221,.024,hi-lo,.557,.131)
  cornice(body,f,t,high,cream)
  for(const y of s?[4.04,7.618]:[4.04])course(body.stone,s?chalk:sand,f,0,t,y,
    [[-.073,0],[-.074,.119],[-.019,.136],[.011,.218],[.088,.247],[.106,0]])
  if(s){
    for(let i=0;i<8;i++)raised(trim.stone,0xd4ad71,f,t*(i+.5)/8,7.358,.012,1.336,.223,.057,.024)
  }else{
    // The opening sits further from the party wall on the yard side.
    // The ground-floor posts return to the arch on their own grid.
    for(let i=0;i<=8;i++)
      body.wood.box(oak,f,.14+(t-.28)*i/8,(high+4.041)*.5,.034,.139,high-4.041,.123)
    for(const x of [.14,1.938,...Array.from({length:7},(_,i)=>first+bay*i)])
      body.wood.box(oak,f,x,2.241,.034,.139,3.664,.123)
    for(const y of [4.21,7.571,10.4])body.wood.box(oak,f,t*.5,y,.068,t,.187,.123)
  }
  drain(work,f,s?.211:t-.236,high)
}

function surround({body,trim}:YardWork,f:Frame,o:Hole,front:boolean){
  const w=o.w*.5,h=gate.spring,rise=gate.top-h,p=f.pos
  const at=archFace(f,o.x,h,w,rise)
  for(let i=0;i<24;i++){
    const a=at(i*PI/24,0,-.004),b=at((i+1)*PI/24,0,-.004)
    body.stone.quad(chalk,a,b,[b[0],gate.top+.014,b[2]],[a[0],gate.top+.014,a[2]])
  }
  arch(body.stone,front?cream:sand,at,0,front?.28:.204,-.021,.151,15)
  bead(trim.stone,front?chalk:stone,at,.062,.131,.056)
  for(const s of sides){
    const x=o.x+s*(w+.136)
    body.stone.box(stone,f,x,h*.5,.038,.273,h,.182)
    for(let i=0;i<7;i++)
      raised(trim.stone,i<2?stone:front?cream:sand,f,x,h*(i+.5)/7,.097,.276,h/7-.009,.048,.008)
    body.stone.box(chalk,f,x,h,.119,.413,.152,.27)
    if(!front)continue
    body.stone.post(ash,f.point(x-s*.092,.198),-.023,.594,.156,.092,9)
    rod(trim.iron,black,p(x-s*.092,.551,.198),p(x-s*.092,.578,.198),.108,9)
    trim.stone.post(stone,f.point(x-s*.092,.198),.593,.661,.092,.03,10)
  }
  return at
}
const ash=0x827464

function covered(work:YardWork){
  const {body,trim}=work
  const near=surround(work,axis,street,true),far=surround(work,aft,rear,false)
  const lime=body.get('whitewash')
  for(let i=0;i<24;i++){
    const a=i*PI/24,b=(i+1)*PI/24
    lime.quad(0xdac6a0,near(a,0,0),near(b,0,0),far(PI-b,0,0),far(PI-a,0,0),.171,3.8)
  }
  for(const z of [.277,2.657,5.309,7.784,depth-.267])bead(body.wood,oak,near,-.078,-z,.074)
  const side=along(point(left,0),point(left,1))
  const other=along(point(right,depth),point(right,0))
  const o={x:door.d,y:-.094,h:door.top+.094,w:door.w}
  pierced(lime,side,depth,0xd9c6a9,gate.spring,[o])
  recess(body.wood,side,o,oak,left-room.r,true)
  frame(work,side,door.d,.064,door.w,door.top-.064,oxblood)
  const hinge=along(point(room.r,door.d+door.w*.5-.027),point(room.r-1,door.d+door.w*.5-.027))
  leaf(work,hinge,door.w-.048,.092,door.top-.133,0x4c584a)
  wall(lime,0xcab994,other,0,depth,-.058,gate.spring)
  for(const [s,f] of [[-1,side],[1,other]] as const){
    const l=s<0?.125:depth-1.785
    const folded=along(f.point(l,.094),f.point(l+1,.094))
    leaf(work,folded,1.632,.084,3.013,oxblood,false)
    for(const y of [.347,1.541,2.768]){
      trim.iron.box(black,folded,.816,y,.073,1.623,.061,.033)
      for(const x of [.091,.328,1.221,1.519])rod(trim.iron,smoke,folded.pos(x,y,.089),folded.pos(x,y,.107),.014)
    }
    for(const [a,b] of s<0?[[0,2.913],[4.562,depth]]:[[0,depth]]){
      body.wood.box(0x75614b,f,(a+b)*.5,.317,.044,b-a,.742,.101)
      trim.wood.box(oak,f,(a+b)*.5,.691,.057,b-a,.075,.119)
    }
    for(const w of [.17,.728])body.stone.box(ash,axis,gate.x+s*(gate.w*.5-w),.023,-depth*.5,w>.5?.116:.285,.044,depth+.029)
  }
  body.get('graniteSetts').quad(0xc3b19d,axis.pos(left,.018,0),axis.pos(right,.018,0),
    axis.pos(right,.018,-depth),axis.pos(left,.018,-depth),1.291,3.902)
}

function neighbour(work:YardWork){
  const {body,trim}=work
  const y=9.33
  for(const s of sides){
    const [l,r]=s<0?[g,h]:[e,a],f=along(l,r),w=dist(l,r)
    const lights:Hole[]=[]
    for(let i=0;i<7;i++){
      const x=w*(i+.5)/7
      for(const [u,h] of [[1.24,1.57],[3.913,1.971],[6.862,1.824]]){
        if(i===5&&u<2)continue
        lights.push({x,y:u,h,w:1.267})
      }
    }
    pierced(body.get('render'),f,w,s<0?0xc1b48f:0xb79471,y,lights)
    for(const [i,o] of lights.entries())
      sash(body,trim,f,{...o,width:o.w,id:329+i,frame:0xede0c5,room:i%6})
    const x=w*5.5/7
    frame(work,f,x,.13,1.504,2.814,chalk)
    leaf(work,along(f.point(x-.741,.071),f.point(x,.071)),1.485,.084,2.762,0x364a41)
    for(const [l,r] of [[0,x-.804],[x+.804,w]])body.stone.box(stone,f,(l+r)*.5,.292,.034,r-l,.682,.107)
    for(const h of [3.323,6.437])body.wood.box(s<0?oak:sand,f,w*.5,h,.061,w,.138,.162)
    cornice(body,f,w,y,chalk)
    drain(work,f,s<0?w-.169:.195,y)
    if(s<0)continue
    const ridge=y+2.358
    for(const s of sides){
      const x=w*.5+s*2.174
      body.get('render').tri(0xb79471,f.pos(w*.5,y,-.211),f.pos(w*.5,ridge,-.211),f.pos(x,y,-.211))
      beam(body.wood,cream,f.pos(x,y,-.147),f.pos(w*.5,ridge,-.147),.154,.154)
      body.roof.quad(clay,f.pos(x,y,-.071),f.pos(w*.5,ridge,-.071),
        f.pos(w*.5,ridge,-3.611),f.pos(x,y,-3.611),1.313,1.617)
    }
    body.wood.box(0x2d2723,f,w*.5,y+.733,-.143,1.051,1.259,.121)
    for(const s of sides)body.wood.box(oxblood,f,w*.5+.608*s,y+.736,-.052,.269,1.294,.112)
    body.wood.box(oak,f,w*.5,y+1.648,-.276,.146,.148,2.492)
    rod(trim.iron,black,f.pos(w*.5,y+1.571,.715),f.pos(w*.5,y+.958,.715),.023)
    for(const i of [1.5,5.5])dormer(body,f,w*i/7,y,-.346,401+i*2,false,clay)
  }
  const main=along(e,a),rear=along(h,g)
  const stack=pitched(body,[main.point(-.678,0),a,g,rear.point(-.671,0)],y,4.087,clay,.179)
  stack(.416)
}

export function inn(work:YardWork){
  const {body}=work
  face(work,axis,width,true)
  face(work,aft,len,false)
  covered(work)
  neighbour(work)
  for(const [p,q,top] of [[b,c,high],[d,a,high],[h,j,9.33],[j,e,9.33]] as const)
    wall(body.get('render'),0xb8a587,along(p,q),0,dist(p,q),-.089,top,-.013)
  const stack=pitched(body,[a,b,c,d],high,4.637,0x8c4a34,.167)
  for(const q of [.193,.788])stack(q,0xba7a55,.902)
  for(const i of [1.5,3.5,5.5])
    dormer(body,axis,width*i/8,high,-.438,708+i*2,false,clay)
}

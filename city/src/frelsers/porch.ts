import {along,random,type Frame,type P} from '../geometry'
import {shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {line,panel,reveal,surround,type Opening} from '../nikolaj/masonry'
import {outline,sphere} from '../trinity/carving'
import {blue,chalk,granite,type Frelsers} from './fabric'
import {eaves,floor,gate,wall,westFront} from './site'
import {halfRoom,landing,loft,passage,quarter,shaft,stairDoor,stoneRun,transept,vestibule} from './landings'
import {fan,panelled} from './portal'

const lime=0xe0d5bd,base=0xa29785

// A straight barrel rising at the same pitch as the nine steps below it.
function opening(w:Frelsers,g:Frame,edge:number,low:number,top:number,h:Opening,depth:number,dy=0){
  const b=w.room.get('whitewash')
  function side(z:number,first:number,h:Opening){
    const p=line(h)
    panel(b,lime,g,[[-edge,first],[h.x-h.r,first],...p,[h.x+h.r,first],[edge,first],[edge,top],[-edge,top]],z)
    return p
  }
  const front=side(0,low,h)
  const back=side(-depth,low,{...h,spring:h.spring+dy})
  reveal(b,chalk,g,front,0,back,-depth)
  surround(w.room.stone,0xcac1ae,g,h,.018,[[.007,-.124],[.007,.038],[.041,.051],[.072,.048],[.092,.014],[.092,-.041]])
}

function stone(w:Frelsers){
  const {x,r}=stairDoor
  const run=(passage-vestibule)/stoneRun.steps,rise=(landing-floor)/stoneRun.steps
  for(let i=0;i<stoneRun.steps;i++){
    const n=-vestibule-(i+.5)*run,y=floor+(i+.5)*rise
    raised(w.room.stone,i%4===0?0x938a7a:0xa8a092,shaft,x,y-.109,n-run*.5-.013,r*2+.049,.218,run+.041,.017)
    w.room.stone.box(granite,shaft,x,y-.258,n,r*2+.104,.206,run+.069)
  }
  for(const s of sides){
    const u=x+s*(r-.112)
    const rail=(n:number,v:number)=>shaft.pos(u,stoneRun.slope(n)+v,n)
    rod(w.room.wood,0x6a4830,rail(-vestibule,.969),rail(-passage,.969),.041,8)
    for(const n of [-vestibule-.17,-passage+.17]){
      const [x,y,z]=rail(n,.889)
      rod(w.fittings.iron,blue,[x,y-.125,z],[x,y+.078,z],.024)
      rod(w.fittings.iron,blue,[x,y-.122,z],shaft.pos(u+.12*s,y-.122,n),.025)
    }
  }
}

function pavement(w:Frelsers){
  const rng=random(1694),b=w.room.stone
  const colors=[0x938479,0x73685e,0x776b62,0x857669,0x796657,0x625e56,0x928775,0x70695e]
  const pitch=2*vestibule/9
  const w0=2*halfRoom/14
  b.box(0x5a4f44,shaft,0,floor-.144,0,2*halfRoom+.06,.273,2*vestibule+.08)
  for(let i=0;i<14;i++)for(let j=0;j<9;j++){
    const tone=colors[Math.floor(rng()*colors.length)]
    raised(b,tone,shaft,w0*(i-6.5),floor-.051+rng()*.003,pitch*(j-4.5),w0-.003,.098,pitch-.003,.007)
  }
  b.box(0x978672,westFront,0,floor-.063,-.875,gate*2,.128,1.228)
}

function south(w:Frelsers){
  const g=shifted(shaft,0,-vestibule)
  const h={...stairDoor,y:floor-.003,spring:3.183}
  opening(w,g,halfRoom,floor,6.479,h,passage-vestibule,landing-floor)
  stone(w)
  const b=w.room.get('whitewash')
  b.box(lime,shaft,0,6.601,-.5*(passage+vestibule),2*halfRoom,.25,passage-vestibule)
  b.box(lime,shaft,0,11.551,-.5*(passage+halfRoom),2*halfRoom,10.054,passage-halfRoom)
  b.box(lime,shaft,0,6.998,-.5*(vestibule+halfRoom),2*halfRoom,.993,halfRoom-vestibule)
  const f=along(shaft.point(0,-passage),shaft.point(-1,-passage))
  const d={x:-2.756,y:loft,r:.728,spring:loft+1.423}
  opening(w,f,halfRoom,loft,eaves,d,passage-halfRoom)
  w.room.wood.box(0x71533d,shaft,2.756,loft-.149,-.5*(passage+halfRoom),1.506,.296,passage-halfRoom+.068)
  // Door off the second return to the organ loft.
  const enter=shifted(f,2.311,.018),lo=8.064
  panelled(w,enter,0,.633,lo+2.111,.147,lo,0x69523c)
  for(const u of [-.701,.701])w.room.wood.box(0x413526,enter,u,lo+1.072,.104,.138,2.217,.164)
  course(w.room.wood,0x705038,enter,-.843,.843,lo+2.148,[[-.075,0],[-.066,.199],[.044,.21],[.103,.252],[.156,.264],[.157,.01]])
}

function north(w:Frelsers){
  const g=along(shaft.point(0,vestibule),shaft.point(-1,vestibule))
  const h={x:-1.004,r:.862,y:floor,spring:3.423}
  opening(w,g,halfRoom,floor,quarter,h,passage-vestibule)
  panelled(w,g,h.x,h.r,h.spring,-.057,h.y,0x4d483a)
  fan(w,g,h,-.153,8,false)
  const b=w.room.get('whitewash')
  b.box(lime,shaft,0,(eaves+quarter)*.5,passage-.35,halfRoom*2,eaves-quarter,.7)
  b.box(lime,shaft,0,landing-.235,(passage+transept)*.5,halfRoom*2,.467,transept-passage+.01)
}

function back(w:Frelsers){
  const g=along(shaft.point(halfRoom,0),shaft.point(halfRoom,1))
  const h={x:0,r:1.324,y:floor,spring:4.047}
  opening(w,g,transept,floor,eaves,h,wall)
  panelled(w,g,0,h.r,h.spring,-.364,h.y,0x706650)
  fan(w,g,h,-.476,8,false)
  const b=w.room.wood
  for(const u of [-1.259,1.259])b.box(0x6d604d,g,u,2.311,-.238,.131,3.407,.371)
  b.box(0x685842,g,0,h.spring-.049,-.224,2.53,.129,.312)
  b.box(0x77604e,g,0,floor-.093,-wall*.5,2*h.r,.183,wall)
}

function coffers(w:Frelsers){
  const g=along(shaft.point(-1.296,vestibule-.281),shaft.point(-2.516,vestibule-.281))
  for(const [u,a,b] of [[-.519,.327,.651],[.004,.536,.87],[.768,.669,.743]]){
    const f=shifted(g,u,0)
    const z=floor+b
    const t=w.fittings.iron
    w.room.wood.box(0x54382a,f,0,floor+b*.5,0,a,b,.506)
    w.fittings.wood.box(0x493128,f,0,z,0,a+.041,.078,.547)
    for(const s of sides){
      const x=s*(a*.5-.062)
      t.box(0x40382e,f,x,z+.049,0,.056,.028,.556)
      t.box(0x3e382e,f,x,z-b*.446,.265,.058,b+.086,.027)
      for(let j=0;j<6;j++)sphere(t,0x5e5141,f,x,z+.039-j*b*.194,.279,.014,5)
    }
    for(const v of [.081,.381])t.box(0x483f33,f,0,z-v*b,.267,a+.021,.056,.03)
    t.box(blue,f,0,z-.072,.286,.093,.182,.034)
    outline(t,0x564738,f,0,z-.119,.311,.037,.053,.011)
    t.box(0x211c12,f,0,z+.045,.083,.091,.014,.026)
  }
}

export function porch(w:Frelsers){
  pavement(w)
  south(w)
  north(w)
  back(w)
  coffers(w)
  const b=w.room.get('whitewash')
  b.box(lime,shaft,0,quarter-.153,0,halfRoom*2,.284,2*halfRoom)
  b.box(lime,shaft,0,eaves-.084,(transept+halfRoom)*.5,halfRoom*2,.176,transept-halfRoom+.103)
  b.box(lime,shaft,0,eaves-.084,-(transept+halfRoom)*.5,halfRoom*2,.176,transept-halfRoom+.103)
  for(const s of sides){
    const g=along(shaft.point(0,vestibule*s),shaft.point(-s,vestibule*s))
    const profile:P[]=[[-.288,0],[-.234,.053],[-.184,.061],[-.052,.183],[-.053,.218],[.065,.219]]
    course(w.room.stone,chalk,g,-halfRoom,halfRoom,quarter-.284,profile)
    const f=along(shaft.point(halfRoom*s,0),shaft.point(halfRoom*s,s))
    course(w.room.stone,chalk,f,-vestibule,vestibule,quarter-.284,profile)
  }
  for(const [x,n,w0] of [[-2.502,0,2.381],[2.125,0,2.907]]){
    w.room.stone.box(base,shaft,x,floor+.132,vestibule-.036,w0,.297,.078)
  }
}

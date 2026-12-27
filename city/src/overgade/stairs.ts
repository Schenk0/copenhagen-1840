import {along,type Frame} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {recess} from '../palace/masonry'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {knob} from './cabinet'
import {front,gate,length,span} from './plan'

const wine=0x853c2b,red=0xa55235,ochre=0xc28b47,brass=0xe0b15f
const iron=0x373432,ash=0x958471,stone=0xb9a68c,pine=0x445642

export function basement({body,trim}:YardWork,f:Frame,x:number,door:boolean){
  const o=door?{x,y:-.04,w:1.324,h:1.66}:{x,y:.316,w:1.107,h:.811}
  const {w,y,h}=o,p=f.pos
  recess(body.stone,f,o,ash,.234)
  if(door){
    body.wood.box(0x362a23,f,x,y+h*.5,-.232,w,h,.064)
    for(let i=0;i<10;i++)body.wood.box(pine,f,x+(i-4.5)*w/10,y+h*.5,-.194,w/10-.006,h,.045)
    for(const s of sides){
      trim.wood.box(pine,f,x+s*.331,.882,-.166,.567,.914,.046)
      for(const v of [.398,1.341])trim.iron.box(iron,f,x+s*.456,v,-.119,.409,.046,.039)
      trim.stone.box(ash,f,x+s*.638,.122,.177,.125,.301,.516)
    }
    body.stone.box(stone,f,x,1.678,.021,w+.228,.137,.231)
    for(let i=-3;i<=3;i++)trim.iron.box(iron,f,x+i*.163,.071,.213,.042,.052,.429)
    rod(trim.iron,ochre,p(x-.073,1.041,-.174),p(x-.073,1.041,-.073),.042,8)
  }else{
    glass(body.panes,0x514b39,Math.round(x*13),p(x-w/2,y,-.217),p(x-w/2,y+h,-.217),
      p(x+w/2,y+h,-.217),p(x+w/2,y,-.217),mezzanine)
    for(const i of [-2,-1,0,1,2])rod(trim.iron,iron,p(x+i*.196,y,-.068),p(x+i*.196,y+h,-.068),.016,5)
    trim.iron.box(iron,f,x,y+h*.5,-.069,w,.036,.027)
    body.stone.box(ash,f,x,y-.048,-.078,w+.123,.096,.323)
  }
  return o
}

export function entrance({body,trim}:YardWork,f:Frame,x:number){
  const y=1.173,w=1.279,bar=y+2.214,head=4.109,p=f.pos
  const o={x,w,y,h:head-y}
  recess(body.stone,f,o,stone,.266)
  glass(body.panes,0xc0ad8e,Math.round(x*283),p(x-w/2,bar,-.224),p(x-w/2,head,-.224),
    p(x+w/2,head,-.224),p(x+w/2,bar,-.224),mezzanine)
  for(const s of sides){
    const u=x+s*w*.25
    body.wood.box(wine,f,u,y+1.106,-.246,w*.495,2.214,.119)
    for(const [a,b] of [[.348,.453],[1.241,1.097],[1.976,.181]]){
      raised(trim.wood,0x5c2c1f,f,u,y+a,-.187,.463,b,.028,.012)
      raised(trim.wood,red,f,u,y+a,-.16,.403,b-.044,.037,.021)
    }
    trim.wood.box(wine,f,x+s*w*.5,(head+y)*.5,-.098,.091,head-y,.268)
    trim.iron.box(ochre,f,x+s*.081,y+1.056,-.156,.062,.27,.048)
    rod(trim.iron,brass,p(x+s*.081,y+1.096,-.131),p(x+s*.081,y+1.096,-.047),.03,8)
    knob(trim.iron,brass,f,x+s*.082,y+1.096,-.046,.044)
  }
  for(const a of [bar,head])body.wood.box(wine,f,x,a,-.144,w+.046,.11,.214)
  body.wood.box(red,f,x,y+1.106,-.143,.047,2.214,.076)
  // Six granite treads between iron rails, with a deeper top landing.
  for(let i=0;i<6;i++){
    const v=y*(6-i)/6,n=.511+i*.228
    body.stone.box(i%2?0xa38e79:ash,f,x,v*.5,n*.5,1.736,v,n)
    course(trim.stone,stone,f,x-.882,x+.882,v,[[-.072,n-.04],[-.045,n+.016],[-.009,n+.017],[.002,n]])
    if(i===2||i===4)continue
    for(const s of sides){
      const u=x+.79*s
      rod(trim.iron,iron,p(u,v-.03,n-.077),p(u,v+.841,n-.077),.024,7)
      trim.iron.post(iron,f.point(u,n-.077),v,v+.093,.053,.04,8)
    }
  }
  for(const s of sides){
    const u=x+.79*s
    rod(body.iron,iron,p(u,y+.839,0),p(u,y+.839,.434),.036,8)
    rod(body.iron,iron,p(u,y+.839,.434),p(u,y/6+.839,1.574),.036,8)
    knob(trim.iron,ochre,f,u,y/6+.844,1.574,.059)
  }
  return o
}

// The yard opens beside the gable, not through the high ground floor.
export function port({body,trim}:YardWork){
  const f=front,{x,w}=gate
  for(const s of sides){
    const u=x+s*w*.5,l=s<0?length:u,r=s<0?u:span
    body.get('render').box(0xc98955,f,(l+r)*.5,1.624,-.214,r-l,3.319,.428)
    body.stone.box(ash,f,(l+r)*.5,.269,-.186,r-l,.588,.536)
    body.stone.box(0xdac6a0,f,u+s*.156,1.693,-.189,.303,3.407,.584)
    body.stone.box(stone,f,u+s*.151,3.356,-.187,.452,.227,.681)
    const b=along(f.point(u,-.19),f.point(u-s*.112,-1.876))
    body.wood.box(pine,b,.837,1.601,0,1.673,3.107,.097)
    for(const side of sides){
      for(const a of [.094,1.586])trim.wood.box(0x364232,b,a,1.602,side*.071,.136,3.042,.059)
      for(const a of [.164,1.17,2.999])trim.wood.box(0x364232,b,.837,a,side*.076,1.564,.142,.066)
      for(const a of [.443,2.726])trim.iron.box(iron,b,.531,a,side*.071,1.093,.071,.046)
    }
  }
  body.wood.box(pine,f,x,3.431,-.184,span-length,.322,.52)
  course(body.wood,0x614532,f,length,span,3.581,[[-.15,0],[-.091,.127],[-.028,.138],[.029,.281],[.112,.293],[.131,-.511]])
}

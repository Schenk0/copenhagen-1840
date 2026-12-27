import {DoubleSide,MeshStandardMaterial} from 'three'
import {hang} from '../archway'
import {along,Batch,dist,random,type Frame} from '../geometry'
import {straw} from '../gutter'
import {arch,archFace,bead,shifted,sides,wall} from '../mason'
import {paint as canvas} from '../materials'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {print} from '../prints'
import {ring} from '../timbers'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {back,depth,front,gate,inn,left,rear,right,span,step} from './plan'
import {stags} from './relief'

const iron=0x423930,dressed=0xd4c19e,paint=0x425346
export const poetGate={x:span/2,half:1.591,spring:2.913,rise:1.591}
export const yardGate={...gate,x:dist(rear.point(0,0),back(gate.x))}
export const streetDoor:Hole={x:step,w:1.083,y:.504,h:3.492}
export const opening=({x,half,spring,rise}:typeof gate):Hole=>({x,w:half*2,y:-.094,h:spring+rise+.094})

function plaques({trim}:YardWork,hall:Frame,door:number){
  const map=canvas(512,300,g=>{
    g.fillStyle='#283c34'
    g.fillRect(0,0,512,300)
    g.lineWidth=5
    g.fillStyle=g.strokeStyle='#ffdc8a'
    g.font='bold 131px Georgia, serif'
    g.textAlign='center'
    for(const i of [0,1]){
      g.strokeRect(6+256*i,6,244,172)
      g.fillText(String(11+i),128+256*i,134)
    }
    g.strokeRect(6,189,500,105)
    g.lineWidth=2
    g.strokeRect(14,197,484,89)
    g.font='bold 77px Georgia, serif'
    g.fillText('Tre Hjorter',256,266,451)
  })
  const plate=new Batch()
  for(const [f,x,i] of [[front,span/2+2.031,0],[inn,3.713,1]] as const){
    trim.wood.box(iron,f,x,1.959,.034,.269,.198,.077)
    print(plate,f,x,1.959,.075,.264,.19,[i/2,0,(i+1)/2,184/300])
  }
  trim.wood.box(iron,hall,door,2.868,.049,.992,.203,.089)
  print(plate,hall,door,2.868,.097,.987,.197,[0,184/300,1,1])
  plate.mesh(trim.group,new MeshStandardMaterial({map,roughness:.72,side:DoubleSide}),false)
}

// A curved cut in a rectangular gap. The broad stone ring at No. 11
// has a proud keystone. The shallower inn arch carries the three deer.
function portal({body,trim}:YardWork,f:Frame,g:typeof gate,colour:number){
  const {x,half,spring:y,rise}=g
  const at=archFace(f,x,y,half,rise),home=g===poetGate,yard=g===yardGate
  const w=home?.235:yard?.163:.135,d=home?.523:.174
  const rim=home?0xc6b498:yard?0xb6a789:dressed
  for(let i=0;i<27;i++){
    const a=i*Math.PI/27,b=(i+1)*Math.PI/27
    const l=at(a,0,0),r=at(b,0,0),h=y+rise+.004
    body.stone.quad(colour,l,r,[r[0],h,r[2]],[l[0],h,l[2]])
    if(home)body.stone.quad(0xad9b7f,l,r,at(b,0,-d),at(a,0,-d))
  }
  arch(body.stone,rim,at,0,w,-.013,.129,home?15:11,home?0:1)
  bead(trim.stone,rim,at,w-.051,.11,.041)
  bead(trim.stone,0x94856c,at,.036,.105,.018)
  for(const s of sides){
    const u=x+s*(half+w/2)
    body.stone.box(rim,f,u,y*.5,.052,w,y,.126)
    body.stone.box(rim,f,u,y-.044,.091,w+.135,.14,.212)
    trim.stone.box(0x9b896d,f,u,y-.127,.073,w+.046,.034,.174)
    body.stone.box(0x978c7d,f,u,.21,.076,w+.073,.431,.204)
    trim.stone.post(0x7d786f,f.point(x+s*(half-.033),.044),-.011,.427,.151,.093,8)
    if(home){
      body.stone.box(0xc9b692,f,x+s*(half+.049),y*.5,-d*.5,.099,y,d)
      trim.stone.box(dressed,f,u+s*(w*.5-.024),y*.5,.115,.051,y-.11,.048)
    }
  }
  if(yard)return
  const frame=home?0x494237:paint
  const centre=f.pos(x,y,-d)
  body.wood.box(frame,f,x,y-.015,-d,half*2,.125,.176)
  trim.wood.box(0x94836a,f,x,y+.027,.087-d,half*2,.027,.049)
  const pane=body.get('crownGlass')
  for(let i=0;i<24;i++){
    const a=i*Math.PI/24,b=(i+1)*Math.PI/24
    const uv=(t:number):[number,number]=>[4+3.999*Math.cos(t),.002+rise*3.1*Math.sin(t)]
    pane.tri(0xc5c8bb,centre,at(a,0,-d),at(b,0,-d),[4,0],uv(a),uv(b))
    if(home)body.wood.tri(0x31271e,f.pos(x,y,-d-.171),at(a,0,-d-.171),at(b,0,-d-.171))
  }
  bead(trim.wood,frame,at,-.069,-d-.021,.071)
  const count=home?12:8
  for(let i=1;i<count;i++){
    const a=i*Math.PI/count
    rod(trim.wood,frame,centre,at(a,-.048,-d),i===count/2?.037:.018,5)
  }
  const arc=archFace(f,x,y,half*.428,rise*.428)
  bead(trim.wood,frame,arc,-.015,-d-.016,.036,17)
  if(home)return
  stags(trim.stone,f,x,y+rise+.178)
}

function door({body,trim}:YardWork,f:Frame,hole:Hole,tone:number){
  const {x,y,h,w}=hole
  const top=y+h,h1=h-.543,n=-.211
  recess(body.stone,f,hole,0xb7a586,-n)
  body.wood.box(tone,f,x,y+h1*.5,n-.021,w,h1,.073)
  glass(body.panes,0xd7cbb2,182,f.pos(x-w/2,y+h1,n),f.pos(x-w/2,top,n),
    f.pos(x+w/2,top,n),f.pos(x+w/2,y+h1,n),mezzanine)
  for(const s of sides){
    trim.wood.box(tone,f,x+s*(w*.5-.039),y+h/2,n+.041,.095,h,.092)
    trim.wood.box(tone,f,x+s*w*.167,top-.263,n+.025,.031,.526,.06)
  }
  for(const v of [top-.033,y+h1,y+.058,y+h1*.291])trim.wood.box(tone,f,x,v,n+.047,w,.089,.078)
  for(const [a,b] of [[.06,.25],[.333,.961]]){
    raised(trim.wood,tone,f,x,y+h1*(a+b)/2,n+.014,w-.267,h1*(b-a),.052,.035)
  }
  dress(f)('latch',x-w*.328,y+.882,n+.086)
  dress(f)('knocker',x,y+1.489,n+.073)
  body.stone.box(0x978771,f,x,y-.043,-.021,w+.143,.102,.456)
  if(y>.2){
    for(let i=0;i<3;i++)body.stone.box(0x978e7e,f,x,y*(i+.5)/3,.312-i*.112,1.303,y/3,.754-i*.224)
    dress(f)('scraper',x-.466,.504,.183)
  }
}

export function portner(work:YardWork,colour:number,yardColour:number){
  const {body,trim}=work
  const {x,spring:y,half,rise}=gate
  portal(work,inn,gate,colour)
  portal(work,rear,yardGate,yardColour)
  door(work,inn,streetDoor,0x5a4a37)
  hang(trim,inn,x,half*2,y-.093,.363,1.524,paint)
  const lime=body.get('whitewash'),stone=body.stone,timber=body.wood
  const at=archFace(inn,x,y,half,rise)
  for(let i=0;i<24;i++){
    const a=i*Math.PI/24,b=(i+1)*Math.PI/24
    lime.quad(0xc4b798,at(a,0,0),at(b,0,0),at(b,0,-depth),at(a,0,-depth),.27,depth*.7)
    for(const n of [-2.129,-6.156,-10.127]){
      stone.quad(dressed,at(a,-.083,n),at(b,-.083,n),at(b,-.083,n+.205),at(a,-.083,n+.205))
      for(const q of [n,n+.205])stone.quad(0xb7a488,at(a,0,q),at(a,-.083,q),at(b,-.083,q),at(b,0,q))
    }
  }
  const put=dress(inn)
  for(const [u,hotel] of [[left,false],[right,true]] as const){
    const end=back(u),p=inn.point(u,0)
    const f=hotel?along(end,p):along(p,end)
    const doorAt=depth-3.872,entry={x:doorAt,w:1.301,y:.078,h:2.596}
    if(hotel){
      pierced(lime,f,depth,0xdacdb3,y+.018,[entry])
      door(work,f,entry,paint)
      plaques(work,f,doorAt)
    }else wall(lime,0xdacdb3,f,0,depth,-.04,y+.017)
    for(const [a,b] of hotel?[[0,doorAt-.673],[doorAt+.673,depth]]:[[0,depth]]){
      stone.box(0x8e836f,f,(a+b)*.5,.246,.021,b-a,.501,.073)
      course(trim.stone,0xa19886,f,a,b,.495,[[-.067,.048],[0,.089],[.034,.083],[.055,-.004]])
    }
    for(const v of [2.03,6.05,10.03]){
      stone.box(0xc7b99f,f,v,y*.5,.033,.203,y,.1)
      stone.box(0xcabda6,f,v,y-.074,.056,.333,.149,.158)
    }
    for(const d of [5.327,9.221]){
      const v=hotel?depth-d:d
      ring(trim.iron,iron,f,v,1.122,.087,.067,.012)
      rod(trim.iron,iron,f.pos(v,1.181,.0),f.pos(v,1.181,.119),.021)
    }
  }
  for(const d of [2.045,10.035]){
    rod(trim.iron,iron,inn.pos(x,y+rise-.041,-d),inn.pos(x,3.469,-d),.012)
    put('lantern',x,2.967,-d,.335)
  }
  const setts=body.get('graniteSetts')
  setts.quad(0xa49276,inn.pos(left,.013,.028),inn.pos(left,.013,-depth),
    inn.pos(right,.013,-depth),inn.pos(right,.013,.028),depth*.44,half*.9)
  const dice=random(180612)
  for(const s of sides){
    for(let i=0;i<10;i++){
      const n=-depth*(i+.5)/10
      stone.box(i%3===0?0xab9d89:0x9a8f7e,inn,x+s*.758,.006,n,.292,.029,depth*.1-.009)
      if(dice()>.344)straw(trim.get('chips'),inn,x+s*1.172,n,.392,dice)
    }
    for(let i=0;i<9;i++){
      const u=x+s*.737+(i-4)*.154
      timber.box(i%2?0x826b4d:0x957350,inn,u,.079,1.394,.15,.051,.747+dice()*.036)
      for(const n of [1.166,1.626])trim.iron.post(iron,inn.point(u,n),.104,.112,.014,.011,5)
    }
  }
}

export function garverGate(work:YardWork,colour:number){
  const {body,trim}=work,{x,half,spring:y}=poetGate
  portal(work,front,poetGate,colour)
  const f=shifted(front,0,-.565),tone=0x484739
  body.wood.box(0x342f22,f,x,y*.5,-.043,half*2,y,.117)
  for(const s of sides){
    const u=x+s*half/2
    for(const dir of sides)trim.wood.box(tone,f,u+dir*(half/2-.078),y*.5,.049,.153,y-.049,.084)
    for(const v of [.134,.761,2.27,y-.142])trim.wood.box(tone,f,u,v,.051,half-.23,.174,.091)
    for(const [v,h] of [[.457,.432],[1.513,1.237],[2.516,.289]]){
      raised(trim.wood,tone,f,u,v,.009,half-.406,h,.092,.047)
      raised(trim.wood,0x54503f,f,u,v,.099,half-.553,h-.143,.035,.023)
    }
    dress(f)('knocker',u,1.381,.138,0,1.195)
  }
  trim.wood.box(0x625441,f,x,y*.5,.087,.082,y-.059,.057)
  dress(f)('latch',x-.138,.99,.106)
  body.stone.box(0x948877,f,x,.016,.232,half*2,.087,.652)
}

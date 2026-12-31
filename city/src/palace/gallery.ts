import {lantern} from '../svane/lamps'
import {finishStone,spandrel} from './dressed'
import {casement} from './sashes'
import type {Group} from 'three'
import {along, type Frame} from '../geometry'
import {arch, archFace, bead, sides, Work} from '../mason'
import {course, raised, rod} from '../moulding'
import {overheadGate} from '../world'
import type {YardWork} from '../wing'
import {ash, beds, copper, lead, pale, pink, pierced, sandstone, type Hole} from './masonry'
import {axis, gallery as g, point, rectangle} from './plan'

const w=g.right-g.left, span=g.near-g.far
const r=g.half, spring=4.536, eaves=13.454
const front=axis(g.left,g.near)
const back=along(point(g.right,g.far),point(g.left,g.far))
const paint=0xe0c8a9

// The impost course turns the corner and runs through the passage.
// The door axes on the chapel side of the arch were added much later.
function passage({body,trim}:YardWork){
  const at=axis(g.x,g.near)
  const arc=archFace(at,0,spring,r,r)
  for(const s of sides){
    const l=at.point(s*r,s>0?-span:0),h=at.point(s*r,s>0?0:-span)
    const f=along(l,h)
    body.stone.box(0xc9ac8b,f,span*.5,spring*.5-.043,-.088,span,spring+.086,.176)
    body.stone.box(ash,f,span*.5,.252,.029,span,.59,.109)
    course(body.stone,sandstone,f,0,span,spring,[[-.267,-.04],[-.256,.112],[-.097,.132],[.017,.222],[.085,.211],[.089,-.077]])
    for(let i=0;i<4;i++){
      const n=span*(i+.5)/4
      for(let j=0;j<3;j++){
        const y=1.293+1.116*j
        raised(trim.stone,0xb99c84,f,n,y,-.021,1.363,1.014,.078,.043)
        raised(trim.stone,0xd4b89a,f,n,y,.03,1.128,.801,.058,.035)
      }
    }
  }
  for(let i=0;i<30;i++){
    const a=i*Math.PI/30,b=(i+1)*Math.PI/30
    body.stone.quad(0xdac6a9,arc(a,0,0),arc(b,0,0),arc(b,0,-span),arc(a,0,-span))
  }
  for(let i=0;i<5;i++){
    const n=-span*i/4
    bead(trim.stone,0xc1ac91,arc,-.073,n-.068,.136,30)
  }
  overheadGate(rectangle(g.x-r,g.x+r,g.far,g.near),spring+.76)
}

function face(work:YardWork,f:Frame,x:number,offset:number){
  const {body,trim}=work
  const crown=spring+r
  const arc=archFace(f,x,spring,r,r)
  const holes:Hole[]=[{x,w:2*r,y:-.094,h:crown+.094}]
  for(let i=-5;i<=5;i++){
    const u=i===0?x:x+Math.sign(i)*(4.75+3.548*(Math.abs(i)-1))
    const id=offset+i*3
    const attic={x:u,w:i===0?2.104:1.824,y:9.531,h:1.923}
    casement(work,f,attic,id,'plain',0xc6b79c)
    holes.push(attic)
    if(i===0)continue
    const low={x:u,w:1.154,y:.812,h:1.073}
    const high={x:u,w:1.98,y:3.126,h:4.331}
    holes.push(low,high)
    casement(work,f,low,id+1,'attic',0x826d5d)
    casement(work,f,high,id+2,'plain',0xc8b89d,i===-2||i===3?'open':i===-4||i===-3)
    for(let j=-2;j<=2;j++)trim.iron.box(0x413b32,f,u+.204*j,1.345,-.062,.028,1.104,.031)
    trim.iron.box(0x39322a,f,u,1.371,-.06,low.w,.039,.037)
    for(const s of sides)trim.stone.box(pink,f,u+1.174*s,10.474,.031,.082,2.426,.114)
  }
  pierced(body.get('render'),f,w,paint,eaves,holes)
  for(let i=0;i<30;i++){
    const a=arc(i*Math.PI/30,0,0),b=arc((i+1)*Math.PI/30,0,0)
    spandrel(body.stone,paint,a,b,crown)
  }
  arch(body.stone,0xd6b899,arc,-.026,.488,-.044,.207,17)
  bead(trim.stone,pale,arc,.46,.107,.081,34)
  for(const s of sides){
    const u=x+s*(r+.212)
    lantern(work,f,u,3.661,.845,1.143)
    for(let j=0;j<10;j++)
      raised(body.stone,sandstone,f,u,j*.448+.219,-.015,.484,.443,.139,.016)
    body.stone.box(ash,f,u,.267,.039,.623,.581,.334)
    body.stone.box(pale,f,u,spring-.127,.074,.858,.231,.452)
    const start=s<0?0:u+.228,stop=s<0?u-.228:w
    course(body.stone,sandstone,f,start,stop,2.411,[[-.18,-.045],[-.18,.081],[-.119,.174],[.085,.181],[.132,.26],[.242,.266],[.254,-.095]])
    body.stone.box(0xb09d87,f,(start+stop)/2,.183,.022,stop-start,.452,.15)
    const drain=s<0?.757:w-.763
    trim.iron.post(lead,f.point(drain,.192),.082,eaves-.587,.082,.084,10)
    for(let i=0;i<5;i++)trim.iron.box(0x6a614e,f,drain,1.063+i*2.7,.141,.174,.075,.31)
  }
  beds(work,f,w,holes,2.886,.459,21)
  course(body.stone,sandstone,f,0,w,eaves,[[-1.433,-.061],[-1.414,.138],[-1.331,.211],[-1.264,.216],
    [-1.184,.293],[-1.151,.425],[-1.041,.493],[-.929,.677],[-.843,.686],[-.789,.087],[-.122,.086],[0,.206],[.072,.207],[.074,-.679]])
  body.iron.box(lead,f,w*.5,eaves+.081,-.121,w,.044,.749)
  const roof=body.get('sheet')
  roof.quad(copper,f.pos(0,eaves-.321,-.416),f.pos(0,eaves+.23,-span/2),
    f.pos(w,eaves+.23,-span/2),f.pos(w,eaves-.321,-.416),w,span/2)
  for(let i=0;i<62;i++){
    const u=w*(i+.461)/62
    rod(trim.iron,0x69716a,f.pos(u,eaves-.309,-.419),f.pos(u,eaves+.242,-span/2),.021,4)
  }
}

export function buildGallery(parent:Group){
  const work={body:new Work(),trim:new Work()}
  face(work,front,g.x-g.left,1100)
  face(work,back,g.right-g.x,1177)
  passage(work)
  work.body.finish(parent,'Nordre Løngang',point(g.x,g.near),620)
  work.trim.finish(parent,'Vault and windows',point(g.x,g.near),126)
  finishStone(work)
}

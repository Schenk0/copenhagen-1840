import type {Group} from 'three'
import {frame,type Frame} from '../geometry'
import {project} from '../kastellet/buildings'
import {powder,type Hall} from '../kastellet/plan'
import {arch,archFace,bead,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {rectangle} from '../placement'
import {beam} from '../timbers'
import {crown} from '../trinity/relief'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'

const iron=0x342e29,flint=0x837465,ashlar=0xb6a18b,deep=0x251e19
const ring=0x96563f
const {cos,sin,PI}=Math

function opening({body,trim}:YardWork,g:Frame,greve:boolean){
  const at=archFace(g,0,1.96,.965,.949),p=g.pos
  // Deep reveal, shoulder-high grating and strap hinges on the outer leaves.
  const back=-.477
  const voids=body.get('red')
  voids.quad(0x5c4235,p(-.989,0,0),p(-.989,1.99,0),p(-.989,1.99,back),p(-.989,0,back))
  voids.quad(0x513630,p(.989,0,back),p(.989,1.99,back),p(.989,1.99,0),p(.989,0,0))
  body.wood.box(deep,g,0,1.578,back-.032,1.993,3.126,.08)
  body.stone.box(flint,g,0,.068,-.143,2.127,.128,.831)
  for(const s of sides){
    for(let i=0;i<6;i++)raised(body.stone,ashlar,g,s*1.146,(i+.5)*.326,.051,.365,.325,.189,.018)
    body.stone.box(flint,g,s*1.136,.247,.067,.453,.47,.273)
    body.stone.box(ashlar,g,s*1.131,1.916,.081,.423,.113,.277)
  }
  arch(body.stone,ashlar,at,0,.367,back,.641,13)
  bead(trim.stone,flint,at,.124,.145,.041)
  const olivine=greve?0x52533e:0x65422b
  for(let j=0;j<12;j++){
    const u=(j-5.5)*.16
    const y=1.952+.941*Math.sqrt(1-u*u)
    const vent=Math.abs(u)>.331&&Math.abs(u)<.66
    const cap=vent?1.26:y
    trim.wood.box(olivine,g,u,(.127+cap)/2,back+.063,.154,cap-.127,.132)
    if(vent)trim.wood.box(olivine,g,u,(1.762+y)/2,back+.063,.154,y-1.762,.132)
  }
  for(const s of sides){
    for(const h of [.357,1.153,1.849,2.166]){
      trim.iron.box(iron,g,s*.577,h,-.33,.75,.083,.045)
      for(const x of [.296,.594,.831])sphere(trim.iron,flint,g,x*s,h,-.291,.021,5)
    }
    for(let i=-1;i<=1;i++)trim.iron.box(iron,g,s*.478+i*.077,1.515,-.332,.027,.529,.042)
    trim.iron.box(iron,g,.878*s,1.345,-.316,.064,1.863,.066)
  }
  trim.iron.box(iron,g,0,1.015,-.291,.521,.098,.064)
  raised(trim.iron,0x6a5842,g,.171,.884,-.234,.137,.161,.128,.024)
  for(let i=0;i<8;i++){
    const point=(k:number)=>p(-.138+.089*cos(k*PI/4),1.348+.103*sin(k*PI/4),-.241)
    rod(trim.iron,0x5a4c39,point(i),point(i+1),.019,5)
  }
  trim.iron.box(iron,g,-.139,1.448,-.287,.064,.045,.143)
  prop(rectangle(g,0,-.076,2.618,.512))
}

function grille({body,trim}:YardWork,f:Frame,u:number,y:number,big=false){
  const w=big?.479:.317,h=big?.87:.521
  const at=archFace(f,u,y+h,w,w*.839)
  body.iron.box(0x181513,f,u,y+h/2,.017,w*2,h,.049)
  const apex=f.pos(u,y+h,.044)
  for(let i=0;i<10;i++)body.iron.tri(0x181512,apex,at(i*PI/10,0,.044),at((i+1)*PI/10,0,.044))
  arch(trim.get('red'),ring,at,0,.175,.038,.129,9,1)
  for(const s of sides)trim.get('red').box(ring,f,u+s*(w+.068),y+h/2,.085,.149,h,.167)
  for(let j=-2;j<=2;j++){
    const top=h+w*.839*Math.sqrt(1-j*j*.111)
    trim.iron.box(iron,f,u+j*w*.334,y+top/2,.096,.037,top,.046)
  }
  trim.iron.box(iron,f,u,y+h*.61,.123,w*2,.048,.045)
  body.stone.box(flint,f,u,y-.058,.078,2*w+.323,.112,.261)
}

function face(w:YardWork,f:Frame,width:number,high:number,main:boolean,greve:boolean){
  const {body,trim}=w
  const colour=greve?0xac7653:0xa87a5d
  const b=body.get('red')
  const border=width/2
  if(main){
    const rx=.991,ry=.969,start=1.96
    wall(b,colour,f,-border,-rx,.02,high)
    wall(b,colour,f,rx,border,.02,high)
    const hole=archFace(f,0,start,rx,ry)
    for(let i=0;i<16;i++){
      const a=hole((i+1)*PI/16,0,0),d=hole(i*PI/16,0,0)
      b.quad(colour,a,[a[0],high,a[2]],[d[0],high,d[2]],d)
    }
    opening(w,f,greve)
  }else wall(b,colour,f,-border,border,.02,high)
  for(const s of sides){
    const offset=main?1.166:0
    const a=border-offset
    body.stone.box(flint,f,s*(offset+a/2),.189,.028,a,.367,.148)
    trim.stone.box(ashlar,f,s*(offset+a/2),.393,.017,a,.071,.149)
  }
}

function tower(w:YardWork,b:Hall,greve:boolean){
  const {body,trim}=w
  const height=greve?5.764:4.202,rise=greve?4.827:5.586
  const brick=body.get('red'),tile=greve?0x954730:0x98482d
  const cap=greve?0xab6549:0xa37158
  const span=b.w/2,end=b.d/2
  for(const s of sides){
    const front=frame(b.f.point(0,s*end),b.f.dx*s,b.f.dz*s)
    const p=front.pos
    face(w,front,b.w,height,greve&&s===1,greve)
    course(brick,cap,front,-span,span,height,[
      [-.26,0],[-.26,.127],[-.12,.126],[-.10,.215],[.03,.215],[.03,-.01]])
    // Four substantial buttresses stand on each flank of the larger tower.
    if(greve){
      for(const x of [-8.119,-2.729,2.729,8.119]){
        const d=1.057,width=1.793
        brick.box(0xa87251,front,x,height/2-.117,d/2,width,height-.215,d+.029)
        body.stone.box(flint,front,x,.277,.54,width+.128,.538,d+.152)
        trim.stone.box(ashlar,front,x,.565,.529,width+.142,.093,d+.165)
        brick.box(cap,front,x,height-.292,.541,width+.077,.163,d+.091)
        body.roof.quad(tile,p(x-.989,height-.143,1.199),p(x-.989,height+.811,-.40),
          p(x+.989,height+.811,-.40),p(x+.989,height-.143,1.199))
        for(const t of sides){
          const a=x+t*.901
          brick.tri(cap,p(a,height-.242,1.07),p(a,height-.242,-.135),p(a,height+.629,-.135))
        }
        prop(rectangle(front,x,.502,width+.04,d+.12))
      }
      if(s===1){
        raised(body.stone,ashlar,front,0,4.145,.077,1.322,1.417,.209,.112)
        raised(trim.stone,0x897260,front,0,4.123,.187,1.038,1.262,.076,.084)
        crown(trim,front,0,4.211,.286,.822)
        for(const t of sides){
          rod(trim.stone,ashlar,p(.053,3.617,.271),p(t*.312,3.872,.283),.069)
          rod(trim.stone,ashlar,p(t*.312,3.872,.283),p(t*.326,4.153,.275),.069)
        }
        sphere(trim.stone,ashlar,front,0,3.957,.287,.208,9,.284)
      }
    }
    const g=frame(b.f.point(s*span,0),-s*b.f.dz,s*b.f.dx)
    face(w,g,b.d,height,!greve&&s===1,greve)
    brick.tri(cap,g.pos(-end,height,0),g.pos(0,height+rise,0),g.pos(end,height,0))
    if(greve)for(const t of sides)grille(w,g,1.241*t,height-.379)
    else grille(w,g,0,height-.126,true)
    const ridge=height+rise+.112
    const offset=.224
    body.roof.quad(tile,p(-span-offset,height,.267),p(-span-offset,ridge,-end),p(span+offset,ridge,-end),
      p(span+offset,height,.267),b.w*.489,Math.hypot(end,rise)*.496)
    rod(body.wood,0x664334,p(-span-.27,height,.247),p(span+.27,height,.247),.112)
    for(const k of sides){
      beam(body.wood,0x754533,g.pos(k*(end+.195),height-.046,.141),g.pos(0,ridge,.141),.19,.166,0)
      rod(trim.wood,tile,g.pos(k*(end+.22),height+.059,.209),g.pos(0,ridge+.08,.209),.083)
    }
  }
  rod(body.wood,tile,b.f.pos(-span-.271,height+rise+.133,0),b.f.pos(span+.271,height+rise+.133,0),.128,8)
}

export function towers(parent:Group){
  for(const [i,b]of powder.entries()){
    project(parent,i?'Grevens Krudttaarn':'Dronningens Krudttaarn',[b.f.x,b.f.z],w=>tower(w,b,i===1),720)
  }
}

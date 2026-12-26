import type {Group} from 'three'
import {along,type Frame} from '../geometry'
import {arch,archFace,shifted,sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pitched} from '../pitched'
import type {YardWork} from '../wing'
import {church} from './plan'
import {project,triangle} from './buildings'

const gold=0xc99b4d,chalk=0xe7dcc1,slate=0x32353a,ochre=0xd99e4a,bronze=0x46635c
const high=8.71
const {p,f}=church
const front=shifted(f,0,8.4)
const {PI,sin,cos}=Math

function chapelWall({body,trim}:YardWork,g:Frame,w:number,lights:number[],entry=false){
  const outside=body.get('render'),inside=body.get('whitewash')
  function panel(l:number,r:number,y:number,h:number){
    wall(outside,ochre,g,l,r,y,h)
    wall(inside,chalk,g,l,r,y,h,-.54)
  }
  let end=-w/2
  for(const x of lights){
    const door=entry&&x===0
    const l=x-1.16,r=x+1.16,low=door?.109:1.168,top=door?3.28:5.94
    panel(end,l,.01,high)
    panel(l,r,.01,low)
    panel(l,r,top+1.16,high)
    for(const u of [l,r])body.stone.box(chalk,g,u,(top+low)/2,-.27,.1,top-low,.54)
    body.stone.box(door?0x9c8f76:chalk,g,x,low-.067,-.25,2.4,.136,.72)
    const ring=archFace(g,x,top,1.16,1.16)
    arch(body.stone,door?chalk:0xd9a45b,ring,0,door?.234:.132,-.04,.132,13)
    for(let i=0;i<18;i++){
      const a=PI*i/18,b=PI*(i+1)/18
      body.stone.quad(chalk,ring(a,0,0),ring(a,0,-.54),ring(b,0,-.54),ring(b,0,0))
      for(const depth of [0,-.54]){
        const v=ring(a,0,depth),q=ring(b,0,depth)
        body.stone.quad(depth===0?ochre:chalk,v,[v[0],top+1.16,v[2]],[q[0],top+1.16,q[2]],q)
      }
      body.get('crownGlass').tri(0x687884,ring(a,0,-.24),ring(b,0,-.24),g.pos(x,top,-.24))
      if(i%3===0)rod(trim.iron,slate,ring(a,0,-.24),g.pos(x,top,-.24),.029)
    }
    body.wood.box(slate,g,x,top,-.24,2.33,.092,.146)
    if(!door){
      body.get('crownGlass').quad(0x7f8e98,g.pos(l,low,-.24),g.pos(l,top,-.24),g.pos(r,top,-.24),g.pos(r,low,-.24))
      for(let j=-3;j<=3;j++)trim.iron.box(slate,g,x+.283*j,(low+top)/2,-.24,j?.029:.077,top-low,.067)
      for(let j=1;j<12;j++)trim.iron.box(slate,g,x,low+(top-low)*j/12,-.24,2.26,j%4?.032:.081,.062)
    }
    end=r
  }
  panel(end,w/2,.01,high)
  body.stone.box(chalk,g,0,high-.18,0,w+.46,.41,.42)
  body.stone.box(0xb69b77,g,0,high-.46,0,w+.22,.115,.26)
  if(!entry)body.stone.box(0x978577,g,0,.26,0,w,.49,.193)
}
function roof(work:YardWork){
  const {body,trim}=work
  const p=f.pos
  pitched(body,church.p,high,6.17,slate)
  triangle(work,front,6.49,high,3.04,.293,ochre)
  for(const s of sides){
    dress(front)('festoon',s*1.52,9.37,.476,0,[.72,1.17,.82])
    for(const x of [2.91,6.21]){
      body.stone.box(chalk,front,x*s,4.29,.17,.647,8.58,.424)
      for(const h of [.46,8.24])body.stone.box(chalk,front,x*s,h,.183,.94,.46,.649)
    }
    body.stone.box(0xc3ac86,front,s*1.32,1.63,.18,.37,3.28,.431)
  }
  dress(front)('giltCrown',0,9.72,.462,0,1.2)
  const post=body.iron.post.bind(body.iron)
  const centre=f.point(0,0)
  post(slate,centre,13.42,15.17,1.53,1.55)
  post(bronze,centre,15.17,15.56,1.79,1.48)
  for(let i=0;i<8;i++){
    const t=i*PI/4
    body.wood.post(0x473e35,f.point(1.09*sin(t),1.09*cos(t)),15.56,17.92,.17,.12)
  }
  post(0xb28547,centre,15.86,16.91,.73,.34,16)
  post(bronze,centre,17.77,18.14,1.53,1.35)
  post(bronze,centre,18.14,18.91,1.35,1.11,12)
  post(bronze,centre,18.91,19.61,1.11,.34,12)
  post(bronze,centre,19.61,21.13,.37,.09)
  post(gold,centre,21.12,21.46,.19,.16)
  post(gold,centre,21.41,22.94,.04,.034)
  body.iron.box(gold,f,0,22.36,0,1.02,.083,.086)
  // The face is fixed to the morning represented by this walk.
  const at=(angle:number,r:number)=>p(r*sin(angle),14.43+r*cos(angle),1.86)
  rod(body.iron,gold,p(0,14.43,1.31),p(0,14.43,1.66),1.14,24)
  rod(body.iron,slate,p(0,14.43,1.66),p(0,14.43,1.75),1.03,24)
  for(let i=0;i<24;i++){
    const edge=(j:number,r:number,n:number)=>p(r*sin(j*PI/12),14.43+r*cos(j*PI/12),n)
    body.iron.tri(slate,p(0,14.43,1.75),edge(i,1.03,1.75),edge(i+1,1.03,1.75))
    body.iron.quad(gold,edge(i,1.03,1.66),edge(i,1.14,1.66),edge(i+1,1.14,1.66),edge(i+1,1.03,1.66))
  }
  for(let i=0;i<12;i++)rod(trim.iron,chalk,at(i*PI/6,.79),at(i*PI/6,.97),.043)
  for(const t of [8.75*PI/6,1.5*PI])rod(body.iron,chalk,at(0,0),at(t,t<4.7?.51:.79),.057)
}

function furniture({body,trim}:YardWork){
  const pew=0x68716c
  body.stone.box(0xaea698,f,0,.044,0,35.8,.148,15.8)
  body.get('whitewash').box(chalk,f,0,8.67,0,35.8,.27,15.8)
  for(const s of sides)for(const k of sides){
    body.get('floorboards').box(0x9e8059,f,s*7.9,.156,k*3.86,11.9,.122,5.08)
    for(let i=0;i<11;i++){
      const u=s*7.9+(i-5)*1.066
      body.wood.box(pew,f,u,.622,k*3.86,.107,.82,4.96)
      body.wood.box(pew,f,u+.225,.624,k*3.86,.46,.081,4.91)
      trim.wood.box(0x464936,f,u,1.026,k*3.86,.165,.053,5.1)
      for(const n of [1.38,6.33])body.wood.box(pew,f,u+.204,.615,k*n,.512,.788,.094)
    }
  }
  body.stone.box(chalk,f,16.93,.58,0,1.66,1.04,4.4)
  body.wood.box(0x544738,f,17.31,3.23,0,.59,6.13,3.95)
  body.wood.box(gold,f,16.92,4.92,0,.141,2.26,.163)
  body.wood.box(gold,f,16.92,5.39,0,.141,.163,1.41)
  for(const s of sides){
    for(const n of [1.38,1.81])body.wood.post(gold,f.point(16.99,n*s),.61,6.48,.126)
    body.wood.post(gold,f.point(16.41,s*1.046),1.09,1.75,.081)
    body.wood.post(chalk,f.point(16.41,s*1.046),1.75,2.23,.062)
    body.iron.box(gold,f,17,3.88,s*1.49,.18,4.93,.12)
  }
  for(const y of [2.47,6.391])body.wood.box(gold,f,16.9,y,0,.25,.23,4.17)
  body.wood.box(pew,f,-16,.71,0,3.1,1.36,2.1)
  for(const u of [-8,0,8]){
    const p=f.point(u,0)
    body.iron.post(0x594638,p,5.99,8.63,.026)
    for(let i=0;i<20;i++){
      const t=i*PI/10
      const a=(t:number)=>f.pos(u+1.21*sin(t),6,1.21*cos(t))
      rod(body.iron,gold,a(t),a(t+PI/10),.046)
      if(i%2===0)body.wood.post(chalk,f.point(u+1.21*sin(t),1.21*cos(t)),6,6.36,.034)
    }
  }
}
export function chapel(parent:Group){
  project(parent,'Kastelskirken',[f.x,f.z],work=>{
    chapelWall(work,front,36.8,[-11.8,-7.95,-4.47,0,4.47,7.95,11.8],true)
    chapelWall(work,shifted(along(p[1],p[2]),8.4,0),16.8,[-5.66,5.66])
    chapelWall(work,shifted(along(p[2],p[3]),18.4,0),36.8,[-14,14])
    chapelWall(work,shifted(along(p[3],p[0]),8.4,0),16.8,[-5.66,5.66])
    roof(work)
    furniture(work)
  },810)
}

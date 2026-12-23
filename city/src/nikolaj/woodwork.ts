import {Batch,frame,type Frame,type P,type V} from '../geometry'
import type {Booth} from './booths'
import {Work} from '../mason'
import {rod} from '../moulding'
import {MarketCloth} from '../marketCloth'
import {plankMaterial} from '../marketWood'
import {shadeCounters} from '../display'
import type {Group} from 'three'

const planks=plankMaterial()
const tar=0x493326
const nail=0x473b30

export class Joiner extends Work {
  boards=new Batch()
  cloth=new MarketCloth()
  shadows=new Batch()
  assemble(parent:Group,name:string,p:P){
    this.boards.mesh(this.group,planks)
    this.cloth.mesh(this.group)
    shadeCounters(this.group,this.shadows)
    this.finish(parent,name,p,196)
  }
}

const paint=[0x9d7551,0x907860,0x997861,0x717e72,0xae8966,0x987551,0x6a5548,0x875b45,
  0xb19c7d,0x776a57,0x914f37,0x8c816e,0x965840,0xa48c67,0x95745d,0x7d685a,0x9c7658,
  0x987655,0xaca084,0x8e7562,0xa89378,0x574236,0x9f8464,0x7a7363,0x707671]
const roofs=[0x806454,0x744a3d,0x775044,0x664a39,0x83695a,0x7e6753,0x825c43,0x8f6e5b,0x835747]
function wash(id:number){return paint[id%paint.length]}

// Use a whole number of boards and keep the edge of each joint on the
// photographed seam. A reclaimed plank carries grain the length of the hut.
function board(b:Batch,c:number,i:number,a:V,d:V,e:V,f:V,w:number,h:number){
  const u=(.553+i%9)/9,v=u+w/9
  const p=.356*(i%7),q=p+h*.483
  b.tri(c,a,d,e,[u,p],[u,q],[v,q])
  b.tri(c,a,e,f,[u,p],[v,q],[v,p])
}

export function plankWall(b:Batch,c:number,f:Frame,x:number,end:number,base:number,h:number,n:number,id:number){
  const {pos:p}=f
  board(b,c,id,p(x,base,n),p(x,h,n),p(end,h,n),p(end,base,n),Math.round((end-x)*5.13),h-base)
}

// Stave roofs like Klæstrup's low arches, interspersed with pitched
// gables and single slopes. The end fascia follows the curved boarding.
function pitch(b:Joiner,o:Booth,c:number){
  const {g,roof,top,rise,depth,end,id}=o
  const gable=roof==='gable'
  const f=gable?frame(g.point(0,-depth/2),-g.dz,g.dx):frame(g.point(0,-depth/2),g.dx,g.dz)
  const width= (gable?end:depth*.5)+.086
  const side=gable?depth*.5:end
  const length=side+.097
  const colour=roofs[(id*5+4)%roofs.length]
  const barrel=roof==='barrel'
  const lean=roof==='lean'
  const boards=Math.ceil(width/.205)*2
  const {pos}=f
  function section(i:number):P{
    const t=2*i/boards-1
    if(barrel){
      const theta=t*1.286
      return [width*Math.sin(theta)/.95975,top+rise*(Math.cos(theta)-.281)/.719]
    }
    return [width*t,top+rise*(lean?.5-.5*t:1-Math.abs(t))]
  }
  const sag=.019+.011*Math.sin(id*2.365)
  const y=top-.081
  for(let i=0;i<boards;i++){
    const [n,h]=section(i),[m,k]=section(i+1)
    const w=Math.hypot(m-n,k-h)
    const overlap=lean||i>=boards/2
    const a=overlap?.003:.022,d=overlap?.022:.003
    for(const s of [-1,1]){
      const x=length*s
      const start=s<0?-length:0
      const stop=s<0?0:length
      const l=s<0?0:-sag, r=s<0?-sag:0
      const p=pos(start,h+a+l,n),q=pos(stop,h+a+r,n)
      const u=pos(start,k+d+l,m),v=pos(stop,k+d+r,m)
      board(b.boards,colour,id+i,p,q,v,u,1,length)
      const high=overlap?k:h,z=overlap?m:n
      b.wood.quad(tar,pos(start,high-.014+l,z),pos(stop,high-.014+r,z),
        pos(stop,high+.022+r,z),pos(start,high+.022+l,z),1.19,.069)
      b.wood.quad(0x69513b,pos(x,h+.027,n),pos(x,k+.027,m),pos(x,k-.091,m),pos(x,h-.091,n),w,.076)
      b.wood.quad(tar,pos(x,k-.091,m),pos(x,h-.091,n),pos(x-s*.076,h-.091,n),pos(x-s*.076,k-.091,m),w,.061)
      const at=(z:number,h:number)=>pos(s*side,h,z)
      const uv=(z:number,h:number):P=>[(z+width)*.548,h*.469]
      b.boards.tri(c,at(n,y),at(n,h),at(m,k),uv(n,y),uv(n,h),uv(m,k))
      b.boards.tri(c,at(n,y),at(m,k),at(m,y),uv(n,y),uv(m,k),uv(m,y))
      if(i%3===0)rod(b.iron,nail,pos(x,h-.046,n),pos(x+s*.014,h-.044,n),.011,5)
    }
  }
  if(!barrel&&!lean)b.wood.box(0x624333,f,0,top+rise+.018,0,length*2+.032,.087,.163)
  for(const s of [-1,1]){
    const h=top+(lean&&s<0?rise:0)
    b.wood.box(0x5d402c,f,0,h-.039,s*(width-.022),length*2,.124,.065)
    if(lean&&s<0)plankWall(b.boards,c,f,-end,end,top-.084,top+rise-.013,-depth*.5,id+5)
  }
}

// The projecting roof was also the closing shutter. Old trestles prop
// some up from the paving, others are stayed against the corner posts.
function shutter(b:Joiner,o:Booth){
  const {g,open,id,end,top,roof}=o
  const {wood,iron}=b
  const tilt=roof==='tilt'
  const length=open?1.141+.115*Math.sin(id):tilt?.962:.047
  const high=top-.112
  const drop=open?.193+.081*Math.sin(id*3.86):tilt?high-.033:high-.814
  const depth=Math.hypot(drop,length)
  const w=end+.014
  const count=Math.round(2*w/.198)
  const edge=(x:number,t:number,h=0)=>g.pos(x,high-drop*t+h,.086+length*t)
  const c=wash(id*11+4)
  for(let i=0;i<count;i++){
    const x=(2*i/count-1)*w,v=x+2*w/count+.0004
    const t=1+.009*Math.sin(i*23.422-id)
    board(b.boards,c,id+i,edge(x,0),edge(x,t),edge(v,t),edge(v,0),1,depth)
    wood.quad(0x6b513c,edge(x,t),edge(v,t),edge(v,t,-.039),edge(x,t,-.039),.139,.038)
  }
  for(const u of [.097,.903]){
    const [,y]=edge(0,u,-.032)
    wood.box(0x563925,g,0,y,.086+length*u,w*2-.033,open?.074:.137,open?.104:.061)
  }
  for(const s of [-1,1]){
    const x=w*s
    wood.quad(0x614737,edge(x,0),edge(x,1),edge(x,1,-.064),edge(x,0,-.064),.031,.853)
    const u=x-.103*s
    for(const x of [u,s*.182]){
      rod(wood,0x5e4430,edge(x,0,-.038),edge(x,1,-.038),.031,4)
      iron.box(nail,g,x,high,.077,.124,.058,.093)
      rod(iron,nail,edge(x,0,.009),edge(x,.184,.009),.021,4)
    }
    if(!open)continue
    const outer=edge(u,.905,-.055)
    const lower=id%5===1?g.pos(u+.049*s,.021,.779):g.pos(u,high-.957,.011)
    rod(wood,0x765237,lower,outer,.042,6)
    if(id%5===1)rod(wood,tar,g.pos(u+.027*s,high-.857,.899),edge(u,.599,-.071),.031,5)
    else iron.box(nail,g,u,high-.925,.072,.077,.134,.069)
  }
}

export function shed(b:Joiner,o:Booth){
  const {g,id,depth,w,top,end,open}=o
  const {wood,iron}=b
  const c=wash(id*3+2)
  const base=.053
  for(const s of [-1,1]){
    const x=s*end
    const face=frame(g.point(x,0),-g.dz,g.dx)
    plankWall(b.boards,c,face,0,depth,base,top,0,id+3)
    wood.box(tar,g,x,.137,-depth/2,.132,.155,depth)
    for(const n of [0,-depth]){
      wood.box(0x533d2a,g,x,top/2,n,.104,top,.129)
    }
    for(const h of [.43,top-.423]){
      wood.box(0x5e432e,g,x+.02*s,h,-depth/2,.068,.099,depth)
      for(const z of [.2,.721])iron.box(nail,g,x+.057*s,h,-depth*z,.018,.036,.034)
    }
  }
  for(const n of [0,-depth]){
    plankWall(b.boards,c,g,-end,end,base,n===0?.85:top,n,id)
    wood.box(tar,g,0,.135,n,w+.123,.159,.162)
    wood.box(0x69492d,g,0,top-.042,n,w+.134,.111,.149)
  }
  // Old boarded doors on the court side, with iron strap hinges.
  const u=(id%2===0?1:-1)*Math.min(end-.615,.84)
  const th=top-.229
  const z=-depth-.061
  plankWall(b.boards,wash(id*7),g,u-.423,u+.423,.133,th,z,id+8)
  for(const s of [-1,1]){
    wood.box(0x5c4232,g,u+s*.461,th/2,z,.085,th,.073)
    const h=s>0?th-.192:.434
    wood.box(0x68472f,g,u,h,z-.021,.818,.104,.065)
    iron.box(nail,g,u-.263,h,z-.052,.461,.037,.023)
    iron.post(nail,g.point(u-.459,z-.063),h-.059,h+.052,.025,.023,6)
  }
  wood.box(0x493328,g,u,th,z,1.043,.125,.095)
  iron.box(nail,g,u+.286,1.012,z-.032,.327,.055,.034)
  iron.box(nail,g,u+.202,.979,z-.065,.042,.118,.043)
  if(!open){
    wood.box(tar,g,0,.838,.04,w,.117,.127)
    if(o.roof!=='tilt')plankWall(b.boards,c,g,-end,end,.84,top,0,id)
  }
  pitch(b,o,c)
  shutter(b,o)
}

export function counterTop(b:Joiner,o:Booth){
  const {g,w,id,hut,end,depth}=o
  const {wood,iron}=b
  const x=end+.026,h=.906
  for(let i=0;i<3;i++){
    const n=(i-1)*.201,y=h+.001*i
    wood.box(0x815b37,g,0,y-.042,n,x*2,.078,.199)
    const p=(u:number,z:number)=>g.pos(u,y,n+z)
    board(b.boards,0xa87849,id+i,p(-x,-.101),p(x,-.101),p(x,.101),p(-x,.101),1,x*2)
  }
  wood.box(0x653f26,g,0,h-.037,.297,w+.084,.066,.033)
  wood.box(0x503822,g,0,h-.095,.223,w+.065,.064,.091)
  for(const s of [-1,1]){
    const u=s*(end-.239)
    if(hut){
      for(const x of [u,s*end*.261]){
        rod(wood,0x614531,g.pos(x,.459,.021),g.pos(x,.79,.267),.034,5)
        iron.box(nail,g,x,h-.039,.318,.023,.023,.014)
      }
    }else{
      for(const t of [-1,1]){
        rod(wood,0x745235,g.pos(u,.014,t*.286),g.pos(u,.828,-t*.159),.068,4)
      }
      wood.box(0x654730,g,u,.807,0,.134,.086,.649)
    }
  }
  if(!hut)wood.box(0x5a402a,g,0,.478,0,w-.379,.087,.092)
  else{
    wood.box(0x563925,g,0,1.004,-depth+.181,w-.145,.073,.352)
    wood.box(0x5e4630,g,0,1.508,-depth+.151,w-.132,.061,.284)
  }
}

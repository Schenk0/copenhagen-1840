import {DoubleSide,type Group,MeshBasicMaterial} from 'three'
import {along,type Frame} from '../geometry'
import {Chapel} from '../latin/craft'
import {arch,archFace,bead,shifted,wall} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {pierced} from '../palace/masonry'
import {pitched,dormer} from '../pitched'
import {overheadGate} from '../world'
import {guns} from './artillery'
import {hall,start,aisle,length,half,rows,endDoors,gates} from './floor'
import {signs} from './site'
import {vaults} from './vaults'

const clay=0xa55439,stone=0xaf9e87,chalk=0xe6d6bc,iron=0x392f28,eaves=13.489
type Opening={x:number;r:number;y:number;spring:number;rise:number;gate:boolean}

function jamb(w:Chapel,f:Frame,o:Opening,d:number){
  const {x,r,y,spring,rise,gate}=o,p=f.pos
  const rim=archFace(f,x,spring,r,rise)
  const {body,trim}=w
  const reveal=body.get('whitewash')
  const splay=gate?.113:.561
  const head=spring+rise
  for(const s of signs){
    const u=x+r*s,z=x+(r+splay)*s
    reveal.quad(chalk,p(u,y,0),p(u,spring,0),p(z,spring,-d),p(z,y,-d))
    wall(reveal,stone,f,Math.min(u,z),Math.max(u,z),y,spring,-d+.03)
  }
  for(let i=0;i<18;i++){
    const a=i/18*Math.PI,b=(i+1)/18*Math.PI
    const l=rim(a,0,0),k=rim(b,0,0)
    const m=rim(a,0,-d),n=rim(b,0,-d)
    const u=l[0]-f.x,v=l[2]-f.z
    const t=k[0]-f.x,z=k[2]-f.z
    const A=u*f.dx+v*f.dz,B=t*f.dx+z*f.dz
    body.get('red').quad(clay,l,p(A,head,0),p(B,head,0),k,Math.abs(A-B)*.5,rise*.52)
    reveal.quad(chalk,m,p(A,head,-d),p(B,head,-d),n)
    reveal.quad(chalk,l,m,n,k,d*.313,.166)
  }
  arch(body.get('red'),0x8c412e,rim,.016,gate?.266:.194,-.017,.064,gate?15:9)
  if(gate){
    const depth=-d*.479
    for(const s of signs){
      const u=x+s*(r-.04)
      for(let i=0;i<9;i++){
        const n=-.26-(i+.5)*(r/9)
        body.wood.box(0x61392d,f,u,spring*.5,n,.109,spring-.092,r/9-.007)
      }
      for(const h of [.3,1.323,spring-.216]){
        trim.iron.box(iron,f,u-s*.084,h,-.26-r/2,.081,.086,r+.157)
        for(let i=0;i<5;i++)trim.iron.box(0x675346,f,u-s*.13,h,-.327-i*.319,.036,.049,.044)
      }
      body.stone.post(stone,f.point(u,.231),0,.792,.221,.173,8)
      for(let i=0;i<8;i++)body.stone.box(i%2?stone:0xc2b39e,f,x+s*(r+.166),(i+.5)*spring/8,.051,
        .356,spring/8-.012,.193)
    }
    const source=w.skylight
    source.quad(0xffffff,p(x-r,0,depth),p(x-r,spring,depth),p(x+r,spring,depth),p(x+r,0,depth))
    for(let i=0;i<12;i++)
      source.tri(0xffffff,p(x,spring,depth),rim(i*Math.PI/12,0,depth),rim((i+1)*Math.PI/12,0,depth))
    body.get('graniteSetts').quad(0xc9baa4,p(x-r,.018,0),p(x-r,.018,-d),p(x+r,.018,-d),p(x+r,.018,0),1.093,1.124)
    overheadGate([f.point(x-r,.219),f.point(x+r,.219),f.point(x+r,-d),f.point(x-r,-d)],spring+.159)
    return
  }
  const sill=(spring+y)*.5
  const n=-.278
  reveal.quad(stone,p(x-r,y,0),p(x+r,y,0),p(x+r+splay,y,-d),p(x-r-splay,y,-d))
  body.stone.box(stone,f,x,y-.043,.012,2*r+.284,.121,.291)
  for(const b of [body.get('crownGlass'),w.windows]){
    const c=b===w.windows?0xffffff:0xccdccf
    b.quad(c,p(x-r,y,n),p(x-r,spring,n),p(x+r,spring,n),p(x+r,y,n),5,7)
    for(let i=0;i<12;i++)b.tri(c,p(x,spring,n),rim(i*Math.PI/12,0,n),rim((i+1)*Math.PI/12,0,n))
  }
  for(const i of [-2,-1,0,1,2]){
    const a=x+i*(r-.03)/2
    body.wood.box(chalk,f,a,sill,n+.018,i%2?.029:.077,spring-y,.073)
    if(i%2)trim.iron.box(iron,f,a,sill,-.09,.033,spring-y,.041)
  }
  for(let j=0;j<=5;j++)
    trim.wood.box(chalk,f,x,y+j*(spring-y)/5,n+.038,r*2,j===0||j===5?.079:.031,.078)
  bead(body.wood,chalk,rim,-.031,n,.078,16)
  for(let i=1;i<6;i++)rod(trim.wood,chalk,p(x,spring,n),rim(i*Math.PI/6,0,n),.021,5)
}

function face(w:Chapel,f:Frame,width:number,thickness:number,open:Opening[],upper:number[]){
  const p=w.body
  const holes=open.map(o=>({x:o.x,w:o.r*2,y:o.y,h:o.spring+o.rise-o.y}))
  const lower=7.117
  const blue=p.get('red')
  pierced(blue,f,width,clay,lower,holes)
  pierced(p.get('whitewash'),shifted(f,0,-thickness),width,chalk,lower,holes)
  for(const o of open)jamb(w,f,o,thickness)
  const cuts=upper.map(x=>({x,y:8.667,w:1.393,h:3.076}))
  pierced(blue,f,width,clay,eaves,cuts,lower)
  for(const o of cuts){
    const x=o.x
    p.wood.box(0x302d28,f,x,10.204,-.174,o.w,o.h,.181)
    p.stone.box(stone,f,x,o.y,.023,1.625,.119,.242)
    for(const i of [-2,-1,0,1,2])w.trim.wood.box(0xdacdb6,f,x+.334*i,10.218,-.065,i%2?.03:.061,3.057,.091)
    for(let i=0;i<=7;i++)w.trim.wood.box(0xdacdb6,f,x,o.y+i*.437,-.053,1.411,.048,.077)
    const at=archFace(f,x,11.632,.706,.375)
    arch(blue,0x85402b,at,0,.187,-.01,.058,9)
    for(let i=0;i<12;i++)p.wood.tri(0x605849,f.pos(x,11.63,.023),at(i*Math.PI/12,0,.023),at((i+1)*Math.PI/12,0,.023))
  }
  let last=0
  for(const o of open){
    if(!o.gate)continue
    for(const h of [.26,.697])
      p.stone.box(stone,f,(last+o.x-o.r)/2,h,.029,o.x-o.r-last,.429,.173)
    last=o.x+o.r
  }
  for(const h of [.26,.697])p.stone.box(stone,f,(last+width)/2,h,.029,width-last,.429,.173)
  course(blue,0x93492d,f,0,width,eaves,[[-.478,-.019],[-.478,.138],[-.382,.14],[-.233,.257],[-.032,.267],[-.015,-.019]])
}

function outside(w:Chapel){
  const a=hall.point(0,half),b=hall.point(length,half),c=hall.point(length,-half),d=hall.point(0,-half)
  for(const s of signs){
    const front=s>0?along(a,b):along(c,d)
    const end=s>0?along(d,a):along(b,c)
    const openings=rows.map((x,i)=>gates.includes(i)?
      {x,r:1.686,y:.015,spring:3.02,rise:1.245,gate:true}:
      {x,r:.837,y:1.372,spring:4.401,rise:.582,gate:false})
    face(w,front,length,half-aisle,openings,rows)
    const portals=endDoors.map(x=>({x:x+half,r:1.597,y:.012,spring:2.994,rise:1.348,gate:true}))
    face(w,end,2*half,start,portals,[3.237,7.88,16.42,21.063])
    for(const x of [7.88,16.42]){
      dress(end)('shellKey',x,4.728,.016,0,.689)
      w.body.stone.box(stone,end,x,5.896,.054,1.716,.586,.187)
    }
    const body=w.body
    for(const i of [1,5,11,15])dormer(body,front,rows[i],eaves,-.374,155+i,true,0x9a4935)
    for(const x of [4.127,78.726,158.91]){
      rod(body.iron,0x695a44,front.pos(x,.193,.196),front.pos(x,eaves,.196),.077,9)
    }
    const apex=eaves+4.913
    body.get('red').box(clay,end,half,eaves+1.222,-2.131,4.803,2.528,4.394)
    body.get('red').tri(clay,end.pos(half-2.407,eaves+2.467,.061),end.pos(half,apex,.061),end.pos(half+2.407,eaves+2.467,.061))
    body.wood.box(0x5b3827,end,half,eaves+1.13,.098,2.038,1.991,.089)
    for(const t of signs){
      const x=half+t*2.569
      body.roof.quad(clay,end.pos(x,eaves+2.329,.313),end.pos(half,apex+.113,.313),end.pos(half,apex+.113,-6.17),
        end.pos(x,eaves+2.329,-6.17),1.789,3.277)
    }
    body.wood.box(0x52402d,end,half,eaves+2.352,.461,.173,.216,1.669)
  }
  pitched(w.body,[a,b,c,d],eaves,8.926,0x994833,.367)
  w.body.stone.box(0x6a5a49,hall,length/2,6.889,0,length,.523,half*2-.151)
}

export function buildArsenal(group:Group){
  const w=new Chapel()
  outside(w)
  vaults(w)
  guns(w)
  for(const [b,name] of [[w.windows,'Holm window'],[w.skylight,'Holm door']] as const){
    const m=b.mesh(w.body.group,new MeshBasicMaterial({side:DoubleSide,vertexColors:true}),false)
    if(m){m.name=name;m.visible=false}
  }
  const at=hall.point(length*.5,0)
  w.body.finish(group,'Lange Tøjhus',at,682)
  w.trim.finish(group,'Kanonhallen · beslag',at,137)
}

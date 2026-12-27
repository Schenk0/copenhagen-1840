import {along,dist,type Frame} from '../geometry'
import {arch,archFace,bead,sides,wall} from '../mason'
import {raised} from '../moulding'
import {leaf} from '../nyhavn/lodging/joinery'
import type {YardWork} from '../wing'
import {archAt,depth,gates,lane,point,pos,rise,spring,type Gate} from './plan'
import {lantern} from './lamps'

const stone=0xcab593,base=0x91806c,white=0xe7d4ae,oak=0x5b4836

function ring({body,trim}:YardWork,f:Frame,w:number,outside:boolean){
  const at=archFace(f,0,spring,w*.5,rise)
  for(let i=0;i<24;i++){
    const a=at(i*Math.PI/24,0,0),b=at((i+1)*Math.PI/24,0,0)
    body.stone.quad(stone,a,b,[b[0],spring+rise,b[2]],[a[0],spring+rise,a[2]])
  }
  arch(body.stone,stone,at,0,.167,-.014,.104,13)
  bead(trim.stone,white,at,.028,.093,.027)
  for(const s of sides){
    const u=s*(w*.5+.087)
    const count=outside?7:5
    for(let i=0;i<count;i++){
      const y=spring*(i+.5)/count
      raised(body.stone,i?stone:base,f,u,y,.006,.178,spring/count-.008,.082,.012)
    }
    trim.stone.box(white,f,u,spring-.052,.066,.201,.079,.114)
    body.stone.box(base,f,u,.185,.056,.209,.409,.166)
  }
}

function tunnel(work:YardWork,g:Gate){
  const {body,trim}=work
  const plaster=body.get('whitewash')
  const face=along(point(g.x,0),point(g.x+1,0))
  const rear=along(point(g.end,depth),point(g.end-1,depth))
  ring(work,face,g.w,true)
  ring(work,rear,g.span,false)
  const vault=(i:number,d:number,dip=0)=>{
    const {x,w}=archAt(g,d),a=i*Math.PI/24
    return pos(x+(w*.5-dip)*Math.cos(a),spring+(rise-dip)*Math.sin(a),d)
  }
  for(let i=0;i<24;i++){
    plaster.quad(white,vault(i,0),vault(i+1,0),vault(i+1,depth),vault(i,depth))
    for(const d of [.313,3.257,6.491,depth-.313]){
      body.stone.quad(stone,vault(i,d-.073,.047),vault(i+1,d-.073,.047),
        vault(i+1,d+.073,.047),vault(i,d+.073,.047))
      for(const s of sides){
        const a=d+s*.073
        trim.stone.quad(stone,vault(i,a,.047),vault(i+1,a,.047),vault(i+1,a),vault(i,a))
      }
    }
  }
  const corner=(s:number)=>point(g.x+s*g.w*.5,0)
  const end=(s:number)=>point(g.end+s*g.span*.5,depth)
  for(const s of sides){
    const f=s<0?along(corner(s),end(s)):along(end(s),corner(s))
    const span=dist(corner(s),end(s))
    wall(plaster,white,f,0,span,-.037,spring)
    body.stone.box(0x938271,f,span*.5,.34,.002,span,.766,.056)
    trim.wood.box(oak,f,span*.5,.748,.023,span,.056,.064)
    for(const d of [.313,3.257,6.491,depth-.313]){
      const u=d*span/depth
      body.stone.box(stone,f,u,spring*.5,.014,.147,spring,.078)
      trim.stone.box(white,f,u,spring-.026,.025,.225,.102,.094)
    }
    if(s===(g===lane?-1:1)){
      const u=span*.497
      body.wood.box(0x382d24,f,u,1.121,.034,1.391,2.246,.077)
      leaf(work,along(f.point(u-.562,.075),f.point(u+.523,.075)),1.124,.033,2.023,0x405045)
      for(const e of sides)trim.wood.box(oak,f,u+e*.624,1.041,.089,.111,2.104,.126)
      trim.wood.box(oak,f,u,2.144,.103,1.447,.134,.137)
      lantern(work,f,span*.798,2.455,.468,.604)
    }
  }
  body.get('graniteSetts').quad(0xb7aa93,face.pos(-g.w*.5,.005,0),rear.pos(g.span*.5,.005,0),
    rear.pos(-g.span*.5,.005,0),face.pos(g.w*.5,.005,0),g.w*.44,depth*.422)
}

export function passages(work:YardWork){
  for(const g of gates)tunnel(work,g)
}

import {along,type Frame,type P} from '../geometry'
import {arch,archFace,sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {frame,leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {glass,opened} from '../windows'
import type {YardWork} from '../wing'
import {chalk,eaves,lead,pewter} from './roof'

export function level({body,trim}:YardWork,f:Frame,holes:Hole[],x:number,bottom:number,width:number,h:number,id:number,frame=chalk,trimColour?:number){
  holes.push({x,y:bottom,w:width,h})
  sash(body,trim,f,{x,y:bottom,width,h,id,frame,trim:trimColour})
}

type Elevation={
  width:number,top:number,colour:number,rows:P[],bays:number,id:number,
  cuts?:Hole[],frame?:number,formal?:boolean,trimColour?:number,plain?:boolean,open?:boolean
}

// A lower casement can catch the sun at a different angle to the house.
// The glass shader removes that half's bars when its leaf swings out.
function upper({body,trim}:YardWork,f:Frame,o:Hole,id:number,c:number,swing:number){
  const {x,y,w,h}=o,p=f.pos,l=x-w*.5,r=x+w*.5
  recess(body.stone,f,o,0xb6a488,.177)
  glass(body.panes,c,id,p(l,y,-.169),p(l,y+h,-.169),p(r,y+h,-.169),p(r,y,-.169),-1,true,swing)
  body.stone.box(0xb7a58d,f,x,y-.057,-.028,w+.227,.116,.352)
  for(const u of [l+.031,x,r-.031])trim.wood.box(c,f,u,y+h*.5,-.137,.061,h,.089)
  for(const t of [y+.031,y+h*.659,y+h-.037])trim.wood.box(c,f,x,t,-.124,w,.063,.078)
  if(!swing)return
  const pivot=x-swing*(w*.5-.028),bottom=y+.047,span=w*.5-.063,high=h*.609
  const angle=.854+id%7*.143
  const leaf=along(f.point(pivot,-.095),f.point(pivot+swing*Math.cos(angle),Math.sin(angle)-.095))
  const at=(u:number,v:number)=>leaf.pos(u,bottom+v,0)
  trim.get('crownGlass').quad(0xc8d1c5,at(0,0),at(0,high),at(span,high),at(span,0),1,3)
  for(const u of [.019,span-.019])trim.wood.box(c,leaf,u,bottom+high*.5,0,.043,high,.049)
  for(let i=0;i<4;i++)trim.wood.box(c,leaf,span*.5,bottom+high*i/3,0,span,i%3?.024:.049,.043)
}

export function elevation(work:YardWork,f:Frame,p:Elevation){
  const {body}=work,{width:w,top,colour,bays,cuts=[]}=p
  const space=w/bays
  const width=Math.min(1.195,space*.548)
  for(const [floor,[y,h]] of p.rows.entries()){
    for(let i=0;i<bays;i++){
      const x=space*(i+.5),id=p.id+floor*27+i
      if(p.plain){
        const l=x-width*.5,r=x+width*.5
        glass(body.panes,p.frame??chalk,id,f.pos(l,y,.013),f.pos(l,y+h,.013),f.pos(r,y+h,.013),f.pos(r,y,.013),-1,true)
        body.stone.box(0x9f907c,f,x,y-.055,.053,width+.165,.124,.189)
      }else if(p.trimColour)level(work,f,cuts,x,y,width,h,id,p.frame,p.trimColour)
      else{
        const o={x,y,w:width,h}
        cuts.push(o)
        upper(work,f,o,id,p.frame??chalk,p.open?opened(p.id,i,floor+1):0)
      }
    }
  }
  pierced(body.get('render'),f,w,colour,top,cuts)
  eaves(body,f,w,top,p.formal)
  return cuts
}

export function string({body}:YardWork,f:Frame,w:number,y:number,c=chalk){
  course(body.stone,c,f,-.014,w+.014,y,[
    [-.215,-.032],[-.215,.065],[-.171,.119],[-.104,.094],[-.076,.125],[-.019,.133],[.02,.185],[.09,.186],[.11,-.032]
  ])
}

export function downpipe({body,trim}:YardWork,f:Frame,x:number,top:number,n=.146){
  const p=(y:number,v=n)=>f.pos(x,y,v)
  rod(body.iron,pewter,p(.191),p(top-.653),.053,8)
  rod(body.iron,pewter,p(top-.653),p(top-.248,n+.176),.061,8)
  rod(body.iron,pewter,p(top-.248,n+.176),p(top-.018,n+.176),.088,8)
  rod(trim.iron,lead,p(.236),p(.119,n+.213),.065,8)
  for(let y=.396;y<top-.472;y+=2.524){
    trim.iron.box(lead,f,x,y,n*.5,.173,.077,n+.027)
    rod(trim.iron,0x444038,p(y-.043),p(y+.038),.067,8)
  }
}

export function door(work:YardWork,f:Frame,cuts:Hole[],x:number,y:number,w:number,h:number,c:number,run:number){
  const hole={x,y,w,h}
  cuts.push(hole)
  recess(work.body.stone,f,hole,0xb7a48a,.19)
  for(const s of sides)leaf(work,shifted(f,x-w*.25+s*w*.25,-.166),w*.5,y,h,c,s<0)
  frame(work,f,x,y,w,h)
  const count=Math.ceil(y/.198)
  for(let j=0;j<count;j++){
    const d=run*(count-j)/count
    work.body.stone.box(j===0?0x887869:0xa0917b,f,x,(j+.5)*y/count,d*.5-.006,w+.231,y/count+.02,d+.099)
    work.trim.stone.box(0xc0ad94,f,x,(j+1)*y/count-.023,d+.05,w+.249,.058,.099)
  }
}

// Spandrels close the rectangular wall cut above the arch. The depth
// belongs to the recess, which can take glass, a door or the guard porch.
export function arcade(work:YardWork,f:Frame,cuts:Hole[],hole:Hole,rise:number,depth:number,colour:number,dressed=false){
  const {body,trim}=work,{x,y,w,h}=hole,spring=y+h-rise,top=y+h
  cuts.push(hole)
  const at=archFace(f,x,spring,w*.5,rise)
  recess(body.stone,f,{x,y,w,h:h-rise},0xa69783,depth,true)
  const steps=16
  for(let i=0;i<steps;i++){
    const a=i*Math.PI/steps,b=(i+1)*Math.PI/steps
    const l=at(a,0,0),r=at(b,0,0)
    body.get('render').quad(colour,l,r,[r[0],top,r[2]],[l[0],top,l[2]])
    body.stone.quad(0x9e8d75,l,r,at(b,0,-depth),at(a,0,-depth))
  }
  if(dressed){
    arch(body.stone,0xd4c4a8,at,0,.273,-.043,.155,11)
    for(const s of sides){
      const u=x+s*(w*.5+.15),count=Math.round((spring-y)/.393)
      for(let j=0;j<count;j++)raised(trim.stone,0xcab899,f,u,y+(j+.5)*(spring-y)/count,-.037,
        .326,(spring-y)/count-.008,.151,.022)
      body.stone.box(chalk,f,u,spring+.006,.09,.476,.147,.194)
    }
  }
  return at
}

export function plinth({body}:YardWork,f:Frame,w:number,y=.563){
  wall(body.stone,0x8c7c69,f,0,w,-.084,y,.029)
  body.stone.box(0xb7a98f,f,w*.5,y,.04,w+.025,.089,.129)
}

import type {Frame} from '../geometry'
import {ash,clay,elevation,gabled,rows,stacks,teal} from '../holmen/yard/exterior'
import {face,type House} from '../holmen/yard/plan'
import {shifted,sides} from '../mason'
import {course,rod} from '../moulding'
import {casement,pierced} from '../palace/masonry'
import {pitched} from '../pitched'
import type {YardWork} from '../wing'
import {fod} from './site'
import {door,head} from '../holmplads/workrooms'
import {gunsmiths} from '../holmplads/gunsmiths'

const eave=21*fod,rise=3.884,paint=0xdeb978,cream=0xe6d7b6

// Bauer distinguishes two masonry projections from the old little dormers
// replaced with iron rooflights in 1839. The north projection has four bays.
function attic(work:YardWork,f:Frame,width:number,north:boolean){
  const {body}=work
  const bays=north?4:1,span=north?8.234:2.259,half=span/2
  const g=shifted(f,(width-span)/2,-.021)
  const head=eave+(north?2.151:1.817),peak=head+(north?1.304:.835)
  const lights=rows(span,bays,[[eave+.477,head-eave-.713]],1.077)
  pierced(body.get('render'),g,span,paint,head,lights,eave-.02)
  lights.forEach((v,i)=>casement(work,g,v,i,'attic',cream))
  const p=g.pos
  body.stone.tri(paint,p(0,head,0),p(half,peak,0),p(span,head,0))
  const run=north?5:3.424
  for(const s of sides){
    const x=half+s*half
    body.stone.tri(paint,p(x,eave,0),p(x,head,0),p(x,head,-run))
    const corner=p(x+s*.152,head,.178),top=p(half,peak,.178)
    body.roof.quad(clay,corner,top,p(half,peak,-run),p(x+s*.152,head,-run),half/2,run/2)
    rod(body.wood,cream,corner,top,.078)
  }
  body.stone.box(cream,g,half,head-.054,.041,span+.18,.176,.193)
}

function skylights({body,trim}:YardWork,f:Frame,width:number,depth:number,north:boolean){
  const slope=rise/(depth/2+.331)
  for(const i of [2,5,8,11,14]){
    if(north&&i===8)continue
    const x=width*i/16
    const p=(u:number,d:number,h=0)=>f.pos(x+u,eave+(d+.331)*slope+h,-d)
    const pane=(w:number,a:number,b:number,z:number,c:number)=>
      body.iron.quad(c,p(-w,a,z),p(-w,b,z),p(w,b,z),p(w,a,z))
    pane(.452,1.282,2.211,.045,0x443d36)
    pane(.376,1.349,2.142,.068,0x627171)
    rod(trim.iron,0x342f28,p(0,1.309,.085),p(0,2.166,.085),.02,4)
    rod(trim.iron,0x342f28,p(-.409,1.74,.083),p(.409,1.74,.083),.02,4)
  }
}

// South faces the yard, west the ferry steps. Each gable has a door and
// four lights below five windows. The guard entered from the west end.
export function guardSchool(work:YardWork,h:House){
  const {body}=work
  const top=eave+rise
  pitched(body,h.p,eave,rise,clay,.327)
  stacks(work,h,top,[.5,.792])
  for(let i=0;i<4;i++){
    const {w,f}=face(h,i)
    const lights=rows(w,i%2?5:16,[[.937,1.851],[3.973,1.902]],1.168)
    if(i===2){
      for(const light of lights.slice(2,16))light.type='clear'
    }else if(i===3){
      lights[0].type=lights[1].type='clear'
      lights[2]={x:w/2,y:.012,w:door*2,h:head,type:'passage'}
      for(const s of sides)body.stone.box(cream,f,w/2+s*(door+.067),head/2,.021,.135,head,.19)
      course(body.stone,cream,f,w/2-door-.21,w/2+door+.21,head+.08,[[-.067,0],[.073,.1],[.116,.245],[.166,.245],[.177,0]])
    }else{
      const j=i===0?8:2,x=lights[j].x
      lights[j]={x,y:.341,w:1.314,h:2.447,type:'door',tone:teal}
      for(const s of sides)body.stone.box(cream,f,x+s*.724,1.565,.021,.135,2.493,.19)
      course(body.stone,cream,f,x-.889,x+.889,2.803,[[-.067,0],[.073,.1],[.116,.245],[.166,.245],[.177,0]])
    }
    elevation(work,f,w,{paint,eave,base:.312,sash:0xd9cdae,cap:cream,drain:true},lights)
    body.stone.box(cream,f,w/2,3.346,.024,w,.156,.186)
    if(i%2===0)skylights(work,f,w,h.depth,i===2)
    if(i>=2)attic(work,f,w,i===2)
  }
  gunsmiths(work)
}

// The little masonry store east of the mast pond predates the 1847
// conversion to saltpetre storage. The shutters use its later survey.
export function materialHouse(work:YardWork,h:House){
  const {body}=work
  const top=9.5*fod,ochre=0xc99f68
  for(let i=0;i<4;i++){
    const {w,f}=face(h,i)
    const lights=rows(w,i===3?3:i===0?1:0,[[1.048,1.169]],1.057)
    for(const light of lights){
      light.type='hatch'
      light.tone=0x5d5643
    }
    if(i===3){
      lights[1]={x:w/2,y:.138,h:2.24,w:1.495,type:'hatch',tone:0x45473c}
      body.wood.box(0x573d2d,f,w/2,2.462,.011,1.96,.171,.189)
    }
    elevation(work,f,w,{paint:ochre,eave:top,base:.127,cap:ash},lights)
  }
  gabled(work,h,top,2.56,0x994e34,ochre)
}

import type {Group} from 'three'
import {sides,Work} from '../mason'
import {course,raised,rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {pierced} from '../palace/masonry'
import type {YardWork} from '../wing'
import {passages} from './arches'
import {fittings} from './cabinets'
import {lantern} from './lamps'
import {axis,centre,entry,gates,lane,rise,spring,street,streetWidth,yard} from './plan'
import {door,green,ivory,shopShell,windows} from './room'
import {service} from './service'
import {swan} from './swan'
import {front,upstairs} from './upper'

const ochre=0xc9af86,ash=0xd6c197
const ground=4.416

function streetWall(work:YardWork){
  const {body,trim}=work
  const arches=gates.map(g=>({x:g.x,w:g.w,y:0,h:spring+rise}))
  const holes=[...windows,door,...arches].map(o=>({...o,x:o.x-street.l}))
  pierced(body.get('render'),front,streetWidth,ochre,ground,holes)

  // V-jointed ashlar at street level. The joints run into the fan of
  // stones over each passage and end at the projecting sill course.
  const [a,b]=windows
  const fields=[
    [yard.x+yard.w*.5+.138,a.x-a.w*.5-.093],
    [a.x+a.w*.5+.092,entry.x-entry.w*.5-.227],
    [entry.x+entry.w*.5+.227,b.x-b.w*.5-.092],
    [b.x+b.w*.5+.092,lane.x-lane.w*.5-.138]
  ]
  for(const [l,r] of fields){
    const span=r-l
    for(let j=0;j<9;j++){
      raised(body.stone,j<2?0xa69277:ash,axis,(l+r)*.5,.394*(j+.5),-.011,span,.388,.058,.011)
    }
    body.stone.box(0x8f806b,axis,(l+r)*.5,.191,.047,span,.4,.121)
  }
  for(const y of [3.761,4.344]){
    course(body.stone,0xdac99f,front,0,streetWidth,y,[
      [-.076,-.023],[-.076,.071],[-.042,.084],[-.025,.154],[.021,.151],[.038,.106],[.06,-.018]
    ])
  }
  for(const s of sides){
    const u=entry.x+s*1.152
    lantern(work,axis,u,2.617,.762,.931)
    for(const h of [2.474,2.797])trim.iron.box(0x60533e,axis,u,h,.267,.182,.067,.198)
    rod(trim.stone,ivory,axis.pos(u-.126,3.551,.207),axis.pos(u+.126,3.551,.207),.043)
  }
  raised(body.wood,green,axis,entry.x,3.772,.129,3.173,.417,.181,.036)
  raised(trim.wood,green,axis,4.742,1.701,.046,.342,.274,.049,.015)
  trim.drain(front,streetWidth,entry.x-street.l,711)
}

// Built identically for the lighting pass and the walking scene. The
// painted name and street number are applied separately at runtime.
export function house(parent:Group){
  const work={body:new Work(),trim:new Work()}
  const cloth=new Textiles()
  streetWall(work)
  passages(work)
  upstairs(work,cloth)
  service(work,cloth)
  swan(work)
  cloth.finish(work.trim.group)
  work.body.finish(parent,'Svane-Apotheket',centre,277)
  work.trim.finish(parent,'Peder Madsens Gang',centre,74)
  const shop={body:new Work(),trim:new Work()}
  shopShell(shop)
  fittings(shop)
  shop.body.finish(parent,'Østergade No. 71',centre,92)
  shop.trim.finish(parent,'Apothekets Dør',centre,48)
}

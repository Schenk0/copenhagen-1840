import type {Group} from 'three'
import {dress} from '../models'
import {resident} from '../crowd'
import {groundContact} from '../traffic'
import {booths,type Booth} from './booths'
import {Joiner,counterTop,shed} from './woodwork'
import {pitch} from './pitches'
import {sell} from './trade'
import {pt} from './site'

const sellers=[
  3,1,0,9,1,0,3,0,18,1,0,3,1, 1,3,0,18,1,3,0,1,3,17,0,1,
  3,1,0,9,0,3,0,1,0,18,1,3,1,0, 0,1,3,0,9,1,0,
  8,3,17,14,18,9,1, 17,8,9,3,16,18,15,
  2,8,1,0,3,9,0,17,0,1, 18,5,4,0,3,2,8,9,3,18,4,2,
]
const customers=new Map([
  [1,11],[4,9],[8,3],[11,7],[14,17],[18,8],[20,11],[24,4],[26,6],[32,7],[35,9],
  [41,7],[43,19],[47,11],[49,8],[51,19],[54,2],[57,4],[61,9],[65,11],[69,18],
  [71,1],[74,2],[77,17],[79,7],[81,8],
])

function trading(o:Booth){
  const {g,id}=o
  const heading=Math.atan2(g.dz,-g.dx)
  const seller=sellers[id]
  if(o.roof==='basket'){
    const put=dress(g)
    put('trestle',0,.02,-.767,0,[.724,1,.781])
    resident(g.point(0,-.767),heading,seller,'sell')
    put('stand',-.032,.02,.097,id,.834)
    put('eggs',-.032,.425,.097,id,.846)
    put('greens',-.747,.017,-.015,id+.408,.924)
    put('asparagus',.724,.026,-.074,.12,.934)
    put(id%2?'wicker':'potatoes',1.125,.022,-.743,id*.11,.863)
    put(id%3===0?'sack':'bundle',-1.153,.021,-.745,id*.317,.772)
  }else if(seller){
    const shift=.103*Math.cos(3.876*id)
    const intent=id%5===1?'browse':id%4===0?'talk':'tend'
    resident(g.point(shift,-.622),heading-.162*Math.sin(1.165*id),seller,intent)
  }
  const customer=customers.get(id)
  if(customer){
    const talking=customer===19||customer===11||customer===7||id%2===1
    const u=talking?.32*Math.sin(id*2.88):.11
    resident(g.point(u,talking?1.076:.755),heading+Math.PI-u*.38,customer,talking?'talk':'browse')
  }
}

export function market(parent:Group){
  const sections=[pt(23,-28),pt(-6,-2),pt(25,34),pt(26,3),pt(86,-23),pt(73,5)]
  const groups=sections.map(()=>new Joiner())
  for(const o of booths){
    const {id,g,w,depth}=o
    const b=groups[id<13?0:id<25?1:id<39?2:id<60?3:id<70?4:5]
    if(o.hut)shed(b,o)
    else if(o.roof!=='basket')pitch(b,o)
    groundContact(g.point(0,-depth*.5),Math.atan2(g.dz,g.dx),w,depth,o.hut?.824:.273)
    if(!o.open)continue
    if(o.roof!=='basket'){
      counterTop(b,o)
      sell(b,o)
    }
    trading(o)
  }
  groups.forEach((b,i)=>b.assemble(parent,'Nicolai · boder '+i,sections[i]))
}

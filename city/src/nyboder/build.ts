import type {Group} from 'three'
import {Batch,dist,type P} from '../geometry'
import {finishDomestic} from '../backyards/domesticPlants'
import {households} from '../raeve77/street'
import {Work} from '../mason'
import {home,hospital,post,pt,rows,school,stores,watch,yards} from './site'
import {attach,terrace} from './terrace'
import {cottage,garden} from './home'
import {guardhouse,wings} from './watch'
import {hospitalYard} from '../raeve77/wards'
import {neighbours} from './neighbours'
import {interiors} from './house'
import {yard} from './yard'

function works(){
  return {body:new Work(),trim:new Work()}
}

export function buildNyboder(parent:Group){
  let start=0
  for(const end of [4,10,16,22,26,30,34,36,38,44,50,53]){
    const w=works()
    const houses=rows.slice(start,end)
    const numbers=new Batch()
    for(const r of houses)terrace(w,r,numbers)
    for(let i=start/2;i<Math.floor(end/2);i++)garden(w,yards[i],i)
    if(houses.includes(home.l)){
      cottage(w,home.l)
      cottage(w,home.r)
    }
    households(w.trim,houses)
    attach(numbers,w.trim)
    finishDomestic(w.trim)
    const points=houses.flatMap(({f,width,deep})=>[f.point(0,-deep/2),f.point(width,-deep/2)])
    const centre:P=[0,0]
    for(const [x,z] of points){
      centre[0]+=x/points.length
      centre[1]+=z/points.length
    }
    const radius=Math.max(...points.map(p=>dist(p,centre)))
    w.body.finish(parent,'Nyboder · længer',centre,radius+588)
    w.trim.finish(parent,'Nyboder · gårde',centre,radius+53)
    start=end
  }
  const west=works(),east=works()
  guardhouse(west)
  hospitalYard(west,hospital)
  wings(east,school,'school')
  wings(east,stores,'store')
  wings(east,[post],'powder')
  for(const [w,p] of [[west,watch.f.point(0,22)],[east,pt(1044,302)]] as const){
    w.body.finish(parent,'Nyboder · Søetaten',p,846)
    w.trim.finish(parent,'Nyboder · Søetaten',p,211)
  }
  interiors(parent)
  neighbours()
  yard(parent)
}

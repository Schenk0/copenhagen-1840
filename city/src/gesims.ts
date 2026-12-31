import {hasGesims,hasPots,roofline} from './attics'
import type {Front} from './designs'
import {along,dist,type P} from './geometry'
import {dress} from './models'
import {roofForm} from './roofs'
import {wingLights} from './wahl/roof'

// Models are registered once. The walls, glass and roof pitches in
// attics.ts can then come and go as a street block enters view.
export function mountGesims(front:Front,plan:P[]){
  if(!hasGesims(front))return
  const {face,h,high,rise,address,seed,tile}=front
  const form=roofForm(front,plan)
  const {stacks,windows}=roofline(front,form)
  const put=dress(face),lot=address?.lot
  const wings=wingLights(front)
  if(wings)for(const x of wings.centres){
    put('kvistArch',x,wings.spring,wings.outset,0,[wings.radius/.87,1,.91],0,0,0xe8edfa)
  }
  const wash=lot===113||lot===120||lot===124?0xf9eedf:0xffffff
  const clay=tile<0x500000?0xb3cede:tile<0x700000?0xd4e1f3:0xfff6f1
  const crest=(a:P,b:P,y:number,r:number)=>{
    const place=dress(along(a,b))
    const length=dist(a,b),count=Math.max(1,Math.round(length/2))
    const pitch=length/count
    for(let i=0;i<count;i++)place('tiledCrest',i*pitch,y-.059*r,0,0,[pitch/2,r,r],0,0,clay)
  }
  for(const [a,b] of form.ridges())crest(a,b,h+rise,1)
  for(const [i,{x,height,size}] of stacks.entries()){
    const {u,foot}=form.chimney(x)
    const tint=(seed+i)%3===1?0xf7ece1:0xffffff
    put(hasPots(front,i)?'stackPots':'stackHead',u,foot+height,-high,0,[size,1,1],0,0,tint)
  }
  for(const {wall,x,n,half,eave,peak} of windows){
    if(!wall&&lot===119){
      put('kvistArch',x,eave+.098,n)
      continue
    }
    const lift=peak-eave+.012
    const reach=lot===112?1.27:lot===113||lot===7?1.16:lot===121?.93:1
    if(wall){
      const shoulders=lot===107||lot===108||lot===110||lot===111||lot===112||lot===118||lot===121||lot===124
      put(shoulders?'pladsRake':'gableTie',x,eave+.046,n,0,[half/3.2,lift/2.95,reach],0,0,wash)
      if(lot===112)put('loftWinch',x,peak-1.438,n)
    }else{
      put('kvistHead',x,eave+.046,n,0,[half/.67,lift/.369,1],0,0,wash)
    }
    const crown=peak+.058
    const back=-(crown-h)*high/rise
    crest(face.point(x,n+(wall?.423*reach:.281)),face.point(x,back),crown,wall?.86:.64)
  }
}

import data from '../assets/market/awnings.bin'
import type {Batch,Frame} from './geometry'
import type {MarketAwning,MarketCloth} from './marketCloth'
import {beam} from './timbers'
import {rod} from './moulding'

const {sin,cos,PI}=Math

// Blender settles a long cut for the shopfronts and a narrower cut for
// the gables. Each fold is a signed displacement in millimetres from a
// sheet wrapped over a slack cord. Keep the corner and seam pins exact.
function cut(offset:number){
  const cols=data[offset],slope=data[offset+1],rows=slope+data[offset+2]
  const count=3*(cols+1)*(rows+1)
  const folds=new Int8Array(data.buffer,data.byteOffset+offset+3,count)
  return {cols,slope,rows,folds,end:offset+3+count}
}
const long=cut(0),short=cut(long.end)

export function shade(cloth:MarketCloth,wood:Batch,iron:Batch,f:Frame,front:number,w:number,
  eaves:number,id:number,spec:MarketAwning){
  const gable=id>=100
  const {cols,slope,rows,folds}=gable?short:long
  const {fall,depth,drop,tilt,side,sag}=spec
  const {pos}=f
  const width=w+.071,start=front+.148
  const h=eaves+(gable?.102:.042)
  const reverse=id%2===1
  const rail=(u:number,v:number)=>h-v*(fall+(u-.5)*tilt)
  cloth.patch(cols,rows,width,spec,(u,t)=>{
    const i=Math.round((reverse?1-u:u)*cols),j=Math.round(t*rows)
    const k=3*(i*(rows+1)+j)
    const v=Math.min(1,j/slope),a=Math.max(0,(j-slope)/(rows-slope))
    const span=sin(PI*u)
    const x=(u-.5)*width+(reverse?-1:1)*folds[k]*.001
    const n=start+v*depth+folds[k+1]*.001
    const y=rail(u,v)-v*sag*span-a*drop+folds[k+2]*.001
    // The hem hangs free below the stay line. The sheet between the rails
    // catches the same gust but cannot lift at its pinned edges.
    return {p:pos(x,y,n),grain:[u*width,v*depth+a*drop],hem:(1-v)*depth+(1-a)*drop,
      slack:span*(.17*sin(PI*v)+.61*a)}
  })

  // Laced triangular gusset on the exposed side of a few frames. The lower
  // edge follows the diagonal brace so it stays out of the walking lane.
  if(side){
    const x=side*width*.5
    cloth.patch(20,8,depth,{...spec,braid:1},(u,v)=>{
      const draw=(1-u)**2*.387+.109
      const fold=sin(u*19+.73*v)+.49*cos(u*34-2.1*v)
      const bell=sin(PI*u)*v
      const y=rail((side+1)*.5,u)-draw*v-.041*bell+.018*fold*bell
      return {p:pos(x+side*bell*(.063+.041*fold),y,start+u*depth-.101*(1-u)*v),grain:[u*depth,v*draw],
        slack:bell*.248,hem:(1-v)*draw}
    })
  }
  beam(wood,0x714b31,pos(-width/2,h-.047,start),pos(width/2,h-.047,start),.088,.091)
  for(const s of [-1,1]){
    const x=s*w*.5
    const head=rail((s+1)*.5,1)
    const heel=pos(x,h-.053,front+.011)
    const tip=pos(x,head-.054,start+depth)
    beam(wood,0x926942,heel,tip,.063,.078,.008)
    // Keep the pivot against the upright. A short knee braces the first
    // part of the arm without cutting across a walker's head.
    const pivot=eaves-.392
    const seat=pos(x,rail((s+1)*.5,.29)-.078,start+.29*depth)
    beam(wood,0x80563b,pos(x,pivot,front+.061),seat,.061,.072,.009)
    iron.box(0x584638,f,x,pivot,front+.059,.082,.189,.054)
    rod(iron,0x342e23,pos(x-.043,pivot,front+.088),pos(x+.043,pivot,front+.088),.015)
    if(gable)beam(wood,0x77523c,pos(x,eaves-.147,front+.038),heel,.084,.085,.008,f)
    // A turn of cord holds the projecting ends of the timbers together.
    const knot=pos(x,head-.078,start+depth+.04)
    for(const lean of [-1,1]){
      rod(wood,0xb09a6b,pos(x+lean*.044,head+.006,start+depth-.069),knot,.016,5)
    }
    rod(wood,0x967649,knot,pos(x+.024,head-drop-.079,start+depth+.025),.01,4)
  }
}

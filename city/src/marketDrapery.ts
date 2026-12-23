import type {Batch,Frame} from './geometry'
import type {MarketCloth} from './marketCloth'
import {rod} from './moulding'

const {sin,cos,PI}=Math
const flax=0xefe1bd, russet=0x985139, deep=0x37536e

// Full garments for the second-hand dealers. A broad wooden peg supports
// the shoulders. The back, lapels and sleeves sag from one attachment.
export function garment(cloth:MarketCloth,wood:Batch,iron:Batch,f:Frame,
    x:number,h:number,n:number,id:number,scale=1){
  const [field,trim]=[[0xc18a4d,0x71442d],[deep,0x20323d],[flax,0xbda381],
    [0x536855,0x344c39],[russet,0x623626]][id%5]
  const coat={field,trim,braid:4},plain={field,trim:field,braid:4}
  const collar={field:trim,trim,braid:4}
  const s=scale
  const length=id===3?.762:id===2?.948:1.168
  const hook=f.pos(x,h,n)
  rod(iron,0x51412e,hook,f.pos(x,h-.087,n+.016),.011)
  for(const sign of [-1,1]){
    rod(wood,0x855634,f.pos(x,h-.067,n+.011),f.pos(x+s*sign*.212,h-.153,n+.02),.017)
  }
  const position=(u:number,y:number,d:number)=>f.pos(x+s*(u+.04*y*y*sin(id+1.71)),
     h-.042-s*y,n+s*(d+.016+.035*y))
  // Folds widen and twist below the waist. The fronts part under a collar.
  cloth.patch(56,28,1.19,coat,(u,v)=>{
    const y=length*v
    const gap=.073+.91*Math.max(0,1-y*3.1)**2+.266*Math.max(0,y-.48)
    const a=gap+u*(2*PI-2*gap),c=cos(a)
    const width=.218-.145*Math.max(0,1-y*10)-.059*sin(Math.min(1,y*1.1)*PI)**2+.062*y*y
    const wrinkle=.019*sin(9*a+.49*sin(y*5.2+id+a))+.008*cos(17*a-y*4.76+.353*id)
    const drape=.021*sin(3*a+.724*id)
    const w=width+wrinkle*(.35+.65*v)
    const rise=.025*sin(a)**2*Math.max(0,1-y*7)+v*v*(wrinkle*.79+drape)
    const depth=(.072+wrinkle+.018*sin(3*a+.237*id))*c
    return {p:position(w*sin(a),y+rise,depth),grain:[u*1.19,y],slack:.26*v*v,hem:length-y}
  })
  for(const sign of [-1,1]){
    cloth.patch(15,18,.365,plain,(u,v)=>{
      const a=2*PI*u,y=.119+.59*v
      const r=.057+.006*sin(v*PI*1.24)-.024*Math.max(0,1-7*v)+.004*sin(v*16.1+sign)
      const pleat=.005*sin(a*4+v*1.97)+.007*cos(a*3+v*3.16+.487*id)
      const arm=.189+.044*sin(v*PI*.93)+.022*v+.005*sign*cos(v*PI*2)
      const z=cos(a)*(r+pleat)+.042*v+.018*sin(v*PI)
      return {p:position(sign*arm+(r+pleat)*sin(a),y+.008*cos(a),z),grain:[u*.365,y],
        slack:.145*v*v,hem:(1-v)*.59}
    })
    cloth.patch(5,12,.112,collar,(u,v)=>{
      const left=.052+.092*sin(v*PI)+.013*u
      const right=.017+.039*cos(v*PI*.723)
      const y=.017+v*.335+.019*(1-u)*sin(2*PI*v)
      const d=.075+.022*sin(PI*u)+.021*sin(v*PI*.68)-.018*v
      return {p:position(sign*(left*u+right*(1-u)),y,d),grain:[.112*u,y],slack:.052*v*v,hem:.314}
    })
  }
}

// A long coarse cloth shade tied back against the corner upright.
export function curtain(cloth:MarketCloth,wood:Batch,iron:Batch,f:Frame,h:number,edge:number){
  const width=.978
  const x=edge-.083,n=.131
  for(const u of [edge-.047,edge-width+.07]){
    rod(iron,0x51412e,f.pos(u,h-.09,0),f.pos(u,h-.09,n),.014)
  }
  rod(wood,0x84633e,f.pos(edge,h-.094,n),f.pos(edge-width,h-.094,n),.019)
  const spec={field:flax,trim:russet,braid:4}
  const length=h-1.071
  cloth.patch(47,22,width,spec,(u,v)=>{
    const tie=Math.min(1,Math.abs(v-.585)*1.71)
    const spread=.137+(width-.137)*tie
    const fold=sin(u*31.57+v*1.85-.133)+.44*sin(u*61.5-v*3.88)
    const d=(.019+.039*tie)*fold+.083*v+.013*cos(v*5.72+u*6.272)
    const dist=(u-.5)*spread+.5*width*tie+.032
    const y=v*length+sin(PI*v)*(.191*u*tie+.008*fold)+.009*fold*v**3
    return {p:f.pos(x-dist,h-.076-y,n+d),grain:[u*width,v*length],slack:.296*Math.max(0,v-.58),hem:length-y}
  })
  const at=h-.076-length*.585
  const knot=f.pos(x-.154,at-.026,n+.075)
  rod(wood,0x8c704a,f.pos(edge,at,.068),knot,.016)
  rod(wood,0x876b42,knot,f.pos(x-.081,at-.058,.041),.016)
}

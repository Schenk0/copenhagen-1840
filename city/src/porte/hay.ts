import {DoubleSide,MeshStandardMaterial,Vector2} from 'three'
import {Batch,random,type Frame} from '../geometry'
import {straw} from '../gutter'
import {sides} from '../mason'
import {rod} from '../moulding'
import {texture} from '../surfaces'
import type {YardWork} from '../wing'
import reed from '../../assets/defence/thatch.webp'
import reedNormal from '../../assets/defence/thatch-n.webp'

export const reedMaterial=new MeshStandardMaterial({
  map:texture(reed,true),normalMap:texture(reedNormal),normalScale:new Vector2(.79,.79),
  side:DoubleSide,roughness:.964,vertexColors:true
})

// Loose straw bulges through the stakes. Ropes compress it along the two
// points where the load is lashed to the cart. No rectangular machine bales.
export function hay({body,trim}:YardWork,f:Frame,seed:number){
  const r=random(seed),stubble=new Batch(),threads=trim.get('chips')
  const bands=[1.31,1.53,1.74,2.01,2.25,2.48,2.67,2.76]
  const wide=[.655,.93,1.047,1,.89,.76,.49,0]
  const top=(t:number)=>Math.sin(Math.PI*t)
  const pinch=(x:number)=>1-.089*Math.exp(-62*(Math.abs(x)-.85)**2)
  const width=(x:number,j:number)=>wide[j]*(1-.108*x*x)*pinch(x)
  const height=(x:number,j:number)=>1.24+(bands[j]-1.24)*(1-.057*x*x)*pinch(x)+.041*top(x*1.6)
  const point=(x:number,j:number,s:number)=>f.pos(x,height(x,j),s*width(x,j))
  for(const s of sides){
    for(let i=0;i<20;i++){
      const l=(i-10)*.161,h=l+.161
      for(let j=1;j<bands.length;j++){
        stubble.quad(0xfedb8e,point(l,j-1,s),point(l,j,s),point(h,j,s),point(h,j-1,s),.28,.431)
        for(let k=0;k<4;k++){
          const x=l+r()*.181,y=height(x,j-1),n=s*width(x,j-1)
          const tone=r()<.5?0xc19453:0xd9b877
          threads.tri(tone,f.pos(x,y,n),f.pos(x+.011,y+.025,n),
            f.pos(x+r()*.341-.162,y-.138+r()*.186,n+s*(.051+r()*.162)))
        }
      }
    }
    const edge=s*1.61
    for(let j=1;j<bands.length;j++)stubble.quad(0xdbc083,
      point(edge,j-1,-1),point(edge,j,-1),point(edge,j,1),point(edge,j-1,1),1.37,.427)
    for(const x of [-.85,.85]){
      const knot=(j:number)=>f.pos(x,height(x,j)+.014,s*(width(x,j)+.011))
      for(let j=1;j<wide.length;j++)rod(body.wood,0x765739,knot(j-1),knot(j),.019)
      rod(body.wood,0x68513b,knot(0),f.pos(x,.878,s*.582),.021)
    }
    for(const x of [-1.23,-.163,1.13]){
      rod(body.wood,0x684a2d,f.pos(x,.981,.688*s),f.pos(x,2.279,1.066*s),.052)
      straw(threads,f,x,s*1.163,1.2,r)
    }
  }
  stubble.mesh(body.group,reedMaterial)
}

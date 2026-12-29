import {along,dist,type P,random} from '../geometry'
import {sweptSand} from '../amalienborg/traffic'
import {rows as navalRows,door} from '../nyboder/site'
import {courts,fruitTrees,gardens,ranges,stores} from './layout'

// Red carries wheel wear and green the sheltered edges of buildings.
// Their overlap gives the paving shader a footprint for earth and moss
// without asking for another texture unit on laptops.
export function yardMarks(){
  const span=48
  const cells=new Map<number,number[][]>()
  const key=(x:number,z:number)=>Math.floor(x/span)+Math.floor(z/span)*128
  const ink=['#232600','#434900','#587b00','#539900','#8a4900','#da3700']
  function stamp([x,z]:P,angle:number,a:number,b:number,layer:number){
    const id=key(x,z)
    let set=cells.get(id)
    if(!set){set=ink.map(()=>[]);cells.set(id,set)}
    set[layer].push(x,z,a,b,angle)
  }
  const r=random(728871)
  function bed(a:P,b:P,depth:number,planting:boolean){
    const f=along(a,b),w=dist(a,b),angle=Math.atan2(f.dz,f.dx)
    const centre=f.point(w*.5,-depth*.5)
    stamp(centre,angle,w*.712+.77,depth*.785+.93,0)
    stamp(centre,angle,w*.664+.41,depth*.679+.66,1)
    for(let i=0;i<5;i++){
      const p=f.point((.15+.7*r())*w,-r()*depth)
      stamp(p,angle+r()*.701,.778+r()*1.942,.383+r()*.997,planting?2+i%2:4+i%2)
    }
  }
  for(const [[a,b,,d]] of gardens)bed(a,b,dist(a,d),true)
  for(const [,[[a,b],k]] of courts)bed(a,b,3.729,k===8||k===9||k===11)
  for(const [,[centre,scale]] of fruitTrees){
    const angle=r()*Math.PI
    for(let i=0;i<4;i++)stamp(centre,angle,scale*(4.51-i),scale*(3.897-i),i)
  }
  for(const [p] of [...ranges,...stores]){
    for(let i=0;i<4;i++){
      const a=p[i],b=p[(i+1)%4]
      const f=along(a,b),w=dist(a,b),angle=Math.atan2(f.dz,f.dx)
      const n=Math.ceil(w/2.39)
      for(let j=0;j<n;j++){
        const at=f.point((j+r())*w/n,0)
        stamp(at,angle,1.08+1.53*r(),.611+1.074*r(),0)
        stamp(at,angle,1.117+r(),.318+r()*.732,1)
        stamp(at,angle,.848+r(),.284+r()*.401,r()<.52?2:3)
      }
    }
  }
  // In Nyboder the old fill settled under the paving. Leave uneven
  // patches of sand in the hollows and runs of wear at the thresholds.
  for(const row of navalRows){
    const {f,width,count,deep}=row
    const angle=Math.atan2(f.dz,f.dx)
    for(let i=0;i<count;i++){
      const u=door(row,i)
      stamp(f.point(u,.419),angle+.25-r()*.5,.414+r()*.727,.816+r()*.562,4)
      if(r()<.48){
        const p=f.point(u+r()*1.367,1.97+r()*1.431)
        const a=angle+r()*.634-.312
        const l=.81+2.436*r(),w=.431+r()*.781
        stamp(p,a,l*1.22,w*1.2,0)
        stamp(p,a,l,w,1)
        stamp(p,a,l*(.4+.42*r()),w*.76,r()<.45?2:4)
      }
    }
    for(const x of [0,width]){
      for(let j=0;j<4;j++){
        stamp(f.point(x+(r()-.5)*1.433,-deep*r()),angle,.597+r(),1.72+r()*1.25,j)
      }
    }
  }
  sweptSand(stamp)
  return {span,ink,cells}
}

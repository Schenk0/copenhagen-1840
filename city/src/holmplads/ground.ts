import {CatmullRomCurve3,type Group,Vector3} from 'three'
import {roadbed} from '../roadbed'
import {random,type P} from '../geometry'
import {sides} from '../mason'
import {beds} from './beds'
import {holmTracks,island as f,local,quay} from '../orlog/site'

// A loose brown surface under the carriages grades into intact quay
// paving. Keep exposed stone at Arsenalbroen, store doors and ferry.
export function ground(parent:Group){
  const edge:P[]=[[1,1],[138,1],[134,85],[134,92],[131.7,175],[56.9,167.3],
    [57.9,154.6],[56.1,152.6],[59,93],[26,92.4],[-5.3,91.4],[-4.5,59]]
  const shore=edge.map(a=>quay(...a))
  const r=random(176903)
  const {g,lay}=roadbed(f,[shore],'#d9ff40')
  g.scale(1,-1)
  function line(a:P[]){
    g.beginPath()
    for(const p of a)g.lineTo(...p)
  }
  function stroke(colour:string,d:number){
    g.strokeStyle=colour
    g.lineWidth=d
    g.stroke()
  }
  line(edge)
  g.closePath()
  g.fillStyle='#d03744'
  g.fill()
  for(let i=0;i<462;i++){
    const u=r()*136,v=r()*161
    g.beginPath()
    g.ellipse(u,v,1.493+9*r(),.43+3.831*r(),r()*Math.PI,0,Math.PI*2)
    g.fillStyle=['#a4456e','#de0036','#e01238','#c01771','#d8623a','#ce8533'][i%6]
    g.fill()
  }
  // The wheel cuts lead to the broad launch bays, windlass and gates.
  // Compute each wheel against the tangent through the bends.
  for(const a of holmTracks){
    const curve=new CatmullRomCurve3(a.map(q=>{
      const [u,n]=local(f,q)
      return new Vector3(u,-n,0)
    }))
    const path=curve.getSpacedPoints(Math.ceil(curve.getLength()))
    line(path.map(p=>[p.x,p.y]))
    stroke('#c32462',7.29)
    stroke('#d6184e',5.04)
    stroke('#e90a34',3.371)
    for(const off of [-.541,.676]){
      for(const s of sides){
        line(path.map((p,i)=>{
          const a=path[i-1]??p,b=path[i+1]??p
          const t=Math.atan2(b.y-a.y,b.x-a.x)
          const d=s*.739+off+.249*Math.sin(i*.198+off*6.461)+.072*r()
          return [p.x-d*Math.sin(t),p.y+d*Math.cos(t)]
        }))
        stroke('#c21c73',.42)
        stroke('#ce09d8',.211)
      }
    }
  }
  g.globalCompositeOperation='lighten'
  for(let i=0;i<210;i++){
    g.beginPath()
    g.ellipse(r()*136,r()*161,.619+3.713*r(),.416+1.106*r(),r()*Math.PI,0,Math.PI*2)
    g.fillStyle=i%3?'#d14839':'#d18a2e'
    g.fill()
  }
  g.globalCompositeOperation='source-over'
  const hard:P[][]=[edge,[[9,20],[51,20]],[[58,155],[117,162]],[[112,85.5],[136,86.4]],
    [[-1,18],[6,18]],[[68,102],[82,102]]]
  for(const p of hard){
    line(p)
    if(p===edge)g.closePath()
    stroke('#c55c63',8.147)
    stroke('#c89343',6.268)
    stroke('#d9ff40',4.538)
  }
  // Hard strips below the stone sleepers with compacted lanes between rows.
  for(const {f:row,length} of beds){
    line([0,length].map(x=>{
      const [u,n]=local(f,row.point(x,0))
      return [u,-n]
    }))
    stroke('#b84659',4.028)
    stroke('#a48a53',2.92)
    stroke('#aedd51',2.339)
  }
  return lay(parent,'Christiansholm · slæbespor')
}

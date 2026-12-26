import {Vector3} from 'three'
import {walkingLine} from '../src/company'
import {rounds} from '../src/rounds'
import {dist,type P} from '../src/geometry'
import {footing,move} from '../src/world'

// Test the interpolated curves and both walkers' shoulders. Testing the
// vertices alone misses corners where a pair can clip a wall or a quay.
let metres=0,samples=0
const here=new Vector3(),ahead=new Vector3()
for(const [index,{points,wide}] of rounds().entries()){
  const path=walkingLine(points)
  const length=path.getLength()
  metres+=length
  const steps=Math.ceil(length/.32)
  let height=footing(points[0])
  for(let i=0;i<steps;i++){
    const u=i/steps
    path.getPointAt(u,here)
    path.getPointAt((u+.32/length)%1,ahead)
    const heading=Math.atan2(ahead.x-here.x,ahead.z-here.z)
    for(const k of wide?[-.586,0,.586]:[0]){
      const p:P=[here.x+k*Math.cos(heading),here.z-k*Math.sin(heading)]
      if(dist(p,move(p,0,0))>.005)throw new Error('Blocked on street round '+index+' at '+p)
      if(!k){
        const next=footing(p)
        if(Math.abs(next-height)>.276)throw new Error('Abrupt step on street round '+index+' at '+p)
        height=next
      }
      samples++
    }
  }
}
console.log('Verified',Math.round(metres),'m of walking circuits at',samples,'positions.')

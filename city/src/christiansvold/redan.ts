import land from '../../data/waters.json'
import {mix} from '../defence/topography'
import {local} from '../frelsers/site'
import {bridgeHead,position} from '../gates/site'
import {along,clamp,dist,type Frame,type P,type V} from '../geometry'

// Both perimeters clockwise so positive offsets point into the work.
export const western=land.amagerRavelin as P[]
export const eastern=(land.easternRavelin as P[]).slice().reverse()

type Add=(a:V,b:V,c:V)=>void
const profile=[[0,.029],[.77,.118],[3.34,1.841],[3.72,1.962],[4.553,1.943],[4.847,1.761],[6.79,.026]]

// Low parapets like the neighbouring mill banks, with a much shallower
// shoulder on the city side of the occupied island. The country mesh carries the
// yard, grass and road between the parapets.
export function redans(gate:Frame,add:Add){
  const outer=bridgeHead('amagerOuter')
  for(const ring of [western,eastern]){
    const empty=ring===eastern,scale=empty?2.36:1
    const rim=ring.map((p,i)=>{
      const a=along(ring[(i+ring.length-1)%ring.length],p),b=along(p,ring[(i+1)%ring.length])
      const m=scale/(1+a.dx*b.dx+a.dz*b.dz)
      return profile.map(([d]):P=>[p[0]+d*m*(a.dz+b.dz),p[1]-d*m*(a.dx+b.dx)])
    })
    for(const [i,p] of rim.entries()){
      const q=rim[(i+1)%rim.length]
      const count=Math.ceil(dist(p[0],q[0])/(empty?3.47:1.381))
      const row=(j:number)=>{
        const verts=p.map((v,k)=>mix(v,q[k],j/count))
        let rise=empty?1.82:1
        if(!empty){
          // Keep the entire cross section flat by the bridge heads and
          // the Bomhus. The drill yard extends behind the watch building.
          for(const at of verts){
            const [u,n]=position(gate,at)
            const yard=Math.max(u,-25-u,62-n,n-87)
            const side=n<75?u:position(outer,at)[0]
            const room=Math.min(yard,Math.abs(side)-5.87)
            if(room<.29)return
            rise=Math.min(rise,clamp((room-.97)/4.21,0,1))
          }
          rise*=clamp((position(gate,verts[0])[1]-60)/12,.197,1)
        }
        return verts.map((v,k):V=>{
          const [u,n]=local(v)
          return [u,.024+rise*profile[k][1],n]
        })
      }
      let last=row(0)
      for(let j=1;j<=count;j++){
        const next=row(j)
        if(last&&next)for(let k=1;k<profile.length;k++){
          add(last[k-1],next[k-1],next[k])
          add(last[k-1],next[k],last[k])
        }
        last=next
      }
    }
  }
}

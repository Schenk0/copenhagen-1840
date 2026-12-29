import {along,clamp,type Frame,type P} from '../geometry'
import {at,local} from '../orlog/site'

// The survey fixes the two shorelines. Keep a level parade behind the
// existing gun positions. The height and breadth of the turf are inferred.
const west=along([1613,-1369],[1679,-1402])
const north=along([1679,-1402],[1747,-1414])
export const memorial=at(north,60.75,-11.46,Math.PI+.649)
// The highest displaced cobbles are at .012 m.
export const floor=.017

function bank(f:Frame,rows:number,depth:number,high:number){
  const pitch=depth/10
  const points=Array.from({length:rows+1},(_,i)=>{
    const x=4+.5*i
    const end=clamp(Math.min(i,rows-i)*.112,0,1)
    // Keep a lower line of turf directly in front of each gun.
    const tip=f===west?7.1:19.1,spacing=f===west?9.47:9.31
    const bay=Math.round((x-tip)/spacing)
    const cut=bay>=0&&bay<(f===west?6:4)?Math.max(0,1-Math.abs(x-tip-bay*spacing)*.379):0
    return Array.from({length:11},(_,j)=>{
      const n=-1.24-j*pitch
      const roll=.071*Math.sin(x*.947+j*.46)+.039*Math.cos(x*2.15+j*.917)
      const crest=clamp(Math.min(j*.244,(10-j)*.207),0,1)
      const y=-.046+end*crest*(high+.089*Math.cos(x*.45)-cut*.446+roll)
      return {p:f.point(x,n),y}
    })
  })
  return {f,points,pitch}
}

export const banks=[bank(west,124,7.4,1.103),bank(north,124,8.6,1.286)]

// Interpolate on the very same diagonal as the triangles underfoot.
export function bankLevel(p:P){
  const [x,z]=p
  if(x<1613||x>1747||z> -1357||z< -1414)return
  for(const {f,points,pitch} of banks){
    const [u,n]=local(f,p),a=(u-4)*2,b=(-n-1.24)/pitch
    if(a<0||a>=points.length-1||b<0||b>=10)continue
    const i=Math.floor(a),j=Math.floor(b),du=a-i,dv=b-j
    const l=points[i],r=points[i+1]
    const y=du+dv<1?l[j].y*(1-du-dv)+r[j].y*du+l[j+1].y*dv:
      r[j+1].y*(du+dv-1)+l[j+1].y*(1-du)+r[j].y*(1-dv)
    if(y>floor)return y
  }
}

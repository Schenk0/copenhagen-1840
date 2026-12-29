import {designs} from '../src/designs'
import {Batch} from '../src/geometry'
import {roofForm} from '../src/roofs'
import {houses} from '../src/world'

// Project tiles onto the ground without ridge caps. Each lot should be
// covered once, including roofs split into separate wings by a recess.
for(const [i,[key,p,seed]] of houses.entries()){
  const tiles=new Batch()
  roofForm(designs[i],p).cover(tiles,false)
  const {xyz}=tiles
  let area=0
  for(let j=0;j<xyz.length;j+=9){
    const [x,,z,a,,b,u,,v]=xyz.slice(j,j+9)
    const triangle=((a-x)*(v-z)-(u-x)*(b-z))/2
    if(!(triangle>0))throw new Error('Invalid roof triangle at '+key+' #'+seed)
    area+=triangle
  }
  const lot=p.reduce((sum,[x,z],k)=>{
    const [a,b]=p[(k+1)%p.length]
    return sum+(x*b-z*a)/2
  },0)
  // The self-crossing spur removed at Vester 235 contributes -0.01 m².
  const expected=key==='Vester:235'?lot+.01:lot
  if(Math.abs(area-expected)>1e-6)throw new Error(`Roof at ${key} #${seed} covers ${area} m² of ${expected}`)
}
console.log('Verified roof coverage on',houses.length,'houses.')

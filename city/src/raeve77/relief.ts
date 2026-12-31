import data from '../../assets/raeve77/soetransport.bin'
import type {Batch,Frame} from '../geometry'

// A shallow carving of the transport of a patient in an open boat.
// Blender keeps relief where the figures and the gunwale cast shadows.
export function relief(b:Batch,f:Frame,x:number,y:number,n:number){
  if(typeof data==='string')throw new Error('Missing hospital carving')
  const cut=new Int16Array(data.buffer,data.byteOffset,data.byteLength/2)
  const points=Array.from({length:cut[0]},(_,i)=>{
    const start=3*i+1
    return f.pos(x+.001*cut[start],y+.001*cut[start+1],n+.001*cut[start+2])
  })
  for(let i=1+3*cut[0];i<cut.length;i+=3)
    b.tri(0xf0e3c9,points[cut[i]],points[cut[i+2]],points[cut[i+1]])
}

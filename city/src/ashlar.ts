import {random,type Frame,type Batch} from './geometry'
import {raised} from './moulding'
import type {Opening} from './mason'

/** Pitched stone blocks. Break the alternate joints and trim courses
 * against the actual openings, including small cellar bars. */
export function bond(b:Batch,f:Frame,left:number,right:number,bottom:number,top:number,rows:number,
    faces:number[],holes:(Opening&{y:number;top:number})[]=[],projection=.078) {
  const rand=random(637+Math.floor(f.z*65+left*17))
  const dy=(top-bottom)/rows
  const gap=.016
  for(let i=0;i<rows;i++){
    const y=bottom+dy*i
    const voids=holes.filter(v=>v.y<y+dy-.011&&v.top>y+.011)
    let l=left
    for(let k=0;k<=voids.length;k++){
      const v=voids[k]
      const r=v?v.x-v.w/2:right
      const length=r-l
      if(length>.06){
        const full=Math.max(1,Math.round(length/(dy*2.37)))
        const odd=i%2===0&&length>dy*2.84
        for(let j=0;j<full+Number(odd);j++){
          const a=Math.max(0,j-(odd?.5:0))*length/full
          const c=Math.min(full,j+1-(odd?.5:0))*length/full
          const face=faces[Math.floor(rand()*faces.length)]
          raised(b,face,f,l+(a+c)/2,y+dy/2,-.009,c-a-gap,dy-gap,projection+.018*rand(),.015)
        }
      }
      if(v)l=v.x+v.w/2
    }
  }
}

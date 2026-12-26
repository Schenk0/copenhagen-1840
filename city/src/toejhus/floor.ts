import {line} from './site'

export const hall=line(-32.017,-38.497,-32.017,124.503)
export const length=163,half=12.15
export const start=3.5,end=159.5,aisle=8.5
export const bay=(end-start)/17,spring=3.394,rise=3.167
export const rows=Array.from({length:17},(_,i)=>start+(i+.5)*bay)
export const gates=[2,6,10,14]
export const endDoors=[-4.25,4.25]
export function vault(u:number,n:number){
  const x=Math.abs(((u-start)/bay%1)-.5)
  const z=Math.abs(Math.abs(n)/aisle-.5)
  const d=Math.min(x,z)*2
  return spring+rise*Math.sqrt(Math.max(0,1-d*d))
}

export const pillars=Array.from({length:16},(_,i)=>start+(i+1)*bay)
export const wagons=rows.flatMap((u,i)=>{
  if(gates.includes(i))return []
  const s=i%2?-1:1
  const guns=[{u:u-.738,n:6.443*s,facing:-s,bronze:i%3===0,large:i%4===0}]
  if(i!==0&&i!==16)guns.push({u:u+1.316,n:-6.322*s,facing:s,bronze:i%3===2,large:i%3!==1})
  return guns
})

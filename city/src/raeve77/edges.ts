import {type Batch,random} from '../geometry'
import {gutter} from '../gutter'
import {shifted,type Work} from '../mason'
import {door,passage,type Row} from '../nyboder/site'

// Long straight eaves and ridges still meet the solid end walls. The
// old battens dip a little between them, more in some pairs of houses.
// Keep a single tile grid over the entire pitch through changes of firing.
export function pitch(b:Batch,row:Row,side:number,toe:number,length:number){
  const {f,width,count,seed,eaves,rise,deep}=row
  const kiln=[0x944428,0x96462d,0xab5534,0x934429,0x995137,0x9f4b31,0xb05d41]
  const rng=random(seed*173+side+43)
  const colour=kiln[seed%kiln.length]
  const n=-deep/2,run=width+.156
  const level=(i:number)=>i===0||i===count*2?0:.036+.041*Math.sin(i*1.369+seed)
  const at=(i:number,v:number)=>f.pos(i*run/(count*2)-.078,eaves+rise*v-level(i)*4*v*(1-v),n+side*toe*(1-v))
  const uv=(i:number,v:number):[number,number]=>[i*run/(count*2*2.13),v*length/1.978]
  for(let i=0;i<count*2;i++){
    const tile=rng()<.286?kiln[Math.floor(rng()*kiln.length)]:colour
    const relay=rng()<.147
    for(const [low,high,tint] of [[0,.087,0x864531],[.087,.436,tile],[.436,.887,relay?0xb15b39:tile],[.887,1,0x874634]]){
      const a=at(i,low),c=at(i+1,high)
      b.tri(tint,a,at(i,high),c,uv(i,low),uv(i,high),uv(i+1,high))
      b.tri(tint,a,c,at(i+1,low),uv(i,low),uv(i+1,high),uv(i+1,low))
    }
  }
  // Match the exact roof height under each glazed light.
  return (x:number,v:number)=>{
    const u=(x+.078)*count*2/run,a=Math.floor(u),t=u-a
    return (level(a)*(1-t)+level(a+1)*t)*4*v*(1-v)
  }
}

const centre=1.233
// The run through the cottages and the neighbouring stretches use the
// city's broken kerbs. Keep the existing gutter centre on each survey.
export function channel(w:Work,row:Row){
  const {f,width,seed}=row
  const slot=passage.find(o=>o.row===row)
  const end=slot?door(row,slot.i):seed===26?80:seed===35?222:seed===36?18:undefined
  const left=end===undefined?width:Math.max(0,end-21.7)
  const right=end===undefined?width:Math.min(width,end+23.4)
  const stream=w.get('water')
  function stones(a:number,b:number){
    const len=b-a
    if(len<=0)return
    for(const d of [-1,1])w.stone.box(0x796c5c,f,(a+b)*.5,.016,centre+.155*d,len,.071,.104)
    stream.quad(0xffffff,f.pos(a,.01,centre-.12),f.pos(a,.01,centre+.12),
      f.pos(b,.01,centre+.12),f.pos(b,.01,centre-.12),len,1)
  }
  stones(0,left)
  stones(right,width)
  if(end!==undefined){
    gutter(w.wood,w.stone,stream,w.get('chips'),shifted(f,left,centre-1.39),right-left,
      slot?end-left:-1,seed*3)
  }
}

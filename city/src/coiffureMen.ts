import * as T from 'three'
import {random} from './geometry'

const {sin,cos,PI}=Math
const {smoothstep}=T.MathUtils

// The street crop ends inside the hat. Keep its nape and side whiskers,
// replacing just the felt, binding and ribbon in a private copy of the cut.
export function comb(source:T.BufferGeometry,id:number){
  const g=new T.BufferGeometry()
  for(const name of ['position','normal','uv','uv1','color']){
    g.setAttribute(name,source.getAttribute(name).clone({}))
  }
  const {position,normal,uv,uv1,color}=g.attributes
  const slots:number[]=[]
  const hat=new Uint8Array(position.count)
  for(let i=0;i<position.count;i++){
    if(Math.floor(uv1.getX(i)*32)!==1)continue
    const code=Math.floor(uv1.getY(i)*128)
    if(code===5||code===20||code===120){
      hat[i]=1
      slots.push(i)
    }
  }
  const index=source.index!.array.slice()
  let end=0
  for(let i=0;i<index.length;i+=3){
    if(hat[index[i]])continue
    index[end++]=index[i]
    index[end++]=index[i+1]
    index[end++]=index[i+2]
  }
  const budget=Math.min(slots.length,Math.floor((index.length-end)/6))
  const n=Math.max(6,2*Math.floor(Math.sqrt(budget/8)))
  const coarse=n===6
  const dye=id===4?0x2c211c:id===2?0xb2a693:0xb08c54
  const centre=id===4?0:id===2?.006:.003
  let used=0

  // Follow the comb from the part (u=0) down to either temple. The locks
  // bend back from the brow and flatten into the old crop behind the ear.
  function strand(u:number,v:number,lift=0,light=1,grain=v){
    const side=Math.abs(u),front=1-smoothstep(v,.217,.629)
    const part=(-.294+.178*v+.021*sin(10*v)+.012*sin(22*v))*(1-u*u)
    const a=1.54*u+part
    const edge=.262+.084*side+.034*cos(9*u)+.021*sin(21*u)
      +(id===2?.043:-.061*Math.exp(-(((u-.377)/.126)**2)))
    const drift=sin(PI*v)*(.146*side+.119*sin(8*u-3*v)*sin(PI*u))
    const b=edge+(3.1-edge)*v+drift
    const groove=coarse?0:Math.exp(-((u/.034)**2))*front
    const body=smoothstep(v,0,.081)*(1-smoothstep(v,.86,1))*(1-smoothstep(side,.77,1))
    const wave=cos(38*v+5*u-1.6*sin(17*v-4*u))+.65*sin(61*v-8*u+2.9*cos(9*v+2.3*u))
    const bulk=.163+front*((id===2?.017:.052)+.032*sin(4*u))+.017*wave
    // The distant skull has large, flat triangles at the crown.
    const r=(coarse?1.063:.984)+body*(bulk-.078*groove)+lift
    const k=light*(.671+body*(.302+.059*wave-.137*groove))/255
    const i=slots[used++]
    position.setXYZ(i,.078*r*sin(a),1.659+.089*r*cos(a)*sin(b),centre+.1*r*cos(a)*cos(b))
    uv.setXY(i,.321*grain+.0031*sin(6.7*u+17*v),.139*u)
    uv1.setXY(i,1.5/32,70.5/128)
    color.setXYZW(i,(dye>>16)*k,(dye>>8&255)*k,(dye&255)*k,1)
  }

  // Compute smooth normals on each wave without touching the baked cloth.
  const across=new T.Vector3(),along=new T.Vector3(),p=new T.Vector3()
  function grid(w:number,h:number,sample:(u:number,v:number)=>void){
    const start=used
    for(let j=0;j<=h;j++)for(let i=0;i<=w;i++)sample(i/w,j/h)
    for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
      const k=start+j*(w+1)+i,a=slots[k]
      across.fromBufferAttribute(position,slots[i<w?k+1:k])
        .sub(p.fromBufferAttribute(position,slots[i?k-1:k]))
      along.fromBufferAttribute(position,slots[j<h?k+w+1:k])
        .sub(p.fromBufferAttribute(position,slots[j?k-w-1:k]))
      const direction=across.cross(along).normalize()
      normal.setXYZ(a,direction.x,direction.y,direction.z)
      if(i===w||j===h)continue
      const b=slots[k+1],c=slots[k+w+1],d=slots[k+w+2]
      index[end++]=a
      index[end++]=b
      index[end++]=c
      index[end++]=b
      index[end++]=d
      index[end++]=c
    }
  }

  // Spend the hat's own vertex and triangle allowance at every distance.
  grid(n,coarse?7:n,(u,v)=>strand(2*u-1,v))
  const rnd=random(164+id)
  const steps=Math.max(8,Math.round(n*.371))
  const count=Math.floor((budget-used)/(3*(steps+1)))
  for(let i=0;i<count;i++){
    const sign=i%2?1:-1
    const fine=i%3===2
    const root=.028+.821*(i-i%2)/count+.031*rnd()
    const height=.026+.021*rnd(),width=(fine?.004:.013)*(1+1.6*rnd())
    const reach=.68+.271*rnd(),phase=6.28*rnd()
    const shine=1.017+(fine&&id===4?.384:.163)*rnd()
    grid(steps,2,(x,y)=>{
      const t=sign>0?x:1-x
      const tip=.024+.976*Math.sqrt(sin(t*PI)),k=2*y-1
      const v=root+tip*(.033*sin(6*t+phase)+width*k)
      strand(sign*(.009+t*reach),v,height*tip*(1-1.32*k*k)-.005,shine-.267*k*k,root+width*k)
    })
  }
  return g.setIndex(new T.BufferAttribute(index.subarray(0,end),1))
}

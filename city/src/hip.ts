import {type Work} from './mason'
import {along,dist,type P,type V} from './geometry'
import {rod} from './moulding'

// Each eaves corner has a corresponding ridge point. Shared points make
// triangular hips. Reversing along a ridge also gives the valley where
// two street wings meet. The old parcels are rarely rectangular.
export function hip(body:Work,corners:P[],peak:P[],at:number[],eaves:number,rise:number,tile:number){
  const high=eaves+rise
  const p=([x,z]:P,y:number):V=>[x,y,z]
  const top=(j:number)=>p(peak[at[j]],high)
  const ridges=new Set<string>()
  const ring=corners.map((q,j):P=>{
    const f=along(q,corners[(j+1)%corners.length])
    const g=along(corners[(j+corners.length-1)%corners.length],q)
    const span=.327/Math.max(.7,1+f.dx*g.dx+f.dz*g.dz)
    return [q[0]+(f.dz+g.dz)*span,q[1]-(f.dx+g.dx)*span]
  })
  for(let i=0;i<corners.length;i++){
    const j=(i+1)%ring.length
    const a=ring[i],b=ring[j],f=along(a,b),w=dist(a,b)
    const plan=([x,z]:P):P=>{
      const along=(x-a[0])*f.dx+(z-a[1])*f.dz
      const length=Math.hypot((z-a[1])*f.dx-(x-a[0])*f.dz,rise)
      return [along*.48,length*.503]
    }
    const l=p(a,eaves),r=p(b,eaves)
    const left=top(i),right=top(j),uv=plan(peak[at[i]])
    body.roof.tri(tile,l,left,r,[0,0],uv,[w*.48,0])
    rod(body.wood,tile,l,left,.084)
    body.wood.box(0x5e4836,f,w*.5,eaves-.029,-.141,w,.092,.402)
    body.wood.box(0x887567,f,w*.5,eaves-.013,.012,w+.039,.063,.071)
    if(at[i]===at[j])continue
    body.roof.tri(tile,left,right,r,uv,plan(peak[at[j]]),[w*.48,0])
    const key=[at[i],at[j]].sort().join('/')
    if(!ridges.has(key))rod(body.wood,tile,left,right,.119,8)
    ridges.add(key)
  }
  return (ridge:number,x:number,h=1.29,w=.88,colour=0xb69b77)=>{
    const a=peak[ridge],b=peak[ridge+1]
    const f=along(a,b),u=dist(a,b)*x
    const plane=body.get('render')
    plane.box(colour,f,u,high+h*.5-.655,0,w,h+1.314,w*.772)
    body.stone.box(0xbdac92,f,u,high+h-.16,0,w+.089,.2,w*.772+.069)
    body.stone.box(0x756050,f,u,high+h-.021,0,w+.184,.129,w*.772+.14)
    body.wood.box(0x302722,f,u,high+h+.044,0,w*.71,.018,w*.542)
  }
}

import {DoubleSide,MeshStandardMaterial,Vector2} from 'three'
import dirt from '../../assets/details/dirt_floor.webp'
import grit from '../../assets/details/dirt_floor-n.webp'
import {Yard} from '../faelled/yard'
import {Batch,type Frame,type V} from '../geometry'
import {texture} from '../surfaces'

const {PI,sin,cos}=Math
export type Roll=()=>number
const black=[0x302d2d,0x2a292c,0x232226,0x39383b,0x444246,0x292a2c]
const turf=[0x64514a,0x726252,0x574a48,0x493937,0x736158,0x69544a]
export const peatSurface=new MeshStandardMaterial({
  vertexColors:true,side:DoubleSide,map:texture(dirt,true),normalMap:texture(grit),
  normalScale:new Vector2(1.38,1.38),roughness:.945
})

export class Market extends Yard{
  peat=new Batch()
}

// Split billets retain a suggestion of the branch. A broken end catches
// a flash of grey. Vary angle, section and length across the load.
export function ember(b:Batch,r:Roll,f:Frame,x:number,y:number,n:number,size:number){
  const angle=r()*2*PI,c=cos(angle),s=sin(angle)
  const l=size*(.454+.285*r()),w=size*(.212+.124*r())
  const rise=(r()-.5)*size*.57
  const shade=black[Math.floor(r()*black.length)]
  const at=(u:number,h:number,v:number):V=>f.pos(x+c*u*l-s*v*w,y+rise*u+h*w,n+s*u*l+c*v*w)
  const end=(u:number)=>[
    at(u,-.54,-.857),at(u,-.048,-1),at(u,.828,-.203),at(.91*u,.549,.824),at(.69*u,-.64,.971)
  ]
  const p=end(-1),q=end(1)
  for(let i=0;i<5;i++){
    const j=(i+1)%5
    b.quad(shade,p[i],q[i],q[j],p[j],.61,.14)
    if(i>0&&i<4){
      b.tri(shade,p[0],p[j],p[i])
      b.tri(i===2?0x555558:shade,q[0],q[i],q[j])
    }
  }
}

// A spade-cut turf shrinks as it dries. Chip the exposed ends and
// corners, offset the cuts on top and underneath, and leave root fibres
// protruding from the piece shown to the customer.
export function slab(b:Batch,r:Roll,f:Frame,x:number,y:number,n:number,w=.266,show=false){
  const shade=turf[Math.floor(r()*turf.length)]
  const l=w*(.436+.055*r()),d=.066+.011*r(),a=.195*(r()-.5)
  const edge=(u:number,v:number,h:number)=>f.pos(x+l*u-a*d*v,y+h+.009*a*u,n+d*v+a*l*u)
  const ring=(s:number)=>[
    edge(-1,-.553-r()*.29,s*.041),edge(-.718,-1,s*.05),
    edge(.915+.09*r(),-.936,s*(.042+.013*r())),edge(.893+.141*r(),.471+.34*r(),s*.044),
    edge(.671,.907+.148*r(),s*.047),edge(-.833-.169*r(),.92,s*(.036+.016*r()))
  ]
  const lo=ring(-1),hi=ring(1)
  for(let i=0;i<6;i++){
    const j=(i+1)%6
    b.quad(shade,lo[i],lo[j],hi[j],hi[i],i%3===1?.433:.212,.174)
    if(i>0&&i<5){
      b.tri(shade,hi[0],hi[i],hi[j],[0,0],[.118*i,.163],[.118*j,.043])
      b.tri(shade,lo[0],lo[j],lo[i],[0,0],[.111*j,.169],[.111*i,.032])
    }
  }
  if(show)for(let i=0;i<147;i++){
    const x=r()*1.744-.872,z=r()*1.669-.83
    const t=i%3,side=i%2?1:-1
    const pt=(u:number,v:number,h:number)=>edge((t===0?.978*side:x)+u,
      (t===1?.961*side:z)+v,(t===2?.046*side:.068*r()-.034)+h)
    const base=pt(0,0,0)
    const tip=pt((r()-.5)*.177,(r()-.5)*.264,.006)
    b.tri(i%5?0x9e845c:0xc2aa85,base,tip,[base[0]+.0014,base[1]+.0007,base[2]+.001])
  }
}

// Tub and sack are seen from above in the follow camera.
export function heap(b:Batch,r:Roll,f:Frame,x:number,y:number,n:number,radius:number,height:number,count:number){
  b.post(0x28272a,f.point(x,n),y-.053,y+.888*height,radius,.046,14)
  for(let j=0;j<count;j++){
    const a=2*PI*r(),k=Math.sqrt(r())*.91
    ember(b,r,f,x+k*radius*cos(a),y+(1-k)*height,n+k*radius*sin(a),radius*(.21+.231*r()))
  }
}

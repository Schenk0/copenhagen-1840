import {frame,type Batch,type Frame,type V} from './geometry'
import {fishWalk,landingPosts,strand} from './landing'
import {rod} from './moulding'

const {sin,cos,PI}=Math

export const netTub=[.149,.987] as const
const stall=strand.point(24.213,1.511)
const heading=Math.atan2(strand.dz,-strand.dx)+.146
// At contact the pan hangs 63.5 cm in front of the woman's feet.
export const weighStation={stall,heading,pan:frame(stall,cos(heading),-sin(heading)).point(.149,-.903)}

// The netter's seat identifies the catch once the crowd has positioned her.
export const eelSellers=[strand.point(29.152,1.454),strand.point(66.763,2.111)]
export function catchAt(x:number,z:number){
  return eelSellers.some(([u,v])=>x===u&&z===v)?'eel':'cod'
}

// A short length of net aired on spars lashed to the outer faces of
// two existing piles. Leave the boarding side and the entire deck clear.
export function seine(b:Batch){
  const a=landingPosts[2],c=landingPosts[3]
  const out=fishWalk.width+.214
  const p=strand.pos
  const hemp=0xb88c55,tar=0x59432e
  const knot=(u:number,v:number)=>{
    const sag=sin(PI*u)
    const drop=v*(1.112-.57*u+.081*cos(16*u))
    return p(a+(c-a)*u+.097*drop*sin(7*u),1.277-.699*u-.543*sag-drop,
      -out-.082*sag-.055*drop*cos(24*u))
  }
  for(const end of [0,1]){
    const x=end?c:a
    const top=knot(end,0)[1]
    b.post(0x875d37,strand.point(x,-out),fishWalk.deck-.137,top+.144,.046,.032,9)
    for(const y of [fishWalk.deck+.013,fishWalk.deck+.074,top-.026]){
      b.post(tar,strand.point(x,-out),y,y+.046,.054,.053)
      b.post(hemp,strand.point(x,-out),y+.009,y+.023,.055)
    }
    b.post(end?0x395557:0xa43f27,strand.point(x,-out),top+.046,top+.114,.034)
    b.post(0xe4c790,strand.point(x,-out),top+.114,top+.148,.034,.031)
  }
  // Shape each float around the sloping line. A narrow painted band
  // catches the light on the shoulder of the cork.
  function cork(u:number,colour:number){
    const ring=(t:number,r:number,i:number):V=>{
      const [x,y,z]=knot(u+t/32,0)
      const theta=i*PI/3
      return [x+strand.dz*r*cos(theta),y+r*sin(theta),z-strand.dx*r*cos(theta)]
    }
    const profile=[[0,.011],[.14,.043],[.34,.045],[.83,.042],[1,.011]]
    for(let i=0;i<6;i++)for(let j=1;j<profile.length;j++){
      const [s,r]=profile[j-1],[t,d]=profile[j]
      b.quad(j===2?0xf0d6a0:colour,ring(s,r,i),ring(s,r,i+1),ring(t,d,i+1),ring(t,d,i))
    }
  }
  // Alternate oblong cork floats and little stone sinkers. The meshes
  // gather towards the low end instead of forming a rectangular fence.
  for(let i=0;i<32;i++){
    const u=i/32,w=(i+1)/32
    rod(b,tar,knot(u,0),knot(w,0),.013,5)
    rod(b,tar,knot(u,1),knot(w,1),.008,4)
    if(i%3===1){
      cork(u,i%9===1?0xab4e29:0xc39960)
      const [x,y,z]=knot(u,1)
      b.post(0x534e43,[x,z],y-.041,y+.005,.022,.015,5)
    }
    for(let j=0;j<7;j++){
      const v=j/7,t=(j+1)/7
      rod(b,0x886538,knot(u,v),knot(w,t),.0035,3)
      rod(b,0x695334,knot(w,v),knot(u,t),.0035,3)
    }
  }
}

// A striped huckaback cloth, caught beneath the cutting board at one
// end and hanging in folds over the curved staves towards the buyer.
export function fishCloth(b:Batch,f:Frame,colour:number){
  const point=(u:number,t:number):V=>{
    const a=1.142+u*.932+.047*t*sin(5*u)
    const fold=.015*sin(23*u)+.01*cos(38*u+.9*t)
    const r=t<0?.371+.262*t:.371-.011*t+fold*t+.017*sin(PI*t)
    const y=t<0?.405+.012*t:.405-.304*t+.027*t*sin(9*u)+.004*sin(22*u)
    return f.pos(-.936+r*cos(a),y,-1.063-r*sin(a))
  }
  const rows=[-1,-.12,-.025,0,.053,.294,.55,.762,.794,.842,.918,.958,1]
  for(let i=0;i<22;i++){
    const u=i/22,w=(i+1)/22
    const edge=i===1||i===20
    for(let j=1;j<rows.length;j++){
      const v=rows[j-1],t=rows[j]
      const dye=edge||j===8||j===10?colour:j===12?0x9a835e:t<.3?0xb7a078:0xd9c69e
      b.tri(dye,point(u,v),point(w,v),point(w,t),[u,v],[w,v],[w,t])
      b.tri(dye,point(u,v),point(w,t),point(u,t),[u,v],[w,t],[u,t])
    }
    if(i%3!==1){
      const [x,y,z]=point(u,1)
      b.tri(0xcebd9a,point(u,1),point(u+.012,1),[x+.003,y-.014-.007*sin(i*3),z])
    }
  }
}

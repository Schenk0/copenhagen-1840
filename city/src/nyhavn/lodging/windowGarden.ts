import {random,type V} from '../../geometry'
import {rod} from '../../moulding'
import type {YardWork} from '../../wing'
import {floor,point,pos} from './site'

const {PI,sin,cos}=Math
const TAU=2*PI

// Pelargoniums silhouetted against the harbour, after Rørbye's
// window. The heads are umbels of individual five-petalled flowers.
function pot({body,trim}:YardWork,x:number,scale:number,petals:number[]){
  const rng=random(Math.round(1000*x))
  const y=floor+.673,d=.343
  const p=(u:number,h:number,z:number)=>pos(x+scale*u,y+h*scale,d+scale*z)
  const root=point(x,d)
  const parts=[[.001,.098],[.026,.111],[.031,.066],[.158,.087],[.166,.098],[.196,.098],[.198,.091]]
  for(let i=1;i<parts.length;i++){
    const [a,r]=parts[i-1],[b,s]=parts[i]
    body.get('whitewash').post(i===4?0xbb704d:0xad5940,root,y+a*scale,y+b*scale,r*scale,s*scale,21)
  }
  body.wood.post(0x3e3022,root,y+.197*scale,y+.203*scale,.087*scale,.088*scale,16)
  const leaves=[0x697f3c,0x758749,0x445936,0x364929,0x83a155]
  const brush=trim.get('whitewash')
  for(let i=0;i<23;i++){
    const a=2.394*i
    const h=.208+.169*rng()
    const l=.048+.071*rng()
    const base=p(l*cos(a),h,l*sin(a))
    rod(trim.wood,0x61703e,p(.021*cos(a),.201,.021*sin(a)),base,.003*scale,4)
    const radius=.035+.027*rng()
    const c=leaves[Math.floor(rng()*leaves.length)],tilt=.045+rng()*.148
    const edge=(j:number,t:number):V=>{
      const theta=a+TAU*j/16
      const r=radius*t*(1+.19*(j%2))
      return p(l*cos(a)+r*cos(theta),h+r*tilt+.031*t-.036*t*t*cos(theta-a),l*sin(a)+r*sin(theta))
    }
    for(let j=0;j<16;j++){
      brush.tri(c,base,edge(j,.57),edge(j+1,.57))
      brush.quad(j%2?c:leaves[(i+2)%leaves.length],edge(j,.57),edge(j+1,.57),edge(j+1,1),edge(j,1))
    }
  }
  for(let i=0;i<5;i++){
    const a=i*2.319,reach=i===0?.017:.086+.051*rng(),high=i===0?.556:.403+.066*rng()
    const u=reach*cos(a),z=reach*sin(a)
    const base=p(u,high,z)
    rod(body.wood,0x788445,p(u*.196,.211,z*.124),base,.0031*scale,5)
    for(let j=0;j<27;j++){
      const theta=j*2.412,t=.34+1.861*j/27
      const r=.031+.011*rng()
      const center=p(u+r*cos(theta)*sin(t),high+r*cos(t),z+r*sin(theta)*sin(t))
      const colour=petals[Math.floor(rng()*petals.length)]
      const tip=(k:number,tuck:number):V=>{
        const angle=k*PI*.2
        const reach=scale*(k%2?.011:.017)
        const a=reach*cos(angle),b=reach*sin(angle),c=tuck*scale
        return [center[0]+a*cos(theta)-(b*cos(t)-c*sin(t))*sin(theta),center[1]+b*sin(t)+c*cos(t),
          center[2]+a*sin(theta)+(b*cos(t)-c*sin(t))*cos(theta)]
      }
      for(let k=0;k<10;k++)brush.tri(colour,center,tip(k,k%2?.004:.01),tip(k+1,k%2?.01:.004))
    }
  }
}

export function windowGarden(work:YardWork){
  pot(work,.943,1.147,[0xdf785f,0xcd614f,0xf69576,0xe4856a])
  pot(work,2.317,.733,[0xc87e80,0xd78f7c,0xfbb096])
  pot(work,4.822,.921,[0xeccab0,0xd4afa1,0xf6e6c1])
}

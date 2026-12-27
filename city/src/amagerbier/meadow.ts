import {floor,type Yard} from '../faelled/yard'
import {random} from '../geometry'
import {orchard} from './site'

const {sin,cos,PI}=Math

// Tall white umbels along the hedge, lower buttercups at the foot of the tree.
export function meadow({trim}:Yard){
  const b=trim.get('chips')
  const r=random(67238)
  for(const [x,n,w,count] of [
    [-8.37,-1.14,2.4,22],[-5.74,.932,1.6,20],[-3.73,-.227,.63,7],
    [-1.223,.794,.968,14],[1.37,-.69,2.93,19],[1.41,2.376,4.96,33],
    [-6.293,-3.711,1.437,9],[3.782,-2.576,1.671,15]
  ])for(let i=0;i<count;i++){
    const u=x+r()*w,v=n+.795*(r()-.5),y=floor(orchard,u,v)
    const a=2*PI*r(),tall=r()>.62
    const h=(tall?.427:.171)+.211*r()
    const p=(s:number,dx=0,dz=0)=>orchard.pos(u+dx+.243*h*s*cos(a),y+s*h,v+dz+.243*h*s*sin(a))
    b.quad(0x697330,p(-.061,-.004),p(-.061,.004),p(1,.002),p(1,-.002))
    b.quad(0x889646,p(-.061,0,-.004),p(-.061,0,.004),p(1,0,.002),p(1,0,-.002))
    for(let j=0;j<3;j++){
      const t=a+j*2.39
      b.tri(0x738331,p(.261),p(.419,.039*cos(t-.26),.039*sin(t-.26)),p(.587,.093*cos(t),.093*sin(t)))
    }
    if(tall){
      for(let j=0;j<7;j++){
        const t=a+2*PI*j/7
        const dx=.042*cos(t),dz=.042*sin(t),lift=1.054+.042*cos(t+.281)
        b.tri(0x95a652,p(.961),p(lift,dx-.003,dz),p(lift,dx+.003,dz))
        b.quad(j%2?0xf9f3d9:0xeadaad,p(lift,dx-.019,dz),p(lift+.018,dx,dz+.018),
          p(lift,dx+.019,dz),p(lift-.027,dx,dz-.018))
      }
    }else{
      const petal=(t:number)=>p(1+.061*cos(t),.019*cos(t),.019*sin(t))
      for(let j=0;j<5;j++){
        const t=a+2*PI*j/5
        b.tri(j%2?0xf7a721:0xffca2f,p(.971),petal(t),petal(t+1.12))
      }
    }
  }
}

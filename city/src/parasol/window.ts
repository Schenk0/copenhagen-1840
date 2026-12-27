import type {Frame,P,V} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {brass} from '../nyhavn/lodging/joinery'
import {turnings} from '../trinity/carving'
import {frontLights,sideWall,sill} from './lights'
import {ceil,floor,front,length,street} from './plan'

const {sin,cos,PI}=Math
const flax=0xeee7d1,honey=0xb47c39,moss=0x476039
const pole=ceil-.08

// The white swags and knotted fringe let the sky show through the lower
// edge, especially against the dark upright between the windows.
function linen(work:Work){
  const cloth=new Textiles()
  const p=street.pos
  rod(work.wood,0x71412c,p(.166,pole,-.668),p(3.887,pole,-.668),.026,9)
  for(const [i,{x}] of frontLights.entries()){
    const width=i?1.741:1.689
    const hem=(u:number,v:number):V=>{
      const drop=sin(PI*u)
      const ripple=cos(17*PI*u+1.673*v)
      return p(x+(u-.5)*width,pole+.012-.109*v-(.151+.102*v)*drop+.019*ripple*v,
        -.693-.044*v-.041*ripple-.025*drop)
    }
    cloth.patch(flax,35,6,[width,.277],hem)
    const thread=work.get('chips')
    for(let j=0;j<20;j++){
      const a=hem(j/20,1),b=hem((j+1)/20,1)
      const knot=hem((j+.5)/20,1)
      knot[1]-=.078
      rod(thread,flax,a,knot,.004,3)
      rod(thread,flax,knot,b,.004,3)
      const fringe:V=[knot[0],knot[1]-.042,knot[2]]
      rod(thread,0xddc69c,knot,fringe,.009,4)
    }
  }

  for(const s of sides){
    const x=s<0?.257:3.765
    const drop=pole-floor-.093
    const at=(u:number,v:number)=>{
      const tied=Math.exp(-((v-.43)**2)/.024)
      const span=.163+.29*(1-tied)+.058*v
      const fold=cos(u*29+.438*v)+.283*sin(9.84*u+v)
      return p(x-s*((u-.5)*span+.144*(1-tied)),pole-v*drop+.023*fold*v,
        -.814-.048*fold-.067*sin(v*PI*2)*(1-tied))
    }
    cloth.patch(s<0?0xf0dfbb:flax,19,17,[.56,drop],at,0,.607)
    for(const a of [-.013,0,.013]){
      rod(work.get('chips'),honey,p(x-.128,pole-drop*.43+a,-.891),p(x+.128,pole-drop*.43+a,-.891),.008)
    }
  }
  cloth.finish(work.group)
}

function cage(work:Work){
  const x=.862,z=.568,low=floor+1.368,cap=low+.349
  const p=(u:number,y:number,d:number)=>street.pos(x+u,y,-z+d)
  const metal=work.iron
  const rail=(j:number,t:number)=>{
    const a=PI*j/8
    return p(.139*cos(a),t,.139*sin(a))
  }
  const pos=front(x,z)
  work.wood.post(0x466056,pos,low,low+.049,.156,.154,16)
  metal.post(brass,pos,low+.037,low+.055,.158,.156,16)
  for(let i=0;i<16;i++){
    const a=rail(i,cap)
    rod(metal,0x95713c,rail(i,low+.047),a,.003,4)
    rod(metal,brass,a,rail(i+1,cap),.007,4)
    rod(metal,0x95713c,a,p(0,cap+.122,0),.004,4)
  }
  rod(work.wood,0x9a6a41,p(-.14,low+.141,0),p(.14,low+.141,0),.009)
  rod(metal,brass,p(0,cap+.122,0),p(0,pole,z-.669),.005)
  metal.post(brass,pos,cap+.105,cap+.128,.031,.011,9)
}

function pot(work:Work,f:Frame,x:number,n:number,scale:number){
  const clay=work.get('honed')
  const profile:P[]=[
    [0,.084],[.012,.11],[.026,.111],[.026,.079],[.147,.109],[.149,.119],
    [.181,.119],[.184,.102],[.162,.097]
  ]
  turnings(clay,0xad6241,f,x,n,profile.map(([t,r])=>[sill+scale*t,scale*r]),14)
  clay.post(0x473326,f.point(x,n),sill+.157*scale,sill+.167*scale,.104*scale,.102*scale,14)
  const at=(a:number,y:number,r:number,side=0)=>f.pos(x+scale*(r*cos(a)-side*sin(a)),sill+y*scale,n+scale*(r*sin(a)+side*cos(a)))
  const leaves=work.get('chips')
  for(let i=0;i<19;i++){
    const a=i*2.399
    const base=.243+.063*sin(i*.88)
    const start=.041+.013*cos(i)
    const size=.139+.047*sin(i*1.41)
    const arch=.055+.052*cos(i*3.46)
    const join=at(a,base,start)
    rod(leaves,moss,at(a,.166,.024),join,.0034*scale,4)
    for(const s of sides){
      const tone=[0x5c773b,0x546530,0x7d8f46,0x416039,0x617546][(i+(s>0?1:0))%5]
      let vein=join,margin=join
      for(let j=1;j<=7;j++){
        const t=j/7,curve=sin(PI*t)
        const r=start+size*t,y=base+arch*t+.044*curve-.042*t*t
        const centre=at(a,y,r)
        const edge=at(a,y-curve*(.018+.016*s*sin(i+t*2)),r,curve**.68*size*.31*s)
        if(j>1)leaves.tri(tone,vein,margin,centre)
        if(j<7)leaves.tri(tone,margin,edge,centre)
        vein=centre
        margin=edge
      }
    }
  }
}

function hydrangea(work:Work){
  const x=2.411,n=-.456
  pot(work,street,x,n,1.215)
  const petals=work.get('chips')
  const root=street.pos(x,sill+.17,n)
  const pink=[0xb86a68,0xd78c85,0xedbdae,0xe6a69e,0xe4988e]
  const heads=[[-.099,.631,-.021,.096],[.073,.584,.035,.086],[-.157,.484,.073,.082],
    [.108,.433,-.061,.076],[-.036,.478,-.105,.075]]
  for(const [j,[u,h,v,r]] of heads.entries()){
    const centre=street.pos(x+u,sill+h,n+v)
    rod(petals,moss,root,centre,.005,5)
    // Each head carries a cluster of small florets. The four sepals curl
    // out from a darker centre, with a little light catching each rim.
    const count=Math.floor(55+8*sin(j))
    for(let k=0;k<count;k++){
      const polar=Math.acos(1-1.715*k/count),a=k*2.4
      const depth=r*(.951+.057*sin(k*39+j))
      const ring=(t:number,d:number,lift:number):V=>{
        const i=(depth+lift)*sin(polar)+cos(t)*d*cos(polar),b=sin(t)*d
        const y=sill+h+(depth+lift)*cos(polar)-cos(t)*d*sin(polar)
        return street.pos(x+u+i*cos(a)-b*sin(a),y,n+v+i*sin(a)+b*cos(a))
      }
      const core=ring(0,0,-.004)
      for(let m=0;m<4;m++){
        const theta=k+.5*PI*m,span=r*(.302+.046*cos(k*8+m))
        const dye=pink[(k+j+m%2)%pink.length]
        let prev=ring(theta-.76,span*.33,-.003)
        for(let l=0;l<=5;l++){
          const t=l*.628-1.57
          const edge=ring(theta+.657*sin(t),span*(.514+.492*cos(t)),.001+.003*cos(t)+.0016*sin(a+m+l))
          petals.tri(dye,core,prev,edge)
          prev=edge
        }
      }
      const bud=(m:number)=>ring(m*PI*2/3,.00292,.0001)
      petals.tri(k%4?0xf9ce9d:0xd9d589,bud(0),bud(1),bud(2))
    }
  }
}

export function byTheWindow(work:Work){
  linen(work)
  cage(work)
  hydrangea(work)
  pot(work,street,3.546,-.393,.793)
  pot(work,street,1.408,-.431,.857)
  pot(work,sideWall,length-4.102,-.344,.914)
}

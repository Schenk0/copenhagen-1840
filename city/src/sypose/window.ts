import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {oval,piece,tau} from '../gadeliv/stage'
import {dist,random,type Frame,type P,type V} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {brass} from '../nyhavn/lodging/joinery'
import {turnings} from '../trinity/carving'
import {axis,floor,lane,point} from './plan'
import {pear,walnut} from './room'

const {sin,cos,PI}=Math
const perch=point(5.773,.836)
const sill=floor+.735

// Scalloped leaves rise out of the lip of each pot. The dark band and
// branching veins turn with each leaf, including the ones seen in profile.
function pelargonium(work:Work,f:Frame,x:number,n:number,k:number,coral:boolean){
  const at=(u:number,h:number,m:number)=>f.pos(x+k*u,sill+k*h,n+k*m)
  const rng=random(Math.round(100*x)),terra=work.get('whitewash')
  const profile:P[]=[[.002,.076],[.021,.099],[.031,.096],[.034,.061],[.147,.091],
    [.15,.099],[.172,.099],[.174,.083]]
  turnings(terra,coral?0xbb6841:0x9c5133,f,x,n,profile.map(([h,r])=>[sill+h*k,k*r]),16)
  work.wood.post(0x39251a,f.point(x,n),sill+k*.154,sill+k*.171,.089*k,.085*k,14)
  const leaves=[0x476233,0x748c42,0x97a951,0x526d3e,0x3c5635]
  for(let i=0;i<18;i++){
    const a=2.394*i,u=.084+.06*rng(),h=.224+i*.008+.043*rng()
    const l=.044+.032*rng(),tilt=.56*rng()-.137
    const base=at(.017*cos(a),.171,.017*sin(a))
    const pt=(j:number,t:number):V=>{
      const b=j*.125*PI,r=l*t*(j%2?.878:1),v=u+r*cos(b),w=r*sin(b)
      return at(cos(a)*v-sin(a)*w,h+t*.012+tilt*w-r*.724*cos(b),v*sin(a)+w*cos(a))
    }
    const start=pt(0,0),colour=leaves[i%5]
    rod(work.wood,0x6f8442,base,start,.0028*k,4)
    for(let j=0;j<16;j++){
      terra.tri(j%3?colour:leaves[(i+2)%5],start,pt(j,.482),pt(j+1,.482))
      terra.quad(0x374a2d,pt(j,.482),pt(j,.619),pt(j+1,.619),pt(j+1,.482))
      terra.quad(colour,pt(j,.619),pt(j,1),pt(j+1,1),pt(j+1,.619))
    }
  }
  const colours=coral?[0xd33628,0xee633f,0xb52f27]:[0xd16f68,0xffcfb2,0xec8073]
  for(let i=0;i<4;i++){
    const t=i*2.319,r=i===0?.025:.088+.05*rng()
    const x=r*cos(t),z=r*sin(t),y=i===0?.536:.396+.091*rng()
    rod(work.wood,0x7d8c47,at(.011,.171,0),at(x,y,z),k*.003,5)
    for(let j=0;j<20;j++){
      const a=2.399*j,h=1.89*(j+1)/20
      const u=x+.034*cos(a)*sin(h),w=z+.034*sin(a)*sin(h),v=y+.032*cos(h)
      const core=at(u,v,w)
      const flower=(i:number)=>{
        const b=i*.2*PI,r=i%2?.007:.018
        const reach=r*cos(b)
        return at(u+reach*cos(a)*cos(h)+r*sin(a)*sin(b),v-reach*sin(h),w+reach*sin(a)*cos(h)-r*cos(a)*sin(b))
      }
      for(let i=0;i<10;i++)terra.tri(colours[j%3],core,flower(i),flower(i+1))
    }
  }
}

function cage(work:Work){
  const x=5.773,n=-.836,p=axis.pos,y=1.808
  const ash=0xbb8950,wire=0x5b4b37
  turnings(work.wood,pear,axis,x,n,[[y,0],[y,.183],[y+.044,.174],[y+.046,0]],24)
  const pt=(i:number,v:number,r:number)=>p(x+r*cos(tau*i/28),y+v,n+r*sin(tau*i/28))
  for(let i=0;i<28;i++){
    for(const [h,r] of [[.055,.179],[.226,.169],[.348,.164],[.45,.113]]){
      rod(work.wood,ash,pt(i,h,r),pt(i+1,h,r),.008,5)
    }
    for(const [v,u,r,s] of [[.051,.348,.179,.164],[.348,.45,.164,.113],[.45,.539,.113,.028]]){
      rod(work.iron,wire,pt(i,v,r),pt(i,u,s),.0025,4)
    }
  }
  rod(work.wood,walnut,p(x-.176,y+.133,n),p(x+.176,y+.133,n),.008)
  work.iron.post(brass,perch,y+.513,y+.563,.046,.023,12)
  rod(work.iron,wire,p(x,y+.561,n),p(x,2.994,n),.004,5)
  work.iron.post(brass,perch,2.984,3.124,.016,.018,8)
  for(const s of sides)work.wood.post(ash,axis.point(x+s*.124,n+.013),y+.041,y+.094,.031,.034,9)
}

export function windowGarden(work:Work,parent:Group){
  pelargonium(work,axis,4.291,-.318,1.119,true)
  pelargonium(work,axis,6.195,-.317,.888,false)
  pelargonium(work,lane,3.161,-.277,1.092,true)
  pelargonium(work,lane,5.037,-.299,.921,false)
  cage(work)
  const root=new Activity('Fuglen ved Vinduet')
  parent.add(root)
  root.position.set(perch[0],1.941,perch[1])
  root.rotation.y=-Math.atan2(axis.dz,axis.dx)
  const bird=piece(root,b=>{
    oval(b,0xdc9b43,0,.053,.001,.038,.044,12)
    for(const s of sides){
      rod(b,0xae7633,[.011*s,.024,.002],[.011*s,.003,.001],.003,5)
      oval(b,0x977044,.026*s,.057,-.014,.016,.026,8)
    }
    rod(b,0x7c6032,[0,.047,-.021],[0,.013,-.106],.012,7)
  })
  const head=piece(bird,b=>{
    oval(b,0xecc356,0,0,0,.026,.026,11)
    for(const s of sides)oval(b,0x29251d,.021*s,.004,.013,.004)
    b.tri(0xc88c47,[-.008,-.006,.021],[.008,-.006,.021],[0,-.013,.044])
  })
  head.position.set(0,.086,.023)
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(perch,eye)
    root.visible=range<13.2
    if(!root.visible||time-last<(range>6?.153:.035))return
    last=time
    const a=time%4.69
    const hop=Math.max(0,1-Math.abs(a-1.42)*7.106)
    bird.position.set(.024*cos(time*1.173)*hop,.047*hop*(2-hop),0)
    bird.rotation.x=.114*sin(time*4.426)+.37*hop
    head.rotation.y=.139+1.079*Math.tanh(5*sin(time*1.78)+2.73*cos(time*4.09))
  }
}

import {type Frame,random} from '../geometry'
import {resident} from '../crowd'
import type {YardWork} from '../wing'
import {rod} from '../moulding'
import {sides} from '../mason'
import {frame,pt} from './plan'

const oak=0x725037,fir=0x98704c,split=0xb08e67,cord=0xb3a074
const {cos}=Math

function knot(w:YardWork,g:Frame,u:number,n:number,y:number){
  const at=g.point(u,n)
  for(const off of [-.064,-.037,.003,.031,.067]){
    w.trim.wood.post(cord,at,y+off,y+off+.026,.117,.12,8)
  }
  rod(w.trim.wood,0x806344,g.pos(u-.089,y+.117,n+.056),g.pos(u+.101,y-.109,n+.06),.027,6)
}

function ladder(w:YardWork,g:Frame,x:number,v:number,h:number){
  const {body,trim}=w
  const p=(u:number,y:number)=>g.pos(x+u,y,v+.296*(h-y))
  for(const s of sides){
    rod(body.wood,0xa37e56,p(.337*s,0),p(.316*s,h+.752),.054,6)
    for(const y of [.302,h-.097])rod(trim.iron,0x463626,p(s*.337,y),p(s*.336,y+.052),.061,6)
  }
  const count=Math.floor(h/.277)
  for(let i=1;i<=count;i++){
    const y=h*i/(count+.36)
    rod(body.wood,fir,p(-.372,y),p(.372,y),.033,7)
  }
}

// The plank beds are carried on putlogs and rough poles lashed together.
function run(w:YardWork,g:Frame,length:number,bays:number,tiers:number,seed:number){
  const rand=random(seed)
  const {body,trim}=w
  const spacing=length/bays
  const rise=2.866,inside=.43,outside=1.888
  const at=g.pos
  for(let i=0;i<=bays;i++){
    const u=i*spacing
    for(const z of [inside,outside]){
      const foot=g.point(u,z)
      const height=rise*tiers+.816+.877*rand()
      const a=at(u+.143*(rand()-.5),height,z+.14*(rand()-.5))
      const colour=i%3===0?fir:oak
      rod(body.wood,colour,at(u,0,z),a,.091,9)
      body.wood.box(0x775636,g,u,.065,z,.521,.111,.276)
      trim.wood.post(split,foot,.136,.273,.097,.097,8)
    }
    for(let k=1;k<=tiers;k++){
      const y=k*rise
      const end=outside+.213+.091*rand()
      rod(body.wood,oak,at(u,y-.153,-.016),at(u,y-.153,end),.102,6)
      trim.wood.box(split,g,u,y-.147,end,.097,.108,.023)
      knot(w,g,u,outside,y-.113)
      if(i>=bays)continue
      const flip=(i+k)%2
      if(i===0||i===bays-1||k===1||rand()<.48){
        const l=u+spacing*flip,r=u+spacing*(1-flip)
        const n=outside+.08
        rod(body.wood,0x836044,at(l,y-.126,n),at(r,y-rise+.193,n),.06,5)
      }
    }
  }
  for(let k=1;k<=tiers;k++){
    const y=k*rise
    for(const n of [inside,outside]){
      body.wood.box(oak,g,length*.5,y-.084,n,length+.714,.144,.146)
    }
    for(const q of [.517,.971]){
      if(k<tiers&&q<.7)continue
      const h=y+q
      rod(body.wood,fir,at(-.253,h,outside),at(length+.257,h,outside),.045)
    }
    for(let j=0;j<7;j++){
      const n=inside+.21*j+.113
      for(let i=0;i<bays;i+=2){
        const size=Math.min(bays-i,2)*spacing
        const u=(i+.5*Math.min(bays-i,2))*spacing
        const w=i===0||i+2>=bays?.234+.329*rand():.091
        body.wood.box(j%3===0?split:fir,g,u,y+.016+.019*((i/2)%2),n,w+size,.066,.206)
      }
    }
  }
  if(tiers>=2)ladder(w,g,length-.964,outside+.273,rise*2)
  else ladder(w,g,length*.5,outside+.153,rise)
}

function timberFrame(w:YardWork){
  const g=frame(14.188,-9.641,15.188,-9.641)
  const {body,trim}=w
  const a=g.pos
  // A pair of sheer legs with stays and a wooden winch on a sill.
  const top=11.168
  const pitch=.659
  for(const s of sides){
    body.wood.box(oak,g,s*2.466,.133,0,.37,.277,6.364)
    for(const r of sides)rod(body.wood,fir,a(s*2.439,.168,r*2.901),a(s*.128,top+.526,.087),.142,7)
    body.wood.box(0x8c633e,g,s*pitch,.923,-2.337,.228,1.835,.261)
    body.wood.box(0x49392a,g,s*pitch,1.764,-2.337,.251,.139,.29)
    rod(body.wood,oak,a(s*pitch,1.202,-2.329),a(s*1.467,.243,-2.329),.112,4)
  }
  for(const z of [-2.317,.141,2.77])body.wood.box(oak,g,0,.181,z,5.697,.273,.24)
  body.wood.box(oak,g,0,top-.291,0,2.451,.297,.574)
  body.wood.box(0x46342a,g,0,top-.045,0,1.332,.229,.651)
  for(let i=0;i<5;i++){
    rod(trim.wood,cord,a(-.69,top+i*.049,-.161),a(.69,top+i*.049,-.161),.022,5)
  }
  // Three lines take the strain, running from the drum to the elevated sheave.
  for(let i=0;i<3;i++){
    const v=-.028+.086*i
    rod(body.wood,0x93724a,a(v,1.653,-2.33),a(v,top-.314,-.128),.022,6)
    rod(body.wood,0xac9469,a(v,top-.314,.158),a(v,5.168,.181),.019,6)
  }
  for(const s of sides){
    rod(body.wood,0x765034,a(0,.263,.745*s+.169),a(0,top-.781,s*.12+.047),.093,5)
  }
  rod(body.wood,oak,a(-.997,1.491,-2.36),a(1.195,1.491,-2.36),.223,14)
  for(let i=0;i<27;i++){
    const u=(i-13)*.038
    rod(trim.wood,i%5?cord:0x9b8161,a(u,1.491,-2.36),a(u+.036,1.491,-2.36),.25,12)
  }
  body.wood.box(0x774632,g,0,4.538,.196,.86,1.494,.764)
  for(const y of [3.939,5.047])body.iron.box(0x463f35,g,0,y,.196,.908,.172,.795)
  for(let i=0;i<4;i++){
    const t=i*.785
    rod(body.wood,fir,a(1.107,1.491+.911*cos(t),-2.36+.911*Math.sin(t)),a(1.107,1.491-.911*cos(t),-2.36-.911*Math.sin(t)),.051)
  }
}

export function scaffolds(w:YardWork){
  run(w,frame(-5.644,-.426,-6.644,-.426),11.542,4,3,5483)
  run(w,frame(17.91,-.388,16.91,-.388),9.183,3,1,9234)
  run(w,frame(-7.277,28.472,-7.277,27.472),8.184,3,2,811)
  run(w,frame(7.071,39.066,7.071,40.066),9.623,4,2,1635)
  timberFrame(w)
  resident(pt(-9.762,-1.882),2.205,1,'tend',8.655)
}

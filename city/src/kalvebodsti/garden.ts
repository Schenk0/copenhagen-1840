import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {avenue} from '../enghave/site'
import {box} from '../faelled/site'
import {floor,iron,type Yard} from '../faelled/yard'
import {random,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {overheadGate} from '../world'
import {at,beds,crossings,ditch,first} from './site'

const {sin,cos,PI}=Math
const paint=0xe6dcbf,sage=0x536d58,oak=0x705238,pale=0xceba97
const boards=[0x887052,0x89765a,0x998267,0xa18b69,0x85694d]
const blooms=[0xab403c,0xa5434b,0xcd6b62,0xdc997f,0xdb8774,0xab424b]

// Pile the spoil on the sides of a shallow open drain. Only little
// pockets of dark water remain in the low stretches between the banks.
function drain({body,trim}:Yard){
  const r=random(641665),steps=227,start=beds[0][0],stop=beds[2][1]
  function bank(x:number,t:number,k:number){
    const y=floor(avenue,x,ditch+t)
    return avenue.pos(x,y+k,ditch+t)
  }
  const banks=Array.from({length:steps+1},(_,i)=>{
    const x=start+(stop-start)*i/steps
    const cross=Math.min(...crossings.map(b=>Math.abs(x-b.x)))
    const width=.195+.04*sin(.221*x)+.046*r()
    const cut=Math.min(1,Math.max(0,cross-.843),i/4,(steps-i)/4)
    const lip=(.073+.102*r())*cut
    const edge=(.381+.134*r())*(.63+.37*cut)
    return {x,row:[
      bank(x,-.825,-.056),bank(x,-edge,lip*1.17),bank(x,-width,.017),
      bank(x,width,.016),bank(x,edge,lip),bank(x,.711+.164*r(),-.046)
    ]}
  })
  const colour=[0x4c4931,0x4b412e,0x382f25,0x504630,0x54522f]
  for(let i=1;i<=steps;i++){
    const {row:a,x}=banks[i-1],{row:b}=banks[i]
    for(let j=0;j<5;j++)body.stone.quad(colour[j],a[j],b[j],b[j+1],a[j+1])
    if((x>129&&x<154||x>186&&x<207||x>221&&x<242)&&sin(x*1.03)+cos(x*.637)<.392){
      const p=(j:number,k:number):V=>{
        const [u,h,n]=banks[j].row[k]
        return [u,h+.009,n]
      }
      body.get('water').quad(0xffffff,p(i-1,2),p(i-1,3),p(i,3),p(i,2),.61,.989)
    }
    if(crossings.some(b=>Math.abs(b.x-x)<1.715))continue
    for(let j=0;j<(i%3?2:4);j++){
      const u=x+r()*.576,n=ditch+.329+r()*.325
      const h=.124+(i%3?.187:.323)*r()
      leafy(trim,avenue,u,n,floor(avenue,u,n)+.064,.341+.303*r(),h,j%2?0xa9b866:0xc2b476)
    }
  }

  // A few woody shoots visible through the foliage, with clusters of
  // small unripe berries on the stems nearest the crossings.
  for(const [a,b]of beds){
    for(let x=a+.52;x<b-.22;x+=1.34+.67*r()){
      if(Math.min(...crossings.map(g=>Math.abs(g.x-x)))>6.752&&Math.abs(x-191)>4)continue
      const n=ditch-.507,y=floor(avenue,x,n),p=avenue.pos
      for(const s of sides){
        const q=p(x+s*.149,y+.321,n+.084)
        const height=.331+r()*.157
        rod(trim.wood,oak,p(x,y+.051,n),q,.019,5)
        rod(trim.wood,oak,q,p(x+s*.339,y+height,n+.254),.009,5)
        leafy(trim,avenue,x+s*.234,n+.194,y+.242,.416,.312,0x94a959)
        for(let j=0;j<3;j++){
          const t=.49+.124*j
          sphere(trim.get('chips'),j%2?0x9cad50:0xb0b550,avenue,x+s*(.149+.19*t),
            y+.298+t*(height-.321)-.024*r(),n+.101+.17*t,.013,5,.018)
        }
      }
    }
  }
}

function bridges({body,trim}:Yard){
  for(const {x,deck:y}of crossings){
    const painted=x===first,c=painted?paint:oak
    const p=(u:number,h:number,n:number)=>avenue.pos(x+u,y+h,ditch+n)
    for(const s of sides){
      const u=x+s*1.092
      body.wood.box(0x513b2b,avenue,x+s*.796,y-.118,ditch,.139,.174,2.532)
      for(const d of sides){
        const n=ditch+d*1.153
        body.wood.box(c,avenue,u,y+.398,n,.149,1.385,.149)
        if(!painted){
          body.wood.box(0x9c835f,avenue,u,y+1.109,n,.152,.036,.152)
          continue
        }
        body.wood.box(sage,avenue,u,y+1.063,n,.19,.042,.192)
        body.wood.box(paint,avenue,u,y+1.095,n,.17,.032,.17)
        turnings(trim.wood,paint,avenue,u,n,[
          [y+1.11,.062],[y+1.142,.027],[y+1.197,.057],[y+1.247,.018],[y+1.266,0]
        ],9)
      }
      body.wood.box(c,avenue,u,y+.957,ditch,.126,.084,2.32)
      body.wood.box(painted?sage:c,avenue,u,y+.211,ditch,.073,.105,2.32)
      for(const d of sides){
        const u=s*1.092+.021*d
        for(const half of sides){
          const n=half*.574
          beam(body.wood,c,p(u,.239,n-d*.571),p(u,.935,n+d*.571),.039,.056,.004)
        }
      }
      body.wood.box(c,avenue,u,y+.518,ditch,.109,1.124,.106)
    }
    for(let j=-7;j<=7;j++){
      const n=j*.17
      beam(body.wood,boards[(j+7)%5],p(-1.207,-.028,n),p(1.207,-.028,n),.166,.056,.004)
      for(const s of sides)trim.iron.post(iron,at(x+s*.796,ditch+n),y-.003,y+.005,.011,.01,6)
    }
  }
}

function roses({body,trim}:Yard){
  const r=random(18401),y=crossings[0].deck
  const p=(x:number,h:number,n:number)=>avenue.pos(first+x,y+h,ditch+n)
  const curve=(a:number,n:number)=>p(1.09*cos(a),2.057+1.084*sin(a),n)
  overheadGate(box(avenue,first,ditch,2.185,2.15),y+2.915)

  for(const s of sides){
    const x=first+s*1.092
    for(const z of [-.868,.868]){
      const n=ditch+z
      body.wood.box(paint,avenue,x,y+1.035,n,.112,2.096,.111)
      body.wood.box(sage,avenue,x,y+.303,n,.132,.593,.133)
      body.wood.box(paint,avenue,x,y+.596,n,.149,.063,.149)
      body.wood.box(paint,avenue,x,y+2.052,n,.169,.103,.174)
      body.wood.box(sage,avenue,x,y+2.091,n,.183,.034,.186)
    }
    for(let j=0;j<14;j++){
      const a=PI*j/14
      beam(body.wood,paint,curve(a,s*.868),curve(a+PI/14,s*.868),.084,.117,.006)
    }
    for(let j=0;j<7;j++){
      const a=PI*(j+.5)/7
      if(s>0)beam(body.wood,pale,curve(a,-1.052),curve(a,1.052),.077,.059,.006)
      trim.wood.box(paint,avenue,x,y+1.491,ditch+(j-3)*.233,.024,1.059,.042)
    }
    for(const h of [1.32,1.714,2.022])body.wood.box(paint,avenue,x,y+h,ditch,.065,.044,1.81)
  }

  // The canes reach up each cheek and meet over the first bridge.
  function spray(x:number,h:number,n:number,size:number){
    leafy(trim,avenue,first+x,ditch+n,y+h-.061,.58*size,.464*size,0x99ac71)
    const c=blooms[Math.floor(r()*blooms.length)],face=n<0?-1:1
    const petals=trim.get('chips')
    for(let j=0;j<2;j++){
      const a=PI*j+r(),radius=.026+.021*r()
      const u=x+.102*cos(a)*size,v=h+.172*size+.082*sin(a)
      const z=n+face*(.076+.067*r())*size
      const heart=p(u,v,z)
      const tilt=.351+.627*r(),yaw=.692*cos(x*2.844+n)
      const petal=(i:number,d:number,lift:number)=>{
        const t=i*.2*PI+a
        const dx=d*cos(t),dy=d*sin(t)
        return p(u+radius*dx,v+radius*dy*cos(tilt),z+face*radius*(lift-dy*sin(tilt)-dx*yaw))
      }
      for(let k=0;k<10;k++){
        const rim=petal(k,.9+.103*cos(2.4*k),.49+.276*sin(k*PI*.6))
        const tip=petal(k+1,.9+.103*cos(2.4*(k+1)),.49+.276*sin((k+1)*PI*.6))
        petals.tri(k%3?c:0xde8974,heart,rim,tip)
        petals.tri(0x9c483c,heart,petal(k,.493,.364),petal(k+1,.492,.362))
      }
      rod(trim.wood,0x565927,p(x,h+.021,n),heart,.005,3)
      leafy(trim,avenue,first+u,ditch+z-.038*face,y+v-.131,.232,.235,0x749442)
    }
  }
  for(const s of sides)for(let k=0;k<3;k++){
    const n=k*.832-.832
    let prev=p(s*1.19,-.12,n)
    for(let i=0;i<18;i++){
      const a=(i-8)*.173,n1=n+.121*sin(i*1.731+s)
      const h=i<8?i*.262:2.06+1.134*sin(a)
      const x=s*(i<8?1.147+.048*sin(i*2.844):1.118*cos(a))
      const q=p(x,h,n1)
      rod(trim.wood,0x695236,prev,q,i<4?.028:.014,5)
      prev=q
      if(i%3||r()<.632)spray(x,h,n1,.77+.631*r())
    }
    spray(s*(1.304+.184*r()),.183,n*1.168,1.746)
  }
}

export function garden(yard:Yard){
  drain(yard)
  bridges(yard)
  roses(yard)
  finishDomestic(yard.trim)
}

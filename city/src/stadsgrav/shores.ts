import type {Group} from 'three'
import {promenade} from '../company'
import {along,type Frame,type P,random,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {project} from '../kastellet/buildings'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {plantings} from '../nordervold/plants'
import {easel} from '../nyhavn/academy/easel'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {ash,block,cargo,oak,seat,tar} from './kit'
import {arch,ground,laundry,net} from './site'

const {PI,sin,cos}=Math
const flax=[0xece7cd,0xfffcf6,0xffedcc,0xf7f0dc,0xcacaba,0xeee7d8]

function skiff({body,trim}:YardWork,f:Frame){
  const at=f.pos
  function section(a:number,b:number){
    const t=1-a*a
    return at(a*3.041,.239+.532*b*b+.021*b+.463*a**4*(1-.646*b),.889*t**.67*sin(b*1.436))
  }
  for(const s of sides)for(let i=0;i<16;i++){
    const a=2*i/16-1,b=a+.125
    for(let j=0;j<6;j++){
      const n=s*j/6,m=s*(j+1)/6
      const shade=j===5?0x36554c:j===4?0xd4bf92:j%2?0x856041:0x735539
      body.wood.quad(shade,section(a,n),section(b,n),section(b,m),section(a,m))
      rod(trim.wood,j>4?oak:tar,section(a,m),section(b,m),.016,4)
      if(i&&i%2===0)rod(trim.wood,ash,section(a,n),section(a,m),.039,6)
    }
    beam(body.wood,tar,section(a,s),section(b,s),.082,.071,.003)
    if(i===4||i===8||i===12){
      const x=a*3.041
      if(s>0){
        body.wood.box(ash,f,x,.641,0,.259,.07,(1-a*a)**.67*1.646)
        body.wood.box(oak,f,x,.112,0,.274,.251,1.976)
      }
      beam(body.wood,bark,f.pos(x,.088,s*.821),section(a,s*.526),.114,.105)
    }
  }
  for(const s of sides){
    body.wood.box(oak,f,s*3.014,.772,0,.149,.514,.116)
    beam(body.wood,ash,at(-1.861,.729,s*.429),at(1.43,.731,s*.269),.062,.068,.018)
    body.wood.box(oak,f,-1.993,.786,s*.442,.725,.053,.131)
  }
  block(f,0,0,5.76,1.701)
}
const bark=0x59462f

function drying(w:YardWork,f:Frame,x:number,n:number,l:number,high:number){
  const {body,trim}=w
  const y=ground(f.point(x,n))
  const p=(u:number,v:number)=>{
    const drop=v*(1.421+.267*cos(u*5.31))
    return f.pos(x+l*(u-.5),y+high-.985*u*(1-u)-drop,n+.119*drop*sin(7.5*u)+.116*sin(32*u)*v)
  }
  for(const s of sides){
    const u=x+l*.5*s
    rod(body.wood,oak,f.pos(u+s*.16,y-.174,n),f.pos(u,y+high+.286,n),.066,7)
    beam(body.wood,bark,f.pos(u,y+high-.214,n),f.pos(u+.369*s,y,n+1.068),.081,.089)
    block(f,u,n,.279,.389)
  }
  for(let i=0;i<32;i++){
    const a=i/32,b=(i+1)/32
    for(const t of [0,1])rod(body.wood,t?oak:tar,p(a,t),p(b,t),t?.023:.027,6)
    if(i%2===0){
      const [x,y,z]=p(a,.032)
      sphere(body.wood,ash,f,(x-f.x)*f.dx+(z-f.z)*f.dz,y,(x-f.x)*f.dz-(z-f.z)*f.dx,.057,6,.102)
    }
    for(let j=0;j<8;j++){
      const left=p(j%2?a:b,j/8),right=p(j%2?b:a,(j+1)/8)
      const other=p(j%2?b:a,j/8),far=p(j%2?a:b,(j+1)/8)
      const strand=(b:typeof trim.wood,c:number,a:V,d:V)=>{
        const lift=(v:V):V=>[v[0],v[1]+.018,v[2]]
        b.quad(c,a,lift(a),lift(d),d)
      }
      strand(j%2?trim.wood:body.wood,tar,left,right)
      strand(trim.wood,0x69543b,other,far)
    }
  }
  block(f,x,n,l,.237)
}

function fishing(w:YardWork){
  const f=net,put=dress(f)
  const {body,trim}=w
  skiff(w,along(f.point(2.061,4.049),f.point(8.483,2.184)))
  drying(w,f,-4.943,1.963,5.067,2.313)
  drying(w,f,7.673,.514,4.268,1.994)
  for(const u of [-12.434,-10.695,5.497,7.936,10.17]){
    body.wood.post(tar,f.point(u,6.724),-.184,1.772+.397*sin(u),.124,.083,7)
    block(f,u,6.724,.195,.197)
  }
  const h=cargo(f,'table',1.31,-.973,.013,1.186)
  put('herring',1.002,h,-.991,.134)
  put('board',1.567,h,-.86)
  put('cod',1.574,h+.039,-.88,-.278)
  put('knife',1.638,h,-1.178,.073)
  for(let i=0;i<11;i++){
    const x=-7.138+i*.369
    const a=f.pos(x,1.96-.015*i,1.819),b=f.pos(x,1.54-.1*cos(i*.43),1.821)
    rod(trim.wood,tar,a,b,.012,4)
    put('cod',x,b[1]+.107,1.823,.197,.844,0,1.421)
  }
  cargo(f,'hawser',-2.441,-.077,.244)
  cargo(f,'tub',-.796,.411,-.41,1.381)
  cargo(f,'case',.553,.602,.181)
  cargo(f,'case',2.584,-.66,-.317)
  cargo(f,'pail',2.407,-1.689)
  cargo(f,'sack',-7.908,.187,.246)
  cargo(f,'case',-5.144,.672,.183)
  cargo(f,'cask',8.474,-.748,.28)
  onDuty(f.point(1.162,-.05),f.point(1.31,-.98),8,'tend')
  onDuty(f.point(.289,-1.781),f.point(1.182,-.93),7,'browse')
  onDuty(f.point(-4.323,1.164),f.point(-4.342,2.211),3,'tend')
  onDuty(f.point(-.124,5.971),f.point(.588,9.441),19,'watch')
  onDuty(f.point(-1.281,6.353),f.point(-1.616,10),3,'net')
  easel(w,f.point(-9.846,1.298),f.point(-4.743,6.223))
  promenade([f.point(-16,-4),f.point(-8,-3.56),f.point(8,-3.35),f.point(13,-2.681),f.point(12,-5.061),f.point(1,-5.231),f.point(-9,-5.531)],58,
    [{at:17,clothes:[10,5],pause:[19,6]}])
}

function linen(w:YardWork){
  const f=laundry,put=dress(f),{body,trim}=w
  const r=random(183111),linen=new MarketCloth()
  for(let row=0;row<3;row++){
    const n=-row*4.143-.356,x0=-9.721+row*.912
    for(let segment=0;segment<2;segment++){
      const x=x0+segment*9.638
      const h=ground(f.point(x,n))+2.658,k=ground(f.point(x+9.638,n))+2.658
      for(const u of !segment?[x,x+9.638]:[x+9.638]){
        const y=ground(f.point(u,n))
        body.wood.post(oak,f.point(u,n),y-.117,y+2.768,.081,.067,7)
        block(f,u,n,.178,.182)
      }
      const y=(s:number)=>h+(k-h)*s-1.57*s*(1-s)
      const p=(t:number)=>f.pos(x+t*9.638,y(t),n)
      for(let j=0;j<12;j++)rod(body.wood,bark,p(j/12),p((j+1)/12),.016,5)
      const count=5+row%2
      for(let i=0;i<count;i++){
        if(r()>.945)continue
        const t=(i+.509)/count,u=x+t*9.638,d=.397/count
        const roll=Math.atan((y(t+d)-y(t-d))/(19.276*d))
        const sheet=r()>.29,tone=flax[Math.floor(r()*flax.length)]
        put(sheet?'sheet':'towel',u,y(t),n,0,[sheet?1.091:.984,sheet?1.666:1.319,1.225],0,roll,tone)
        for(const s of sides)trim.wood.box(ash,f,u+s*(sheet?.499:.251),y(t)-.014+s*roll*.49,n,.043,.144,.069)
      }
      block(f,x+4.819,n,9.628,.247)
    }
  }
  for(const s of sides)for(let i=0;i<4;i++){
    const u=s*(12.42+1.822*i),width=1.32+r()*.227,n=-13+r()*3,l=13+r()*2
    linen.patch(5,16,width,{field:flax[i],trim:0xc9be9a,braid:0},(a,b)=>{
      const x=u+width*a+.128*sin(b*6.28),d=n+l*b,y=ground(f.point(x,d))
      return {p:f.pos(x,y+.108+.032*cos(a*8+b*9),d),grain:[width*a,l*b],slack:.069*sin(a*PI),hem:l*b}
    })
  }
  linen.mesh(body.group)
  const h=cargo(f,'hamper',-2.371,2.188,-.491)
  put('bundle',-2.391,h-.034,2.173,.731,.897)
  cargo(f,'washTub',-.937,1.56,0,1.484)
  cargo(f,'nested',.267,1.57,.486)
  cargo(f,'waterPail',.81,2.14,-.138)
  cargo(f,'tub',1.858,1.516,.181)
  cargo(f,'pump',5.417,1.611,.52)
  cargo(f,'pail',4.863,2.117)
  cargo(f,'cask',6.893,2.128,.48)
  onDuty(f.point(-1.291,2.607),f.point(-.803,1.532),7,'brew')
  onDuty(f.point(-3.212,1.531),f.point(-2.391,2.165),8,'stoop')
  onDuty(f.point(1.684,2.491),f.point(-1.151,2.731),19,'talk')
  onDuty(f.point(4.561,1.193),f.point(5.417,1.612),5,'tend')
  promenade([f.point(-9.9,5.836),f.point(-5.3,4.511),f.point(3,4.261),f.point(8.9,4.16),f.point(10.2,5.911),f.point(3.2,6.196),f.point(-7.3,6.731)],47,
    [{at:7,clothes:[8],pause:[18,7]}])
}

function willow(w:YardWork){
  const f=arch,{body,trim}=w
  const shrubs=plantings(body.group)
  const base=(u:number)=>ground(f.point(u,-3))
  const arc=(u:number,a:number)=>f.pos(u,base(u)+1.55+1.617*sin(a),-3+2.31*cos(a))
  for(let i=-6;i<=6;i++){
    const u=i*1.711
    for(const s of sides){
      const n=-3+2.31*s,p=f.point(u,n)
      rod(body.wood,oak,f.pos(u,ground(p)-.109,n+.157*s),arc(u,s>0?0:PI),.063,7)
      if(i%3!==0)shrubs.plant(f,u,ground(p),n,1.063,1.214,i%2===0)
      block(f,u,n,.187,.267)
    }
    for(let j=0;j<10;j++){
      const a=PI*j/10
      const b=arc(u,a)
      rod(body.wood,bark,b,arc(u,a+PI/10),.063,6)
      if(i<6&&j%2===0)rod(trim.wood,oak,b,arc(u+1.711,a),.031)
      if((j+2*i)%3===0)shrubs.plant(f,u,b[1]-.219,-3+2.31*cos(a),1.34,.795,true)
    }
  }
  for(const s of sides){
    const u=7.386*s
    seat(w,f,u,1.217)
    seat(w,f,-u,-8.367)
  }
  shrubs.finish()
  const put=dress(f),h=cargo(f,'table',1,1.029,.26)
  put('basket',.743,h,1.044)
  put('flagon',1.25,h,1.156)
  put('biscuits',1.042,h,.938,.13)
  cargo(f,'hamper',1.923,1.219)
  onDuty(f.point(.766,1.751),f.point(.972,1.042),7,'tend')
  onDuty(f.point(-.364,.217),f.point(.893,1.082),10,'talk')
  const loop:P[]=[[-15.72,-2.81],[-12.75,-3.237],[-7,-3.29],[6,-3.237],[13.539,-3.167],[15.271,-3.803],[13.771,-7.348],
    [5.63,-10.421],[-6.122,-10.523],[-13.673,-8.711]]
  promenade(loop.map(p=>f.point(...p)),62,[{at:13,clothes:[5,10],pause:[27,5]},{at:49,clothes:[11]}])
}

export function shores(parent:Group){
  for(const [name,f,build] of [
    ['Garn til Tørre',net,fishing],['Blegpladsen',laundry,linen],['Løvgangen',arch,willow]
  ] as const)project(parent,name,f.point(0,0),build,211)
}

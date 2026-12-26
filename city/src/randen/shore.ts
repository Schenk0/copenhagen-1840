import {barrow} from '../carts'
import {marketCart} from '../farm'
import {box} from '../gammelholm/layout'
import {contact,oak,pine,tar} from '../gammelholm/timber'
import {random,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {fly,linen,red,sight} from './fixtures'
import {heaps,loads,quay,scratch} from './site'

const {PI,sin,cos}=Math

function spoil({body,trim}:YardWork,f:Frame,x:number,n:number,w:number,d:number,h:number){
  const r=random(18551+x*119|0),p=f.pos
  const point=(i:number,j:number)=>{
    const a=PI*i/16,k=j/6
    const t=(1-k**1.42)*(.479+.051*cos(8*a+k)+.053*sin(14*a))
    return p(x+w*t*cos(a),.017+k*h*(.871+.133*(1-k)*sin(x+31*a+i*.32)),n+d*t*sin(a))
  }
  for(let i=0;i<32;i++)for(let j=0;j<6;j++)
    body.stone.quad(r()<.7?0x785545:0x6a4836,point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j),.442,.367)
  for(let i=0;i<80;i++){
    const a=PI*2*r()
    const l=.461+r()*.159
    const u=x+cos(a)*w*l,v=n+sin(a)*d*l
    trim.stone.post(i%3?0x684d3c:0x8e754e,f.point(u,v),.031,.057+.157*r(),.132,.047,5)
  }
  contact(f,x,n,w,d)
}

export function mounds(w:YardWork){
  const f=heaps,p=f.pos
  spoil(w,f,0,0,12.41,6.14,2.561)
  spoil(w,f,9.731,-2.712,6.714,3.789,1.927)
  for(let i=0;i<5;i++){
    const x=(i-2)*1.765
    const a=p(x-.236,.038,-3.84),b=p(x+.127,2.46+.33*sin(i),-2.226)
    rod(w.body.wood,pine,a,b,.033)
    beam(w.body.iron,0x514138,a,p(x-.18,.486,-3.55),.242,.062)
  }
  barrow(f.point(5.783,-6.423),Math.atan2(f.dz,f.dx)+.843,'empty')
  onDuty(f.point(-1.466,-4.126),f.point(-1.186,-3.18),3,'ram')
  onDuty(f.point(2.043,-4.343),f.point(2.316,-3.639),1,'stoop')
  onDuty(f.point(3.149,-4.718),f.point(1.955,-4.135),4,'talk')
  for(let i=0;i<7;i++){
    const x=i*7-18
    w.body.wood.post(i%2?tar:oak,f.point(x,7.376),0,1.919,.051,.041)
    for(let j=0;j<6;j++)w.trim.wood.post(j%2?red:linen,f.point(x,7.376),1.226+j*.097,1.327+j*.097,.056)
    prop(box(f,x,7.376,.1,.1))
  }
}

export function dredging(w:YardWork){
  const f=loads,p=f.pos,b=w.body.wood
  const cart=at(f,-.318,-1.316,-.173)
  marketCart(cart.point(0,0),Math.atan2(cart.dz,cart.dx),1,'tubs')
  onDuty(cart.point(-1.779,1.034),cart.point(-.611,.416),1,'tend')
  onDuty(cart.point(3.396,-1.327),cart.point(3.184,-.326),4,'watch')
  onDuty(cart.point(-1.977,2.324),cart.point(-1.678,.987),7,'talk')
  // An open lighter with raised ends holds the last load of wet mud.
  const y=-.384,n=-10.371
  const floor=(x:number,d:number)=>p(x,y+.28*(x/7)**4,n+d)
  for(const s of sides){
    for(let j=0;j<14;j++){
      const left=j-7,right=j-6
      const rib=(x:number,k:number)=>floor(x,s*(1.726-.683*(x/7)**4)*k)
      const u=rib(left,1),v=rib(right,1)
      beam(b,tar,u,v,.204,.221)
      b.quad(0x66442b,u,v,p(right,-2.011,n+1.231*s),p(left,-2.011,n+1.231*s))
      if(j%2===0)beam(b,oak,rib(left,.827),p(left,-1.163,n+.951*s),.093,.141)
    }
    b.box(tar,f,7*s,-.963,n,.174,1.697,2.167)
    b.box(pine,f,5.972*s,-.314,n,1.822,.122,2.178)
    rod(w.trim.wood,oak,p(6.592*s,-.218,n),p(9.244*s,.528,-5.916),.023)
    b.post(tar,f.point(9.244*s,-5.916),-.21,.76,.116,.093)
    prop(box(f,9.244*s,-5.916,.232,.237))
  }
  b.box(0x453123,f,0,-1.148,n,12.769,.146,2.674)
  for(let i=0;i<16;i++){
    const x=-4.819+.633*i,h=-.289+.443*sin(i*1.411)
    for(const s of sides){
      const a=p(x,h,n),b=p(x+.633,-.289+.443*sin((i+1)*1.411),n)
      w.body.stone.quad(0x634737,a,b,p(x+.633,-.939,n+1.286*s),p(x,-.939,n+1.286*s))
    }
  }
  for(const s of sides){
    const u=-4.612+s*.587
    beam(b,oak,p(u,.071,-6.814),p(u,-.251,n+.342),.21,.084)
  }
  for(let i=0;i<18;i++){
    const t=i/17
    b.box(pine,f,-4.613,.083-.315*t,-6.711-3.336*t,1.361,.07,.174)
  }
  barrow(f.point(-5.661,-4.767),.951,'empty')
  prop(box(f,-4.631,-6.844,1.361,.151))
  onDuty(f.point(-4.451,-5.417),f.point(-5.646,-4.593),4,'greet')
}

export function surveyors(w:YardWork){
  const f=scratch
  fly(w,f,0,0,6.753,4.241,0xd4b68a)
  tally(f)
  sight(w,at(f,6.173,1.946,1.716))
  onDuty(f.point(6.344,1.157),f.point(6.211,2.249),5,'watch')
  onDuty(f.point(8.163,1.774),f.point(6.244,2.144),2,'draw')
  const s=stand(f)
  s('case',-2.157,1.304)
  s('case',-1.383,1.221,.152)
  s('cask',-2.227,-1.036)
  s('stool',1.646,-.351,.331)
  s('tub',1.983,1.421)
  onDuty(f.point(-1.837,.214),f.point(-2.082,1.196),3,'stoop')
  for(let j=0;j<4;j++)w.body.wood.post(tar,quay.point(95.719+j*3,-.531),-2.376,.391,.181,.144)
}

import {barrow} from '../carts'
import {along,random,type V} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {onDuty,pine,tar} from '../holmen/yard/exterior'
import {north,quay as g} from './fronts'
import {billets} from './landing'

const {PI,sin,cos}=Math
const flax=0x9a784e

// A course spread out to dry. Tie the top edge of each bolt to the
// yard, leave the foot loose and let the breeze catch the whole cloth.
function canvas({body,trim}:YardWork,linen:MarketCloth){
  const f=along(g(214.864,13.418),g(219.683,14.499))
  const p=f.pos,w=4.931
  const top=(u:number)=>5.029-1.153*u
  for(const a of [0,1]){
    const x=w*a
    body.wood.post(pine,f.point(x,0),-.037,top(a)+.342,.113,.062)
    body.wood.post(tar,f.point(x,0),0,.583,.163,.119)
    for(const s of sides){
      beam(body.wood,0x806244,p(x,.036,.641*s),p(x,1.278,0),.084,.108)
    }
    beam(body.wood,tar,p(x,.067,-.71),p(x,.067,.71),.186,.151)
    for(let i=0;i<5;i++)ring(trim.wood,flax,f,x,top(a)-.091+i*.041,-.044,.146,.019,PI*.5)
  }
  prop(rectangle(f,w*.5,0,w+.248,1.396))
  rod(body.wood,0x84613d,p(-.214,top(-.042),-.064),p(w+.222,top(1.046),-.064),.074,8)
  const width=w-.282,count=7
  const point=(u:number,v:number):V=>{
    const a=sin(u*PI),b=sin(v*PI)
    const x=u*width+.141+.061*b+.022*sin(PI*u*2)*v-.241*u*v
    const fold=sin(u*count*PI*2+v*.971),ripple=cos(u*33.624-v*3.112)
    const n=-.104+.474*a*b+v*(.112*fold+.077*ripple+.158*a)+.074*b
    const y=top(u)-.25-v*(3.429-.786*u)-.179*a*v+.091*sin(u*17.98)*v+.016*fold
    return p(x,y,n)
  }
  for(let i=0;i<count;i++){
    const tint=[0xe9d9ba,0xe6d4b8,0xdac6a5,0xeee0c3,0xf0e3c9,0xe9dab7,0xdbceb1][i]
    linen.patch(9,24,width/count,{field:tint,trim:tint,braid:0},(u,v)=>{
      const x=(i+u)/count
      return {p:point(x,v),grain:[u*width/count,v*3.167],slack:.496*v,
        hem:3.18*Math.min(v,1-v)}
    })
  }
  for(let i=0;i<=count;i++){
    const u=i/count,x=u*width+.141
    const eye=point(u,0)
    ring(trim.wood,flax,f,x,eye[1]-.027,-.121,.053,.011)
    for(const s of sides)rod(body.wood,flax,p(x+s*.014,top(x/w)+.029,-.102+s*.054),eye,.016)
    if(i===count)continue
    for(let j=0;j<4;j++)rod(body.wood,flax,point(u+j/(4*count),0),point(u+(j+1)/(4*count),0),.017)
  }
  const q=dress(f)
  q('hawser',.413,.011,-1.152,.321,.948)
  q('bolts',2.916,.013,-.639,.186,1.218)
  q('bundle',2.406,.008,-.317,-.077,1.124)
  onDuty(f.point(3.056,-1.289),f.point(2.916,-.639),3,'stoop')
}

// Spars stacked for the riggers. Keep a working lane between these
// trestles and the ship fittings on the opposite side of the street.
function spars({body,trim}:YardWork){
  const f=along(g(221.872,2.073),g(231.193,1.848)),p=f.pos
  const rng=random(247)
  for(const x of [1.71,6.693]){
    for(const s of sides){
      beam(body.wood,pine,p(x+s*.067,.014,.683*s),p(x+s*.067,1.494,-.594*s),.131,.134)
    }
    beam(body.wood,tar,p(x,.676,-.639),p(x,.676,.639),.139,.143)
    trim.iron.box(0x584538,f,x,.797,0,.346,.161,.136)
  }
  for(let j=0;j<6;j++){
    const base=7.6+1.619*rng(),u=.348*rng()
    const n=j<3?(j-1)*.201:j<5?(j-3.5)*.177:0
    const h=j<3?.856:j<5?1.043:1.227
    const a=p(u,h,n+.023*rng()),b=p(base,h-.023*rng(),n)
    rod(body.wood,[0x86613f,0x896d4b,0xbaa173,0x9d784f,0x946d49,0xad8a62][j],a,b,j<3?.102:.091,9)
  }
  prop(rectangle(f,4.283,0,8.514,1.328))
  dress(f)('hawser',2.723,.006,.866,.076,.892)
  onDuty(f.point(6.414,-1.086),f.point(6.66,-.274),3,'tend')
  onDuty(f.point(7.592,-1.294),f.point(6.214,-.877),4,'talk')
}

export function port(work:YardWork){
  const linen=new MarketCloth()
  canvas(work,linen)
  spars(work)
  const load=stand(north),put=dress(north)
  const turn=Math.atan2(north.dz,north.dx)
  load('case',153.411,1.45,-.571)
  load('case',153.807,2.138,-.371)
  put('bundle',153.526,.347,1.456,.271)
  put('wicker',153.867,.337,2.217,-.68)
  onDuty(g(154.625,2.229),g(153.832,2.138),7,'stoop')
  load('cask',155.777,1.111,-.352)
  load('cask',156.632,1.161,.179,.869)
  load('cask',156.21,1.933,.288,.951)
  put('lantern',156.241,.826,1.925,.58)
  onDuty(g(150.502,10.384),g(151.492,10.478),5,'talk')
  onDuty(g(151.547,10.477),g(150.511,10.188),4,'watch')

  billets(work,north,165.214,1.731,6,16)
  billets(work,north,168.437,1.711,8,12,linen)
  onDuty(g(166.264,3.257),g(166.927,3.796),3,'talk')
  onDuty(g(167.424,3.596),g(166.291,3.24),2,'wait')
  barrow(g(170.868,1.864),turn-.101,'empty')

  load('deals',183.541,1.841,.039)
  put('hawser',182.721,.751,1.878,.089)
  put('saw',184.262,.761,1.974,.124)
  onDuty(g(184.172,3.066),g(184.261,1.891),3,'watch')
  load('cask',186.21,1.836,1.237)
  load('pail',186.666,2.357,.441)
  load('chest',196.633,1.441,.067)
  load('case',197.772,1.585,.343)
  put('sack',197.706,.339,1.571,.134,1.058)
  onDuty(g(196.249,2.27),g(196.624,1.434),3,'stoop')
  onDuty(g(199.381,2.411),g(197.194,1.311),5,'wait')
  onDuty(g(200.139,1.732),g(199.381,2.411),4,'talk')
  barrow(g(207.627,2.386),turn+.143,'cargo')
  onDuty(g(207.42,3.651),g(207.623,2.587),3,'browse')
  load('cask',206.063,10.294)
  put('flagon',206.166,.874,10.314,-.247)
  onDuty(g(207.994,10.578),g(206.263,10.976),10,'wait')
  load('hawser',218.036,1.614,.476,1.286)
  put('hawser',217.849,.396,1.411,.395,.976)
  load('cask',219.411,1.383,.244,.911)
  linen.mesh(work.body.group)
}

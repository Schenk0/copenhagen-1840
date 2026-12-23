import type {Group} from 'three'
import {random} from '../geometry'
import {dress,dimensions,type Model} from '../models'
import {onDuty} from '../holmen/yard/exterior'
import {errands} from '../errands'
import {sides} from '../mason'
import {MarketCloth} from '../marketCloth'
import {stand,rectangle} from '../placement'
import {prop} from '../world'
import {marketCart} from '../farm'
import {barrow} from '../carts'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {spread} from '../wilders/earth'
import type {YardWork} from '../wing'
import {deck,camber,width} from './profile'
import {dock as f,point as p,at,path} from './site'

const angle=Math.atan2(f.dz,f.dx)
const oak=0x785435,hemp=0x8e744e,tar=0x483a2d

// A length of sailcloth protects the open grating below. The corners
// pull against the bulwark and the middle lifts in a gust.
function cover({body,trim}:YardWork){
  const cloth=new MarketCloth()
  const a=-11.63,b=-4.53
  for(const n of [a,b]){
    beam(body.wood,oak,p(0,deck(n),n),p(0,8.538,n),.163,.169,.012,f)
    prop(rectangle(f,0,n,.177,.177))
    for(const s of sides){
      const x=s*width(n)
      rod(trim.wood,hemp,p(x,deck(n)+1.277,n+.436*s),p(0,8.417,n),.027,6)
      beam(body.wood,oak,p(0,8.348,n),p(s*3.052,7.263,n),.091,.108,.008)
    }
  }
  rod(trim.wood,hemp,p(0,8.375,a),p(0,8.375,b),.024)
  for(const s of sides){
    const c=0xd6c199
    cloth.patch(16,26,b-a,{field:c,trim:c,braid:0},(u,v)=>{
      const x=s*3.11*v,n=a+u*(b-a)
      const curve=Math.sin(Math.PI*u),slack=curve*(.531+.469*v)
      const y=8.416-1.08*v-.131*Math.sin(v*Math.PI)-.281*curve+.037*Math.sin(32*u+v*1.52)*v
      return {p:p(x,y,n),grain:[u*(b-a),v*3.211],hem:.029,slack}
    })
    for(let i=0;i<5;i++){
      const n=a+(b-a)*i/4
      rod(trim.wood,hemp,p(s*3.051,7.303-.28*Math.sin(i*Math.PI/4),n),
        p(s*(width(n)-.117),deck(n)+1.218,n+.377*s),.016,6)
    }
    for(const i of [-2,-1,0,1,2]){
      const n=14.038+i*.37
      const x=s*(width(n)-.416)
      const y=deck(n)+.726
      trim.wood.box(tar,f,x,y,n,.302,.084,.368)
      trim.wood.post(oak,at(x,n),y-.113,y+.176,.027,.039)
      trim.wood.post(oak,at(x,n),y+.176,y+.21,.039,.018)
    }
    for(const n of [13.298,14.778]){
      const x=s*(width(n)-.414),y=deck(n)
      rod(trim.wood,hemp,p(x,y+.893,n),p(x+s*.273,y+1.223,n+.496),.019)
    }
  }
  rod(trim.wood,hemp,p(0,8.438,a),p(0,deck(-14.583)+2.006,-14.583),.027)
  rod(trim.wood,hemp,p(0,8.438,b),p(0,deck(-1.52)+2.55,-1.52),.027)
  cloth.mesh(body.group)
}

function deckhands(w:YardWork){
  cover(w)
  const put=dress(f)
  function load(name:Model,x:number,n:number,a:number,k=1){
    put(name,x,camber(x,n)-.012,n,a,k)
    const [l,h,d]=dimensions[name]
    if(h*k>.419)prop(rectangle(f,x,n,l*k,d*k,a))
  }
  load('chest',4.673,9.101,-.213)
  load('table',4.895,6.976,1.52,1.13)
  put('saw',4.937,camber(4.895,6.976)+.893,6.832,1.151)
  put('axe',4.646,camber(4.895,6.976)+.897,7.099,1.742,.817)
  load('pail',4.597,5.857,1.245,.931)
  load('cask',-4.931,7.367,.271,.991)
  load('cask',-4.958,8.193,.113,1.114)
  load('tub',-5.052,6.394,.765,.949)
  load('case',-5.116,-7.743,1.692,1.171)
  load('chest',-5.267,-9.443,.019)
  load('deals',4.958,-10.423,1.597,1.014)
  load('cask',4.993,-14.042,.388,.882)
  load('pail',4.341,-14.473,.452)
  onDuty(at(4.229,6.939),at(4.914,7.121),3,'browse')
  onDuty(at(-4.263,-9.211),at(-5.511,-9.064),4,'stoop')
  onDuty(at(-4.172,18.963),at(-5.63,18.123),1,'watch')
  onDuty(at(1.217,-16.597),at(2.244,-16.118),5,'talk')
  onDuty(at(2.352,-16.144),at(1.195,-16.521),11,'wait')
  errands(path([-2.115,-1.446],[-2.931,4.921],[-2.339,11.925],[-1.794,15.662],[1.195,15.144],
    [2.431,12.531],[2.685,4.934],[2.16,-2.588],[.377,-3.322],[-1.647,-2.941]),[3],.787)
}

function stacks(){
  const place=stand(f),more=dress(f),rand=random(1978)
  const sawn=(x:number,n:number,yaw:number,count:number)=>{
    const l=dimensions.lumber
    for(let i=0;i<count;i++){
      more('lumber',x+rand()*.067,.014+i*l[1],n+.034*i,yaw,1,0,0,i%2?0xdfd5c6:0xf4eee3)
    }
    prop(rectangle(f,x,n,l[0],l[2],yaw))
  }
  sawn(46.753,11.34,1.391,2)
  sawn(45.114,10.692,1.389,1)
  sawn(39.31,-8.224,1.417,2)
  sawn(40.961,-7.858,1.36,1)
  sawn(37.56,-8.557,1.342,2)
  sawn(-23.832,-20.347,1.549,1)
  sawn(-26.093,-23.271,1.603,2)
  for(const [x,n,r] of [[15.91,-8.57,1.504],[15.992,-16.673,1.63],[16.174,8.146,1.669],[16.495,12.411,1.534],
    [26.479,-27.347,.67],[27.463,-28.602,.704],[38.278,22.415,-.166],[-25.76,19.86,1.79]]){
    place('roundwood',x,n,r,.943+rand()*.236)
  }
  for(const [x,n]of [[15.658,15.762],[17,15.26],[14.149,19.932],[12.109,26.926],[-14.322,-13.379],
    [-24.706,11.782],[-24.941,12.705],[-25.881,12.292],[36.462,-32.685],[19.132,-19.937],
    [37.243,26.645],[36.44,26.706],[36.195,25.844],[35.181,25.985],[24.195,37.016]]){
    place('cask',x,n,rand()*3,.877+.38*rand())
  }
  for(const [x,n]of [[15.344,-2.247],[14.985,10.91],[-26.314,9.846],[10.824,39.176],[-19.327,41.435],
    [-15.031,-4.119],[-22.716,18.441],[-13.721,-29.925],[-16.231,-28.423]]){
    place('hawser',x,n,rand()*3,.954+rand()*.552)
  }
  barrow(at(29.461,-11.868),angle+.978,'empty')
  barrow(at(-23.521,27.331),angle+.483,'cargo')
  marketCart(at(32.146,-19.931),angle+1.184,2,'tubs')
  marketCart(at(49.098,19.512),angle+2.931,1,'bundles')
}

function workers(){
  onDuty(at(19.434,-58.327),at(23.116,-63.434),11,'sentry')
  onDuty(at(26.212,-55.733),at(27.234,-55.147),1,'talk')
  onDuty(at(27.268,-55.144),at(26.382,-55.728),11,'wait')
  onDuty(at(17.422,-15.895),at(15.964,-16.019),4,'stoop')
  onDuty(at(18.203,-17.213),at(17.311,-16.008),3,'watch')
  onDuty(at(8.019,-33.16),at(2.334,-27.179),2,'watch')
  onDuty(at(-17.134,-26.173),at(-15.657,-25.973),5,'talk')
  onDuty(at(-15.662,-25.913),at(-17.115,-26.307),3,'talk')
  onDuty(at(30.537,4.095),at(34.613,10.651),4,'watch')
  onDuty(at(41.173,11.322),at(42.229,11.422),3,'talk')
  onDuty(at(42.198,11.433),at(41.062,11.057),5,'wait')
  onDuty(at(15.651,32.973),at(6.221,30.117),3,'watch')
  onDuty(at(25.551,-26.692),at(26.852,-27.633),4,'tend')
  onDuty(at(31.793,-18.111),at(31.617,-19.743),3,'browse')
  errands(path([23.637,-54.113],[23.43,-40.461],[21.752,-25.857],[22.893,-14.011],[24.634,-1.957],[23.118,13.258],
    [20.68,24.61],[18.43,27.973],[18.724,20.44],[20.245,10.136],[20.638,.919],[20.921,-16.431],[20.424,-32.291],
    [21.531,-42.918],[22.031,-52.421]),[3,5,4,8,11,1],1.143,[1,5])
  errands(path([34.897,-46.291],[39.071,-30.911],[41.647,-22.732],[44.667,-6.331],[43.318,7.851],
    [42.931,17.619],[38.165,18.377],[40.919,9.922],[42.049,2.067],[34.521,-8.214],[33.617,-12.987],
    [34.102,-15.103],[35.711,-22.776],[33.729,-35.164]),[4,3,11],.941,[0])
  errands(path([-20.271,23.795],[-17.837,31.814],[-15.277,41.546],[-13.614,44.624],
    [-13.612,33.624],[-15.224,19.184],[-17.631,11.648],[-19.806,12.43]),[5,3],.886)
}

export function bustle(parent:Group,w:YardWork){
  spread(parent,'Dokken · Værftspladsen',f,15,-58,22,47,[
    [34,-32,15,20],[31,-11,11,13],[25,8,8,24],[33,11,10,17],[46,13,9,16],[42,-4,9,16],
    [34,21,11,7],[27,-51,9,7],[19,-27,4,13],
  ])
  deckhands(w)
  stacks()
  workers()
}

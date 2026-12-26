import {DoubleSide,MeshBasicMaterial} from 'three'
import {type Batch,type V,random} from '../geometry'
import {rod} from '../moulding'
import {timber} from '../siding'
import {turnings} from '../trinity/carving'
import {tradeCue} from './tradesCalls'
import {animate,component,iron,oak,type Shop,umber,unit} from './tradesFixtures'

const {sin,cos,PI}=Math

function wheel(b:Batch){
  const at=(i:number,x:number,r:number):V=>[x,r*sin(PI*i/10),r*cos(PI*i/10)]
  for(let i=0;i<20;i++){
    b.quad(0x86582d,at(i,-.048,.364),at(i,.048,.364),at(i+1,.048,.364),at(i+1,-.048,.364))
    b.quad(0x59402a,at(i,-.048,.292),at(i,.048,.292),at(i+1,.048,.292),at(i+1,-.048,.292))
    for(const x of [-.048,.048])b.quad(0xac7845,at(i,x,.296),at(i,x,.364),at(i+1,x,.364),at(i+1,x,.296))
    if(i%4===0)rod(b,oak,[0,0,0],at(i,0,.319),.028,5)
  }
  rod(b,iron,[-.113,0,0],[.113,0,0],.066,9)
}
const flywheel=component(wheel,timber)

function turned(profile:number[]){
  return component(b=>{
    const point=(i:number,j:number):V=>[(i/(profile.length-1)-.5)*.844,
      profile[i]*sin(PI*j/5),profile[i]*cos(PI*j/5)]
    for(let i=1;i<profile.length;i++)for(let j=0;j<10;j++){
      const colour=i===6||i===2?0xa46634:j<4?0xcd9358:0xe1b074
      b.quad(colour,point(i-1,j),point(i,j),point(i,j+1),point(i-1,j+1))
    }
    b.box(oak,unit,-.382,0,0,.097,.171,.171)
    b.box(oak,unit,.382,0,0,.097,.171,.171)
  },timber)
}
const blanks=[
  turned([.077,.072,.077,.051,.041,.046,.069,.081,.064,.046,.044,.061,.072]),
  turned([.081,.072,.044,.076,.084,.049,.043,.041,.072,.057,.032,.069,.089])
]

export function turner(shop:Shop){
  const {work,f,s,x,side,n,rnd,put,set,paint,phase,occupy,actor}=shop
  const p=f.pos
  const u=x-.165*s,v=n-.062,shaft=u+.911*s
  // The foot wheel and spindle turn at the ratio of their diameters.
  for(const d of [-1,1]){
    work.wood.box(paint,f,u,.74,v+d*.216,2.104,.101,.084)
    work.wood.box(oak,f,u,.797,v+d*.216,2.107,.018,.091)
    work.iron.box(iron,f,u+.726*d,.74,v+.263,.126,.119,.021)
    rod(work.iron,iron,p(u+.726*d,.74,v+.27),p(u+.726*d,.74,v+.302),.026,6)
    work.wood.box(umber,f,u+.552*d,.949,v,.172,.51,.259)
    work.iron.box(iron,f,u+.552*d,1.091,v,.197,.082,.281)
    rod(work.iron,iron,p(u+d*.42,1.053,v),p(u+d*.702,1.053,v),.048,8)
    work.wood.box(umber,f,u+.726*d,.383,v,.146,.754,.465)
    work.wood.box(oak,f,u+.726*d,.206,v,.164,.044,.482)
    work.wood.box(oak,f,u+.726*d,.586,v,.164,.044,.482)
    const inner=u+.586*d
    rod(work.iron,iron,p(inner,.596,v+.262),p(inner,.733,v+.262),.021,5)
    work.wood.box(paint,f,u+.726*d,.067,v,.213,.134,.834)
    const tension=p(shaft,1.053,v+d*.085)
    rod(work.wood,0x493423,p(shaft,.564,v+d*.319),tension,.022,5)
    work.wood.box(oak,f,shaft,.412,v+d*.402,.402,.074,.099)
    work.wood.box(umber,f,shaft+.139*s,.247,v+d*.402,.128,.466,.099)
  }
  const tail=u-s*.872
  rod(work.iron,iron,p(tail,1.053,v),p(u-s*.63,1.053,v),.042,8)
  rod(work.iron,iron,p(tail,1.131,v-.086),p(tail,.971,v+.085),.02,6)
  rod(work.iron,iron,p(u+s*.596,1.053,v),p(shaft+s*.144,1.053,v),.062,9)
  rod(work.wood,oak,p(shaft-.104,1.053,v),p(shaft+.104,1.053,v),.101,12)
  rod(work.iron,iron,p(u+s*.704,.418,v),p(shaft+s*.198,.418,v),.042,8)
  work.wood.box(umber,f,u+.276*s,.092,v-.294,.631,.059,.172)
  work.wood.box(0x845d34,f,u,.929,v-.145,.772,.049,.081)
  work.wood.box(0x70401e,f,u,.815,v-.146,.123,.212,.077)
  rod(work.iron,iron,p(u-.044,.974,v-.341),p(u+.055,1.025,v-.066),.024)
  rod(work.wood,oak,p(u-.099,.959,v-.469),p(u-.047,.978,v-.306),.031)
  occupy(u+.107*s,v,2.14,.886)
  animate(shop,u,1.053,v,(root,source)=>{
    const blank=blanks[rnd()<.5?0:1](root)
    const wheel=flywheel(root,shaft-u,.418-1.053)
    return (time,dt,d2)=>{
      const t=time+phase,a=4.181*t+.586*sin(t*3.897)
      wheel.rotation.x=a
      blank.rotation.x=a*3.606
      if(d2<81&&t%8.36<Math.min(.194,dt))tradeCue(time,source,'squeal',.057,1.465,9)
    }
  })
  actor(u-.027,n-.694,u+.022,v,rnd()>.561?1:3,'browse')
  set('wheel',side,n-.893,-.481*s)
  set('case',side,n+.224,s*.066)
  put('saw',side,.362,n+.224,-.071*s)
  set('stool',x-1.382*s,n+.059,.277)
  put('board',x-1.382*s,.441,n+.059,.014,.874)
  set('ladder',x-1.161*s,-3.122,.156*s)
  // A set of table legs leans in the rack awaiting the last member.
  const rack=u+1.071*s
  work.wood.box(umber,f,rack,.102,-3.246,.994,.199,.373)
  work.wood.box(paint,f,rack,.597,-3.371,.983,.814,.084)
  work.wood.box(umber,f,rack,.723,-3.101,.971,.052,.061)
  for(const d of [-1,1])work.wood.box(oak,f,rack+.449*d,.483,-3.226,.07,.577,.362)
  const length=rnd()>.412?1.162:.962
  for(let i=0;i<3;i++){
    const z=rack+(i-1)*.251
    turnings(work.wood,0xb2773e,f,z,-3.245,[[.193,.044],[.302,.069],[.41,.054],
      [.632,.036],[.759,.049],[.786,.073],[.87,.058],[length,.073]],7)
    work.wood.box(0x935628,f,z,length+.058,-3.245,.143,.117,.143)
  }
  occupy(rack,-3.239,1.008,.387)
  // Narrow coils lie in the lee of the treadle.
  const chips=work.get('chips')
  for(let j=0;j<19;j++){
    const a=PI*2*rnd(),k=.013+rnd()*.018
    const px=u-.53+1.002*rnd(),pn=n+.198+.586*rnd()
    const ribbon=(t:number,d:number)=>{
      const x=k*t*.281+k*sin(t)
      return p(px+x*sin(a)+d*cos(a),.019+k*(1-cos(t)),pn+x*cos(a)-d*sin(a))
    }
    const tone=j%3?0xb47c49:0xd9ae71
    for(let i=0;i<5;i++){
      const m=i*1.14
      chips.quad(tone,ribbon(m,0),ribbon(m,.019),ribbon(m+1.14,.019),ribbon(m+1.14,0))
    }
  }
}

// Bounce is baked into the interior faces so even a row of forges
// can breathe without changing the lighting program for the city.
const heat=new MeshBasicMaterial({side:DoubleSide,vertexColors:true})
const coals=component(b=>{
  const p=unit.pos,rng=random(2611)
  const hearth=[p(-.758,.009,-.446),p(-.758,.009,.388),p(.758,.009,.388),p(.758,.009,-.446),
                p(-.758,.721,-.446),p(.758,.721,-.446)]
  function wash(centre:V,order:number[],strength:number){
    for(let i=0;i<4;i++){
      const a=hearth[order[i]],z=hearth[order[(i+1)%4]]
      b.tri(0x36251f,a,centre,z)
      const j=b.rgb.length-6
      b.rgb[j]=strength
      b.rgb[j+1]=strength*.156
      b.rgb[j+2]=strength*.036
    }
  }
  wash(p(0,.01,0),[0,1,2,3],.737)
  wash(p(0,.13,-.446),[0,4,5,3],.237)
  for(let i=0;i<104;i++){
    const a=2*PI*rng(),d=Math.sqrt(rng()),r=.483*d
    const u=r*cos(a),v=.619*r*sin(a)
    const h=.163-.141*d+rng()*.038,k=.035+.053*rng()
    const c=d>.853||rng()<.23?0x3c2723:d>.631?0xab3f12:d>.328?0xf56b18:0xffce65
    const foot=(angle:number)=>p(u+k*cos(angle),.007,v+k*sin(angle))
    for(let j=0;j<4;j++)b.tri(j===0&&d>.45?0x672112:c,foot(a+j*PI/2),p(u+.014,h,v),foot(a+(j+1)*PI/2))
  }
  // An iron left in the coals reaches from the fire to the stone ledge.
  b.box(0x342622,unit,-.299,.054,.006,.047,.049,.671)
  b.box(0xd75916,unit,-.299,.057,.086,.049,.051,.23)
},heat)

const sparks=component(b=>{
  const rng=random(931)
  for(let i=0;i<14;i++){
    const x=(rng()-.5)*.436,z=(rng()-.5)*.215,h=.018+rng()*.21
    b.tri(i%3?0xffae35:0xffedb5,[x-.005,h,z],[x+.005,h,z],[x+.001,h+.014+.024*rng(),z+.003])
  }
},heat)

const board=component(b=>{
  b.box(0x68442d,unit,.421,.039,0,.831,.071,.491)
  b.box(0x9a693e,unit,.952,.06,0,.659,.084,.082)
  for(const d of [-1,1])b.box(iron,unit,.704,.077,.187*d,.078,.036,.048)
},timber)

const leather=component(b=>{
  for(const d of [-1,1]){
    const p=(length:number,height:number,n:number)=>unit.pos(length,height*length,n*(length+.535)*d)
    b.quad(0x673929,p(.047,0,.146),p(.817,0,.146),p(.817,.214,.201),p(.047,.214,.201))
    b.quad(0x4c2b1f,p(.047,.214,.201),p(.817,.214,.201),p(.817,.433,.146),p(.047,.433,.146))
    b.quad(0x512d23,p(.817,0,0),p(.817,0,.146),p(.817,.214,.201),p(.817,.214,0))
    b.quad(0x653625,p(.817,.214,0),p(.817,.214,.201),p(.817,.433,.146),p(.817,.433,0))
  }
})

export function smith(shop:Shop){
  const {work,f,x,s,n,side,rnd,put,set,actor,phase,occupy}=shop
  const p=f.pos
  const chimney=x-.168*s,v=-2.856
  const b=work.get('red')
  b.box(0x784132,f,chimney,.446,v,1.934,.904,1.127)
  work.stone.box(0x665144,f,chimney,.911,v,1.969,.126,1.177)
  b.box(0x523428,f,chimney,1.437,v-.445,1.887,1.088,.263)
  for(const d of [-1,1]){
    b.box(0x634138,f,chimney+d*.854,1.377,v-.115,.179,.857,.858)
    const u=chimney+.968*d,e=chimney+.317*d
    work.iron.quad(0x4b3931,p(u,1.703,v+.491),p(e,2.281,v+.071),p(e,2.281,v-.579),p(u,1.703,v-.579))
  }
  work.iron.quad(0x47372d,p(chimney-.968,1.703,v+.491),p(chimney-.317,2.281,v+.071),
    p(chimney+.317,2.281,v+.071),p(chimney+.968,1.703,v+.491))
  b.box(0x5d392d,f,chimney,2.446,v-.222,.613,.411,.584)
  work.iron.box(iron,f,chimney,2.659,v-.222,.676,.063,.647)
  work.iron.box(iron,f,chimney,1.726,v+.487,1.972,.122,.168)
  for(const d of [-1,1]){
    const end=chimney+.814*d
    work.iron.box(0x372c25,f,end,1.791,v+.519,.076,.212,.029)
    rod(work.iron,iron,p(end,1.72,v+.506),p(end,1.72,v+.61),.033,7)
    rod(work.iron,iron,p(end,1.771,v+.424),p(chimney+.286*d,2.273,v+.087),.033,4)
  }
  occupy(chimney,v,1.919,1.116)
  const port=chimney+.877*s,mid=v+.024
  work.wood.box(umber,f,port+.429*s,.89,mid,.829,.104,.489)
  work.wood.box(umber,f,port+.742*s,.444,mid,.154,.897,.468)
  rod(work.iron,iron,p(port-.488*s,.981,mid),p(port+.182*s,.981,mid),.064)
  occupy(port+.486*s,mid,.762,.468)
  animate(shop,chimney,.972,v+.142,(root,q)=>{
    coals(root).castShadow=false
    const draught=sparks(root)
    draught.castShadow=false
    const base=board(root,port-chimney,0,mid-v-.142)
    const hide=leather(root,port-chimney,0,mid-v-.142)
    base.rotation.order='YXZ'
    base.rotation.y=hide.rotation.y=s<0?PI:0
    return (time,dt,d2)=>{
      const t=time+phase
      const lift=.48+.45*sin(t*2.997+.192*sin(t*3.34))
      const breathe=.573+.409*sin(t*2.997+1.47)
      base.rotation.z=.107+.33*lift
      hide.scale.y=.248+.779*lift
      heat.color.setScalar(1.184+.291*sin(time*5.87)+.173*sin(time*16.457))
      const rising=1-breathe
      draught.position.y=.054+rising*.388
      draught.scale.setScalar(.063+.851*breathe)
      draught.rotation.y=t*1.771
      if(d2<37&&t%6.291<Math.min(.178,dt))tradeCue(time,q,'cloth',.069,.819,6.1)
    }
  })
  // The top face meets the existing smith’s hammer at 82 cm.
  const a=f.point(x,n+.256)
  work.wood.post(oak,a,0,.54,.316,.257,11)
  for(const y of [.137,.427])work.iron.post(iron,a,y,y+.056,.324-y*.081,.321-y*.081,11)
  work.iron.box(iron,f,x,.573,n+.256,.306,.088,.352)
  work.iron.box(iron,f,x,.679,n+.256,.15,.143,.236)
  work.iron.box(0x736658,f,x,.783,n+.256,.189,.083,.46)
  rod(work.iron,0x635749,p(x,.762,n+.375),p(x,.762,n+.587),.062,8)
  occupy(x,n+.256,.573,.604)
  actor(x+.651*s,n+.256,x,n+.256,1,'forge')
  set('tub',x-.854*s,n+.115)
  set('pail',x-1.309*s,n-.339)
  set('washTub',side,n-.419,.017,1.252)
  set('case',side,n+.312,-.083)
  put('axe',side,.356,n+.312,-.094)
  for(let i=0;i<6;i++){
    const u=chimney-s*1.351+.357*rnd()
    rod(work.iron,i%2?iron:0x695343,p(u,.018,v+.416),p(u-.081,1.123+rnd()*.443,v-.174),.026,4)
  }
}

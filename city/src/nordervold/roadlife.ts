import {PlaneGeometry,type Group} from 'three'
import sedge from '../../assets/rosenborg/hedgerow0.webp'
import {barrow} from '../carts'
import {promenade} from '../company'
import {bankLevel} from '../defence/bank'
import {mix,stations,stroll} from '../defence/site'
import {gun} from '../exercise/camp'
import {marketCart} from '../farm'
import {along,frame,random,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides,Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {guard} from '../quintus/battery'
import {stableHorse} from '../rider'
import {axis,front,pt} from '../rosenborg/site'
import {foliage,Row} from '../rosenborg/plants'
import {local} from '../rosenborg/walks'
import {beam} from '../timbers'
import {ensign} from '../toldbod/works'
import {turnings} from '../trinity/carving'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {prop} from '../world'
import {huts,kerb,roadAt,roadTrees} from './street'

const brown=0x745038,pale=0xd7c59f
const pathAt=(m:number,x:number)=>pt(...stroll(m,x))
const heading=(f:Frame)=>Math.atan2(f.dz,f.dx)

function hut(w:YardWork,i:number){
  const h=huts[i]
  const wood=[0x444d40,0x793e2f,0x39463d,0x625037][i]
  const p:Exterior={family:i===2?'red':'render',colour:[0xd2b779,0xc1aa86,0xcfa277,0xbfa879][i],
    bays:3,wood,cap:pale,sash:pale,rows:[[.944,2.367]]}
  buildWing(w,h,{
    front:{...p,door:[1],shutter:[0,2]},back:{...p,bays:2},
    end:{...p,bays:2,blind:[1]},otherEnd:{...p,bays:2,blind:[0]},
    roof:{high:3.119,rise:2.581,hip:i%2?.411:.136,tile:i===1?0x5d4c40:0x944b33,stacks:[.716]}
  },1811+i)
  const f=h.axis
  stand(f)('cask',h.w/2+.817,h.d/2-.186,.233)
  stand(f)('pail',h.w/2+.374,h.d/2+.411)
  dress(f)('broom',-1.312,.027,h.d/2+.597,.087,.985,.228,.418)
  onDuty(f.point(-1.183,h.d/2+1.204),f.point(-.033,h.d/2+1.614),i===2?5:12,i%2?'watch':'talk')
  if(i===2||i===0)onDuty(f.point(.244,h.d/2+1.644),f.point(-1.084,h.d/2+1.044),i?4:24,'greet')
}

function seats(w:YardWork,id:number){
  for(const [m,side] of [[[127,-1],[305,-1],[317,-1]],[[551,-1],[562,-1],[619,1]],[[805,-1],[851,-1]],[[1057,-1],[1091,-1],[1243,1]]][id]){
    const pos=pathAt(m,side*3.165)
    const f=along(pos,pathAt(m+5,side*3.165)),n=side*.124
    const h=bankLevel(pos)??0
    const b=w.body.wood
    for(const s of sides){
      const x=s*1.216
      b.box(brown,f,x,h+.187,n,.137,.615,.351)
      beam(b,brown,f.pos(x,h+.311,n*2),f.pos(x,h+.944,n*3),.116,.104)
      b.box(0x9e7954,f,0,h+.458,n+s*.121,2.929,.063,.221)
    }
    b.box(0x967555,f,0,h+.831,n*2.7,2.917,.171,.071)
    prop(rectangle(f,0,n,2.933,.565))
  }
}

function company(){
  for(const [i,[start,end]] of [[-347,-95],[-89,176],[201,413],[421,618],[627,809]].entries()){
    const points:P[]=[]
    for(let n=start;n<end-3;n+=9.83)points.push(roadAt(n,6.18))
    points.push(roadAt(end,6.485),roadAt(end+1.14,7.435))
    for(let n=end;n>start+3;n-=9.83)points.push(roadAt(n,8.35))
    points.push(roadAt(start,8.37),roadAt(start-1.122,7.28))
    promenade(points,(end-start)*1.654,[
      {at:11,clothes:i%2?[7]:[10,2]},{at:48,clothes:[3]},
      {at:105,clothes:i===2?[12,12]:[24,5]},{at:175,clothes:[i>2?12:19]},
      {at:216,clothes:[4]},{at:274,clothes:i%2?[2,9]:[17,8]},
      {at:321,clothes:[5]}
    ])
  }
  for(const [start,end] of [[-181,-23],[32,154],[266,388],[476,587],[647,791]]){
    const trail:P[]=[]
    for(let n=start;n<end-2;n+=3.991)trail.push(pt(kerb(n)-1.841,n))
    for(let n=end;n>start+2;n-=3.991)trail.push(pt(kerb(n)-.354,n))
    promenade(trail,(end-start)*1.616,[{at:4.7,clothes:[12]},{at:55,clothes:[13]}])
  }
}

function gate(w:YardWork){
  guard(w,front(-110.133,-266.377,91.37))
  barrow(pt(-81.387,-311.83),-.921,'cargo')
  onDuty(pt(-81.667,-309.997),pt(-81.387,-311.83),4,'haul')
  const wagon=marketCart(pt(-87.119,-202.878),-.871,2,'bundles')
  onDuty(wagon.point(-.285,-1.381),wagon.point(.13,0),3,'browse')
  const artist=pathAt(323,-2.628)
  dress(axis)('stool',...positionAt(323,-2.628),-.103)
  onDuty(artist,pt(-73,-39),5,'draw')
  onDuty(pathAt(323.92,-2.661),artist,8,'watch')
  onDuty(pathAt(303,3.669),pt(-95,-73),2,'watch')
}
function positionAt(m:number,d:number):[number,number,number]{
  const [u,n]=stroll(m,d)
  return [u,bankLevel(pt(u,n))??0,n]
}

function palace(w:YardWork){
  const f=marketCart(pt(-81.383,117.83),-.81,1,'greens')
  onDuty(f.point(.22,-1.323),f.point(0,0),5,'browse')
  onDuty(f.point(-.836,-1.565),f.point(.27,-1.043),17,'talk')
  stand(f)('wicker',-2.084,-.389,.34)
  stand(f)('case',-2.617,.668,.021)
  dress(f)('roseTray',-2.658,.341,.619,.197)
  const flowers=front(-81.362,101.382,-81.87)
  for(const x of [-1.563,0]){
    const set=stand(flowers)
    set('table',x,0,0,1.256)
    dress(flowers)(x?'daisies':'roseTray',x,1.019,0,.136)
    set('plantpot',x+.317,.727,.018,1.76)
    dress(flowers)('posy',x+.317,.416,.727,.292,1.258)
  }
  onDuty(flowers.point(0,-.974),flowers.point(0,.15),11,'watch')
  onDuty(flowers.point(-.82,1.264),flowers.point(-.893,.158),10,'browse')
  onDuty(pathAt(556,3.416),pt(-58,169),2,'watch')
  onDuty(pathAt(557.187,3.41),pathAt(556,3.416),9,'talk')
  guard(w,front(-95.662,267.34,81))
  const cart=marketCart(pt(-60.541,271.446),-.714,0,'tubs')
  onDuty(cart.point(-1.566,1.283),cart.point(-1.042,.124),3,'watch')
  onDuty(cart.point(-1.448,2.417),cart.point(-1.522,1.282),4,'talk')
}

function garrison(w:YardWork,parent:Group){
  for(const [i,[u,n]] of [[-82.13,371.41],[-80.42,378.94],[-78.71,386.62]].entries()){
    const f=front(u,n,157.12)
    gun(w,f,[1,2,4][i])
    prop(rectangle(f,-.49,0,3.917,1.932))
  }
  const rack=front(-74.23,400.16,-79.37)
  const b=w.body.wood,put=dress(rack)
  for(const x of [-5,0,5]){
    b.box(brown,rack,x,.664,0,.188,1.542,.188)
    beam(b,brown,rack.pos(x,.293,-.711),rack.pos(x,1.171,0),.116,.117)
  }
  b.box(0x8b6a43,rack,0,1.231,0,10.719,.139,.135)
  prop(rectangle(rack,0,0,10.583,.279))
  for(const [x,id] of [[-3.667,3],[-1.631,0],[1.656,2]]){
    const here=rack.point(x,1.917)
    stableHorse(parent,here,.021,-heading(rack)-1.571,id)
    put('pail',x+.32,0,-.51,.321)
    rod(w.trim.wood,0x9e865d,rack.pos(x,1.237,.005),rack.pos(x-.263,1.096,.955),.018)
  }
  onDuty(rack.point(2.626,1.624),rack.point(1.63,1.644),12,'tend')
  onDuty(rack.point(-.512,1.679),rack.point(-1.931,1.044),4,'watch')
  const transport=marketCart(pt(-46.423,373.194),2.394,4,'bundles')
  onDuty(transport.point(1.317,-1.414),transport.point(.533,0),5,'talk')
  guard(w,front(-52.461,511.45,69.47))
  barrow(pt(-26.178,500.116),-.713,'cloth')
  onDuty(pt(-27.589,500.178),pt(-26.178,500.116),17,'watch')
}

function sapper(w:YardWork){
  const f=front(-11.684,649.29,-64.273)
  const b=w.body.wood
  // Open cylinders of willow (gabions) and the bundled brushwood used
  // to pin the faces of the earthwork. One basket is still on the form.
  for(let i=0;i<6;i++){
    const x=(i%3)*1.087,n=Math.floor(i/3)*1.016
    const h=i===3?.644:1.381
    turnings(b,0x785437,f,x,n,[[.012,.362],[h,.411],[h,.348],[.021,.312]],11)
    for(let j=0;j<11;j++){
      const a=j*6.283/11
      b.post(j%3?0xab8952:0x846139,f.point(x+.384*Math.cos(a),n+.384*Math.sin(a)),
        0,1.456,.032,.024,5)
    }
    for(let j=0;j<h/.078;j++){
      const y=j*.078,t=y/h,r=.361+.051*t
      turnings(w.trim.wood,j%3?0x94613c:0xbb9057,f,x,n,[[y,r],[y+.028,r+.026],[y+.061,r]],11)
    }
  }
  prop(rectangle(f,1.087,.504,3.117,1.817))
  const put=dress(f)
  for(let i=-1;i<=1;i++)for(let j=0;j<5;j++){
    const n=-2.56+i*.257,y=.111+.206*j
    rod(b,(i+j)%3?brown:0x845d39,f.pos(-3.418,y,n),f.pos(1.55,y,n),.133,7)
  }
  prop(rectangle(f,-.907,-2.56,5.121,.81))
  put('axe',-.63,1.097,-2.532,.124)
  onDuty(f.point(-.187,1.778),f.point(0,.97),5,'stoop')
  onDuty(f.point(-1.447,1.372),f.point(-.121,1.877),13,'talk')
  dress(f)('ladder',4.641,.029,.045,1.619,1.131)
  ensign(w,frame(f.point(-6.878,-3.058),.954,-.3))
  prop(rectangle(f,-6.878,-3.058,.257,.257))
  const load=marketCart(pt(4.828,668.393),-.439,3,'wicker')
  onDuty(load.point(-1.115,1.412),load.point(-.216,.072),4,'browse')
  barrow(pt(68.133,733.746),-.312,'food')
  onDuty(pt(67.229,735.411),pt(68.133,733.746),3,'wait')
  onDuty(pt(68.697,735.113),pt(67.229,735.411),11,'talk')
  onDuty(pathAt(1063,3.34),pt(-10,647),2,'watch')
}

// The ground falls away to a mown strip. Leave the gun teams, paths
// and apron at each house clear, with taller cover against the bank.
function fringes(){
  const plane=new PlaneGeometry(1.924,1.773).translate(0,.718,0)
  const cover=foliage(sedge,.191,true)
  const limits=[-386,-26,304,557,821]
  return (parent:Group,id:number)=>{
    const row=new Row(parent,'Græsrabatten',plane,cover,1072,false)
    const r=random(183106+id)
    const clump=(x:number,n:number,d:number)=>{
      for(let j=0;j<7;j++){
        const angle=6.28*r(),span=j*.291
        const a=x+span*Math.cos(angle),b=n+span*Math.sin(angle)
        const y=bankLevel(pt(a,b))??.015
        const w=d*(.87+.994*r())*(1-.107*j)
        const h=w*(.324+r()*.382)
        const tone=j%3?0xb7bd8a:0xdfcb90
        row.add(a,b,angle,w,h,tone,1.033,y)
        row.add(a,b,angle+1.743,w*.92,h*1.126,tone,.81,y)
      }
    }
    const start=limits[id],end=limits[id+1]
    for(const tree of roadTrees){
      const [x,n]=local(tree.at)
      if(n<start||n>=end||r()>.733)continue
      clump(x-.413,n-.231,.264+r()*.243)
    }
    for(let j=1;j<=18;j++){
      const a=stations[j-1].street,b=stations[j].street
      const lo=Math.max(start,a[1]),hi=Math.min(end,b[1])
      for(let n=lo+r()*8;n<hi;n+=6.371+9.289*r()){
        if(n> -9&&n<28)continue
        const x=mix(a,b,(n-a[1])/(b[1]-a[1]))[0]
        clump(x+.462,n,.317+.579*r())
        if(r()>.436)clump(x+1.379,n+2.143,.612)
      }
    }
    const hut=huts[id].axis
    for(const sign of sides){
      const [x,n]=local(hut.point(sign*4.68,-1.827))
      clump(x,n,.81)
      clump(x-.626,n+1.289,.537)
    }
    row.upload()
  }
}

export function verge(parent:Group){
  company()
  const plant=fringes()
  for(const [i,h] of huts.entries()){
    const w={body:new Work(),trim:new Work()}
    hut(w,i)
    plant(w.body.group,i)
    seats(w,i)
    if(i===0)gate(w)
    if(i===1)palace(w)
    if(i===2)garrison(w,parent)
    if(i===3)sapper(w)
    const point=[pt(-118,-201),pt(-114,177),pt(-68,431),pt(-7,723)][i]
    w.body.finish(parent,'Voldhus',point,379)
    w.trim.finish(parent,'Voldhus · redskaber',point,212)
  }
}

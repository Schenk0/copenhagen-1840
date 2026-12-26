import {barrow,mailCoach} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {Batch,type Frame,type P,random} from '../geometry'
import {grasses} from '../holmen/garden'
import {onDuty} from '../holmen/yard/exterior'
import {rectangle} from '../holmen/yard/plan'
import {shrubs} from '../latin/planting'
import {sides,Work} from '../mason'
import {grass} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import {bench} from '../nikolaj/station'
import {tally} from '../nyhavn/merchant'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {sentryBox} from '../sentry'
import {beam} from '../timbers'
import {pt,quay,route} from '../toejhus/site'
import {groundContact} from '../traffic'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {arbor,facade,length,lerche,red,storm} from './site'

export const angle=(f:Frame)=>Math.atan2(f.dz,f.dx)
export const stage=(x:number,v:number,r=0)=>at(quay,x,-v,r)
export function occupy(f:Frame,x:number,n:number,l:number,d:number){
  prop(rectangle(f,x-l*.5,x+l*.5,n-d*.5,n+d*.5))
  groundContact(f.point(x,n),angle(f),l,d,.724)
}

export function conversation(f:Frame,left:number,right:number){
  const one=f.point(-.566,.113),two=f.point(.561,-.104)
  onDuty(one,two,left,'talk')
  onDuty(two,one,right,'watch')
}

function seat(w:YardWork,f:Frame,length=2.664){
  const wood=w.trim
  bench(wood,f,0,0,.011,length,0x59614a)
  for(const s of sides){
    const u=s*(length*.5-.136)
    wood.wood.box(0x474e3c,f,u,.711,-.191,.071,.584,.086)
    wood.wood.box(0x68725d,f,u,.663,.014,.066,.048,.522)
    wood.wood.box(0x4a5240,f,u,.565,.147,.05,.213,.053)
  }
  for(const y of [.643,.813,.963])wood.wood.box(0x636e55,f,0,y,-.217,length,.089,.059)
  occupy(f,0,0,length,.463)
}

function roses(f:Frame,x:number,n:number){
  stand(f)('plantpot',x,n,.183,1.721)
  dress(f)('roseTray',x,.349,n,x*.323,.811)
}

// The Royal Chancery, the path to the archive and the provision lane.
export function clerks(w:YardWork){
  const f=facade(red)
  for(const s of sides){
    const x=length(red)*.5+s*3.956
    const a=f.point(x,1.313),b=f.point(x,2.447)
    sentryBox(w.body,a,Math.atan2(b[0]-a[0],b[1]-a[1]))
    onDuty(b,f.point(x-s*.245,4),12,'sentry')
    for(let i=0;i<5;i++){
      const u=x+s*(1.448+i*5.219)
      turnings(w.body.stone,0x887567,f,u,1.129,
        [[-.052,.21],[.122,.19],[.634,.147],[.736,.112],[.762,0]],8)
      occupy(f,u,1.129,.347,.347)
    }
  }
  const coach=at(f,12.681,4.369,.086)
  mailCoach(coach.point(0,0),angle(coach))
  stand(coach)('chest',-.742,-1.676,-.161)
  dress(coach)('bundle',-.723,.45,-1.632,.174)
  onDuty(coach.point(.079,-1.531),coach.point(-1.225,-1.55),3,'stoop')
  conversation(at(f,38.425,3.664,-.531),4,2)
  conversation(stage(142.713,-1.851,.977),2,8)
  const writing=stage(139.053,-.373,.338)
  tally(writing)
  stand(writing)('case',-1.312,-.316,-.052)
  dress(writing)('books',-1.322,.358,-.286,.178)
  stand(writing)('stool',1.148,-.317,-.229)
  seat(w,stage(134.253,18.016,-.284))
  seat(w,stage(122.143,-17.869,Math.PI*.5))
  roses(quay,132.281,-18.485)
  roses(quay,136.299,-17.116)
  const cart=stage(136.26,6.17,-.431)
  barrow(cart.point(0,0),angle(cart),'cloth')
  onDuty(cart.point(-1.635,.413),cart.point(-.417,0),5,'watch')
  conversation(stage(129.311,12.498,.441),13,4)
  errands(route([121.341,-7.2],[125.68,-17.226],[130.864,-19.813],[136.43,-14.481],
    [141.157,-9.843],[139.273,-5.151],[133.341,.996],[129.07,8.314],[123.947,8.083]),
    [5,13,2,4,11],1.263)

  const barrels=stage(119.142,74.619,Math.PI*.5)
  for(const x of [-.937,0,.967])stand(barrels)('cask',x,0,x*.107)
  dress(barrels)('sack',0,.88,0,.343)
  const supply=stage(119.649,64.252,-Math.PI*.5)
  marketCart(supply.point(0,0),angle(supply),1,'bundles')
  onDuty(supply.point(1.013,1.174),supply.point(.417,.302),3,'haul')
  onDuty(supply.point(-1.93,-.271),supply.point(.021,0),13,'watch')
  for(const v of [41.97,94,112.771]){
    const f=stage(124.084,v,Math.PI*.5)
    stand(f)('case',0,0,.066)
    dress(f)(v>90?'sack':'bundle',-.034,.352,.014,-.122)
    stand(f)('tub',1.041,.056,.043)
  }
  conversation(stage(123.401,78.146,1.471),3,13)
  conversation(stage(119.432,24.557,1.18),4,5)
  errands(route([120.28,41.053],[120.693,22.07],[122.146,17.392],[122.87,26.147],[122.598,59.715],
    [122.976,82.286],[122.381,122.182],[121.914,142.681],[125.838,153.088],[130.189,159.326],
    [131.371,162.992],[127.162,166.617],[121.728,163.634],[119.362,145.13],[119.563,114.773],
    [119.811,82.094],[121.302,69.747],[121.395,57.58]),[3,13,2,4,5,11,13,3,7,5,3],1.183,[7,10])
}

function blooming(w:YardWork,f:Frame,x:number,y:number,n:number,r:()=>number){
  const colour=[0xe7d2b2,0xdfb297,0xc45c51,0xb03d39][Math.floor(r()*4)]
  const b=w.trim.get('chips')
  for(let i=0;i<6;i++){
    const u=x+(r()-.5)*.291,h=y+r()*.181,v=n+(r()-.5)*.278
    const size=.037+r()*.041
    sphere(b,colour,f,u,h,v,size,5,.762*size)
  }
}

// A shaded walk inside the palace service court. The climbers have a
// separate root level so the mesh can stay light and the centre open.
function trellis(w:YardWork,r:()=>number){
  const f=arbor,h=2.797,b=w.body.wood,length=12.67
  const crown=new Work(),leaves=shrubs(crown,f,461)
  const wall=shrubs(w.trim,f,553)
  for(const s of sides){
    const n=1.989*s
    for(const x of [0,length*.5,length]){
      const foot=w.body.stone
      foot.box(0x988577,f,x,.16,n,.338,.379,.337)
      b.box(0x726952,f,x,h/2,n,.179,h,.151)
      for(const y of [.389,h-.119])b.box(0xaca17b,f,x,y,n,.263,.102,.286)
      for(const d of sides){
        if(x+d>0&&x+d<length)beam(b,0x71674d,f.pos(x,2.059,n),f.pos(x+.775*d,h-.08,n),.107,.127)
      }
      wall.plant(x,n,1.938,1.438)
      for(const d of sides){
        const p=(j:number)=>f.pos(x+d*(.132+j*.041)*Math.sin(j*.329),j*h/8,n+.137*Math.cos(j*.987))
        for(let i=0;i<8;i++)rod(w.trim.wood,0x665437,p(i),p(i+1),.072-i*.006,5)
        blooming(w,f,x+.208*d,1.35+r()*.761,n+.282*s,r)
      }
    }
    b.box(0x726543,f,6.335,h,n,length+.476,.153,.17)
    leaves.row(-.337,n,13.053,n,.95,2.274)
    leaves.row(.298,n*.5,12.606,n*.5,.549,2.129)
    for(let i=0;i<11;i++)blooming(w,f,.191+i*1.193,2.835+r()*.361,n+.503*s,r)
  }
  for(let i=0;i<=22;i++)b.box(0x847350,f,i*length/22,h+.124,0,.092,.116,4.397)
  for(let j=-2;j<3;j++)b.box(0x635538,f,6.335,h+.209,j*.797,13.049,.066,.078)
  leaves.row(0,0,7.406,0,.611,2.041)
  leaves.finish()
  wall.finish()
  crown.group.position.y=h+.154
  w.trim.group.add(crown.group)

  const tray=at(f,4.332,-1.185,-.04),put=dress(tray)
  stand(tray)('table',0,0)
  put('tableLinen',0,.8,0,0,[.711,.816,.811])
  put('coffeeCup',.322,.82,.078,.099)
  put('roseTray',-.246,.82,-.093,-.064,.657)
  stand(tray)('empireChair',-.95,.166,1.714)
  onDuty(tray.point(.871,.517),tray.point(.339,.121),8,'talk')
  onDuty(tray.point(-.332,.912),tray.point(.871,.517),2,'watch')
  onDuty(f.point(10.728,.761),f.point(12.05,.106),19,'watch')
}

export function gardens(w:YardWork){
  const lawn=new Batch(),r=random(9264)
  const green=shrubs(w.trim,quay,882),verge=grasses(w,quay,r)
  function bed(...points:P[]){
    lawn.surface(0xa5ad95,route(...points),()=>.014)
    for(const [i,[x,v]]of points.entries()){
      const [u,n]=points[(i+1)%points.length]
      const a=pt(x,v),b=pt(u,n)
      beam(w.trim.stone,0x8c7c68,[a[0],.021,a[1]],[b[0],.021,b[1]],.085,.121)
      const length=Math.hypot(u-x,n-v)
      for(let j=0;j<length*.779;j++){
        const t=r()
        verge.tussock(x+(u-x)*t,-v-(n-v)*t,.917+r()*.548)
      }
    }
  }
  function border(x:number,v:number,u:number,n:number,height=.914){
    green.row(x,-v,u,-n,height,1.864)
    for(let i=0;i<Math.hypot(x-u,v-n)*.692;i++){
      const t=r()
      blooming(w,quay,x+(u-x)*t,height*.619+r()*.254,-v-(n-v)*t,r)
    }
  }
  bed([135.413,32.799],[152.763,27.866],[157.893,35.682],[139.134,45.726],[135.433,45.723])
  border(136.298,33.041,152.026,28.866,1.239)
  border(154.841,36.153,142.811,42.842,.771)
  border(136.825,40.939,137.232,45.736)
  const urn=stage(148.193,35.432)
  turnings(w.body.stone,0xb0a28e,urn,0,0,[[0,.864],[.16,.864],[.207,.631],[.276,.612],
    [.305,.489],[1.271,.43],[1.306,.531],[1.481,.571],[1.544,.487],[1.55,0]],8)
  dress(urn)('urn',0,1.543,0,0,1.331)
  occupy(urn,0,0,1.36,1.36)
  seat(w,stage(142.163,45.672,-.52),2.167)
  conversation(stage(152.426,39.242,-.558),2,4)
  const gardener=stage(143.891,41.585,-.507)
  stand(gardener)('pail',-1,.396)
  onDuty(gardener.point(0,.31),pt(144.561,40.249),3,'stoop')
  onDuty(pt(158.9,39.414),pt(157.661,40.014),17,'watch')
  bed([135.537,104.124],[138.007,103.082],[150.652,108.624],[140.361,128.114],[135.446,128.135])
  bed([135.393,74.549],[140.871,87.591],[145.39,88.36],[149.964,94.894],[136.265,97.323])
  bed([150.739,116.896],[158.227,112.861],[167.493,127.842],[154.89,128.042])
  border(136.417,105.779,136.419,126.34,1.58)
  border(136.384,126.316,139.643,126.341)
  border(151.963,119.347,157.964,115.762,1.331)
  border(166.041,126.598,158.725,126.524,1.041)
  border(136.337,95.948,136.283,81.934,1.428)
  border(137.038,96.471,144.67,94.934,.84)
  seat(w,stage(141.739,121.749,1.912))
  trellis(w,r)
  seat(w,stage(157.298,122.687,-.589))
  stand(quay)('basket',157.573,-121.558,.094)
  onDuty(pt(156.723,121.025),pt(157.026,120.336),14,'watch')

  // The service court of Lerche’s palace is still traversable by wagons.
  bed([169.416,77.061],[173.762,73.883],[178.821,80.585],[173.32,84.112])
  bed([172.479,103.557],[177.584,101.263],[182.123,113.672],[179.413,115.61])
  border(170.852,77.949,173.776,75.391,.927)
  border(175.866,105.848,179.416,112.454)
  seat(w,stage(174.701,79.393,2.59))
  const delivery=stage(174.97,89.078,.917)
  mailCoach(delivery.point(0,0),angle(delivery))
  stand(delivery)('chest',-.252,1.471)
  onDuty(delivery.point(.647,1.431),delivery.point(-.367,1.493),5,'stoop')
  conversation(stage(179.006,84.862,1.321),8,4)
  conversation(stage(194.961,105.297,-.698),2,16)
  for(const wing of [storm,lerche]){
    const f=facade(wing)
    for(const s of sides)roses(f,length(wing)*.5+s*3.842,.884)
    conversation(at(f,5.17,2.178,.354),wing===storm?5:4,wing===storm?13:10)
  }
  errands(route([166.531,80.447],[170.422,88.847],[175.917,95.115],[184.967,99.327],
    [191.537,102.648],[193.664,106.154],[190.112,111.357],[184.617,110.412],
    [180.883,102.784],[169.361,95.952],[161.237,84.145],[162.837,80.017]),[4,5,2,11],1.238)
  lawn.mesh(w.body.group,grass,false)
  green.finish()
  verge.finish()
}

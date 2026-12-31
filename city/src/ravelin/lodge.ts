import {amager} from '../christiansvold/site'
import {along,dist,random} from '../geometry'
import {shifted,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {lodgeDetail} from '../porte/lodge'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {prop} from '../world'
import {lodge} from './plan'

const oak=0x745039,tar=0x4c382a,iron=0x403932,tile=0x9c4832
const g=shifted(lodge.f,lodge.w/2,0)

// The lean-to and its knee braces are prominent in Eckersberg's view.
// Carry the roof on wall brackets so the sentry can walk beneath it.
function shelter({body,trim}:YardWork){
  const half=lodge.w/2+.116
  const p=g.pos
  body.roof.quad(tile,p(-half,2.966,1.687),p(-half,3.415,-.071),
    p(half,3.415,-.071),p(half,2.966,1.687),2*half/2.09,.912)
  body.wood.box(tar,g,0,2.873,1.541,half*2,.153,.17)
  body.wood.box(oak,g,0,2.95,1.687,half*2,.126,.055)
  for(let i=0;i<21;i++){
    const u=(i/10-1)*(half-.056)
    beam(trim.wood,oak,p(u,3.345,-.062),p(u,2.885,1.701),.087,.119)
  }
  for(const s of sides)for(const u of [1.207,3.43,5.449]){
    beam(body.wood,tar,p(s*u,1.986,.088),p(s*u,3.323,.088),.144,.152,.014,g)
    beam(body.wood,oak,p(s*u,2.029,.111),p(s*u,2.839,1.377),.131,.134)
    beam(trim.wood,oak,p(s*u,2.319,.58),p(s*u,3.006,.913),.074,.095)
    for(const y of [2.171,2.764])rod(trim.iron,iron,p(s*u,y,.141),p(s*u,y,.199),.038,8)
  }
  dress(g)('lantern',0,2.392,1.541,0,.92)
}

// A rack of long arms against the shaded wall, stocks to the ground
// and barrels resting on the crosspiece, as in the 1809 print.
function standOfArms({body,trim}:YardWork){
  const x=3.117,n=.877,p=g.pos
  for(const s of sides){
    body.wood.box(oak,g,x+s*1.117,.612,n,.096,1.282,.116)
    beam(body.wood,tar,p(x+s*1.117,.051,n-.271),p(x+s*1.117,.051,n+.246),.136,.119)
  }
  for(const y of [.196,1.146])body.wood.box(oak,g,x,y,n,2.314,.103,.104)
  for(const i of [-4,-3,-1,0,1,3,4]){
    const u=x+i*.231
    beam(trim.wood,0x6a3b25,p(u,.018,n+.386),p(u,.667,n+.223),.066,.107)
    beam(trim.wood,oak,p(u,.612,n+.251),p(u,1.413,n+.087),.047,.062)
    rod(trim.iron,iron,p(u,.51,n+.321),p(u,1.599,n+.124),.028,7)
    trim.iron.box(0xaf8849,g,u,.531,n+.319,.084,.093,.076)
  }
  prop(rectangle(g,x,n+.122,2.338,.665))
  groundContact(g.point(x,n),Math.atan2(g.dz,g.dx),2.29,.839)
}

function paling({body,trim}:YardWork){
  const a=amager.point(-7.614,81.01),b=amager.point(-23.77,82.798)
  const f=along(a,b),w=dist(a,b),rng=random(1809)
  const count=Math.ceil(w/.167),step=w/count
  for(let i=0;i<count;i++){
    const h=2.067+.083*rng()-.019*Math.sin(.183*i)
    const u=(i+.5)*step,c=[0x963c26,0x843623,0x9f4432,0x893723][Math.floor(rng()*4)]
    body.wood.box(c,f,u,h/2,.006*rng(),step-.009,h,.081)
    for(const y of [.362,1.694])trim.iron.box(iron,f,u,y,-.041,.023,.023,.02)
  }
  for(let i=0;i<=7;i++){
    const x=i*w/7
    beam(body.wood,0x6e3327,f.pos(x,-.084,.119),f.pos(x,2.125,.119),.147,.152,.01,f)
    for(const y of [.362,1.694])if(i)body.wood.box(tar,f,x-w/14,y,.067,w/7,.11,.08)
  }
  prop(rectangle(f,w/2,.052,w,.275))
  groundContact(f.point(w/2,0),Math.atan2(f.dz,f.dx),w,.487)
}

export function watchHouse(work:YardWork){
  const front:Exterior={family:'render',colour:0xddcdb3,sash:0x684a39,wood:0x485043,cap:0xd9c7a6,
    bays:5,rows:[[.939,2.499]],door:[2]}
  const end={...front,bays:2,door:[]}
  buildWing(work,lodge,{front,end,otherEnd:end,back:{...front,bays:4,door:[]},
    roof:{tile,high:3.532,rise:3.712,hip:.492,stacks:[.374]}},1728)
  lodgeDetail(work,g,lodge.w,2.499,0)
  shelter(work)
  standOfArms(work)
  paling(work)
}

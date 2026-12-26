import {household} from '../backyards/domestic'
import {occupy} from '../backyards/domesticPlants'
import {trade} from '../backyards/trades'
import {barrow} from '../carts'
import {errands} from '../errands'
import type {Frame,P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {legend,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {stand} from '../placement'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {face,middle,path,pt,spot} from './site'

const {PI,sin,cos}=Math
const pitch=0x2a2923,iron=0x413b32,brass=0xc39349,coachRed=0x823321
const gold=0xe6b762,oak=0x894d24,cream=0xe9c277

// An enclosed town carriage and its unfinished counterpart. Two depths
// of C-springs hold the cabin between the unequal axles.
function carriage(w:YardWork,f:Frame,finished:boolean){
  const put=dress(f),b=w.trim.wood,metal=w.trim.iron,p=f.pos
  const body=finished?coachRed:oak,trim=finished?pitch:cream
  const near=finished?0xf78e4c:0xe6c490
  const heading=Math.atan2(f.dz,f.dx)
  occupy(f,0,0,4.173,1.963,.322)
  const rear=-1.273,front=1.382
  const at=(u:number,h:number,n:number,l:number,d:number,y:number,c:number)=>{
    b.box(c,f,u,h,n,l,y,d)
  }
  for(const x of [rear,front]){
    const r=x===rear?.727:.548
    rod(metal,iron,p(x,r,-.908),p(x,r,.908),.061,11)
    for(const s of sides){
      const k=x===rear?-1:1,v=s*.872
      if(finished||x===rear){
        put(x===rear?'hindwheel':'forewheel',x,r,v,s>0?PI:0,r/(x===rear?.636:.519),0,0,near)
        groundContact(f.point(x,v),heading,.392,.173,.857)
      }else{
        at(x,.237,s*.657,.117,.127,.504,oak)
        at(x,.043,s*.657,.381,.151,.078,trim)
        at(x,.457,s*.657,.311,.161,.078,trim)
      }
      const flex=(t:number,z:number)=>p(x+k*(.421*sin(PI*t)-.164*t),r+.065+.335*(1-cos(t*PI))+z,.546*s)
      for(let j=0;j<10;j++)for(const dz of [0,.026]){
        rod(metal,iron,flex(j/10,dz),flex((j+1)/10,dz),.022,5)
      }
      rod(metal,trim,flex(1,0),p(x-k*.372,1.009,.524*s),.041,6)
      rod(metal,brass,p(x,r,.984*s),p(x,r,1.051*s),.042,8)
    }
  }
  at(0,.993,0,2.035,1.139,.147,body)
  for(const s of sides){
    rod(b,body,p(rear,.756,s*.529),p(-.347,.576,s*.529),.062,6)
    rod(b,body,p(-.347,.576,s*.529),p(front,.564,s*.529),.062,6)
    at(-.041,.507,s*.748,.698,.304,.062,trim)
    for(const u of [-.298,.229])rod(metal,iron,p(u,.969,s*.473),p(u,.501,s*.756),.024)
    for(const u of [-1.026,-.426,.392,.977]){
      const head=u*1.092
      rod(b,trim,p(u,.966,s*.549),p(head,2.521,s*.616),.043,5)
      if(finished)rod(b,gold,p(u,1.114,s*.593),p(head,2.384,s*.659),.014,5)
    }
    const graph:P[]=[[-1.064,1.041],[-1.115,1.419],[-1.101,1.554],[1.046,1.554],[1,1.124],[.768,1.018]]
    for(const y of [1.035,1.524,2.435])at(-.049,y,.589*s,2.194,.091,.119,trim)
    if(!finished)continue
    for(let i=0;i<graph.length;i++){
      const [x,y]=graph[i],[a,t]=graph[(i+1)%graph.length]
      b.tri(body,p(x,y,.579*s),p(a,t,.579*s),p(0,1.36,.579*s))
    }
    const glass=w.trim.get('crownGlass')
    for(const [x,a]of [[-1.071,-.469],[-.414,.397],[.469,1.041]]){
      glass.quad(0x7d9188,p(x,1.521,.603*s),p(x,2.463,.618*s),p(a,2.463,.618*s),p(a,1.521,.603*s))
      for(const y of [1.603,2.398])at((a+x)/2,y,.643*s,a-x,.023,.023,gold)
    }
    for(const y of [1.012,1.477])at(-.02,y,s*.627,.806,.026,.026,brass)
    const ring=(i:number)=>p(-.02+.184*cos(i*PI/12),1.237+.132*sin(i*PI/12),.614*s)
    for(let i=0;i<24;i++)rod(metal,gold,ring(i),ring(i+1),.012,4)
    for(let i=-1;i<=1;i++)b.tri(gold,p(-.02,1.177,.607*s),p(-.096+.064*i,1.287,.61*s),p(-.023+.063*i,1.276,.61*s))
    rod(metal,brass,p(.316,1.439,s*.644),p(.177,1.439,s*.644),.019,7)
    // The pair of lamps sits outboard of the footman's apron.
    rod(metal,iron,p(.944,1.151,s*.528),p(1.11,1.633,s*.772),.023)
    put('lantern',1.104,1.594,s*.772,s*.151,.673)
  }
  if(!finished)return
  for(const d of sides){
    const u=d*1.059-.036
    at(u,1.731,0,.053,1.196,1.425,pitch)
    at(u-d*.245,1.247,0,.376,.989,.304,0x52241c)
    at(u-d*.131,1.663,0,.109,.987,.68,0x6a3631)
  }
  for(const [y,l,d,t,c] of [[2.468,2.354,1.357,.119,pitch],[2.539,2.302,1.34,.039,brass],[2.598,2.283,1.302,.122,pitch]]){
    at(-.034,y,0,l,d,t,c)
  }
  for(let i=0;i<9;i++){
    const curve=(u:number,t:number)=>p(u,2.643+.119*sin(t*PI),1.302*(t-.5))
    b.quad(pitch,curve(-1.175,i/9),curve(-1.175,(i+1)/9),curve(1.107,(i+1)/9),curve(1.107,i/9))
  }
  at(1.524,1.263,0,.726,1.08,.073,trim)
  at(1.346,1.382,0,.447,1.151,.249,body)
  at(1.338,1.53,0,.451,1.166,.139,pitch)
  at(1.822,.984,0,.348,1.12,.071,trim)
  at(-1.443,1.37,0,.433,1.194,.056,trim)
  for(const s of sides){
    const n=s*.539
    rod(metal,iron,p(1.314,1.269,n),p(1.946,.994,n),.027,6)
    rod(metal,iron,p(-1.664,1.359,n),p(-1.493,1.697,n),.029,6)
    rod(metal,brass,p(-1.493,1.697,n),p(-1.105,1.697,n),.019,6)
    sphere(metal,brass,f,-1.493,1.697,n,.043)
  }
  rod(metal,iron,p(-1.492,1.696,-.539),p(-1.492,1.696,.539),.023)
}

function tyres(w:YardWork,x:number,v:number,count:number){
  const f=spot(x,v),p=f.pos
  occupy(f,0,0,1.579,1.577)
  for(let j=0;j<count;j++){
    const radius=.744-.053*(j%3),phase=j*.138
    const at=(i:number,r:number,y:number)=>p((radius+r)*cos(i*PI/16+phase),j*.074+y,(radius+r)*sin(i*PI/16+phase))
    for(let i=0;i<32;i++){
      for(const r of [-.038,0])w.trim.iron.quad(iron,at(i,r,.002),at(i,r,.072),at(i+1,r,.072),at(i+1,r,.002))
      w.trim.iron.quad(0x796248,at(i,-.038,.073),at(i,0,.073),at(i+1,0,.073),at(i+1,-.038,.073))
    }
  }
}

export function eckerts(w:YardWork){
  const entry=face(middle)
  w.trim.wood.box(oak,entry,14.046,3.724,.165,4.113,.328,.318)
  legend(w.trim,entry,14.046,3.744,.35,4.146,.416,['P. V. ECKERT','KARETMAGER'],true)
  const put=dress(spot(0,0)),set=stand(spot(0,0))
  carriage(w,spot(92.137,75.143,-.712),true)
  tally(spot(93.285,64.727,1.093))
  onDuty(pt(89.749,73.197),pt(92.112,75.246),2,'talk')
  onDuty(pt(89.137,74.189),pt(90.462,73.133),5,'watch')
  onDuty(pt(94.447,73.711),pt(92.357,75.188),19,'watch')
  set('chest',93.462,-83.889,.142)
  set('lumber',94.537,-69.635,PI/2)
  set('tub',82.397,-76.295,.492)
  set('case',90.414,-80.117,-.004,1.264)
  put('forewheel',90.422,.614,-80.162,.121,.873,PI/2)
  set('cask',91.412,-60.166,.387)
  set('waterPail',91.844,-60.917,.417)
  household(w.trim,spot(74.356,80.987,PI),1,734)
  set('stand',65.283,-68.011)
  set('deals',66.733,-61.014,PI/2,.726)
  errands(path([85.084,59.278],[83.577,64.937],[83.588,71.967],[85.883,77.157],
    [89.966,83.443],[93.039,81.412],[87.441,76.247],[86.907,68.175],[88.746,62.699],[87.383,59.286]),[5,3,7],1.024,[1])

  carriage(w,spot(78.866,38.461,.256),false)
  onDuty(pt(80.626,37.323),pt(79.442,38.168),1,'tend')
  set('deals',76.776,-46.833,.011)
  set('sack',80.524,-46.741,.931)
  set('wheel',76.374,-36.133,.634)
  set('case',76.847,-35.113,.268)
  put('axe',76.849,.366,-35.118,.261)
  barrow(pt(82.36,44.91),-.752,'empty')
  trade(w.trim,spot(71.793,24.036,PI/2),1,647)
  trade(w.trim,spot(71.771,39.979,PI/2),6,421)
  tyres(w,69.758,31.194,4)
  tyres(w,74.045,43.771,3)
  for(let i=0;i<4;i++){
    const n=-33.632-i*.474
    put('hindwheel',67.057,.699,n,.091,1.076,.071)
  }
  occupy(spot(67.184,34.328),0,0,1.417,2.12)
  set('roundwood',68.981,-37.862,.027)
  set('lumber',83.272,-24.687,.05)
  set('case',78.875,-23.238,.073)
  set('stool',78.863,-24.161,.691)
  set('barrow',90.876,-24.993,-.144)
  for(let i=0;i<3;i++){
    set('cask',93.314,-29.137-i*1.014,.716*i,.886)
    set('wheel',93.177,-36.054-i*1.226,.07)
  }
  onDuty(pt(73.117,33.927),pt(71.817,34.33),3,'talk')
  onDuty(pt(73.554,34.952),pt(73.119,33.754),5,'watch')
  errands(path([80.293,29.272],[76.267,27.487],[73.856,29.832],[75.979,33.332],[82.242,36.132],
    [87.422,41.139],[91.175,40.453],[90.133,33.523],[85.287,31.514]),[3,8,1],1.024,[0])
}

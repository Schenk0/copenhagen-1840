import {barrow} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {Batch,type Frame,random} from '../geometry'
import {grasses} from '../holmen/garden'
import {onDuty} from '../holmen/yard/exterior'
import {anchor} from '../holmen/yard/forge'
import {rectangle} from '../holmen/yard/plan'
import {shrubs} from '../latin/planting'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {grass} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {spread} from '../wilders/earth'
import {tree} from '../wilders/timber'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {l,lane,line,path,q,route,toll,waterGate} from './site'

const tar=0x493729,oak=0x795b3b,spruce=0x9a7148
const heading=(f:Frame)=>Math.atan2(f.dz,f.dx)
const quay=(u:number,v:number,angle=0)=>at(line(u,v,u+1,v),0,0,angle)
function reserve(f:Frame,x:number,n:number,w:number,d:number){
  prop(rectangle(f,x-w/2,x+w/2,n-d/2,n+d/2))
  groundContact(f.point(x,n),heading(f),w,d,.581)
}

function party(f:Frame,task:'carpenter'|'casks'|'table'|'cook'|'porter'){
  const set=stand(f),put=dress(f)
  if(task==='casks'){
    for(const s of sides){
      set('cask',.54*s,0)
      set('cask',s*.994,-1.127)
    }
    set('case',0,-1.031,.057)
    put('hawser',.54,.897,0,.373,.743)
    put('sack',.107,.354,-1.05,.184,.871)
  }else if(task==='porter'){
    set('deals',0,-.719)
    set('bundle',1.973,-.632,.234)
    set('sack',1.659,.278,.476)
    put('hawser',-1.773,.007,.841,.813)
  }else{
    set('table',0,0)
    put('board',.151,.818,.056,.127)
    if(task==='carpenter'){
      put('saw',.112,.851,.062,.141)
      set('roundwood',0,-1.04)
      set('case',-1.343,.007)
      put('axe',-1.329,.366,.032,.136)
    }else{
      put('pitcher',-.459,.809,-.062)
      put(task==='cook'?'rye':'bowl',.187,.859,.067)
      set('stool',1.134,-.026,.061)
      set(task==='cook'?'potatoes':'tub',-1.328,.018,-.133)
    }
  }
  const worker=f.point(.129,task==='porter'?1.208:.846)
  onDuty(worker,f.point(0,-.271),task==='table'?4:task==='cook'?7:3,task==='porter'?'stoop':task==='table'?'talk':'tend')
  if(task==='table'||task==='casks')onDuty(f.point(1.379,1.238),worker,task==='casks'?3:5,'watch')
}

function stack(w:YardWork,f:Frame,length:number,width:number){
  const r=random(Math.round(f.x+4103))
  const b=w.body.wood
  for(const s of sides)b.box(tar,f,length*.373*s,.128,0,.543,.316,width*.625)
  for(let j=0;j<width;j++){
    const n=(j-(width-1)/2)*.598
    tree(b,j%2?oak:spruce,f,-length/2-r(),length/2+r(),n,.571,.294)
    if(j&&r()>.234)tree(b,0x765034,f,-length/2+r(),length/2-r(),n-.293,1.032,.287)
  }
  reserve(f,0,0,length+.921,width*.596)
}

function palings(w:YardWork,f:Frame,d:number,high:number){
  const r=random(311)
  const b=w.body.wood
  b.box(0x5d4935,f,d*.5,high*.5,0,d,high,.104)
  const count=Math.ceil(d/2.83)
  for(let i=0;i<=count;i++){
    const x=i*d/count
    b.box(tar,f,x,high*.5,0,.164,high+.223,.187)
    for(const s of sides){
      if(i===count)continue
      for(const y of [.23,high-.236])w.trim.wood.box(oak,f,x+d/(2*count),y,s*.079,d/count,.106,.074)
      for(let j=0;j<8;j++){
        const a=x+(j+.5)*d/count/8
        w.trim.wood.box(r()>.5?0x735640:0x684d34,f,a,high*.5,.052*s,d/count/8-.012,high+.058*r(),.022)
      }
    }
  }
  prop(rectangle(f,-.03,d+.03,-.078,.078))
}

// A garden is recorded beside the workers' housing. Break the long
// ribbon of turf into small beds, washing yards and a common path.
export function gardens(w:YardWork){
  const lawn=new Batch(),r=random(37177),stems=grasses(w,lane,r)
  const hedge=shrubs(w.trim,lane,5228)
  const cloth=new MarketCloth()
  for(const [x,u,a,d] of [[11,41,23,36],[44,85,24,44],[89,147,25,57],[164,193,23,43],
    [197,214,21,29],[276,305,15,28],[312,348,15,25]]){
    lawn.surface(0xd6d2a7,rectangle(lane,x,u,a,d),()=>.011)
    palings(w,at(lane,x,a,-Math.PI/2),d-a,.994)
    hedge.row(x,a,u,a,1.037,1.919)
    hedge.row(x,d,u,d,.817,2.26)
    for(let i=0;i<48;i++){
      const left=x+1+r()*(u-x-2)
      stems.tussock(left,r()<.5?a+r():d-r(),1.348+r())
    }
    for(let j=x+3;j<u-7;j+=11.661){
      hedge.row(j,a+3,j+7.299,a+3,.633,1.737)
      if(d-a<11)continue
      hedge.row(j,a+6,j+7.299,a+6,.687,1.77)
      for(const s of sides)w.body.wood.box(oak,lane,j+3.667,.117,a+5.967+s*.683,8.41,.211,.079)
    }
  }
  lawn.mesh(w.body.group,grass,false)
  stems.finish()
  hedge.finish()
  for(const [i,x] of [15,43,66,85,108,130,148,167,197,225,279,313,342].entries()){
    const n=14.487+.34*Math.sin(i)
    for(const u of [x,x+6.6]){
      w.body.wood.post(oak,l(u,n),-.064,2.644,.083,.061)
      reserve(lane,u,n,.129,.137)
    }
    const h=(t:number)=>2.489-.329*Math.sin(t*Math.PI)
    for(let j=0;j<12;j++)rod(w.body.wood,tar,lane.pos(x+j*.55,h(j/12),n),lane.pos(x+(j+1)*.55,h((j+1)/12),n),.015)
    for(let j=0;j<4;j++){
      const t=(j+.487)/4
      const linen=[0xeeddb7,0xb0bec1,0xe3d5b9,0xc3b192,0xf5eddc,0x8c5344][(i+j)%6]
      const length=j===1?1.27:1.591
      cloth.patch(11,7,1.291,{field:linen,trim:0x694b35,braid:i===j?2:0},(u,v)=>{
        const a=t+(u-.5)*.198
        return {p:lane.pos(x+a*6.6,h(a)-length*v,n+.142*v+.062*Math.sin(17*u+v)),
          grain:[u*1.292,v*length],slack:.791*v,hem:length*(1-v)}
      })
    }
    if(i%3===0){
      stand(lane)('tub',x+.171,n-1.611)
      onDuty(l(x+1.092,n-1.591),l(x,n-1.611),i%2?7:5,'tend')
    }
  }
  cloth.mesh(w.body.group)
  for(const x of [37,98,126,180,302])party(at(lane,x,10.73),x===98?'cook':'table')
  spread(w.body.group,'Vaskegaarden',lane,43,9,65,10,[[64,4,43,11],[97,18,35,6],[133,12,18,6]])
}

// A later memory places a rope maker below the rampart. A small
// spinning wheel and trestles can stand in the open at the road edge.
function spinner(w:YardWork){
  const flax=at(lane,120,-10.555)
  const b=w.body.wood,p=flax.pos
  for(const s of sides){
    const u=s*.552
    b.box(tar,flax,u,.137,0,.32,.249,2.117)
    b.box(oak,flax,u,.726,0,.225,1.311,.242)
    for(const n of sides)beam(b,oak,p(u,.149,n*.971),p(u,1.095,0),.128,.134)
  }
  rod(b,tar,p(-1.018,1.232,0),p(1.198,1.232,0),.112)
  ring(b,oak,at(flax,0,0,Math.PI*.5),0,1.232,0,.973,.096,0,24)
  for(let i=0;i<10;i++){
    const a=i*Math.PI*.2
    rod(b,spruce,p(0,1.232,0),p(0,1.232+.938*Math.sin(a),.938*Math.cos(a)),.044)
  }
  for(const s of [-1,0,1]){
    let start=p(.99,1.271,0)
    for(let i=1;i<=27;i++){
      const end=p(1+2.53*i,1.21-.163*Math.sin(i*Math.PI/3)**2,.276*s)
      rod(b,0x927047,start,end,.031,5)
      start=end
    }
  }
  for(let i=1;i<=9;i++){
    const x=1+7.59*i
    for(const s of sides)beam(b,oak,p(x,.017,s*.718),p(x,1.281,s*.348),.093,.124)
    b.box(oak,flax,x,1.139,0,.131,.103,1.231)
  }
  reserve(flax,0,0,2.068,2.269)
  reserve(flax,35.312,0,68.512,1.182)
  const set=stand(flax)
  for(const x of [3.169,28.727,63.544]){
    set('bundle',x-1.397,-1.824,.176)
    set('hawser',x,-1.92,.166,1.342)
  }
  onDuty(flax.point(-1.288,.521),flax.point(0,0),3,'tend')
  onDuty(flax.point(9.177,-1.072),flax.point(10,0),3,'watch')
  onDuty(flax.point(68.133,1.061),flax.point(69,0),3,'tend')
}
export function neighbours(w:YardWork){
  spinner(w)
  const f=toll.f
  for(const u of [.27,5.384,10.48])reserve(f,u,2.426,.154,.154)
  party(at(f,2.747,1.221),'table')
  stand(f)('cask',8.449,1.172)
  stand(f)('cask',7.594,1.377)
  onDuty([193.11,730.18],[183.77,735.52],12,'sentry')
  const b=w.body.wood
  for(const s of sides){
    const x=4.169*s
    b.box(tar,waterGate,x,2.226,0,.367,4.474,.355)
    b.box(0xae9676,waterGate,x,4.319,0,.492,.344,.46)
    beam(b,tar,waterGate.pos(x,2.873,0),waterGate.pos(x-1.087*s,3.994,0),.218,.182)
    reserve(waterGate,x,0,.426,.407)
  }
  b.box(oak,waterGate,0,4.122,0,8.831,.328,.333)
  for(const x of [24,51,86,111,134,173,194,228,284,316,356]){
    const f=at(lane,x,-.894,Math.PI)
    if(x%2)stand(f)('stool',0,0,.113)
    else stand(f)('pail',0,0,.331)
    if(x%3===0)onDuty(f.point(1.067,.193),f.point(-.337,2.152),5,'watch')
  }
  barrow(l(98,-1.226),heading(lane)+.009,'cloth')
  barrow(l(237,-1.434),heading(lane)+3.251,'cargo')
  errands(route([-3,-2.628],[18,-3.336],[74,-3.143],[127,-2.65],[158,-2.2],[207,-3.277],[234,-3.11],[253,-2.268],
    [286,-2.641],[341,-2.89],[375,-2.314],[380,-4.41],[341,-5.7],[268,-6.487],[188,-5.887],[123,-5.48],
    [82,-5.518],[24,-5.493],[0,-4.637]),[5,3,7,19,3,4,8,7,12,3,13,4,3,10,5,7,8,3,19],1.132,[4,13])
  errands(route([11,18],[36,19],[70,18],[119,18],[149,17],[156,18],[150,21],[128,22],
    [89,21],[65,21],[31,22],[10,20]),[5,7,8,3,19,5,3,7,4],1.019)
}

export function sawmill(w:YardWork){
  const f=quay(-201,-82,.09)
  for(const i of [-8,8])stack(w,at(f,0,i),41-i*1.163,7)
  const cloth=new MarketCloth()
  for(const side of sides){
    const x=13*side
    w.body.wood.post(oak,f.point(x,0),0,5.541,.199,.156)
    reserve(f,x,0,.388,.369)
    for(const s of sides){
      const n=11.681*s
      w.body.wood.post(oak,f.point(x,n),0,3.641,.179,.149)
      reserve(f,x,n,.341,.341)
      beam(w.body.wood,tar,f.pos(x,5.413,0),f.pos(x,3.568,n),.186,.258)
      rod(w.trim.wood,oak,f.pos(x,3.572,n),f.pos(x,2.427,n-s*1.728),.093)
    }
    cloth.patch(38,13,26.24,{field:0xd9c298,trim:0x795033,braid:1},(u,v)=>{
      const h=5.439-v*1.767-.691*Math.sin(u*Math.PI)-.146*Math.sin(v*Math.PI)-.071*Math.sin(u*48)
      return {p:f.pos((u-.5)*26.24,h,11.878*side*v),grain:[26.24*u,11.878*v],slack:.516*v,hem:11.878*(1-v)}
    })
    w.body.wood.box(oak,f,0,3.542,side*11.681,26.276,.205,.251)
  }
  cloth.mesh(w.body.group)
  party(at(f,8,12.473),'carpenter')
  party(at(f,-5,-12.969,Math.PI),'porter')
  stack(w,quay(-216,-120),15,6)
  stack(w,quay(-252,-81,1.373),36,7)
  stack(w,quay(-236,-79,1.373),23,5)
  for(const x of [-203,-188,-173,-145])stack(w,quay(x,-124,Math.PI/2),36,6)
  for(const x of [-153,-138])stack(w,quay(x,-72,Math.PI/2),44,6)
  party(quay(-185,-55),'table')
  party(quay(-237,-127),'casks')
  party(quay(-263,-96),'carpenter')
  party(quay(-143,-97),'porter')
  party(quay(-165,-61),'casks')
  party(quay(-291,-142),'casks')
  party(quay(-218,-29),'carpenter')
  marketCart(q(-160,-85),.116,2,'bundles')
  marketCart(q(-182,-151),.648,4,'tubs')
  marketCart(q(-255,-43),-.662,0,'bundles')
  const g=quay(-240,-170)
  spread(w.body.group,'Skibsbyggernes plads',g,-56,0,86,85,
    [[31,82,61,23],[66,51,55,17],[84,84,17,68],[13,33,23,34],[-15,98,29,25],[28,132,34,21]])
  errands(path([-259,-141],[-275,-145],[-301,-144],[-311,-133],[-280,-126],[-263,-117],
    [-254,-119],[-231,-147],[-218,-161],[-199,-165],[-164,-159],[-130,-148],[-160,-150],[-207,-154],[-209,-132],[-239,-129]),
    [3,4,7,3,3,12,3,4],1.084,[0,3,6])
  errands(path([-169,-24],[-177,-39],[-222,-46],[-228,-54],[-223,-98],[-217,-100],
    [-183,-98],[-132,-101],[-127,-74],[-137,-31],[-154,-5],[-169,-13],[-172,-43],[-192,-63],[-222,-61],[-220,-38],[-179,-32]),
    [3,3,4,5,3,7,3,3,12,4,3],1.134,[0,4,6,9])
}

export function detail(w:YardWork){
  for(const [x,y,a] of [[-90,-71,.184],[-90,-65,.29],[-35.41,-79,1.33],[114,-50,2.433]]){
    const f=quay(x,y,a)
    anchor(w,f,0,0)
    reserve(f,0,.167,2.792,1.747)
  }
  for(const [x,y] of [[-63,-134],[-14,-117],[134,-108],[143,-66],[-107,-84]]){
    const f=quay(x,y,Math.PI*.5)
    stack(w,f,14.446,3)
  }
  for(const [x,y] of [[-81,-87],[-56,-81],[-35.09,-95],[81,-70],[133,-89]]){
    party(quay(x,y,.211),'carpenter')
  }
  for(const [x,y] of [[-67,-142],[-72,-91],[-35,-116],[17,-136],[23,-136],[107,-87],[106,-109],[129,-56]]){
    party(quay(x,y,.213),'casks')
  }
  party(quay(-56,-104),'table')
  party(quay(-103,-150,.439),'carpenter')
  party(quay(-23,-139,-1.223),'casks')
  party(quay(-31,-133,-.177),'porter')
  marketCart(q(-35,-146),.833,1,'tubs')
  const stairs=quay(-72,-102)
  party(stairs,'porter')
  stand(stairs)('cask',1.734,1.134,.131)
  marketCart(q(-69,-63),-.46,3,'tubs')
  marketCart(q(-35,-73),.787,4,'bundles')
  marketCart(q(138,-98),.552,1,'tubs')
  const dirt=quay(-118,-166)
  spread(w.body.group,'Under beddingen',dirt,0,0,43,61,[[29,25,23,22],[38,61,34,24],[38,98,25,16]])
  spread(w.body.group,'Holms Værft',quay(77,-132),0,0,39,45,[[39,25,21,15],[40,48,20,23]])
  errands(path([-98,-51],[-72,-47],[-55,-53],[-54,-65],[-54,-89],[-54,-102],[-56,-122],[-58,-143],[-69,-149],
    [-65,-121],[-65,-99],[-83,-94],[-85,-75],[-81,-55]),[3,4,3,7,3,4],1.13,[0,4])
  errands(path([56,-5],[83,-5],[94,-14],[96,-39],[98,-49],[112,-54],[112,-91],[111,-110],[112,-123],
    [121,-124],[130,-118],[130,-107],[130,-72],[129,-52],[104,-55],[97,-47],[97,-37],[98,-9],[71,-2]),
    [3,2,7,3,3,12,4,8,3],1.095,[3,8])
}

export function stockade(w:YardWork){
  for(const [x,z,u,v] of [[-114,8,-114,75],[-112,78,-112,129],[-113,131,-76,131],
    [-60,131,-45,131],[-39,126,-39,77],[-107,-36,-100,-36],[-86,-36,-71,-36]]){
    palings(w,line(x,z,u,v),Math.hypot(u-x,v-z),2.16)
  }
  for(const [x,y] of [[-73,62],[-78,32],[-79,24],[-71,41],[-91,95],[-70,118]]){
    party(quay(x,y,.274),'casks')
  }
  barrow(q(-81,16),.516,'cargo')
  party(quay(-78,10,-.661),'porter')
  marketCart(q(-67,12),2.921,3,'tubs')
  onDuty(q(-80,7),q(-84,4),12,'sentry')
  onDuty(q(-117,6),q(-134,6),12,'sentry')
  onDuty(q(-93,-32),q(-94,-45),12,'sentry')
  onDuty(q(-70,126),q(-68,139),12,'sentry')
  errands(path([-89,3],[-91,21],[-88,46],[-73,71],[-71,91],[-64,119],[-61,115],
    [-62,58],[-60,21],[-58,-21],[-68,-24],[-93,-12]),[12,3,3,13,4,3,13],1.079,[1,5])
  const f=quay(-110,-33)
  spread(w.body.group,'Laboratoriets Gaard',f,0,0,31,76,[[28,39,21,40],[42,91,14,55]])
}

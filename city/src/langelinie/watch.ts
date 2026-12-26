import {along,dist,type Frame} from '../geometry'
import {cream,light,doorLeaf} from '../holmen/stonework'
import {face} from '../holmen/yard/plan'
import {elevation,rows} from '../holmen/yard/exterior'
import {arch,archFace,legend,sash,shifted,shutters} from '../mason'
import {dress} from '../models'
import {raised} from '../moulding'
import {pediment,pierced} from '../palace/masonry'
import {pitched} from '../pitched'
import {sentryBox} from '../sentry'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {fence,hut,lodge,office,picket,signs} from './site'

const teal=0x466459,sage=0x6a7962,pale=0xded1ae,oak=0x553928
const iron=0x3e3931,red=0x80382a,gold=0xd5a657

// A pass was needed on Langelinie. The gate is open towards the bank
// so the site can be entered from the promenade or from the sentry.
export function barrier(w:YardWork){
  const {body,trim}=w
  const f=fence,p=f.pos
  for(const s of signs){
    const u=s*3.144
    body.get('render').box(0xdac6a0,f,u,1.623,0,.919,3.346,.811)
    for(const [h,y,a] of [[.265,.604,1.058],[2.66,.111,1.054],[3.07,.24,1.061],[3.237,.109,1.212]])
      body.stone.box(pale,f,u,h,0,a,y,a-.077)
    turnings(body.stone,0xd4c09c,f,u,0,[[3.285,.501],[3.414,.387],[3.481,.265],[3.653,.198]],4,Math.PI/4)
    sphere(body.stone,pale,f,u,3.891,0,.343,12)
    raised(trim.wood,teal,f,u,1.538,-.449,.691,1.784,.052,.04)
    dress(f)('lantern',u,1.681,-.671,Math.PI,1.267)
    body.wood.box(oak,f,u,2.073,-.566,.113,.082,.347)
    for(const n of [.498,3.278]){
      body.wood.box(teal,f,u,1.214,n,.122,2.282,.135)
      sphere(trim.iron,gold,f,u,2.451,n,.102)
    }
    for(const h of [.391,.96,2.098])body.wood.box(teal,f,u,h,1.896,.115,.126,2.827)
    for(let i=0;i<13;i++){
      const n=.623+i*.211
      body.wood.box(sage,f,u,.648,n,.086,.719,.151)
      trim.iron.box(iron,f,u,1.625,n,.049,1.296,.035)
      trim.iron.post(gold,f.point(u,n),2.231,2.342,.057,.003,4)
    }
    beam(trim.wood,teal,p(u+s*.079,.376,.488),p(u+s*.079,2.078,3.266),.061,.087)
    if(s<0)continue
    for(let j=0;j<21;j++){
      const x=u+(.5+j)*.241
      body.wood.box(teal,f,x,.772,0,.194,1.548,.118)
    }
    for(const h of [.33,1.317])body.wood.box(sage,f,u+2.446,h,-.073,5.301,.143,.143)
  }
  const main:Exterior={family:'straw',colour:0xbf9561,wood:teal,sash:cream,bays:3,rows:[[.849,2.618]],door:[1]}
  const side={...main,bays:1,door:[],shutter:[0]}
  buildWing(w,lodge,{front:main,end:side,otherEnd:side,back:{...main,door:[]},
    roof:{high:3.34,rise:1.817,tile:0xa84b35,hip:.476,stacks:[.195]}},508)
  legend(body,lodge.f,lodge.w/2,2.937,.137,2.614,.424,['LANGELINIE'])
  sentryBox(body,f.point(5.23,-1.932),-1.865)
}

function lattice(w:YardWork){
  for(const wall of picket){
    const span=dist(wall[0],wall[1])>1
    const a=wall[0],b=span?wall[1]:wall[3]
    const f=along(a,b),length=dist(a,b)
    const n=Math.ceil(length/.213)
    for(const h of [.344,.923])w.body.wood.box(0xb6b192,f,length*.5,h,-.056,length,.081,.093)
    for(let i=0;i<n;i++){
      const u=(i+.5)*length/n
      w.body.wood.box(pale,f,u,.598,0,.128,1.046,.058)
      w.trim.wood.tri(pale,f.pos(u-.064,1.119,0),f.pos(u,1.212,0),f.pos(u+.064,1.119,0))
    }
    const uprights=Math.ceil(length/2.731)
    for(let i=0;i<=uprights;i++){
      const u=length*i/uprights
      w.body.wood.box(teal,f,u,.693,.027,.154,1.391,.177)
      w.body.wood.box(pale,f,u,1.374,.027,.221,.124,.244)
    }
  }
}

// The early plate locates the landing. The pickets, round-headed
// windows and low timber watchrooms follow the later eyewitness sketch.
export function station(w:YardWork){
  const {body,trim}=w
  const high=3.822,rise=1.727
  for(let i=0;i<4;i++){
    const {w:width,f}=face(office,i)
    const n=i%2?4:3
    const cuts=Array.from({length:n},(_,j)=>{
      const door=i===2&&j===1,y=door?.228:.823
      return {x:width*(j+.5)/n,w:door?1.713:1.329,h:3.219-y,y,rise:door?.672:.636,door}
    })
    pierced(body.wood,f,width,teal,high,cuts)
    body.stone.box(0x88786b,f,width*.5,.136,0,width,.372,.111)
    for(const [j,h] of cuts.entries()){
      if(h.door)doorLeaf(w,f,h,.161,red)
      else light(w,f,h,i*74+j*9+577,'sash')
      const spring=h.y+h.h-h.rise
      arch(body.wood,pale,archFace(f,h.x,spring,h.w/2,h.rise),0,.12,.021,.081,11)
      for(const s of signs)body.wood.box(pale,f,h.x+s*(h.w/2+.058),(spring+h.y)/2,.057,.117,spring-h.y,.082)
    }
    for(let j=0;j<=n;j++){
      const x=width*j/n
      body.wood.box(sage,f,x,high/2,.016,.147,high,.133)
      trim.wood.box(pale,f,x,high/2,.084,.09,high,.034)
    }
    for(const h of [.363,3.504,3.753])body.wood.box(pale,f,width/2,h,.036,width+.192,.117,.17)
    if(i===2){
      pediment(w,f,width/2,high,width+.189,rise,office.depth*.5-.073,0xb7b393)
      const u=width*.5
      body.stone.box(0x9d8b76,f,u,.124,.145,1.934,.228,.538)
      legend(body,f,u,4.216,.163,3.436,.517,['QUARANTAINE'])
      dress(f)('lantern',u+1.301,2.291,.195,0,1.061)
      dress(f)('giltCrown',u,4.595,.094,0,.503)
    }else if(i===0)pediment(w,f,width/2,high,width+.189,rise,office.depth*.5-.073,0xb7b393)
  }
  lattice(w)
}

// The low red roof, limewashed walls and split timber recall the house
// in Købke's view across the moat towards the lime kilns.
export function keepers(w:YardWork){
  const {body}=w,f=hut.f
  const eave=3.478
  for(let j=0;j<4;j++){
    const {f:g,w:span}=face(hut,j)
    const count=j%2?2:5
    const lights=rows(span,count,[[.961,1.818]],1.062)
    if(!j)lights[2]={x:span*.5,y:.333,w:1.391,h:2.412,tone:teal,type:'door'}
    elevation(w,g,span,{paint:0xe9dfc6,eave,sash:teal,drain:!j},lights)
    if(j%2)continue
    for(const u of [.1,.3,.7,.9])shutters(w.trim,g,u*span,.931,1.093,1.882,teal)
  }
  const stack=pitched(body,hut.p,eave,2.858,0xa84a2a,.314)
  stack(.664,0xbdab8d,.817)
  dress(f)('lantern',6.668,1.997,.223)
}

export function pierHouse(w:YardWork,f:Frame){
  const span=1.728
  w.body.wood.box(teal,f,0,1.246,0,span,2.468,1.965)
  for(const s of signs){
    const side=along(f.point(s*span*.5,s*.974),f.point(s*span*.5,-s*.974))
    w.body.wood.box(pale,f,s*.948,2.454,0,.119,.133,2.322)
    for(let j=0;j<8;j++)w.trim.wood.box(sage,side,.113+.239*j,1.193,.014,.021,2.362,.045)
    beam(w.body.wood,pale,f.pos(0,3.116,s*1.082),f.pos(-.935*s,2.413,s*1.082),.098,.097)
    beam(w.body.wood,pale,f.pos(0,3.116,s*1.082),f.pos(.935*s,2.413,s*1.082),.098,.097)
    w.body.wood.tri(teal,f.pos(-.912,2.42,s*.981),f.pos(0,3.071,s*.981),f.pos(.912,2.42,s*.981))
    w.body.wood.quad(oak,f.pos(.958*s,2.439,-1.151),f.pos(0,3.11,-1.151),
      f.pos(0,3.11,1.151),f.pos(.958*s,2.439,1.151))
  }
  w.body.wood.box(oak,f,0,1.142,1.006,1.099,2.238,.087)
  sash(w.body,w.trim,shifted(f,0,1.226),{x:0,width:.686,y:1.328,h:.615,frame:pale,id:249})
  for(const h of [.378,.815])raised(w.trim.wood,red,f,0,h,1.057,.81,.391,.023,.042)
}

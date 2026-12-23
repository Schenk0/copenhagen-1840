import {hang} from '../archway'
import {along,dist,type Frame} from '../geometry'
import {type Chapel,cream,gable,iron} from '../latin/craft'
import {leaf} from '../latin/openings'
import {lettering} from '../latin/inscriptions'
import {cornice,sash,shifted,sides,wall} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {breakAt,doorLeaves,lunette} from '../nytorv/lights'
import {pitched} from '../pitched'
import {archTop,mould,pointed,sphere} from '../trinity/carving'
import {mezzanine,stateRoom} from '../windows'
import {front} from '../wing'
import {carriage,home,store} from './holmPlan'
import {granite,lead,pale,sandstone} from './lights'
import {axis,pt,side} from './site'
import {boards,pulley} from './stores'

const start=store.end,{yard,street,end}=home
const width=end-start,bay=width*.1
const chalk=0xefe9d9,dove=0x939594,creamwash=0xe5d6b7,olive=0x35463c,plinth=0x81796c
const high=13.083,tile=0x93492e,peak=high+5.183
const radius=1.493,spring=3.047
const frontFace=side(street,carriage,0,1),backFace=side(yard,carriage,0,-1)
const chamfer=pt(yard,82.541),cut=pt(22.292,84.679)

function portal(w:Chapel,f:Frame,road:boolean){
  const {body,trim}=w
  const head=pointed(f,0,spring,radius,radius)
  archTop(body.stone,creamwash,head,0,4.783,24)
  mould(trim.stone,cream,head,[[0,-.254],[0,.016],[.071,.041],[.092,.056],[.122,-.031]],24)
  lunette(w,f,0,spring,radius,-.171,true)
  for(const s of sides){
    const u=s*radius
    body.wood.box(olive,f,u,1.518,-.144,.091,3.051,.229)
    if(!road)continue
    const a=2.047*s
    body.stone.box(creamwash,f,a,2.073,.117,.681,4.177,.287)
    body.stone.box(granite,f,a,.323,.119,.738,.653,.313)
    trim.stone.box(sandstone,f,a,4.208,.159,.713,.321,.341)
    course(trim.stone,pale,f,a-.376,a+.376,3.972,[[0,-.053],[0,.252],[.041,.316],[.092,.319],
      [.137,.274],[.191,.255],[.268,.337],[.283,.376],[.347,.391],[.367,-.051]])
    body.stone.box(creamwash,f,a,4.557,.094,.788,.453,.245)
    body.stone.post(granite,f.point(u+s*.052,.132),-.05,.604,.219,.087,11)
    body.stone.post(sandstone,f.point(u+s*.052,.132),.592,.657,.102,.016,11)
  }
  if(road){
    const k=2.491
    course(body.stone,creamwash,f,-k,k,4.328,[[0,-.017],[0,.273],[.037,.361],[.093,.361],[.142,.211],[.376,.209],
      [.391,.317],[.411,.392],[.463,.419],[.479,-.031]])
    body.wood.box(olive,f,0,spring-.028,-.071,radius*2,.184,.174)
    lettering(trim.iron,0xe4c17f,f,0,spring+.119,-.017,'56',.239,.437)
  }
}

// A covered drive connects the family door and the older street gate.
export function coveredWay(w:Chapel,street:number,yard:number,centre:number,r:number,h:number,tone:number){
  const {body,trim}=w,span=yard-street,m=(street+yard)/2
  body.wood.box(0x5d4630,axis,m,h+.164,centre,span-.122,.138,r*2)
  const f=side(street,centre,0,1)
  hang(trim,f,0,r*2,h-.088,.237,1.563,tone)
  for(const s of sides){
    const n=centre+r*s,g=side(m,n,-s,0)
    wall(body.get('render'),0xb7aa8a,g,-span/2,span/2,0,h+.153)
    body.stone.box(plinth,g,0,.243,.023,span,.487,.062)
    body.wood.box(0x645039,g,0,h-.053,.034,span,.176,.169)
    const x=(s>0?-.183:-.136)*span
    body.wood.box(0x392d21,g,x,1.312,.051,1.393,2.459,.094)
    leaf(w,g,x,.119,.196,1.148,2.241,tone,4)
    for(const v of sides)trim.wood.box(tone,g,x+v*.621,1.306,.118,.123,2.331,.119)
    trim.wood.box(tone,g,x,2.449,.141,1.453,.139,.129)
    trim.stone.box(granite,g,x,.096,.187,1.478,.194,.373)
    dress(g)('latch',x-.392,1.142,.264)
    const lantern=span*.259
    trim.iron.box(iron,g,lantern,2.724,.167,.051,.056,.412)
    dress(g)('lantern',lantern,2.257,.316,0,.83)
    for(let i=0;i<11;i++){
      const len=span/11
      body.stone.box(0x96836f,axis,street+(i+.5)*len,-.04,centre+s*.769,len-.011,.136,.344)
    }
  }
  for(let i=0;i<=6;i++){
    const u=street+.198+(span-.396)*i/6
    trim.wood.box(0x725742,axis,u,h-.023,centre,.159,.259,r*2)
    if(i===0||i===6)continue
    for(const s of sides){
      trim.wood.box(0x715741,axis,u,h*.5,centre+s*(r-.081),.117,h,.138)
      trim.stone.box(plinth,axis,u,.213,centre+s*(r-.123),.163,.438,.194)
    }
  }
}
function cellar(w:Chapel,f:Frame,u:number,entry:boolean){
  const {body,trim}=w
  if(!entry){
    body.wood.box(0x352e27,f,u,.812,.031,1.112,.627,.082)
    body.get('crownGlass').box(0xb7b393,f,u,.796,.089,1.038,.596,.019)
    for(let j=-3;j<=3;j++)trim.iron.box(lead,f,u+j*.147,.821,.114,.021,.633,.041)
    for(const s of sides)trim.stone.box(plinth,f,u,.821+s*.335,.083,1.184,.079,.151)
    trim.iron.box(iron,f,u,.824,.133,1.134,.043,.028)
    return
  }
  const shape=pointed(f,u,1.289,.671,.352)
  mould(body.stone,cream,shape,[[0,-.073],[0,.144],[.112,.153],[.137,.191],[.192,.174],[.214,-.068]])
  for(let i=-6;i<6;i++)body.wood.tri(olive,f.pos(u,1.282,.069),shape(i/6,0,.069),shape((i+1)/6,0,.069))
  doorLeaves(w,f,u,.051,-.421,1.734,.662,olive)
  for(const s of sides){
    const x=u+s*.746
    trim.stone.box(plinth,f,x,.664,.066,.148,1.328,.179)
    trim.stone.box(granite,f,x,.188,.579,.184,.377,1.057)
    rod(trim.iron,iron,f.pos(x,1.328,.117),f.pos(x,.979,1.012),.029,7)
    rod(trim.iron,iron,f.pos(x,.37,1.012),f.pos(x,.981,1.012),.028,7)
    sphere(trim.iron,lead,f,x,.986,1.012,.045)
  }
  for(let i=0;i<4;i++)trim.stone.box(plinth,f,u,.027+.026*i,.317+i*.217,1.348,.073,.214)
}

const levels=[[2.017,4.103],[5.718,8.468],[9.935,11.947]]
function facade(w:Chapel,road:boolean){
  const f=road?frontFace:backFace,a=road?start-carriage:carriage-82.541,b=road?end-carriage:carriage-start
  const all=road?Array.from({length:10},(_,i)=>(i-1)*bay):[-5.48,-4.002,-2.523,-.938,.488,1.834]
  const lower=all.filter(x=>Math.abs(x)>2.012)
  const coat=road?chalk:creamwash,c=w.body.get('render')
  const span=road?1.121:.968
  for(const s of sides){
    const l=s<0?a:radius,r=s<0?-radius:b
    w.body.stone.box(granite,f,(l+r)*.5,.236,-.016,r-l,.489,.141)
    wall(c,road?dove:plinth,f,l,r,.471,1.493)
    wall(c,coat,f,l,r,1.493,levels[0][0])
    wall(c,coat,f,l,r,levels[0][1],4.778)
    if(road)w.body.stone.box(dove,f,(l+r)*.5,1.497,.019,r-l,.071,.093)
    breakAt(w,f,l,r,levels[0][0],levels[0][1],lower.filter(x=>s*x>0).map(x=>({x,w:span})),coat)
  }
  portal(w,f,road)
  for(const [i,x] of lower.entries())cellar(w,f,x,i===(road?3:2))
  wall(c,coat,f,a,b,4.776,levels[1][0])
  for(const [j,[lo,hi]] of levels.entries()){
    if(j){
      breakAt(w,f,a,b,lo,hi,all.map(x=>({x,w:span})),coat)
      wall(c,coat,f,a,b,hi,j===2?high:levels[j+1][0])
    }
    const xs=j?all:lower
    for(const [i,x] of xs.entries()){
      sash(w.body,w.trim,f,{x,y:lo,h:hi-lo,width:span,frame:pale,id:837+(road?211:0)+i+j*17,room:j===1?stateRoom:-1,small:!road})
      w.trim.wood.box(pale,f,x,lo+(hi-lo)*.334,-.103,span,.043,.049)
      for(const s of sides){
        w.trim.stone.box(coat,f,x+s*(span*.5+.036),(lo+hi)*.5,.021,.061,hi-lo+.057,.078)
        if(!road)w.fine.wood.box(pale,f,x+s*span*.254,(lo+hi)*.5,-.106,.02,hi-lo,.027)
      }
    }
  }
  cornice(w.body,shifted(f,a,0),b-a,high,creamwash,road)
  if(road){
    course(w.body.stone,creamwash,f,a,b,4.707,[[0,-.023],[0,.076],[.032,.094],[.06,.132],[.149,.169],[.201,.223],[.242,-.013]])
    w.body.stone.box(sandstone,f,(a+b)*.5,5.641,.021,b-a,.131,.206)
    w.trim.stone.box(chalk,f,(a+b)*.5,5.717,.037,b-a,.051,.302)
    w.body.drain(shifted(f,a,0),b-a,-a,561)
  }
  for(const s of sides){
    const u=s>0?b-.232:a+.236
    const p=f.pos
    rod(w.trim.iron,lead,p(u,.267,.153),p(u,high-.792,.153),.064,8)
    rod(w.trim.iron,lead,p(u,high-.792,.153),p(u,high-.298,.495),.064,8)
    rod(w.trim.iron,lead,p(u,high-.298,.495),p(u,high,.495),.072,8)
    rod(w.trim.iron,lead,p(u,.272,.153),p(u,.091,.419),.071,8)
    for(let h=.711;h<high-.81;h+=2.286)w.trim.iron.box(iron,f,u,h,.122,.153,.049,.21)
  }
}

function garret(w:Chapel,f:Frame,x:number,round:boolean,i:number){
  const g=shifted(f,x,-.499),p=g.pos
  const {body,trim}=w
  const low=high+.723,r=round?.724:.893,h=low+1.317
  sash(body,trim,g,{x:0,width:2*r-.287,y:low,h:h-low,id:139+i,frame:pale,room:mezzanine})
  for(const s of sides){
    body.wood.box(olive,g,s*(r-.083),low+.639,-.076,.164,1.561,.201)
    const u=s*r
    body.get('sheet').tri(ash,p(u,low-.314,0),p(u,h+.141,0),p(u,h+.141,-2.253))
    if(!round)body.roof.quad(tile,p(u,h+.141,.127),p(0,h+.756,.127),p(0,h+.756,-2.747),p(u,h+.141,-2.747),.617,1.362)
  }
  body.wood.box(olive,g,0,h+.078,.028,2*r,.164,.198)
  body.wood.box(olive,g,0,low-.112,-.071,2*r,.248,.206)
  if(!round)gable(body,g,0,h+.141,.093,r,.631,olive,.464)
  else{
    const c=pointed(g,0,h+.154,r,.363)
    mould(body.get('sheet'),ash,c,[[0,-2.722],[0,.167],[.05,.177],[.057,-2.713]])
    for(let i=-7;i<7;i++)body.wood.tri(olive,p(0,h+.141,.054),c(i/7,0,.044),c((i+1)/7,0,.044))
  }
}

const ash=0x72685a
function roof(w:Chapel){
  const {body}=w,p=axis.pos,m=(street+yard)*.5
  const stack=pitched(body,[pt(street,start),pt(street,end),pt(yard,end),pt(yard,start)],high+.043,peak-high,tile,0)
  stack(.198,0x9b6247,.858)
  stack(.817,0xa47855,.815)
  for(const s of sides){
    const n=s<0?start:end
    body.get('straw').tri(0xb69673,p(street,high,n),p(m,peak,n),p(yard,high,n))
    for(const x of [street,yard])rod(body.stone,plinth,p(x,high,n),p(m,peak,n),.153,8)
  }
  for(const [i,x] of [-.24,2.136,4.87,7.248].entries())garret(w,frontFace,x*bay,i===0||i===3,i)
  garret(w,backFace,.28,true,7)
  const f=shifted(backFace,-6.198,.013),r=2.176,h=high+2.271
  body.get('straw').box(creamwash,f,0,high+1.122,-.282,2*r,2.368,.541)
  gable(body,f,0,h,.036,r,1.497,creamwash,.672)
  boards(w,f,0,.079,high+.311,.681,1.722,0x78776c,1)
  for(const s of sides){
    const x=s*1.387
    sash(body,w.trim,shifted(f,0,.169),{x,width:.659,y:high+.74,h:1.101,id:126+s,frame:pale})
    const p=f.pos
    body.get('straw').tri(0xb29777,p(s*r,high,0),p(s*r,h,0),p(s*r,h,-2.671))
    body.roof.quad(tile,p(s*r,h,.157),p(0,h+1.52,.157),p(0,h+1.52,-4.648),p(s*r,h,-4.648),1.226,2.337)
  }
  pulley(w,f,0,h+.131,1.336,high+.393)
}

function mews(w:Chapel){
  const g=along(chamfer,cut),l=dist(chamfer,cut)
  const a=22.292,b=34.877,v=84.679
  const {body,trim}=w
  const lo=2.902
  front(w,g,l,high,{family:'render',colour:creamwash,bays:1,rows:[[1.217,4.217],[5.627,8.441],[9.817,11.962]],
    sash:pale,door:[0]},3165)
  const hall=side(b,v,-1,0),span=b-a
  front(w,hall,span,high,{family:'render',colour:creamwash,bays:7,rows:[[3.313,4.817],[6.083,8.418],[10.038,11.898]],sash:pale},1796)
  for(const u of [.231,.745]){
    const x=u*span,r=2.349
    for(const s of sides)boards(w,hall,x+s*r*.5,.136,.047,r*.497,lo-.047,olive,s)
    trim.iron.box(iron,hall,x,1.067,.297,.468,.056,.041)
    trim.wood.box(olive,hall,x,lo,.147,r*2+.144,.138,.214)
  }
  const p=axis.pos,rise=3.041
  wall(body.get('straw'),0xb39e78,side(yard,end,1,0),0,b-yard,0,high+rise)
  const cap=side(b,end,0,-1)
  front(w,cap,end-v,high,{family:'render',colour:creamwash,bays:3,rows:[[1.021,2.526],[3.313,4.861],[6.083,8.391],[10.038,11.89]]},3271)
  body.get('straw').tri(0xb6a17f,p(b,high,v),p(b,high,end),p(b,high+rise,end))
  body.roof.quad(tile,p(yard-2.916,high+.165,v-.247),p(yard-2.916,high+rise,end),
    p(b+.113,high+rise,end),p(b+.113,high+.165,v-.247),3.397,8.644)
  for(const x of [27.613,33.767]){
    const r=x>30?.263:.514
    body.get('red').box(0xb37e5e,axis,x,high+rise-.264,end-.672,r*2,3.971,r*1.53)
    trim.stone.box(ash,axis,x,high+rise+1.716,end-.672,r*2+.187,.192,r*1.53+.214)
  }
  const f=side(yard,(end+82.54)/2,0,-1)
  wall(body.get('render'),creamwash,f,-(end-82.54)/2,(end-82.54)/2,0,high)
}

export function holmHome(w:Chapel){
  facade(w,true)
  facade(w,false)
  coveredWay(w,street,yard,carriage,radius,spring,olive)
  roof(w)
  for(const s of sides){
    const f=side(street,s<0?start:end,s,0)
    wall(w.body.get('straw'),0xc3ac84,f,s<0?street-yard:0,s<0?0:yard-street,0,high)
  }
  mews(w)
}

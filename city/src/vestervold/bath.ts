import type {Group} from 'three'
import {promenade} from '../company'
import {resident} from '../crowd'
import {marketCart} from '../farm'
import {along,dist,frame,type Frame} from '../geometry'
import {elevation,gabled,onDuty,rows,stacks,tar} from '../holmen/yard/exterior'
import {office} from '../holmen/yard/houses'
import {face,house} from '../holmen/yard/plan'
import {MarketCloth} from '../marketCloth'
import {arch,archFace,legend,sides,Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {woodenPump} from '../nytorv/waterpost'
import {rectangle,stand} from '../placement'
import {beam} from '../timbers'
import {ensign} from '../toldbod/works'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {bath as f,courtyard,spa,wash} from './site'
import {handrails,seat} from './walk'

const pale=0xe8dec6,cream=0xe4cfa4,green=0x516256,grey=0x9ca5a0,oak=0x7d6040
const red=0x984334
const long=house(spa.p[3],spa.p[0],12.514)

function houseFront(w:YardWork){
  const {body,trim}=w
  const eaves=7.386
  for(let i=0;i<4;i++){
    const {w:width,f:g}=face(long,i)
    const bays=i%2?5:13
    const panes=rows(width,bays,[[1.136,1.622],[4.43,2.127]],1.376)
    if(i===0||i===1){
      panes[(bays-1)/2]={type:'door',tone:green,x:width/2,y:.187,w:1.961,h:2.796}
      if(i===1)panes[7]={type:'hatch',tone:green,x:width/2,y:3.708,w:1.545,h:2.817}
    }
    elevation(w,g,width,{paint:0xc2cbbe,eave:eaves,base:.472,drain:!(i%2),sash:0xd9cdae,cap:pale},panes)
    body.stone.box(pale,g,width/2,3.682,.047,width+.066,.173,.162)
    body.stone.box(0x9b9481,g,width/2,.448,.079,width+.088,.146,.219)
    if(i!==0)continue
    for(const s of sides){
      const x=width*.5+1.231*s
      body.stone.box(pale,g,x,1.746,.104,.387,3.21,.273)
      trim.stone.box(cream,g,x,3.215,.156,.518,.211,.339)
      const u=x+.779*s
      dress(g)('sconce',u,2.816,.113)
    }
    legend(body,g,width*.5,3.408,.279,3.363,.468,['RYSENSTEEN'])
    arch(body.stone,pale,archFace(g,width/2,3.666,1.592,.421),.054,.161,.163,.148,11)
  }
  gabled(w,long,eaves,4.562,red,0xddd8bb)
  stacks(w,long,eaves+4.562,[.208,.441,.642,.831],0xdac6a0)
  for(const s of sides){
    const n=s*17.796
    body.roof.tri(red,f.pos(-3.137,eaves+2.457,n),f.pos(0,eaves+4.593,n),
      f.pos(3.137,eaves+2.457,n),[0,0],[1.5,1.116],[3,0])
    body.wood.box(cream,f,0,eaves+2.421,n,6.237,.134,.139)
  }
  // The half-round attic window is visible behind the top of the loggia.
  const at=archFace(f,0,8.589,1.722,.821)
  arch(trim.stone,cream,at,.047,.142,17.465,.118,15)
  for(let j=0;j<20;j++){
    const l=at(j*Math.PI/20,0,17.452),r=at((j+1)*Math.PI/20,0,17.452)
    body.wood.tri(0x3e382f,l,r,f.pos(0,8.589,17.452))
    if(j%4===0)rod(trim.wood,pale,f.pos(0,8.589,17.487),l,.033,6)
  }
  body.stone.box(cream,f,0,8.538,17.487,3.784,.188,.309)
}

function gallery(w:YardWork){
  const {body,trim}=w
  body.get('floorboards').box(0xab8865,f,0,3.584,19.373,12.623,.252,3.916)
  body.wood.box(0x93704c,f,0,7.035,19.379,12.589,.247,3.964)
  body.get('sheet').quad(0x596460,f.pos(-6.48,7.158,21.629),f.pos(-6.48,7.859,17.393),
    f.pos(6.48,7.859,17.393),f.pos(6.48,7.158,21.629),6.148,2.217)
  for(const y of [3.615,7.094]){
    body.wood.box(pale,f,0,y,21.35,12.949,.239,.277)
    body.wood.box(grey,f,0,y-.165,21.319,12.826,.164,.203)
  }
  for(const s of sides){
    beam(body.wood,cream,f.pos(s*6.411,7.105,21.644),f.pos(s*6.411,7.811,17.41),.127,.211)
    for(const x of [s*2.013,s*5.984]){
      turnings(body.stone,pale,f,x,21.067,[[.024,.326],[.299,.326],[.41,.262],[.472,.221],
        [3.013,.191],[3.137,.234],[3.222,.25],[3.28,.302],[3.476,.312]],12)
      body.wood.box(pale,f,x,5.298,21.067,.226,3.28,.226)
      trim.wood.box(pale,f,x,6.771,21.067,.374,.158,.374)
      for(const sign of sides)beam(trim.wood,pale,f.pos(x,6.336,21.107),
        f.pos(x+.477*sign,6.857,21.107),.109,.117)
      prop(rectangle(f,x,21.067,.59,.59))
    }
  }
  for(const n of [20.947,17.738]){
    beam(body.wood,tar,f.pos(-6.1,3.361,n),f.pos(6.1,3.361,n),.153,.209)
  }
  for(const y of [3.879,4.796])body.wood.box(pale,f,0,y,21.147,12.158,.098,.144)
  for(const s of sides){
    const x=5.978*s
    for(const y of [3.879,4.796])body.wood.box(pale,f,x,y,19.244,.142,.118,3.816)
    for(let i=0;i<22;i++)trim.wood.box(pale,f,x,4.326,17.53+i*.165,.066,.911,.059)
  }
  for(let i=0;i<74;i++){
    const u=(i-36.5)*.161
    trim.wood.box(pale,f,u,4.326,21.147,.067,.932,.072)
    trim.wood.box(cream,f,u,4.321,21.147,.112,.174,.098)
  }
  resident(f.point(-1.36,20.56),Math.atan2(.6,.8),10,'watch',3.712)
  resident(f.point(-.31,20.32),Math.atan2(-.8,.51),2,'talk',3.712)
}

// Removable shade over the tables beside the garden entrance. The
// painted battens and corner ties stay still while the hem lifts.
function gardenShade({body,trim}:YardWork){
  const cloth=new MarketCloth(),spec={field:0xefe1c5,trim:green,braid:1}
  const pin=(u:number,v:number,t=0)=>{
    const x=-6.32-v*6.953,n=3.817+u*5.648
    const cut=.167+.071*Math.sin(u*Math.PI*13)**2
    const sag=Math.sin(Math.PI*v)*(.146+.066*Math.sin(u*19))
    const y=3.421-v*.837-sag-t*cut+.021*v*Math.cos(u*67)
    return {p:f.pos(x,y,n),grain:[u*5.647,v*6.953+t*cut] as [number,number],
      slack:(.831*t+.344*v)*Math.sin(Math.PI*u),hem:(1-v)*6.953+(1-t)*cut}
  }
  cloth.patch(52,15,5.648,spec,pin)
  cloth.patch(78,2,5.648,spec,(u,v)=>pin(u,1,v))
  for(const u of [0,1]){
    const [x,y,z]=pin(u,1).p
    body.wood.post(green,[x,z],.005,y+.226,.062,.047)
    trim.wood.post(cream,[x,z],y+.124,y+.207,.073)
    prop(rectangle(f,-13.273,3.817+u*5.648,.128,.128))
    for(let i=0;i<12;i++)rod(trim.wood,oak,pin(u,i/12).p,pin(u,(i+1)/12).p,.024,5)
  }
  for(const v of [0,1])rod(body.wood,green,pin(0,v).p,pin(1,v).p,.051,7)
  const put=dress(f)
  for(const n of [-2.143,2.139,10.54,11.213]){
    put('stand',-7.321,.021,n,.2,.808)
    put(n>5?'roseTray':'daisies',-7.321,.411,n,n*.236,.912)
  }
  cloth.mesh(body.group)
}

function tables(w:YardWork){
  const set=stand(f),put=dress(f)
  for(const x of [-4.02,3.976]){
    set('table',x,19.319,.031)
    put('tableLinen',x,.799,19.31,0,[.858,.817,.684])
    put('coffeeCup',x-.291,.821,19.314)
    put('coffeeCup',x+.227,.821,19.117,.35)
    put('biscuits',x-.119,.821,19.116,-.509,.712)
    put('decanter',x+.319,.826,19.442,.118)
    set('stool',x-.955,19.48,.154)
    set('stool',x+.951,19.27,-.157)
  }
  onDuty(f.point(4.29,18.492),f.point(3.951,19.311),5,'tend')
  onDuty(f.point(-4.046,20.111),f.point(-3.333,20.417),2,'talk')
  onDuty(f.point(-3.11,20.455),f.point(-4,20.137),8,'watch')
  for(const x of [-9.149,-12.226]){
    set('table',x,6.387,.17)
    put('flagon',x-.35,.811,6.319)
    put('bowl',x+.197,.806,6.219)
    put('coffeeCup',x-.111,.801,6.489)
    set('stool',x+.341,5.527,.139)
    set('stool',x-.362,7.237,.628)
  }
  onDuty(f.point(-12.046,4.733),f.point(-11.41,5.213),9,'talk')
  onDuty(f.point(-10.973,4.793),f.point(-12.046,4.733),2,'watch')
  onDuty(f.point(-7.641,2.46),f.point(-6.193,.44),7,'wait')
  seat(w.body,along(f.point(-6.963,-6),f.point(-6.963,-5)),2.729)
}

// The huts float below the quay. A screen closes the neck of the
// landing so the walk stays on the dry side of the water boundary.
function sea(w:YardWork){
  const {body,trim}=w
  const shore=frame([-21,731],1,0)
  const deck=-.698
  for(const x of [-10.6,4.6,18.3]){
    const f=along(shore.point(x,0),shore.point(x+1,x>0?-.044:.037))
    const p=f.pos
    const half=x>10?5.139:6.16
    body.wood.box(tar,f,0,deck-.221,0,2*half+1.278,.441,5.64)
    for(const n of [-2.667,2.667])body.wood.box(green,f,0,deck-.054,n,2*half+1.493,.253,.227)
    for(const s of sides){
      const u=s*half
      body.wood.box(0xdac19a,f,u,deck+1.127,0,.131,2.237,3.714)
      body.wood.tri(cream,p(u,deck+2.24,1.856),p(u,deck+3.478,0),p(u,deck+2.24,-1.856))
      for(const x of [u,u*.516])body.wood.post(tar,f.point(x,2.684),-1.837,deck+.334,.087)
      const n=s*1.894
      body.wood.box(cream,f,0,deck+1.132,n,half*2,2.264,.113)
      const bays=6,step=2*half/bays
      for(let j=0;j<bays;j++){
        const d=(j+.5)*step-half
        body.wood.box(j%3?green:0x57574b,f,d,deck+.946,n+s*.069,.918,1.836,.068)
        for(const y of [.271,1.482])trim.wood.box(tar,f,d,deck+y,n+s*.108,.923,.083,.026)
        for(const edge of sides)trim.wood.box(pale,f,d+edge*.462,deck+1.052,n+s*.104,.074,2.103,.092)
        trim.iron.box(0x403832,f,d+.318,deck+1.071,n+s*.143,.113,.067,.027)
      }
      body.wood.box(pale,f,0,deck+2.184,n+s*.06,half*2+.166,.197,.256)
      body.get('sheet').quad(0x8a7355,p(-half-.29,deck+2.28,s*2.162),p(-half-.29,deck+3.502,0),
        p(half+.29,deck+3.502,0),p(half+.29,deck+2.28,s*2.162),2.13,half)
      for(let j=0;j<12;j++){
        const d=(j-5.5)*2*half/12
        rod(trim.wood,0xbfa578,p(d,deck+2.281,s*2.169),p(d,deck+3.513,0),.043,5)
      }
    }
  }
  const pier=shore.point(-3.017,1.37)
  body.wood.box(tar,shore,-3.017,deck-.136,5.673,2.58,.326,11.027)
  for(let j=0;j<44;j++)body.wood.box(j%3?oak:0x87664e,shore,-3.017,deck+.039,
    1.078+j*.235,2.579,.089,.224)
  body.wood.post(cream,pier,deck-.032,.029,.154)
  ensign(w,frame(pier,.951,-.309))
  for(const s of sides){
    for(let j=0;j<4;j++)body.wood.post(tar,shore.point(-3.017+s*1.121,2+j*2.74),-1.81,.441,.097)
    beam(body.wood,oak,shore.pos(-3.017+s*1.121,.413,2),shore.pos(-3.017+s*1.121,.413,10.22),.112,.127)
  }
  handrails(w,[[[-31,719.11],[-16,719.19]]],green,true)
  const watch=frame([-24.451,719.082],1,0)
  for(const s of sides)body.wood.box(green,watch,s*1.086,1.323,0,.171,2.638,.177)
  legend(body,watch,0,2.353,.117,2.181,.571,['SØBADE'])
  onDuty([-22.426,717.905],[-23.697,716.819],5,'watch')
  onDuty([-23.672,716.928],[-22.426,717.905],8,'talk')
  onDuty([-18.552,716.649],[-15,730],19,'watch')
  onDuty([-17.832,716.114],[-18.552,716.649],10,'talk')
}

function linens(w:YardWork,g:Frame){
  const p=(u:number)=>g.pos(u,3.846-.416*Math.sin(.311*u),0)
  const put=dress(g)
  for(const x of [0,10]){
    w.body.wood.post(oak,g.point(x,0),-.023,4.034,.077,.055)
    prop(rectangle(g,x,0,.176,.176))
  }
  for(let i=0;i<24;i++)rod(w.trim.wood,0x94744c,p(i*10/24),p((i+1)*10/24),.012,5)
  for(let i=0;i<7;i++){
    const x=.95+1.337*i
    const angle=Math.atan2(p(x+.44)[1]-p(x-.44)[1],.88)
    put(i%3?'sheet':'towel',x,p(x)[1],0,0,[.896,1.218+i%2*.179,.974],0,angle,i%2?0xefe9d4:0xd2deea)
  }
}

function yard(w:YardWork){
  // A low stone kerb marks the transition from the café lawn to the
  // cobbled street. Keep the two footpaths flush.
  for(const [i,left,right] of [[4,7.963,12.611],[5,26.8,31.29]]){
    const a=courtyard[i],b=courtyard[i+1],edge=along(a,b)
    const length=dist(a,b),n=Math.ceil(length/.883),step=length/n
    for(let k=0;k<n;k++){
      const u=(k+.5)*step
      if(u>left&&u<right)continue
      w.body.stone.box(k%3?0x97856d:0xb29e82,edge,u,.021,0,step-.012,.096,.178)
    }
  }
  office(w,wash,{bays:5,door:2,paint:0xddc18d,eave:3.65,rise:2.183,chimney:[.169,.792],one:true})
  linens(w,along([-55.68,660.424],[-47.42,667.049]))
  const g=wash.f,set=stand(g)
  set('washTub',2.352,1.008,.026)
  set('waterPail',3.173,1.216,.491)
  set('nested',8.618,.974,.764)
  onDuty(g.point(2.396,1.826),g.point(2.352,1.008),4,'stoop')
  onDuty(g.point(5.521,1.729),g.point(6,5),11,'greet')
  woodenPump(frame([-39.5,643.12],.8,.6),2)
  seat(w.body,frame([-52.24,675.58],.616,.788),3.29)
  const wagon=marketCart([-8.581,644.62],.981,0,'tubs')
  onDuty(wagon.point(-.298,-1.392),wagon.point(-.417,0),4,'tend')
  onDuty(wagon.point(2.44,-1.06),wagon.point(2.688,0),3,'watch')
  promenade([[-55,615],[-41,622],[-24,638],[-15,650],[-6,666],[1,680],
    [1,689],[-5,698],[-13,704],[-19.64,712.91],[-23.97,714.13],
    [-25.87,712],[-22.5,708],[-11,699],[-5,690],[-2,679],
    [-12,659],[-21,643],[-37,632],[-52,620]],211,[
    {at:3,clothes:[2,8]},{at:37,clothes:[11]},{at:79,clothes:[10],pause:[106,5]},
    {at:133,clothes:[19,9]},{at:182,clothes:[24]}
  ])
}

export function baths(parent:Group){
  const w={body:new Work(),trim:new Work()}
  houseFront(w)
  gallery(w)
  gardenShade(w)
  tables(w)
  yard(w)
  sea(w)
  w.body.finish(parent,'Badeanstalten ved Rysensteen',spa.p[0],778)
  w.trim.finish(parent,'Søbadene · rækværk',spa.p[0],159)
}

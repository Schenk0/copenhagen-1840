import {finishStone,spandrel,soffit} from './dressed'
import {casement} from './sashes'
import type {Group} from 'three'
import {along, type Frame, type P, type V} from '../geometry'
import {Work, archFace, shifted, sides, wall} from '../mason'
import {raised, course, rod} from '../moulding'
import {dress} from '../models'
import {overheadGate} from '../world'
import type {YardWork} from '../wing'
import {axis, chapel, columns, point, rectangle} from './plan'
import {ash, column, copper, entablature, lead, lintel, lunette,
  mortar, oak, pale, pediment, pierced, pink, plinth, recess, sandstone, type Hole} from './masonry'

const {sin,cos,PI}=Math
const {centre:c,half:r,face,rear,porch}=chapel
const width=2*r,length=face-rear,eaves=20.546
const centre=point(c,(face+rear)/2)
const front=axis(c,face)
const n=porch-face
const lime=0xead8af
const band=0xcab79a
const cotta=0xd4d0c4

// Fourteen years after the opening, the copper had little time to turn
// green. The rounded crown stops at the low lantern in Hansen's section.
function dome({body,trim}:YardWork){
  const count=96
  const p=(s:number,h:number,r:number):V=>[centre[0]+r*cos(s*2*PI),h,centre[1]+r*sin(s*2*PI)]
  const ring=(y:number,rad:number,high:number,other:number,colour:number,roof=false)=>{
    const b=roof?body.get('sheet'):body.stone
    const unit=Math.hypot(high-y,rad-other)
    for(let i=0;i<count;i++){
      const a=i/count,beta=(i+1)/count
      const l=p(a,y,rad),u=p(a,high,other),v=p(beta,high,other),q=p(beta,y,rad)
      const w=2*rad*PI/count,x=w*i
      b.tri(colour,l,u,v,[x,0],[x,unit],[x+w,unit])
      b.tri(colour,l,v,q,[x,0],[x+w,unit],[x+w,0])
    }
  }
  const drum:P[]=[[20.427,10.48],[24.071,10.48],[24.131,10.623],[24.239,10.674],
    [24.581,10.673],[24.616,10.931],[24.739,10.931],[24.801,11.115],[24.962,11.138],
    [25.091,11.324],[25.233,11.324],[25.237,10.403],[25.589,10.403],[25.597,9.643],[26.014,9.643]]
  for(let i=1;i<drum.length;i++){
    const [y,a]=drum[i-1],[t,b]=drum[i]
    ring(y,a,t,b,i===1?mortar:i<11?pale:copper,i>=11)
  }
  for(let i=0;i<count;i++){
    const a=2*PI*i/count
    const tangent=along([centre[0]+11*cos(a),centre[1]+11*sin(a)],[centre[0]+11*cos(a)-sin(a),centre[1]+11*sin(a)+cos(a)])
    trim.stone.box(sandstone,tangent,0,24.365,-.198,.25,.401,.481)
    trim.stone.box(pale,tangent,0,24.51,-.153,.361,.094,.515)
  }
  const sheets=body.get('sheet')
  const start=Math.acos((26.014-19.393)/11.02)
  ring(26.014,9.643,26.014,11.02*sin(start),copper,true)
  const profile=(s:number):P=>[11.02*sin(s),19.393+11.02*cos(s)]
  // The plate has an almost spherical upper cap. Express the rows in
  // meridian distance so the joints follow the rise towards the lantern.
  const latitude=(i:number)=>start-(start-.075)*i/18
  for(let j=0;j<18;j++){
    const [a,y]=profile(latitude(j)),[b,h]=profile(latitude(j+1))
    for(let i=0;i<count;i++){
      const u=i/count,v=(i+1)/count
      const lo=p(u,y,a),hi=p(u,h,b),q=p(v,h,b),l=p(v,y,a)
      const panel=[0x566162,0x596562,0x585f5c,0x596261,0x626963][Math.floor(i*.5)%5]
      const x=.406*i,t=.591*j
      sheets.tri(panel,lo,hi,q,[x,t],[x,t+.591],[x+.406,t+.591])
      sheets.tri(panel,lo,q,l,[x,t],[x+.406,t+.591],[x+.406,t])
      if(i%2===0)rod(trim.iron,0x696959,lo,hi,.023,4)
    }
  }
  ring(30.294,.829,30.544,.863,lead,true)
  ring(30.542,1.327,30.954,.075,0x686865,true)
  body.iron.post(lead,centre,30.905,31.051,.105,.044,16)
}

function roof(work:YardWork){
  const {body}=work
  const mid=(face+rear)/2
  const b=body.get('sheet')
  for(const s of sides){
    const from=front.pos(s*r,eaves+.071,.08)
    const to=front.pos(s*r,eaves+.071,-length-.08)
    const high=front.pos(0,eaves+2.252,-r)
    const low=front.pos(0,eaves+2.252,r-length)
    b.quad(copper,from,high,low,to,length,14.12)
    const apex=front.pos(0,eaves+2.252,mid-face+s*(length*.5-r))
    const y=s===1?.121:-length-.121
    b.tri(copper,front.pos(-r,eaves+.072,y),apex,front.pos(r,eaves+.072,y),[0,0],[r,14.12],[width,0])
  }
  dome(work)
}

function belt({body,trim}:YardWork,f:Frame,length:number,width=.31){
  const y=11.869
  course(body.stone,band,f,0,length,y,[[-.275,-.012],[-.273,.143],[-.209,.208],
    [.134,.211],[.18,.236],[.226,width],[.302,width],[.338,-.056]])
  // A continuous meander, with its bed set in shadow below the overhang.
  // Only the two returns and the face of each stroke are exposed.
  const count=Math.floor(length/.496),unit=length/(4*count),p=f.pos
  body.stone.quad(0x937d61,p(0,y-.139,.215),p(0,y+.137,.215),p(length,y+.137,.215),p(length,y-.139,.215))
  const key=[[0,0],[0,3],[3,3],[3,1],[2,1],[2,2],[1,2],[1,0],[4,0]]
  for(let j=0;j<count;j++){
    for(let i=1;i<key.length;i++){
      const [a,h]=key[i-1],[b,v]=key[i],along=h===v
      const l=(4*j+Math.min(a,b))*unit-.022,r=(4*j+Math.max(a,b))*unit+.022
      const lo=y+(Math.min(h,v)-1.5)*.069+(along?-.022:.022)
      const hi=y+(Math.max(h,v)-1.5)*.069+(along?.022:-.022)
      trim.stone.quad(pale,p(l,lo,.263),p(l,hi,.263),p(r,hi,.263),p(r,lo,.263))
      if(along)for(const z of [lo,hi])
        trim.stone.quad(band,p(l,z,.212),p(l,z,.263),p(r,z,.263),p(r,z,.212))
      else for(const u of [l,r])
        trim.stone.quad(band,p(u,lo,.212),p(u,lo,.263),p(u,hi,.263),p(u,hi,.212))
    }
  }
}

function flank(work:YardWork,north:boolean){
  const {body,trim}=work
  const f=north?along(point(c-r,rear),point(c-r,face)):along(point(c+r,face),point(c+r,rear))
  const openings:Hole[]=[]
  const bays=[3.526,7.659,11.771,18.085,24.657,29.10,33.543,40.115,46.429,50.541,54.674]
  bays.forEach((x,i)=>{
    const projecting=north&&(i===3||i===7)
    const front=projecting?shifted(f,0,.427):f
    if(projecting){
      const o={x,w:7.176,y:.822,h:eaves-.822}
      openings.push(o)
      for(const s of sides)body.stone.quad(band,f.pos(x+s*o.w/2,.8,0),f.pos(x+s*o.w/2,eaves,0),
        front.pos(x+s*o.w/2,eaves,0),front.pos(x+s*o.w/2,.8,0))
    }
    const cuts:Hole[]=[]
    for(const j of [0,1]){
      if(north&&j===1&&i>=4&&i<=6)continue
      const o={x,w:i===3||i===7?2.254:2.147,y:j?12.682:3.26,h:j?3.53:3.682}
      const id=(north?313:103)+i*2+j
      casement(work,front,o,id,j===1?'upper':i===3||i===7?'pediment':'lower')
      cuts.push(o)
    }
    if(!north&&i===0){
      const small={x,w:1.858,h:1.285,y:9.33}
      casement(work,front,small,329,'attic')
      cuts.push(small)
    }
    if(projecting){
      const r=shifted(front,x-3.588,0)
      pierced(body.get('render'),r,7.176,lime,eaves,cuts.map(o=>({...o,x:3.588})),.788)
      belt(work,r,7.176)
      trim.stone.box(ash,r,3.588,.809,.02,7.314,.114,.465)
    }else openings.push(...cuts)
  })
  if(north){
    const fan={x:length/2,y:12.263,h:3.963,w:8.03}
    openings.push(fan)
    lunette(work,f,fan,97,lime)
  }
  pierced(body.get('render'),f,length,lime,eaves,openings)
  plinth(work,f,length)
  belt(work,f,length)
  entablature(work,f,length,eaves,pale)
  for(const u of [1.124,length-1.124]){
    trim.iron.post(0x70695a,f.point(u,.389),-.049,eaves-.8,.072,.076,12)
    for(let y=1.69;y<eaves-1.4;y+=3.226)trim.iron.box(0x615744,f,u,y,.205,.152,.073,.48)
  }
}

function stairs({body,trim}:YardWork){
  const y=front
  const flight=(half:number,d:number,from:number,h:number,k:number,tread:number)=>{
    for(let i=0;i<k;i++){
      const height=from+h*(i+1)/k
      const t=d+(k-1-i)*tread
      const w=half+(k-1-i)*tread
      body.stone.box(0xb47c65,y,0,height-.13,t*.5,2*w,.26,t)
      trim.stone.box(0xebe1ca,y,0,height-.029,t,2*w+.035,.061,.092)
      const step=tread*.934
      for(let u=-w+1.414+(i%2)*.807;u<w-.087;u+=1.771){
        trim.stone.box(0x796452,y,u,height-.074,t,.012,.145,.012)
        trim.stone.box(0x796452,y,u,height,t-step/2,.017,.007,step)
      }
      for(const s of sides)trim.stone.box(0xc8b69d,y,s*w,height-.029,t*.5,.087,.059,t)
    }
  }
  flight(12.944,n+1.959,0,.646,4,.413)
  flight(6.843,n+.387,.646,.363,3,.339)
  for(const s of sides){
    const x=8.28*s
    body.stone.box(0xb69280,front,x,.786,n+1.27,.674,.293,.647)
    body.stone.box(sandstone,front,x,.973,n+1.27,.77,.13,.756)
    dress(front)('lampPost',x,1.03,n+1.27,0,.86)
  }
}

// Panelled mahogany double leaves below the half-round fanlight. The
// empty niches and plain tympanum are intentional, despite Hansen's print.
function entrance(work:YardWork){
  const {body,trim}=work
  const f=shifted(front,0,.319),{pos:p}=f
  const door={x:0,y:.962,w:2.861,h:4.71}
  const fan={x:0,y:7.081,h:1.276,w:2.496}
  const niches=sides.map(s=>({x:s*3.921,y:2.331,w:1.186,h:2.713}))
  const lower=shifted(f,-6.198,0)
  const openings=[door,fan,...niches]
  pierced(body.stone,lower,12.396,0xc1896c,11.609,openings.map(o=>({...o,x:o.x+6.198})),.805)
  for(const s of sides){
    body.stone.box(pink,f,6.192*s,6.137,-.19,.137,10.909,.382)
    const niche=niches[s<0?0:1]
    const {x,y,h,w}=niche
    const rad=w*.5, spring=y+h-rad
    const arc=archFace(f,x,spring,rad,rad)
    body.stone.quad(sandstone,p(x-rad,y,0),p(x-rad,y,-rad),p(x+rad,y,-rad),p(x+rad,y,0))
    for(let i=0;i<18;i++){
      const a=i*PI/18,b=(i+1)*PI/18
      const at=(u:number,z:number,v:number)=>p(x+z*cos(u),v,-z*sin(u))
      body.stone.quad(ash,at(a,rad,y),at(a,rad,spring),at(b,rad,spring),at(b,rad,y))
      const q=arc(a,0,0),v=arc(b,0,0)
      spandrel(body.stone,0xc1896c,q,v,y+h)
      const cap=(u:number,j:number)=>at(u,rad*cos(j*PI/12),spring+rad*sin(j*PI/12))
      for(let j=0;j<5;j++)body.stone.quad(0xad9981,cap(a,j),cap(b,j),cap(b,j+1),cap(a,j+1))
      body.stone.tri(0xad9981,cap(a,5),cap(b,5),cap(b,6))
    }
    trim.stone.box(pale,f,x,y-.067,.062,w+.208,.139,.24)
  }
  // Rustication stops short of the panel frames.
  for(let i=0;i<24;i++){
    const y=1.027+i*.437
    let l=-6.166
    for(const o of [niches[0],door,fan,niches[1]])if(y>o.y&&y<o.y+o.h){
      const r=o.x-o.w/2
      trim.stone.box(0x98725d,f,(l+r)/2,y,.004,r-l,.027,.039)
      l=o.x+o.w/2
    }
    trim.stone.box(0x98725d,f,(l+6.166)/2,y,.004,6.166-l,.027,.039)
  }
  recess(body.stone,f,door,0xa3886f,.269)
  lunette(work,f,fan,429,pink)
  const low=door.y, head=low+door.h
  body.wood.box(0x2a211e,f,0,(low+head)/2,-.271,door.w,door.h,.102)
  for(const s of sides){
    const x=.712*s
    raised(trim.wood,oak,f,x,(low+head)/2,-.216,1.394,door.h,.047,.021)
    for(let i=0;i<4;i++){
      const y=low+.587+1.147*i
      raised(trim.wood,0x33231c,f,x,y,-.176,1.104,.939,.062,.025)
      raised(trim.wood,0x67412a,f,x,y,-.137,.926,.764,.078,.042)
      for(const d of sides){
        trim.wood.box(0x916945,f,x+d*.486,y,-.077,.018,.843,.019)
        trim.wood.box(0x795034,f,x,y+d*.411,-.073,.981,.019,.023)
      }
    }
    raised(body.stone,0xd4bea0,f,1.561*s,(low+head)/2,.003,.304,door.h+.28,.166,.043)
    trim.stone.box(pale,f,1.684*s,(low+head)/2,.189,.074,door.h+.39,.079)
    dress(f)('knocker',.26*s,low+1.491,-.065,0,1.21)
  }
  trim.wood.box(0x593624,f,0,low+2.294,-.103,.091,4.52,.118)
  body.stone.box(pale,f,0,head+.302,.089,3.414,.641,.225)
  lintel(work,f,0,head+.601,3.149,pale,true)
}

function porchRoof(work:YardWork){
  const {body,trim}=work
  const roof=shifted(front,0,n+.902)
  for(const x of columns)column(work,front,x,n,1.004,10.174,.582,cotta,true)
  body.stone.box(0xbab5a8,roof,0,10.856,-(n+.944)/2,13.027,1.39,n+.944)
  body.stone.box(cotta,roof,0,11.741,-(n+.944)/2,13.581,.393,n+1.037)
  for(const f of [roof,...sides.map(s=>along(roof.point(6.52*s,s<0?-n-.943:0),roof.point(6.52*s,s<0?0:-n-.943)))]){
    const start=f===roof?-6.65:0,end=f===roof?6.65:n+1.08
    course(body.stone,pale,f,start,end,10.174,[[0,-.076],[0,.067],[.317,.101],[.38,.141],[.472,.211],[.554,.169],[.633,.102],[1.258,.106],[1.371,.341],[1.578,.343],[1.656,.475],[1.766,.466],[1.821,-.375]])
    trim.stone.box(ash,f,(start+end)/2,11.474,.167,end-start,.076,.148)
  }
  for(let i=-1;i<=1;i++)for(let j=0;j<2;j++){
    const x=i*3.773,z=1.326+j*2.351
    soffit(trim.stone,front,x,10.162,z,3.453,2.185)
  }
  pediment(work,roof,0,11.941,13.639,2.714,n+1.135,cotta)
}

function ends(work:YardWork){
  const {body}=work
  const east=shifted(front,-r,0)
  const west=along(point(c+r,rear),point(c-r,rear))
  const centre=r
  for(const s of sides)wall(body.get('render'),lime,front,s<0?-r:6.14,s<0?-6.14:r,-.067,11.55)
  wall(body.get('render'),lime,front,-r,r,11.535,eaves)
  const cuts:Hole[]=[]
  for(const j of [-1,0,1]){
    const x=centre+j*5.045
    for(let i=0;i<3;i++){
      const upper=i===2,low=i===0
      const o={x,y:upper?12.733:low?3.241:9.4,w:low?2.15:1.863,h:upper?3.622:low?3.597:1.316}
      if(j===0&&low)continue
      casement(work,west,o,i+3*j+612,upper?'upper':low?'lower':'attic')
      cuts.push(o)
    }
  }
  const f=shifted(west,r,0)
  const gate={x:r,y:.629,w:2.149,h:3.61}
  const fan={x:r,y:4.689,w:2.171,h:1.089}
  pierced(body.get('render'),west,width,lime,eaves,[...cuts,gate,fan])
  recess(body.stone,west,gate,ash,.203)
  body.wood.box(oak,f,0,2.424,-.202,gate.w,gate.h,.06)
  lunette(work,west,fan,91,lime)
  for(const s of sides){
    body.stone.box(pale,f,s*1.526,3.488,.179,.541,5.935,.586)
    body.stone.box(sandstone,f,s*1.526,.94,.181,.729,.574,.729)
    body.stone.box(sandstone,f,s*1.526,6.174,.165,.821,.35,.74)
  }
  body.stone.box(pale,f,0,6.616,.163,4.263,.791,.838)
  pediment(work,shifted(f,0,.591),0,7.013,5.434,1.395,.751,band)
  for(const f of [east,west]){
    plinth(work,f,width)
    belt(work,f,width)
    entablature(work,f,width,eaves,pale)
  }
  stairs(work)
  entrance(work)
  porchRoof(work)
}

export function buildChapel(parent:Group){
  const work={body:new Work(),trim:new Work()}
  flank(work,true)
  flank(work,false)
  ends(work)
  roof(work)
  overheadGate(rectangle(c-6.64,c+6.64,face,porch+1.12),10.067)
  work.body.finish(parent,'Christiansborg Slotskirke',centre,676)
  work.trim.finish(parent,'Portico and cornices',centre,151)
  finishStone(work)
}

import type {Front} from './designs'
import {lights,windowWidth} from './facade'
import {nextSeed,type Batch,type P} from './geometry'
import {course,raised} from './moulding'
import {opened} from './windows'

// A return gets a new seed for its window openings. Keep the principal
// frontage's finish by using the base level shared by both elevations.
function sample({base}:Front){
  return nextSeed(Math.floor(base*1e7))
}

export function empireBrick(front:Front){
  if(front.address||front.survey||front.madeByHand||front.kind===4||front.floors<3)return
  const n=sample(front)
  const rebuilt=/^(Nørre|Klædeboe):/.test(front.key)
  if(n%100>=(rebuilt?31:front.kind===2?13:4))return
  return [0xa8604b,0x985444,0xa25943,0xaf7056][n>>>30]
}

export function streetWash(front:Front){
  if(front.address||front.survey||front.madeByHand||front.kind===4)return
  // The rendered base in the brick shader is warm grey.
  if(empireBrick(front)!==undefined)return 0xb7ac9f
  const n=sample(front)
  if((n>>>8)%100>=(front.kind===3?49:28))return
  const pigments=front.kind===3?[0xa7967e,0xb99d73,0x9f9482,0xc3b497]:
    [0xba844e,0xc4b296,0xa27757,0xb79b7c]
  return pigments[n>>>30]
}

// Harsdorff's segmental pediment over a principal window. A solid
// tympanum in the shade, a raking hollow and a projecting stone drip.
function pediment(stone:Batch,{face,edge}:Front,x:number,head:number,half:number){
  const {pos}=face
  const spring=head+.185,span=half+.171
  const foot=(t:number)=>pos(x+span*t,spring,.079)
  const p=(t:number,h:number,n:number)=>pos(x+span*t,spring+.288*(1-t*t)+h,n)
  for(let i=-4;i<4;i++){
    const a=i/4,b=(i+1)/4
    if(i>-4)stone.tri(edge,foot(a),p(a,0,.079),p(b,0,.079))
    if(i<3)stone.tri(edge,foot(a),p(b,0,.079),foot(b))
    stone.quad(0xa58d70,p(a,0,.079),p(a,.037,.239),p(b,.037,.239),p(b,0,.079))
    stone.quad(edge,p(a,.037,.239),p(a,.121,.239),p(b,.121,.239),p(b,.037,.239))
    stone.quad(edge,p(a,.121,.239),p(a,.137,-.022),p(b,.137,-.022),p(b,.121,.239))
  }
  for(const s of [-1,1]){
    stone.quad(edge,p(s,0,-.022),p(s,.037,.239),p(s,.121,.239),p(s,.137,-.022))
  }
}

function frameWindow(stone:Batch,front:Front,x:number,curved:boolean){
  const {face,base,h,floors,kind,bw,edge}=front
  const {y,head}=lights(base,(h-base)/floors,1,floors)
  const half=windowWidth(bw)
  if(kind!==3){
    for(const s of [-1,1])
      stone.box(edge,face,x+s*(half+.071),(head+y)*.5,.034,.142,head-y+.109,.151)
    stone.box(edge,face,x,head+.062,.059,half*2+.284,.132,.159)
  }
  // The head and sill project beyond the architrave already in detail.ts.
  stone.box(edge,face,x,head+.158,.103,half*2+.395,.092,.271)
  stone.box(edge,face,x,y-.097,.097,half*2+.326,.113,.238)
  if(curved)pediment(stone,front,x,head,half)
  for(const s of [-1,1]){
    const u=x+s*(half-.048)
    const toe=(t:number)=>face.pos(u+t*.091,y-.379,-.017)
    const lip=(t:number,n=.192)=>face.pos(u+t*.091,y-.151,n)
    stone.quad(edge,toe(-1),lip(-1),lip(1),toe(1))
    for(const t of [-1,1])stone.tri(edge,toe(t),lip(t),lip(t,-.017))
  }
}

// Exposed end anchors from the floor joists on older plaster and brick.
function anchors(wood:Batch,{face,bw,bays}:Front,y:number){
  const {pos}=face
  for(let i=1;i<bays;i++){
    const u=i*bw
    const p=(x:number,h:number,n:number)=>pos(u+x,y+h,n)
    wood.quad(0x41382f,p(-.022,-.272,.031),p(-.022,.272,.031),p(.022,.272,.031),p(.022,-.272,.031))
    wood.quad(0x554539,p(-.081,0,.041),p(0,.083,.041),p(.081,0,.041),p(0,-.083,.041))
    for(const s of [-1,1]){
      const x=s*.022,v=s*.279
      wood.quad(0x352e29,p(x,-.272,-.021),p(x,.272,-.021),p(x,.272,.031),p(x,-.272,.031))
      wood.quad(0x453731,p(-.048,v-.024,.039),p(-.048,v+.024,.039),p(.048,v+.024,.039),p(.048,v-.024,.039))
    }
  }
}

// Løbende hund, a stucco wave. Sweep a triangular bead along the scroll
// and mirror the row at the centre, as on Kronprinsensgade 12.
const curl:P[]=[
  [-.75,.34],[-.54,.17],[-.396,-.112],[-.249,-.292],[-.03,-.369],
  [.18,-.324],[.313,-.163],[.305,.047],[.163,.185],[-.006,.193],
  [-.124,.083],[-.105,-.052],[.012,-.103],[.093,-.061],
]

function wave(stone:Batch,{w,face,bw,bays,base,h,floors}:Front){
  const pitch=(h-base)/floors
  const y=(lights(base,pitch,1,floors).head+lights(base,pitch,2,floors).y)*.5+.054
  const r=bw*(bays%2?1:.5)+windowWidth(bw)
  const count=Math.round(r/.608),step=(r-.073)/(count+.19)
  raised(stone,0xd1bc9e,face,w*.5,y,-.021,r*2,.634,.064,.03)
  for(const s of [-1,1])for(let i=0;i<count;i++){
    const section=(j:number)=>{
      const [x,v]=curl[j],a=curl[Math.max(j-1,0)],b=curl[Math.min(j+1,curl.length-1)]
      const dx=b[0]-a[0],dy=b[1]-a[1]
      const t=.047/Math.hypot(dx,dy),u=w*.5+s*step*(.75+i+x)
      return [-1,0,1].map(k=>face.pos(u+s*k*t*dy,y+.595*v-k*t*dx,k===0?.104:.038))
    }
    let l=section(0)
    for(let j=1;j<curl.length;j++){
      const m=section(j)
      for(let k=0;k<2;k++)stone.quad(0xeee0bf,l[k],l[k+1],m[k+1],m[k])
      l=m
    }
  }
}

// Closed paired loading shutters on selected service houses. Leave the
// existing open casements alone, including any in this stack.
function shutters(wood:Batch,front:Front,n:number){
  const {face,bw,bays,seed,floors,h,base}=front
  const i=Math.floor((bays-1)/2),u=bw*(i+.5),half=windowWidth(bw)
  const paint=[0x783c2d,0x41493e,0x934630,0x544336][n>>>30]
  for(let j=1;j<floors;j++){
    if(front.entry&&opened(seed,i,j))continue
    const {y,head}=lights(base,(h-base)/floors,j,floors)
    wood.box(0x2a2119,face,u,(y+head)/2,.022,2*half+.042,head-y,.096)
    for(let k=-4;k<4;k++){
      const x=u+(k+.5)*half/4
      const p=(s:number,v:number)=>face.pos(x+s*(half*.125-.006),v,.083)
      wood.quad(paint,p(-1,y),p(-1,head),p(1,head),p(1,y))
    }
    for(const s of [-1,1])for(const v of [y+.253,head-.241]){
      const heel=u+s*(half+.071),tip=u+s*.187
      wood.quad(0x292a24,face.pos(heel,v-.047,.101),face.pos(heel,v+.047,.101),
        face.pos(tip,v+.023,.101),face.pos(tip,v-.023,.101))
    }
  }
}

export function streetOrders(stone:Batch,wood:Batch,front:Front,primary:boolean){
  const {w,bays,bw,base,y,h,face,edge,kind,floors,portico}=front
  if(front.madeByHand||floors<2||bw<1.88)return
  const n=sample(front)
  if(kind===4){
    if(primary&&bays>1)shutters(wood,front,n)
    if(floors>=3)anchors(wood,front,h-(h-base)/floors)
    return
  }
  const brick=empireBrick(front)!==undefined
  const sill=lights(base,(h-base)/floors,1,floors).y
  if(brick){
    if(n%4!==1)course(stone,edge,face,0,w,sill,[
      [-.216,-.021],[-.182,.084],[-.149,.104],[-.11,.185],[-.034,.185],[-.008,-.017]
    ])
    return
  }
  if(!primary&&bays===1&&w>=2.18){
    frameWindow(stone,front,w*.5,floors>=3)
    const belt=base+y+.116,height=sill-.172-belt
    raised(stone,edge,face,w*.5,belt+height*.5,-.02,windowWidth(bw)*2-.07,height,.092,.043)
    return
  }
  const scroll=primary&&floors>=3&&!portico&&bays>=4&&bays<=7&&
    (front.key==='Købmager:35'||front.key==='Øster:162'||kind===3&&n%17===2)
  if(scroll)wave(stone,front)
  else if(kind===3&&floors>=3&&bw>=2.24&&!portico&&primary&&bays>=4&&bays<=8&&n%4!==0){
    for(const x of [bw*.5,w-bw*.5])frameWindow(stone,front,x,n%2===0)
  }else if(kind===2&&bays>=3&&!portico&&n%4!==0&&n%3!==0){
    const level=floors===2?h-.725:base+(h-base)*2/floors
    anchors(wood,front,level)
  }
  if(floors===2&&streetWash(front)!==undefined)
    course(stone,edge,face,0,w,base+y,[[-.117,-.019],[-.067,.122],[-.016,.156],[.064,.156],[.073,-.019]])
}

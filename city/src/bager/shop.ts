import type {Group} from 'three'
import {Work,arch,archFace,bead,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {along} from '../geometry'
import {panelling,room,storefront} from '../openShop'
import {faber} from '../shopfront'
import {counter,partition,rack,hearth,windowShelf} from './plan'
import {oven} from './oven'

const {f,w,pt,ceiling,floor,depth,thickness}=faber
const {pos}=f
const oak=0xa77849,walnut=0x613f29,sage=0x86998a,baltic=0x435f53,ivory=0xeeddb7
const jamb=5.28,post=6.869
const hatch={l:rack.l+.046,r:jamb-.046,sill:1.54,head:3.296}
export const shelves={low:hatch.sill,middle:1.949,high:2.398,top:2.906}
export const displayHeight=1.79

function archway(work:Work){
  const n=partition,x=hearth.x,d=.266
  const rx=1.177,ry=.77,h=floor+2.185
  const at=archFace(f,x,h,rx,ry),lime=work.get('whitewash')
  // The next bay is a hatch onto the kneading bench. The sill stays
  // level with the stock shelves so a whole board can slide through.
  for(const [l,r,a,b] of [[.12,x-rx,floor,ceiling],[x+rx,hatch.l,floor,ceiling],
    [hatch.l,hatch.r,floor,hatch.sill-.031],[hatch.l,hatch.r,hatch.head,ceiling],
    [hatch.r,w-.12,floor,ceiling]])
    lime.box(0xf5ddb7,f,(l+r)/2,(b+a)/2,n,r-l,b-a,d)
  // Carry plaster to the arch on both sides, leaving an open sight line
  // from the street steps through the shop to the centre of the hearth.
  for(let i=0;i<24;i++){
    const a=i/24*Math.PI,b=(i+1)/24*Math.PI
    for(const s of sides){
      const offset=n+s*d/2
      lime.quad(0xf0e3c2,at(a,0,offset),at(b,0,offset),pos(x+rx*Math.cos(b),ceiling,offset),pos(x+rx*Math.cos(a),ceiling,offset))
    }
    lime.quad(0xdac6a0,at(a,0,n-d/2),at(a,0,n+d/2),at(b,0,n+d/2),at(b,0,n-d/2))
  }
  for(const side of sides){
    const u=x+side*(rx+.074)
    work.wood.box(sage,f,u,(h+floor)/2,n,.157,h-floor,d+.146)
    work.wood.box(baltic,f,u,h-.04,n,.217,.092,d+.206)
    work.wood.box(baltic,f,u,floor+.112,n,.2,.224,d+.177)
  }
  arch(work.wood,sage,at,0,.135,n+d/2,.055,13,1)
  arch(work.wood,baltic,at,.117,.037,n+d/2,.073,13,1)
  bead(work.wood,0xb7b598,at,.015,n+d/2+.055,.017,28)
  for(const u of [.292,w-.292]){
    for(const m of [-1.257,-3.912,partition,-7.856]){
      work.wood.box(walnut,f,u,ceiling-.273,m,.132,.467,.182)
    }
  }
  for(let i=0;i<7;i++){
    const m=-.614-i*1.215
    work.wood.box(i%3?0x876241:0x725135,f,w/2,ceiling-.097,m,w-.241,.221,.173)
    for(const side of sides){
      const u=w/2+side*(w/2-.397)
      work.wood.box(walnut,f,u,ceiling-.225,m,.416,.117,.218)
      work.wood.box(0x765034,f,u-.057*side,ceiling-.188,m,.479,.054,.236)
    }
  }
}

function counterwork(work:Work){
  const {wood,iron}=work
  const {l,r,n,depth:d,top}=counter,span=r-l
  const front=n+d*.5
  const centre=(l+r)/2
  wood.box(0x53432c,f,centre,(top+floor)/2,n,span-.086,top-floor-.058,d-.092)
  const panel=(a:number,b:number)=>{
    const x=(a+b)*.5
    raised(wood,0x806248,f,x,floor+.418,front-.05,b-a-.035,.576,.068,.018)
    raised(wood,0xb3875c,f,x,floor+.418,front+.011,b-a-.087,.515,.026,.014)
    raised(wood,0x765537,f,x,floor+.418,front+.035,b-a-.113,.494,.015,.006)
    raised(wood,0x90623a,f,x,floor+.418,front+.045,b-a-.184,.436,.027,.02)
  }
  for(let i=0;i<7;i++)panel(l+i*span/7,l+(i+1)*span/7)
  for(let i=0;i<3;i++){
    wood.box([0xb48659,0xc49262,0xc89b6a][i],f,centre,top-.038,n+(i-1)*d/3,span+.106,.076,d/3-.002)
  }
  course(wood,0xba8d5d,f,l-.053,r+.053,top,[[-.076,front-.002],[-.061,front+.012],[-.018,front+.012],[-.003,front+.006],[0,front-.001]])
  course(wood,oak,f,l-.033,r+.033,top,[[-.183,front-.056],[-.148,front+.011],[-.128,front+.011],[-.075,front+.044],[-.067,front+.044],[-.067,front-.066]])
  wood.box(walnut,f,centre,floor+.062,front,span,.124,.156)
  wood.box(0x4c311f,f,l+.039,floor+.407,n,.092,.82,d)
  for(const i of [0,2,4,6,7]){
    const x=l+span*i/7
    wood.box(0x6a462c,f,x,floor+.4,front+.032,.076,.78,.073)
    iron.box(0x92612f,f,x,floor+.737,front+.067,.052,.04,.019)
  }
}

function servingHatch({wood}:Work){
  const {l,r,sill,head}=hatch
  const x=(l+r)/2,w=r-l,front=rack.front+.053,back=partition-.167
  const spring=2.848,archTop=archFace(f,x,spring,w*.5,.319)
  for(const u of [l,r]){
    wood.box(0x9d8760,f,u,(spring+sill)/2,(front+back)/2,.048,spring-sill,front-back)
    wood.box(baltic,f,u,spring-.028,front,.159,.079,.133)
    wood.box(sage,f,u,(spring+sill)/2,back,.142,spring-sill,.058)
  }
  for(let i=0;i<24;i++){
    const a=i*Math.PI/24,b=(i+1)*Math.PI/24
    for(const n of [back,front]){
      wood.quad(baltic,archTop(a,0,n),archTop(b,0,n),pos(x+w/2*Math.cos(b),head,n),pos(x+w/2*Math.cos(a),head,n))
    }
    wood.quad(0xb39465,archTop(a,0,back),archTop(b,0,back),archTop(b,0,front),archTop(a,0,front))
  }
  arch(wood,sage,archTop,-.014,.102,front,.034,11,1)
  bead(wood,0xe3c781,archTop,.014,front+.034,.014)
  bead(wood,sage,archTop,0,back-.032,.032)
  wood.box(0xc3966a,f,x,sill-.034,(front+back)/2,w,.068,front-back+.13)
  wood.box(walnut,f,x,sill-.082,back,w+.189,.065,.09)
}

function cupboards(work:Work){
  const {wood,iron}=work,{l,r,front}=rack
  const span=r-l,centre=(l+r)/2,ends=[l,jamb,post,r]
  servingHatch(work)
  wood.box(baltic,f,centre,floor+.47,front-.196,span,.94,.356)
  for(const [i,x] of ends.entries()){
    wood.box(walnut,f,x,2.03,front-.156,.093,2.901,.412)
    wood.box(sage,f,x,2.005,front+.043,.123,2.828,.067)
    wood.box(0x607a69,f,x,2.394,front+.079,.047,1.544,.012)
    for(const h of [1.451,3.229,3.286])
      wood.box(h===3.286?sage:baltic,f,x,h,front+.069,.167,.072,.097)
    if(i===ends.length-1)break
    const width=ends[i+1]-x,u=x+width/2
    for(const a of [.25,.75]){
      const leaf=x+width*a
      raised(wood,sage,f,leaf,1.037,front-.033,width/2-.116,.754,.06,.02)
      iron.post(0xd1a045,pt(leaf,front+.057),1.283,1.321,.026)
    }
    if(!i)continue
    wood.box(0x493721,f,u,2.413,partition+.147,width,1.817,.044)
    for(let j=0;j<9;j++){
      const tone=i===1?(j%3?0x547269:0x627c70):(j%3?0x865c39:0x916a45)
      wood.box(tone,f,x+width*(j+.5)/9,2.413,partition+.193,width/9-.005,1.817,.051)
    }
    for(const h of Object.values(shelves)){
      if(i===1&&h===shelves.high)continue
      wood.box(oak,f,u,h-.022,front-.149,width-.078,.044,.38)
      wood.box(walnut,f,u,h-.032,front+.038,width-.086,.058,.044)
      wood.box(0xc48e51,f,u,h-.012,front+.061,width-.112,.016,.009)
    }
  }
  wood.box(baltic,f,centre,3.347,front-.111,span+.169,.164,.551)
  wood.box(0xc6a263,f,centre,3.306,front+.169,span+.172,.013,.018)
  course(wood,sage,f,l-.211,r+.211,3.524,[[-.164,front+.105],[-.148,front+.183],[-.113,front+.172],[-.06,front+.221],[-.021,front+.203],[0,front+.248],[.031,front+.25],[.031,front-.292]])
  for(const u of windowShelf){
    wood.box(0x695038,f,u,floor+.528,-.407,1.591,1.046,.23)
    for(const h of u===windowShelf[0]?[displayHeight]:[displayHeight,displayHeight+.442]){
      wood.box(oak,f,u,h-.023,-.113,1.421,.046,.733)
      wood.box(walnut,f,u,h-.011,.237,1.408,.049,.033)
      for(const side of sides){
        const x=u+side*.658
        rod(wood,oak,pos(x,h-.32,-.311),pos(x,h-.041,.071),.026)
      }
    }
    wood.box(baltic,f,u,1.126,-.486,1.626,.944,.099)
    const inside=along(pt(u,-.542),pt(u-1,-.542))
    for(const i of [-1,1])raised(wood,sage,inside,.393*i,1.118,0,.704,.726,.052,.014)
  }
}

export function bakeryRoom(group:Group){
  const body=new Work()
  room(body,faber,0xffefd7,0xf5d2ab)
  storefront(body,faber,0x415039,ivory,[1,2])
  const l=thickness,r=w-l
  panelling(body,pt(l,-.366),pt(l,partition),floor,1.037,sage,baltic)
  panelling(body,pt(r,partition),pt(r,-.366),floor,1.037,sage,baltic)
  panelling(body,pt(r,-depth),pt(r,-5.117),floor,.931,oak,walnut)
  archway(body)
  counterwork(body)
  cupboards(body)
  oven(body)
  body.finish(group,'Fabers Brødbageri',faber.centre,96)
}

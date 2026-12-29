import {roofline} from './attics'
import type {Front} from './designs'
import {lights,windowWidth} from './facade'
import {along,dist,type Batch,type Frame} from './geometry'
import {course,rod} from './moulding'
import {numberedHouses} from './properties'
import {squareOpening} from './upperBays'
import {windowRecess} from './windowRecess'
import {fanlight,glass,opened} from './windows'

// Under the fixed top lights the two sashes turn independently. The
// ordinary single open leaf, where present, belongs to detail.ts.
export function openPair(wood:Batch,panes:Batch,front:Front,bay:number,floor:number,left=2.09,right=1.31){
  const {face,bw,base,h,floors,sash,seed}=front
  if(front.entry&&opened(seed,bay,floor))return
  const {y,head}=lights(base,(h-base)/floors,floor,floors)
  const x=(bay+.5)*bw,half=windowWidth(bw)
  const low=y+.052,rail=y+.632*(head-y),height=rail-low,p=face.pos
  const room=front.entry&&squareOpening(seed,bay,floor)
  const small=room&&seed%5===3
  if(room){
    // Glaze just the top lights. The transom and the two stiles carry
    // on across the opening, with a solid board at elbow height.
    const n=-.089
    glass(panes,sash,seed*43+bay*7+floor,p(x-half,rail,n),p(x-half,head,n),p(x+half,head,n),p(x+half,rail,n),fanlight)
    for(const s of [-1,1])wood.box(sash,face,x+s*(half-.033),(head+y)/2,n,.066,head-y,.169)
    wood.box(sash,face,x,(head+y)/2,n,.067,head-y,.113)
    wood.box(sash,face,x,y+.026,-.149,2*half,.052,.552)
    wood.box(sash,face,x,rail+.042,n,2*half,.084,.173)
    wood.box(sash,face,x,head-.034,n,2*half,.068,.134)
    if(small)wood.box(sash,face,x,(rail+head)/2,n,2*half,.027,.049)
  }
  for(const s of [-1,1]){
    const angle=s<0?left:right
    const hinge=x+s*(half-.071),width=half-.092
    const edge=x+s*.031,side=x+s*(half-.041)
    // The opening eclipses the reflection on the closed pane behind it.
    if(!room)wood.quad(0x261d17,p(edge,low,-.117),p(edge,rail,-.117),p(side,rail,-.117),p(side,low,-.117))
    // Swing clear of the deep outer moulding on projecting pintles.
    const pivot=room&&angle>Math.PI/2?.038:-.04
    if(pivot>0)for(const v of [low+.137,rail-.151])wood.box(0x754f34,face,hinge,v,.013,.043,.115,.076)
    const leaf=along(face.point(hinge,pivot),face.point(hinge-s*Math.cos(angle),Math.sin(angle)+pivot))
    const q=leaf.pos
    const a=s*Math.cos(angle)>0?width:0,b=width-a
    glass(panes,sash,seed*43+bay*7+floor+s,q(a,low,0),q(a,rail,0),q(b,rail,0),q(b,low,0),fanlight)
    for(const u of [0,width])wood.box(sash,leaf,u,low+height*.5,0,.056,height,.068)
    for(const t of small?[0,1/3,2/3,1]:[0,.5,1])wood.box(sash,leaf,width*.5,low+t*height,0,width+.046,t>0&&t<1?.028:.061,.063)
    rod(wood,0x514330,p(hinge-s*.175,y+.027,.045),q(width*.787,low,0),.012,4)
  }
}

// A roll of linen inside the frame leaves the meeting rails in the light.
export function shade(linen:Batch,wood:Batch,front:Front,bay:number,floor:number,drop:number){
  const {face,bw,base,h,floors,sash,seed}=front
  const {y,head}=lights(base,(h-base)/floors,floor,floors)
  const x=(bay+.5)*bw,half=windowWidth(bw)-.042
  const low=head-(head-y)*drop,top=head-.043,n=-.121-.002*(seed%9)
  const point=(i:number,v:number)=>face.pos(x+half*(i/6-1),v,n+.012*Math.sin(2.66*i))
  for(let i=0;i<12;i++){
    linen.quad(0xe3d3b3,point(i,low),point(i,top),point(i+1,top),point(i+1,low),.12,top-low)
  }
  wood.box(0xa58b68,face,x,low,n+.011,2*half,.036,.023)
  wood.box(sash,face,x,(y+head)*.5,n+.056,.068,head-y,.043)
  for(const t of seed%5===3?[.226,.441,.658,.82]:[.342,.658]){
    wood.box(sash,face,x,y+(head-y)*t,n+.066,2*half,t===.658?.077:.025,.038)
  }
}

// Leave the long shadow below the eaves clear of the loft windows. On
// the corners, mitre each moulding to the actual bend in the street.
export function cornice(stone:Batch,wood:Batch,front:Front){
  const {face,h,edge,w,gable,address,ends,lane}=front
  const white=address?.lot===119
  const loft=gable?roofline(front).windows[0]:undefined
  const reach=white?.659:address?.lot===114?.589:lane?.443:loft?.557:.523
  function run(f:Frame,a:number,b:number,left=0,right=0){
    if(b-a<.08)return
    const mitre={...f,pos:(x:number,y:number,n:number)=>f.pos(x+n*(x===a?-left:right),y,n)}
    course(stone,edge,mitre,a,b,h,[[-.507,-.014],[-.469,.108],[-.441,.143],[-.397,.144],[-.376,.116]])
    course(stone,white?0x695a4a:0x81694e,mitre,a,b,h,[[-.38,.096],[-.347,.151],
      [-.255,.204],[-.212,reach-.088],[-.194,reach-.071]])
    course(stone,edge,mitre,a,b,h,[[-.209,reach-.109],[-.19,reach-.063],[-.157,reach-.061],
      [-.114,reach-.036],[-.103,reach-.01],[-.039,reach-.01],[-.036,.281]])
    course(wood,0x4a4037,mitre,a,b,h,[[-.044,.275],[-.035,reach],[.058,reach],[.111,.119]])
    if(white){
      const count=Math.round((b-a)/.412)
      for(let i=0;i<count;i++){
        const x=a+(i+.5)*(b-a)/count
        stone.box(edge,f,x,h-.299,.293,.177,.176,.409)
        stone.box(0xd0b992,f,x,h-.226,.318,.226,.069,.439)
      }
    }
  }
  if(loft){
    run(face,0,loft.x-loft.half)
    run(face,loft.x+loft.half,w)
  }else if(address?.roof==='hip'){
    const p=numberedHouses[front.seed][1]
    const turn=(f:Frame,g:Frame)=>(f.dx*g.dz-f.dz*g.dx)/(1+f.dx*g.dx+f.dz*g.dz)
    let left=0
    for(const i of ends){
      const a=p[i],b=p[(i+1)%p.length],f=along(a,b)
      const right=turn(f,along(b,p[(i+2)%p.length]))
      run(f,0,dist(a,b),left,right)
      left=right
    }
    run(face,0,w,left)
  }else run(face,0,w)
}

// A raised party wall follows the skewed lot edge up to the ridge.
// The two corners at Wahl's are 14 cm apart in the model. Close the seam
// with the end of the white wall, recessed behind the rainwater pipe.
function partyWall(stone:Batch,{seed,w,h,high,rise,face,color,address}:Front){
  const [,b,c]=numberedHouses[seed][1]
  const dx=c[0]-b[0],dz=c[1]-b[1]
  const drift=(dx*face.dx+dz*face.dz)/(dz*face.dx-dx*face.dz)
  const white=address?.lot===119
  const at=(d:number,s:number,y:number)=>face.pos(w+d*drift+s,h+rise*d/high+y,-d)
  const r=white?.214:.109
  if(white){
    stone.box(color,face,w+.068,h*.5,-.102,.304,h,.164)
    stone.tri(color,at(0,r,0),at(high,r,0),at(high,r,-rise))
  }
  const run=(c:number,l:number,a:number,r:number,b:number)=>{
    stone.quad(c,at(0,l,a),at(high,l,a),at(high,r,b),at(0,r,b))
  }
  run(0xb9a682,-.138,-.049,-.138,.19)
  run(0xdac5a0,-.161,.19,r+.018,.19)
  run(0x877059,r,.19,r,-.042)
  stone.quad(0xbba683,at(0,-.14,-.024),at(0,-.14,.19),at(0,r,.19),at(0,r,-.024))
}

// The gabled middle four bays of Wahl's house stand between shallow
// plaster strips. End them above the projecting shop windows.
function bookshop(stone:Batch,front:Front){
  const {face,h,bw,base,y,color,edge}=front
  const bottom=base+y+.096
  for(const x of [bw*2,bw*6]){
    stone.box(color,face,x,(bottom+h)*.5,.041,.278,h-bottom,.158)
    course(stone,edge,face,x-.192,x+.192,bottom,[[-.021,0],[0,.204],[.126,.204],[.224,.117]])
    course(stone,edge,face,x-.214,x+.214,h,[[-.396,.118],[-.35,.167],[-.249,.199],[-.191,.263],[-.09,.263],[-.077,0]])
  }
}

// Faber's 1840 plate supplies the plain five-bay end house and the
// light blind among its dark windows. The open pairs are staged.
export function pladsFront(stone:Batch,wood:Batch,linen:Batch,panes:Batch,front:Front){
  const {address,bays}=front
  if(address?.lot===112&&bays!==7)return
  cornice(stone,wood,front)
  if(address?.roof==='hip')partyWall(stone,front)
  for(let i=0;i<bays;i++)for(let j=1;j<front.floors;j++){
    if(squareOpening(front.seed,i,j))windowRecess(stone,wood,linen,front,i,j)
  }
  switch(address?.lot){
    case 112:
      openPair(wood,panes,front,1,2)
      openPair(wood,panes,front,5,1,1.22,2.18)
      shade(linen,wood,front,4,2,.81)
      break
    case 113:
      openPair(wood,panes,front,6,1,1.86,1.07)
      shade(linen,wood,front,0,1,.57)
      break
    case 114:
      openPair(wood,panes,front,1,1)
      openPair(wood,panes,front,2,1,1.32,2.18)
      shade(linen,wood,front,5,2,.74)
      break
    case 118:
      bookshop(stone,front)
      openPair(wood,panes,front,1,2,1.67,1.07)
      openPair(wood,panes,front,4,1,1.17,1.98)
      break
    case 119:
      if(address.roof!=='hip')return
      openPair(wood,panes,front,3,2)
      openPair(wood,panes,front,0,1,1.05,1.84)
      shade(linen,wood,front,2,2,.983)
      shade(linen,wood,front,1,1,.62)
      break
  }
}

import {roofline} from './attics'
import type {Front} from './designs'
import {lights,windowWidth} from './facade'
import {along,type Batch} from './geometry'
import {course,raised} from './moulding'
import {openPair,shade} from './pladsFront'
import {blind} from './shop'

// The backs of the small gathered curtains sit between the glass and the
// meeting rails. Draw the thin glazing bar over the cloth at its true height.
function curtain(linen:Batch,wood:Batch,front:Front,bay:number,floor:number,drop:number,hem:number){
  const {face,bw,base,h,floors,seed,sash}=front
  const {y,head}=lights(base,(h-base)/floors,floor,floors)
  const half=windowWidth(bw)-.043,x=bw*(bay+.5),n=-.122-.002*(seed%9)
  const top=y+drop*(head-y)
  const point=(i:number,v:number,t:number)=>{
    const a=i/16,u=x+(2*a-1)*half
    return face.pos(u,v-.03*t*Math.sin(Math.PI*a),n+.011*Math.sin(i*2.39+bay))
  }
  for(let i=0;i<16;i++){
    const a=point(i,y+.05,0),b=point(i,top-.026,1),c=point(i+1,top-.026,1),d=point(i+1,y+.05,0)
    linen.quad(0xe6d6b3,a,b,c,d,.067,top-y)
    linen.quad(hem,b,point(i,top,1),point(i+1,top,1),c,.067,.024)
  }
  for(const t of seed%5===3?[.226,.441]:[.342])wood.box(sash,face,x,y+t*(head-y),n+.029,2*half,.028,.022)
}

// A plaster or painted timber surround. A darker arris inside the jamb
// leads back to the existing cut in the wall.
function casing(b:Batch,front:Front,bay:number,floor:number,paint:number){
  const {face,bw,base,h,floors}=front
  const {y,head}=lights(base,(h-base)/floors,floor,floors)
  const half=windowWidth(bw),x=bw*(bay+.5)
  for(const s of [-1,1]){
    b.box(paint,face,x+s*(half+.042),(y+head)/2,.019,.086,head-y,.082)
    b.box(paint,face,x+s*(half+.082),(y+head)/2,.046,.032,head-y+.026,.083)
  }
  const span=half+.119
  course(b,paint,face,x-span,x+span,head,[
    [0,-.021],[0,.077],[.075,.078],[.09,.127],[.119,.142],[.151,.185],[.185,.186],[.193,-.014]
  ])
  b.box(paint,face,x,y-.096,.057,2*span,.09,.221)
}

// There is not room between these windows to lay the shutters flat
// against the wall. Hang each pair from pintles at the outer reveal.
function shutters(wood:Batch,front:Front,bay:number,a:number,b:number){
  const {face,bw,h,base,floors}=front
  const {y,head}=lights(base,(h-base)/floors,2,floors)
  const half=windowWidth(bw),x=bw*(bay+.5),height=head-y-.033
  for(const side of [-1,1]){
    const angle=side<0?a:b
    const u=x+side*(half+.006),dx=-side*Math.cos(angle)
    const leaf=along(face.point(u,.062),face.point(u+dx,.062+Math.sin(angle)))
    const width=half+.003,centre=(y+head)*.5
    wood.box(0x415345,leaf,width*.5,centre,0,width,height,.048)
    for(const s of [-1,1]){
      raised(wood,0x61715a,leaf,width*.5,centre+s*height*.228,.019,width-.115,height*.403,.034,.013)
      const level=centre+s*height*.363
      wood.box(0x393a2d,leaf,width*.329,level,-.031,width*.678,.048,.025)
      wood.post(0x41392e,leaf.point(.003,-.012),level-.063,level+.066,.024)
      wood.box(0x41392e,face,u+side*.022,level,.026,.097,.043,.115)
    }
  }
}

// The 1759 opening at No. 110 has a compressed arch and a central stone.
// Stop short of the house number. The light casing on No. 111 has a flat
// head, with a much deeper hood above the existing fanlight.
function portal(stone:Batch,front:Front){
  const {entry,face,edge}=front
  if(!entry)return
  const {x,half,width,top,bottom,rise}=entry
  const spring=top-rise
  for(const s of [-1,1]){
    const u=x+s*(width-.029)
    stone.box(edge,face,u,(spring+bottom)/2,.087,.07,spring-bottom,.136)
    if(!rise)continue
    const mid=x+s*(half+width)*.5
    course(stone,edge,face,mid-.121,mid+.121,spring,[[-.072,.096],[-.045,.159],[.022,.19],[.04,.104]])
  }
  if(!rise){
    course(stone,edge,face,x-width-.027,x+width+.027,top,[
      [.149,.044],[.197,.242],[.237,.282],[.27,.303],[.303,.303],[.344,.131],[.354,-.018]
    ])
    return
  }
  const at=(i:number,r:number,n:number)=>face.pos(x+(half+r)*Math.cos(i*Math.PI/16),
    spring+(rise+r)*Math.sin(i*Math.PI/16),n)
  for(let i=0;i<16;i++){
    stone.quad(edge,at(i,.103,.096),at(i,.123,.143),at(i+1,.123,.143),at(i+1,.103,.096))
    stone.quad(edge,at(i,.123,.143),at(i,.178,.147),at(i+1,.178,.147),at(i+1,.123,.143))
    stone.quad(edge,at(i,.178,.147),at(i,.178,-.014),at(i+1,.178,-.014),at(i+1,.178,.147))
  }
  raised(stone,edge,face,x,top+.141,.077,.249,.318,.106,.019)
}

function gable(stone:Batch,wood:Batch,front:Front,lot:number){
  const {face,h,edge}=front
  const {eave,n,x,half}=roofline(front).windows[0]
  // The raking chalkstone cornice at 110 returns over each outside bay.
  const length=lot===110?1.288:.796
  for(const l of [x-half,x+half-length]){
    course(stone,edge,face,l,l+length,eave,[
      [-.432,n-.02],[-.379,n+.107],[-.299,n+.143],[-.208,n+.147],[-.148,n+.218],
      [-.119,n+.261],[-.064,n+.257],[-.049,n+.322],[.038,n+.322],[.063,n-.018]
    ])
  }
  if(lot===110)return
  for(const s of [-1,1]){
    const u=x+s*(half-.506),v=h+1.177
    wood.box(0x3d342a,face,u,v,n+.026,.367,.523,.065)
    wood.box(0x191913,face,u,v,n+.063,.303,.453,.021)
    if(lot===111){
      wood.box(edge,face,u,v,n+.079,.039,.461,.031)
      wood.box(edge,face,u,v,n+.079,.329,.037,.031)
    }
  }
  if(lot!==107)return
  // The broad shutter is an interpretation of the blocked arched loft
  // opening between the two side vents on the 1779 addition.
  const tip=(i:number,d:number,z:number)=>face.pos(x+.51*(i/4-1),h+1.94-.245*(i/4-1)**2+d,n+z)
  for(let i=0;i<8;i++){
    const a=face.pos(x+.51*(i/4-1),h+.463,n+.037)
    const b=face.pos(x+.51*((i+1)/4-1),h+.463,n+.037)
    wood.quad(i%2?0x594b39:0x5c513e,a,tip(i,0,.037),tip(i+1,0,.037),b)
    stone.quad(edge,tip(i,0,.091),tip(i,.091,.073),tip(i+1,.091,.073),tip(i+1,0,.091))
    stone.quad(edge,tip(i,.091,.073),tip(i,.091,-.008),tip(i+1,.091,-.008),tip(i+1,.091,.073))
    stone.quad(0x786146,tip(i,0,.091),tip(i,0,.026),tip(i+1,0,.026),tip(i+1,0,.091))
  }
  for(const s of [-1,1]){
    wood.box(0x423626,face,x+s*.501,h+1.078,n+.062,.063,1.278,.081)
    for(const dy of [.672,1.492])wood.box(0x302a23,face,x+s*.333,h+dy,n+.093,.372,.059,.046)
  }
  stone.box(edge,face,x,h+.414,n+.086,1.205,.108,.248)
}

export function eastFront(stone:Batch,wood:Batch,linen:Batch,panes:Batch,front:Front,lot:number,primary:boolean){
  const {face,bw,w,h,base,floors,y,edge,sash,bays}=front
  const pitch=(h-base)/floors
  if(lot===106){
    // Continue the dressed lower storey around the clipped corner.
    course(stone,edge,face,0,w,base+y,[[-.224,-.016],[-.158,.156],[-.101,.21],[-.052,.216],[.038,.171],[.081,-.019]])
    if(!primary){
      if(bays===3&&face.dx>0){
        openPair(wood,panes,front,1,1,1.057,1.961)
        shade(linen,wood,front,0,2,.61)
      }
      return
    }
    for(let i=0;i<4;i++)casing(stone,front,i,0,0xdebea0)
    openPair(wood,panes,front,1,1,1.83,.98)
    openPair(wood,panes,front,2,1,1.17,2.06)
    shade(linen,wood,front,3,2,.85)
    curtain(linen,wood,front,2,0,.49,0x975434)
    curtain(linen,wood,front,3,0,.49,0x975434)
  }
  if(!primary)return
  if(lot===107||lot===110||lot===111)gable(stone,wood,front,lot)
  switch(lot){
    case 107:{
      const {head}=lights(base,pitch,1,floors)
      for(let i=0;i<bays;i++)casing(stone,front,i,1,0xdec29c)
      openPair(wood,panes,front,0,1,1.153,1.856)
      for(const i of [2,3])blind(linen,wood,face,(i+.5)*bw,windowWidth(bw)*2+.218,head+.169,i===2?1.13:1.474,front.seed+i)
      shade(linen,wood,front,2,3,.74)
      shade(linen,wood,front,1,3,.57)
      curtain(linen,wood,front,0,0,.55,0x983f2e)
      break
    }
    case 108:
      for(const j of [1,2]){
        const {head}=lights(base,pitch,j,floors)
        for(let i=0;i<bays;i++)stone.box(edge,face,(i+.5)*bw,head+.046,.039,2*windowWidth(bw)+.113,.092,.121)
      }
      shutters(wood,front,1,1.908,1.655)
      shutters(wood,front,2,.624,.289)
      shade(linen,wood,front,0,1,.75)
      casing(wood,front,3,0,0x4f634b)
      break
    case 109:
      course(stone,edge,face,0,w,h,[[-.456,-.019],[-.413,.141],[-.247,.182],[-.164,.266],[-.096,.277],[-.094,.324],[-.013,.346],[.016,.256]])
      course(stone,edge,face,0,w,base+y,[[-.201,-.017],[-.17,.142],[-.12,.148],[-.065,.211],[.064,.213],[.087,-.016]])
      openPair(wood,panes,front,1,1,1.821,1.26)
      shade(linen,wood,front,0,2,.8)
      for(const i of [1,2])curtain(linen,wood,front,i,0,.586,0x495d62)
      break
    case 110:
      portal(stone,front)
      openPair(wood,panes,front,2,2,1.078,1.923)
      shade(linen,wood,front,3,1,.64)
      for(const i of [0,1,2])curtain(linen,wood,front,i,0,.466,0xb99872)
      break
    case 111:
      portal(stone,front)
      openPair(wood,panes,front,1,1,1.238,2.047)
      for(let i=1;i<bays;i++){
        const {y,head}=lights(base,pitch,0,floors)
        const x=(i+.5)*bw
        for(const s of [-1,1])wood.box(sash,face,x+s*windowWidth(bw)*.5,(y+head)/2,-.102,.031,head-y,.027)
      }
      shade(linen,wood,front,3,2,.87)
      break
  }
}

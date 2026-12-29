import type {Front} from './designs'
import {lights,windowWidth} from './facade'
import {along,type Batch,type Frame,type P} from './geometry'
import {mansionFront} from './klareboderne'
import {kringleOutset} from './loevstraede'
import {course,raised,rod} from './moulding'
import {openPair} from './pladsFront'
import {blind} from './shop'

// Each pair folds twice to fit on the narrow pier between two windows.
// One leaf over the woodpile has been left swinging clear of its catch.
const fold:P=[.097,2.88]
function shutters(wood:Batch,front:Front,bay:number,paint:number,field:number,left=fold,right=fold){
  const {face,bw,base,h,floors}=front
  const {y,head}=lights(base,(h-base)/floors,0,floors)
  const x=bw*(bay+.5),half=windowWidth(bw)
  const width=half*.5,height=head-y-.069
  for(const s of [-1,1]){
    let u=x+s*(half+.019),n=.071
    wood.box(paint,face,u,(y+head)/2,.035,.075,head-y,.119)
    for(const angle of s<0?left:right){
      const a=face.point(u,n)
      const end=u+s*width*Math.cos(angle)
      n+=width*Math.sin(angle)
      const b=face.point(end,n)
      const leaf=end>u?along(a,b):along(b,a)
      wood.box(paint,leaf,width/2,(y+head)/2,0,width-.006,height,.047)
      for(const [from,to] of [[.055,.344],[.39,.945]]){
        const v=y+.035+height*(from+to)/2
        raised(wood,field,leaf,width/2,v,.019,width-.088,height*(to-from),.025,.016)
      }
      for(const v of [y+.121,head-.117])wood.box(0x392f24,leaf,width/2,v,.032,width,.044,.023)
      u=end
    }
  }
}

// The street wall stays put. Two stone consoles carry the extra depth
// of the slab for the household pots in fittings().
function ledge(stone:Batch,f:Frame,x:number,y:number,half:number){
  const span=half+.123
  stone.box(0x9a8366,f,x,y-.038,.165,2*span,.124,.409)
  course(stone,0xd4b990,f,x-span,x+span,y,[[-.116,.164],[-.086,.329],[-.057,.374],[-.031,.399],[.014,.394],[.024,.353]])
  for(const s of [-1,1]){
    const u=x+s*half*.73
    const profile:P[]=[[-.398,-.011],[-.362,.112],[-.312,.108],[-.167,.269],[-.092,.294]]
    course(stone,0xa48d6a,f,u-.092,u+.092,y,profile)
    for(const a of [u-.092,u+.092]){
      const points=profile.map(([v,n])=>f.pos(a,y+v,n))
      for(let j=1;j<points.length;j++)stone.tri(0x826b52,f.pos(a,y-.092,-.011),points[j-1],points[j])
    }
  }
}

function gatePiers(stone:Batch,{face,entry,edge,w,base,y}:Front){
  if(!entry)return
  const {x,width}=entry,cap=base+y+.229
  // The deep cornice breaks forward over the arch's existing keystone.
  const r=width+.45
  for(const [l,b] of [[0,x-r],[x+r,w]]){
    course(stone,0x905639,face,l,b,cap,[[-.265,-.023],[-.22,.131],[-.155,.145],[-.128,.18]])
    course(stone,edge,face,l,b,cap,[[-.129,.085],[-.09,.24],[.021,.239],[.058,-.017]])
  }
  for(const s of [-1,1]){
    const u=x+s*(width+.237)
    stone.box(0x917455,face,u,base/2,.083,.46,base,.222)
    raised(stone,0xd5ad79,face,u,(base+cap)/2,-.019,.375,cap-base,.179,.023)
    course(stone,edge,face,u-.239,u+.239,base,[[-.138,.114],[-.11,.217],[.028,.235],[.091,.134]])
    course(stone,edge,face,u-.24,u+.24,cap,[[-.489,.117],[-.451,.199],[-.381,.207],[-.291,.241],[-.266,.285],[-.202,.294]])
    const p=face.point(u,.186)
    stone.post(0x786952,p,-.023,.419,.173,.147)
    stone.post(0x9d8a70,p,.419,.531,.149,.061)
  }
  course(stone,0x876b50,face,x-r,x+r,cap,[[-.201,.008],[-.173,.263],[-.126,.297]])
  course(stone,edge,face,x-r-.063,x+r+.063,cap,[[-.128,.226],[-.113,.328],[-.049,.356],[-.017,.451],[.079,.451],[.128,-.012]])
}

function doubleGate(wood:Batch,iron:Batch,{face,entry}:Front){
  if(!entry||entry.passage)return
  const {x,half,top,rise,depth}=entry,n=.064-depth
  const spring=top-rise
  // A low wicket in the near leaf, with a threshold inside the larger
  // door. The dark reveal preserves a second edge to the inset timber.
  const u=x-.5*half
  raised(wood,0x1e2723,face,u,1.303,n,half-.16,2.188,.064,.021)
  raised(wood,0x537065,face,u,1.303,n+.061,half-.209,2.134,.046,.017)
  for(const [v,height] of [[.614,.523],[1.637,1.177]]){
    raised(wood,0x293d35,face,u,v,n+.102,half-.407,height,.018,.009)
    raised(wood,0x496459,face,u,v,n+.116,half-.486,height-.074,.034,.023)
  }
  for(const v of [.394,2.14]){
    iron.box(0x463d32,face,u-.425,v,n+.164,.282,.043,.018)
    iron.post(0x51483c,face.point(u-.558,n+.153),v-.069,v+.069,.026)
  }
  for(const s of [-1,1]){
    const a=x+s*half*.501
    raised(wood,0x57776b,face,a,(spring+2.431)/2,n,half-.157,spring-2.65,.047,.015)
    raised(wood,0x405e56,face,a,(spring+2.431)/2,n+.041,half-.267,spring-2.76,.045,.02)
    iron.box(0x373228,face,a,2.414,n+.118,half-.065,.062,.047)
  }
  wood.box(0x5d7768,face,x,spring-.092,n+.057,half*2,.124,.144)
}

// The print of Klareboderne shows a tall plain wall with broad dark
// grilles directly below the windows. The open leaves and blinds are staged.
function opposite(stone:Batch,wood:Batch,linen:Batch,panes:Batch,front:Front){
  const {face,base,h,bays,bw,floors,entry,seed}=front
  // Its pilasters must remain visible from the full length of Løvstræde.
  mansionFront(stone,wood,front)
  // Two ranks of panels on each leaf and a dark board along the foot
  // can be picked out under the pair of lamps in the same print.
  if(entry){
    const {x,half,depth,top,rise}=entry
    const width=(half-.104)*.5,dy=(top-rise-1.228)/3
    for(const s of [-1,1]){
      wood.box(0x29302a,face,x+s*half*.5,.414,.061-depth,half-.078,.722,.084)
      for(const col of [.5,1.5])for(let row=0;row<3;row++){
        const u=x+s*(.052+width*col),v=.778+(row+.5)*dy
        raised(wood,0x293c34,face,u,v,.052-depth,width-.044,dy-.064,.056,.021)
        raised(wood,0x758578,face,u,v,.103-depth,width-.114,dy-.134,.045,.029)
      }
    }
  }
  const half=windowWidth(bw)
  for(let i=0;i<bays;i++){
    const x=(i+.5)*bw
    if(entry&&Math.abs(entry.x-x)<entry.width)continue
    wood.box(0x292823,face,x,base*.57,.031,half*2,.766,.064)
    for(const s of [-1,1]){
      wood.box(0x554838,face,x+s*half,base*.57,.06,.062,.812,.062)
      stone.box(s<0?0x75634f:0x9d8a73,face,x,base*.57+s*.391,.042,half*2+.106,.053,.136)
    }
  }
  const {head}=lights(base,(h-base)/floors,1,floors)
  openPair(wood,panes,front,9,1,1.23,2.14)
  openPair(wood,panes,front,1,1)
  for(const [i,drop] of [[3,1.007],[8,1.617]]){
    blind(linen,wood,face,(i+.5)*bw,half*2+.101,head+.103,drop,seed+i)
  }
}

/** Projecting work that must still read from the opposite end of the lane. */
export function laneProfiles(stone:Batch,wood:Batch,linen:Batch,front:Front,primary:boolean,panes:Batch){
  const {face,bw,base,h,floors,lane,seed,entry}=front
  if(!lane)return
  if(!primary){
    // At the turn onto Købmagergade the morning light reaches the
    // windows of the wine dealer. Opposite, two shutters remain folded.
    if(lane.lot===52){
      const {head}=lights(base,(h-base)/floors,0,floors)
      for(const [bay,drop] of [[0,1.212],[1,1.498]]){
        blind(linen,wood,face,(bay+.5)*bw,windowWidth(bw)*2+.194,head+.137,drop,seed+bay)
      }
      openPair(wood,panes,front,2,1,1.79,1.18)
    }else if(lane.lot===53){
      shutters(wood,front,3,0x56352c,0x874c39)
      openPair(wood,panes,front,1,1,1.18,1.93)
    }
    return
  }
  if(lane.gate==='central')return opposite(stone,wood,linen,panes,front)
  const pitch=(h-base)/floors,half=windowWidth(bw)
  const {y}=lights(base,pitch,0,floors)
  const {head}=lights(base,pitch,1,floors)
  if(lane.lot===53&&entry?.gate){
    gatePiers(stone,front)
    shutters(wood,front,0,0x36554d,0x547365,[2.87,3.03])
    shutters(wood,front,1,0x486454,0x748773)
    shutters(wood,front,2,0x354f48,0x4e6a58,[1.24,2.02])
    shutters(wood,front,7,0x3f5552,0x57716b,fold,[.47,3.03])
    ledge(stone,face,bw*1.5,y,half)
    openPair(wood,panes,front,3,1,2.12,1.16)
    openPair(wood,panes,front,6,1,1.37,1.81)
  }else if(lane.lot===52&&!lane.sign){
    const x=2.5*bw
    wood.box(0x76513b,face,x,y-.048,.397,1.284,.096,.292)
    wood.box(0xc39561,face,x,y+.047,.527,1.255,.047,.039)
    for(const s of [-1,1])wood.box(0x4f3723,face,x+s*.613,y+.012,.493,.045,.169,.107)
    shutters(wood,front,3,0x43332a,0x764b39)
    openPair(wood,panes,front,0,1)
    for(const [i,drop] of [[1,1.572],[3,.979]]){
      blind(linen,wood,face,(i+.5)*bw,half*2+.137,head+.152,drop,seed+i)
    }
  }else if(lane.lot===122){
    shutters(wood,front,3,0x46534a,0x697365)
    openPair(wood,panes,front,4,1)
  }else if(lane.lot===124){
    ledge(stone,face,bw*3.5,y,half)
    openPair(wood,panes,front,0,1)
  }
}

export function laneJoinery(wood:Batch,iron:Batch,front:Front){
  const {face,bw,base,y,lane,entry}=front
  if(lane?.lot===53&&entry?.gate)doubleGate(wood,iron,front)
  if(lane?.lot!==124)return
  // A bolted knee and a swept iron stay carry the gilded kringle
  // past the edge of the awning. The outer scroll is part of the model.
  const p=(n:number,v:number)=>face.pos(bw,base+y-.14+v,n)
  const ironwork=0x3b3428
  iron.box(ironwork,face,bw,base+y-.497,.123,.119,1.019,.264)
  rod(iron,ironwork,p(.184,.026),p(kringleOutset+.083,.026),.043,5)
  rod(iron,ironwork,p(.124,-.792),p(kringleOutset+.062,-.023),.036,5)
  rod(iron,ironwork,p(kringleOutset+.038,-.271),p(kringleOutset+.038,.159),.044)
  const scroll=(i:number)=>{
    const t=i*.561,r=.249-i*.019
    return p(.512+r*Math.sin(t),-.224+r*Math.cos(t))
  }
  for(let i=0;i<10;i++)rod(iron,ironwork,scroll(i),scroll(i+1),.019,4)
}

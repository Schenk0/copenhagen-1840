import type {Front} from './designs'
import {hasEntry} from './entrances'
import {lights,windowWidth} from './facade'
import type {Batch,Frame} from './geometry'
import {course,raised} from './moulding'
import {skyggeside} from './skyggeside'
import {eastFront} from './eastFront'
import {cornice,openPair,pladsFront,shade} from './pladsFront'
import {blind} from './shop'
import {laneProfiles} from './shopfrontLane'
import {windowRecess} from './windowRecess'
import {streetOrders,streetWash} from './streetOrders'
export {empireBrick} from './streetOrders'

// The small panes of Faber's square, Holm's fluted corner and Neubourg's
// linen screens. The distribution of fittings on individual plots is staged.
// The limewash on the shop storey is renewed independently of the rooms
// above it. Carry the change of paint around returns at the same height.
const surveyedWash: Partial<Record<string, number>> = {
  'Frimands:52':0xbb945e, 'Frimands:53':0xb16a47,
  'Frimands:97':0xafa38c, 'Frimands:99':0xb59572,
  'Frimands:106':0xaf7351, 'Frimands:107':0xc28746, 'Frimands:109':0x958566,
  'Frimands:112':0xb4844d, 'Frimands:113':0x994e36, 'Frimands:114':0xc6b89e,
  'Frimands:119':0xb7af94, 'Frimands:120':0xb78042, 'Frimands:124':0xb99f72,
  'Frimands:125':0x915138, 'Frimands:126':0xa7a090, 'Frimands:129':0xbc966a,
  'Strand:3':0x8c7054, 'Strand:8':0xb9a687,'Strand:13':0xa38669,
}

export function groundWash(front:Front){
  return front.address||front.survey?surveyedWash[front.key]:streetWash(front)
}

const screens: Partial<Record<string, [bay:number, floor:number, drop:number][]>> = {
  'Frimands:112': [[2,1,1.08],[3,1,1.34],[5,2,1.1],[6,2,.77]],
  'Frimands:113': [[1,1,1.83],[2,1,1.66],[7,1,1.11],[8,1,1.42]],
  'Frimands:114': [[0,2,.89],[1,2,1.16]],
  'Frimands:120': [[1,2,1.12]],
  'Frimands:97': [[2,1,1.21],[3,1,1.47],[4,2,.98]],
  'Frimands:126': [[0,1,.97],[2,1,1.65]],
  'Frimands:129': [[2,2,.89],[3,2,1.13]],
}

function piers(stone:Batch,front:Front,half:number){
  const {face,w,base,h,y,bw,edge,portico}=front
  const sill=base+y+.092,top=h-.33
  const width=Math.min(.392,bw*.5-half-.046)
  if(width<.185||portico)return
  for(const x of [width*.5,w-width*.5]){
    const a=x-width*.5,b=x+width*.5
    raised(stone,edge,face,x,(sill+top)*.5,-.016,width,top-sill,.111,.022)
    for(const k of [-1,0,1]){
      const mid=x+k*.238*width
      stone.box(0xb7a990,face,mid,(sill+top)*.5,.098,width*.126,top-sill-.584,.013)
    }
    course(stone,edge,face,a-.023,b+.023,sill,[
      [-.044,.086],[-.024,.189],[.079,.191],[.113,.124],[.182,.126],[.218,.166],[.267,.083]
    ])
    course(stone,edge,face,a-.046,b+.046,top,[
      [-.36,.091],[-.324,.152],[-.262,.141],[-.147,.19],[-.094,.25],[-.013,.253],[-.012,.03]
    ])
  }
}

// Alternating long and short dressed stones turn the corner. Keep them
// clear of the street drain and leave a shadow line at each bed joint.
function quoins(stone:Batch,{bw,w,h,base,face,edge}:Front,half:number){
  const width=Math.min(.51,bw*.5-half-.032)
  if(width<.218)return
  const rows=Math.round((h-base-.38)/.412),dy=(h-base-.38)/rows
  for(const s of [-1,1]){
    for(let i=0;i<rows;i++){
      const span=i%2?width*.703:width
      const x=s<0?.5*span:w-.5*span
      raised(stone,i%3===0?0xcbb797:edge,face,x,base+(i+.5)*dy,-.023,span,dy-.012,.096,.019)
    }
  }
}

// Segmental heads spring from the outer edges of each opening.
// The central stone is proud of the two splayed neighbours.
function lintel(b:Batch,{pos}:Frame,x:number,head:number,half:number,edge:number){
  for(const i of [-1,0,1]){
    const a=i===-1?-half-.046:i===0?-.086:.094
    const l=i===-1?-half-.173:i===0?-.138:.146
    const c=i===1?half+.046:i===0?.086:-.094
    const r=i===1?half+.173:i===0?.138:-.146
    const n=i===0?.141:.088,y=head+(i===0?.248:.188)
    const bottom=head+.008
    const A=pos(a,bottom,n),B=pos(l,y,n),C=pos(r,y,n),D=pos(c,bottom,n)
    b.quad(i===0?edge:0xbda787,A,B,C,D)
    b.quad(0x75634d,pos(a,bottom,-.023),A,D,pos(c,bottom,-.023))
    b.quad(edge,B,pos(l,y,-.021),pos(r,y,-.021),C)
    b.quad(0xa38f76,A,pos(a,bottom,-.021),pos(l,y,-.021),B)
    b.quad(0xa38f76,C,pos(r,y,-.021),pos(c,bottom,-.021),D)
  }
}

function gateway(stone:Batch,{entry,face,edge}:Front){
  if(!entry)return
  const {x,rise,width,top,half,bottom}=entry
  const spring=top-rise
  // The door leaves and the walkable passage are built by entrances.ts.
  // Place the stepped impost outside their jambs.
  const span=width-half+.059
  for(const s of [-1,1]){
    const u=x+s*(half+span*.5)
    const rows=Math.round((spring-bottom)/.377)
    const height=(spring-bottom)/rows
    for(let i=0;i<rows;i++){
      raised(stone,i%2?edge:0xc2ae92,face,u,bottom+(i+.5)*height,.018,span,height-.013,.147,.023)
    }
    course(stone,edge,face,u-span*.63,u+span*.63,spring,[
      [-.181,.14],[-.131,.207],[-.043,.197],[-.033,.239],[.024,.234],[.033,.087]
    ])
  }
  if(!rise)return
  const {pos}=face
  const point=(a:number,s:number,n:number)=>pos(x+(half+s)*Math.cos(a),spring+(rise+s)*Math.sin(a),n)
  for(let i=0;i<11;i++){
    const a=i*Math.PI/11+.004,b=(i+1)*Math.PI/11-.004
    const size=i===5?span+.088:span,n=i===5?.266:.171
    const colour=i%2===0?0xc3b194:edge
    stone.quad(colour,point(a,0,n),point(a,size,n),point(b,size,n),point(b,0,n))
    for(const t of [a,b])stone.quad(0x97836a,point(t,0,.066),point(t,size,.066),point(t,size,n),point(t,0,n))
    for(const t of [0,size])stone.quad(colour,point(a,t,-.03),point(a,t,n),point(b,t,n),point(b,t,-.03))
  }
}

export function frontProfiles(stone:Batch,wood:Batch,linen:Batch,front:Front,primary:boolean,panes:Batch){
  const {face,key,address,survey,h,base,bw,floors,bays,w,edge,entry}=front
  if(front.lane){
    if(primary&&front.lane.lot!==7)cornice(stone,wood,front)
    if(primary&&front.lane.lot===120){
      windowRecess(stone,wood,linen,front,2,2)
      openPair(wood,panes,front,2,2,1.42,2.1)
    }
    if(primary&&front.lane.lot===121)shade(linen,wood,front,1,2,.59)
    laneProfiles(stone,wood,linen,front,primary,panes)
  }
  if(!(address||survey))return streetOrders(stone,wood,front,primary)
  if(bw<1.46||front.lane?.gate==='central')return
  const lot=address?.lot
  if(lot!==undefined&&lot>=102&&lot<=111)skyggeside(stone,wood,linen,panes,front,lot,primary)
  if(lot!==undefined&&lot>=106&&lot<=111)return eastFront(stone,wood,linen,panes,front,lot,primary)
  if(primary&&(lot===112||lot===113||lot===114||lot===118||lot===119))pladsFront(stone,wood,linen,panes,front)
  const pitch=(h-base)/floors,half=windowWidth(bw)
  const formal=lot===97||lot===99||lot===114||lot===126||lot===129
  const stepped=lot===112||lot===113||lot===124||lot===125||key==='Strand:3'||key==='Strand:8'
  if(primary){
    if(formal)piers(stone,front,half)
    if(lot===113||lot===122||key==='Strand:2'||key==='Strand:13')quoins(stone,front,half)
    if(entry&&(entry.gate||entry.rise&&formal||key==='Strand:4'||key==='Strand:12'))gateway(stone,front)
    for(const [bay,j,drop] of screens[key]??[]){
      if(bay>=bays||j>=floors||lot===112&&bays!==7)continue
      const {head}=lights(base,pitch,j,floors)
      blind(linen,wood,face,(bay+.5)*bw,half*2+.146,head+.185,drop,front.seed+bay)
    }
  }
  // Strong light under a projecting string course is legible right
  // across the square. No. 119 has a plain band in the 1840 plate.
  const sign=primary&&front.lane?.sign?Math.min(w*.85,3.8)*.5+.101:0
  if(formal||lot===113||lot===119||lot===124||lot===52){
    const y=base+front.y
    const spans=sign?[[0,w*.5-sign],[w*.5+sign,w]]:[[0,w]]
    for(const [a,b] of spans){
      course(stone,0x806950,face,a,b,y,[[-.183,-.016],[-.155,.108],[-.11,.171],[-.058,.175]])
      course(stone,edge,face,a,b,y,[[-.077,.152],[-.024,.224],[.062,.224],[.091,-.019]])
    }
  }
  if(!formal&&!stepped&&!(lot===120||lot===128))return
  for(let i=0;i<bays;i++){
    const x=(i+.5)*bw
    const shopCase=lot===125&&entry&&Math.abs(entry.x-x)<=2.1*bw
    if(!shopCase&&!hasEntry(entry,x)&&stepped&&(!front.hasBay||i===0||i===bays-1)){
      const {y,head}=lights(base,pitch,0,floors)
      if(!front.shutter){
        for(const s of [-1,1])raised(stone,edge,face,x+s*(half+.054),(head+y)/2,-.019,.108,head-y,.094,.014)
      }
      lintel(stone,face,x,head,half,edge)
    }
    const {y,head}=lights(base,pitch,1,floors)
    if(formal||stepped){
      const size=half+.105
      course(stone,0x8c7557,face,x-size,x+size,y,[[-.191,-.019],[-.128,.128],[-.089,.188]])
      course(stone,edge,face,x-size,x+size,y,[[-.1,.163],[-.086,.199],[-.018,.199],[0,.078]])
      if(!survey&&front.kind!==3){
        course(stone,edge,face,x-size,x+size,head,[[.008,-.02],[.01,.094],[.087,.105],[.134,.182],[.163,.182],[.17,-.019]])
      }
      if(formal&&bw>1.91&&(!sign||Math.abs(x-.5*w)>sign+half)){
        // Recessed tablet in the spandrel below the principal floor.
        const level=y-.349
        raised(stone,edge,face,x,level,-.021,half*1.95,.292,.082,.021)
        raised(stone,0xbca88e,face,x,level,.052,half*1.75,.195,.024,.011)
      }
    }else if(i>0){
      // Iron ties at the ends of the floor beams on the narrower houses.
      const u=i*bw
      const overSign=sign&&Math.abs(u-.5*w)<sign+.094
      for(const level of overSign?[base+2*pitch]:[base+pitch,base+2*pitch]){
        wood.box(0x39362f,face,u,level,.045,.054,.564,.113)
        wood.box(0x4c3e32,face,u,level,.099,.156,.132,.066)
        for(const side of [-1,1])wood.box(0x484238,face,u,level+side*.279,.076,.116,.048,.069)
      }
    }
  }
}

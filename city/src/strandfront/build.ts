import type * as T from 'three'
import {designs,type Front} from '../designs'
import {hasEntry} from '../entrances'
import {lights,windowWidth} from '../facade'
import type {Batch} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {Work} from '../mason'
import {course,raised} from '../moulding'
import {houses} from '../world'
import {auctionHouse} from './auction'
import {awnings} from './awnings'
import {brickHead,fan,hallander,middleBays,rustication} from './masonry'
import {roofs} from './roofs'
import {street} from './street'

const dressedStone=['Strand:4','Strand:10','Strand:12']

// The scale of the mouldings matters most in the oblique view from the
// hotel. Keep them on the actual openings, including beyond the change
// from deep reveals to the distance material.
function courses(b:Batch,front:Front){
  const {face,key,w,h,y,base,edge}=front
  const formal=dressedStone.includes(key)||key==='Strand:13'
  const brick=front.kind===5
  const e=brick?0xd9c8a9:edge
  const projection=formal?.487:brick?.407:.357
  course(b,0x645443,face,0,w,h,[[-.446,-.015],[-.446,.112],[-.386,.119]])
  course(b,e,face,0,w,h,[[-.408,.104],[-.334,.182],[-.221,.184],[-.157,.266],[-.105,projection],[-.034,projection]])
  course(b,0x665848,face,0,w,h,[[-.034,projection],[-.004,projection+.031],[.048,projection+.031],[.057,.267]])
  for(const x of [0,w]){
    b.box(e,face,x===0?.049:w-.049,h-.191,.153,.106,.267,.372)
  }
  if(formal||brick){
    const l=base+y
    course(b,0x776551,face,0,w,l,[[-.139,.058],[-.134,.179],[-.093,.204]])
    course(b,e,face,0,w,l,[[-.102,.182],[.004,.243],[.092,.241],[.124,-.01]])
    if(key==='Strand:4')middleBays(b,front)
    if(key==='Strand:13')hallander(b,front)
    if(key==='Strand:7'){
      const sill=lights(base,(h-base)/front.floors,1,front.floors).y
      course(b,0x89745f,face,0,w,sill,[[-.194,.012],[-.148,.127],[-.085,.146]])
      course(b,0xceb797,face,0,w,sill,[[-.108,.102],[-.077,.219],[-.024,.219],[-.004,-.01]])
    }
    if(key==='Strand:12'){
      // Recessed bed for the relief under the next storey.
      const level=base+2*y+.094
      const start=front.bw+.047,end=w-start
      raised(b,0xa48d70,face,w*.5,level,.014,end-start,.551,.054,.014)
      for(const s of [-1,1]){
        b.box(0xdac6a6,face,w*.5,level+s*.291,.091,end-start+.11,.084,.173)
      }
      const dx=(end-start-.261)/(front.bays-2)
      for(let j=0;j<front.bays-2;j++){
        const x=start+.13+(j+.5)*dx
        raised(b,0xcdb791,face,x,level,.062,dx-.159,.389,.038,.019)
        for(const s of [-1,1]){
          const a=face.pos(x+s*dx*.334,level,.103)
          const b0=face.pos(x,level-.136,.103),b1=face.pos(x,level+.136,.103)
          const centre=face.pos(x,level,.18)
          b.tri(0xe2d2b0,a,b1,centre)
          b.tri(0xb9a687,a,centre,b0)
        }
      }
    }
  }
}

function openings(b:Batch,front:Front){
  const {face,base,h,bays,bw,floors,key,entry,edge}=front
  const half=windowWidth(bw)
  const stone=dressedStone.includes(key)
  const steenberg=key==='Strand:7',band=key==='Strand:11'
  if(steenberg)rustication(b,front)
  if(key==='Strand:6')fan(b,front)
  const {pos}=face
  for(let i=0;i<bays;i++){
    const u=bw*(i+.5),l=u-half,r=u+half
    for(let j=0;j<floors;j++){
      if(j===0&&hasEntry(entry,u))continue
      const {y,head}=lights(base,(h-base)/floors,j,floors)
      // Dark splayed heads to the exposed brick, flat architraves on the
      // limewashed fronts and the heavier caps at the principal floor.
      if(steenberg&&j>0)brickHead(b,face,u,head,half)
      else if(front.kind===5 && j>0){
        b.quad(0x87543a,pos(l-.057,head,.021),pos(l-.183,head+.264,.021),pos(r+.183,head+.264,.021),pos(r+.057,head,.021))
        if(j===1 && band)raised(b,0xb19875,face,u,head+.105,.026,.186,.259,.095,.013)
      }
      if(j===1&&!steenberg&&key!=='Strand:13' || j===2&&stone){
        const e=stone?0xe2d3b5:edge
        const reach=j===2?.165:stone?.263:.213
        const x=l-.13,v=r+.13
        course(b,0x7b6953,face,x,v,head,[[.005,.086],[.035,.152],[.084,.138]])
        course(b,e,face,x,v,head,[[.069,.131],[.143,reach],[.201,reach],[.214,-.017]])
        if(stone&&j===1){
          for(const s of [-1,1]){
            const a=u+s*(half+.063)
            b.box(e,face,a,(head+y)*.5,.088,.096,head-y,.086)
            raised(b,0xd3be9c,face,a,head+.037,.076,.155,.137,.113,.018)
          }
        }
      }
      if(stone||steenberg||band||j===1){
        course(b,0x786a59,face,l-.077,r+.077,y,[[-.138,.014],[-.112,.113],[-.069,.183]])
        course(b,stone?0xd3c2a6:0xb8a388,face,l-.091,r+.091,y,[[-.081,.169],[-.021,.191],[.004,.066]])
      }
    }
    if(!band||hasEntry(entry,u))continue
    for(const s of [-1,1]){
      const x=u+s*(half+.139)
      const low=base+.069,dy=(front.y-.245)/6
      for(let j=0;j<6;j++){
        const tone=j%2===0?0x948475:0x9a8b7b
        raised(b,tone,face,x,low+dy*(j+.5),.004,.236,dy-.019,.062,.025)
      }
    }
  }
}

/** Keep the street fittings near the walk, the profiles and moving
 * linen in the longer view across the water. */
export function buildStrandfront(parent:T.Group){
  const work=new Work(),near=new Work(),cloth=new MarketCloth()
  for(const [i,front] of designs.entries()){
    if(!front.survey)continue
    awnings(work.stone,cloth,front)
    if(front.key==='Strand:1')continue
    if(front.key==='Strand:16'){
      auctionHouse(near,cloth,front,houses[i][1])
      continue
    }
    street(near,cloth,front)
    courses(work.stone,front)
    openings(work.stone,front)
    roofs(work.stone,front,houses[i][1])
  }
  cloth.mesh(work.group)
  work.finish(parent,'Gammel Strand · 1840',[-9,-19],318)
  near.finish(parent,'Gammel Strand · shops',[-27,-8],168)
}

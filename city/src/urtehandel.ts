import type {Front} from './designs'
import {lights,windowWidth} from './facade'
import type {Batch} from './geometry'
import {dress} from './models'
import {raised,rod} from './moulding'

// Two grocers in the 1840 directory. Keep the samples low enough to
// leave the five white cross windows in Faber’s photograph legible.
function counter({base,h,floors,bw}:Front){
  const {y,head}=lights(base,(h-base)/floors,0,floors)
  return {shelf:y+.062,rail:y+.655*(head-y),half:windowWidth(bw)}
}

// As with the baker’s bread, register the Blender models once. The
// woodwork below is rebuilt whenever a block comes back into range.
export function grocerStock(front:Front){
  const {face,bw,address}=front
  const put=dress(face),{shelf}=counter(front)
  if(address?.lot===105){
    put('balance',1.5*bw,shelf,.115,.033,.892)
    for(const [dx,size] of [[-.397,.91],[-.266,1.14],[.176,1.22],[.313,1.21],[.429,.977]]){
      put('flagon',2.5*bw+dx,shelf,.096,dx,size)
    }
  }else{
    put('oil',bw,3.737,.015,0,.941)
    put('lantern',1.5*bw+.248,shelf,.103,.22,.899)
    put('candles',1.5*bw-.273,shelf,.086,.431,.932)
    for(const [dx,size] of [[-.298,1.314],[.207,1.165]]){
      put('candles',2.5*bw+dx,shelf,.086,dx,size)
    }
  }
}

const brass=0xe6b663

// The pairs hang by their common wick over a brass rod. Leave clear
// space between bunches and vary the length of the dipped ends.
function tapers(wood:Batch,{face,bw}:Front,top:number,half:number){
  const x=bw*1.5,p=face.pos
  rod(wood,brass,p(x-half,top,.111),p(x+half,top,.111),.014)
  for(let i=0;i<5;i++){
    const u=x+(i-2)*.236
    for(const side of [-1,1]){
      const a=u+side*.044
      const colour=i%2?0xf9ecc9:0xe9c48a
      const length=.32+.041*((i+3)%4)+.007*side
      for(const row of [-1,1]){
        const n=.111+row*.046
        const low=top-.057-length-.023*row
        const end=p(a,top-.058,n)
        rod(wood,0xb69562,p(a,top+.011,.111),end,.005,3)
        wood.post(colour,face.point(a,n),low,top-.055,.022,.015,6)
      }
    }
  }
}

function canisters(wood:Batch,{face,bw}:Front,y:number){
  for(let i=0;i<4;i++){
    const centre=face.point(bw*.5+(i-1.5)*.255,.122)
    const top=y+(i===0||i===3?.274:.393)
    wood.post(i%2?0x345254:0x91412b,centre,y,top,.103,.101,8)
    wood.post(brass,centre,top,top+.024,.106,.106,8)
    wood.post(0x916039,centre,top+.024,top+.061,.088,.054,8)
    wood.post(brass,centre,top+.061,top+.089,.021,.014,6)
  }
}

export function grocerWindows(wood:Batch,front:Front){
  const {face,bw,address}=front,p=face.pos
  const {shelf,rail,half}=counter(front)
  const candles=address?.lot===119
  const paint=candles?0x674537:0x304e47
  const enamel=candles?0x805642:0x456459
  for(const bay of candles?[1,2]:[0,1,2]){
    const x=(bay+.5)*bw
    const span=2*half+.14
    wood.box(paint,face,x,shelf-.04,.103,span,.08,.374)
    wood.box(paint,face,x,shelf-.198,.087,span-.09,.251,.273)
    raised(wood,enamel,face,x,shelf-.194,.212,span-.239,.197,.046,.017)
    const l=x-half+.066,r=x+half-.066
    rod(wood,brass,p(l,shelf+.072,.259),p(r,shelf+.072,.259),.011)
    for(const u of [l,r]){
      wood.post(brass,face.point(u,.259),shelf,shelf+.102,.017,.024,6)
      wood.box(paint,face,u,shelf-.405,.068,.107,.194,.151)
      rod(wood,0x4b3329,p(u,shelf-.486,.121),p(u,shelf-.295,.236),.041,4)
    }
    if(candles){
      for(const s of [-1,1])wood.box(paint,face,x+s*(half-.027),(shelf+rail)/2,.059,.059,rail-shelf,.225)
      wood.box(enamel,face,x,rail,.064,span-.11,.078,.256)
    }
  }
  if(candles)tapers(wood,front,rail-.068,half)
  else canisters(wood,front,shelf)
}

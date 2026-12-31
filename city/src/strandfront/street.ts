import type {Front} from '../designs'
import {lights,windowWidth} from '../facade'
import type {MarketCloth} from '../marketCloth'
import {legend,type Work} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {openPair} from '../pladsFront'
import {drape,linenBlind} from './cloth'
import {cellar,pediment,shelf,shutter} from './fittings'
import {footing} from './masonry'

// Slender shop fittings bridge from the basement lights to the high
// ground-floor sills. Leave the existing glass and masonry reveals intact.
function counter(work:Work,front:Front,bay:number,c:number){
  const {face:f,bw,base,h,floors}=front
  const {wood}=work
  const {y,head}=lights(base,(h-base)/floors,0,floors)
  const x=bw*(bay+.5),half=windowWidth(bw)+.077
  const l=x-half,r=x+half
  for(const s of [-1,1]){
    const u=x+s*(half-.029)
    raised(wood,c,f,u,(base+head)/2,.067,.137,head-base+.086,.137,.018)
    wood.box(0xbe9652,f,u,(head+y)/2,.211,.015,head-y-.265,.018)
  }
  if(front.awning){
    wood.box(c,f,x,head+.021,.067,half*2+.163,.092,.164)
  }else{
    wood.box(c,f,x,head+.062,.105,half*2+.163,.164,.251)
    course(wood,c,f,l-.116,r+.116,head,[[.089,.188],[.119,.292],[.175,.296],[.193,-.014]])
  }
  const low=base+.032,top=y-.114
  raised(wood,c,f,x,(top+low)/2,.014,half*2,top-low,.131,.021)
  raised(wood,c,f,x,(top+low)/2,.14,half*2-.312,top-low-.117,.057,.032)
  shelf(work,f,x,y+.017,half*2+.147,.352,c)
  return x
}

// The iron curves over the recessed gates spring from the same centre
// as the fanlight. Leave the existing latch and knocker exposed.
function coachGate({wood,iron}:Work,front:Front){
  const {face:f,entry}=front
  if(!entry?.gate||entry.passage)return
  const {x,top,rise,half,depth}=entry
  const spring=top-rise,n=.061-depth
  const paint=front.key==='Strand:7'?0x39463d:0x2d3f51
  const {pos}=f
  for(const side of [-1,1]){
    const u=x+side*half*.503
    for(const [a,b] of [[.451,1.153],[1.35,spring-.504]]){
      raised(wood,paint,f,u,(a+b)*.5,n,half-.254,b-a,.019,.016)
      raised(wood,paint,f,u,(a+b)*.5,n+.016,half-.351,b-a-.133,.017,.013)
    }
    wood.box(paint,f,u,1.248,n+.077,half-.1,.108,.142)
    wood.box(paint,f,x+side*.022,spring*.5,n+.013,.039,spring,.042)
    iron.box(0xb28850,f,u,1.248,n+.151,half-.212,.024,.024)
  }
  for(const r of [.417,.864]){
    const at=(i:number)=>pos(x+half*r*Math.cos(i*Math.PI/14),spring+rise*r*Math.sin(i*Math.PI/14),n+.004)
    for(let i=0;i<14;i++)rod(iron,0xab844b,at(i),at(i+1),.018,4)
  }
}

export function street(work:Work,cloth:MarketCloth,front:Front){
  const {face:f,key,bw,base,h,floors,entry}=front
  const put=dress(f)
  const sill=lights(base,(h-base)/floors,0,floors).y+.017
  const open=(bay:number,floor:number,a?:number,b?:number)=>openPair(work.wood,work.panes,front,bay,floor,a,b)
  const lower=(bay:number,floor:number,drop:number)=>linenBlind(work,cloth,front,bay,floor,drop)
  const green=0x304c40,blue=0x344954
  switch(key){
    case 'Strand:2': {
      footing(work.stone,front)
      const x=counter(work,front,0,0x714731)
      const u=counter(work,front,1,0x714731)
      put('ewer',x+.387,sill,.175,-.417,1.306)
      put('pitcher',x+.069,sill,.196,.16,.973)
      put('potlid',u-.134,sill,.171,.124,1.063)
      lower(0,2,.61)
      break
    }
    case 'Strand:3':
      footing(work.stone,front)
      legend(work,f,1.97,4.421,.163,3.634,.448,['FISKERHUSET  ·  № 3'])
      shutter(work,front,1,-1,.283,0x714832)
      lower(1,1,.47)
      open(0,1)
      break
    case 'Strand:4': {
      legend(work,f,3*bw,4.421,.163,4.35,.446,['FISKERHUSET  ·  № 4'],true)
      for(const i of [1,2,3])cellar(work,front,i,green)
      shutter(work,front,1,-1,1.38,green)
      shutter(work,front,2,1,.985,green)
      const x=counter(work,front,3,green)
      const u=counter(work,front,4,green)
      put('plantpot',x-.392,sill,.201,-.21,1.19)
      put('posy',x-.392,sill+.161,.201,.217,[1.516,1.16,1.242])
      // The distant flower mesh omits its thin stems.
      for(const dx of [-.118,0,.118]){
        rod(work.wood,0x485126,f.pos(x-.392,sill+.21,.201),f.pos(x-.392+dx,sill+.474,.208),.016,4)
      }
      put('pitcher',x+.19,sill,.211,.264,1.247)
      put('daisies',u-.106,sill,.191,-.063,[1.34,1.36,.588])
      open(1,1,1.23,1.8)
      open(4,2)
      lower(3,2,.73)
      break
    }
    case 'Strand:5':
      footing(work.stone,front)
      shutter(work,front,2,-1,2.922,0x455356)
      shutter(work,front,1,1,.184,0x455356)
      open(0,1,1.734,1.096)
      lower(1,0,.37)
      lower(2,1,.81)
      break
    case 'Strand:6':
      cellar(work,front,1,0x73432f)
      counter(work,front,1,0x73432f)
      put('bolts',1.5*bw,sill,.179,-.014,[1.53,1.28,.504])
      break
    case 'Strand:7':
      for(const i of [0,1,3,4,5])cellar(work,front,i,0x535343)
      shutter(work,front,1,-1,1.18,0x515841)
      shutter(work,front,4,1,1.28,0x515841)
      shutter(work,front,3,-1,1.97,0x515841)
      open(4,1,1.58,2.1)
      open(6,2)
      lower(5,1,.64)
      lower(6,1,.79)
      lower(1,2,.561)
      coachGate(work,front)
      break
    case 'Strand:8': {
      footing(work.stone,front)
      const x=counter(work,front,1,0x613830)
      counter(work,front,0,0x613830)
      put('basket',x+.41,sill,.183,-.098,1.01)
      put('rye',x+.417,sill+.074,.174,.133,.882)
      put('rye',x-.252,sill,.183,.034,1.079)
      put('rye',x-.31,sill+.106,.174,-.135,.895)
      open(1,1)
      lower(0,2,.58)
      break
    }
    case 'Strand:9':
      footing(work.stone,front)
      open(0,1,1.45,1.72)
      break
    case 'Strand:10':
      footing(work.stone,front)
      shutter(work,front,1,1,.441,blue)
      shutter(work,front,1,-1,1.024,blue)
      open(2,1)
      break
    case 'Strand:11': {
      const x=counter(work,front,1,0x35463c)
      for(const [offset,height] of [[-.529,.897],[-.317,1.104],[.248,1.178],[.467,.714]]){
        put('decanter',x+offset,sill,.182,.087,height)
      }
      cellar(work,front,1,0x384437)
      cellar(work,front,2,0x384437)
      break
    }
    case 'Strand:12':
      if(entry)pediment(work.stone,f,entry.x,entry.top+.254,entry.width+.248,.385,front.edge)
      for(const i of [0,1,2])cellar(work,front,i,blue)
      open(2,1,1.147,2.27)
      open(6,1)
      break
    case 'Strand:13':
      coachGate(work,front)
      open(3,2,1.009,1.887)
      shutter(work,front,3,-1,.72,blue)
      shutter(work,front,5,1,.962,blue)
      break
    case 'Strand:14': {
      const x=counter(work,front,4,blue)
      const u=counter(work,front,5,blue)
      cellar(work,front,4,blue)
      cellar(work,front,5,blue)
      put('rugs',x+.449,sill,.183,.036)
      put('bolts',u+.183,sill,.179,.032,[1.481,1.27,.493])
      const y=sill+.311
      for(const dx of [-.718,.202])rod(work.iron,0x59432e,f.pos(x+dx,y,0),f.pos(x+dx,y,.351),.022)
      rod(work.wood,0x6a4830,f.pos(x-.779,y,.306),f.pos(x+.273,y,.306),.031)
      drape(cloth,f,x-.241,y,.306,.938,1.201,0xc0864b,0x593634)
      open(1,1)
      break
    }
    case 'Strand:15':
      shutter(work,front,3,-1,1.329,green)
      shutter(work,front,3,1,.518,green)
      open(0,1,1.145,1.514)
      open(3,2)
  }
}

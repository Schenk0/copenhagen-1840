import {casement} from '../casement'
import {resident} from '../crowd'
import {counter,shadeCounters} from '../display'
import {Batch,type Frame} from '../geometry'
import {writingDesk} from '../ledger'
import {legend,shifted,sides} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {frame,ivory} from '../nyhavn/lodging/joinery'
import {recess,type Hole} from '../palace/masonry'
import {fanlight,glass} from '../windows'
import type {YardWork} from '../wing'
import {door,step,street,width} from './plan'

const blue=0x34555f,stone=0xe6d6ba,oak=0x6c442a
const floor=.328

export function entrance(work:YardWork,o:Hole){
  const {body,trim}=work
  const p=street.pos,put=dress(street),head=floor+2.28
  const w=o.w,top=o.y+o.h
  recess(body.stone,street,o,0xc0ad8e,.275)
  for(const [k,n] of [step,.244].entries()){
    const h=floor*(k+1)/2
    body.stone.box(k?0xb5a089:0x938578,street,door,h*.5-.042,(n-.331)/2,2.21-k*.216,h+.084,n+.331)
    trim.stone.box(0xb7a58d,street,door,h-.026,n,2.223-k*.216,.051,.035)
  }
  put('nyborsDoor',door,floor,-.164)
  body.wood.box(blue,street,door,(floor+head)/2,-.291,w,2.28,.047)
  for(const s of sides){
    const u=door+s*(w*.5+.106)
    raised(body.stone,stone,street,u,(top+floor)/2,-.007,.215,top-floor,.161,.037)
    trim.stone.box(stone,street,u,floor+.178,.076,.287,.356,.222)
    trim.stone.box(0xb7a88f,street,u,top-.074,.116,.294,.133,.154)
    const v=door+s*.823
    body.wood.box(blue,street,v,(top+floor)/2,-.157,.054,top-floor,.124)
    rod(trim.wood,ivory,p(door,head,-.119),p(v,top,-.119),.018)
    rod(trim.wood,ivory,p(door,top,-.119),p(v,head,-.119),.018)
  }
  glass(body.panes,ivory,701,p(door-.826,head,-.14),p(door-.826,top,-.14),
    p(door+.826,top,-.14),p(door+.826,head,-.14),fanlight)
  for(const y of [head,top])body.wood.box(blue,street,door,y,-.106,w,.091,.119)
  body.stone.box(stone,street,door,top+.16,.061,w+.512,.333,.236)
  course(body.stone,stone,street,door-1.237,door+1.237,top+.325,[
    [-.043,-.021],[-.043,.193],[.019,.219],[.042,.287],[.121,.347],[.173,.347],[.196,-.009]
  ])
  legend(trim,street,door,top+.158,.21,.741,.248,['Nº 70'])
  legend(trim,street,width*.201,3.588,.103,4.114,.636,
    ['Grønlandske Handelscontoir.','Færøiske Handels Contoir.'],true)
  legend(trim,street,width*.775,3.588,.103,4.052,.456,['J. G. MAHLER.   URTEKRÆMMER.'])
  put('mahlerSign',width-.462,4.534,.062)
}

// Three open pairs of casements. The rooms stop well inside the parcel,
// beyond the clerk's desk or the little cabinet behind the sugar loaves.
export function room(work:YardWork,f:Frame,o:Hole,trade:'office'|'grocery'|'home'){
  const {body,trim}=work
  casement(work,f,o,.36,true)
  const {x,y,w,h}=o
  const a=shifted(f,x,0),put=dress(a)
  const yaw=Math.atan2(f.dz,-f.dx)
  const home=trade==='home',office=trade==='office'
  const base=home?y-.899:floor,top=y+h+.138
  const colour=home?0x9e7958:office?0xc6cab0:0xc6946d
  const wood=body.wood
  const wall=body.get('whitewash')
  wall.box(colour,a,0,(base+top)/2,-2.208,2.413,top-base,.105)
  for(const s of sides)wall.box(colour,a,s*1.173,(base+top)/2,-1.121,.078,top-base,2.133)
  for(const level of [base,top])wood.box(0x795b43,a,0,level,-1.197,2.386,.079,2.193)
  // Close the inside of the reveal, including the wall under the sill.
  wall.box(colour,a,0,(base+y)/2,-.307,2.369,y-base,.08)
  wall.box(colour,a,0,y+h+.063,-.307,2.369,.137,.08)
  for(const s of sides)wall.box(colour,a,s*(1.179+w*.5)/2,y+h*.5,-.307,1.179-w*.5,h,.08)
  if(home){
    resident(a.point(.127,-.457),yaw+.474,8,'watch',base)
    put('plantpot',-.447,y,-.216)
    put('posy',-.447,y+.047,-.209,1.036,.783)
    return
  }
  frame(work,f,x,y,w,h,blue)
  const level=floor+.965
  wood.box(oak,a,0,level-.061,-.301,1.402,.122,.665)
  wood.box(0x916343,a,0,level-.157,-.102,1.331,.113,.171)
  for(const s of sides)wood.box(oak,a,s*.895,1.791,-1.944,.074,2.273,.398)
  for(const v of [1.029,1.549,2.09,2.624]){
    wood.box(0x583926,a,0,v,-1.944,2.133,.054,.419)
  }
  const shadows=new Batch()
  const front=counter(shadows,a,level,-.284)
  if(office){
    const clerk=writingDesk(a,front)
    front('stationery',-.581,-.006,-.177)
    front('bell',.532,.083)
    resident(clerk,yaw,4,'bookkeeper',floor)
    put('volumes',-.509,1.579,-1.935)
    put('calf',.303,1.579,-1.944,-.031)
    put('books',-.357,2.119,-1.961,.167,1.228)
    put('volumes',.451,2.119,-1.942)
    put('stationery',-.193,2.653,-1.992,-.326,1.243)
    put('calf',-.574,2.653,-1.976)
  }else{
    front('mahlerShelf',-.012,.079)
    resident(a.point(.253,-.909),yaw+.191,1,'tend',floor)
    put('ewer',-.371,1.578,-1.982,.141)
    put('candles',.551,1.578,-1.944)
    for(const [u,k] of [[-.495,1.178],[-.317,.984],[.416,.861]]){
      put('flagon',u,2.119,-1.944,u*4.74,k)
    }
    put('potlid',-.231,2.656,-1.971,.184,.731)
    put('case',.014,.003,.302,.044)
    put('bundle',-.076,.354,.291,-.094,.972)
  }
  shadeCounters(trim.group,shadows)
}

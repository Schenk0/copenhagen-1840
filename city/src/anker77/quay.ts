import {block,hemp,iron,line,oak,pine,tar} from '../fladen/kit'
import {coils} from '../fladen/ropewalk'
import {winch} from '../fladen/tackle'
import type {Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at,bank} from '../orlog/site'
import {beam} from '../timbers'
import type {YardWork} from '../wing'

// Stop the coping short of the ferry steps and the island bridge. The
// ships have their own bitts and moving warps, attached in harbour.ts.
function coping({body,trim}:YardWork,l:number,r:number){
  const n=Math.ceil((r-l)/5.78)
  for(let i=0;i<n;i++){
    const a=l+(r-l)*i/n,b=l+(r-l)*(i+1)/n,x=(a+b)/2
    body.wood.box(i%3?oak:pine,bank,x,.063,-.069,b-a-.013,.203,.463)
    for(const y of [-.187,-.579,-.969])body.wood.box(y<-.6?tar:oak,bank,x,y,.126,b-a,.384,.264)
    const high=i%4?.167:.511
    body.wood.box(tar,bank,a,high/2-.714,.307,.33,1.428+high,.309)
    trim.iron.box(iron,bank,a,high-.087,.307,.364,.088,.333)
    for(const u of [a+.351,b-.351])trim.iron.box(iron,bank,u,.081,-.064,.134,.211,.471)
  }
}

// A spar is hauled over paired skids. The nearest landward roller
// keeps the tarred cable off the edge while the timber comes ashore.
function skids({body,trim}:YardWork,f:Frame,length:number,stack:number){
  const p=f.pos
  for(const s of sides){
    const u=s*length*.287
    body.wood.box(tar,f,u,.164,0,.279,.317,2.284)
    beam(body.wood,oak,p(u,.208,.557),p(u,-.269,1.967),.23,.293)
    rod(trim.wood,pine,p(u-.451,.341,.947),p(u+.451,.341,.947),.127,9)
    for(const side of sides)trim.iron.box(iron,f,u+side*.37,.239,.942,.084,.317,.302)
  }
  for(let j=0;j<stack;j++){
    const radius=.134+(stack-j)*.021
    const a=p(-length/2+.116*j,.305+radius,j*.392-.673),b=p(length/2-.168*j,.305+radius,j*.392-.598)
    rod(body.wood,j%2?0xa77b4c:0x805831,a,b,radius,10)
    for(const s of sides){
      const x=s*length*.231
      rod(trim.wood,hemp,p(x,.305+radius,j*.392-.649),p(x+.194,.305+radius,j*.392-.649),radius+.024,10)
    }
  }
  block(f,0,-.059,length,2.054)
}

function hauling(w:YardWork,f:Frame){
  const p=f.pos,put=dress(f)
  winch(w,f)
  block(f,0,0,2.524,1.529)
  for(const s of sides)w.body.wood.box(tar,f,.324*s,.393,1.243,.146,.771,.247)
  rod(w.body.wood,pine,p(-.47,.647,1.263),p(.47,.647,1.263),.119,8)
  line(w.trim.wood,hemp,p(.099,1.196,.092),p(.045,.805,1.232),.046,.043,5)
  line(w.trim.wood,hemp,p(.045,.805,1.232),p(-.072,-1.37,2.484),.046,.047,6)
  put('hawser',2.338,.047,-.128,.134,1.124)
  block(f,2.338,-.128,1.356,.829)
  onDuty(f.point(-1.831,-.026),f.point(-1.21,.131),4,'tend')
}

export function landing(w:YardWork,id:number){
  if(!id){
    coping(w,87.411,145.297)
    coping(w,150.576,253.287)
    hauling(w,at(bank,99.635,-1.497,.059))
    coils(w,at(bank,106.798,-1.333,.229),4)
    skids(w,at(bank,129.421,-1.319),9.794,3)
    skids(w,at(bank,191.134,-1.266),12.321,2)
    coils(w,at(bank,227.819,-1.126,-.056),5)
  }else{
    coping(w,253.287,376.297)
    coping(w,384.163,420.375)
    skids(w,at(bank,283.228,-1.274),11.256,3)
    hauling(w,at(bank,322.781,-1.447,-.103))
    skids(w,at(bank,357.693,-1.217),8.839,2)
    coils(w,at(bank,394.091,-1.279,-.121),4)
  }
}

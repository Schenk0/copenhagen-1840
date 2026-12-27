import {along,dist,type Frame} from '../geometry'
import {cabinet,casing,dado} from '../joinery'
import {shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,bench,ceiling,entry,floor,opening,point,pos,room,stand,steps,test} from './plan'
import {brass,ivory} from './street'

export const mahogany=0x663223,ebony=0x352624,cherry=0x9c5030,lining=0x7d3032
const wash=0xdce1cd,rail=0x748879,putty=0xc6b898
const {left,right,front,back}=room
export const counter=along(point(bench.l,bench.b),point(bench.l,bench.a))
export const shelves=shifted(axis,12.057,-5.254)
export const press=along(point(right-.53,back),point(right-.53,1.582))
export const specimens=along(point(test.right-.907,10.82),point(test.right-.907,7.357))
export const caseTable=along(point(test.left+.533,6.557),point(test.left+.533,9.876))
export const shelf=floor+.899,sill=1.071

function chambers({body,trim}:YardWork){
  const plaster=body.get('whitewash'),planks=body.get('floorboards')
  const {l,r,head}=opening
  for(const q of [room,test]){
    const {left:a,right:b,front:u,back:v}=q
    const width=b-a,depth=v-u,x=(a+b)*.5,d=(u+v)*.5
    planks.quad(0xd0a47c,pos(a,floor,u),pos(a,floor,v+.009),pos(b,floor,v+.009),pos(b,floor,u),width*.404,depth*.404)
    body.wood.box(ebony,axis,x,floor-.087,-d,width+.082,.17,depth+.079)
    plaster.box(0xf3ecd4,axis,x,ceiling+.073,-d,width+.118,.146,depth+.133)
    for(const s of sides)plaster.box(wash,axis,x+s*(width*.5+.057),1.85,-d,.114,3.376,depth+.1)
    const corners=[point(a,u),point(a,v),point(b,v),point(b,u)]
    for(const [i,t] of corners.entries()){
      const end=corners[(i+1)%4],f=along(t,end),w=dist(t,end)
      course(plaster,ivory,f,0,w,ceiling,[[-.128,0],[-.108,.059],[-.067,.064],[-.023,.131],[.004,.135]])
      trim.wood.box(rail,f,w*.5,ceiling-.169,.007,w,.019,.016)
    }
    const rear=q===room
    const partition=rear?shifted(axis,0,-v):along(point(b,u),point(a,u))
    const h=rear?l:b-r,k=h+r-l,start=rear?a:0,end=rear?b:width
    for(const [lo,hi] of [[start,h],[k,end]]){
      wall(plaster,wash,partition,lo,hi,floor-.072,ceiling+.052)
      dado(body,trim,partition,lo,hi,floor,.832,rail,rear?lo===start:true)
    }
    wall(plaster,wash,partition,h,k,head,ceiling+.017)
    casing(body,trim,partition,(h+k)*.5,floor,k-h,head-floor,putty)
    for(const f of [along(corners[0],corners[1]),along(corners[2],corners[3])]){
      dado(body,trim,f,0,depth,floor,.832,rail,false)
    }
  }
  for(const x of [l,r])body.wood.box(putty,axis,x,(head+floor)*.5,-(back+test.front)*.5,.052,head-floor+.04,test.front-back+.074)
  body.wood.box(putty,axis,(l+r)*.5,head,-(back+test.front)*.5,r-l,.063,test.front-back+.074)
  body.wood.box(cherry,axis,(l+r)*.5,floor-.032,-(back+test.front)*.5,r-l,.074,test.front-back+.009)
  const inside=along(point(right,front),point(left,front))
  for(const [a,b] of [[0,right-entry.x-entry.w*.5],[right-entry.x+entry.w*.5,right-left]])
    dado(body,trim,inside,a,b,floor,.601,rail,false)
  dado(body,trim,shifted(axis,0,-test.back),test.left,test.right,floor,.658,rail)
  body.wood.box(cherry,axis,entry.x,floor-.03,-(steps.end+front)*.5,entry.w,.063,front-steps.end)
  const door=along(point(test.right,6.672),point(test.right,6))
  casing(body,trim,door,0,floor,.965,2.104,putty)
  cabinet(body,trim,shifted(door,0,.057),0,floor,.965,2.104,rail,0x899583)
}

// A showcase with a dark return behind the brass and a run of shallow
// drawers below. All the shelves share their top datum with the stock.
function showcase({body,trim}:YardWork,f:Frame,width:number,count:number){
  const y=shelf,top=floor+2.538,m=width*.5,span=width/count
  body.wood.box(mahogany,f,m,floor+.424,-.25,width,.848,.436)
  body.wood.box(ebony,f,m,floor+.061,-.225,width+.02,.122,.475)
  body.wood.box(0x1e3e3a,f,m,(y+top)*.5,-.443,width,top-y,.046)
  body.wood.box(cherry,f,m,y-.027,-.208,width+.097,.054,.524)
  body.wood.box(mahogany,f,m,top,-.195,width+.104,.116,.54)
  course(trim.wood,cherry,f,-.088,width+.088,top,[[-.062,.037],[-.047,.082],[.017,.074],[.072,.125],[.096,.125]])
  for(const v of [y+.719,y+1.153]){
    body.wood.box(mahogany,f,m,v-.019,-.209,width,.038,.432)
    trim.iron.box(brass,f,m,v-.008,.01,width,.007,.011)
  }
  for(let i=0;i<=count;i++){
    const u=i*span
    body.wood.box(mahogany,f,u,(y+top)*.5,-.186,.071,top-y,.474)
    trim.wood.box(cherry,f,u,(y+top)*.5,.056,.042,top-y,.012)
    if(i===count)continue
    for(let j=0;j<3;j++){
      const v=floor+.236+j*.249,x=u+span*.5
      raised(trim.wood,j%2?0x804126:0x763823,f,x,v,-.033,span-.041,.223,.044,.017)
      trim.iron.box(brass,f,x,v,.017,.127,.066,.013)
      trim.wood.box(ivory,f,x,v,.026,.097,.039,.006)
      for(const s of sides){
        const q=x+s*span*.281
        rod(trim.iron,brass,f.pos(q,v,.008),f.pos(q,v,.064),.019,7)
        trim.iron.box(brass,f,q,v,.059,.046,.039,.017)
      }
    }
  }
}

function counterwork({body,trim}:YardWork){
  const w=bench.b-bench.a,d=bench.r-bench.l,y=bench.top+floor,f=counter
  body.wood.box(mahogany,f,w*.5,floor+.446,-d*.5,w-.096,.79,d-.216)
  body.wood.box(ebony,f,w*.5,floor+.058,-d*.5,w-.068,.116,d-.154)
  body.wood.box(mahogany,f,w*.5,y-.073,-d*.5,w,.075,d)
  body.wood.box(0xb67841,f,w*.5,y-.021,-d*.5,w+.025,.042,d+.021)
  course(trim.wood,cherry,f,0,w,y,[[-.147,-.092],[-.11,.005],[-.087,.021],[-.058,.003],[-.047,.018],[-.025,.018]])
  for(let i=0;i<4;i++){
    const x=(i+.5)*w/4
    raised(trim.wood,cherry,f,x,floor+.47,-.111,w/4-.128,.632,.058,.031)
    raised(trim.wood,mahogany,f,x,floor+.47,-.054,w/4-.234,.531,.017,.01)
    trim.iron.box(brass,f,x,floor+.772,-.054,w/4-.238,.009,.007)
  }
  for(const s of sides){
    const u=w*.5+s*(w*.5-.093)
    body.wood.box(mahogany,f,u,floor+.442,-.074,.133,.859,.088)
    for(const v of [floor+.108,y-.137])trim.wood.box(cherry,f,u,v,-.079,.163,.067,.137)
  }
}

function table({body,trim}:YardWork,f:Frame,w:number,d:number,y:number){
  body.wood.box(mahogany,f,w*.5,y-.107,-d*.5,w-.103,.158,d-.113)
  body.wood.box(cherry,f,w*.5,y-.029,-d*.5,w,.058,d)
  trim.iron.box(brass,f,w*.5,y-.044,.001,w-.053,.008,.008)
  for(const s of sides)for(const t of sides){
    const u=w*.5+s*(w*.5-.116),n=-d*.5+t*(d*.5-.112)
    turnings(trim.wood,mahogany,f,u,n,[
      [floor,.044],[floor+.064,.052],[floor+.104,.032],[y-.278,.054],
      [y-.255,.069],[y-.201,.046],[y-.163,.061]
    ],7)
    body.wood.box(mahogany,f,u,(floor+y-.165)*.5,n,.043,y-floor-.165,.043)
    trim.iron.post(brass,f.point(u,n),floor,floor+.034,.053,.051,7)
  }
}

export function fittings(work:YardWork){
  chambers(work)
  counterwork(work)
  showcase(work,shelves,4.871,4)
  showcase(work,press,4.178,4)
  const {body}=work
  for(const [l,r,d] of [[left,9.987,1.034],[12.839,right,1.117]]){
    const x=(l+r)*.5,n=-(front+d)*.5
    body.wood.box(mahogany,axis,x,(sill+floor)*.5-.032,n,r-l-.074,sill-floor-.062,d-front-.116)
    body.wood.box(cherry,axis,x,sill-.036,n,r-l,.072,d-front)
    body.wood.box(lining,axis,x,sill+.006,n,r-l-.119,.012,d-front-.072)
  }
  table(work,along(point(8.694,2.117),point(8.694,4.244)),2.127,1.15,shelf)
  table(work,caseTable,3.319,.533,shelf)
  table(work,specimens,3.463,.907,shelf)
  table(work,shifted(axis,stand.x-stand.w*.5,-stand.d+stand.span*.5),stand.w,stand.span,floor+stand.top)
}

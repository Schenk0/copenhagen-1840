import {casement} from '../casement'
import {legend,sides} from '../mason'
import {course,rod} from '../moulding'
import {brass,chalk,frame,ivory,leaf} from '../nyhavn/lodging/joinery'
import type {YardWork} from '../wing'
import {axis,ceil,face,first,floor,gate,point,pos,room,stair} from './site'
import {count,run} from './plan'

const {left,mid,right,foot,head,front,back}=stair
const h=first*.5,rise=h/count,tread=run/count
const nut=0x5d331c,oak=0x966541,jet=0x35312b,ochre=0xe5cc9d,grey=0x878675
const {door,w}=room
export const near=door-w*.5,far=door+w*.5
export const l=gate.x-gate.half,r=gate.x+gate.half

export function boards({body}:YardWork,a:number,b:number,u:number,v:number,y:number){
  body.get('floorboards').quad(0xedc191,pos(a,y,u),pos(a,y,v),pos(b,y,v),pos(b,y,u),(b-a)*.39,(v-u)*.394)
}
function deck(work:YardWork,a:number,b:number,y:number){
  const u=(left+right)*.5,n=-(a+b)*.5
  work.body.get('whitewash').box(ivory,axis,u,y-.136,n,right-left,.176,b-a)
  work.body.wood.box(oak,axis,u,y-.036,n,right-left,.067,b-a)
  boards(work,left,right,a,b,y)
}

function finial({trim,body}:YardWork,x:number,y:number,d:number){
  const p=point(x,d)
  body.wood.box(nut,axis,x,y+.489,-d,.127,1.116,.127)
  for(const z of [.122,.788,.961])trim.wood.box(oak,axis,x,y+z,-d,.142,.037,.142)
  trim.iron.post(brass,p,y+1.031,y+1.09,.076,.031,10)
  trim.iron.post(brass,p,y+1.087,y+1.142,.042,.071,10)
  trim.iron.post(brass,p,y+1.139,y+1.192,.071,.036,10)
  trim.iron.post(brass,p,y+1.191,y+1.198,.036,.009,10)
}

function spindle({trim}:YardWork,x:number,d:number,y:number,end:number){
  const p=point(x,d)
  trim.iron.post(jet,p,y,end,.014,.01,6)
  trim.iron.post(jet,p,y,y+.142,.024,.021,6)
  trim.iron.post(jet,p,y+.141,y+.286,.027,.014,7)
  trim.iron.post(brass,p,y+.275,y+.308,.027,.022,7)
  trim.iron.post(jet,p,end-.148,end,.012,.029,7)
}

// The two flights of each storey turn around a common pair of newels.
// A narrow runner is held at the foot of every riser by a brass rod.
function flight(work:YardWork,i:number){
  const {body,trim}=work
  const sign=i%2?-1:1,base=h*i
  const a=sign>0?left:mid,b=sign>0?mid:right,x=(a+b)*.5
  const start=sign>0?foot:head,end=sign>0?head:foot
  const rail=mid-sign*.035,wall=sign>0?left:right
  const plaster=body.get('whitewash')
  plaster.quad(chalk,pos(a,base-.187,start),pos(b,base-.187,start),pos(b,base+h-.187,end),pos(a,base+h-.187,end))
  const u=wall+sign*.012
  plaster.quad(grey,pos(u,base,start),pos(u,base+.966,start),pos(u,base+h+.966,end),pos(u,base+h,end))
  rod(trim.wood,ivory,pos(u,base+.969,start),pos(u,base+h+.969,end),.027,6)
  for(const v of [rail,u]){
    body.wood.quad(nut,pos(v,base-.211,start),pos(v,base+.236,start),
      pos(v,base+h+.236,end),pos(v,base+h-.211,end))
    rod(trim.wood,oak,pos(v,base+.222,start),pos(v,base+h+.222,end),.03,7)
  }
  for(let j=0;j<count;j++){
    const d=start+sign*j*tread,y=base+(j+1)*rise
    const front=-d+sign*.026,centre=-d-sign*tread*.5+sign*.013
    body.wood.box(0x90613c,axis,x,y-rise*.5-.014,-d,b-a,rise+.047,.037)
    body.wood.box(0xb28152,axis,x,y-.029,centre,b-a,.055,tread+.039)
    rod(trim.wood,oak,axis.pos(a,y-.024,front),axis.pos(b,y-.024,front),.021,6)
    for(const [w,c,dn] of [[1.077,0x732f24,0],[.985,0xbb844c,.002],[.937,0x88392d,.004]]){
      const offset=sign*(dn+.023)
      body.get('whitewash').box(c,axis,x,y-rise*.5,front+offset*.452,w,rise+.005,.022+dn*2)
      body.get('whitewash').box(c,axis,x,y+.004+dn,centre+sign*.012,w,.012,tread+.033)
    }
    rod(trim.iron,brass,axis.pos(x-.554,y-rise+.025,front+sign*.028),axis.pos(x+.554,y-rise+.025,front+sign*.028),.012,7)
    for(const k of [.272,.778]){
      spindle(work,rail,d+tread*k*sign,y,y+.932+rise*(k-1))
    }
  }
  for(const [dy,r,c] of [[.961,.049,nut],[.928,.031,oak]]){
    rod(body.wood,c,pos(rail,base+dy,start),pos(rail,base+h+dy,end),r,9)
  }
  finial(work,mid,base,start)
}

// The last bay of the rear wing has a tall window at each half landing.
function courtyard(work:YardWork){
  const {body}=work,plaster=body.get('whitewash')
  const outside=10.903
  const w=1.644,f=face(mid,outside,mid-1,outside)
  const l=mid-w*.5,r=l+w
  function section(a:number,b:number,lo:number,hi:number){
    plaster.box(ochre,axis,(a+b)*.5,(lo+hi)*.5,-(back+outside)*.5,b-a,hi-lo,outside-back)
  }
  section(left,l,-.081,ceil)
  section(r,right,-.081,ceil)
  let bottom=-.081
  for(const z of [h,h+first]){
    const y=z+.782,H=2.541
    section(l,r,bottom,y)
    casement(work,f,{x:0,w,y,h:H},outside-back)
    bottom=y+H
  }
  section(l,r,bottom,ceil)
  section(left,right,ceil,13.448)
}

function stairHall(work:YardWork){
  const {body,trim}=work,plaster=body.get('whitewash')
  function partition(a:number,b:number,u:number,v:number,lo:number,hi:number,c=ochre){
    plaster.box(c,axis,(a+b)*.5,(lo+hi)*.5,-(u+v)*.5,b-a,hi-lo,v-u)
  }
  partition(left-.172,left,front,near,0,ceil)
  partition(left-.172,left,near,far,0,floor-.135)
  partition(left-.172,left,near,far,floor+2.628,ceil)
  partition(left-.172,left,far,back,0,ceil)
  partition(right,l,front,near,0,ceil)
  partition(right,l,far,back,0,ceil)
  partition(right,l,near,far,2.656,ceil)
  partition(left,right,front-.224,front,0,ceil)
  courtyard(work)
  partition(left,right,front,back,ceil,ceil+.167,ivory)
  partition(left,right,front,foot,-.114,.002,grey)
  // Two closed leaves on the blind landings and a door under the first return.
  const forward=face(right,front,left,front)
  for(const z of [0,first,floor]){
    for(const f of [forward,face(left,back,right,back)]){
      const y=f===forward?z:z+h
      if(y>=ceil-3.007)continue
      const length=right-left
      const height=f===forward?.961:.639
      body.wood.box(grey,f,length*.5,y+height*.5,.016,length,height,.036)
      course(trim.wood,ivory,f,0,length,y+height-.021,[[0,.054],[.028,.061],[.047,.031],[.063,0]])
      trim.wood.box(nut,f,length*.5,y+.072,.043,length,.144,.041)
      if(f===forward){
        frame(work,f,1.836,y,1.258,2.514)
        leaf(work,face(right-1.231,front+.046,right-2.453,front+.046),1.221,y+.023,2.468,ivory)
        continue
      }
    }
  }
  body.wood.box(0x74513a,axis,(mid+right)*.5,h*.5,-foot-.112,right-mid,h,.218)
  const closet=face(mid,foot,right,foot)
  frame(work,closet,.966,0,.956,1.804)
  leaf(work,face(mid+.499,foot-.047,right,foot-.047),.937,.009,1.783,0xaa9b78)
  for(const [a,b,y] of [[front,foot,first],[front,foot,floor],[head,back,h],[head,back,first+h]])deck(work,a,b,y)
  for(let i=0;i<4;i++)flight(work,i)
  for(const x of [mid,left+.081])finial(work,x,floor,foot)
  for(let i=1;i<13;i++)spindle(work,left+.081+i*(mid-left-.081)/13,foot,floor,floor+.955)
  rod(body.wood,nut,pos(left,floor+.96,foot),pos(mid,floor+.96,foot),.052,9)
}

function portal(work:YardWork,x:number,u:number,y:number,high:number){
  const {body,trim}=work
  const d=room.door
  frame(work,face(x,d,x,d+1),0,y,w,high)
  frame(work,face(u,d,u,d-1),0,y,w,high)
  const a=(x+u)*.5,b=x-u
  boards(work,u,x,near,far,y+.009)
  body.wood.box(chalk,axis,a,y+high,-d,b,.08,w)
  for(const s of sides){
    const v=d+s*(w*.5-.017)
    body.wood.box(0xe4d9bd,axis,a,y+high*.5,-v,b,high,.049)
    trim.wood.box(ivory,axis,a,y+.08,-v+s*.016,b,.151,.093)
    const hinge=y>1?u+.061:x-.061
    const to=y>1?hinge+.84:hinge-.84
    leaf(work,face(hinge,v-s*.054,to,v-s*.062),w*.5-.032,y+.025,high-.078,ivory)
    for(const h of [.261,1.976])trim.iron.post(brass,point(hinge,v-s*.081),y+h,y+h+.106,.013,.013,8)
  }
  for(const z of [x,u])trim.wood.box(nut,axis,z,y+.014,-d,.082,.036,w)
}

export function staircase(work:YardWork){
  const {body,trim}=work
  const {x,back:end}=gate
  const plaster=body.get('whitewash')
  stairHall(work)
  legend(trim,axis,x,4.553,.123,3.126,.432,['HOTEL ROYAL'])
  for(const [a,b] of [[.433,front],[back,end+.167]]){
    if(b>a)plaster.box(ochre,axis,l-.086,1.669,-(a+b)*.5,.172,3.338,b-a)
  }
  plaster.box(ochre,axis,r+.108,1.669,-(.433+end)*.5,.216,3.338,end-.433)
  plaster.box(ivory,axis,x,3.427,-(.433+end)*.5,r-l,.221,end-.433)
  plaster.box(ochre,axis,x,1.666,-end-.1,r-l,3.332,.2)
  const tiles=body.get('graniteSetts')
  tiles.quad(0xd0ab87,pos(l,.014,.392),pos(l,.014,end),pos(r,.014,end),pos(r,.014,.392),1.347,5.1)
  tiles.quad(0xccb293,pos(left,.009,front),pos(left,.009,foot),pos(right,.009,foot),pos(right,.009,front),2.174,1.489)
  for(const s of sides){
    const u=x+s*(gate.half-.061)
    leaf(work,face(u,.489,u,2.125),gate.half-.022,.022,2.605,0x4c5447)
    for(const d of [1.894,5.817,8.634]){
      const z=x+s*(gate.half-.049)
      body.stone.box(0xcab395,axis,z,1.588,-d,.117,3.168,.348)
      for(const y of [.205,2.767,3.041])trim.stone.box(ivory,axis,z,y,-d,.211,.126,.446)
    }
  }
  const yard=face(l,end,r,end)
  frame(work,yard,gate.half,0,2.106,2.792)
  for(const s of sides)leaf(work,face(x+s*1.042,end-.08,x,end-.08),1.039,.014,2.746,0x72583e)
  portal(work,l,right,0,2.656)
  portal(work,left,room.right,floor,2.628)
}

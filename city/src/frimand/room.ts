import {along,dist} from '../geometry'
import {panel} from '../joinery'
import {shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import type {YardWork} from '../wing'
import {axis,ceiling,counter,entry,floor,point,pos,room} from './plan'
import {brass,green,ink,ivory} from './street'

export const walnut=0x613323,cherry=0x915031,lining=0x42605a,oxblood=0x872d27
export const sill=1.002,table=floor+counter.h,tiers=[floor+.812,floor+1.443,floor+2.036]
const {left,right,front,back}=room
export const cases=[
  {f:along(point(.873,1.116),point(.873,back)),w:back-1.116,count:4},
  {f:along(point(9.114,back),point(9.114,1.383)),w:back-1.383,count:4},
  {f:shifted(axis,4.025,-5.319),w:5.076,count:5}
]
export const chart={f:shifted(axis,2.214,-5.437),y:floor+1.694,w:1.381,h:1.512}
export const atlasStand=shifted(axis,.879,-5.082)

function chamber({body,trim}:YardWork){
  const plaster=body.get('whitewash'),planks=body.get('floorboards')
  const w=right-left,d=back-front,mid=(left+right)*.5
  const corners=[point(left,front),point(left,back),point(right,back),point(right,front)]
  planks.quad(0xd0a47c,pos(left,floor,front),pos(left,floor,back),pos(right,floor,back),pos(right,floor,front),w*.388,d*.388)
  body.wood.box(ink,axis,mid,floor-.091,-(front+back)*.5,w+.04,.181,d+.029)
  plaster.box(0xf1e8ce,axis,mid,ceiling+.062,-(front+back)*.5,w+.085,.124,d+.139)
  for(const [i,t] of corners.entries()){
    const last=corners[(i+1)%4],f=along(t,last),span=dist(t,last)
    if(i!==3){
      plaster.box(0xc3cbb9,f,span/2,(floor+ceiling)/2,-.069,span+.066,ceiling-floor+.081,.138)
      body.wood.box(green,f,span/2,floor+.082,.016,span,.164,.066)
    }
    course(plaster,ivory,f,0,span,ceiling,[[-.128,-.009],[-.111,.05],[-.086,.053],[-.027,.113],[0,.124]])
    trim.wood.box(0x75837a,f,span/2,ceiling-.173,.006,span,.023,.019)
  }
  for(const [l,r] of [[left,entry.x-entry.w*.5-.109],[entry.x+entry.w*.5+.109,right]]){
    const x=(l+r)/2
    body.wood.box(walnut,axis,x,(floor+sill)*.5-.017,-.671,r-l-.064,sill-floor-.034,.581)
    body.wood.box(cherry,axis,x,sill-.034,-.623,r-l,.063,.789)
    body.wood.box(oxblood,axis,x,sill-.005,-.55,r-l-.042,.01,.891)
    const inner=along(point(r,1.012),point(l,1.012))
    const count=Math.ceil((r-l)/1.1)
    for(let i=0;i<count;i++)panel(trim.wood,inner,(i+.5)*(r-l)/count,floor+.324,-.049,(r-l)/count-.057,.471,cherry,walnut)
  }
}

function cabinet({body,trim}:YardWork,{f,w,count}:typeof cases[number]){
  const m=w*.5,span=w/count,y=tiers[0],top=floor+2.577
  body.wood.box(walnut,f,m,(floor+y)/2,-.218,w,y-floor,.426)
  body.wood.box(ink,f,m,floor+.055,-.201,w+.041,.11,.454)
  body.wood.box(lining,f,m,(y+top)/2,-.432,w,top-y,.043)
  body.wood.box(walnut,f,m,top,-.181,w+.096,.132,.529)
  course(trim.wood,cherry,f,-.067,w+.067,top,[
    [-.066,.063],[-.045,.098],[-.029,.073],[.022,.115],[.087,.139],[.098,.131]
  ])
  for(const h of tiers){
    body.wood.box(cherry,f,m,h-.023,-.214,w,.046,.452)
    trim.iron.box(brass,f,m,h-.017,.018,w,.008,.01)
  }
  for(let i=0;i<=count;i++){
    const u=i*span
    body.wood.box(walnut,f,u,(y+top)/2,-.198,.076,top-y,.48)
    trim.wood.box(cherry,f,u,(y+top)/2,.049,.043,top-y,.017)
    if(i===count)continue
    for(let j=0;j<3;j++){
      const x=u+span*.5,h=floor+.214+.219*j
      raised(trim.wood,j%2?0x834326:0x743726,f,x,h,-.007,span-.042,.196,.044,.014)
      trim.iron.box(brass,f,x,h,.046,.116,.039,.018)
      trim.wood.box(ivory,f,x,h,.057,.091,.028,.008)
      for(const s of sides){
        const q=x+s*span*.277
        rod(trim.iron,brass,f.pos(q,h,.033),f.pos(q,h,.084),.018,6)
      }
    }
  }
}

function chartPress({body,trim}:YardWork){
  const f=atlasStand,w=2.775
  body.wood.box(walnut,f,w*.5,floor+.426,-.354,w,.851,.633)
  body.wood.box(cherry,f,w*.5,table-.027,-.316,w+.069,.054,.691)
  body.wood.box(ink,f,w*.5,floor+.047,-.316,w,.094,.681)
  for(let j=0;j<7;j++){
    const h=floor+.144+j*.101
    raised(trim.wood,cherry,f,w*.5,h,-.033,w-.117,.087,.041,.009)
    for(const s of sides)trim.iron.box(brass,f,w*.5+s*.805,h,.016,.162,.024,.054)
  }
  const {f:edge,y,w:span,h}=chart,top=y+h*.5,bottom=y-h*.5
  body.wood.box(0xe5cc92,edge,0,y,-.021,span+.062,h+.014,.021)
  for(const v of [top,bottom])rod(body.wood,walnut,edge.pos(-span*.5-.174,v,0),edge.pos(span*.5+.174,v,0),.032,8)
  for(const s of sides)for(const d of [top,bottom]){
    const x=s*(span*.5+.142)
    rod(trim.iron,brass,edge.pos(x,d,0),edge.pos(x+s*.041,d,0),.038,7)
    if(d===top)rod(trim.wood,walnut,edge.pos(x,d,-.025),edge.pos(x,top+.033,-.36),.022,5)
  }
}

function desk({body,trim}:YardWork){
  const {left:a,right:b,front:u,back:v}=counter
  const f=shifted(axis,a,-u),w=b-a,d=v-u
  body.wood.box(walnut,f,w/2,floor+.421,-d/2,w-.087,.762,d-.109)
  body.wood.box(ink,f,w/2,floor+.061,-d/2,w-.021,.122,d-.047)
  body.wood.box(cherry,f,w/2,table-.057,-d/2,w,.112,d)
  body.wood.box(0xb67544,f,w/2,table-.017,-d/2,w+.038,.034,d+.037)
  course(trim.wood,walnut,f,0,w,table,[[-.157,-.059],[-.137,.029],[-.099,.028],[-.091,.011],[-.057,.011],[-.046,.029]])
  const span=(w-.119)/5
  for(let i=0;i<5;i++){
    const x=.059+span*(i+.5)
    panel(trim.wood,f,x,floor+.445,-.041,span-.073,.579,cherry,walnut)
    trim.iron.box(brass,f,x,floor+.657,.025,span-.268,.011,.007)
  }
  // Hinged hatch at the end of the counter, closed during the demonstration.
  const gate=along(point(a,back),point(a,v)),spanGate=back-v
  body.wood.box(walnut,gate,spanGate/2,.779,-.028,spanGate,.748,.064)
  body.wood.box(cherry,gate,spanGate/2,table,-.157,spanGate,.045,.317)
  for(const s of sides)trim.iron.box(brass,gate,spanGate-.133,table+.027,-.157+s*.092,.109,.011,.064)
}

export function fittings(work:YardWork){
  chamber(work)
  for(const rack of cases)cabinet(work,rack)
  chartPress(work)
  desk(work)
}

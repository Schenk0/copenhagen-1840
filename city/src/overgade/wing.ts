import {panes} from '../broend/joinery'
import {along,dist} from '../geometry'
import {arch,archFace,cornice,sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {pitched} from '../pitched'
import {beam} from '../timbers'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {axis,ceiling,entry,parcel,point,pos,room,width} from './plan'

const sand=0xe0c897,cream=0xe8ddbf,oak=0x71442d,green=0x345248
const wash=0xb6c4ac,ash=0x8e806b,iron=0x3b3429
const eave=6.522,bay=width/3,depth=10.025

function leaf({body,trim}:YardWork,x:number,street:boolean){
  const w=entry.w*.5-.046,y=entry.head-.058
  const side=x<entry.x?1:-1,z=street?.245:depth-.197
  const f=along(point(x,z),point(x,z+(street?1:-1)))
  body.wood.box(green,f,w*.5,y*.5+.031,0,w,y,.078)
  for(const s of sides){
    for(const [h,size] of [[.483,.622],[1.512,1.261]]){
      const face=s>0?f:along(f.point(w,0),f.point(0,0))
      raised(trim.wood,0x44695b,face,w*.5,h,.039,w-.244,size,.032,.014)
    }
    for(const h of [.223,1.949]){
      trim.iron.box(iron,f,w*.302,h,s*.065,w*.602,.045,.02)
      for(const u of [.057,.296,.581])
        rod(trim.iron,iron,f.pos(u,h,s*.068),f.pos(u,h,s*.09),.017,6)
    }
  }
  rod(trim.iron,iron,f.pos(w-.144,1.048,-.099),f.pos(w-.144,1.048,.099),.031)
  trim.iron.box(0xb58a52,f,w-.166,1.023,(street?1:-1)*side*.098,.145,.082,.046)
}

function archBay(work:YardWork,x:number,door:boolean){
  const {body,trim}=work,{w,head,rise}=entry
  const f=axis,p=f.pos,at=archFace(f,x,head,w*.5,rise)
  const plaster=body.get('whitewash')
  const opening={x,w,y:door?0:.724,h:head-(door?0:.724)}
  recess(plaster,f,opening,cream,room.front,true)
  arch(trim.stone,0xd4b589,at,.002,.166,-.035,.112,11)
  const light=body.get('crownGlass'),bar=head+.025
  const count=18
  // The spreaders in the fanlight meet the arch's intrados. Leave a
  // genuine opening through both thicknesses of plaster above the bars.
  for(let i=0;i<count;i++){
    const a=i*Math.PI/count,b=(i+1)*Math.PI/count
    const l=at(a,0,0),r=at(b,0,0)
    for(const n of [0,-room.front]){
      const u=at(a,0,n),v=at(b,0,n)
      plaster.quad(n?wash:sand,u,v,[v[0],head+rise+.001,v[2]],[u[0],head+rise+.001,u[2]])
    }
    plaster.quad(cream,l,r,at(b,0,-room.front),at(a,0,-room.front))
    light.tri(0xd8d4b8,p(x,head,-.121),at(b,0,-.121),at(a,0,-.121))
    rod(body.wood,green,at(a,0,-.117),at(b,0,-.117),.036,5)
    if(i>0&&i%3===0)rod(trim.wood,cream,p(x,head,-.123),at(a,0,-.123),.021,5)
  }
  body.wood.box(green,f,x,bar,-.105,w+.088,.146,.182)
  for(const s of sides){
    const u=x+s*w*.5
    body.stone.box(ash,f,u+s*.078,.176,.041,.272,.389,.297)
    body.stone.box(cream,f,u+s*.079,head-.054,.048,.329,.123,.259)
    body.wood.box(green,f,u,head*.5,-.106,.094,head,.161)
    if(door)leaf(work,u-s*.052,true)
  }
  if(door)return
  panes(work,f,opening,-.117,green,5,4)
  body.stone.box(ash,f,x,.671,.011,w+.233,.112,.341)
  body.wood.box(oak,f,x,.679,-room.front+.026,w+.139,.118,.282)
}

function street(work:YardWork){
  const {body,trim}=work
  const bays=[bay*.5,entry.x,bay*2.5]
  const doors=bays.map((x,i)=>{
    const y=i===1?0:.724
    return {x,w:entry.w,y,h:entry.head+entry.rise-y}
  })
  const windows=Array.from({length:5},(_,i)=>({x:width*(i+.5)/5,w:1.021,y:4.021,h:1.681}))
  pierced(body.get('render'),axis,width,sand,eave,[...doors,...windows])
  pierced(body.get('whitewash'),shifted(axis,0,-room.front),width,wash,ceiling,doors)
  for(const [i,x] of bays.entries())archBay(work,x,i===1)
  for(const [i,o] of windows.entries())
    sash(body,trim,axis,{...o,width:o.w,id:1861+i,frame:cream})
  for(const [a,b] of [[0,entry.x-entry.w*.5],[entry.x+entry.w*.5,width]]){
    body.stone.box(0x756451,axis,(a+b)*.5,.161,.014,b-a,.391,.089)
  }
  course(body.stone,cream,axis,0,width,3.456,[[-.162,-.03],[-.139,.062],[-.023,.081],[.003,.149],[.065,.149],[.103,-.041]])
  cornice(body,axis,width,eave,cream)
}

function yard(work:YardWork){
  const {body,trim}=work,{w,head,x}=entry
  const f=along(point(width,depth),point(0,depth))
  const o={x,w,y:0,h:head}
  const windows:Hole[]=[bay*.5,bay*2.5].map(x=>({x,w:2.315,y:.81,h:1.587}))
  const top=Array.from({length:9},(_,i)=>({x:(i+.5)*width/9,w:.73,y:4.041,h:1.56}))
  pierced(body.get('render'),f,width,0xc3896c,eave,[o,...windows,...top])
  const thickness=depth-room.back
  pierced(body.get('whitewash'),shifted(f,0,-thickness),width,wash,ceiling,[o,...windows])
  recess(body.wood,f,o,oak,thickness)
  for(const q of windows){
    recess(body.get('whitewash'),f,q,cream,thickness)
    panes(work,f,q,-.103,green,5,3)
    body.wood.box(oak,f,q.x,q.y-.046,-.158,q.w+.146,.11,.603)
  }
  for(const s of sides)leaf(work,x+s*(w*.5-.053),false)
  for(const [i,o] of top.entries())sash(body,trim,f,{...o,width:o.w,id:1921+i,frame:green,small:false})
  for(const y of [2.484,3.253,3.916,5.727,eave-.126])
    body.wood.box(oak,f,width*.5,y,.023,width,.14,.118)
  for(let i=0;i<=9;i++){
    const low=i%3?3.311:0
    body.wood.box(oak,f,width*i/9,(eave+low)*.5,.019,.106,eave-low,.129)
  }
  for(const s of sides)body.wood.box(oak,f,x+s*(w*.5+.053),1.239,.021,.154,2.482,.151)
  for(const [a,b] of [[0,2.956],[6.055,width]])body.wood.box(oak,f,(a+b)*.5,.096,.014,b-a,.201,.166)
  // Close the sliver against the oblique party wall of the next plot.
  const g=along(parcel.h,point(0,depth))
  wall(body.get('render'),0xb87f63,g,0,dist(parcel.h,point(0,depth)),-.05,eave)
}

function roof({body}:YardWork){
  const {e,d,g,h}=parcel
  pitched(body,[e,d,g,h],eave,4.039,0xa25136,.016)
  for(const [i,x] of [1.617,width*.5,7.412].entries()){
    const a=eave+.394,z=eave+1.489,w=.806
    const p=axis.pos
    glass(body.panes,cream,1900+i,p(x-w,a,-.837),p(x-w,z,-.837),
      p(x+w,z,-.837),p(x+w,a,-.837),mezzanine)
    body.wood.box(green,axis,x,a,-.858,1.842,.132,.243)
    for(const s of sides){
      const u=x+s*w
      body.wood.box(green,axis,u,(z+a)*.5,-.837,.097,z-a,.163)
      body.wood.quad(green,p(u,a,-.854),p(u,z,-.854),p(u,z+.89,-3.69),p(u,a,-3.69))
    }
    body.wood.box(cream,axis,x,z,-.802,1.918,.13,.314)
    body.roof.quad(0xad5436,p(x-.955,z+.044,-.612),p(x-.955,z+1.06,-3.868),
      p(x+.955,z+1.06,-3.868),p(x+.955,z+.044,-.612),.919,1.7)
  }
  for(const [u,v] of [[e,h],[g,d]]){
    wall(body.get('render'),0xd2b081,along(u,v),0,dist(u,v),-.051,eave,-.021)
  }
}

function inside(work:YardWork){
  const {body,trim}=work,{left,right,front,back}=room
  const f=axis,plaster=body.get('whitewash')
  const d=back-front,w=right-left,x=(left+right)*.5,m=(front+back)*.5
  plaster.box(0xe4dbba,f,x,ceiling+.091,-m,w+.221,.182,d+.058)
  body.get('floorboards').quad(0xc29461,pos(left,.019,front),pos(left,.019,back),
    pos(right,.019,back),pos(right,.019,front),w*.423,d*.378)
  for(const s of sides){
    const u=s<0?left:right
    plaster.box(wash,f,u+s*.079,ceiling*.5,-m,.158,ceiling,d+.071)
    body.wood.box(0x506357,f,u-s*.009,.468,-m,.041,.937,d)
    trim.wood.box(0x4a4835,f,u-s*.032,.098,-m,.071,.184,d)
    trim.wood.box(0x627062,f,u-s*.019,.951,-m,.083,.086,d)
    const z=s<0?front:back
    body.wood.box(0x7d5231,f,entry.x,.024,-z,entry.w,.047,.171)
  }
  for(let i=0;i<7;i++){
    const v=.564+i*1.488
    beam(body.wood,0x9e754c,pos(left,ceiling-.087,v),pos(right,ceiling-.087,v),.152,.209,.013)
  }
}

export function sideHouse(work:YardWork){
  street(work)
  yard(work)
  roof(work)
  inside(work)
}

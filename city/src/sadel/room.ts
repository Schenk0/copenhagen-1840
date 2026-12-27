import {along,dist,type Frame} from '../geometry'
import {casing,dado,panel} from '../joinery'
import {shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {chalk} from '../nyhavn/lodging/joinery'
import type {YardWork} from '../wing'
import {brass,oak,walnut} from './leather'
import {axis,bench,ceiling,cutting,entry,floor,point,pos,room,screenRail,steps} from './plan'
import {blue,cream} from './street'

const {left,front,back,right,partition,return:side,gap}=room
const sage=0x6a8076,putty=0xc6b89a,maple=0xb8814d
export const stock=along(point(left,0),point(left,1))
export const dresser=shifted(axis,0,-partition)

// Borrow a second light from the yard. A timber screen and glazed
// overlight preserve the full width of the passage to the cutting table.
function screen({body,trim}:YardWork){
  const w=gap-left,x=left+w*.5,y=floor+.918,h=screenRail
  const head=ceiling-.198,f=dresser
  function lights(l:number,r:number,a:number,b:number,cols:number,rows:number){
    const p=f.pos
    body.get('crownGlass').quad(0xc5cbbc,p(l,a,0),p(l,b,0),p(r,b,0),p(r,a,0),cols,rows)
    for(let i=1;i<cols;i++)body.wood.box(putty,f,l+i*(r-l)/cols,(a+b)*.5,0,.027,b-a,.054)
    for(let j=1;j<rows;j++)body.wood.box(putty,f,(l+r)*.5,a+j*(b-a)/rows,0,r-l,.027,.059)
  }
  body.wood.box(sage,f,x,(floor+y)*.5,0,w,y-floor,.106)
  body.wood.box(sage,f,x,y,0,w,.121,.189)
  const reverse=along(f.point(gap,0),f.point(left,0))
  for(let i=0;i<3;i++){
    const u=w*(i+.5)/3
    for(const [g,v] of [[f,left+u],[reverse,u]] as const)raised(trim.wood,sage,g,v,floor+.46,.051,w/3-.148,.621,.024,.021)
    if(i)body.wood.box(sage,f,left+w*i/3,(head+y)*.5,0,.069,head-y,.112)
  }
  lights(left,gap,y,h,6,4)
  lights(left,gap,h,head,6,1)
  lights(gap,side,h,head,4,1)
  for(const u of [left+.043,gap-.059,side+.046]){
    body.wood.box(sage,f,u,(ceiling+floor)*.5,0,.121,ceiling-floor,.163)
    trim.wood.box(cream,f,u,(ceiling+floor)*.5,.087,.021,ceiling-floor,.015)
  }
  body.wood.box(sage,f,(left+side)*.5,h,0,side-left+.134,.101,.148)
  body.wood.box(sage,f,(left+side)*.5,ceiling-.096,0,side-left+.103,.227,.157)
  body.wood.box(walnut,f,(gap+side)*.5,floor+.004,0,side-gap,.014,.134)
}

function walls(work:YardWork){
  const {body,trim}=work
  const plaster=body.get('whitewash'),planks=body.get('floorboards')
  const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
  const w=right-left
  planks.quad(0xe4c099,pos(left,floor,front),pos(left,floor,back+.023),
    pos(right,floor,back+.023),pos(right,floor,front),w*.414,(back+.023-front)*.387)
  planks.quad(0xc79462,pos(l,floor,steps.end),pos(l,floor,front),
    pos(r,floor,front),pos(r,floor,steps.end),entry.w*.414,.087)
  body.wood.box(walnut,axis,(left+right)*.5,floor-.087,-(front+back)*.5,w+.08,.169,back-front+.088)
  plaster.box(chalk,axis,(left+right)*.5,ceiling+.088,-(front+back)*.5,w+.136,.176,back-front+.154)
  const ends=[point(left,front),point(left,back),point(side,back),point(side,partition),point(right,partition),point(right,front)]
  for(const [i,a] of ends.entries()){
    const b=ends[(i+1)%ends.length],f=along(a,b),w=dist(a,b)
    if(i!==1&&i!==5)wall(plaster,blue,f,-.023,w+.025,floor-.07,ceiling+.037)
    course(plaster,cream,f,0,w,ceiling,[[-.137,.005],[-.124,.049],[-.091,.066],[-.041,.103],[-.027,.149],[.005,.161]])
    trim.wood.box(sage,f,w*.5,ceiling-.169,.008,w,.022,.021)
    if(i===5){
      for(const [u,v] of [[0,right-r-.012],[right-l+.012,w]])dado(body,trim,f,u,v,floor,.531,sage)
    }else if(i===2){
      const x=3.427
      for(const [u,v] of [[0,x-.613],[x+.613,w]])dado(body,trim,f,u,v,floor,.643,sage)
      casing(body,trim,f,x,floor,.949,2.067,putty)
      body.wood.box(sage,f,x,floor+1.033,.026,.964,2.067,.041)
      for(const [y,h] of [[.405,.59],[1.405,1.076]])panel(trim.wood,f,x,floor+y,.045,.737,h,putty,sage)
      trim.iron.box(brass,f,x+.381,floor+1.043,.067,.041,.183,.017)
      rod(trim.iron,brass,f.pos(x+.381,floor+1.092,.069),f.pos(x+.381,floor+1.092,.139),.019)
      rod(trim.iron,brass,f.pos(x+.381,floor+1.092,.139),f.pos(x+.274,floor+1.092,.155),.017)
    }else dado(body,trim,f,0,w,floor,.616,sage,i!==3)
  }
  for(const d of [1.761,3.98,7.828,9.862]){
    const x=d<partition?right:side
    body.wood.box(putty,axis,(x+left)*.5,ceiling-.052,-d,x-left,.106,.167)
    trim.wood.box(cream,axis,(x+left)*.5,ceiling-.112,-d,x-left,.017,.127)
  }
  screen(work)
}

function table({body,trim}:YardWork,{x,d,w,span,h}:typeof bench,front:boolean){
  const g=along(point(x,d),point(x+(front?-1:1),d)),y=floor+h
  const count=front?4:5
  for(let i=0;i<count;i++)body.wood.box(i%2?maple:0xc38f58,g,0,y-.029,(i+.5)*span/count-span*.5,w,.058,span/count-.003)
  body.wood.box(oak,g,0,y-.149,0,w-.166,.187,span-.139)
  for(const s of sides){
    const u=s*(w*.5-.129)
    for(const t of sides){
      const n=t*(span*.5-.116)
      body.wood.box(oak,g,u,floor+h*.46,n,.097,h*.92,.096)
      trim.wood.box(walnut,g,u,floor+.07,n,.104,.133,.103)
    }
    body.wood.box(walnut,g,u,floor+.214,0,.083,.093,span-.204)
  }
  body.wood.box(oak,g,0,floor+.214,0,w-.196,.097,.083)
  for(const i of [-1,0,1]){
    const u=i*(w-.438)/3,n=span*.5-.07
    raised(trim.wood,i?0x966037:maple,g,u,y-.149,n,(w-.499)/3,.162,.024,.012)
    rod(trim.iron,brass,g.pos(u,y-.146,n+.023),g.pos(u,y-.146,n+.061),.018,8)
    trim.iron.box(brass,g,u,y-.146,n+.066,.067,.042,.016)
  }
}

function drawers({body,trim}:YardWork){
  const f=dresser,x=8.759,w=2.587
  body.wood.box(walnut,f,x,floor+.463,.324,w,.907,.589)
  body.wood.box(oak,f,x,floor+.068,.335,w+.065,.143,.651)
  body.wood.box(maple,f,x,floor+.937,.343,w+.086,.067,.686)
  for(let j=0;j<3;j++)for(let i=-1;i<=1;i++){
    const u=x+i*w/3,y=floor+.273+j*.249
    raised(trim.wood,(i+j)%3?0x855536:0x95623c,f,u,y,.619,w/3-.012,.238,.034,.017)
    for(const s of sides){
      const a=u+s*.203
      trim.iron.box(brass,f,a,y,.661,.119,.052,.016)
      rod(trim.iron,brass,f.pos(a,y,.667),f.pos(a,y-.008,.705),.016)
      rod(trim.iron,brass,f.pos(a-.041,y-.008,.705),f.pos(a+.041,y-.008,.705),.013)
    }
  }
  body.wood.box(walnut,f,x,floor+1.71,.045,w-.077,1.506,.065)
  for(const i of [-1,-.307,.307,1])body.wood.box(oak,f,x+i*(w*.5-.066),floor+1.71,.238,.058,1.502,.408)
  for(const h of [1.557,2.006,2.443])body.wood.box(oak,f,x,floor+h,.237,w-.07,.047,.438)
  course(trim.wood,maple,f,x-w*.5,x+w*.5,floor+2.463,[[-.058,.429],[-.04,.46],[-.01,.471],[.042,.503],[.044,.004]])
  const a=stock,m=8.078
  for(const s of sides)for(const n of [.112,.53])body.wood.box(walnut,a,m+s*1.319,floor+1.052,n,.089,2.104,.094)
  for(const h of [.178,.776,1.385,2.069]){
    body.wood.box(oak,a,m,floor+h,.311,2.766,.054,.609)
    trim.wood.box(maple,a,m,floor+h,.608,2.756,.079,.023)
  }
}

export function fittings(work:YardWork){
  walls(work)
  table(work,bench,true)
  table(work,cutting,false)
  drawers(work)
}

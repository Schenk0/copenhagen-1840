import {type Batch,type Frame} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {type Chapel,ash,brass,cream,dark,deep,gable,grey,iron,limestone,oak,sandstone} from './craft'
import {plinth} from './site'

function lights(glass:Batch,source:Batch,f:Frame,x:number,low:number,r:number,top:number,n:number,round:boolean){
  const at=f.pos
  for(const b of [glass,source]){
    const c=b===glass?0xc0ced1:0xffffff
    b.quad(c,at(x-r,low,n),at(x-r,top,n),at(x+r,top,n),at(x+r,low,n),6,10)
    if(!round)continue
    for(let i=0;i<20;i++){
      const p=(j:number)=>at(x+r*Math.cos(j*Math.PI/20),top+r*Math.sin(j*Math.PI/20),n)
      b.tri(c,at(x,top,n),p(i),p(i+1))
    }
  }
}

export function opening(w:Chapel,f:Frame,x:number,low:number,top:number,r:number,round:boolean,n=-.28){
  const {body,trim,fine}=w, h=top-low
  const p=f.pos
  const c=0x594637
  const bars=round?8:6, rows=round?12:h>3?9:5
  lights(body.get('crownGlass'),w.windows,f,x,low,r,top,n,round)
  for(let i=0;i<=bars;i++){
    const u=r*(i*2/bars-1),y=round?Math.sqrt(Math.max(0,r*r-u*u)):0
    const major=i===0||i===bars||i===bars*.5
    const b=major?trim:fine
    b.wood.box(c,f,x+u,low+(h+y)*.5,n+.016,major?.098:.036,h+y+.018,major?.19:.06)
  }
  for(let i=0;i<=rows;i++){
    const level=low+i*h/rows
    const major=i===0||i===rows||i===Math.floor(rows*.5)||rows>7&&i%3===0
    const b=major?trim:fine
    b.wood.box(c,f,x,level,n+.034,2*r+.029,major?.084:.031,major?.123:.047)
  }
  if(round){
    const at=(t:number)=>p(x+r*Math.cos(Math.PI*t/20),top+r*Math.sin(Math.PI*t/20),n+.038)
    for(let i=0;i<20;i++)rod(trim.wood,c,at(i),at(i+1),.064,6)
    for(const q of [.25,.5,.75]){
      const dx=Math.sqrt(1-q*q)*r
      trim.wood.box(c,f,x,top+r*q,n+.052,dx*2,.044,.061)
    }
  }
  body.stone.box(deep,f,x,low-.072,.023,2*r+.328,.152,.492)
  trim.stone.box(grey,f,x,low-.032,.172,2*r+.417,.063,.247)
}

export function leaf(w:Chapel,f:Frame,u:number,n:number,low:number,width:number,h:number,paint:number,parts=4){
  const {body,trim,fine}=w
  const mid=low+h/2
  body.wood.box(paint,f,u,mid,n,width,h,.126)
  for(const s of sides){
    const x=u+s*(width*.5-.089)
    trim.wood.box(paint,f,x,mid,n+.073,.169,h,.072)
    trim.wood.box(dark,f,x+s*.064,mid,n+.101,.02,h,.048)
    for(let j=0;j<=parts;j++){
      const v=low+.107+(h-.214)*j/parts
      trim.wood.box(paint,f,u,v,n+.077,width-.149,.182,.065)
      fine.iron.post(brass,f.point(x,n+.132),v-.038,v+.034,.047,.044,9)
      rod(fine.iron,brass,f.pos(x,v,n+.093),f.pos(x,v,n+.152),.047,9)
    }
  }
  for(let j=0;j<parts;j++){
    const v=low+.127+(h-.254)*(j+.5)/parts
    const wide=width-.359,step=(h-.254)/parts-.195
    raised(trim.wood,paint,f,u,v,n+.062,wide,step,.082,.043)
    raised(fine.wood,paint,f,u,v,n+.143,wide-.123,step-.122,.021,.01)
  }
}

// Stone portal in a rusticated surround. The side doors are open, the
// east door into the passage behind the altar is secured.
export function sidePortal(w:Chapel,f:Frame,width:number,steps:number,closed=false){
  const {body,trim,fine}=w
  const h=4.861,base=plinth
  const run=steps===8?.346:.351
  for(let i=0;i<steps;i++){
    const height=base*(steps-i)/steps
    const z=(i+.5)*run
    body.stone.box(i%2===0?0xab8171:0xa27869,f,0,height*.5-.014,z,3.713+i*.118,height+.028,run+.009)
    trim.stone.box(0xc39680,f,0,height-.032,z+run*.49,3.714+i*.119,.063,.069)
  }
  for(const s of sides){
    const x=s*(width+.498)
    for(let i=0;i<9;i++){
      const y=.323+i*.547
      const scale=closed?1.12-.019*i:i%2===0?1:.884
      raised(body.stone,i===0?grey:sandstone,f,x,y,.007,scale,.541,.498,.017)
    }
    trim.stone.box(cream,f,s*(width+.043),h*.507,.487,.117,h,.08)
    if(closed)leaf(w,f,s*width*.5,-.029,base,width-.011,3.521,0x35312b)
  }
  const b=body.stone
  b.box(sandstone,f,0,h-.232,.207,width*2+.187,.602,.57)
  const p=f.pos
  for(let i=-2;i<3;i++){
    const q=(k:number,t:number)=>p((k+.5)*(.403+.129*t),h-.565+.527*t,.523)
    trim.stone.quad(i===0?limestone:sandstone,q(i-1,0),q(i-1,1),q(i,1),q(i,0))
    rod(fine.stone,deep,q(i,0),q(i,1),.011,4)
  }
  gable(body,f,0,h+.281,.608,width+1.173,.871,sandstone)
  course(trim.stone,limestone,f,-width-1.177,width+1.177,h,[[-.03,.024],[-.03,.653],[.193,.663],[.223,.763],[.249,.761],[.268,.079]])
  for(let i=-3;i<=3;i++)trim.stone.box(limestone,f,i*.637,h+.099,.731,.193,.227,.221)
  body.wood.box(dark,f,0,4.031,-.084,width*2,.143,.226)
  for(const s of sides)trim.wood.box(ash,f,s*(width-.039),2.44,-.072,.083,3.71,.123)
  if(!closed){
    for(const s of sides){
      const offset=s*(width-.076),v=width*.496
      const door={...f,
        point:(u:number,n:number)=>f.point(offset+n*s,-.067-u*s),
        pos:(u:number,y:number,n:number)=>f.pos(offset+n*s,y,-.067-u*s)}
      leaf(w,door,v*s,0,base,width-.168,3.355,0x3f4339,3)
    }
  }
  const glass=body.get('crownGlass')
  glass.quad(0xdac6a6,p(-width,4.073,-.089),p(-width,4.392,-.089),p(width,4.392,-.089),p(width,4.073,-.089))
  for(let i=0;i<8;i++){
    const a=width*(i*.25-1)
    for(const s of sides)rod(trim.iron,iron,p(a,4.249+.151*s,-.046),p(a+.25*width,4.249-.151*s,-.046),.014,5)
  }
  if(closed)for(const y of [base+.328,base+2.856])trim.iron.box(iron,f,0,y,.057,width*2,.061,.041)
}

export function panels(w:Chapel,f:Frame,u:number,v:number,n:number,r:number,h:number){
  const {trim}=w
  for(const s of sides){
    leaf(w,f,u+s*r*.5,n,v,r-.016,h,oak)
    trim.wood.box(ash,f,u+s*(r+.07),v+h*.5,n+.086,.173,h,.134)
    trim.iron.box(brass,f,u+s*.133,v+1.216,n+.217,.099,.272,.06)
  }
}

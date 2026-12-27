import {DoubleSide,MeshLambertMaterial} from 'three'
import {along,Batch,frame,type Frame,type P,random} from '../geometry'
import {Work,shifted,wall,sides} from '../mason'
import {paint} from '../materials'
import {course,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {ceiling,head,opening,wall as thickness} from './elephant'
import {bay,door,elephant,isOpen,type Row} from './site'

const washes=[0xeadcbd,0xdec9a3,0xe8ddc8,0xe4d2ae,0xe9d5af,0xe2d6c3]
const paints=[0x46534a,0x45473c,0x415344,0x6a392a]
const shutters=[0x7d4134,0x753326,0x824035,0x653a2b]
const base=0x423731,cream=0xeeddbd,brick=0x96432d
const plaque=paint(1024,512,g=>{
  g.fillStyle='#192731'
  g.fillRect(0,0,1024,512)
  g.fillStyle='#f6e8cd'
  g.strokeStyle='#cec4a5'
  g.font='bold 41px Georgia, serif'
  g.textAlign='center'
  g.textBaseline='middle'
  for(let i=0;i<64;i++){
    const x=(i%8)*128,y=(i>>3)*64
    g.strokeRect(x+5,y+4,118,56)
    g.fillText(String(i+1),x+64,y+34)
  }
},8)
const plates=new MeshLambertMaterial({map:plaque,side:DoubleSide,vertexColors:true})

function number(b:Batch,f:Frame,x:number,k:number,h=2.14){
  const u=(k-1)%8/8,v=1-Math.ceil(k/8)/8
  const p=(s:number,t:number)=>f.pos(x+s*.128,h+t*.072,.038)
  // Seen head on, +u on the house runs towards the left.
  const a=p(1,-1),d=p(1,1),e=p(-1,1),g=p(-1,-1)
  b.tri(0xffffff,a,d,e,[u,v],[u,v+.125],[u+.125,v+.125])
  b.tri(0xffffff,a,e,g,[u,v],[u+.125,v+.125],[u+.125,v])
}

// Two leaves open over the sill. The hinge, stay and glazing turn
// together, so a view from the wheel looks straight into the street.
function casement({body,trim}:YardWork,f:Frame,o:Hole,ink:number,swing:boolean){
  const {x,y,w,h}=o
  recess(body.get('whitewash'),f,o,cream,thickness)
  body.wood.box(cream,f,x,y-.038,-.271,w+.136,.079,.364)
  for(const s of sides){
    const u=x+s*(w/2-.021),top=y+h
    const leaf=swing?along(f.point(u,-.055),f.point(u-.174*s,.424)):along(f.point(u,-.124),f.point(x,-.124))
    const span=w*.5-.028,p=leaf.pos
    body.wood.box(ink,f,u,y+h*.5,-.106,.054,h+.056,.169)
    body.wood.box(ink,f,x,y+(s+1)*h*.5,-.107,w,.062,.166)
    trim.wood.box(cream,f,u+s*.051,y+h*.5,-thickness,.09,h+.077,.061)
    body.get('crownGlass').quad(0xcfdad7,p(0,y,0),p(0,top,0),p(span,top,0),p(span,y,0),2,4)
    for(let i=0;i<3;i++)body.wood.box(ink,leaf,i*span*.5,y+h*.5,0,i===1?.018:.034,h,.044)
    for(let i=0;i<5;i++)body.wood.box(ink,leaf,span*.5,y+i*h*.25,0,span,i%4?.021:.045,.043)
    if(swing)rod(trim.iron,base,f.pos(x+s*.123,y+.04,-.048),p(span-.033,y+.048,0),.009,5)
  }
}

function window(w:YardWork,f:Frame,o:Hole,id:number,ink:number,isRoom=false){
  const {x,y,h,w:width}=o
  const l=x-width/2,r=x+width/2
  const p=f.pos
  recess(w.body.get('render'),f,o,0xc0ad8e,.143)
  if(!isRoom){
    glass(w.body.panes,ink,id,p(l,y,-.132),p(l,y+h,-.132),p(r,y+h,-.132),p(r,y,-.132),
      width<.65?mezzanine:-1,true)
  }else{
    // Transparent to light and to eyes on the street.
    w.body.get('crownGlass').quad(0xcfdad7,p(l,y,-.132),p(l,y+h,-.132),p(r,y+h,-.132),p(r,y,-.132),4,4)
    const lead=w.body.wood
    for(let i=0;i<=4;i++){
      const thick=i%2===0?.049:.021
      lead.box(ink,f,l+width*i/4,y+h/2,-.12,thick,h,.059)
      lead.box(ink,f,x,y+h*i/4,-.131,width,i===0||i===4?.068:.023,.054)
    }
  }
}

function shuttersAt(w:YardWork,f:Frame,o:Hole,tone:number,closed:boolean){
  const {x,w:width,y,h}=o
  for(const s of sides){
    const l=closed?x+s*.008:x+s*(width*.5+.054)
    const r=l+s*width*.497
    wall(w.body.wood,tone,f,Math.min(l,r),Math.max(l,r),y,y+h,.044)
    const p=f.pos
    w.trim.wood.quad(tone,p(r,y,0),p(r,y+h,0),p(r,y+h,.045),p(r,y,.045))
    w.trim.wood.quad(tone,p(l,y+h,.045),p(l,y+h,0),p(r,y+h,0),p(r,y+h,.045))
    for(const level of [y+.09,y+h-.09]){
      const a=closed?r:l
      const b=a+s*(closed?-.35:.35)
      wall(w.trim.wood,0x463930,f,Math.min(a,b),Math.max(a,b),level,level+.038,.051)
    }
    for(let i=1;i<4;i++){
      const t=l+(r-l)*i*.25
      wall(w.trim.wood,0x402921,f,t,t+.006,y,y+h,.047)
    }
  }
}

function facade(w:YardWork,r:Row,numbers:Batch,back:boolean){
  const {width,f:street,deep,count,seed,eaves,tall}=r
  const f=back?frame(street.point(width,-deep),-street.dx,-street.dz):street
  const tone=washes[(seed*13+3)%washes.length]
  const rng=random(seed*3761+917)
  const span=width/count
  const render=w.body.get('render')
  for(let i=0;i<count;i++){
    const i0=back?count-1-i:i
    const here=shifted(f,i*span,0)
    const x=back?width-door(r,i0)-i*span:door(r,i0)-i*span
    const flip=x>span*.5
    const id=216*seed+4*i
    const open=isOpen(r,i0),walkIn=open&&tall
    const light=paints[rng()<.5?seed%3:Math.floor(rng()*paints.length)]
    const red=shutters[Math.floor(rng()*shutters.length)]
    const colour=rng()<.112?washes[Math.floor(rng()*washes.length)]:tone
    const sill=tall?.836:.861
    const hole:Hole={x,y:-.04,w:2*opening,h:walkIn?head+.04:2.037}
    const holes:Hole[]=[hole]
    const pane=(u:number,y:number,width:number,h:number,blind=false)=>{
      const o={x:span*(flip?1-u:u),y,w:width,h}
      holes.push(o)
      if(open&&r===elephant.l&&y<3)casement(w,here,o,light,!back&&u===.452)
      else window(w,here,o,id+holes.length-1,light,open&&!tall)
      if(blind){
        const shut=(!open||walkIn)&&rng()<.096
        shuttersAt(w,here,o,red,shut&&!open)
      }
    }
    pane(.452,sill,tall?1.128:1.215,tall?1.329:1.112,!back)
    pane(.794,sill,tall?1.128:1.215,tall?1.329:1.112,!back)
    if(tall){
      pane(.189,3.396,1.083,1.321)
      pane(.452,3.396,1.083,1.321)
      pane(.794,3.396,1.083,1.321)
    }
    const mid=span*.5
    pierced(render,here,span,colour,eaves,holes,-.042)
    if(walkIn&&r===elephant.l)
      pierced(w.body.get('whitewash'),shifted(here,0,-thickness),span,back?0xdddfc8:0xf1dfbc,ceiling,holes.slice(0,3))
    const l=x-opening,u=x+opening
    wall(w.body.wood,base,here,0,l,-.04,.267,.009)
    wall(w.body.wood,base,here,u,span,-.04,.267,.009)
    if(!back)number(numbers,here,x,r.first+r.direction*i0,walkIn?head+.159:2.14)
    recess(render,here,hole,0xbfa487,walkIn?thickness:open?.264:.133)
    // Keep the following bays on their original sequence of finishes.
    if(walkIn&&!back)rng()
    if(!open){
      const paint=back||rng()>.63?light:red
      wall(w.body.wood,paint,here,l,u,0,1.998,-.129)
      wall(w.trim.wood,base,here,l,u,.999,1.016,-.116)
      for(const a of [l,u])wall(w.trim.wood,paint,here,a-.051,a+.053,.021,2.03,-.001)
      for(let j=1;j<7;j++){
        const a=l+hole.w*j/7
        wall(w.trim.wood,base,here,a,a+.007,.026,1.959,-.124)
      }
      w.trim.wood.box(0x413b30,here,x+(flip?.445:-.445),.859,-.077,.158,.046,.095)
      w.trim.stone.box(0xa19781,here,x,.042,.083,hole.w+.102,.102,.434)
    }
    if(!back&&i%3===0){
      const t=mid-span*.491
      w.trim.wood.box(0x5b4634,here,t,.226,.389,.137,.491,.157)
    }
  }
  course(w.body.stone,cream,f,-.061,width+.061,eaves,[[-.179,-.084],[-.127,.106],[-.034,.201],[.038,.246],[.073,-.03]])
  if(!back){
    const n=1.233
    wall(w.trim.stone,0x665a4c,f,0,width,-.015,.056,n)
    for(const s of sides)w.trim.stone.box(0x857663,f,width/2,.016,n+s*.155,width,.071,.104)
    w.trim.get('water').quad(0xffffff,f.pos(0,.01,n-.12),f.pos(0,.01,n+.12),f.pos(width,.01,n+.12),f.pos(width,.01,n-.12),width,1)
  }
}

function gables(w:YardWork,r:Row){
  const {f,width,eaves,deep,tall,rise,seed}=r
  for(const s of sides){
    const face=s<0?frame(f.point(0,-deep),f.dz,-f.dx):frame(f.point(width,0),-f.dz,f.dx)
    const p=face.pos
    const holes:Hole[]=[
      {x:deep*.324,y:.867,w:1.109,h:1.162},
      {x:deep*.676,y:.867,w:1.109,h:1.162}
    ]
    if(tall)holes.push(...holes.map(o=>({...o,y:o.y+2.613})))
    pierced(w.body.get('render'),face,deep,washes[seed%6],eaves,holes)
    for(const [i,o] of holes.entries()){
      window(w,face,o,seed*43+i,paints[seed%3])
      if(o.y<3)shuttersAt(w,face,o,shutters[seed%4],seed%7===2)
    }
    const h=eaves+rise
    const half=deep/2
    w.body.get('render').tri(washes[seed%6],p(0,eaves,0),p(half,h,0),p(deep,eaves,0),[0,21],[1,22],[2,21])
    const roofLight=frame(face.point(half,.059),face.dx,face.dz)
    wall(w.body.wood,paints[seed%3],roofLight,-.521,.521,eaves+.398,eaves+1.516)
    glass(w.body.panes,paints[seed%3],seed,p(half-.46,eaves+.456,.066),p(half-.46,eaves+1.47,.066),
      p(half+.46,eaves+1.47,.066),p(half+.46,eaves+.456,.066),mezzanine)
    wall(w.body.wood,base,face,0,deep,-.03,.267,.022)
    for(const x of [1.124,deep-1.124]){
      w.trim.iron.box(0x48382c,face,x,eaves-.279,.082,.041,.472,.062)
      w.trim.iron.box(0x48382c,face,x,eaves-.338,.082,.153,.047,.061)
    }
  }
}

function tiles(w:YardWork,r:Row){
  const {f,width,eaves,deep,rise,seed,count}=r
  const p=f.pos
  const high=eaves+rise
  const run=width+.28
  const color=[0xb1573a,0xaa4b2e,0x99432c,0xad5941,0x994f39][seed%5]
  for(const s of sides){
    const n=s<0?-deep-.241:.241
    w.body.roof.quad(color,p(-.14,eaves,n),p(-.14,high,-deep*.5),p(width+.14,high,-deep*.5),p(width+.14,eaves,n),
      run/2.13,Math.hypot(rise,deep*.5+.241)/1.978)
    w.body.wood.box(0x5e4433,f,width/2,eaves-.037,n,run,.087,.078)
  }
  w.body.wood.box(brick,f,width/2,high,-deep/2,run,.141,.231)
  for(let i=0;i<count;i++){
    const x=bay(r,i),m=seed+i
    const wash=washes[m%6]
    const n=-deep/2
    w.body.stone.box(wash,f,x,high+.113,n,.641,1.651,.661)
    w.body.stone.box(0xb9a687,f,x,high+.886,n,.782,.161,.782)
    w.trim.wood.box(0x352a21,f,x,high+.972,n,.553,.024,.344)
    if(m%3===1){
      const point=(u:number,z:number)=>p(x+1.435+u,high-z*rise+(Math.abs(u)<.32?.092:.076),n+z*(.241-n))
      w.trim.wood.quad(0x51382b,point(-.345,.733),point(-.345,.586),point(.345,.586),point(.345,.733))
      w.trim.wood.quad(0x4b514c,point(-.31,.721),point(-.31,.594),point(.31,.594),point(.31,.721))
    }
  }
}

export function terrace(w:YardWork,r:Row,numbers:Batch){
  facade(w,r,numbers,false)
  facade(w,r,numbers,true)
  gables(w,r)
  tiles(w,r)
}
export function attach(numbers:Batch,trim:Work){
  const m=numbers.mesh(trim.group,plates,false)
  if(m)m.name='Nyboder · numre'
}

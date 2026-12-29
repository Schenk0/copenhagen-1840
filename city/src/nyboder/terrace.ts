import {DoubleSide,MeshLambertMaterial} from 'three'
import {along,Batch,frame,type Frame,type P,random} from '../geometry'
import {Work,shifted,wall,sides} from '../mason'
import {paint} from '../materials'
import {leafy} from '../backyards/domesticPlants'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {ceiling,head,opening,wall as thickness} from './elephant'
import {door,elephant,isOpen,type Row} from './site'
import {tiles} from './tiles'

const washes=[0xeadcbd,0xdec9a3,0xe8ddc8,0xe4d2ae,0xe9d5af,0xe2d6c3]
const paints=[0x46534a,0x45473c,0x415344,0x6a392a]
const shutters=[0x7d4134,0x753326,0x824035,0x653a2b]
const base=0x423731,cream=0xeeddbd
const plaque=paint(1024,512,g=>{
  g.fillStyle='#192731'
  g.fillRect(0,0,1024,512)
  g.fillStyle='#f6e8cd'
  g.strokeStyle='#cec4a5'
  g.font='bold 41px Georgia, serif'
  g.textAlign='center'
  g.textBaseline='middle'
  for(let i=0;i<56;i++){
    const x=(i%8)*128,y=(i>>3)*64
    g.strokeRect(x+5,y+4,118,56)
    g.fillText(String(i+1),x+64,y+34)
  }
  // Sterm's highest number is 49. Share the unused last row with the
  // light board over the watch door, deep in the shade of the porch.
  g.fillStyle='#f9ebce'
  g.fillRect(0,448,320,64)
  g.fillStyle=g.strokeStyle='#253832'
  g.lineWidth=2
  g.strokeRect(5,453,310,54)
  g.font='bold 39px Georgia, serif'
  g.fillText('Nyboders Vagt',160,482,287)
},8)
const plates=new MeshLambertMaterial({map:plaque,side:DoubleSide,vertexColors:true})

export function watchBoard(trim:Work,f:Frame,x:number){
  const b=new Batch()
  trim.wood.box(0x564331,f,x,2.528,.061,1.862,.413,.094)
  const p=(s:number,t:number)=>f.pos(x-.902*s,2.528+.181*t,.113)
  b.quad(0xffffff,p(-1,-1),p(-1,1),p(1,1),p(1,-1),320/1024,.125)
  attach(b,trim)
}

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

function window(w:YardWork,f:Frame,o:Hole,id:number,ink:number,isRoom=false,ajar=0){
  const {x,y,h,w:width}=o
  const l=x-width/2,r=x+width/2
  const p=f.pos
  recess(w.body.get('render'),f,o,0xc0ad8e,.143)
  if(!isRoom){
    const a=l-.062,b=r+.062
    w.trim.wood.quad(ink,p(a,y-.082,-.019),p(a,y-.009,.098),p(b,y-.009,.098),p(b,y-.082,-.019))
    w.trim.wood.quad(0xad977a,p(a,y-.009,.098),p(a,y,-.021),p(b,y,-.021),p(b,y-.009,.098))
  }
  if(!isRoom){
    glass(w.body.panes,ink,id,p(l,y,-.132),p(l,y+h,-.132),p(r,y+h,-.132),p(r,y,-.132),
      width<.65?mezzanine:-1,true,ajar)
    if(ajar){
      const u=x-width*.5*ajar,angle=.673+.043*(id%7)
      const leaf=along(f.point(u,-.101),f.point(u+ajar*Math.cos(angle),Math.sin(angle)-.101))
      const a=width*.5-.028,b=y+.638*h
      w.trim.get('crownGlass').quad(0xcfdad7,leaf.pos(.015,y,0),leaf.pos(.015,b,0),
        leaf.pos(a-.015,b,0),leaf.pos(a-.015,y,0),1,3)
      for(const t of [.019,a-.019])w.trim.wood.box(ink,leaf,t,(b+y)*.5,0,.038,b-y,.042)
      for(const t of [0,.333,.667,1]){
        const level=y+.015+t*(b-y-.03),r=t%1?.012:.024
        wall(w.trim.wood,ink,leaf,0,a,level-r,level+r,.019)
      }
    }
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

function shuttersAt(w:YardWork,f:Frame,o:Hole,tone:number,closed:boolean,span=9){
  const {x,w:width,y,h}=o
  for(const s of sides){
    // On a short plot the outer blade must clear the paired window
    // (.342 of a plot away) and the jamb on the other side.
    const hinge=closed?width*.5+.017:width*.5+.029
    const limit=Math.min(.171*span-.012,.26*span-opening-.075)
    const len=closed?hinge-.008:Math.min(width*.497,limit-hinge)
    const angle=closed?0:.036+.033*((Math.round(x*13)+s+1)%5)
    const p=(u:number,v:number,n=0)=>f.pos(x+s*(hinge+(closed?-u:u)*len),y+v,.044+angle*u+n)
    w.body.wood.quad(tone,p(0,0),p(0,h),p(1,h),p(1,0))
    w.trim.wood.quad(tone,p(1,0,-.044),p(1,h,-.044),p(1,h),p(1,0))
    w.trim.wood.quad(tone,p(0,h),p(0,h,-.044),p(1,h,-.044),p(1,h))
    for(const v of [.09,h-.09]){
      w.trim.wood.quad(0x362d25,p(-.035,v,.009),p(-.035,v+.051,.009),p(.728,v+.043,.009),p(.728,v+.012,.009))
    }
    for(const t of [.333,.667])w.trim.wood.quad(0x472e23,p(t,0,.005),p(t,h,.005),p(t+.015,h,.005),p(t+.015,0,.005))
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
      const shut=blind&&(!open||walkIn)&&rng()<.096&&!open
      const k=id+holes.length-1
      const ajar=!back&&!open&&!shut&&(k+seed)%11===1?(k%2?1:-1):0
      if(open&&r===elephant.l&&y<3)casement(w,here,o,light,!back&&u===.452)
      else window(w,here,o,k,light,open&&!tall,ajar)
      if(blind)shuttersAt(w,here,o,red,shut,span)
      if(blind&&!shut&&!ajar&&u===.794&&(open||(seed*73+i*19)%23===2)){
        const put=dress(here),a=flip?1:-1
        w.body.wood.box(light,here,o.x,y-.04,.041,width+.122,.082,.438)
        put('plantpot',o.x+a*.213,y,.102,0,1.029)
        put('posy',o.x+a*.213,y+.159,.102,k,[1.44,1.179,1.35])
        if(open)put('pitcher',o.x-a*.247,y,.102,.136,1.093)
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
      if(back){
        for(const a of [l,u])wall(w.trim.wood,paint,here,a-.051,a+.053,.021,2.03,-.001)
      }else{
        for(const a of [l,u])wall(w.trim.wood,paint,here,a-.051,a+.053,.021,2.026,.047)
        course(w.trim.wood,paint,here,l-.079,u+.079,1.94,[[0,-.029],[0,.087],[.114,.087],[.121,-.011]])
      }
      for(let j=1;j<6;j++){
        const a=l+hole.w*j/6
        wall(w.trim.wood,base,here,a,a+.007,.026,1.959,-.124)
      }
      w.trim.wood.box(0x413b30,here,x+(flip?.445:-.445),.859,-.077,.158,.046,.095)
      // The tread backs onto the threshold and its underside is buried.
      course(w.trim.stone,0xa19781,here,l-.051,u+.051,.093,[[-.102,.3],[0,.3],[0,-.134]])
      for(const a of [l-.051,u+.051]){
        const p=here.pos
        w.trim.stone.quad(0x897968,p(a,-.009,.3),p(a,.093,.3),p(a,.093,-.134),p(a,-.009,-.134))
      }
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
    const p=face.pos,half=deep/2,ink=paints[seed%3],tone=washes[(seed*13+3)%washes.length]
    // The later rows show a single high light on an otherwise blank
    // return. Keep the paired shuttered rooms on the low cottage ends.
    const holes:Hole[]=tall?[{x:half,y:3.37,w:1.101,h:1.319}]:[
      {x:deep*.324,y:.867,w:1.109,h:1.162},
      {x:deep*.676,y:.867,w:1.109,h:1.162}
    ]
    if(tall&&seed%3===0)holes.push({x:half,y:.849,w:1.109,h:1.219})
    const wash=w.body.get('render')
    pierced(wash,face,deep,tone,eaves,holes)
    for(const [i,o] of holes.entries()){
      window(w,face,o,seed*43+i,ink)
      if(o.y<3)shuttersAt(w,face,o,shutters[seed%4],seed%7===2)
    }
    const hole={x:half,y:eaves+.438,w:1.013,h:1.169}
    const top=hole.y+hole.h
    const edge=(t:number,y:number)=>p(half+t*half*(1-(y-eaves)/rise),y,0)
    const out=(t:number,y:number)=>p(half+t*hole.w*.5,y,0)
    function panel(a:number,b:number,l:number,d:number){
      const corner=(s:number,v:number)=>s===0?out(l+d,v):edge(s,v)
      const uv=(s:number,v:number):P=>[s,20.1+v*.276]
      wash.tri(tone,corner(l,a),corner(l,b),corner(d,b),uv(l,a),uv(l,b),uv(d,b))
      wash.tri(tone,corner(l,a),corner(d,b),corner(d,a),uv(l,a),uv(d,b),uv(d,a))
    }
    panel(eaves,hole.y,-1,1)
    panel(hole.y,top,-1,0)
    panel(hole.y,top,0,1)
    wash.tri(tone,edge(-1,top),p(half,eaves+rise,0),edge(1,top),[0,21],[1,22],[2,21])
    window(w,face,hole,seed,ink)
    const shut=!tall&&(seed+s+2)%3===0
    if(shut)shuttersAt(w,face,hole,shutters[(seed+1)%4],true)
    w.body.wood.box(ink,face,half,hole.y-.056,.031,hole.w+.163,.114,.209)
    wall(w.body.wood,base,face,0,deep,-.03,.267,.022)
    const crossed=!tall&&(seed+s)%3!==0
    for(const x of crossed?[1.131,half,deep-1.131]:[1.131,deep-1.131]){
      if(crossed){
        for(const d of sides){
          const q=(t:number)=>p(x+t*.213,eaves-.131+t*d*.249,.042+s*.011*d)
          rod(w.trim.iron,0x44332a,q(-1),q(1),.027,4)
        }
      }else{
        rod(w.trim.iron,0x44332a,p(x,eaves-.253,.039),p(x,eaves+.481,.039),.031,4)
        w.trim.iron.box(0x48382c,face,x,eaves+.074,.046,.167,.056,.097)
      }
    }
    rod(w.trim.iron,0x44332a,p(half,top+.335,.045),p(half,top+1.14,.045),.032,4)
    w.trim.iron.box(0x48382c,face,half,top+.735,.046,.183,.053,.106)
  }
}

// Train a few shoots up the strip of wall shared by two mirrored houses.
// The arms turn below the eaves and clear the doors and number plates.
function ivy({trim}:YardWork,r:Row,i:number){
  const {f,width,count,seed,tall}=r
  const rng=random(seed*79+i*352+7)
  const span=width/count,x=(i+1)*span,high=tall?2.708:2.182
  const p=f.pos
  const stem=(a:number,y:number,u:number,v:number)=>{
    const scale=.017/Math.hypot(u-a,v-y),dx=(y-v)*scale,dy=(u-a)*scale
    trim.wood.quad(0x645236,p(a-dx,y-dy,.074),p(a+dx,y+dy,.104),p(u+dx,v+dy,.104),p(u-dx,v-dy,.074))
    const d=.39+.246*rng(),h=.307+.224*rng()
    leafy(trim,f,u,.163,v-.196,d,h,rng()<.5?0x9aaa7c:0xbad292)
  }
  let a=x
  for(let j=1;j<=9;j++){
    const u=x+.051*Math.sin(j*1.644)
    stem(a,high*(j-1)/9,u,high*j/9)
    a=u
  }
  for(const s of sides){
    if((seed+i)%3===0&&s<0)continue
    const length=span*(.238+.344*rng())
    let b=a,y=high
    for(let j=1;j<=17;j++){
      const u=a+s*length*j/17,v=high-.116*Math.sin(j*.47)+.057*rng()+(tall?.218*s*j/17:0)
      stem(b,y,u,v)
      if(rng()<.36)stem(u,v,u+s*.233,v-.14-.332*rng())
      b=u
      y=v
    }
  }
}

export function terrace(w:YardWork,r:Row,numbers:Batch){
  facade(w,r,numbers,false)
  facade(w,r,numbers,true)
  gables(w,r)
  tiles(w,r,washes)
  for(let i=0;i<r.count-1;i+=2){
    if(isOpen(r,i)||(r.seed*7+i*19)%17<2)ivy(w,r,i)
  }
}
export function attach(numbers:Batch,trim:Work){
  const m=numbers.mesh(trim.group,plates,false)
  if(m)m.name='Nyboder · numre'
}

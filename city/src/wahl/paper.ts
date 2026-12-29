import * as T from 'three'
import {Batch,frame,random,type Frame,type P} from '../geometry'
import {lights} from '../facade'
import type {Work} from '../mason'
import {paint} from '../materials'
import {rod} from '../moulding'
import {wahl} from '../shopfront'
import {marbled,skins,spine} from './bindings'
import {reading,counter} from './plan'
import {botanicalPlates} from './plates'

const {f,pt,bay}=wahl
const umber=0x663827,oak=0x965e36
const stock=[
  ['Haand-Bog','i','Middel-Alderens Historie.','1835.'],
  ['Historisk','','Børne-Lærdom.','1836.'],
  ['Nyaarstidens','', 'Historie.','1838.']
]

function titlePages(){
  return paint(1152,576,g=>{
    for(const [i,[head,prefix,title,year]] of stock.entries()){
      g.save()
      g.translate(i*384,0)
      g.fillStyle=['#f1e4c4','#e9dcb6','#eae5d1'][i]
      g.fillRect(0,0,384,576)
      g.strokeStyle=g.fillStyle='#37241d'
      g.textAlign='center'
      function line(y:number,h:number,text:string,plain=false){
        g.font=plain?'bold '+h+'px Georgia, serif':h+'px Maguntia, serif'
        g.fillText(text,192,y,332)
      }
      if(i===2)line(68,23,'Indbydelse til Subskription.',true)
      line(133,51,head)
      line(170,23,prefix)
      line(i===0?218:197,46,title)
      line(265,24,'af')
      line(319,28,'N. F. S. Grundtvig.',true)
      g.fillRect(154,371,76,1)
      for(let j=0;j<7;j++){
        g.beginPath()
        g.arc(192+Math.sin(j)*5,372+Math.cos(j)*5,3.8,0,2*Math.PI)
        g.fill()
      }
      g.fillRect(95,440,194,1)
      line(477,26,'Kjøbenhavn.')
      if(i===2)line(503,19,'Wahlske Boghandel.')
      line(536,23,year,true)
      const fold=g.createLinearGradient(0,0,384,0)
      fold.addColorStop(0,'#2d160b49')
      fold.addColorStop(.15,'#2d160b00')
      fold.addColorStop(.78,'#fef5d518')
      fold.addColorStop(1,'#2d160b0d')
      g.fillStyle=fold
      g.fillRect(0,0,384,576)
      g.restore()
    }
  },16)
}

// Small sloping stands put the title at eye level. Curl the free edge
// away from each backboard and leave a lip holding the bottom in place.
function stand(b:Work,sheets:Batch,face:Frame,x:number,h:number,n:number,id:number,size:number=1){
  const {wood}=b
  const p=(u:number,v:number,t=0)=>face.pos(x+u*size,h+(.016+v)*size,n+(t-.43*v)*size)
  const w=.127,t=.342,board=0x75462c
  const a=p(-w,0),d=p(-w,t),e=p(w,t),q=p(w,0)
  wood.quad(board,a,d,e,q)
  wood.quad(board,p(w,0,-.015),p(w,t,-.015),p(-w,t,-.015),p(-w,0,-.015))
  wood.quad(oak,d,e,p(w,t,-.015),p(-w,t,-.015))
  for(const s of [-1,1]){
    wood.quad(umber,p(w*s,0),p(w*s,t),p(w*s,t,-.015),p(w*s,0,-.015))
    rod(wood,oak,p(.084*s,t*.68,-.009),p(.084*s,-.013,-.238),.012*size)
  }
  wood.box(oak,face,x,h+.017*size,n-.004*size,.284*size,.034*size,.082*size)
  wood.box(umber,face,x,h+.031*size,n+.036*size,.284*size,.024*size,.011*size)
  const at=(u:number,v:number)=>p((.5-u)*.225,v*.311+.012,
    .008+.019*(1-u)**6+.008*Math.sin(u*6.28)+.006*(1-v)**3)
  const uv=(u:number,v:number):P=>[(id+.014+.972*u)/3,.01+v*.98]
  for(let i=0;i<10;i++){
    const L=i/10,R=(i+1)/10
    sheets.tri(0xffffff,at(L,0),at(L,1),at(R,1),uv(L,0),uv(L,1),uv(R,1))
    sheets.tri(0xffffff,at(R,1),at(R,0),at(L,0),uv(R,1),uv(R,0),uv(L,0))
  }
}

function paperStocks(body:Work,pages:Batch,backs:Batch){
  const rand=random(680)
  const edge=body.get('chips')
  return (x:number,y:number,n:number,count:number,wrapped=false,scale=1,turn=0)=>{
    const origin=pt(x,n),yaw=Math.atan2(f.dz,f.dx)+rand()*.36-.18+turn
    const width=scale*(.197+rand()*.053),length=width*1.336
    const tone=wrapped?18+count%6:Math.floor(rand()*16)
    for(let i=0;i<count;i++){
      const angle=yaw+(rand()-.5)*.136
      const dir=frame(origin,Math.cos(angle),Math.sin(angle))
      const h=wrapped?.021:.024+rand()*.033,dx=(rand()-.5)*.014,dz=(rand()-.5)*.021
      const skin=wrapped||rand()>.42?tone:Math.floor(rand()*17),c=skins[skin]
      for(const dy of [.0016,h+.0038])edge.box(c,dir,dx,y+dy,dz,width,.0032,length)
      edge.box(i%2?0xd4bf92:0xddcba5,dir,dx,y+.003+h/2,dz,width-.009,h-.001,length-.01)
      const at=(a:number,b:number,z:number)=>dir.pos(dx-width*.5-.007-z,y+a*(h+.0054),dz+(b-.5)*length)
      const shoulder=spine(backs,skin,h+.0054,at)
      for(const end of [0,1]){
        edge.quad(c,at(0,end,-.015),at(0,end,shoulder),at(1,end,shoulder),at(1,end,-.015))
      }
      // Uneven edges of the folded gatherings below the board.
      for(let j=1;j<h/.009;j++)edge.box(j%2?0xa38b6c:0xbba986,dir,dx,y+.003+j*.009,dz,width-.007,.0015,length-.009)
      y+=h+.0055
      if(i!==count-1)continue
      if(wrapped){
        const id=count%3
        const face=Math.abs(n-reading.n)<reading.d?1:-1
        const cover=frame(dir.point(dx,dz),face*dir.dx,face*dir.dz)
        const at=(u:number,v:number)=>cover.pos((u-.5)*width*.866,y+.0008,(v-.5)*length*.866)
        const uv=(u:number,v:number):P=>[(id+.014+.972*u)/3,.01+v*.98]
        pages.tri(0xffffff,at(0,0),at(1,0),at(1,1),uv(0,0),uv(1,0),uv(1,1))
        pages.tri(0xffffff,at(0,0),at(1,1),at(0,1),uv(0,0),uv(1,1),uv(0,1))
      }else if(count%3!==0){
        const side=(a:number,b:number,dy=.0008)=>dir.pos(dx+width*(a-.5),y+dy,dz+length*(b-.5))
        marbled(backs,skin%2,side(.168,.009),side(.168,.991),side(.992,.991),side(.992,.009))
        for(const z of [0,1])edge.tri(c,side(.753,z,.0014),side(1,z,.0014),side(1,z?.831:.169,.0014))
        edge.box(0xe4b263,dir,dx-width*.36,y+.0006,dz,.002,.001,length-.006)
      }else{
        for(const s of [-1,1]){
          edge.box(0xc9a160,dir,dx+s*(width*.5-.013),y,dz,.0016,.0015,length-.024)
          edge.box(0xc9a160,dir,dx,y,dz+s*(length*.5-.013),width-.024,.0015,.0016)
        }
      }
    }
  }
}

// Unbound sheets on the counter fan out below the copy on top.
function looseSheets(body:Work,pages:Batch,x:number,y:number,n:number,id:number,turn:number){
  const edges=body.get('chips')
  const direction=Math.atan2(f.dz,f.dx)+turn
  for(let i=0;i<8;i++){
    const a=direction+Math.sin(2.1*i)*.16
    const sheet=frame(pt(x+.018*Math.sin(i),n+.017*Math.cos(i)),Math.cos(a),Math.sin(a))
    edges.box(i%3?0xeedab4:0xd9c298,sheet,0,y+.0013,0,.224,.0026,.304)
    y+=.0027
  }
  const dir=frame(pt(x,n),Math.cos(direction),Math.sin(direction))
  const at=(u:number,v:number)=>dir.pos((u-.5)*.229,y+.001+.029*u**7+.006*Math.sin(u*6)**2,(v-.5)*.314)
  const uv=(u:number,v:number):P=>[(id+.014+.972*u)/3,.01+v*.98]
  for(let i=0;i<12;i++){
    const a=i/12,b=a+1/12
    pages.tri(0xffffff,at(a,0),at(a,1),at(b,1),uv(a,0),uv(a,1),uv(b,1))
    pages.tri(0xffffff,at(a,0),at(b,1),at(b,0),uv(a,0),uv(b,1),uv(b,0))
  }
}

export function displays(body:Work,backs:Batch){
  const {wood}=body,pages=new Batch(),stack=paperStocks(body,pages,backs)
  botanicalPlates(body)
  const sill=lights(wahl.base,wahl.pitch,0,3).y+.034
  for(const [j,i] of [1,2,4,5,6].entries()){
    const x=(i+.5)*bay
    wood.box(umber,f,x,sill-.022,-.025,.842,.043,.517)
    const s=i%2?1:-1
    stack(x+.218*s,sill,-.025,[3,7,5,4,8][j],j===2,.826,-1.45)
    stand(body,pages,f,x-.106*s,sill,.139,j%3,j%2?.821:1.034)
  }
  const front=frame(pt(reading.x,reading.n),-f.dx,-f.dz),h=reading.y
  stand(body,pages,front,.354,h,-.045,0,1.08)
  stand(body,pages,front,-.105,h,-.134,2,1.274)
  stand(body,pages,front,-.659,h,.019,1,.957)
  stack(8.379,h,-2.253,3,true,.952)
  looseSheets(body,pages,8.729,h,-2.225,2,-.184)
  stack(9.43,h,-2.266,4,true,.91)
  stack(9.984,h,-2.105,5,false,1.184,-1.53)
  stack(9.927,h,-1.666,7,false,1.056,.082)
  const {n,y}=counter
  looseSheets(body,pages,7.139,y,n+.103,0,Math.PI-.235)
  const pad=body.get('chips')
  pad.box(0x39534a,f,6.551,y+.0006,n-.021,.986,.0012,.625)
  for(const s of [-1,1]){
    pad.box(0xc69654,f,6.551+s*.477,y+.0013,n-.021,.0021,.0007,.595)
    pad.box(0xc69654,f,6.551,y+.0013,n-.021+s*.296,.955,.0007,.0021)
  }
  for(const [u,z,count] of [[4.577,-.115,7],[4.897,.132,4],[5.381,-.135,2],[7.914,-.034,5],
    [8.326,.095,3],[9.653,.184,3],[9.889,-.139,4],[10.322,-.047,6]]){
    stack(u,y,n+z,count,count%2===0,.919,count%2?1.39:0)
  }
  const material=new T.MeshStandardMaterial({map:titlePages(),roughness:.921,side:T.DoubleSide})
  pages.mesh(body.group,material,false)
}

import * as T from 'three'
import {Batch,frame,random,type Frame,type P} from '../geometry'
import {lights} from '../facade'
import type {Work} from '../mason'
import {paint} from '../materials'
import {rod} from '../moulding'
import {wahl} from '../shopfront'
import {reading,counter} from './plan'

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
  const w=.132,t=.354,board=0x75462c
  const a=p(-w,0),d=p(-w,t),e=p(w,t),q=p(w,0)
  wood.quad(board,a,d,e,q)
  wood.quad(board,p(w,0,-.015),p(w,t,-.015),p(-w,t,-.015),p(-w,0,-.015))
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

function paperStocks(body:Work,pages:Batch){
  const rand=random(680)
  const colours=[0x354948,0x96422d,0x793f2c,0x6a664b,0x683728,0x92755e,0x56514a,0x7d2822]
  const edge=body.get('chips')
  return (x:number,y:number,n:number,count:number,wrapped=false,scale=1)=>{
    const origin=pt(x,n),yaw=Math.atan2(f.dz,f.dx)+rand()*.453-.236
    const width=scale*(.197+rand()*.053),length=width*1.336
    const wrappers=[0x999e8e,0xb7af90,0xa27d6c,0x82999b]
    const tone=wrapped?wrappers[count%4]:colours[Math.floor(rand()*colours.length)]
    for(let i=0;i<count;i++){
      const angle=yaw+(rand()-.5)*.136
      const dir=frame(origin,Math.cos(angle),Math.sin(angle))
      const h=wrapped?.021:.024+rand()*.033,dx=(rand()-.5)*.014,dz=(rand()-.5)*.021
      const c=wrapped||rand()>.42?tone:colours[Math.floor(rand()*colours.length)]
      for(const dy of [.0016,h+.0038])edge.box(c,dir,dx,y+dy,dz,width,.0032,length)
      edge.box(i%2?0xd4bf92:0xddcba5,dir,dx,y+.003+h/2,dz,width-.009,h-.001,length-.01)
      edge.box(c,dir,dx-width*.5,y+.0025+h/2,dz,.009,h+.004,length)
      if(!wrapped)for(const dz2 of [-.35,-.223,.23,.35]){
        edge.box(0xd0a35a,dir,dx-width*.5-.005,y+.003+h/2,dz+length*dz2,.0023,h+.002,.003)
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
      }else{
        for(const s of [-1,1]){
          edge.box(0xc9a160,dir,dx+s*(width*.5-.013),y,dz,.0016,.0015,length-.024)
          edge.box(0xc9a160,dir,dx,y,dz+s*(length*.5-.013),width-.024,.0015,.0016)
        }
      }
    }
  }
}

export function displays(body:Work){
  const {wood}=body,pages=new Batch(),stack=paperStocks(body,pages)
  const sill=lights(wahl.base,wahl.pitch,0,3).y+.034
  for(const [j,i] of [1,2,4,5,6].entries()){
    const x=(i+.5)*bay
    wood.box(umber,f,x,sill-.022,-.025,.842,.043,.517)
    const s=i%2?1:-1
    stack(x+.201*s,sill,-.025,4+j%3,j%2===1,.826)
    stand(body,pages,f,x-.109*s,sill,.139,j%3,.906)
  }
  const front=frame(pt(reading.x,reading.n),-f.dx,-f.dz),h=reading.y
  stand(body,pages,front,.3,h,-.024,0,1.08)
  stand(body,pages,front,-.157,h,.039,2,1.14)
  stand(body,pages,front,-.65,h,.019,1)
  for(const [u,n,count] of [[-.965,.075,6],[-1.224,-.158,4],[-.457,-.309,2],[.455,-.288,4],[1.113,-.183,7],[1.13,.205,5],[.762,.277,3]]){
    stack(reading.x+u,h,reading.n+n,count,count%2===0)
  }
  const {n,y}=counter
  for(const [u,z,count] of [[4.577,-.115,7],[4.897,.132,4],[5.381,-.135,2],[7.914,-.034,5],
    [8.244,.065,3],[9.653,.198,3],[9.888,-.159,4],[10.322,-.047,6]]){
    stack(u,y,n+z,count,count%2===0,.919)
  }
  const material=new T.MeshStandardMaterial({map:titlePages(),roughness:.921,side:T.DoubleSide})
  pages.mesh(body.group,material,false)
}

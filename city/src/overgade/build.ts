import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import {along,Batch,type Frame} from '../geometry'
import {Work,sides} from '../mason'
import {paint} from '../materials'
import {raised,rod} from '../moulding'
import {print} from '../prints'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import {furniture} from './cabinet'
import {house} from './house'
import {axis,bay,centre,chair,desk,entry,front,parcel,shop} from './plan'
import {port} from './stairs'
import {sideHouse} from './wing'
import {workshop} from './workshop'

const brass=0xe6b34f,black=0x34362f

function marks(w:Work){
  const plates=new Batch()
  const map=paint(1024,512,g=>{
    g.textBaseline='middle'
    g.textAlign='center'
    function field(x:number,y:number,width:number,line:string,letters:number,blue=false){
      g.fillStyle=blue?'#2a4245':'#283229'
      g.fillRect(x,y,width,128)
      g.strokeStyle=g.fillStyle=blue?'#f7e7c7':'#ffd377'
      g.lineWidth=3
      g.strokeRect(x+6,y+6,width-12,116)
      g.font='bold '+letters+'px Georgia, serif'
      g.fillText(line,x+width/2,y+68,width-47)
    }
    field(0,0,1024,'W. F. IHLE · SNEDKERMESTER',87)
    field(0,128,1024,'OVERGADEN OVEN VANDET',84,true)
    field(0,256,1024,'SOPHIEGADEN',101,true)
    field(0,384,512,'186 A',112)
    field(512,384,512,'186 B',112)
  },8)
  function plaque(f:Frame,x:number,y:number,n:number,width:number,h:number,i:number){
    const l=i===4?.5:0,t=Math.min(i,3)*.25
    raised(w.wood,0x563526,f,x,y,n-.066,width+.066,h+.059,.063,.021)
    print(plates,f,x,y,n,width,h,[l,t,l+(i<3?1:.5),t+.25])
  }
  plaque(front,bay(5),1.902,.29,2.597,.311,0)
  plaque(front,1.946,4.399,.081,2.376,.301,1)
  plaque(along(parcel.d,parcel.a),8.743,4.396,.079,1.663,.302,2)
  plaque(front,bay(3)-.99,2.497,.067,.473,.229,3)
  plaque(front,bay(7)+.99,2.497,.067,.473,.229,4)
  plaque(axis,entry.x,3.669,.091,2.674,.306,0)
  plates.mesh(w.group,new MeshStandardMaterial({map,side:DoubleSide,roughness:.637}),false)
}

// A projecting plane carries a curl of gilded ribbon. Its outline can
// be seen along the quay before the lettering turns towards the eye.
function emblem(w:Work){
  const f=along(front.point(11.185,.161),front.point(10.994,2.122)),p=f.pos
  const arm=3.951,y=2.87
  rod(w.iron,black,p(0,arm-.633,0),p(0,arm+.229,0),.04,8)
  rod(w.iron,black,p(0,arm,0),p(2.046,arm,0),.032,8)
  rod(w.iron,black,p(0,arm-.548,0),p(.848,arm,0),.023)
  for(const s of sides){
    const u=1.285+s*.491
    rod(w.iron,black,p(u,arm,0),p(u,y,0),.013,5)
    w.iron.post(brass,f.point(u,0),arm-.064,arm+.074,.046,.039,8)
  }
  for(const [a,b] of [[.346,-1],[1.761,1]]){
    const curl=(i:number)=>{
      const t=i*.326,r=.235-.009*i
      return p(a+b*r*Math.sin(t),arm+b*(.236-r*Math.cos(t)),0)
    }
    for(let i=0;i<20;i++)rod(w.iron,black,curl(i),curl(i+1),.019,5)
  }
  beam(w.wood,0x974126,p(.652,y+.107,0),p(1.919,y+.107,0),.221,.218,.028)
  w.iron.box(brass,f,1.287,y,.004,1.338,.065,.258)
  beam(w.iron,brass,p(1.224,y+.141,0),p(1.476,y+.548,0),.186,.104,.014)
  beam(w.wood,0x483021,p(1.102,y+.122,0),p(1.189,y+.407,0),.193,.069,.009)
  const horn=(i:number)=>p(.718+.193*Math.cos(i*.209),y+.188+.029*i,0)
  for(let i=0;i<14;i++)rod(w.iron,brass,horn(i),horn(i+1),.058,7)
  const curl=(i:number,s:number)=>{
    const a=1.32-.235*i,r=.249-i*.0052
    return p(1.582-r*Math.cos(a),y+.477-r*Math.sin(a),s*.073)
  }
  for(let i=0;i<32;i++)w.iron.quad(brass,curl(i,-1),curl(i,1),curl(i+1,1),curl(i+1,-1))
}

export function buildOvergade(parent:Group){
  const work={body:new Work(),trim:new Work()}
  house(work)
  port(work)
  sideHouse(work)
  marks(work.trim)
  emblem(work.trim)
  work.body.finish(parent,'Steinfass’ Gaard',centre,277)
  work.trim.finish(parent,'Overgaden oven Vandet No. 186',centre,67)
  const display=new Work()
  furniture(display)
  groundContact(desk.point(0,-.309),Math.atan2(desk.dz,desk.dx),1.27,.714)
  groundContact(chair.point(0,0),Math.atan2(chair.dz,chair.dx),.494,.491,.33)
  display.finish(parent,'Chatollet',desk.point(0,0),51)
  const tools=new Work()
  workshop(tools)
  tools.finish(parent,'Ihles Værksted',shop,38)
}

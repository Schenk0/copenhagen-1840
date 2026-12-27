import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import {resident} from '../crowd'
import {Batch} from '../geometry'
import {Work} from '../mason'
import {paint} from '../materials'
import {pictureFrame,print} from '../prints'
import {fittings} from './atelier'
import {displays} from './busts'
import {fascia,number} from './front'
import {house} from './house'
import {lookingGlass} from './mirror'
import {axis,centre,floor,maker,point} from './plan'
import {settle} from './salon'
import {Sculpture} from './sculpture'

// Small cut-paper profiles in the unused strip of the shop sign atlas.
function silhouette(g:CanvasRenderingContext2D,x:number,i:number){
  g.save()
  g.translate(x,88)
  g.scale(1.25,1.25)
  if(i===2){g.translate(100,0);g.scale(-1,1)}
  g.fillStyle='#efe0ba'
  g.fillRect(-2,-2,104,136)
  g.strokeStyle='#83603d'
  for(const r of [43,45]){
    g.beginPath()
    g.ellipse(50,66,r,r+13,0,0,Math.PI*2)
    g.stroke()
  }
  g.clip()
  g.fillStyle='#352920'
  g.beginPath()
  g.moveTo(20,103)
  g.bezierCurveTo(23,87,46,89,43,73)
  g.bezierCurveTo(32,74,36,70,32,65)
  for(const [u,v] of [[34,63],[31,62],[32,59],[27,58],[34,49],[32,46],[34,45]]){
    g.lineTo(u,v)
  }
  g.bezierCurveTo(35,21,76,27,73,53)
  g.bezierCurveTo(73,67,48,74,69,85)
  g.lineTo(91,97)
  g.lineTo(88,121)
  g.lineTo(20,122)
  g.fill()
  for(let j=0;j<7;j++){
    const a=j*.48
    g.beginPath()
    if(i===0)g.ellipse(48+4*Math.sin(a),40+4*j,7,5,a,0,2*Math.PI)
    if(i===1)g.ellipse(39+j*4,32+4*Math.cos(a*1.6),9,7,a,0,2*Math.PI)
    if(i===2)g.ellipse(67+j*1.4,37+3*j,8,7,a,0,2*Math.PI)
    g.fill()
  }
  if(i!==1){
    g.beginPath()
    g.ellipse(i?61:56,i?28:27,i?11:9,10,.31,0,Math.PI*2)
    g.fill()
  }
  g.strokeStyle='#b79861'
  g.beginPath()
  g.moveTo(35,84)
  g.quadraticCurveTo(48,88,64,82)
  g.moveTo(44,34)
  g.quadraticCurveTo(62,34,69,53)
  g.stroke()
  g.restore()
}

function lettering(work:Work){
  const map=paint(2048,256,g=>{
    g.fillStyle='#381f1e'
    g.fillRect(0,0,2048,128)
    const gilt=g.createLinearGradient(0,7,0,80)
    gilt.addColorStop(0,'#c38b4e')
    gilt.addColorStop(.38,'#fff0c1')
    gilt.addColorStop(.65,'#efca84')
    gilt.addColorStop(1,'#b87842')
    g.fillStyle=g.strokeStyle=gilt
    g.textBaseline='middle'
    g.textAlign='center'
    g.lineWidth=2
    g.strokeRect(7,5,2034,73)
    g.font='66px Maguntia, Georgia, serif'
    g.fillText('Parykmager',447,46,621)
    g.fillText('Friseur',1600,46,498)
    g.font='bold 67px Georgia, serif'
    g.fillText('B A N G',1024,44,379)
    for(const x of [761,1287]){
      g.beginPath()
      g.ellipse(x,43,23,11,0,0,2*Math.PI)
      g.stroke()
      g.fillRect(x-48,42,96,2)
    }
    g.font='bold 38px Georgia, serif'
    g.fillText('17',47,109,66)
    for(let i=0;i<3;i++)silhouette(g,171+i*152,i)
  })
  const batch=new Batch()
  const {x,h,n,w,y}=fascia
  print(batch,axis,x,h,n+.006,w,y,[0,0,1,.3245])
  print(batch,axis,number.x,number.h,number.n,number.w,number.y,[.007,.337,.039,.5])
  for(let i=0;i<3;i++){
    const u=3.538+(i-1)*.84,l=171+i*152
    const face=pictureFrame(work,settle,u,2.38,.011,.512,.677,.059)
    print(batch,settle,u,2.38,face+.003,.512,.677,[l/2048,88/256,(l+125)/2048,253/256])
  }
  batch.mesh(work.group,new MeshStandardMaterial({map,side:DoubleSide,roughness:.657}),false)
}

export function buildParyk(parent:Group){
  house(parent)
  const work=new Work()
  lettering(work)
  lookingGlass(work.group)
  const busts=new Sculpture()
  displays(work,busts)
  fittings(work,busts)
  busts.finish(work.group)
  work.finish(parent,'Bangs Parykmagerie',centre,48)
  resident(point(maker.x,maker.d),Math.atan2(axis.dx,axis.dz),1,'coif',floor)
  resident(point(10.04,1.59),Math.atan2(axis.dz,-axis.dx)+.075,9,'browse',floor)
}

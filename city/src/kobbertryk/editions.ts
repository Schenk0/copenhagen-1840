import {DoubleSide,MeshStandardMaterial} from 'three'
import flora from '../../assets/kobbertryk/flora.webp'
import {along,Batch,type Frame,type V} from '../geometry'
import {sides,type Work} from '../mason'
import {paint} from '../materials'
import {rod} from '../moulding'
import {pictureFrame,print,printMesh} from '../prints'
import {poppy} from './colour'
import {inkWall,paperWall} from './house'
import {iron,oak,stain} from './machine'
import {axis,bench,floor,point,pos} from './plan'
import {windows} from './street'

// Four full scans share one texture. Stop short of the library’s
// measuring rule along the bottom of each image.
function crop(i:number):[number,number,number,number]{
  const u=(i%2)*.5,v=Math.floor(i/2)*.5
  return [u+.002,v+.002,u+.498,v+[.482,.467,.481,.467][i]]
}
const ratio=[1.611,1.193,1.594,1.243]

function tablePrint(pages:Batch,i:number,x:number,d:number,y:number,w:number,h:number,angle=0){
  const [l,t,r,b]=crop(i),s=Math.sin(angle),c=Math.cos(angle)
  const pt=(u:number,v:number):V=>pos(x+w*(.5-u)*c-v*h*s,y+.003*v**8,d-v*h*c-w*(.5-u)*s)
  pages.tri(0xffffff,pt(0,0),pt(1,0),pt(1,1),[l,1-t],[r,1-t],[r,1-b])
  pages.tri(0xffffff,pt(1,1),pt(0,1),pt(0,0),[r,1-b],[l,1-b],[l,1-t])
}

export function colourPlates(work:Work){
  const leaves=new Batch()
  const {w,h,x,d}=poppy
  tablePrint(leaves,0,x,d,bench.y+.002,w,h)
  tablePrint(leaves,1,4.464,9.101,bench.y+.003,.38,.454,.136)
  tablePrint(leaves,2,6.072,9.11,bench.y+.003,.315,.501,-.181)
  tablePrint(leaves,3,5.336,8.883,bench.y+.003,.278,.348,.061)
  for(const [i,z] of [[0,8.247],[1,9.197]]){
    const w=i?.673:.531,h=w*ratio[i],y=floor+1.861
    const n=pictureFrame(work,paperWall,-z,y,.009,w,h,.051)
    print(leaves,paperWall,-z,y,n,w,h,crop(i))
    for(const s of sides)rod(work.iron,iron,paperWall.pos(-z+s*w*.462,y+h*.5+.031,.021),
      paperWall.pos(-z,y+h*.5+.301,.029),.003,4)
  }
  // Hang the day's two showpieces from the transoms, just in front of
  // the glass. Leave both centre windows clear for the view of the press.
  for(const [j,i] of [[0,0],[3,1]]){
    const o=windows[j],x=o.x
    const w=i?.642:.539,h=w*ratio[i],y=floor+1.396
    const n=pictureFrame(work,axis,x,y,.107,w,h,.027)
    print(leaves,axis,x,y,n,w,h,crop(i))
    for(const s of sides){
      const u=x+s*w*.373
      rod(work.iron,0xbe8740,axis.pos(u,y+h*.5+.013,.117),axis.pos(u,o.y+1.246,.112),.006,5)
      rod(work.iron,0xbe8740,axis.pos(u,o.y+1.246,.141),axis.pos(u,o.y+1.246,-.104),.012,7)
    }
  }
  const wall=along(point(3.128,.855),point(2.128,.855))
  const y=floor+1.228
  for(const [j,i] of [[0,3],[1,2]]){
    const a=3.013+j*.612
    const w=.43,h=w*ratio[i]
    const n=pictureFrame(work,wall,-a,y,0,w,h,.021)
    print(leaves,wall,-a,y,n,w,h,crop(i))
    rod(work.wood,oak,wall.pos(-a,y+.162,0),wall.pos(-a,floor+.825,.197),.018)
    work.wood.box(stain,wall,-a,floor+.849,.039,.488,.047,.174)
    for(const s of sides)rod(work.wood,stain,wall.pos(-a+w*s*.331,y-h*.5,0),wall.pos(-a+w*s*.331,floor+.849,.062),.01)
  }
  printMesh(work,leaves,flora)
}

// A fresh pull carries only the engraved lines. The repeated design
// on the drying line is a separate drawing for this workshop.
function proof(g:CanvasRenderingContext2D){
  g.save()
  g.fillStyle='#efe5ca'
  g.fillRect(0,138,394,500)
  g.translate(0,138)
  g.strokeStyle='#c7bca9'
  g.lineWidth=2
  g.strokeRect(19,15,356,470)
  g.strokeStyle=g.fillStyle='#423631'
  g.font='italic 13px Georgia, serif'
  g.textAlign='right'
  g.fillText('Tab. I.',355,39)
  g.textAlign='center'
  g.font='italic 17px Georgia, serif'
  g.fillText('Papaver.',197,462)
  const curl=(a:number,b:number,c:number,d:number,e:number,f:number)=>{
    g.beginPath()
    g.moveTo(a,b)
    g.quadraticCurveTo(c,d,e,f)
    g.stroke()
  }
  for(const r of [0,2.4]){
    curl(171+r,432,215+r,312,147+r,177)
    curl(191+r,322,315+r,235,284+r,133)
  }
  for(let i=0;i<5;i++){
    const x=i<2?182:244,y=i<2?379-i*94:287-(i-2)*57
    g.save()
    g.translate(x,y)
    g.rotate((i%2?1:-1)*.873)
    g.scale(i<2?1:.689,i<2?1:.718)
    curl(0,0,9,-45,0,-134)
    for(let j=1;j<11;j++)for(const s of sides){
      const size=21+15*Math.sin(j*.323),l=-10*j
      curl(2,l,s*size,l-5,s*size,l-23)
      curl(2,l-12,s*size*.61,l-11,s*size,l-23)
      curl(2,l-6,s*size*.56,l-10,s*size,l-23)
    }
    g.restore()
  }
  for(const [x,y,t] of [[151,131,1],[285,105,.641]]){
    g.save()
    g.translate(x,y)
    g.scale(t,t)
    for(let i=0;i<5;i++){
      g.rotate(Math.PI*.4)
      g.beginPath()
      g.moveTo(0,0)
      g.bezierCurveTo(-66,-46,-42,-77,-15,-67)
      g.bezierCurveTo(32,-93,66,-44,0,0)
      g.stroke()
      g.lineWidth=.845
      for(let j=-7;j<=7;j++)curl(j*.6,-11,j*2.35,-31,j*4,-54+Math.cos(j*2.144)*7)
      g.lineWidth=1.656
    }
    g.beginPath()
    g.arc(0,0,10,0,2*Math.PI)
    g.fill()
    g.restore()
  }
  g.restore()
}

function drying(work:Work,sheets:Batch,f:Frame,a:number,b:number,n:number,count:number){
  const spacing=(b-a)/count
  const p=(u:number)=>f.pos(a+(b-a)*u,floor+2.739-.129*Math.sin(Math.PI*u),n)
  for(const j of [0,1]){
    const x=a+(b-a)*j
    rod(work.iron,iron,p(j),f.pos(x,floor+3.139,n),.008)
    work.wood.box(oak,f,x,floor+3.108,n,.086,.093,.076)
  }
  for(let i=0;i<count;i++){
    const l=i/count,m=(i+.5)/count,r=(i+1)/count
    rod(work.wood,stain,p(l),p(m),.005,5)
    rod(work.wood,stain,p(m),p(r),.005,5)
    const x=a+spacing*(i+.5),y=p(m)[1]
    const w=.355,h=.451
    print(sheets,f,x,y-h*.5+.023,n,w,h,[.003,.222,.381,.99],.817)
    for(const s of sides){
      const u=x+w*.336*s
      work.wood.box(0xc59252,f,u,y-.014,n,.015,.083,.031)
    }
  }
}

export function lettering(work:Work){
  const canvas=paint(1024,640,g=>{
    g.fillStyle='#213831'
    g.fillRect(0,0,1024,640)
    g.strokeStyle=g.fillStyle='#f0d7a4'
    g.lineWidth=2
    g.textBaseline='middle'
    g.textAlign='center'
    g.strokeRect(6,5,1012,63)
    g.font='67px Maguntia, Georgia, serif'
    g.fillText('Fr. Baagøes   Kobbertrykkerie',512,43,976)
    g.font='bold 112px Georgia, serif'
    g.strokeRect(415,105,193,166)
    g.fillText('130',512,194,163)
    proof(g)
  })
  const sheets=new Batch()
  print(sheets,axis,4.786,4.088,.151,5.714,.381,[0,0,1,.115])
  work.wood.box(0x213831,axis,1.848,1.826,.161,.247,.223,.207)
  print(sheets,axis,1.848,1.826,.268,.232,.21,[.4,.15,.6,.44])
  drying(work,sheets,inkWall,3.382,6.452,.814,7)
  drying(work,sheets,axis,4.833,7.144,-6.79,5)
  sheets.mesh(work.group,new MeshStandardMaterial({map:canvas,vertexColors:true,side:DoubleSide,roughness:.896}),false)
}

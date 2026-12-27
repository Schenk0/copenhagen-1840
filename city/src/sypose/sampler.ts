import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch} from '../geometry'
import type {Work} from '../mason'
import {paint} from '../materials'
import {rod} from '../moulding'
import {pictureFrame,print} from '../prints'
import {axis,floor} from './plan'
import {rear} from './room'

const {sin,cos,PI}=Math

// Block out the pattern first, then replace each coloured square with
// a pair of crossed stitches. Keep the unworked linen between the rows.
function navneklud(g:CanvasRenderingContext2D){
  const red='#9d2922',green='#4f633e',rust='#c86028'
  g.fillStyle=red
  g.textAlign='center'
  g.textBaseline='middle'
  g.font='bold 49px Georgia, serif'
  for(const [j,row] of ['ABCDEFGHIJKL','MNOPQRSTUV','XYZ Æ Ø  12345'].entries()){
    g.fillText(row,256,84+j*61,386)
  }
  g.lineWidth=7
  for(let i=0;i<4;i++){
    g.fillStyle=i%2?rust:red
    for(let j=0;j<29;j++){
      const u=32+16*j
      g.fillRect(u-5,19+7*(j%2),10,10)
      if(j%2)g.fillRect(u-4,38,8,7)
    }
    g.translate(512,0)
    g.rotate(PI*.5)
  }
  for(const x of [112,256,400]){
    g.strokeStyle=green
    g.beginPath()
    g.moveTo(x,402)
    g.lineTo(x,298)
    g.moveTo(x,367)
    g.quadraticCurveTo(x-23,356,x-42,317)
    g.moveTo(x,367)
    g.quadraticCurveTo(x+23,356,x+42,317)
    g.stroke()
    for(const i of [-1,0,1]){
      const u=x+i*42,v=i?316:276
      for(let j=0;j<6;j++){
        const a=j*PI/3
        g.fillStyle=j%2?red:rust
        g.beginPath()
        g.arc(u+12*cos(a),v+12*sin(a),8,0,2*PI)
        g.fill()
      }
    }
    g.fillStyle=red
    g.fillRect(x-31,389,62,9)
    g.fillRect(x-19,398,38,34)
    g.fillRect(x-25,430,50,12)
  }
  const pixels=g.getImageData(0,0,512,512).data
  g.fillStyle='#ffefd2'
  g.fillRect(0,0,512,512)
  g.lineWidth=2.2
  for(let x=2;x<512;x+=4)for(let y=2;y<512;y+=4){
    const i=4*(x+y*512)
    if(!pixels[i+3])continue
    g.strokeStyle=pixels[i]<108?green:pixels[i]>182?rust:red
    g.beginPath()
    g.moveTo(x-2,y-2)
    g.lineTo(x+2,y+2)
    g.moveTo(x-2,y+2)
    g.lineTo(x+2,y-2)
    g.stroke()
  }
}

export function sampler(work:Work){
  const canvas=paint(512,768,g=>{
    navneklud(g)
    g.fillStyle='#2e3a34'
    g.fillRect(0,512,512,256)
    g.fillStyle=g.strokeStyle='#ffdda5'
    g.lineWidth=5
    g.strokeRect(16,525,480,228)
    g.font='bold 207px Georgia, serif'
    g.fillText('313',256,649,422)
  },11)
  const sheets=new Batch()
  const x=7.499,y=floor+1.761,w=.892,h=.807
  const n=pictureFrame(work,rear,x,y,.006,w,h,.042)
  print(sheets,rear,x,y,n,w,h,[0,0,1,2/3])
  for(const s of [-1,1])rod(work.iron,0x55422e,rear.pos(x+s*.392,y+.42,.028),rear.pos(x,y+.697,.018),.004,4)
  print(sheets,axis,10.03,1.766,.043,.423,.244,[0,2/3,1,1])
  sheets.mesh(work.group,new MeshStandardMaterial({map:canvas,vertexColors:true,side:DoubleSide,roughness:.837}),false)
}

import * as T from 'three'
import {box} from '../gammelholm/layout'
import {oak,pine,tar} from '../gammelholm/timber'
import {Batch,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {paint} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import {picturePlane} from '../nyhavn/academy/painter'
import {stand} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {blue,footing,linen} from './fixtures'
import {study} from './site'

const {sin,cos,PI}=Math

// A small on-site sketch. The same mill and open sky should be visible
// beyond the painter's hand from just behind the easel.
function picture(){
  return paint(512,384,g=>{
    const r=random(1825)
    g.fillStyle='#d5bc92'
    g.fillRect(0,0,512,384)
    const sky=g.createLinearGradient(0,0,0,263)
    sky.addColorStop(0,'#869ba4')
    sky.addColorStop(1,'#eee0be')
    g.fillStyle=sky
    g.fillRect(13,9,487,264)
    for(let i=0;i<124;i++){
      const a=i/124*7
      g.fillStyle=r()<.5?'#fff5cf3b':'#e6e3ce66'
      g.fillRect(i*3.17+16,69+37*sin(a)+31*r(),17+57*r(),2+r()*13)
    }
    g.fillStyle='#a5a16c'
    g.fillRect(13,259,487,112)
    for(let i=0;i<177;i++){
      const y=168+r()*99,x=14+r()*456
      g.fillStyle=r()<.37?'#807d59':'#656442'
      if(Math.abs(x-222)>124)g.fillRect(x,y+21*sin(.053*x),6+11*r(),266-y)
      g.fillStyle=r()<.61?'#85764399':'#d6bd7977'
      g.fillRect(x,263+r()*86,7+21*r(),2+r()*8)
    }
    const stroke=(c:string,w:number,x:number,y:number,u:number,v:number)=>{
      g.lineWidth=w
      g.strokeStyle=c
      g.beginPath()
      g.moveTo(x,y)
      g.lineTo(u,v)
      g.stroke()
    }
    g.fillStyle='#46362a'
    g.fillRect(181,156,77,124)
    for(let i=0;i<16;i++){
      const x=171+i*6
      stroke(i<6?'#a77a4a':'#5e4630',6,x,254,201+i*2.621,102+Math.abs(8-i)*1.677)
    }
    stroke('#392922',8,153,212,283,216)
    for(let i=0;i<4;i++){
      const a=i*PI/2-.774,x=104*cos(a),y=109*sin(a)
      stroke('#ecd1a3',16,222+.39*x,133+.39*y,222+x,133+y)
      stroke('#49301d',5,218,139,220+x,139+y)
    }
    for(let i=0;i<17;i++)stroke('#a97746ab',4,28+r()*384,314+r()*42,117+r()*291,347+r()*26)
  },17)
}

function parasol(w:YardWork){
  const f=footing(study,-1.041,.17)
  const p=f.pos,h=2.996,reach=1.806
  const shade=new MarketCloth()
  rod(w.body.wood,pine,p(0,-.041,0),p(0,h+.161,0),.033)
  prop(box(f,0,0,.087,.089))
  for(let i=0;i<12;i++){
    const a=PI*i/6
    const node=(t:number,u:number)=>{
      const x=a+PI*u/6
      const r=t*(reach-.107*sin(PI*u))
      return p(r*cos(x),h-.317*t-.429*t*t-.074*t*sin(u*PI),r*sin(x))
    }
    beam(w.trim.wood,oak,p(0,2.426,0),node(.561,0),.023,.024)
    for(let d=0;d<4;d++)rod(w.trim.wood,tar,node(d/4,0),node((d+1)/4,0),.011)
    shade.patch(9,8,.927,{field:i%2?0xc7ab73:linen,trim:blue,braid:1},(u,v)=>({
      p:node(.013+v*.987,u),grain:[u*.943,reach*v],slack:.419*v*sin(u*PI),hem:(1-v)*reach
    }))
  }
  shade.mesh(w.body.group)
}

export function painting(w:YardWork){
  parasol(w)
  const f=footing(study),p=(u:number,y:number,d=0)=>f.pos(u-.057,y,-picturePlane(y)-d)
  const lo=1.056,hi=1.667,r=.407
  const canvas=new Batch()
  canvas.quad(0xffffff,p(r,lo),p(r,hi),p(-r,hi),p(-r,lo))
  const art=picture()
  canvas.mesh(w.trim.group,new T.MeshStandardMaterial({map:art,emissiveMap:art,emissive:0xfffaeb,
    emissiveIntensity:.17,roughness:.886,side:T.DoubleSide}),false)
  const b=w.body.wood
  b.quad(oak,p(r,lo,.022),p(r,hi,.022),p(-r,hi,.022),p(-r,lo,.022))
  for(const s of sides){
    beam(b,pine,p(.333*s,-.067,.083),p(.082*s,1.632,.072),.065,.069)
    beam(b,oak,p(.407*s,lo,.011),p(.407*s,hi,.011),.023,.018)
  }
  beam(b,oak,p(0,-.16,.863),p(0,1.613,.099),.069,.074)
  beam(b,pine,p(0,.307,.077),p(0,1.972,.081),.09,.072)
  for(const [x,y] of [[.476,lo-.019],[.135,hi+.024],[.288,.613]])
    beam(b,pine,p(-x,y,.031),p(x,y,.031),.103,.046)
  prop(box(f,0,-.758,.813,.731))
  onDuty(f.point(0,0),f.point(0,-3),5,'paint')
  const s=stand(f)
  s('stool',1.332,-.173)
  dress(f)('volumes',1.342,.414,-.153,.163,.684)
  s('pail',-1.446,-.279)
  for(let j=0;j<7;j++)rod(w.trim.wood,j%2?tar:pine,
    f.pos(-1.459,.056,-.243),f.pos(-1.533+j*.037,.602+.084*sin(j),-.294),.009)
  onDuty(f.point(-2.127,1.111),f.point(0,-.511),8,'watch')
  onDuty(f.point(-2.549,.491),f.point(.116,-.573),19,'watch')
  onDuty(f.point(3.127,-.732),f.point(0,-31),2,'draw')
  onDuty(f.point(4.331,-1.321),f.point(3.176,-.663),10,'talk')
}

import {CanvasTexture,type Group} from 'three'
import {turf} from '../christians/planting'
import {errands} from '../errands'
import {carriage as berlin} from '../exercits/coach'
import {position} from '../gates/site'
import {Batch,along,type P,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {shrubs} from '../latin/planting'
import {Work,sides} from '../mason'
import {dress} from '../models'
import {stand} from '../placement'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {townhouse} from './jardin'
import {at,carriage,centre,curbs,divide,f,planting,service,yard} from './plan'

function gravel(){
  const sheet=document.createElement('canvas'),s=6
  sheet.width=104*s
  sheet.height=72*s
  const g=sheet.getContext('2d')!
  g.scale(s,s)
  g.translate(16,13)
  g.lineJoin=g.lineCap='round'
  g.globalCompositeOperation='lighter'
  const path=(a:number,b:number,x:number,y:number,width:number)=>{
    g.beginPath()
    g.moveTo(a,b)
    g.lineTo(x,y)
    g.strokeStyle='#200403'
    for(let i=0;i<8;i++){
      g.lineWidth=width*(1-i*.061)
      g.stroke()
    }
  }
  path(23,centre,66,centre,4.783)
  path(44,.31,44,24,3.519)
  for(const d of [29.73,58.25])path(d,4.65,d,19.58,2.77)
  for(const x of [4.65,19.58])path(29.73,x,58.25,x,2.49)
  for(const [x,d] of planting){
    const c=g.createRadialGradient(d,x,0,d,x,3.46)
    c.addColorStop(0,'#00cbfd')
    c.addColorStop(.24,'#009272')
    c.addColorStop(1,'#000000')
    g.fillStyle=c
    g.fillRect(d-3.5,x-3.5,7,7)
  }
  const m=new CanvasTexture(sheet)
  m.flipY=false
  return m
}

function garden({body,trim}:YardWork){
  const land=new Batch()
  land.surface(0xffffff,yard([.34,25],[24.68,25],[24.68,63],[.34,63]),()=>.024,p=>{
    const [x,n]=position(f,p)
    return [-n-14,x-9]
  })
  land.mesh(body.group,turf(gravel()),false)
  const {plant,row,finish}=shrubs(trim,f,123)
  const rng=random(1767)
  for(const [x,d] of planting)plant(x,-d,1.08,2.27)
  for(const x of [1.32,23.72]){
    row(x,-28,x,-41.41,1.65,2.141)
    row(x,-46.61,x,-60.26,1.48,2.141)
  }
  const put=dress(f)
  // Four clipped beds leave a turning court at each end of the plot.
  for(const s of sides)for(const d of curbs){
    const x=centre+s*2.118
    body.stone.box(0xb8ab96,f,x,.67,-d,.526,1.34,.526)
    body.stone.box(0x958876,f,x,.117,-d,.714,.251,.714)
    body.stone.box(0xc8bcaa,f,x,1.331,-d,.706,.167,.706)
    put('urn',x,1.414,-d,0,1.348)
    const v=d<44?1:-1
    const points:P[]=[[.06,.99],[.06,8.52],[.93,9.43],[3.16,9.43],[4.05,8.52],[4.05,.99],[3.11,.03],[1.04,.03]]
    for(const [i,[a,b]] of points.entries()){
      const [u,h]=points[(i+1)%points.length]
      row(x+s*a,-d-v*b,x+s*u,-d-v*h,.557,.816)
    }
    for(let i=0;i<6;i++)plant(x+s*(1.65+.76*rng()),-d-v*(1.28+i*1.377),.693+.675*rng(),1.672)
  }
  finish()
}

function rearCourt(work:YardWork){
  const {body}=work
  const face:Exterior={family:'render',colour:0xd9bf8c,cap:0xdbd1b6,wood:0x5b4636,
    bays:9,rows:[[.86,2.77],[4.09,5.63]],shutter:[1,7],door:[0,8]}
  buildWing(work,service,{front:face,back:{...face,colour:0xd7c59f,door:[2,6]},
    entry:{spring:3.26,rise:.63,colour:0x67483b},
    roof:{high:6.25,rise:3.3,tile:0xa35739,hip:.19,dormers:[3.1,21.94],stacks:[.198,.843]}},18407)
  for(const [a,b] of divide){
    const g=along(at(.205,a),at(.205,b)),l=b-a
    body.get('red').box(0xb66648,g,l/2,1.08,0,l,2.18,.264)
    body.stone.box(0xa58b70,g,l/2,2.145,0,l,.14,.319)
    for(const s of sides)body.roof.quad(0x93492e,g.pos(0,2.2,s*.2),g.pos(0,2.363,0),
      g.pos(l,2.363,0),g.pos(l,2.2,s*.2),.159,l*.521)
    const count=Math.ceil(l/4.5)
    for(let i=0;i<=count;i++)body.get('red').box(0xb35e44,g,.201+(l-.402)*i/count,1.08,0,.387,2.18,.381)
  }
}

function household(work:YardWork){
  berlin(work,carriage,0x405147)
  onDuty(carriage.point(0,1.54),carriage.point(0,.762),23,'wait')
  onDuty(at(centre+2.231,-1.23),at(centre,-8),12,'sentry')
  const place=stand(f)
  place('roseTray',8.39,-41.856,.337)
  place('wicker',7.743,-42.011,.168)
  place('pail',7.376,-42.552,-.411)
  onDuty(at(8.271,42.537),at(8.39,41.856),5,'stoop')
  errands(yard([4.65,33],[4.65,29.73],[9.36,29.73],[14.67,29.73],[19.58,29.73],[19.58,33],
    [19.58,55],[19.58,58.25],[15.11,58.25],[9.43,58.25],[4.65,58.25],[4.65,55]),[10,7],.974)
}

export function buildGulePalae(parent:Group){
  const work={body:new Work(),trim:new Work()}
  townhouse(work)
  rearCourt(work)
  garden(work)
  household(work)
  work.body.finish(parent,'Amaliegade 123',at(centre,35),560)
  work.trim.finish(parent,'Prinsens Have',at(centre,35),117)
}

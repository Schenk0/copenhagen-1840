import * as T from 'three'
import {Batch,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {paint} from '../materials'
import {sides,Work} from '../mason'
import {dress} from '../models'
import {turnings} from '../trinity/carving'
import {playhouse as f,stage} from './site'

const {sin,cos,PI}=Math
const flax=0xefd090,gilt=0xc29147,walnut=0x5f3d2c
const p=f.pos

// A touring company's painted drop. Translucent washes, distant hills
// and broken brushmarks on the water become legible down the centre aisle.
function prospect(g:CanvasRenderingContext2D){
  const r=random(173168)
  const sky=g.createLinearGradient(0,0,0,691)
  sky.addColorStop(0,'#52738b')
  sky.addColorStop(.58,'#b4c7ca')
  sky.addColorStop(.91,'#efca98')
  sky.addColorStop(1,'#92856e')
  g.fillStyle=sky
  g.fillRect(0,0,1024,700)
  const haze=g.createRadialGradient(453,354,18,453,354,252)
  haze.addColorStop(0,'#fff2c0')
  haze.addColorStop(1,'#fff7dd00')
  g.fillStyle=haze
  g.fillRect(0,0,1024,700)
  function dab(x:number,y:number,w:number,h:number,c:string){
    g.beginPath()
    g.ellipse(x,y,w,h,.066*r(),0,PI*2)
    g.fillStyle=c
    g.fill()
  }
  for(const [x,y] of [[341,133],[746,182],[642,311],[175,256]]){
    for(let i=0;i<118;i++){
      const d=(r()-.5)*311
      dab(x+d,y+r()*45+Math.abs(d)*.16,7+r()*50,2+r()*22,r()>.63?'#c2af9e29':'#fff4d63d')
    }
  }
  for(const [i,tone] of ['#ad9e96','#928b8c','#797979','#586863'].entries()){
    g.beginPath()
    g.moveTo(0,462)
    for(let x=0;x<=1024;x+=4){
      const h=391+i*26-(x-482)**2*.00041*(1+.31*i)
      g.lineTo(x,h+sin(x*.018+i)*12+cos(.053*x+i*2)*4+r()*6)
    }
    g.lineTo(1024,478)
    g.fillStyle=tone
    g.fill()
  }
  for(let i=0;i<42;i++){
    const x=666+r()*231,y=421-(x-642)*.511+r()*32,w=11+r()*32,h=r()*26+11
    g.fillStyle=r()<.5?'#daa96a':'#e1c798'
    g.fillRect(x,y,w,h)
    g.fillStyle='#775548'
    g.fillRect(x,y-5,w,5)
    for(let u=x+6;u<x+w-4;u+=9)g.fillRect(u,y+5,3,6)
  }
  for(const x of [227,274,707,796,734,719,760]){
    for(let j=0;j<82;j++)dab(x+r()*12,428-99*r(),r()*12+2,r()*23+2,'#44544368')
  }
  g.fillStyle='#768f98'
  g.fillRect(0,457,1024,243)
  for(let j=0;j<1632;j++){
    const x=r()*1024,y=457+r()*241
    dab(x,y,r()*43,.41+r()*2,Math.abs(x-443)<r()*102?'#f8e6ab9a':r()<.4?'#b8c8bc85':'#4357669c')
  }
  for(const x of [344,502,600]){
    const y=476+r()*42
    g.fillStyle='#51433a'
    g.fillRect(x-18,y,44,4)
    g.fillRect(x-1,y-61,2,61)
    g.beginPath()
    g.moveTo(x-3,y-59)
    g.lineTo(x-32,y-17)
    g.lineTo(x-3,y-8)
    g.fillStyle='#f9e6c6'
    g.fill()
  }
}

function painted(w:Work){
  const map=paint(1024,700,prospect,16)
  const backdrop=new Batch()
  backdrop.quad(0xffffff,p(6.931,1.098,-24.481),p(6.931,9.157,-24.481),
    p(-6.931,9.157,-24.481),p(-6.931,1.098,-24.481))
  backdrop.mesh(w.group,new T.MeshStandardMaterial({map,roughness:.962,side:T.DoubleSide,
    emissiveMap:map,emissive:0xffffff,emissiveIntensity:.047}))
  // Flats are shallow enough to be struck between acts. Each successive
  // colonnade is slightly smaller, lengthening the perspective on stage.
  for(const s of sides)for(let i=0;i<3;i++){
    const x=s*(4.274-i*.71),z=-19.083-i*2.186,k=1-i*.125
    const h=1.114+5.416*k
    turnings(w.wood,0xd8bc8c,f,x,z,[
      [1.109,.364*k],[1.257,.364*k],[1.314,.295*k],[1.339,.253*k],
      [h-.355,.184*k],[h-.267,.243*k],[h-.108,.338*k],[h,.347*k]
    ],12)
    w.wood.box(0xc7a779,f,x,h-.019,z,.856*k,.14,.884*k)
    w.wood.box(0xc29869,f,x+s*1.152,h+.15,z,2.994,.263,.775*k)
    for(let j=0;j<7;j++)w.wood.box(0x926a41,f,x+s*(.378*j-.257),h+.17,z+.394*k,.196,.181,.027)
  }
}

function drapery(w:Work){
  const cloth=new MarketCloth(),spec={field:0x9c3429,trim:0xe1b56c,braid:3}
  for(const s of sides){
    cloth.patch(48,22,2.298,spec,(u,v)=>{
      const draw=Math.exp(-((v-.631)**2)/.049)
      const wave=sin(39*u+v*1.7)+.33*sin(79*u-v*8)
      const x=2.814+2.17*u+.965*(1-u)*draw+.134*sin(v*PI*2.2)
      const h=7.653-6.443*v+.061*wave
      return {p:p(x*s,h,-stage-.372+.157*wave),grain:[u*2.41,6.51*v],hem:(1-v)*6.51,slack:v*.171}
    })
    w.iron.box(gilt,f,s*4.242,3.519,-stage-.236,1.273,.106,.161)
  }
  for(let j=-1;j<=1;j++){
    cloth.patch(30,8,2.961,spec,(u,v)=>{
      const x=j*2.913+(u-.5)*2.99
      const drop=sin(PI*u)*.634+.044*sin(32*u)
      return {p:p(x,7.354-v*(.461+drop),-stage+.191+.12*cos(36*u)),grain:[u*2.941,v*1.11],hem:(1-v)*1.14,slack:v*.081}
    })
  }
  cloth.mesh(w.group)
}

function bills(w:Work){
  const map=paint(1536,768,g=>{
    g.fillStyle='#e2d0aa'
    g.fillRect(0,0,1536,768)
    g.strokeStyle='#8c5a35'
    g.lineWidth=5
    g.strokeRect(12,13,1512,181)
    g.textAlign='center'
    g.fillStyle='#43342c'
    g.font='bold 83px Georgia, serif'
    g.fillText('Vesterbroes Nye Theater',768,132,1426)
    g.lineWidth=3
    g.strokeRect(13,235,384,507)
    g.strokeRect(22,243,366,491)
    g.font='51px Georgia, serif'
    g.fillText('Theater',205,341,345)
    g.font='26px Georgia, serif'
    g.fillText('paa Vesterbroe.',205,382)
    g.fillRect(83,421,240,2)
    g.font='bold 33px Georgia, serif'
    g.fillText('Dramatiske',205,499)
    g.fillText('Forestillinger.',205,539)
    g.font='italic 25px Georgia, serif'
    g.fillText('Sommeren 1840.',205,631)
    g.fillText('P. Pettoletti.',205,684)
  },17)
  const b=new Batch()
  b.quad(0xffffff,p(4.729,4.354,.36),p(4.729,5.738,.36),p(-4.729,5.738,.36),p(-4.729,4.354,.36))
  b.uv.splice(0,12,0,.721,0,1,1,1,0,.721,1,1,1,.721)
  for(const s of sides){
    const x=5.748*s
    w.wood.box(walnut,f,x,2.459,.099,1.197,1.706,.156)
    w.wood.box(flax,f,x,3.342,.169,1.446,.127,.337)
    b.quad(0xffffff,p(x+.514,1.788,.186),p(x+.514,3.159,.186),p(x-.514,3.159,.186),p(x-.514,1.788,.186),.267,.715)
  }
  b.mesh(w.group,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.787}))
}

export function scenery(parent:T.Group){
  const w=new Work()
  drapery(w)
  painted(w)
  bills(w)
  const stones=w.get('graniteSetts')
  stones.quad(0xad9b86,p(-6.147,.038,-.172),p(-6.147,.038,4.729),
    p(6.147,.038,4.729),p(6.147,.038,-.172),6.004,2.369)
  for(let i=0;i<38;i++){
    const x=(i-18.5)*.323
    w.stone.box(i%3===0?0x9f907c:0xb4a38e,f,x,.047,4.791,.317,.029,.184)
  }
  const put=dress(f)
  put('case',-2.614,1.131,-18.942,.07)
  put('pail',-1.866,1.131,-19.167)
  put('ladder',2.241,1.123,-20.3,.15,.995,.157)
  put('stool',1.731,1.127,-19.753)
  onDuty(f.point(5.971,1.713),f.point(5.734,.146),8,'browse')
  w.finish(parent,'Kulisser og teaterplakater',f.point(0,-12),147)
}

import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import {Batch,frame,type P,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {Work} from '../mason'
import {paint} from '../materials'
import {dress,dimensions} from '../models'
import {rod} from '../moulding'
import {picturePlane} from '../nyhavn/academy/painter'
import {rectangle,stand} from '../placement'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import {prop} from '../world'

const {sin,cos,PI}=Math

// Loose colour study of the view over the painter's shoulder. Leave the
// ground showing through the foreground and some of the roof outlines.
function prospect(){
  return paint(480,360,g=>{
    const rand=random(637)
    const stroke=(c:string,w:number,x:number,y:number,u:number,v:number)=>{
      g.lineWidth=w
      g.strokeStyle=c
      g.beginPath()
      g.moveTo(x,y)
      g.lineTo(u,v)
      g.stroke()
    }
    const sky=g.createLinearGradient(0,0,0,258)
    sky.addColorStop(0,'#7494aa')
    sky.addColorStop(1,'#eee0c2')
    g.fillStyle='#ddbf94'
    g.fillRect(0,0,480,360)
    g.fillStyle=sky
    g.fillRect(8,9,465,246)
    for(let i=0;i<180;i++){
      const x=8+425*rand(),y=65+66*sin(x*.016)+94*rand()
      stroke('#fff2d13d',3+13*rand(),x,y,x+44*rand(),y-8*rand())
      stroke(i%2?'#74514139':'#fff4d860',4,x,261+rand()*67,x+36,278+rand()*57)
    }
    for(let i=0;i<16;i++){
      const x=30+126*rand(),h=116+rand()*92
      stroke('#695343',2,x,244,x-5,h)
      stroke('#746353',.8,x-15,240,x-5,h+2)
      stroke('#685446',5,x-16,246,x+18,245)
    }
    // Foreshortened side bays, dormers and the spiral above the roof.
    for(let i=0;i<22;i++){
      const f=(i/21)**1.56,x=119+177*f,h=221-44*f
      stroke(i%2?'#8b5744':'#764433',7+f*10,x,256,x,h)
      stroke('#556866',8+f*9,x,h,x+7,h-8-20*f)
      stroke('#d0b782',1+f,x,h,x+13,h-2)
      for(let j=0;j<2;j++)stroke('#4c3831',2+f*5,x+2,h+6+j*(14+17*f),x+2,h+13+j*(14+17*f)+9*f)
      if(i%3===0)stroke('#7c5039',6+6*f,x,h-5,x,h-14-14*f)
    }
    stroke('#484844',24,202,198,202,147)
    for(const s of [-1,1]){
      stroke('#bb9458',2,202+8*s,195,202+8*s,151)
      stroke('#425350',5,202+10*s,144,202+s,72)
      for(let j=0;j<9;j++)stroke('#425650',3,202+11*s,148-j,202+21*s,165-j)
    }
    stroke('#72532e',1,202,77,202,55)
    for(let i=0;i<44;i++){
      const x=296+i*1.89,h=142+Math.abs(22-i)*1.9
      stroke('#b77a51',3,x,h,x,254)
      stroke('#dec99c',4,x,h,x,h+3)
      if(i%5===0)stroke('#96613d',3,x,h-7,x,h+.5)
    }
    for(let i=0;i<5;i++){
      const x=302+17*i
      stroke('#533f37',10,x,197,x,214)
      stroke('#503d34',i===2?18:10,x,226,x,252)
    }
    for(let i=0;i<118;i++){
      const x=382+69*rand(),y=161+76*rand()
      stroke(i%2?'#727540':'#4e5436',7,x,y,x+15*rand(),y-7)
    }
    for(let i=0;i<15;i++){
      const x=74+354*rand(),y=261+29*rand()
      stroke(i%3?'#3c3431':'#a44e31',4,x,y,x-1,y-(y-246)*.92)
      stroke('#8d68429c',2,x,y,x+16,y+2)
    }
  },7)
}

const position:P=[164.277,72.383],toward:P=[343.5,210.5]
const turn=Math.atan2(toward[0]-position[0],toward[1]-position[1])
const f=frame(position,cos(turn),-sin(turn))
const brass=0xcb9b4e,cherry=0x6a4328,walnut=0x4f3121

// A linen parasol clamped to the easel. The hem yields to the wind
// between the whalebone ribs while their eight tips stay taut.
function shade(w:Work){
  const cloth=new MarketCloth(),oak=w.wood
  const p=(u:number,y:number,n:number)=>f.pos(.31+u-.177*(y-1.11),y+.177*u,n-.62)
  rod(oak,cherry,p(0,1.093,0),p(0,2.597,0),.017,9)
  rod(w.iron,brass,p(0,2.541,0),p(0,2.669,0),.027,8)
  for(let i=0;i<8;i++){
    const point=(u:number,t:number)=>{
      const a=PI*.25*(i+u)
      const r=1.094*t*(1-.062*sin(PI*u))
      return p(r*cos(a),2.544-.409*t*t-.046*sin(PI*u)*t,r*sin(a))
    }
    cloth.patch(6,7,.834,{field:0xe9d9b6,trim:0x864532,braid:3},(u,t)=>({
      p:point(u,t),grain:[u*.841,t*1.17],slack:.216*t*t*sin(PI*u),hem:1.168*(1-t)
    }))
    for(let j=0;j<5;j++)rod(oak,walnut,point(0,j/5),point(0,(j+1)/5),.008,5)
    rod(w.iron,brass,p(0,2.108,0),point(0,.582),.006,5)
  }
  cloth.mesh(w.group)
}

export function painting(parent:Group){
  const w=new Work(),wood=w.wood
  const p=(x:number,y:number,n=0)=>f.pos(x-.057,y,-picturePlane(y)-n)
  const l=-.405,r=.405,lo=1.042,hi=1.649
  beam(wood,cherry,p(0,1.693,.064),p(0,.012,.658),.054,.064)
  beam(wood,walnut,p(-.49,lo-.038),p(.49,lo-.038),.114,.067)
  for(const s of [-1,1]){
    beam(wood,cherry,p(s*.359,.012,.058),p(s*.08,1.752,.058),.047,.062)
    rod(w.iron,brass,p(s*.214,.662,.064),p(0,.67,.419),.006,4)
  }
  beam(wood,walnut,p(.12,1.348,.053),p(.351,1.348,.053),.059,.063)
  const panel=new Batch()
  panel.quad(0xffffff,p(r,lo),p(r,hi),p(l,hi),p(l,lo))
  const map=prospect()
  panel.mesh(w.group,new MeshStandardMaterial({map,roughness:.911,side:DoubleSide,
    emissiveMap:map,emissive:0xffe6c6,emissiveIntensity:.154}),false)
  wood.quad(walnut,p(l,lo,.019),p(l,hi,.019),p(r,hi,.019),p(r,lo,.019))
  for(const y of [lo,hi])beam(wood,cherry,p(l,y,.009),p(r,y,.009),.023,.014,.003)
  for(const x of [l,r])beam(wood,cherry,p(x,lo,.009),p(x,hi,.009),.023,.014,.003)
  shade(w)
  prop(rectangle(f,-.047,-.734,.792,.68))
  groundContact(f.point(-.047,-.754),-turn,1.18,.895)
  stand(f)('stool',.891,-.242,.234)
  dress(f)('books',.891,dimensions.stool[1],-.242,.056,.823)
  onDuty(position,toward,5,'paint')
  onDuty(f.point(-.955,.309),f.point(-.191,-.651),19,'watch')
  onDuty(f.point(-1.194,-.496),f.point(-.191,-.651),9,'talk')
  w.finish(parent,'Børsen fra Slotspladsen',position,97)
}

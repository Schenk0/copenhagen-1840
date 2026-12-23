import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,random,type Frame} from '../geometry'
import {paint} from '../materials'
import {sides} from '../mason'
import {rod} from '../moulding'
import {outline} from '../trinity/carving'
import {type Chapel,cream,sandstone} from './craft'
import {standing} from './drapery'
import {lettering} from './inscriptions'
import {Figure,Studio} from './studio'
import {tau} from './site'

// An impression of the dark three-sitter group recorded in fig. 75.
// Keep it flat within the carved surround, like paint on copper.
export function portrait(w:Chapel,f:Frame){
  const map=paint(512,512,g=>{
    const seed=random(946)
    const shape=(ink:string,x:number,y:number,u:number,v:number,t=0)=>{
      g.fillStyle=ink
      g.beginPath()
      g.ellipse(x,y,u,v,t,0,tau)
      g.fill()
    }
    const tone=g.createRadialGradient(222,224,7,222,224,271)
    tone.addColorStop(0,'#64452c')
    tone.addColorStop(1,'#291e16')
    g.fillStyle=tone
    g.fillRect(0,0,512,512)
    for(const n of [-1,1,0]){
      const x=249+128*n,y=n<0?177:199+n*12
      g.save()
      g.translate(x,y)
      if(n===1)g.scale(-1,1)
      shape('#201b1a',0,136,106,108,.14)
      shape('#372623',-23,87,72,48,-.38)
      shape('#26211e',-22,164,88,107,-.293)
      shape('#b0926f',-4,56,42,16,.146)
      shape('#674631',5,46,24,16,.246)
      if(n===-1){
        shape('#45301f',5,77,64,9,.33)
        shape('#362e28',2,107,21,59)
        shape('#d3b28b',7,65,21,8)
      }else{
        shape('#483334',8,83,56,16)
        shape('#805d41',11,83,11,11)
        shape('#dab484',8,81,4,4)
        for(let i=0;i<15;i++)shape('#be9667',35*Math.cos(i*.21),55+17*Math.sin(i*.21),2.3,1.8)
      }
      shape('#261d18',-5,-2,49,58,.19)
      for(let j=0;j<(n===-1?64:31);j++){
        const a=seed()*5.182-1.756,r=43+seed()*13
        shape(j%3?'#3f2a22':'#52341e',Math.sin(a)*r,-18-Math.cos(a)*r,5+seed()*7,4+seed()*11)
      }
      const light=g.createRadialGradient(24,-11,0,12,0,49)
      light.addColorStop(0,'#e1b481')
      light.addColorStop(.52,'#b17f54')
      light.addColorStop(.91,'#6d4532')
      light.addColorStop(1,'#483022')
      g.fillStyle=light
      g.beginPath()
      g.ellipse(7,-1,34,46,-.106,0,tau)
      g.fill()
      shape('#7a4834',-24,3,7,10,-.171)
      shape('#614027',0,-11,11,3.8,-.211)
      shape('#5c3a23',30,-13,7,3,.192)
      shape('#422a1b',2,-7,7,3)
      shape('#40271b',30,-8,5,2)
      shape('#d8aa71',6,-8,1.7,1.6)
      shape('#efbf85',31,-8,1.2,1.3)
      shape('#966043',14,3,5,10,-.291)
      shape('#ddae7a',19,2,3.6,10.3,-.17)
      shape('#704029',17,12,6,2.1)
      shape('#7c422c',17,22,10,2.7,.083)
      shape('#ba7651',16,25,6,1.9)
      shape('#bf8e67',18,32,8,2.9)
      if(n===-1){
        shape('#543428',7,16,10,2.7,-.197)
        shape('#583728',25,16,8,2.5,.142)
        shape('#573525',13,39,12,7,.21)
      }
      g.restore()
    }
    const edge=g.createRadialGradient(223,196,45,253,233,272)
    edge.addColorStop(0,'rgba(40,26,17,.11)')
    edge.addColorStop(1,'rgba(27,18,14,.91)')
    g.fillStyle=edge
    g.fillRect(0,0,512,512)
  },17)
  const b=new Batch(),p=(a:number)=>f.pos(.772*Math.sin(a),3.274+.774*Math.cos(a),.383)
  for(let i=0;i<32;i++){
    const a=tau*i/32,d=tau*(i+1)/32
    b.tri(0xf7e4c4,f.pos(0,3.274,.383),p(a),p(d),[.5,.5],[.5-.5*Math.sin(a),.5+.5*Math.cos(a)],[.5-.5*Math.sin(d),.5+.5*Math.cos(d)])
  }
  const m=b.mesh(w.trim.group,new MeshStandardMaterial({map,side:DoubleSide,roughness:.481}),false)
  if(m)m.name='Sankt Petri kapel · Schupp'
}

export function cross(w:Chapel,g:Frame){
  const {body,trim}=w
  const p=g.pos
  body.stone.box(sandstone,g,-.031,3.228,.774,.201,2.779,.206)
  body.stone.box(cream,g,-.036,4.059,.773,1.369,.186,.249)
  body.stone.box(cream,g,0,1.341,.883,2.047,.236,.881)
  body.stone.box(sandstone,g,0,1.174,.786,1.745,.132,.737)
  for(let j=0;j<20;j++){
    const a=tau*j/20,r=.475+.153*Math.cos(j*2.813),d=.258
    rod(trim.iron,0xaf8450,p(d*Math.sin(a),4.063+d*Math.cos(a),.961),p(r*Math.sin(a),4.063+r*Math.cos(a),.912),.016,5)
  }
  outline(trim.iron,0x6a4830,g,0,4.044,.978,.219,.213,.042)
  for(let i=0;i<24;i++){
    const at=(k:number,t:number)=>{
      const u=k/12-1
      return p(.897*u,3.794+.171*u*u-.157*Math.sin(3.13*u)-t*(2.312+.131*u),.764+.042*Math.cos(k*1.314)+t*.11)
    }
    body.get('chips').quad(i%3===0?0x393130:0x282224,at(i,0),at(i,1),at(i+1,1),at(i+1,0))
    rod(trim.iron,0xbb9657,at(i,0),at(i+1,0),.021,5)
  }
  const workshop=new Studio()
  const angel=new Figure(workshop,g,1.473,1.076,-.649,.991,-.211)
  standing(angel,{
    lean:-.073,turn:-.577,inclination:.084,hair:'part',beard:0,lead:-1,wrap:1,sash:.228,
    right:[[-.334,1.289,.156],[-.536,1.574,.198]],
    left:[[.208,1.139,.192],[-.058,.901,.239]],
  })
  for(const s of sides)for(let k=0;k<8;k++){
    const u=k/7
    angel.curve(k%2?sandstone:cream,[
      [.158*s,1.31,-.129,.097],[s*(.244+.037*u),1.571,-.116,.079],
      [s*(.357+.046*u),1.631+.264*u,-.149,.048],[s*(.473-.077*u),1.729+.344*u,-.207,.007],
    ],5)
  }
  rod(trim.iron,0x927752,g.pos(-.159,3.124,1.123),g.pos(.029,3.511,.923),.023,5)
  workshop.finish(w.trim,'Sankt Petri kapel · Lassenius')
  lettering(trim.iron,0x765633,g,0,2.313,1.149,'Lassenius',.059,.602)
  lettering(trim.iron,0x765633,g,0,2.177,1.149,'1692',.064,.313)
}

import * as T from 'three'
import {along,dist,frame,Batch,type P,type V,type Frame} from './geometry'
import {type Work,sides,wall} from './mason'
import {rod} from './moulding'
import {paint} from './materials'
import {prop} from './world'
import {groundContact} from './traffic'

const red=0x9d3725,ivory=0xe6d9bb
const emblem=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.544,alphaTest:.47,
  map:paint(256,320,g=>{
    g.fillStyle=g.strokeStyle='#e2bc73'
    g.lineWidth=7
    g.textAlign='center'
    g.textBaseline='middle'
    g.font='italic 168px Georgia, serif'
    g.fillText('C',97,173)
    g.font='italic 144px Georgia, serif'
    g.fillText('R',161,167)
    g.font='52px Georgia, serif'
    g.fillText('VIII',124,276)
    // An abbreviated Christian VIII cipher beneath the crown.
    g.beginPath()
    g.moveTo(63,79)
    g.bezierCurveTo(53,53,43,20,126,37)
    g.bezierCurveTo(207,20,194,61,187,78)
    g.lineTo(63,79)
    g.moveTo(127,10)
    g.lineTo(127,77)
    g.moveTo(110,20)
    g.lineTo(144,20)
    for(const s of sides){
      g.moveTo(126+s*14,32)
      g.quadraticCurveTo(126+s*42,44,126+s*33,76)
    }
    g.stroke()
  })})

// The Danish army box had nine sides, an opening spanning two panels,
// a pivot post at the back and a shuttered observation slit on either side.
export function sentryBox(b:Work,at:P,heading:number){
  const f=frame(at,-Math.cos(heading),Math.sin(heading))
  const radius=.582,bottom=.168,top=2.477
  const edge=(i:number,r=radius)=>f.point(Math.sin(i*2*Math.PI/9)*r,Math.cos(i*2*Math.PI/9)*r)
  const footprint=Array.from({length:9},(_,i)=>edge(i))
  prop(footprint)
  groundContact(at,heading,1.12,1.18,.949)
  const {wood,iron}=b
  wood.surface(0x714026,footprint,()=>bottom+.007)
  wood.post(0x573822,f.point(0,-.413),-.081,2.369,.091,.081,16)
  wood.post(0x372c1e,at,.122,bottom,.551,.551,9)
  function boards(s:Frame,width:number,peep:boolean){
    const step=width/3
    for(let i=0;i<3;i++){
      const centre=(i+.5)*step
      const slit=peep&&i===1
      for(const [a,d] of (slit?[[bottom,1.697],[1.817,top]]:[[bottom,top]])){
        wood.box(i===2?0xa73a24:red,s,centre,(a+d)*.5,-.018,step-.003,d-a,.039)
      }
      if(slit){
        wood.box(0x6a2a19,s,centre,1.597,-.068,.183,.143,.029)
        for(const t of sides)wood.box(0x723824,s,centre+t*.097,1.668,-.066,.034,.422,.033)
      }
    }
  }
  for(let i=0;i<9;i++){
    const a=edge(i),d=edge(i+1)
    const s=along(a,d),w=dist(a,d)
    if(i!==0&&i!==8)boards(s,w,i===1||i===7)
    else wall(wood,red,s,0,w,2.269,top)
    for(const [y,height,c] of [[bottom,.107,0x552f1d],[top-.024,.177,red],[top+.042,.066,ivory]]){
      wood.box(c,s,w/2,y,.006,w+.042,height,.073)
    }
    if(i!==0){
      rod(wood,ivory,[a[0],bottom,a[1]],[a[0],top,a[1]],i===1||i===8?.047:.031,7)
      for(const y of [.431,1.311,2.125])iron.box(0x7d6856,s,w-.006,y,.032,.029,.029,.028)
    }
    const ridge=f.pos(0,3.319,0)
    const atHeight=(j:number):V=>{const [x,z]=edge(j,.647);return [x,top+.077,z]}
    const l=atHeight(i),r=atHeight(i+1)
    wood.tri(i%2?red:0x9c3223,l,ridge,r)
    if(i!==0)rod(wood,ivory,l,ridge,.013)
    rod(wood,ivory,l,r,.036)
  }
  wood.post(0xe4cf9f,at,3.288,3.387,.047,.073,14)
  wood.post(ivory,at,3.372,3.465,.074,.013,14)
  const sign=new Batch()
  const badge=(u:number,h:number)=>f.pos(u,h,.647*(3.319-h)/.765+.02-.364*Math.abs(u))
  for(const s of sides){
    const l=badge(s*.129,2.604),d=badge(s*.129,2.945)
    const m=badge(0,2.604),n=badge(0,2.945),u=s>0?0:1
    sign.tri(0xffffff,l,d,n,[u,0],[u,1],[.5,1])
    sign.tri(0xffffff,l,n,m,[u,0],[.5,1],[.5,0])
  }
  sign.mesh(b.group,emblem,false)
}

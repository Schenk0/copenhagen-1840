import {Color,Group,InstancedMesh,Matrix4} from 'three'
import {block,oak,tar,yaw} from '../fladen/kit'
import {Batch,frame,type Frame,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {metal} from '../siding'
import {groundContact} from '../traffic'
import {gold,granite,ledge,lightStone,sandstone,sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {gate,pillars} from './site'

const {sin,cos,PI}=Math
const bronze=0x5c6555,rim=0xab8345

// The ship prows are modelled on Pontoppidan’s view across Kongebroen.
// A cutwater curves up into a small gilt scroll under each projecting bow.
function prow(b:Batch,trim:Batch,f:Frame,y:number){
  const p=f.pos
  const side=(s:number,k:number,t:number)=>p(s*.159*(1-t*t)*(.474+.526*k),
    y+.291*k+.356*t*t-.046*sin(t*PI),.251+.461*t+.073*k)
  for(const s of sides){
    for(let i=0;i<5;i++){
      const a=i/5,v=(i+1)/5
      b.quad(bronze,side(s,0,a),side(s,1,a),side(s,1,v),side(s,0,v))
      rod(trim,rim,side(s,1,a),side(s,1,v),.018,5)
      if(s>0)b.quad(0x45473c,side(1,1,a),side(-1,1,a),side(-1,1,v),side(1,1,v))
    }
  }
  const tip=(i:number)=>p(0,y+.668-.079*cos(i*.62),.837+.076*sin(i*.62))
  for(let i=0;i<8;i++)rod(trim,gold,tip(i),tip(i+1),.027,5)
}

function crown({body,trim}:YardWork,f:Frame){
  const p=f.pos,b=body.iron
  sphere(b,bronze,f,0,7.665,0,.395,14)
  turnings(b,rim,f,0,0,[[7.642,.404],[7.683,.404]],16)
  turnings(b,gold,f,0,0,[[7.954,.304],[8.013,.366],[8.049,.335],[8.107,.354]],16)
  sphere(b,0x773525,f,0,8.127,0,.306,10,.207)
  for(let i=0;i<8;i++){
    const a=PI*i*.25
    const arc=(t:number)=>{
      const r=.311*cos(t*PI*.5)+.113*sin(t*PI)
      return p(r*cos(a),8.02+.381*sin(t*PI*.5),r*sin(a))
    }
    for(let j=0;j<6;j++)rod(b,gold,arc(j/6),arc((j+1)/6),.033,5)
    sphere(trim.iron,lightStone,f,.378*cos(a),8.183,.378*sin(a),.046,6)
    if(i%2)continue
    for(let j=0;j<10;j++){
      const meridian=(t:number)=>p(.397*cos(t)*cos(a),7.665+.397*sin(t),.397*cos(t)*sin(a))
      rod(trim.iron,rim,meridian((j-5)*.291),meridian((j-4)*.291),.018,4)
    }
  }
  sphere(b,gold,f,0,8.412,0,.083,8)
  rod(b,gold,p(0,8.472,0),p(0,8.697,0),.029,6)
  rod(b,gold,p(-.093,8.593,0),p(.093,8.593,0),.028,6)
}

function pillar(w:YardWork,f:Frame){
  const {body,trim}=w
  const base=body.get('honed')
  for(const [c,lo,hi,width] of [[granite,-.017,.208,1.738],[ledge,.208,.322,1.563],
    [sandstone,.322,.456,1.437],[lightStone,.456,1.557,1.278],[ledge,1.557,1.648,1.408],
    [sandstone,1.648,1.766,1.54],[lightStone,1.766,1.903,1.372]]){
    base.box(c,f,0,(lo+hi)*.5,0,width,hi-lo,width)
  }
  // Anchor relief on the plinth. Leave the lettering off.
  for(let i=0;i<4;i++){
    const g=at(f,0,0,i*PI*.5),b=trim.iron
    trim.stone.box(0x948468,g,0,1.008,.644,.871,.833,.051)
    trim.stone.box(0xdac6a0,g,0,1.008,.683,.767,.728,.043)
    rod(b,bronze,g.pos(0,.776,.731),g.pos(0,1.279,.731),.026)
    rod(b,bronze,g.pos(-.176,1.181,.731),g.pos(.176,1.181,.731),.029)
    for(const s of sides){
      rod(b,bronze,g.pos(0,.772,.731),g.pos(.202*s,.896,.731),.038)
      b.tri(bronze,g.pos(.241*s,1.011,.743),g.pos(.245*s,.834,.747),g.pos(.108*s,.919,.739))
    }
    sphere(b,rim,g,0,1.296,.736,.054,7)
    for(let j=0;j<4;j++)prow(body.iron,trim.iron,g,2.978+j*1.012)
  }
  turnings(base,sandstone,f,0,0,[[1.902,.601],[2.107,.554],[2.261,.409],[2.411,.447],
    [2.523,.366],[6.633,.308],[6.734,.357],[6.854,.44],[6.981,.465],[7.089,.378],[7.17,.302]],16)
  for(const y of [2.243,2.414,6.792,7.019]){
    const r=y===7.019?.463:.445
    turnings(body.iron,rim,f,0,0,[[y-.038,r],[y+.028,r+.009],[y+.043,r-.049]],16)
  }
  base.box(lightStone,f,0,6.977,0,.924,.157,.924)
  turnings(body.iron,bronze,f,0,0,[[7.166,.366],[7.227,.296],[7.319,.207]],12)
  crown(w,f)
  groundContact(f.point(0,0),yaw(f),2.71,2.54,.828)
}

// One cast-iron mesh for all the shot. Leave out the hidden centres of
// the piles and keep their timber beds in the ordinary workshop batches.
export function stacks({body,trim}:YardWork,plinths:[Frame,number,number][]){
  const xyz:V[]=[]
  for(const [f,width,depth] of plinths){
    const step=.232
    for(const s of sides){
      body.wood.box(tar,f,0,.071,s*step*depth/2,width*step+.079,.143,.089)
      body.wood.box(oak,f,s*step*width/2,.071,0,.093,.149,depth*step+.091)
    }
    for(let j=0;j<depth;j++){
      const l=width-j,h=depth-j
      for(let x=0;x<l;x++)for(let n=0;n<h;n++){
        if(x>0&&n>0&&x<l-1&&n<h-1)continue
        xyz.push(f.pos((x+.5-l*.5)*step,.124+.164*j,(n+.5-h*.5)*step))
      }
    }
    block(f,0,0,step*width+.094,step*depth+.091,.829)
  }
  const b=new Batch()
  sphere(b,0xffffff,frame([0,0],1,0),0,0,0,.115,7)
  const geometry=b.mesh(new Group(),metal)!.geometry
  const mesh=new InstancedMesh(geometry,metal,xyz.length),matrix=new Matrix4(),tint=new Color()
  for(const [i,p] of xyz.entries()){
    mesh.setMatrixAt(i,matrix.makeTranslation(...p))
    mesh.setColorAt(i,tint.setHex(i%7===0?0x614d39:i%3===0?0x383531:0x43403e))
  }
  mesh.name='Kugler'
  mesh.userData.streetInstances=true
  mesh.receiveShadow=mesh.castShadow=true
  trim.group.add(mesh)
}

export function monument(w:YardWork){
  for(const x of pillars){
    pillar(w,at(gate,x,0))
    const s=Math.sign(x)
    onDuty(gate.point(s*2.813,-1.615),gate.point(s*.651,-9.443),s>0?13:12,'sentry')
  }
}

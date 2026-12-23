import type {Frame} from '../geometry'
import {archFace,sides} from '../mason'
import {raised,rod} from '../moulding'
import {dress} from '../models'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {iron,lime,sandstone} from '../holmen/stonework'
import type {Arch} from './fronts'
import type {Lettering} from './lettering'

const {sin,cos,PI}=Math
const plaster=0xe0cfa8,deep=0x9a7956

export function fan({body,trim}:YardWork,f:Frame,{x,w,spring,rise}:Arch){
  const half=w*.5,head=archFace(f,x,spring,half,rise),p=f.pos
  const center=p(x,spring,-.221)
  body.wood.box(lime,f,x,spring+.023,-.113,w,.166,.228)
  for(let i=0;i<20;i++){
    const a=PI*i/20,b=PI*(i+1)/20
    const u=head(a,0,-.224),v=head(b,0,-.224)
    body.get('crownGlass').tri(0x958974,center,u,v)
    rod(body.wood,plaster,head(a,0,-.104),head(b,0,-.104),.062)
    if(i>0&&i%2===0)rod(trim.wood,lime,p(x,spring,-.096),head(a,0,-.096),.032)
    const at=(t:number)=>p(x+half*.479*cos(t),spring+.479*rise*sin(t),-.092)
    rod(trim.wood,lime,at(a),at(b),.028,5)
  }
}

// Larsen's three trading emblems run across the projecting bays. A boat
// full of goods separates the two relief figures of Neptune and Mercury.
export function tablets({body,trim}:YardWork,letters:Lettering,f:Frame,at:(i:number)=>number,y:number){
  const p=f.pos
  for(let i=0;i<5;i++){
    const x=at(i),end=!i||i===4
    const n=end?.058:.186
    raised(body.stone,0xd3c0a3,f,x,y,n,1.683,.721,.114,.039)
    if(end){
      letters.letters(i===0?'ANNO':'1756',f,x,y,n+.124,1.361,.559,0x684930)
      continue
    }
    raised(body.stone,deep,f,x,y,n+.093,1.543,.603,.062,.025)
    if(i===2){
      body.stone.quad(plaster,p(x-.51,y-.194,.417),p(x-.689,y-.059,.397),
        p(x+.651,y-.039,.393),p(x+.478,y-.221,.402))
      for(const s of sides)for(let j=0;j<2;j++){
        const a=x+s*(.138+j*.19)
        rod(trim.stone,plaster,p(a,y-.089,.398),p(a+s*.031,y+.083,.398),.076)
      }
      sphere(trim.stone,plaster,f,x,y+.062,.413,.119,9,.148)
    }else{
      const sign=i===1?1:-1
      dress(f)(i===1?'neptune':'mercury',x,y-.264,.368,PI+sign*.057,[.474,.277,.137])
    }
  }
}

export function pilasters({body,trim}:YardWork,f:Frame,w:number,h:number){
  for(const s of sides){
    const u=w*(.5+s*.181)
    raised(body.get('red'),0x99553c,f,u,h*.5,.014,.366,h,.224,.029)
    body.stone.box(sandstone,f,u,.517,.139,.502,1.054,.348)
    body.stone.box(sandstone,f,u,h-.286,.155,.558,.471,.331)
    for(const y of [1.01,1.118,h-.578,h-.479])trim.stone.box(lime,f,u,y,.19,.477,.076,.305)
  }
  trim.iron.box(iron,f,w*.5,h+1.197,.313,.033,.547,.089)
}

import {Group} from 'three'
import {tradeCue} from '../backyards/tradesCalls'
import {component,unit} from '../backyards/tradesFixtures'
import {type Batch,type Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {crane,at} from '../orlog/site'
import {timber} from '../siding'
import {ring} from '../timbers'
import {groundContact} from '../traffic'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {workman} from './crew'
import {block,brass,hands,hemp,iron,light,line,localGroup,oak,pine,red,tar,yaw} from './kit'
import {capstan,reserve} from './site'

const {PI,sin,cos}=Math
const high=1.109
function body(b:Batch,f:Frame,active:boolean){
  turnings(b,oak,f,0,0,[[.064,.511],[.184,.523],[.23,.363],[.753,.358],[.94,.511],[1.028,.596],
    [1.209,.583],[1.265,.529],[1.268,.372],[1.306,.352],[1.311,0]],16)
  for(const [h,r]of [[.119,.53],[.969,.587],[1.207,.582]]){
    b.post(iron,f.point(0,0),h-.042,h+.042,r,r,16)
  }
  b.post(brass,f.point(0,0),1.287,1.336,.125,.129,11)
  for(let i=0;i<8;i++){
    const g=at(f,0,0,i*PI/4)
    if(i%2||!active)b.box(0x231e18,g,.578,high,0,.039,.127,.146)
    else{
      b.box(pine,g,1.531,high,0,2.095,.108,.103)
      b.box(tar,g,.594,high,0,.101,.121,.121)
      b.box(red,g,2.533,high,0,.089,.111,.108)
    }
    b.box(light,g,.35,.513,0,.095,.559,.121)
    b.post(iron,g.point(.488,0),1.247,1.283,.036,.041,6)
  }
}
const bars=component(b=>body(b,unit,true),timber)

function base({body,trim}:YardWork,f:Frame){
  body.stone.post(0x887563,f.point(0,0),-.076,.093,.691,.691,12)
  groundContact(f.point(0,0),yaw(f),1.461,1.461)
  for(let j=0;j<20;j++){
    const g=at(f,0,0,j*.1*PI)
    trim.iron.box(iron,g,.558,.107,0,.07,.092,.058)
  }
}

export function winches(w:YardWork){
  for(const f of reserve){base(w,f);body(w.body.wood,f,false)}
  const f=capstan,p=f.pos,b=w.trim.wood
  base(w,f)
  const spindle=localGroup(w.trim.group,f)
  const rotor=new Group()
  spindle.add(rotor)
  bars(rotor)
  for(let i=0;i<7;i++)ring(b,hemp,f,0,.261+i*.071,0,.438,.036,PI/2,18)
  // Fairleads take the ropes below the heels of the walking men.
  for(const s of sides){
    rod(b,hemp,p(0,s>0?.676:.261,.44*s),p(1.061*s,.074,.611*s),.041)
    b.box(tar,f,s*1.954,.026,s*.611,2.131,.061,.344)
    for(const x of [1.01,2.987]){
      rod(b,iron,p(x*s,.061,s*.518),p(x*s,.061,s*.7),.063)
      for(const d of sides)b.box(iron,f,x*s,.079,s*.611+d*.111,.167,.137,.03)
    }
  }
  line(b,hemp,p(2.947,.081,.628),p(8.13,.73,1.558),.039,.094)
  line(b,hemp,p(-2.992,.081,-.618),p(-4.11,.042,-1.371),.038,.02)
  block(f,5.58,1.024,5.012,.799,.231)
  block(f,-3.668,-1.057,1.292,.643,.195)
  w.body.wood.box(tar,f,8.118,.74,1.558,.049,.218,.221)
  const {set,man}=hands(crane)
  set('hawser',-19.072,-7.927,.091,1.548)
  man(-18.733,-6.09,-19.072,-7.927,3,'stoop')
  man(-8.387,-3.296,-10.711,-3.777,5,'watch')
  man(-19.839,-2.671,-15.218,-5.578,4,'talk')
  for(const d of sides)w.body.wood.box(tar,crane,14.052+1.236*d,.118,-8.468,.173,.221,1.054)
  for(let j=0;j<3;j++)for(let i=0;i<6;i++){
    const v=-8.803+i*.138
    b.box(j%2?oak:pine,crane,14.174,.28+j*.129,v,3.719,.126,.127)
    b.box(red,crane,12.363,.28+j*.129,v,.113,.132,.132)
  }
  block(crane,14.174,-8.457,3.835,1.013)
  set('cask',11.176,-8.438)
  set('case',10.387,-8.395)
  set('hawser',8.911,-7.691,.338)
  man(14.084,-7.119,14.103,-8.053)
  man(16.454,-6.872,14.511,-6.911,4,'watch')

  // Each bar, its pusher and both grips share one rotating parent.
  // Compute foot travel from arc length so inner men take fewer steps.
  const men=[1,4,2,0].map((dye,i)=>{
    const lane=new Group()
    lane.rotation.y=-PI*i*.5
    rotor.add(lane)
    const radius=2.04+.169*sin(2.522*i)
    const push=workman(lane,3,dye,radius,0,-.466)
    return {radius,push}
  })
  const centre=f.point(0,0)
  return (time:number,dt:number,distance:number)=>{
    const angle=.423*time+.037*sin(time*1.77)
    rotor.rotation.y=-angle
    for(const [i,{push,radius}]of men.entries()){
      const phase=(angle*radius/1.092+i*.136)%1
      const beat=cos(phase*PI*4)
      push(time+i*2.519,distance,.871-.024*beat,.379+.046*beat,high,.466,phase)
    }
    // Twenty teeth on the iron ratchet. The pawl drops at each step.
    const before=angle-dt*(.423+.065*cos(time*1.77))
    if(distance<18&&Math.floor(before*10/PI)!==Math.floor(angle*10/PI))
      tradeCue(time,centre,'buckle',.146,1.09+.085*sin(time*3.71),16)
  }
}

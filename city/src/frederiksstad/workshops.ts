import {type P,along,dist,random} from '../geometry'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {stand} from '../placement'
import {groundContact} from '../traffic'
import {prop} from '../world'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {axis,colours,pt,rectangle,signs,span} from './site'
import {sheds,yardWalls} from './ruinPlan'

const {chalk,wood,stone}=colours

function wall(w:YardWork,[a,b]:P[],fence:boolean){
  const f=along(a,b),length=dist(a,b)
  const {body,trim}=w
  if(!fence){
    body.get('whitewash').box(0xd0bea1,f,length/2,1.379,0,length,2.875,.388)
    body.stone.box(0x9b8b74,f,length/2,.233,0,length,.517,.433)
    body.stone.box(chalk,f,length/2,2.816,0,length,.183,.532)
    for(let i=1;i<length/6;i++)body.stone.box(stone,f,i*6,1.351,0,.444,2.826,.557)
  }else{
    body.wood.box(0x725440,f,length/2,1.013,0,length,1.998,.066)
    const count=Math.floor(length/.217)
    for(let i=0;i<count;i++){
      const x=length*(i+.5)/count
      trim.wood.box(0x47372b,f,x,1.039,0,.018,1.977,.079)
      if(i%11===0)body.wood.box(wood,f,x,1.043,0,.156,2.171,.149)
    }
    for(const y of [.491,1.719])body.wood.box(wood,f,length/2,y,.046,length,.127,.065)
  }
}

function masons(w:YardWork){
  const set=stand(axis),put=dress(axis),rnd=random(712)
  for(const n of [228,232,236.27,240.81]){
    const x=-50.326+.422*rnd()
    for(let i=0;i<6;i++){
      const width=.352+.091*rnd(),height=1.173+1.926*rnd()
      const f=along(pt(x,n-i*.389),pt(x+.104,n-i*.389+1))
      const q=(d:number,y:number,t:number)=>f.pos(d,y,t+.199*y)
      const block=w.body.stone
      const color=i%3?0xc6b79f:0x9e9180
      for(const s of signs){
        const d=s*width*.5
        block.quad(color,q(d,0,0),q(d,height,0),q(d,height,.154),q(d,0,.154))
      }
      for(const t of [0,.154])
        block.quad(color,q(-width*.5,0,t),q(-width*.5,height,t),q(width*.5,height,t),q(width*.5,0,t))
      block.quad(chalk,q(-width*.5,height,0),q(-width*.5,height,.154),q(width*.5,height,.154),q(width*.5,height,0))
    }
    prop(rectangle(axis,x+.289,n-.96,.791,2.391))
  }
  for(const [x,n] of [[-45.629,228.857],[-48.429,237.134],[-47.62,255.466]]){
    const y=.867
    for(const s of signs)w.body.wood.box(wood,axis,x+s*.916,.409,n,.237,.839,.879)
    raised(w.body.get('honed'),chalk,axis,x,y,n-.477,2.892,.309,.949,.072)
    put('shellKey',x,y+.175,n,0,.843,Math.PI*.5)
    prop(rectangle(axis,x,n,2.942,.917))
    groundContact(pt(x,n),Math.atan2(axis.dz,axis.dx),3.12,1.024)
    set('pail',x-1.566,n+.714)
    set('stool',x+.601,n-.796)
  }
  for(const [i,n] of [226.383,227.56,229.24,230.45].entries()){
    const x=-41.293+.579*rnd()
    const y=.911+.306*rnd()
    w.body.get('honed').box(chalk,axis,x,y*.5,n,.948,y,.928)
    put(i===0?'corinthian':'urn',x,y,n,.37*i,i===0?.8:1.168)
    prop(rectangle(axis,x,n,.926,.926))
  }
  set('ladder',-52.214,247.984,1.571)
  set('washTub',-43.94,258.881)
  set('case',-48.481,254.452)
  set('sack',-46.411,238.437)
  set('lumber',-46.6,244.181,.312)
}

export function lines(w:YardWork,x:number,n:number,id:number){
  const put=dress(axis)
  const p=(u:number,h:number)=>axis.pos(x+u*7.37,h,n)
  const sag=(u:number)=>2.717-.367*Math.sin(u*Math.PI)
  for(const u of [0,1]){
    w.body.wood.post(wood,pt(x+u*7.37,n),0,2.957,.082,.068)
    prop(rectangle(axis,x+u*7.37,n,.141,.141))
  }
  for(let i=0;i<10;i++)rod(w.body.wood,wood,p(i/10,sag(i/10)),p((i+1)/10,sag((i+1)/10)),.016,4)
  for(let i=0;i<5;i++){
    const u=(i+.5)*.2
    put(i===id?'towel':'sheet',x+u*7.37,sag(u),n,0,[.914,1.161+.148*(i%3),1.277],0,
      -.153*Math.cos(u*Math.PI),i===id?0xb5b6b5:0xfff5dc)
  }
}

export function workshops(w:YardWork){
  for(const [i,h] of sheds.entries()){
    const work=i===1||i===2||i===3||i===7,l=span(h)
    const bays=i===0?9:Math.max(4,Math.round(l/(work?3.29:2.543)))
    const p:Exterior={family:work?'straw':'render',wood:work?0x4e5646:0x72492d,colour:work?0xc4a582:i%2?0xd4c29f:0xd9ad76,
      bays,rows:work?[[1.287,3.187]]:[[1.058,3.266],[4.897,6.852]],shutter:work?[0,2,4]:[0],door:[1,bays-2],
      surrounds:!work}
    buildWing(w,h,{front:p,back:{...p,door:[2],shutter:[]},end:{...p,bays:3,door:[1],shutter:[]},
      otherEnd:{...p,bays:3,door:[],shutter:[]},
      roof:{high:work?4.387:7.8,rise:work?2.459:3.794,tile:i===3?0x624e41:0x965039,
        hip:work?.04:.197,dormers:work?[]:[l*.24,l*.71],stacks:work?[.219]:[.228,.774]}},i*33+37)
  }
  yardWalls.forEach((v,i)=>wall(w,v,i>2))
  for(const s of signs){
    const x=s*3.371
    w.body.stone.box(0xbdac91,axis,x,1.862,190.583,1.024,3.776,1.04)
    w.body.stone.box(chalk,axis,x,3.717,190.583,1.244,.284,1.261)
    dress(axis)('urn',x,3.864,190.583,0,1.463)
    for(let k=0;k<19;k++)w.body.wood.box(wood,axis,x,1.704,191.177+.164*k,.103,3.157,.159)
    for(const y of [.476,2.827])w.body.wood.box(0x483427,axis,x,y,192.65,.163,.196,3.097)
    prop(rectangle(axis,x,192.473,.278,3.473))
  }
  masons(w)
  lines(w,47.26,260.637,1)
  lines(w,56.67,266.513,2)
  const set=stand(axis)
  set('washTub',52.34,262.711)
  set('nested',52.811,263.824)
  set('pail',53.32,262.979)
  set('barrelBasket',58.312,264.123)
}

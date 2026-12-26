import {backHouse} from '../backyards/ranges'
import type {Wing} from '../courts'
import {dist,type Frame,type P,random} from '../geometry'
import {legend,sides,wall} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {adjoining,arch,courts,eckert,face,first,frameHouse,fruit,gateSouth,hedemann,joiners,
  kretz,linen,lodger,mews,middle,ranges,span,stores,villa,walk,wheelers,winterfeldt,woodGate,type Zone} from './site'

const ivory=0xded1b4,reed=0xccac74,plaster=0xd3c5a6,sage=0xb6b295,brick=0xad6843
const pine=0x5d4029,tar=0x48392b,iron=0x423e38,leaf=0x425346,brickRed=0x723e2f
const {PI,sin,cos}=Math

function house(w:YardWork,wing:Wing,base:number,colour:number,bays:number,count:number,wood:number,seed:number){
  const formal=base>1.3,spanWidth=span(wing),storey=formal?3.248:2.748
  const head=formal?2.135:1.877
  const rows:P[]=Array.from({length:count},(_,i)=>[base+i*storey,base+i*storey+head-(i===count-1?.212:0)])
  const height=rows[count-1][1]+(formal?.826:.641)
  const front:Exterior={family:colour===brick?'red':'render',colour,bays,rows,
    wood,sash:wing===mews?0x73533e:ivory,cap:formal?ivory:plaster,surrounds:formal,cellar:formal,
    door:wing.gate?undefined:[bays-1],shutter:formal?undefined:[0,bays-1]}
  const back:Exterior={...front,family:seed%3?'render':'straw',colour:seed%3?reed:0xb98d56,
    surrounds:false,cellar:false,door:[0],shutter:[1,bays-1]}
  const depth=dist(wing.p[0],wing.p[3])
  const tile=[0x94472a,0x964e31,0xb6653c,0x6a584d,0x7f4730][seed%5]
  const dormers=formal&&bays>5?[.167,.5,.833]:[.246,.741]
  buildWing(w,wing,{front,back,
    entry:wing.gate?{spring:formal?2.693:2.483,rise:formal?1.061:.707,colour:wood}:undefined,
    roof:{tile,high:height,rise:depth*(formal?.45:.417),hip:.074,
      stacks:spanWidth>14?[.173,.769]:[.207],
      dormers:count>=3?dormers.map(v=>v*spanWidth):[]}},seed)
  const f=face(wing)
  if(formal){
    course(w.body.stone,ivory,f,0,spanWidth,base+storey-.179,
      [[-.11,-.021],[-.103,.14],[-.034,.163],[.03,.22],[.074,.211],[.077,-.017]])
    const high=rows[1][1]+.181
    for(let i=0;i<bays;i++){
      const x=(i+.5)*spanWidth/bays
      const width=Math.min(1.386,.566*spanWidth/bays)+.428
      w.trim.stone.box(ivory,f,x,high,.101,width,.096,.285)
      if(i===0||i===bays-1)for(const d of sides)
        raised(w.trim.stone,plaster,f,x+d*width*.42,high-.165,.007,.13,.282,.229,.038)
    }
  }
  if(wing===kretz)relief(w,f,spanWidth,base+storey-.66)
  if(wing===winterfeldt){
    w.trim.wood.box(pine,f,wing.gate![0],3.721,.187,3.414,.384,.394)
    legend(w.trim,f,wing.gate![0],3.735,.409,3.478,.428,['TRØSTENS BOLIG'],true)
    w.body.stone.box(plaster,f,spanWidth/2,3.947,.064,spanWidth,.127,.121)
  }
  if(wing===eckert||wing===hedemann){
    const y=rows[2][0]-.6
    const width=spanWidth*3/bays
    raised(w.body.stone,0xb7a787,f,spanWidth/2,y,.015,width,.617,.041,.016)
    if(wing===eckert){
      for(let j=0;j<93;j++){
        const at=(i:number)=>f.pos((spanWidth-width)*.5+i*width/93,y+.144*sin(i*PI*16/93),.071)
        rod(w.trim.stone,ivory,at(j),at(j+1),.039,4)
      }
    }else{
      dress(f)('festoon',spanWidth/2,y-.087,.137,0,1.289)
    }
  }
}

// Eight small, clothed working figures amid scrolling stems. These are
// low relief studies of Hansen's subject, not facsimiles of the figures.
function relief({trim,body}:YardWork,f:Frame,width:number,h:number){
  const b=trim.stone,tone=0xe6ddc9
  body.stone.box(0xa8987e,f,width/2,h,.037,width,.747,.082)
  for(const s of sides)trim.stone.box(ivory,f,width/2,h+.364*s,.094,width,.039,.127)
  for(let i=0;i<8;i++){
    const x=(.5+i)*width/8,d=i%2?1:-1
    const p=(u:number,y:number,n=.142)=>f.pos(x+d*u,h+y,n)
    const limb=(u:number,y:number,v:number,t:number,r=.036)=>rod(b,tone,p(u,y),p(v,t),r,6)
    const e=i%3*.061
    sphere(b,tone,f,x+d*.058,h+.204,.134,.086,8,.096)
    sphere(b,ivory,f,x,h+.013,.131,.105,7,.161)
    b.quad(tone,p(-.089,.075),p(.097,.057),p(.161,-.098,.159),p(-.135,-.105,.157))
    limb(.047,-.044,.166,-.138,.061)
    limb(.166,-.138,.104,-.29)
    limb(-.072,-.056,-.174,-.218,.042)
    limb(-.174,-.218,-.286,-.235)
    limb(-.036,.102,-.207,.082+e)
    limb(.063,.107,.231,.009+e)
    limb(.231,.009+e,.329,.059)
    limb(.212,-.167,.407,.274-e,.018)
    limb(.329,.264-e,.442,.214-e,.028)
    for(const s of sides){
      for(let j=0;j<14;j++){
        const scroll=(v:number)=>{
          const a=v*PI/6
          return p(s*(.718+.0174*(15-v)*cos(a)),.067+.0182*(15-v)*sin(a),.128)
        }
        rod(b,ivory,scroll(j),scroll(j+1),.023,4)
      }
      b.tri(tone,p(.431*s,-.218),p(.729*s,-.286),p(.536*s,-.141))
      b.tri(ivory,p(-.056*s,.117),p(-.311*s,.313),p(-.184*s,.127))
    }
  }
}

// Visitors can walk under all six long eaves. Separate wall and post
// footprints leave the floor open between them.
function roof(w:YardWork,zone:Zone){
  const {f,width,depth,posts}=courts[zone].open
  const {body,trim}=w,p=f.pos,b=body.wood
  const seed=Math.floor(width*164),rnd=random(seed)
  const dry=zone==='relief'||zone==='garden'
  const high=dry?3.283:4.421,low=dry?2.542:3.298
  const tint=dry?leaf:seed%2?tar:brickRed
  const at=(n:number)=>low-(n+.203)*(high-low)/(depth-.203)
  const face=body.get(seed%2?'red':'straw')
  wall(face,seed%2?brick:0xbd8b58,f,0,width,-.062,high,-depth+.261)
  wall(face,0x84634a,f,0,width,-.062,high,-depth)
  const tile=zone==='linen'?0x754b39:0x9d5032
  body.roof.quad(tile,p(-.131,at(-depth),-depth),p(-.131,at(.552),.552),
    p(width+.131,at(.552),.552),p(width+.131,at(-depth),-depth),width*.287,depth*.315)
  for(const distance of [-depth+.192,-.2]){
    const y=at(distance)
    b.box(pine,f,width/2,y-.098,distance,width,.243,.229)
    for(const x of posts)b.box(tint,f,x,y*.5,distance,.221,y,.213)
  }
  for(const x of posts){
    body.stone.box(0x766650,f,x,.16,-.181,.289,.333,.297)
    trim.iron.box(iron,f,x,.352,-.183,.247,.061,.237)
    beam(b,pine,p(x,high-.157,-depth+.166),p(x,low-.157,-.2),.162,.19)
    beam(b,pine,p(x,low-1.144,-.189),p(x,low+.014,-1.824),.132,.141)
    for(const d of sides){
      if(x<.3&&d<0||x>width-.3&&d>0)continue
      beam(b,tint,p(x,low-.992,-.188),p(x+.927*d,low-.164,-.188),.13,.14)
    }
  }
  for(let j=0;j<=Math.floor(width/.53);j++){
    const x=j*width/Math.floor(width/.53)
    beam(trim.wood,rnd()<.48?pine:tar,p(x,at(.481)-.093,.481),p(x,high-.082,-depth),.087,.122)
  }
  for(const x of [.018,width-.018]){
    beam(b,pine,p(x,at(.552),.552),p(x,high,-depth),.131,.184)
    b.quad(tar,p(x,0,-depth),p(x,high,-depth),p(x,high,-depth+.261),p(x,0,-depth+.261))
  }
  body.wood.box(tint,f,width/2,at(.536)-.051,.537,width+.321,.205,.117)
  const place=dress(f)
  for(let j=1;j<posts.length;j+=2){
    const x=(posts[j]+posts[j-1])/2
    rod(trim.iron,iron,p(x,low-.208,-.201),p(x,low-.39,-.201),.012)
    place('lantern',x,low-.786,-.197,.372*j,.791)
  }
}

export function buildings(w:YardWork,zone:Zone){
  function main(wing:Wing,bays:number,colour:number,floors:number,seed:number,wood=leaf){
    house(w,wing,1.706,colour,bays,floors,wood,seed)
  }
  function yard(wing:Wing,bays:number,colour:number,floors:number,seed:number){
    house(w,wing,1.077,colour,bays,floors,seed%2?leaf:brickRed,seed)
  }
  switch(zone){
    case 'garden':
      yard(gateSouth,4,0xcba078,3,259)
      main(fruit,9,0xd1b582,3,529)
      yard(walk,5,sage,3,331)
      yard(first,8,brick,2,122)
      break
    case 'wheels':
      main(eckert,5,0xd0c1a6,4,171,brickRed)
      main(mews,5,0xe5bb86,3,175,tar)
      yard(middle,12,0xc68850,3,113)
      yard(wheelers,3,brick,3,445)
      break
    case 'linen':
      main(lodger,7,0xd7b585,4,287,0x304c52)
      yard(linen,4,0xad744b,3,628)
      break
    case 'machines':
      main(kretz,8,0xcebaa0,4,652,0x604734)
      yard(joiners,6,sage,2,584)
      yard(woodGate,6,0xc89359,3,442)
      yard(frameHouse,9,brick,2,369)
      break
    case 'sugar':
      main(hedemann,7,0xe0c9ab,4,457,0x453731)
      main(adjoining,5,0xb5b6b0,4,221)
      yard(stores,12,brick,3,438)
      yard(arch,13,0xc5945a,2,529)
      break
    case 'relief':
      yard(winterfeldt,9,0xe2c188,3,646)
      main(villa,7,reed,3,706)
  }
  for(const [i,{wing,use}]of ranges[zone].entries())
    backHouse({...w,near:w.trim},wing.p,use,Math.round(face(wing).x*63)+i)
  roof(w,zone)
}

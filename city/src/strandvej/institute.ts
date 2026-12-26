import {Group} from 'three'
import {Activity} from '../exercits/activity'
import {box,turn} from '../faelled/site'
import {floor,ground,iron,oak,pile,stand,Yard} from '../faelled/yard'
import {game,players} from '../garden/play'
import {dist,type Frame,type P} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {plankDoor,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {buildWing,type Exterior} from '../wing'
import {prop} from '../world'
import {s,school,wings} from './site'

const ochre=0xc88343,cream=0xe7dcbf,duck=0x5e7568
const start=1.177
function porch(w:Yard,q:Frame,x:number){
  const f=turn(q,x,6.57)
  const {body,trim}=w
  const y=start
  for(const z of sides){
    body.get('render').box(ochre,f,z*1.315,y+1.4,.781,.331,3.407,1.671)
    body.stone.box(0x95836d,f,z*1.315,y+.158,.781,.374,.626,1.699)
    body.get('render').box(ochre,f,z*1.532,y+6.156,.062,.28,5.48,.21)
  }
  for(const [h,u] of [[3.09,2.96],[3.177,3.12],[3.291,3.361]])body.stone.box(cream,f,0,y+h,.846,u,.101,1.876)
  body.iron.box(0x586660,f,0,y+3.359,.849,3.438,.066,1.945)
  // Recessed door and symmetrical lights above the canopy.
  plankDoor(trim,f,0,1.627,y+.432,2.334,0x743c26)
  for(const [lo,hi] of [[3.611,5.979],[6.536,8.17]]){
    const h=(lo+hi)/2
    body.wood.box(0x403b33,f,0,y+h,.061,2.193,hi-lo,.102)
    for(let i=0;i<4;i++)trim.wood.box(cream,f,(i-1.5)*.696,y+h,.134,.086,hi-lo,.098)
    for(let i=0;i<=3;i++)trim.wood.box(cream,f,0,y+lo+i*(hi-lo)/3,.136,2.174,.074,.098)
  }
  for(let i=0;i<3;i++)body.stone.box(0x988976,f,0,y+.34-i*.153,.799+.692*i,2.312,.206,1.507)
  prop(box(f,0,1.321,3.13,2.554))
}

function buildings(w:Yard){
  const front:Exterior={family:'render',colour:ochre,sash:0xf1e8cd,wood:duck,cap:cream,
    bays:15,rows:[[.467,1.831],[2.933,5.084],[6.399,8.57]]}
  const end={...front,bays:4}
  for(const [i,h] of wings.entries()){
    const design={...front,bays:i===0?15:9}
    const openings=i===0?[3,9,10,11,12,13,14]:[4]
    w.raise(start,()=>buildWing(w,h,{
      front:{...design,blind:openings},back:design,end,otherEnd:i===0?end:undefined,
      roof:{high:9.386,rise:5.218,hip:.391,tile:0xa94e2e,
        stacks:i?[.201,.749]:[.122,.327,.676,.925],dormers:i?[7.158,13.321,19.386]:[18.766,21.779,24.817]}
    },1839+i*132))
    w.body.stone.box(0x817360,h.f,0,start-.139,0,h.w+.062,.933,h.d+.063)
    porch(w,h.f,i===0?-11.688:0)
  }
  lettering(w.body.iron,iron,school,-2.922,start+5.553,6.675,'1839',.419,2.513)
}

function slate(w:Yard){
  const f=turn(school,4.236,10.197,-.143),y=floor(f)
  for(const side of sides){
    const u=side*1.344
    w.body.wood.box(oak,f,u,y+1.243,0,.112,2.524,.13)
    beam(w.body.wood,oak,f.pos(u,y+1.781,-.061),f.pos(u,y-.016,-.71),.097,.099)
    w.body.wood.box(oak,f,0,y+1.512+.844*side,0,2.752,.082,.158)
  }
  w.body.wood.box(0x233738,f,0,y+1.514,0,2.622,1.627,.097)
  const chalk=w.trim.get('honed')
  const p=(u:number,h:number)=>f.pos(u,h+y,.073)
  function line(...points:P[]){
    for(let i=1;i<points.length;i++)rod(chalk,0xe7e1c8,p(...points[i-1]),p(...points[i]),.011,4)
  }
  line([-.962,1.411],[.912,1.414])
  line([-.742,1.611],[.641,1.615],[.404,1.42],[-.475,1.431],[-.742,1.611])
  line([.045,1.614],[.048,2.205],[.557,1.714],[.046,1.702])
  line([-.048,2.128],[-.562,1.697],[-.043,1.708],[-.048,2.128])
  lettering(chalk,cream,f,0,y+.964,.067,'ET SKIB',.227,1.932)
  prop(box(f,0,-.243,2.808,.881))
  const desk=turn(school,5.378,14.279,.223)
  const h=pile(desk,'table',0,0)+.801
  const put=dress(desk)
  put('books',-.241,h,.04,-.11)
  put('inkstand',.359,h,.079,1.717)
  stand(f,1.842,.624,.261,1.942,2,'talk')
  stand(f,.511,1.687,0,.017,19)
  stand(f,-.773,2.929,0,.053,10)
}

// Reuse the garden players' timing and gestures, including the precise
// release and catch positions. Rotate the same trajectory into this court.
function breakTime(parent:Group){
  const group=new Activity('Frikvarter')
  const update=game(group)
  const [a,b]=players
  const span=dist(a,b)
  const here=s(-3.262,20.44),there=s(-3.262-span,20.44)
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0])-Math.atan2(there[1]-here[1],there[0]-here[0])
  const h=(ground(here)+ground(there))/2
  group.position.set(here[0]-a[0]*Math.cos(angle)-a[1]*Math.sin(angle),h-.015,
    here[1]+a[0]*Math.sin(angle)-a[1]*Math.cos(angle))
  group.rotation.y=angle
  parent.add(group)
  stand(school,-3.262,20.44,-9,20.44,8,'throw')
  stand(school,-3.262-span,20.44,-2,20.44,17,'catch')
  stand(school,-2.942,22.341,-7,20.44,19,'greet')
  stand(school,-8.712,17.684,-5.292,20.399,19)
  return (time:number,_dt:number,p:P)=>{
    group.visible=dist(p,here)<52
    if(group.visible)update(time,a)
  }
}

export function institute(parent:Group){
  const w=new Yard()
  buildings(w)
  slate(w)
  for(let i=0;i<3;i++){
    const f=turn(school,5.2,18.963+3.22*i,-Math.PI/2)
    const h=floor(f)
    for(const j of sides)w.body.wood.box(duck,f,j*1.043,h+.23,0,.105,.539,.36)
    w.body.wood.box(oak,f,0,h+.467,0,2.911,.077,.453)
    prop(box(f,0,0,2.892,.441))
  }
  stand(school,-15.733,13.236,-14.5,13.942,3,'talk')
  stand(school,-14.352,14.104,-15.466,13.364,11)
  stand(school,2.765,27.23,-4,20,19,'greet')
  pile(school,'basket',-16.014,12.407)
  pile(school,'waterPail',-13.731,9.82)
  w.finish(parent,'Det kongelige Institut',school,539,177)
  return breakTime(parent)
}

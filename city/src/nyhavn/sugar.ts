import {barrow} from '../carts'
import {along,random} from '../geometry'
import {doorLeaf,lime} from '../holmen/stonework'
import {onDuty,pine,tar} from '../holmen/yard/exterior'
import {office,warehouse} from '../holmen/yard/houses'
import {face} from '../holmen/yard/plan'
import {arch,archFace,sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pierced} from '../palace/masonry'
import {pitched} from '../pitched'
import {rectangle,stand} from '../placement'
import {groundContact} from '../traffic'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {north,quay as g,slope} from './fronts'
import {annex,backWing,gate,ovens,steward,walls6,warehouse6} from './head'
import {billets} from './landing'
import {enclosure} from './merchant'
import {loft} from './storehouse'
import {buildHouse} from './street'
import {hoisting} from './tackle'
import {yardWalls} from './yardPlan'

function cellar(work:YardWork){
  const {body}=work,{w,f,p}=slope(gate)
  const colour=0xe1c897,x=w*.473
  const leaf={x,y:-.04,w:2.817,h:3.433,rise:.648}
  pierced(body.get('render'),f,w,colour,4.37,[leaf])
  doorLeaf(work,f,leaf,.301,0x684834)
  arch(body.stone,0xd5be98,archFace(f,x,leaf.h+leaf.y-leaf.rise,leaf.w*.5,leaf.rise),0,.211,-.014,.133,13)
  for(const s of sides)body.stone.box(lime,f,x+s*(leaf.w*.5+.109),1.346,.028,.218,2.799,.148)
  for(const i of [1,2,3]){
    const q=face(slope(gate),i)
    wall(body.stone,colour,q.f,0,q.w,-.054,4.369)
  }
  pitched(body,p,4.371,1.411,0x99432c)
}

// Rows of hollow, unglazed moulds beside a stack of syrup pots.
// The last row shows how the cones fit point-first over the pots.
function pottery({body,trim}:YardWork){
  const f=along(g(47.239,31.336),g(47.241,27.522)),angle=Math.atan2(f.dz,f.dx)
  const len=3.814,rng=random(313)
  prop(rectangle(f,len*.5,0,len,.898))
  groundContact(f.point(len*.48,0),angle,len+.12,1.037,.619)
  for(const x of [.121,len*.5,len-.121])for(const s of sides){
    body.wood.box(tar,f,x,.356,s*.364,.104,.713,.118)
    body.wood.box(pine,f,x,.603,s*.197,.117,.099,.457)
  }
  for(const s of sides){
    body.wood.box(pine,f,len*.5,.694,s*.217,len,.088,.427)
    trim.wood.box(0x543b24,f,len*.5,.613,s*.371,len-.239,.103,.057)
  }
  for(let i=0;i<9;i++)for(const s of sides){
    const x=(i+.5)*len/9+.032*rng(),n=s*.211+.023*rng()
    const c=[0xb56844,0x955337,0xc17a54,0xad6f50][Math.floor(rng()*4)]
    if(i===2&&s>0)continue
    if(i<5){
      const h=1.19+rng()*.114
      turnings(body.stone,c,f,x,n,[[.738,.163],[.777,.158],[h,.037],[h,.026],[h-.054,.031]],11)
    }else{
      turnings(body.stone,i%2?0x7d5038:0x9d5a34,f,x,n,[
        [.738,.097],[.839,.144],[.937,.143],[.977,.106],[1.026,.111],[1.048,.116],[1.051,.085],[.954,.077]
      ],11)
      if(i>=7)turnings(body.stone,c,f,x,n,[
        [.945,.041],[1.481,.179],[1.504,.185],[1.507,.161],[1.079,.057],[1.031,0]
      ],11)
    }
  }
  onDuty(f.point(1.038,.763),f.point(1.057,.162),3,'browse')
  onDuty(f.point(.252,1.35),f.point(1.182,.689),2,'talk')
}

export function refinery(work:YardWork){
  const {body,trim}=work
  cellar(work)
  buildHouse(work,annex,{floors:3,bays:2,eave:10.419,rise:3.063,paint:0xcfa45a,roof:0x954427,
    door:1,attic:'mansard',join:0x4f452f,sash:0xe5d6b3,stacks:[.461]})
  enclosure(work,walls6.flatMap(yardWalls))
  office(work,steward,{bays:5,door:3,eave:7.11,rise:2.592,wood:true,paint:0xd9ac63,chimney:[.25,.78]})
  office(work,backWing,{bays:5,door:3,eave:7.631,rise:2.494,paint:0xc2864e,chimney:[.361]})
  warehouse(work,ovens,{bays:7,eave:7.337,rise:2.223,paint:0xb26b46,upper:true,hatches:[1,5],frame:0x584135})
  const hook=loft(work,warehouse6,{floors:3,bays:9,eave:9.381,rise:4.052,colour:0xd2a25f,tile:0x914029,hatch:4,door:0x465047})
  hoisting(work,hook,12.703)
  // Two square brick flues serve the boiling house.
  for(const x of [5.51,13.114]){
    const {f}=ovens,y=x<7?14.713:13.193
    body.get('red').box(0x9e5e47,f,x,(y+7.61)*.5,-1.976,.921,y-7.61,.934)
    for(const v of [y-1.11,y-.191,y-.033]){
      body.stone.box(0x65544a,f,x,v,-1.976,1.062,.129,1.068)
    }
    trim.iron.box(0x322b29,f,x,y+.042,-1.976,.784,.033,.787)
    for(const side of sides)rod(trim.iron,0x433732,f.pos(x+.456*side,10.736,-1.976),f.pos(x+.461*side,y-.282,-1.976),.019)
  }
  pottery(work)
  const set=stand(north),put=dress(north)
  set('cask',46.436,23.719,.126,1.25)
  set('cask',46.583,24.669,.096,1.15)
  set('case',47.236,23.061,.124)
  put('sack',47.314,.354,23.041,-.391)
  onDuty(g(47.851,23.498),g(47.322,23.053),3,'stoop')
  barrow(g(53.743,30.02),-.746,'cargo')
  set('chest',56.141,33.73,1.133)
  set('cask',57.226,38.017,.031,1.197)
  set('cask',57.799,39.114,.127)
  set('cask',58.712,39.447,.252,1.039)
  set('sack',56.764,39.402,-.047)
  onDuty(g(56.761,37.232),g(56.044,36.191),3,'watch')
  onDuty(g(56.122,38.047),g(56.779,37.321),5,'talk')
  billets(work,ovens.f,9.968,1.409,7,18)
  billets(work,ovens.f,14.116,1.491,5,16)
}

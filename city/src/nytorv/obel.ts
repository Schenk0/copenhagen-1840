import type {Frame,P} from '../geometry'
import {type Chapel,cream} from '../latin/craft'
import {shifted,sides} from '../mason'
import {dress} from '../models'
import {course} from '../moulding'
import {tongue,turnings} from '../trinity/carving'
import {house,stringCourse} from './houses'
import {hostel} from './innPlan'
import {hood} from './lights'
import {board} from './trade'

const stone=0xd4bf99,shade=0x9b8166

function balcony(w:Chapel,f:Frame,x:number){
  const y=5.163
  w.trim.stone.box(stone,f,x,y-.016,.257,1.899,.097,.385)
  w.body.stone.box(shade,f,x,y+.312,.16,1.891,.671,.203)
  for(const s of sides){
    const u=x+s*.878
    w.trim.stone.box(stone,f,u,y+.331,.253,.199,.722,.191)
    w.trim.stone.box(stone,f,u,6.998,.247,.091,2.526,.151)
    w.trim.stone.box(cream,f,u-s*.045,6.993,.308,.038,2.546,.072)
    w.trim.stone.box(stone,f,u,8.231,.312,.192,.513,.217)
    w.trim.stone.box(stone,f,u,8.518,.346,.303,.121,.339)
  }
  const profile:P[]=[[0,.112],[.052,.112],[.068,.081],[.093,.079],[.102,.058],
    [.158,.075],[.221,.107],[.281,.109],[.361,.086],[.429,.054],[.501,.043],
    [.536,.057],[.541,.078],[.573,.089],[.612,.084],[.635,.121]]
  for(let i=0;i<6;i++)turnings(w.trim.stone,stone,f,x+.253*(i-2.5),.322,
    profile.map(([a,r])=>[a+y,r]),9)
  course(w.trim.stone,cream,f,x-1.024,x+1.024,5.791,[
    [-.084,.067],[-.045,.288],[-.016,.428],[.043,.479],[.067,.431],[.069,.113],
  ])
  hood(w,f,x,8.543,2.451,.471)
}

function meander(w:Chapel,f:Frame,l:number,r:number){
  const count=21,dx=(r-l)/count,y=9.087
  w.body.stone.box(0xbb9c77,f,(l+r)*.5,y,.038,r-l,.291,.129)
  for(const s of sides)w.trim.stone.box(stone,f,(l+r)*.5,y+s*.168,.089,r-l,.051,.137)
  const fret:P[]=[[0,-.116],[.474,-.116],[.474,.034],[.284,.034],[.284,-.014],[.088,-.014],
    [.088,.114],[.716,.114],[.716,-.116],[1,-.116]]
  for(let i=0;i<count;i++){
    const x=l+i*dx
    tongue(w.trim.stone,cream,f,x,y,.117,fret.map(([u,h])=>[u*dx,h]),.023)
  }
}

// Læssøe's two end bays project slightly. In 1840 the roof still had
// its original glazed pantiles and a single slope.
export function lassen(w:Chapel){
  const projection=.141,high=12.798
  const {f,l,line}=house(w,hostel,{
    id:7,bays:[{x:2.156,w:1.55},{x:4.963,w:1.391},{x:7.245,w:1.391},
      {x:9.527,w:1.391},{x:11.809,w:1.391},{x:14.091,w:1.391},{x:16.861,w:1.55}],
    high,rows:[[2.069,4.212],[5.824,8.151],[9.914,11.826]],masonry:'red',
    shade:0x986047,sash:0xf4ecd7,paint:0x34433b,edge:stone,cellar:1.774,basementDoor:3,
    projection,rear:0xc9c1ac,formal:true,shop:i=>i===2?'glass':i===3?'china':undefined,
    gate:{spring:2.965,rise:1.343,paint:0x364238},surround:(i,k)=>k===1&&(i===0||i===6),
    roof:{tile:0x544a46,rise:5.591,hip:.011,stacks:[.153,.82]},
  })
  for(const i of [0,6])balcony(w,f,line[i].x)
  const left=(line[0].x+line[1].x)*.5,right=(line[5].x+line[6].x)*.5
  meander(w,f,left,right)
  for(const h of [4.625,5.712])stringCourse(w,f,0,l,h,stone)
  for(const [a,b] of [[0,left],[right,l]])for(const y of [4.625,5.349])course(w.body.stone,stone,f,a,b,y,[
    [-.102,.051],[-.095,.252],[-.068,.347],[.046,.319],[.077,.295],[.084,.051],
  ])
  for(let i=0;i<40;i++){
    const x=(i+.5)*l/40
    w.trim.stone.box(stone,f,x,high-.451,x<left||x>right?.353:.231,.137,.231,.34)
  }
  board(w,shifted(f,0,.112),16.849,4.934,3.532,'SJÆLLAND',0x423e31,.362)
  board(w,f,8.49,4.943,4.185,'J. RASMUSSEN',0x5c3c2a,.428)
  dress(f)('oil',14.994,3.831,.027)
}

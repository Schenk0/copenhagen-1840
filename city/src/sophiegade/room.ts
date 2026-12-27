import {along,dist,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,ivory,panel} from '../nyhavn/lodging/joinery'
import {Textiles} from '../nyhavn/lodging/textiles'
import {panelling} from '../openShop'
import type {YardWork} from '../wing'
import {axis,ceil,floor,point,room,stair} from './plan'
import {boards} from './stairs'
import {curtains,settle} from './soft'

const {left,right,front,back,door,w}=room
export const wallColour=0x638271
const walnut=0x613720,pear=0x975e36
const wash=along(point(.587,3.444),point(.587,back))
const table=along(point(.929,2.084),point(.111,2.084))
export const washTop=floor+.884,tableTop=floor+.781

function shell(work:YardWork){
  const {body,trim}=work
  const plaster=body.get('whitewash')
  const x=(left+right)*.5,d=(front+stair.front)*.5
  const l=door-w*.5,r=door+w*.5
  const cap=stair.front-back
  plaster.box(chalk,axis,x,floor-.083,-d,right-left,.148,stair.front-front)
  plaster.box(ivory,axis,x,ceil+.066,-d,right-left,.132,stair.front-front)
  for(const u of [left-.087,right+.087]){
    plaster.box(wallColour,axis,u,(ceil+floor)*.5,-d,.174,ceil-floor,stair.front-front)
  }
  for(const [a,b,y] of [[left,l,floor],[l,r,floor+2.187],[r,right,floor]]){
    plaster.box(wallColour,axis,(a+b)*.5,(ceil+y)*.5,-back-cap*.5,b-a,ceil-y,cap)
  }
  for(const s of sides)body.wood.box(chalk,axis,door+s*w*.5,floor+1.092,-back-cap*.5,.047,2.184,cap+.018)
  body.wood.box(ivory,axis,door,floor+2.183,-back-cap*.5,w,.069,cap+.023)
  body.wood.box(pear,axis,door,floor+.008,-back-cap*.5,w,.025,cap+.044)
  boards(work,left,right,front,stair.front,floor,0xf5c689)
  const walls=[point(left,front),point(left,back),point(right,back),point(right,front)]
  function dado(a:P,b:P){
    panelling(trim,a,b,floor,.611,0xc1bba1,chalk)
  }
  for(let i=0;i<4;i++){
    const a=walls[i],b=walls[(i+1)%4]
    const f=along(a,b),span=dist(a,b)
    course(body.get('whitewash'),ivory,f,0,span,ceil,[
      [-.127,0],[-.127,.036],[-.103,.036],[-.092,.027],[-.044,.076],[-.046,.102],[.02,.102]
    ])
    trim.wood.box(0xc3aa70,f,span*.5,ceil-.171,.009,span,.012,.014)
    if(i!==1)dado(a,b)
  }
  dado(walls[1],point(l-.127,back))
  dado(point(r+.127,back),walls[2])
}

function trestle({body,trim}:YardWork,f:Frame,top:number,w:number,d:number){
  const y=top-.068
  body.wood.box(pear,f,0,top-.026,0,w,.052,d)
  body.wood.box(walnut,f,0,y,0,w-.032,.033,d-.032)
  body.wood.box(walnut,f,0,y-.081,0,w-.098,.139,d-.096)
  for(const s of sides)for(const e of sides){
    const foot=f.point(s*(w*.5-.099),e*(d*.5-.093))
    body.wood.post(walnut,foot,floor+.028,y-.218,.022,.043,9)
    body.wood.post(pear,foot,y-.224,y-.125,.054,.042,9)
    trim.iron.post(brass,foot,floor,floor+.041,.029,.028,8)
    trim.wood.post(walnut,foot,y-.243,y-.211,.031,.057,9)
  }
  raised(trim.wood,pear,f,0,y-.086,d*.5-.049,w-.298,.109,.024,.009)
  for(const s of sides){
    const x=s*w*.193
    rod(trim.iron,brass,f.pos(x,y-.086,d*.5-.032),f.pos(x,y-.086,d*.5+.013),.018,8)
  }
}

function linenPress(work:YardWork){
  const {body,trim}=work
  const f=along(point(4.169,5.235),point(4.767,5.235))
  const oak=0x78492d
  body.wood.box(walnut,f,0,floor+1,.304,1.147,1.739,.541)
  for(const s of sides){
    for(const n of [.148,.538])body.wood.post(oak,f.point(s*.502,n),floor,floor+.193,.055,.086,8)
    const u=s*.279
    body.wood.box(pear,f,u,floor+1.117,.581,.549,1.348,.042)
    panel(work,f,u,floor+1.128,.6,.412,1.198,oak)
    raised(trim.wood,pear,f,u,floor+.284,.569,.545,.236,.037,.021)
    for(const [x,y] of [[u,.28],[s*.049,1.093]]){
      rod(trim.iron,brass,f.pos(x,floor+y,.598),f.pos(x,floor+y,.631),.022,9)
    }
  }
  body.wood.box(oak,f,0,floor+1.868,.319,1.263,.084,.631)
  for(const [y,w] of [[.147,1.176],[.416,1.153],[1.807,1.196]]){
    body.wood.box(walnut,f,0,floor+y,.313,w,.039,.614)
    trim.wood.box(0xbb8556,f,0,floor+y,.624,w,.009,.014)
  }
}

function stove({body,trim}:YardWork){
  // A small two-stage iron stove, cold on a June morning.
  const f=along(point(.681,4.783),point(1.13,5.11))
  const black=0x373432,iron=0x514b44
  const foot=f.point(0,0)
  body.stone.box(0x756651,axis,.671,floor+.018,-4.793,.746,.036,.823)
  for(const s of sides)for(const z of sides){
    body.iron.post(black,f.point(s*.179,z*.164),floor+.031,floor+.206,.024,.047)
  }
  const rings=[[.174,.302],[.221,.325],[.269,.292],[.899,.292],[.944,.319],
    [.993,.222],[1.542,.216],[1.573,.244],[1.614,.21],[1.728,.071],[1.817,.034]]
  for(let i=1;i<rings.length;i++){
    const [a,r]=rings[i-1],[b,s]=rings[i]
    body.iron.post(i<5?black:iron,foot,floor+a,floor+b,r,s,16)
    if(i===2||i===4||i===7)trim.iron.post(0x9b713b,foot,floor+b-.012,floor+b+.013,s+.005,s+.005,16)
  }
  for(const [y,h] of [[.426,.095],[.66,.217]]){
    raised(body.iron,0x211e1a,f,0,floor+y,.206,.321,h+.049,.094,.016)
    raised(trim.iron,iron,f,0,floor+y,.298,.283,h,.021,.01)
    rod(trim.iron,brass,f.pos(.073,floor+y,.313),f.pos(.131,floor+y+.022,.364),.014)
  }
  rod(body.iron,black,f.pos(0,floor+1.432,-.143),f.pos(0,floor+1.432,-.638),.069,12)
}

export function sal(work:YardWork){
  shell(work)
  trestle(work,table,tableTop,1.174,.764)
  trestle(work,wash,washTop,.932,.521)
  linenPress(work)
  stove(work)
  const cloth=new Textiles()
  curtains(work,cloth)
  settle(work,cloth)
  cloth.finish(work.trim.group)
}

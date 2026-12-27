import {along,dist,type Frame} from '../geometry'
import {cabinet,casing,dado} from '../joinery'
import {shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk} from '../nyhavn/lodging/joinery'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,ceiling,entry,floor,needlework,point,pos,right,room,steps,table} from './plan'
import {blueLime,custard,iron} from './street'

const {left,front,back}=room
export const cupboard=along(point(left,0),point(left,1))
export const rear=shifted(axis,0,-back)
export const chest=along(point(right(back),back),point(right(front),front))
export const walnut=0x5c3926,pear=0x9a5d34,wood=0x75462c
const putty=0xcfc0a1,jade=0x5d756f
const {x,d}=needlework
export const chair=along(point(x,d),point(x-.393,d+.918))

function chamber({body,trim}:YardWork){
  const k=right(front),r=right(back)
  const l=entry.x-entry.w*.5,u=entry.x+entry.w*.5
  const p=body.get('whitewash'),planks=body.get('floorboards')
  const a=pos(left,floor,front),b=pos(left,floor,back),c=pos(r,floor,back),e=pos(k,floor,front)
  const w=(k-left)*.408,span=(back-front)*.386
  planks.tri(0xe3b98d,a,b,c,[0,0],[0,span],[(r-left)*.408,span])
  planks.tri(0xe3b98d,a,c,e,[0,0],[(r-left)*.408,span],[w,0])
  planks.quad(0xd1a270,pos(l,floor,steps.end),pos(l,floor,front),
    pos(u,floor,front),pos(u,floor,steps.end),entry.w*.408,.136)
  const m=(left+k)*.5,v=(front+back)*.5
  p.box(chalk,axis,m,ceiling+.088,-v,k-left+.07,.176,back-front+.182)
  body.wood.box(walnut,axis,m,floor-.083,-v,k-left+.018,.161,back-front+.041)
  p.box(blueLime,axis,left-.093,1.671,-v,.186,2.964,back-front+.141)
  p.box(blueLime,axis,(left+r)*.5,1.671,-back-.11,r-left+.131,2.961,.22)
  const corners=[point(left,front),point(left,back),point(r,back),point(k,front)]
  for(const [i,t] of corners.entries()){
    const s=corners[(i+1)%4],f=along(t,s),width=dist(t,s)
    course(p,custard,f,0,width,ceiling,[[-.116,.01],[-.103,.054],[-.078,.058],[-.031,.109],[-.017,.131],[.005,.142]])
    trim.wood.box(jade,f,width*.5,ceiling-.156,.008,width,.011,.018)
    trim.wood.box(custard,f,width*.5,ceiling-.179,.01,width,.017,.024)
  }
  for(const z of [1.745,3.876,5.567]){
    const w=right(z)-left
    body.wood.box(putty,axis,left+w*.5,ceiling-.053,-z,w,.106,.183)
    trim.wood.box(custard,axis,left+w*.5,ceiling-.114,-z,w,.026,.153)
  }
  // Two closed doors suggest the stair hall and the private rooms.
  for(const [f,a,b,x] of [[cupboard,front,back,4.384],[rear,left,r,5.662]] as const){
    const w=.937
    casing(body,trim,f,x,floor,w,1.956,putty)
    cabinet(body,trim,f,x,floor,w,1.956,0x829084,0x97a597)
    for(const [j,h] of [[a,x-w*.5-.132],[x+w*.5+.132,b]])dado(body,trim,f,j,h,floor,.627,putty)
  }
  const facing=along(point(k,front),point(left,front))
  dado(body,trim,facing,0,k-u-.044,floor,.62,putty)
  dado(body,trim,facing,k-l+.044,k-left,floor,.62,putty)
  dado(body,trim,chest,0,dist(corners[2],corners[3]),floor,.619,putty)
}

function worktable({body,trim}:YardWork){
  const {w,x,d,h,span}=table
  const y=floor+h
  body.wood.box(wood,axis,x,y-.042,-d,w,.047,span)
  body.wood.box(pear,axis,x,y-.013,-d,w+.013,.026,span+.013)
  body.wood.box(walnut,axis,x,y-.103,-d,w-.121,.106,span-.131)
  for(const s of sides){
    const u=x+s*(w*.5-.096)
    for(const t of sides){
      const n=-d+t*(span*.5-.094)
      turnings(trim.wood,wood,axis,u,n,[
        [floor,.033],[floor+.032,.036],[floor+.06,.02],[floor+.374,.032],[floor+.45,.043],
        [floor+.471,.028],[floor+.495,.025],[floor+.511,.047],[y-.055,.039]
      ],10)
      trim.iron.post(brass,point(u,-n),floor,floor+.031,.03,.032,8)
    }
    const v=x+s*(w*.5-.064)
    const a=along(point(v,d-s*span*.5),point(v,d+s*span*.5))
    raised(trim.wood,pear,a,span*.5,y-.105,.002,span-.343,.084,.013,.008)
    rod(trim.iron,brass,a.pos(span*.5,y-.105,.012),a.pos(span*.5,y-.105,.046),.014,8)
  }
  // A low chair with two bowed rails. The dress falls over the seat.
  const p=chair.pos
  body.wood.box(wood,chair,0,floor+.397,.016,.478,.058,.462)
  for(const s of sides){
    const u=s*.204
    for(const v of [-.173,.195]){
      rod(body.wood,walnut,p(u*1.12,floor,v*1.13),p(u,floor+.421,v),.027,8)
    }
    rod(body.wood,wood,p(u,floor+.402,.202),p(u*1.08,floor+.929,.259),.023)
    rod(body.wood,wood,p(u,floor+.226,-.186),p(u,floor+.226,.213),.014)
    sphere(trim.wood,pear,chair,u*1.08,floor+.935,.259,.039,9)
  }
  for(const h of [.687,.876])for(let i=0;i<8;i++){
    const u=(i-4)*.055
    const rail=(x:number,v:number)=>p(x,floor+h+v-.344*x*x,.271-.68*x*x)
    trim.wood.quad(pear,rail(u,-.033),rail(u,.033),rail(u+.055,.033),rail(u+.055,-.033))
    rod(trim.wood,wood,rail(u,.033),rail(u+.055,.033),.009)
  }
}

function settle({body,trim}:YardWork,cloth:Textiles){
  const x=7.536,w=2.241
  const red=0x954836
  body.wood.box(wood,rear,x,floor+.276,.435,w,.171,.758)
  body.wood.box(walnut,rear,x,floor+.681,.086,w,.694,.085)
  body.wood.box(pear,rear,x,floor+1.036,.1,w+.023,.062,.107)
  cloth.cushion(red,rear,x,floor+.443,.479,w-.193,.201,.772)
  cloth.cushion(0x96442f,rear,x,floor+.718,.201,w-.214,.568,.208,-.117)
  for(const s of sides){
    const u=x+s*(w*.5-.063)
    for(const n of [.132,.721]){
      body.wood.post(walnut,rear.point(u,n),floor,floor+.288,.039,.056)
      trim.wood.post(pear,rear.point(u,n),floor+.348,floor+.723,.034,.052,10)
      sphere(trim.wood,pear,rear,u,floor+.766,n,.054,10,.072)
    }
    body.wood.box(wood,rear,u,floor+.721,.434,.134,.061,.771)
    cloth.cushion(0xd3be93,rear,u-s*.217,floor+.713,.483,.423,.271,.486,.162,2)
  }
}

function stove({body,trim}:YardWork){
  const f=along(point(4.368,5.789),point(5.031,6.171))
  const black=0x333333,pewter=0x5c574b
  body.stone.box(0x95836e,axis,4.36,floor+.012,-5.761,1.068,.024,.981)
  for(const s of sides)for(const t of sides){
    body.iron.post(black,f.point(s*.243,t*.211),floor+.024,floor+.212,.041,.067,7)
  }
  body.iron.box(iron,f,0,floor+.513,0,.616,.617,.536)
  for(const v of [.203,.84])body.iron.box(black,f,0,floor+v,0,.687,.073,.592)
  for(const h of [.369,.609]){
    raised(trim.iron,black,f,0,floor+h,.261,.403,.212,.04,.019)
    raised(trim.iron,pewter,f,0,floor+h,.298,.352,.16,.022,.013)
    rod(trim.iron,brass,f.pos(.091,floor+h,.316),f.pos(.181,floor+h+.023,.367),.016)
  }
  const foot=f.point(0,0)
  body.iron.post(black,foot,floor+.846,floor+1.727,.241,.205,16)
  for(const h of [.901,1.281,1.702]){
    const r=.302-.052*h
    trim.iron.post(pewter,foot,floor+h-.034,floor+h+.033,r,r,16)
    trim.iron.post(brass,foot,floor+h-.011,floor+h+.007,r+.007,r+.007,16)
  }
  sphere(trim.iron,pewter,f,0,floor+1.724,0,.203,14,.077)
  rod(body.iron,black,pos(4.368,floor+1.552,5.789),pos(4.368,floor+1.552,back),.073,12)
}

export function fittings(work:YardWork,cloth:Textiles){
  chamber(work)
  worktable(work)
  settle(work,cloth)
  stove(work)
}

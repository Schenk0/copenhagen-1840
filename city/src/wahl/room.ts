import type {Group} from 'three'
import {along,frame,type Frame} from '../geometry'
import {Work,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {panelling,room,storefront} from '../openShop'
import {wahl} from '../shopfront'
import {counter,reading} from './plan'

const {f,w,pt,ceiling,floor,depth,thickness:d}=wahl
const walnut=0x68422c,oak=0x935a32,edge=0x513421,red=0x84472d
const gilt=0xc99856,pine=0x4c655f,light=0x9ca89a
export const left=along(pt(d,0),pt(d,-depth)),right=along(pt(w-d,-depth),pt(w-d,0))
export const cases=[
  {wall:frame(pt(3,-depth),f.dx,f.dz),bays:7,span:(w-d-3.54)/7},
  {wall:along(pt(w-d,-7.969),pt(w-d,-1.312)),bays:5,span:1.324},
  {wall:along(pt(d,-3.891),pt(d,-8.19)),bays:3,span:1.396}
]
export const shelves=[.771,1.173,1.498,1.82,2.139,2.445,2.732]
export const frieze=3.046

function casework(b:Work,wall:Frame,bays:number,span:number){
  const {iron,wood}=b,end=bays*span,top=floor+frieze
  const finish=wall===cases[2].wall?pine:walnut
  // Deeper cupboards below the open shelves. The last shelf holds
  // smaller formats so the top row can be reached from a short ladder.
  wood.box(0x39251d,wall,end/2,floor+1.548,.028,end,3.094,.064)
  wood.box(edge,wall,end/2,floor+.361,.221,end,.697,.432)
  for(const [h,depth,size] of [[.096,.494,.132],[.17,.477,.042],[.697,.496,.079],[.75,.513,.042]]){
    wood.box(h>.73?oak:finish,wall,end/2,floor+h,depth*.5,end+.079,size,depth)
  }
  for(const y of shelves.slice(1)){
    wood.box(finish,wall,end/2,floor+y-.018,.191,end,.036,.342)
    wood.box(oak,wall,end/2,floor+y-.014,.363,end,.024,.016)
  }
  for(let i=0;i<bays;i++){
    for(const s of sides){
      const x=(i+.5+s*.25)*span,y=floor+.424
      raised(wood,finish,wall,x,y,.438,span*.5-.035,.445,.024,.009)
      raised(wood,wall===cases[2].wall?0x597269:red,wall,x,y,.46,span*.5-.151,.335,.027,.018)
      iron.box(gilt,wall,x-s*.224,y,.476,.037,.079,.014)
    }
  }
  for(let i=0;i<=bays;i++){
    const x=i*span
    wood.box(finish,wall,x,floor+1.897,.182,.087,2.351,.371)
    wood.box(oak,wall,x,floor+1.897,.378,.06,2.351,.024)
    wood.box(finish,wall,x,floor+1.897,.393,.042,2.351,.013)
    for(const y of [.812,.878,2.954,3.013]){
      wood.box(y<.85||y>3?finish:oak,wall,x,floor+y,.388,.133,.049,.107)
    }
  }
  wood.box(finish,wall,end/2,top+.098,.186,end+.089,.217,.389)
  course(wood,finish,wall,-.075,end+.075,top,[
    [-.024,.119],[-.024,.367],[-.008,.41],[.037,.411],[.045,.384],[.166,.384],
    [.177,.415],[.191,.416],[.197,.405],[.241,.459],[.266,.477],[.296,.477],[.296,0]])
  wood.box(oak,wall,end/2,top+.27,.458,end+.166,.021,.054)
  wood.box(gilt,wall,end/2,top+.155,.386,end,.009,.006)
}

function carpentry(b:Work){
  const {wood,iron}=b
  room(b,wahl,0xe5dbb9,0xc79967)
  storefront(b,wahl,0x354e45,0xf6ebd0,[1,2,4,5,6])
  panelling(b,pt(d,-.36),pt(d,-3.822),floor,.913,light,pine)
  panelling(b,pt(w-d,-1.274),pt(w-d,-.36),floor,.913,light,pine)
  for(const side of [left,right,f,along(pt(w,-.337),pt(0,-.337))]){
    const back=side===f?-depth:0,end=side===left||side===right?depth:w
    course(wood,0xe8dfc7,side,0,end,ceiling,[
      [-.256,back],[-.256,back+.034],[-.234,back+.05],[-.221,back+.038],[-.11,back+.038],
      [-.104,back+.072],[-.092,back+.07],[-.036,back+.153],[-.021,back+.161],[.007,back+.161]])
  }
  for(const {wall,bays,span} of cases)casework(b,wall,bays,span)
  // Door leading into the rear of the house.
  const x=1.911,p=-depth
  wood.box(0x423525,f,x,floor+1.337,p+.019,1.665,2.682,.047)
  for(const s of sides){
    const u=x+s*.342
    wood.box(pine,f,u,floor+1.273,p+.05,.678,2.549,.042)
    for(const [h,y] of [[.462,.689],[1.623,1.369]]){
      raised(wood,light,f,u,floor+h,p+.064,.527,y,.043,.012)
      raised(wood,0x65746a,f,u,floor+h,p+.1,.452,y-.076,.042,.032)
    }
    const post=x+s*.781
    wood.box(light,f,post,floor+1.334,p+.078,.161,2.671,.151)
    wood.box(pine,f,post,floor+1.334,p+.157,.102,2.671,.027)
    iron.box(gilt,f,x+s*.078,floor+1.026,p+.109,.058,.166,.021)
    rod(iron,gilt,f.pos(x+s*.078,floor+1.056,p+.116),f.pos(x+s*.078,floor+1.056,p+.211),.025)
  }
  wood.box(pine,f,x,floor+2.644,p+.105,1.83,.166,.217)
  wood.box(light,f,x,floor+2.749,p+.135,1.912,.067,.267)
}

function furniture({wood,iron}:Work){
  const {l,r,n,d,y}=counter,c=(r+l)/2,width=r-l
  const front=n+d*.5
  wood.box(edge,f,c,floor+.455,n,width-.143,.902,d-.105)
  wood.box(red,f,c,y-.051,n,width,.104,d)
  wood.box(oak,f,c,y-.025,n,width+.028,.049,d+.033)
  wood.box(walnut,f,c,floor+.082,n,width-.041,.136,d-.02)
  const span=(width-.17)/8
  for(let i=0;i<8;i++){
    const u=l+.085+(i+.5)*span
    raised(wood,walnut,f,u,floor+.473,front-.056,span-.021,.681,.035,.021)
    raised(wood,red,f,u,floor+.473,front-.024,span-.12,.547,.042,.026)
    raised(wood,oak,f,u,floor+.473,front+.015,span-.175,.493,.018,.012)
    wood.box(walnut,f,u,floor+.473,front+.033,span-.209,.459,.011)
  }
  // Brass rail keeps stacks of folded sheets clear of the attendants.
  for(const s of sides){
    const x=c+s*2.186
    for(const t of [-1,0,1]){
      const u=x+t*.879
      rod(iron,gilt,f.pos(u,y,n-.361),f.pos(u,y+.11,n-.361),.017,8)
    }
    rod(iron,gilt,f.pos(x-.896,y+.098,n-.361),f.pos(x+.896,y+.098,n-.361),.014,8)
  }
  const a=reading
  wood.box(walnut,f,a.x,a.y-.041,a.n,a.w,.069,a.d)
  wood.box(oak,f,a.x,a.y-.013,a.n,a.w+.038,.026,a.d+.039)
  for(const s of sides){
    const u=a.x+s*(a.w*.5-.137)
    wood.box(red,f,u,a.y-.135,a.n,.06,.142,a.d-.178)
    wood.box(walnut,f,a.x,a.y-.135,a.n+s*(a.d*.5-.109),a.w-.266,.139,.051)
    for(const t of sides){
      const n=a.n+t*(a.d*.5-.117)
      wood.box(red,f,u,floor+.378,n,.08,.742,.08)
      for(const h of [.052,.1,.572,.71])wood.box(oak,f,u,floor+h,n,.101,.033,.101)
    }
  }
}

export function bookRoom(group:Group){
  const body=new Work()
  carpentry(body)
  furniture(body)
  body.finish(group,'Wahlske Boghandling',wahl.centre,92)
}

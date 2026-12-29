import type {District} from '../district'
import {clamp,type P} from '../geometry'
import {look} from '../gates/site'
import {ceiling,centre,counter,depth,entry,f,floor,keeper,plot,pt,shelves,thickness,w} from './plan'

const {x,half,throat,head}=entry
const left=x-half,right=x+half
export const stair={left,right,cheek:.151,bottom:.238,tread:.227,count:7}
const run=stair.tread*stair.count
export const lip=stair.bottom+run

// A rectangular well cut through the cobbles. Keep both edges of the
// cut under masonry so there is no seam where the street undulates.
export const excavation=`
  bool soapCellar(vec2 p) {
    vec2 shift=p-vec2(${f.x},${f.z});
    if(max(abs(shift.x),abs(shift.y))>10.)return false;
    vec2 axis=vec2(${f.dx},${f.dz});
    float u=dot(shift,axis),n=dot(shift,vec2(axis.y,-axis.x));
    return (n<-.061 && n>-${depth+.164} && u>.092 && u<${w-.09}) ||
           (n<${lip+.043} && n>-.083 && u>${left-.051} && u<${right+.051});
  }`

function rect(l:number,r:number,a:number,b:number){
  return [pt(l,a),pt(l,b),pt(r,b),pt(r,a)]
}
export const cellarWalls=[
  rect(0,left,-throat,lip),rect(right,right+stair.cheek,-throat,lip),
  rect(right,w,-throat,0),
  [plot[0],pt(thickness,0),pt(thickness,-depth),plot.at(-1)!],
  [plot[1],pt(w-thickness,0),pt(w-thickness,-depth),plot[2]],
  [pt(thickness,-depth),pt(w-thickness,-depth),...plot.slice(2)],
  rect(thickness,.341,-1.47,-throat),
  rect(counter.l,counter.r,counter.a,counter.b),
  rect(counter.r,keeper.u+.34,keeper.n-.33,keeper.n+.33),
  rect(shelves.l,shelves.r,shelves.a,shelves.b),
  rect(thickness,.899,-5.378,-2.674),
  rect(3.745,5.001,-6.497,-5.848)
]
function local([x,z]:P):P|undefined{
  if(Math.abs(x-centre[0])>6||Math.abs(z-centre[1])>6)return
  const a=x-f.x,b=z-f.z,u=a*f.dx+b*f.dz,n=a*f.dz-b*f.dx
  if(u<0||u>w||n< -depth||n>lip+.77)return
  return [u,n]
}
// From the square the first tread is hidden behind the walker.
// Ease into the stair view before a boot actually reaches the edge.
export function towardsCellar([px,pz]:P,dx:number,dz:number){
  const a=px-f.x,b=pz-f.z
  if(Math.abs(a)>6||Math.abs(b)>6)return 0
  const n=a*f.dz-b*f.dx
  if(n<lip||n>lip+2.67)return 0
  const u=Math.abs(a*f.dx+b*f.dz-x)
  const direction=clamp((dx*f.dz-dz*f.dx-.63)/.32,0,1)
  const t=(n-lip)/2.67
  return direction*clamp((.967-u)/.594,0,1)*(1-t*t*(3-2*t))
}

// A level shoulder boom catches the low lintel partway up the steps.
// Move the lens through the throat before the walker's eye rises above it.
export function cellarCamera(p:P,dx:number,dz:number){
  const q=local(p)
  if(!q)return Infinity
  const [u,n]=q
  const side=Math.max(0,Math.abs(u-x)-.247)
  const out=clamp(dx*f.dz-dz*f.dx,0,1)
  const room=.194-1.42*n
  const stairs=.194+n*(.761+out*1.234)+1.146*Math.max(0,n-lip)**2
  // Once inside, avoid retreating back through the doorway as the
  // camera rises from stair height to its usual shoulder position.
  const inside=out>0?Math.min(room,Math.max(.194,(-n-.637)/out)):room
  return (n<0?inside:stairs)+6.84*side*side
}

function level(p:P){
  const q=local(p)
  if(!q)return
  const [u,n]=q
  if(n<=0)return floor
  if(u>left&&u<right&&n<lip)return floor*clamp((lip-n)/run,0,1)
}
function flight(p:P){
  const q=local(p)
  if(q&&q[0]>left&&q[0]<right&&q[1]>-.477)
    return {station:lip-q[1],dx:-f.dz,dz:f.dx,top:0,run,drop:-floor,count:stair.count}
}
function blocked(p:P,y:number){
  const q=local(p)
  if(q&&q[1]<.04&&y>(q[1]>-throat?head-.134:ceiling-.23))return true
}

const sign=pt(3.173,-5.656)
const top=pt(x,4.686),pot=pt(1.944,-2.431),scale=pt(2.283,-3.961)
const steps=[top,pt(x,lip+.28),pt(x,-1.724)]
export const soapShop:District={
  sites:[],level,flight,blocked,
  visits:[
    look('Sæbekælderen',top,pt(x,.18),.344,
      'A later history of the house records a soap shop in its cellar around 1840. Take the steps down beside the red wall. The railings, sign and shop fittings are imagined.'),
    look('Grøn Sæbe',pot,pt(3.891,-2.353),floor+1.197,
      'An earlier advertisement from this house offered green soap in little tubs. The woman measuring out a portion is imagined.',floor),
    look('Sæbehandlerens Vægt',scale,pt(3.59,-3.563),floor+1.164,
      'A brass pan and a set of small weights. Look back through the low windows to see the market at the level of passing boots.',floor),
    look('Sæbekælderfolkene',sign,pt(4.439,-depth),floor+1.479,
      'Two soap sellers on the square both claimed to be the original. A later account recalls a sign above these stairs announcing the real old soap cellar, home of the real old soap cellar folk. Imagine the old board kept here after the quarrel.',floor),
  ],
  passages:[
    [...steps,pot,scale],
    [scale,pt(2.245,-5.777),sign,pt(3.283,-5.431),pt(5.373,-5.434),pt(5.282,-.951)],
    [pot,pt(2.245,-5.777)]
  ]
}

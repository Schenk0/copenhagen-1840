import type {Group} from 'three'
import {promenade} from '../company'
import {deck} from '../defence/topography'
import {along,dist,frame,type Frame,type P,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {patrol} from '../kastellet/banks'
import {project} from '../kastellet/buildings'
import {sides,Work} from '../mason'
import {rod} from '../moulding'
import {carriage} from '../orlog/christian'
import {rectangle} from '../placement'
import {sentryBox} from '../sentry'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {curtains} from './site'

const dark=0x43352a,pine=0x926b46,oak=0x73523a,iron=0x3e3830
const {cos,sin,PI}=Math

// Woven cylinders filled with earth. The alternating bands follow the
// stakes, with every other course passing on the opposite side.
export function gabion({body,trim}:YardWork,f:Frame,x:number,h:number,n:number,id:number,fill=true){
  const k=.837+.155*cos(2.411*id),height=h+k*1.16,c=id%2?pine:0x9c7749
  const p=(j:number,y:number,d=0)=>{
    const a=PI*j/6+.207*id
    const t=(y-h)/(height-h)
    const r=.419+d+.037*sin(PI*t)+.014*cos(3*a+.286*t)
    return f.pos(x+r*cos(a)-.042*t,y,n+r*sin(a)+.027*t)
  }
  for(let j=0;j<12;j++){
    const a=.063*sin(j*3.711+id)
    const q=(j:number,t:number)=>p(j,t,j%2?.025:-.017)
    body.wood.quad(c,q(j,h),q(j,height),q(j+1,height),q(j+1,h))
    rod(body.wood,oak,p(j,h),p(j,height+.081+a),.028,5)
  }
  for(let i=0;i<15;i++){
    const y=h+(height-h)*(i+.41)/15
    for(let j=0;j<12;j++){
      const d=(i+j)%2?.041:-.006
      const a=p(j,y,d),b=p(j+1,y,.037-d)
      trim.wood.quad(i%3?0x86643f:0xb39465,[a[0],a[1]-.023,a[2]],a,b,[b[0],b[1]-.023,b[2]])
    }
  }
  if(fill)body.stone.post(0x5e4930,f.point(x-.026,n+.024),height-.268,height-.032,.394,.43,12)
  prop(rectangle(f,x,n,.846,.855))
}

export function fascine({body,trim}:YardWork,f:Frame,x:number,y:number,n:number,d:number,id:number){
  const rng=random(3719+id),p=f.pos
  const a=x-d/2,b=x+d/2
  rod(body.wood,0x645137,p(a,y,n),p(b,y,n),.186,9)
  for(let i=0;i<10;i++){
    const h=y+cos(i*.628)*.159,z=n+.159*sin(i*.628)
    rod(trim.wood,[0x61482e,0x8e6940,0x956c49][i%3],p(a-rng()*.178,h,z),
      p(b+rng()*.178,h+.029*rng(),z+.013),.031+.015*rng(),5)
  }
  for(const u of [a+.246,x,b-.242]){
    rod(body.wood,0xb59568,p(u-.029,y,n),p(u+.029,y,n),.203,10)
  }
}

export function bed(w:YardWork,f:Frame,u:number,crew:boolean){
  const origin=f.point(u,5.972),g=frame(origin,f.dz,-f.dx),p=g.pos
  const h=6.881
  const {body,trim}=w
  const plank=trim.wood
  for(const s of sides){
    body.wood.box(dark,g,0,h-.406,s*1.111,3.664,.667,.215)
    for(const x of [-1.646,-.497,.67,1.596]){
      body.wood.box(oak,g,x,h-.512,1.214*s,.197,1.004,.16)
      trim.iron.box(iron,g,x,h-.279,1.303*s,.049,.048,.045)
    }
  }
  body.wood.box(dark,g,-1.695,h-.542,0,.225,.887,2.489)
  for(let i=0;i<11;i++){
    const x=(i-5)*.331
    body.wood.box(i%3?0x886141:0x9b7a56,g,x,h-.089,0,.322,.181,2.63)
    for(const s of sides)trim.iron.box(iron,g,x,h+.013,1.129*s,.043,.018,.041)
  }
  for(let i=0;i<3;i++){
    const x=-1.935-.295*i
    const y=h-.219-.261*i
    body.wood.box(pine,g,x,y-.107,0,.305,.232,1.873)
    body.wood.box(dark,g,x,y-.527,0,.179,.642,1.465)
  }
  carriage(w,g,h)
  prop(rectangle(g,-.344,0,4.417,2.563))
  if(!crew)return
  const line=1.644
  for(let i=0;i<2;i++){
    const x=-1.472+.18*i
    const high=h-.263
    rod(plank,pine,p(x,high,line+.12*i),p(x+1.935,h+.086,line+.12*i),.038)
    rod(plank,dark,p(x+1.69,h+.056,line+.12*i),p(x+1.982,h+.089,line+.12*i),.131)
  }
  const tray=f.point(u+2.728,6.389)
  body.wood.box(dark,f,u+2.728,h-.094,6.389,.943,.217,.769)
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)
    sphere(body.iron,iron,f,u+2.728+(i-1)*.233,h+.112,6.389+(j-1)*.218,.108,6)
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)
    sphere(trim.iron,iron,f,u+2.609+i*.233,h+.288,6.28+j*.218,.11,7)
  prop(rectangle(f,u+2.728,6.389,.943,.769))
  onDuty(f.point(u+1.996,5.19),tray,12,'stoop')
  onDuty(f.point(u+2.477,4.28),tray,13,'watch')
}

function shelter(parent:Group,f:Frame,x:number,s:number){
  const pos=f.point(x,-2.671),to=f.point(x+s*4,.097)
  const b=new Work()
  sentryBox(b,pos,Math.atan2(to[0]-pos[0],to[1]-pos[1]))
  b.finish(parent,'Voldskildvagt',pos,223)
  b.group.position.y=deck-.018
  b.group.updateMatrix()
  onDuty(f.point(x+1.332*s,-1.832),f.point(x+6*s,1.337),12,'sentry')
}

// The old gate passages have two possible floor heights. Keep the
// relief on its own side, turning short of the bridges over the gates.
function rounds(start:number,end:number){
  const line:P[]=[]
  for(let i=start;i<=end;i++){
    const {f,length}=curtains[i%25]
    const from=i===start?8:1.829,to=i===end?length-8:length-1.829
    const steps=Math.ceil((to-from)/12)
    for(let j=0;j<=steps;j++)line.push(f.point(from+(to-from)*j/steps,0))
    if(i<end)line.push(patrol[(i+1)%25])
  }
  const offset=(s:number)=>line.map((p,i)=>{
    const a=line[Math.max(0,i-1)],b=line[Math.min(i+1,line.length-1)]
    const {dx,dz}=along(a,b)
    return [p[0]+s*.737*dz,p[1]-s*.737*dx] as P
  })
  const path=[...offset(-1),...offset(1).reverse()]
  const length=path.reduce((d,p,i)=>i?d+dist(p,path[i-1]):d,0)
  const duty=Math.floor(length/182)
  promenade(path,Math.round(length/.991),Array.from({length:duty},(_,i)=>({
    at:length*(i+.083)/duty,clothes:[i%3===0?13:12] as [number],pause:[length*.167,8.52]
  })))
}

// A few guns on the salient faces and a clear uninterrupted patrol path.
// Keep the sight line from the north curtain to the naval flag at Sixtus.
export function guardWalk(parent:Group){
  for(const [i,x,s] of [[0,47,-1],[2,31,1],[5,62,-1],[8,19,-1],[11,22,1],[12,69,1],
    [14,39,-1],[15,64,1],[18,26,-1],[19,41,1],[22,31,1],[23,31,-1]]){
    shelter(parent,curtains[i].f,x,s)
  }
  rounds(8,16)
  rounds(18,31)
  for(const [i,posts]of [
    [0,[26.357]],[2,[44.248]],[5,[27.519,35.42]],[9,[30.577,39.225]],
    [10,[17.243,26.451]],[12,[70.226,94.682]],[14,[62.193,70.674]],
    [15,[91.441]],[19,[24.63,31.495]],[20,[43.216]],[23,[28.422]],
  ] as const){
    const {f}=curtains[i]
    project(parent,'Skytset paa Brystværnet',f.point(posts[0],5.97),w=>{
      for(const [j,x]of posts.entries())bed(w,f,x,j===0&&[5,10,12,15,19].includes(i))
      if(i===2||i===12||i===19||i===23){
        const x=i===2?23.26:i===12?88.13:i===19?15.96:34.457
        for(let j=0;j<3;j++)gabion(w,f,x+.947*j,6.663,6.274,j+i)
        fascine(w,f,x+.989,6.917,5.438,2.723,i)
        onDuty(f.point(x+1.221,5.047),f.point(x+1.18,6.469),12,'tend')
      }
    },226)
  }
}

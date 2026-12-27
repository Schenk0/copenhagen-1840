import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,clamp,dist,type Frame,type P} from '../geometry'
import {numberedHouses} from '../properties'

const [key,main]=numberedHouses[665],[other,little]=numberedHouses[668]
if(key!=='Øster:13'||other!=='Øster:67')throw Error('Missing parcels by Østergade')

export const [a,b,c,d]=main,[e,g,h,j]=little
export const axis=along(a,b),width=dist(a,b),alley=along(e,g),span=dist(e,g)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const centre=point(width*.5,5)
export const room={left:.254,right:8.047,front:.361,back:7.217}
export const floor=.572,ceiling=4.348
export const entry={x:width*2.5/7,w:1.886,head:3.774}
export const steps={start:-.879,end:.057}
export const carriage={x:15.927,w:3.638,h:4.091,rise:1.322,depth:11.076}
export const passage={x:5.186,w:2.023,h:2.923,rise:.369,depth:12.274}
export const inn=alley.point(span*.5,-5.7)

// Stand the three-bay side house clear of the exits from both 67 and 68.
export const yard={x:7.493,far:29.398,near:24.631,depth:5.173}
export const mill=along(point(yard.x,yard.far),point(yard.x,yard.near))
export const bay=(yard.far-yard.near)*.5
export const worker=mill.point(bay,-.779)
export const spot=mill.point(bay,-.343)
export const bench=.832,cycle=8.94,contact=7.51

const {left,right,front,back}=room
const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
type Solid=[l:number,r:number,a:number,b:number,h:number]
const solids:Solid[]=[
  [r-.094,r,.116,1.951,2.664],
  [.407,5.322,front,1.114,1.863],
  [left,.888,1.324,6.954,2.853],
  [.696,5.393,6.545,back,2.731],
  [7.468,right,2.361,6.927,2.751],
  [2.431,4.104,3.396,4.449,2.248]
]
function box(f:Frame,x:number,u:number,s:number,t:number){
  return [f.point(x,-s),f.point(u,-s),f.point(u,-t),f.point(x,-t)]
}
function walls(f:Frame,p:P[],gate:typeof carriage){
  const [a,b,c,d]=p
  const [i,z]=position(f,d),[k,v]=position(f,c)
  const rear=(x:number)=>f.point(x,z+(v-z)*(x-i)/(k-i))
  const u=gate.x-gate.w*.5,w=gate.x+gate.w*.5
  return [[a,f.point(u,0),rear(u),d],[b,c,rear(w),f.point(w,0)]]
}
const [[,start,end],leftWing]=walls(axis,main,carriage)
const shop=[
  [a,point(l,0),point(l,front),point(left,front),point(left,back),d],
  [point(r,0),start,end,point(right,back),point(right,front),point(r,front)],
  [d,point(left,back),point(right,back),end],leftWing,
  ...solids.map(([x,u,z,v])=>box(axis,x,u,z,v))
]
const roomAt=([x,z]:P)=>{
  const u=x-a[0],v=z-a[1]
  if(Math.abs(u)>13||Math.abs(v)>11)return
  const t=u*axis.dx+v*axis.dz,n=v*axis.dx-u*axis.dz
  if(t>0&&t<8.173&&n>steps.start-.633&&n<back+.156)return [t,n]
}
const run=steps.end-steps.start
function level(p:P){
  const q=roomAt(p)
  if(!q)return
  const [x,t]=q
  if(t<front&&x>l&&x<r)return floor*clamp((t-steps.start)/run,0,1)
  if(x>=left&&x<=right&&t<=back&&t>=front)return floor
}
function flight(p:P){
  const q=roomAt(p)
  if(!q||q[0]<l||q[0]>r||q[1]>steps.end+.622)return
  return {station:steps.end-q[1],dx:axis.dz,dz:-axis.dx,top:floor,run,drop:floor,count:3,first:0}
}
function overhead(f:Frame,p:P,gate:typeof carriage,y:number){
  const [x,n]=position(f,p),t=(x-gate.x)*2/gate.w
  return n<.138&&n> -gate.depth-.113&&Math.abs(t)<1&&
    y>gate.h-.195-gate.rise*(1-Math.sqrt(1-t*t))
}
function blocked(p:P,y:number){
  if(p[0]<286||p[0]>313||p[1]<-292||p[1]>-241)return
  if(y>2.34&&(overhead(alley,p,passage,y)||overhead(axis,p,carriage,y)))return true
  const q=roomAt(p)
  if(!q||q[1]<-.086)return
  const [x,t]=q
  if(t<front+.134)return x<l+.131||x>r-.133||y>entry.head-.168
  if(x<left+.156||x>right-.134||t>back-.142||y>ceiling-.173||y<floor+.11)return true
  for(const [a,b,z,v,top] of solids){
    if(x>a-.144&&x<b+.144&&t>z-.144&&t<v+.144&&y<floor+top+.184)return true
  }
  return false
}

const street=alley.point(1.528,7.838),mould=mill.point(bay-.689,2.381)
const facade=point(-1.988,-7.697),gallery=point(5.993,2.597)
export const oesterbroegade:District={
  sites:[
    {name:'Lille Kongensgade No. 67',x:inn[0],z:inn[1],omit:[other],footprints:walls(alley,little,passage)},
    {name:'Gipsværkstedet',x:worker[0],z:worker[1],omit:[],footprints:[box(mill,0,bay*2,0,yard.depth)]},
    {name:'Østergade No. 13',x:centre[0],z:centre[1],omit:[key],footprints:shop}
  ],
  visits:[
    look('Lille Kongensgade No. 67',street,alley.point(4.611,0),2.864,
      'The directory puts the tavern keeper J. H. Bøgild in this narrow house. Look for three windows across and a gable above. A former owner of the grand house on Østergade bought this plot too. The shortcut through the tavern yard is imagined.'),
    look('Gipsværkstedet',mould,mill.point(bay+.354,-.343),1.252,
      'A piece of the mould comes free. Venanzio Orlandi from Lucca and Francesco and Lorenzo Pierotti worked in plaster here in 1840. The figure at the open doors is imagined. The glass in those doors and the great copper kettle appear in the fire assessment.'),
    look('Østergade No. 13',facade,point(5.591,0),3.11,
      'The carriage gate takes up two bays on the left. Four tall windows have iron grilles. A single flight of steps leads to two shops, glass on the left and Johanne Juliane Antonetti’s plaster casts on the right.'),
    look('Antonettis Kunstgips',gallery,point(2.717,4.691),floor+1.521,
      'The notice at Børsen leads here. Look for Day and Night on the price list above the shelf. Each relief cost five rigsbankdaler and three marks. The widow Antonetti sold casts to raise money for Thorvaldsens Museum. The arrangement here is imagined.',floor)
  ],
  passages:[
    [street,alley.point(passage.x,2.172),alley.point(passage.x,-13.448),mould],
    [mould,point(1.467,18.384),point(12.632,18.384),point(carriage.x,15.027),point(carriage.x,-2.066),facade],
    [facade,point(entry.x,-2.138),point(entry.x,1.642),gallery]
  ],
  level,flight,blocked
}

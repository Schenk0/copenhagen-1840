import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,dist,frame,type Frame,type P} from '../geometry'
import {numberedHouses} from '../properties'

const [west,house]=numberedHouses[920],[east,second]=numberedHouses[882]
const [one,corner]=numberedHouses[1349],[two,extension]=numberedHouses[1350]
if(west!=='Klædeboe:126'||east!=='Klædeboe:127'||one!=='Klædeboe:174'||two!=='Klædeboe:175')
  throw Error('Missing parcels in Rosengaarden')

export const [a,b,c,d]=house,[e,,g,h,j]=second
export const axis=along(a,b),width=dist(a,b),point=(x:number,depth:number)=>axis.point(x,-depth)
export const gate={x:17.549,w:3.446,top:3.625,spring:3.119}
export const left=gate.x-gate.w*.5,right=gate.x+gate.w*.5
const [u,m]=position(axis,d),[v,n]=position(axis,c)
export const rear=(x:number)=>axis.point(x,m+(n-m)*(x-u)/(v-u))
export const depth=-position(axis,rear(gate.x))[1]
export const centre=point(.123,5),floor=.043,ceiling=3.592
export const room={l:8.096,r:left-.208,f:.341,b:6.42}
export const door={d:3.736,w:1.482,top:2.616}
export const doorA=door.d-door.w*.5,doorB=door.d+door.w*.5
export const chamber=point(12.344,3.115)

// Round the junction of the two straight street fronts. The end
// normals of the circular bay agree with the adjoining window rows.
const [,k,q,,t]=corner,[l,,,r]=extension
const fiol=along(l,t),rosen=along(t,k),pullback=3.236
const turn=Math.atan2(fiol.dx*rosen.dz-fiol.dz*rosen.dx,fiol.dx*rosen.dx+fiol.dz*rosen.dz)
const radius=pullback/Math.tan(turn*.5),len=dist(l,t)-pullback
const centreBay=fiol.point(len,-radius)
const a0=Math.atan2(fiol.dz,fiol.dx)
export function curved(angle:number,offset=0){
  const co=Math.cos(a0+angle),si=Math.sin(a0+angle),arm=radius+offset
  return frame([centreBay[0]+si*arm,centreBay[1]-co*arm],co,si)
}
const arc=Array.from({length:15},(_,i)=>curved(turn*i/14).point(0,0))
export const quist={fiol,rosen:along(arc[14],k),turn,radius,len,w:dist(arc[14],k),k,q,r,l,centreBay,arc}
const round=[l,...arc,k,q,r]

export const yard=point(16.656,22.341)
export const cart=along(yard,point(gate.x,10.149))
export const parentAt=cart.point(-1.676,1.373)
export const passenger=cart.point(-.136,.393)
export const horse=cart.point(3.127,0)
export const interval=12.916

function box(f:Frame,x0:number,x1:number,z0:number,z1:number){
  return [f.point(x0,z0),f.point(x1,z0),f.point(x1,z1),f.point(x0,z1)]
}
const block=(i:number,j:number,z:number,y:number)=>box(axis,i,j,-z,-y)
type Obstacle=[number,number,number,number,number]
export const fittings:Obstacle[]=[
  [8.276,10.248,3.276,6.176,2.973],
  [8.173,8.779,.653,2.881,2.194],
  [10.456,11.927,5.597,6.392,1.467],
  [10.621,13.286,.448,2.178,1.215],
  [14.173,15.592,.412,1.387,1.649],
  [14.227,15.518,5.188,6.394,2.811],
  [14.267,15.651,doorB-.083,doorB+.018,door.top]
]

const inn=[
  [a,point(room.l,0),point(room.l,room.b),point(left,room.b),rear(left),d],
  [point(right,0),b,c,rear(right)],
  block(room.l,left,0,room.f),block(room.r,left,room.f,doorA),block(room.r,left,doorB,room.b),
  ...fittings.map(([x,u,z,w])=>block(x,u,z,w))
]
function local(p:P){
  if(p[0]<-432||p[0]>-416||p[1]<-527||p[1]>-511)return
  return position(axis,p)
}
function level(p:P){
  const at=local(p)
  if(at&&at[0]>room.l&&at[0]<left&&-at[1]>room.f&&-at[1]<room.b)return floor
}
function blocked(p:P,y:number){
  const at=local(p)
  if(!at)return
  const [x,n]=at,z=-n
  if(x>=left&&x<=right&&z>=-.149&&z<=depth+.129){
    const t=(x-gate.x)*2/gate.w
    if(y>gate.top-.163||(z<.422||z>depth-.44)&&
      y>gate.spring+(gate.top-gate.spring)*Math.sqrt(1-t*t)-.133)return true
    return
  }
  if(x<room.l||x>left||z<room.f||z>room.b)return
  if(y>ceiling-.169||z<room.f+.141||z>room.b-.126||x<room.l+.161)return true
  if(x>room.r-.114&&(z<doorA+.103||z>doorB-.118||y>door.top-.13))return true
  for(const [a,b,d,f,h] of fittings)
    if(x>a-.138&&x<b+.138&&z>d-.136&&z<f+.139&&y<h+.197)return true
}

const top:P=[-461.287,-512.334],street=point(20.573,-6.146)
const guest=point(13.406,3.337),out=point(gate.x,door.d)
const family=cart.point(1.836,5.451),middle=curved(turn*.5)
export const kladebo:District={
  sites:[
    {name:'Hjørnet af Fiolstræde',x:centreBay[0],z:centreBay[1],omit:[one,two],footprints:[round]},
    {name:'Tvermoes’s Gaard',x:centre[0],z:centre[1],omit:[west,east],footprints:[...inn,second]},
    {name:'Slangerupvognen',x:yard[0],z:yard[1],omit:[],footprints:[
      box(cart,-1.522,1.457,-.973,.972),box(cart,1.444,4.737,-.532,.567),box(cart,-1.989,-1.336,1.038,1.696)
    ]}
  ],
  visits:[
    look('Hjørnet af Fiolstræde',top,middle.point(.47,0),5.769,
      'Follow the curve of the corner window. The carpenter Johannes Quist had this house built in 1827. Five bays face Store Fiolstræde, four face Rosengaarden. Turn into the narrow street and look for the inn sign.'),
    look('Tvermoes’s Gaard',street,point(15.276,0),3.765,
      'Two former brewers’ properties became one in 1836. The 1840 directory lists the widow Bentzen’s inn at Nos. 126 and 127. Look for an open door on the right as you walk under the gate.'),
    look('Gæstekammeret',guest,point(9.748,4.534),1.445,
      'Clean sheets, a towel, slippers and tea or coffee before an early start. A letter to the editor asked for all these in 1837 and started a lively debate over service here. The room and its contents here are imagined.',floor),
    look('Slangerupvognen',family,cart.point(-.165,.382),1.562,
      'A seat between sacks and cushions. Arthur Abrahams remembered travelling like this with his siblings from this yard through Nørreport to Slangerup. The farewell here draws on that childhood memory. The travellers and this particular departure are imagined.')
  ],
  passages:[
    [top,point(39.451,-10.273),point(29.858,-6.059),street],
    [street,point(gate.x,-2.154),out,guest],
    [guest,out,point(gate.x,14.604),point(14.476,15.683),family]
  ],
  level,blocked
}

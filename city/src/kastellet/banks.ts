import {along,clamp,frame,inside,type P,type V} from '../geometry'
import {deck} from '../defence/topography'
import {mound} from '../frederik77/redoubt'
import {bridgeHead,position} from '../gates/site'

// The five salients and curtain walls traced for the 1839 moat (waters.py).
// Keep the flanks straight all the way from the waterline to the parapet.
export const shoreline:P[]=[
  [657,-1614],[765,-1691],[807,-1682],[833,-1733],[814,-1754],
  [820,-1874],[973,-1772],[981,-1737],[1029,-1736],[1039,-1774],
  [1150,-1785],[1108,-1647],[1077,-1633],[1097,-1560],[1138,-1554],
  [1181,-1420],[1041,-1414],[1016,-1455],[945,-1440],[950,-1395],
  [847,-1342],[804,-1452],[824,-1478],[801,-1519],[764,-1521]
]

export const king=bridgeHead('kings'),norway=bridgeHead('norway'),gates=[king,norway]
export const depth=30,half=3.55,opening=1.75,spring=2.95,rise=1.75
export const crossing=-14.55
const foot=.029
const sections=[
  [0,.013],[1.45,.156],[2.25,.601],[9.78,6.42],[10.23,6.612],[12.76,6.77],
  [13.26,6.69],[14.93,5.483],[15.55,deck],[18.05,deck],[22,deck],[23.36,5.15],
  [32.35,.258],[33.5,foot]
]

type Profile=V[]
const profiles=shoreline.map((b,i)=>{
  const left=along(shoreline[(i+24)%25],b),right=along(b,shoreline[(i+1)%25])
  const m=1+left.dx*right.dx+left.dz*right.dz
  return sections.map(([d,h]):V=>{
    let x=b[0]-d*(left.dz+right.dz)/m
    const z=b[1]+d*(left.dx+right.dx)/m
    // Kongens Bastion is filled to carry the mill, unlike the powder yards.
    if(i===0&&d>18.05)x+=Math.min(1,(d-18.05)/3.95)*62
    return [x,h,z]
  })
})
const cut=(f:typeof king,sign:number)=>sections.map(([d,h])=>f.pos(sign*half,h,3.5-d))
export const patrol=profiles.map(([,,,,,,,,,p]):P=>[p[0],p[2]])
patrol.push(patrol[0])

// Use the very same triangles for collision heights, path painting and turf.
type Face={a:V;b:V;c:V;inv:number;left:number;right:number;top:number;bottom:number}
export const faces:Face[]=[]
export const yard:P[]=[]
function add(a:V,b:V,c:V){
  const inv=1/((b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]))
  faces.push({a,b,c,inv,left:Math.min(a[0],b[0],c[0]),right:Math.max(a[0],b[0],c[0]),
    top:Math.min(a[2],b[2],c[2]),bottom:Math.max(a[2],b[2],c[2])})
}
function join(a:Profile,b:Profile){
  for(let i=1;i<a.length;i++){
    add(a[i-1],a[i],b[i])
    add(a[i-1],b[i],b[i-1])
  }
}
function toe(profile:Profile){
  const [x,,z]=profile.at(-1)!
  yard.push([x,z])
}
for(const [i,a] of profiles.entries()){
  const b=profiles[(i+1)%profiles.length]
  toe(a)
  const gate=i===7?norway:i===17?king:undefined
  if(!gate)join(a,b)
  else{
    const l=cut(gate,-1),r=cut(gate,1)
    join(a,l)
    join(r,b)
    toe(l)
    toe(r)
  }
}

mound(add)

const near=([x,z]:P)=>x>=657&&x<=1181&&z>=-1874&&z<=-1323
function portal(p:P){
  for(const f of gates){
    if(Math.abs(p[0]-f.x)>34||Math.abs(p[1]-f.z)>34)continue
    const [x,n]=position(f,p)
    if(Math.abs(x)<half+.6&&n<.45&&n> -depth-.45)return {f,x,n}
  }
}
export function level(p:P,y=0){
  if(!near(p))return
  const [u,v]=p
  if(y>3){
    const c=portal(p)
    if(c&&Math.abs(c.x)<half+.05&&Math.abs(c.n-crossing)<3.15)return deck
  }
  for(const {a,b,c,inv,left,right,top,bottom} of faces){
    if(u<left||u>right||v<top||v>bottom)continue
    const x=u-a[0],z=v-a[2]
    const t=(x*(c[2]-a[2])-z*(c[0]-a[0]))*inv
    const s=(z*(b[0]-a[0])-x*(b[2]-a[2]))*inv
    if(t>=-.00001&&s>=-.00001&&t+s<=1.00001)return a[1]+(b[1]-a[1])*t+(c[1]-a[1])*s
  }
  if(inside(p,yard))return foot
}

// The garrison road passes under the walk. Keep the two decks separate
// when a player steps over the edge of a gate pier from the rampart.
export function limit(p:P,y:number,pad:number){
  if(y<=3||!near(p))return
  const gate=portal(p)
  if(!gate)return
  const {f,x,n}=gate
  if(Math.abs(x)>half+pad+.01)return
  const clear=3-pad
  if(Math.abs(n-crossing)>clear&&Math.abs(x)>half)return f.point(Math.sign(x)*(half+pad),n)
  return f.point(x,crossing+clamp(n-crossing,-clear,clear))
}
export function blocked(p:P,y:number){
  if(!near(p))return
  const gate=portal(p)
  if(!gate||Math.abs(gate.x)>half+.06)return
  if(y>=deck)return Math.abs(gate.n-crossing)>2.94
  const t=Math.abs(gate.x)/(opening-.09)
  return t>=1||y>spring-.1+rise*Math.sqrt(1-t*t)
}

export const axis=frame([927,-1606],Math.cos(.051),Math.sin(.051))
export const court=axis.point

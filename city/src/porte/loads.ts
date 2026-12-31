import {ClampToEdgeWrapping,Vector3} from 'three'
import {matte,paint} from '../materials'
import {marketCart} from '../farm'
import {Batch,random,type Frame,type P,type V} from '../geometry'
import {straw} from '../gutter'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {reedMaterial} from './hay'
import {hayWagons} from './plan'

const {sin,cos,PI,abs}=Math
const flax=0x9b7442,ash=0x856143
// The same fibres as the dark, weathered thatch. Straw inside the
// load has been kept dry and sheltered from the sun.
const dry=reedMaterial.clone()
dry.color.setScalar(2.67)

// Unhitched carts rest on twin props. Some have already been emptied,
// exposing the flared ladder sides that usually disappear into the load.
function resting({body}:YardWork,f:Frame,empty:boolean){
  const put=dress(f),p=f.pos
  put('wain',0,0,0)
  put('shafts',.976,0,0)
  for(const s of sides){
    for(const front of [true,false]){
      const x=front?.976:-.973
      put(front?'forewheel':'hindwheel',x,front?.519:.636,s*.769,s<0?0:PI)
      groundContact(f.point(x,s*.769),Math.atan2(f.dz,f.dx),.432,.263,.83)
    }
    rod(body.wood,ash,p(3.36,.857,.488*s),p(3.56,0,.574*s),.053)
    if(empty)for(let i=0;i<3;i++){
      const n=(.653+.118*i)*s,y=1.24+.32*i
      rod(body.wood,ash,p(-1.6,y,n),p(1.54,y,n),.036)
    }
  }
  prop(rectangle(f,2.573,0,2.212,1.116))
  if(empty)prop(rectangle(f,0,0,2.99,1.88))
}

// A small cutout of individual straws. Their tips splay and cross in
// front of the darker, unbroken mass. Every tuft has a different fall.
function fibres(){
  const r=random(18393)
  const map=paint(256,256,g=>{
    for(let i=0;i<126;i++){
      const x=r()*256,start=r()**2*121+9
      const length=start+(.34+.66*r())*(246-start)
      const curve=(r()-.5)*68,lean=(r()-.5)*86
      g.strokeStyle=['#8c7953','#ebd6ae','#c8ae7e','#93784b','#bfab85'][i%5]
      g.lineWidth=.67+r()*1.34
      for(const u of [x,x<128?x+256:x-256]){
        g.beginPath()
        g.moveTo(u,start)
        g.quadraticCurveTo(u+curve,start+(length-start)*.42,u+lean,length)
        g.stroke()
      }
    }
  })
  map.wrapT=ClampToEdgeWrapping
  const mat=matte(map)
  mat.alphaTest=.203
  return mat
}

function heap({body}:YardWork,b:Batch,normals:number[],tufts:Batch,facing:number[],f:Frame,high:number,index:number){
  const rnd=random(187*index+821),phase=rnd()*PI*2
  const wide=1.118+.183*rnd(),long=1.832+.113*rnd()
  const p=f.pos,exponent=3.31+.78*cos(phase)
  // Build outwards from the cart bed, then draw the upper courses
  // unevenly in under the binding pole. Every ring shares its grain
  // direction and its normals with the next, including the end faces.
  const profile=[[0,.56],[.103,.844],[.193,.974],[.285,1],[.371,.92],[.482,.973],
    [.591,.924],[.66,.814],[.737,.852],[.832,.698],[.923,.516],[.982,.272],[1,0]]
  function point(t:number,j:number,extra=0){
    const [rise,radius]=profile[j]
    const c=cos(t),s=sin(t)
    // Uniform angular slices around a rounded rectangle. Raising
    // sin and cos separately would stretch the fibres across each axis.
    const span=(abs(c)**exponent+abs(s)**exponent)**(-1/exponent)
    const wave=.047*sin(7*t+phase+7*rise)+.041*sin(9*t-3*rise)+.039*sin(4*t+2*phase)
    const k=radius*(1+wave)
    const shift=rise*.139*sin(phase)
    const y=.941+(high-.941)*rise+k*(.119*sin(3*t+phase)+.048*sin(9*t+rise*4))
    return p(-.126+c*(long*span*k+extra),y,shift+s*(wide*span*k+extra))
  }
  const count=32,top=profile.length-1
  const grid=profile.map((_,j)=>Array.from({length:count},(_,i)=>point(i*PI*2/count,j)))
  const sub=(a:V,d:V)=>new Vector3(a[0]-d[0],a[1]-d[1],a[2]-d[2])
  const smooth=grid.map((row,j)=>row.map((_,i):V=>{
    if(j===top)return [0,1,0]
    const across=sub(row[(i+1)%count],row[(i+count-1)%count])
    const up=sub(grid[j+1][i],grid[Math.max(0,j-1)][i])
    return across.cross(up).normalize().toArray()
  }))
  const tone=[0xffe8b3,0xe9c77f,0xf5dea1,0xdbc792,0xe8c988][index%5]
  for(let j=0;j<top;j++)for(let i=0;i<count;i++){
    const k=(i+1)%count,a=grid[j],e=grid[j+1],m=smooth[j],n=smooth[j+1]
    const c=j<2?0xb79962:tone
    const u=i*.1875,v=profile[j][0]*2.33,h=profile[j+1][0]*2.33
    b.tri(c,a[i],a[k],e[k],[u,v],[u+.1875,v],[u+.1875,h])
    normals.push(...m[i],...m[k],...n[k])
    if(j+1===top)continue
    b.tri(c,a[i],e[k],e[i],[u,v],[u+.1875,h],[u,h])
    normals.push(...m[i],...n[k],...n[i])
  }
  // The cut ends spill over each course in a continuous loose fringe.
  // Change their length and direction without introducing hard edges
  // where adjacent tufts meet. Use the same light as the straw beneath.
  for(const j of [3,4,5,6,8,9,10]){
    const edge=grid[j].map((_,i)=>{
      const t=2*PI*i/count,a=phase+j*.91
      const drop=.36+.134*sin(7*t+a)+.084*sin(13*t+2*a)
      const lean=.029*sin(4*t-a)+.04*sin(9*t+j)
      const root=point(t,j,-.042)
      const [x,y,z]=point(t+lean,j,.118+.057*cos(5*t-a))
      const tip:V=[x,y-drop,z]
      return {root,tip}
    })
    for(let i=0;i<count;i++){
      const k=(i+1)%count,a=edge[i],e=edge[k]
      const c=j<5?0x9c8b73:0xb8ac8b
      const u=i*.5625+phase+j*.353,v=u+.5625
      tufts.tri(c,a.tip,e.tip,e.root,[u,0],[v,0],[v,1])
      tufts.tri(c,a.tip,e.root,a.root,[u,0],[v,1],[u,1])
      const m=smooth[j]
      facing.push(...m[i],...m[k],...m[k],...m[i],...m[k],...m[i])
    }
  }
  // Leave the first pole off while the carter forks down his load.
  if(index!==0&&index!==11){
    const cap=(u:number)=>p(u,high-.041+u*.026*sin(phase),.135*sin(phase))
    rod(body.wood,ash,cap(-2.422),cap(2.226),.058,8)
    for(const s of sides){
      const x=2.06*s-.12
      rod(body.wood,0x57391f,cap(x-.064),cap(x+.063),.073,8)
      for(const q of sides){
        const edge=p(x,.74+high*.356,q*.319)
        rod(body.wood,flax,cap(x),edge,.019,5)
        rod(body.wood,flax,edge,p(1.37*s,.923,q*.54),.019,5)
      }
    }
  }
  prop(rectangle(f,-.142,0,3.54,wide*1.846))
}

// Two rungs project above the shoulder. The binding pole has been
// lifted off this load and the carter is working from the top.
function ladder({body,trim}:YardWork,f:Frame,h:number){
  const rung=(t:number,s:number)=>f.pos(-2.976+1.231*t,t*h,s*(.291-.063*t))
  for(const s of sides)rod(body.wood,ash,rung(0,s),rung(1.065,s),.039)
  for(let i=1;i<11;i++)rod(body.wood,0xb39364,rung(i/11,-1),rung(i/11,1),.027)
  const point=f.pos(.173,h+.962,-.621)
  rod(trim.wood,0xb5834b,point,f.pos(.681,h-.388,-.26),.023)
  for(const s of sides)rod(trim.iron,0x443831,f.pos(.526,h+.034,-.347),f.pos(.67,h-.211,-.338+s*.132),.012)
  prop(rectangle(f,-2.445,0,1.114,.636))
}

// Swept straw under the wheels. Each loose edge follows the paving,
// with its own grain direction and a low ridge of tangled stems.
function spill(b:Batch,f:Frame,u:number,n:number,r:()=>number){
  const half=.44+1.141*r(),reach=.198+.313*r(),top=.069+.081*r()
  const at=(i:number,j:number):V=>{
    const a=PI*i/6,k=(1+.498*r())*(j?.541:1)
    return f.pos(u+half*cos(a)*k,j?top*(.48+r()*.45):.018+r()*.014,n+reach*sin(a)*k)
  }
  const rings=[0,1].map(j=>Array.from({length:12},(_,i)=>at(i,j)))
  const peak=f.pos(u,top,n)
  const uv=([x,,z]:V):P=>[x*.742,z*.796]
  const face=(c:number,a:V,d:V,e:V)=>b.tri(c,a,d,e,uv(a),uv(d),uv(e))
  for(let i=0;i<12;i++){
    const [rim,mid]=rings,j=(i+1)%12
    face(0x9e7a43,rim[i],rim[j],mid[j])
    face(0xd0a557,rim[i],mid[j],mid[i])
    face(0xe4c078,mid[i],mid[j],peak)
  }
}

export function loads(w:YardWork){
  const b=new Batch(),tufts=new Batch(),loose=new Batch(),normals:number[]=[],facing:number[]=[],r=random(1019)
  for(const [i,{f,coat,high}] of hayWagons.entries()){
    const angle=Math.atan2(f.dz,f.dx)
    if(coat===undefined)resting(w,f,!high)
    else marketCart(f.point(0,0),angle,coat,'bundles')
    for(const s of sides)for(const x of [-1.23,-.131,1.201]){
      rod(w.body.wood,ash,f.pos(x,1.006,.569*s),f.pos(x,2.078,.976*s),.051)
      straw(w.trim.get('chips'),f,x,1.31*s,1.614,r)
    }
    if(high){
      heap(w,b,normals,tufts,facing,f,high,i)
      spill(loose,f,-1.543+r(),(i%2?1:-1)*1.449,r)
      spill(loose,f,-1.94,.37-r()*.841,r)
    }
    if(i===0||i===11)ladder(w,f,high)
    groundContact(f.point(-.111,0),angle,4.376,high?2.611:1.877,.724)
  }
  b.mesh(w.body.group,dry,true,normals)
  loose.mesh(w.trim.group,dry,false)
  tufts.mesh(w.trim.group,fibres(),false,facing)
}

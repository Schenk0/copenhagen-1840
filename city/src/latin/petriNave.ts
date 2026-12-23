import {type P,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {type Chapel,cream,grey,ivory,plaster} from './craft'
import {white} from './petriGlass'
import {
  at,axis,choirCrown,crossSpring,crown,east,eastLine,northBay,organ,ribHeight,ribs,sill,southBay,
  towerRoom,transepts,westRoom,
} from './petriSite'

type Joint=[x:number,n:number,peak:number]

// A vault is built one web at a time between a wall arch and the
// crossing of the ribs. Follow the shorter rise at the outer walls.
function vault(w:Chapel,ring:Joint[],[cx,cn]:P,top:number,spring=crossSpring){
  const skin=white(w),ribs=w.body.stone
  const count=10
  const curve=(x:number)=>Math.sqrt(Math.max(0,1-x*x-.554*x*(1-x)))
  for(const [i,[x,n,peak]] of ring.entries()){
    const [u,v]=ring[(i+1)%ring.length]
    const uv=(a:number,b:number,d=0):V=>{
      const r=1-b,q=Math.abs(2*a-1)
      const level=spring+(top-spring)*curve(q*r)-(top-peak)*curve(q)*r
      return at(cx*b+r*(x+(u-x)*a),level+d,cn*b+r*(n+(v-n)*a))
    }
    const step=(j:number)=>(1-Math.cos(j*Math.PI/count/2))
    const across=(k:number)=>.5-.5*Math.cos(k*Math.PI/12)
    for(let j=0;j<count;j++){
      const lo=step(j),hi=step(j+1)
      for(let k=0;k<12;k++){
        const a=across(k),b=across(k+1)
        if(j+1===count)skin.tri(plaster,uv(a,lo),uv(a,hi),uv(b,lo))
        else skin.quad(plaster,uv(a,lo),uv(a,hi),uv(b,hi),uv(b,lo))
      }
      rod(ribs,0xdac6a5,uv(0,lo,-.022),uv(0,hi,-.022),.116,7)
      rod(skin,ivory,uv(0,lo,-.092),uv(0,hi,-.092),.069,7)
    }
    const len=Math.hypot(u-x,v-n)
    const half=len>7?.292:.237
    const band=(k:number,z:number,y:number)=>{
      const a=across(k),t=uv(a,0,y)
      const bearing=1+.912*Math.exp(-Math.min(k,12-k)*.293)
      const d=(v-n)*z*bearing/len,e=(x-u)*z*bearing/len
      return [t[0]+axis.dx*d+axis.dz*e,t[1],t[2]+axis.dz*d-axis.dx*e] as V
    }
    const profile:P[]=[[-half,.461],[-half,-.094],[-half+.036,-.171],[-.139,-.197],[-.12,-.296],
      [.12,-.296],[.139,-.197],[half-.036,-.171],[half,-.094],[half,.461]]
    for(let k=0;k<12;k++){
      if(i<2&&peak===ribHeight)continue
      for(let l=1;l<profile.length;l++){
        const [a,y]=profile[l-1],[b,z]=profile[l]
        skin.quad(l===5?cream:plaster,band(k,a,y),band(k+1,a,y),band(k+1,b,z),band(k,b,z))
      }
    }
  }
  turnings(ribs,cream,axis,cx,cn,[[top-.172,0],[top-.133,.187],[top+.029,.218]],12)
}
function column(w:Chapel,x:number,n:number,a:number,d:number){
  const p=white(w),b=w.body
  const section=(b:number,y:number,r:number)=>{
    if(Math.abs(x)>8.92||n===southBay||n===northBay)b=Math.min(1.043,b)
    const shape:P[]=[[a,d-r],[a-r,d],[-a+r,d],[-a,d-r],[-a,-d+r],[-a+r,-d],[a-r,-d],[a,-d+r]]
    return shape.map(([u,v])=>at(x+u*b,y,n+v*b))
  }
  const rings=[
    section(1.16,.121,.07),section(1.16,.414,.07),section(1.06,.511,.117),
    section(1,.635,.194),section(1,crossSpring-.281,.194),section(1,crossSpring+.169,.182),
    section(1.027,crossSpring+.69,.175),section(1.062,crossSpring+1.117,.18),
    section(1.174,crossSpring+1.847,.223),section(1.396,crossSpring+2.554,.347),section(1.652,crossSpring+3.416,.397),
  ]
  for(let i=1;i<rings.length;i++)for(let j=0;j<8;j++){
    const k=(j+1)%8
    const lo=rings[i-1],hi=rings[i]
    const slab=i<3?b.stone:p
    slab.quad(i<3?grey:plaster,lo[j],hi[j],hi[k],lo[k])
  }
  for(const q of sides)for(const s of sides){
    if(Math.abs(x)>8.92&&q*x>0||Math.abs(n)>14.92&&s*n>0)continue
    const u=x+q*(a-.047),v=n+s*(d-.064)
    turnings(b.stone,cream,axis,u,v,[
      [crossSpring-.402,0],[crossSpring-.223,.071],[crossSpring-.18,.162],
      [crossSpring-.075,.221],[crossSpring+.039,.206],[crossSpring+.078,.152],[crossSpring+.261,.104],
    ],8)
  }
}

export function ribVaults(w:Chapel){
  for(const x of ribs)for(const n of transepts){
    const ring=Math.abs(x)===east||n===southBay||n===northBay
    column(w,x,n,ring?.483:.598,n>10?.449:.558)
  }
  for(let j=0;j<4;j++)for(let i=0;i<3;i++){
    const x=ribs[i],u=ribs[i+1],n=transepts[j],v=transepts[j+1]
    const south=j===0?10.153:ribHeight
    const east=i===2?(j===1?10.488:10.022):ribHeight
    const north=j===3?10.153:ribHeight
    const west=i===0?(j===1?10.214:10.022):ribHeight
    vault(w,[[x,n,south],[u,n,east],[u,v,north],[x,v,west]],[(x+u)*.5,(n+v)*.5],crown)
  }
  const [a,b,,,,,g,h]=eastLine
  vault(w,[[...h,9.925],[...g,10.236],[...b,9.925],[...a,10.488]],[12.041,0],choirCrown)
  const eastEnd:Joint[]=eastLine.slice(1,7).map(([x,n],i)=>[x,n,i===5?10.236:9.633])
  vault(w,eastEnd,[17.542,0],10.476)
  for(const [x,n] of eastLine.slice(1,-1)){
    if(x<21)column(w,x-.324,n-Math.sign(n)*.793,.356,.281)
  }
  const west=westRoom-.018,d=towerRoom+.177
  vault(w,[[west,-d,13.153],[organ,-d,13.761],[organ,d,13.153],[west,d,13.691]],
    [(west+organ)*.5,0],14.274,sill+9.441)
}

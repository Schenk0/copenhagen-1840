import {CatmullRomCurve3,type Group,Vector3} from 'three'
import {yardSoil} from '../fladen/soil'
import {position} from '../gates/site'
import {Batch,random,type P} from '../geometry'
import {readPathMask} from '../rosenborg/meadow'
import {cabs,carters} from './rank'
import {at,offset,posts,reach,square as f,walk} from './site'
import {carriageway} from './traffic'

// Dust, broken cobbles and paired ruts. Green exposes the original setts,
// red keeps bare earth under the horses and blue darkens the wheel cuts.
// Keep the two stone walks and the raised ground around Hesten clean.
export function apron(parent:Group){
  const r=random(1839)
  const edge:P[]=[[-86,77],[-38,84],[66,83],[93,69],[91,31],[72,27],[71,-62],
    [53,-96],[22,-105],[-26,-98],[-52,-66],[-64,-45],[-85,-19],[-86,4]]
  const plot=edge.map(a=>at(...a))
  const xs=plot.map(p=>p[0]),zs=plot.map(p=>p[1])
  const x=Math.floor(Math.min(...xs))-1,z=Math.floor(Math.min(...zs))-1
  const w=Math.ceil(Math.max(...xs))-x+1,h=Math.ceil(Math.max(...zs))-z+1
  const canvas=document.createElement('canvas'),res=4
  canvas.width=w*res
  canvas.height=h*res
  const g=canvas.getContext('2d',{willReadFrequently:true})!
  const cobbles='#c9ff43'
  g.fillStyle=cobbles
  g.fillRect(0,0,canvas.width,canvas.height)
  g.setTransform(res*f.dx,res*f.dz,res*f.dz,-res*f.dx,res*(f.x-x),res*(f.z-z))
  g.lineCap=g.lineJoin='round'
  const uv=(q:P)=>position(f,q)
  function stroke(colour:string,d:number){
    g.strokeStyle=colour
    g.lineWidth=d
    g.stroke()
  }
  function line(points:P[]){
    g.beginPath()
    for(const a of points)g.lineTo(...a)
  }
  function spot(u:number,n:number,a:number,b:number,angle:number,colour:string){
    g.beginPath()
    g.ellipse(u,n,a,b,angle,0,Math.PI*2)
    g.fillStyle=colour
    g.fill()
  }
  function spill(u:number,n:number,a:number,b:number,angle:number){
    const c=Math.cos(angle),s=Math.sin(angle)
    spot(u,n,a,b,angle,'#d33e59')
    spot(u,n,a*.73,b*.74,angle,'#dd1126')
    for(let i=0;i<73;i++){
      const m=(r()-.5)*a*2.569,k=(r()-.5)*b*2.571
      const gap=Math.hypot(m/a,k/b)
      spot(u+c*m-s*k,n+s*m+c*k,.46+r()*a*.397,.18+r()*b*.291,angle+r()-.5,
        gap>1.17?'#d56851':i%4?'#ca2854':'#e10527')
    }
  }
  // The heaps on the south and west are part of longer exposed beds,
  // well beyond the stones currently being driven into the sand.
  spill(12,-36.4,14.61,4.81,.272)
  spill(22.7,-32.1,7.66,4.43,.524)
  spill(-36.36,12.76,10.19,4.925,1.219)
  spill(34.84,-11.72,12.81,5.047,1.226)
  spill(-21.61,31.9,14.8,4.81,.481)
  spill(-6.37,36.64,8.9,3.54,.169)
  for(const {coach} of cabs)spill(...uv(coach.point(1,0)),5.11,1.947,-.976)
  for(const {f} of carters)spill(...uv(f.point(1,0)),5.02,2.38,.227)

  // A fresh groove is narrow. Older turns wander away, break up and
  // fade into the paving. Each wheel follows its own side of the bend.
  function ruts(points:P[],width:number,closed=false){
    const path=new CatmullRomCurve3(points.map(([u,n])=>new Vector3(u,n,0)),closed)
    const steps=Math.ceil(path.getLength()/.873)
    const road=path.getSpacedPoints(steps)
    const centre:P[]=road.map(q=>[q.x,q.y])
    line(centre)
    stroke('#c9605b',width+3.46)
    stroke('#cf3744',width+1.49)
    stroke('#e3181a',width)
    for(let i=1;i<steps;i+=2){
      const {x:u,y:n}=road[i],v=road[i-1]
      const a=Math.atan2(n-v.y,u-v.x)
      const off=(r()-.5)*(width+3.6)
      spot(u-Math.sin(a)*off,n+Math.cos(a)*off,1.037+r()*2.11,.204+r()*.875,
        a+r()*.41-.207,r()<.25?'#ce6972':r()<.52?'#d42165':'#ec0d19')
    }
    for(const verge of width>5?[-1.794,1.228,.114]:[-.854,.483]){
      for(const wheel of [-.769,.769]){
        const track:P[]=road.map(({x:u,y:n},i)=>{
          const a=road[Math.max(i-1,0)],b=road[Math.min(i+1,steps)]
          const theta=Math.atan2(b.y-a.y,b.x-a.x)
          const d=wheel+verge+.324*Math.sin(.124*i+verge*7)+.217*Math.cos(.241*i+verge*3)+.062*r()
          return [u-Math.sin(theta)*d,n+Math.cos(theta)*d]
        })
        line(track)
        stroke('#c91673',.468)
        stroke('#c308de',.193)
      }
    }
  }
  ruts(carriageway.map(uv),6.8,true)
  ruts([[-53,-59],[-40,-44],[-28,-36],[-11,-32],[8,-35],[26,-42],[46,-55],[57,-76]],3.97)
  ruts([[-82,64],[-65,42],[-41,31],[-18,38],[3,40],[29,34],[58,29],[81,32]],4.29)
  ruts([[-56,-51],[-49,-46],[-47,-37],[-51,-17],[-52,1],[-45,24],[-35,40],[-24,55]],3.786)
  ruts([[53,81],[52,64],[48,51],[43,32],[44,6],[41,-15],[33,-41],[20,-59],[9,-81],[21,-99]],3.31)
  ruts([[-70,4],[-76,-8],[-71,-18],[-60,-30],[-52,-41],[-47,-54]],2.974)
  ruts([[58,53],[70,48],[80,47],[85,39],[76,37],[59,42]],3.267)
  // Interrupt the wheel marks where intact runs of paving remain.
  g.globalCompositeOperation='lighten'
  for(let i=0;i<348;i++){
    const u=r()*160-80,n=r()*168-86
    spot(u,n,1.52+r()*5.13,.37+r()*1.239,Math.atan2(-u,n),i%4?'#d24637':'#db9542')
  }
  g.globalCompositeOperation='source-over'
  line(posts.map(uv))
  g.closePath()
  g.fillStyle=cobbles
  g.fill()
  for(const n of [-offset,offset]){
    line([uv(walk.point(-reach,n)),uv(walk.point(reach,n))])
    stroke(cobbles,2.926)
  }
  line(edge)
  g.closePath()
  stroke('#c58e57',5.31)
  stroke(cobbles,3.53)
  const b=new Batch()
  b.surface(0xffffff,plot,()=>.014,a=>a)
  const mesh=b.mesh(parent,yardSoil(readPathMask(g).texture,-x,-z,w,h),false)!
  mesh.name='Kongens Nytorv · hjulspor'
  mesh.userData.fixedWorld=mesh.userData.groundDetail=true
}

import {CatmullRomCurve3,type Group,Vector3} from 'three'
import {roadbed} from '../roadbed'
import {position} from '../gates/site'
import {random,type Batch,type P,type V} from '../geometry'
import {cabs,carters} from './rank'
import {at,bankEdge,chains,foot,grade,middle,square as f,walk} from './site'
import {carriageway} from './traffic'

// The centre shares the yard’s material so hoofprints, shadows, sound
// and the irregular edge of the sand read continuously across the slope.
function relief(batch:Batch){
  const count=160
  const rim=(radius:number)=>Array.from({length:count},(_,i):P=>{
    const a=2*Math.PI*i/count
    return at(radius*Math.cos(a),radius*Math.sin(a))
  })
  const v=([x,z]:P):V=>[x,grade([x,z]),z]
  let ring=rim(11)
  const inner=v(middle)
  for(const [i,p] of ring.entries()){
    const q=ring[(i+1)%count]
    batch.tri(0xffffff,inner,v(p),v(q),middle,p,q)
  }
  for(let r=11.5;r<=foot;r+=.5){
    const outer=rim(r)
    for(const [i,p] of ring.entries()){
      const j=(i+1)%count
      batch.tri(0xffffff,v(p),v(outer[i]),v(outer[j]),p,outer[i],outer[j])
      batch.tri(0xffffff,v(p),v(outer[j]),v(ring[j]),p,outer[j],ring[j])
    }
    ring=outer
  }
}

// Dust, broken cobbles and paired ruts. Green exposes the original setts,
// red keeps bare earth under the horses and blue darkens the wheel cuts.
export function apron(parent:Group){
  const r=random(1839)
  const edge:P[]=[[-86,77],[-38,84],[66,83],[93,69],[91,31],[72,27],[71,-62],
    [53,-96],[22,-105],[-26,-98],[-52,-66],[-64,-45],[-85,-19],[-86,4]]
  const plot=edge.map(a=>at(...a))
  const cobbles='#c9ff43'
  const {g,lay}=roadbed(f,[plot],cobbles)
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
    stroke('#c97483',width+3.46)
    stroke('#cf5984',width+1.49)
    stroke('#df3a7b',width)
    for(let i=1;i<steps;i+=2){
      const {x:u,y:n}=road[i],v=road[i-1]
      const a=Math.atan2(n-v.y,u-v.x)
      const off=(r()-.5)*(width+3.6)
      spot(u-Math.sin(a)*off,n+Math.cos(a)*off,1.037+r()*2.11,.204+r()*.875,
        a+r()*.41-.207,r()<.25?'#ce8281':r()<.52?'#d43595':'#ec1249')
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
        stroke('#c92383',.418)
        stroke('#c322db',.171)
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
    spot(u,n,1.8+r()*6.23,.54+r()*1.94,Math.atan2(-u,n),i%3?'#d26069':'#dbb142')
  }
  g.globalCompositeOperation='source-over'
  // The June 1837 newspaper describes residents closing their windows
  // against blowing sand. Break up both the sett field and the wheel runs.
  for(const [u,n,a,b,angle] of [
    [-65,10,16,5.7,1.69],[-45,-33,17,5.4,.75],[-13,-62,21,6,-.36],
    [28,-61,16,6.7,.83],[57,-31,15,4.4,-1.62],[46,38,12,5.7,-.81],
    [13,54,24,7,.1],[-28,61,17,4.8,.17],[-53,40,13,5.1,-.28],
    [-25,-19,17,9,-.84],[23,19,21,10,-.31],[8,-28,17,10,.21]
  ]){
    const c=Math.cos(angle),s=Math.sin(angle)
    for(let i=0;i<78;i++){
      const m=(r()-.5)*a*2,k=(r()-.5)*b*2
      const shade=r()
      spot(u+c*m-s*k,n+s*m+c*k,1.8+r()*4.83,.4+r()*1.61,angle+r()*.48-.24,
        shade<.3?'#df8556':shade<.55?'#ce787c':shade<.8?'#d64685':'#d82d64')
    }
  }

  // Shallow, dark tongues of earth taper into the stone runs. The
  // low green channel keeps exposed setts outside the raised mesh.
  for(let i=0;i<31;i++){
    const a=i*2.399963,d=bankEdge(a)+1+r()*4.6
    spill(Math.cos(a)*d,Math.sin(a)*d,3+r()*3.2,1.3+r()*2.9,a+.36)
  }
  for(const [margin,shade] of [[4.7,'#df4da6'],[2.2,'#de00d7'],[-1.2,'#dc0092']] as const){
    const points:P[]=Array.from({length:128},(_,i)=>{
      const a=i*Math.PI/64,d=bankEdge(a)+margin+.52*r()
      return [d*Math.cos(a),d*Math.sin(a)]
    })
    line(points)
    g.closePath()
    g.fillStyle=shade
    g.fill()
  }
  for(let i=0;i<420;i++){
    const a=i*2.399963,t=Math.sqrt(r()),d=t*(bankEdge(a)+3.6)
    const u=d*Math.cos(a),n=d*Math.sin(a)
    const dark=Math.sin(.3*u+.1*n)+.7*Math.cos(.58*n-.2*u)+1.25*r()+1.47*t*t
    spot(u,n,1.12+r()*4.3,.32+r()*1.14,.31+r()*.68,
      dark<.24?'#df0061':dark<1?'#de0085':dark<1.6?'#dc00ae':dark<2.1?'#ce00c4':'#d600f3')
  }
  const mud=chains.map(uv)
  line(mud)
  g.closePath()
  g.fillStyle='#cc00af'
  g.fill()
  // Shortcuts wear through the uneven beds on both sides of Hesten.
  for(const side of [-1,1]){
    const path=[[-26,10],[-17,11.3],[-9,12.7],[.4,12.9],[8,12.4],[15,11.3],[27,10]]
    const pts=path.map(([x,n])=>uv(walk.point(x,side*n+r()-.5)))
    line(pts)
    stroke('#dd007f',2.52)
    stroke('#e60055',1.25)
    for(const [u,n] of pts)for(let i=0;i<17;i++){
      spot(u+6*r()-3,n+5*r()-2.5,1.5*r(),.15+.66*r(),r(),i%3?'#d50066':'#da0096')
    }
  }
  line(edge)
  g.closePath()
  stroke('#c58e57',5.31)
  stroke(cobbles,3.53)
  return lay(parent,'Kongens Nytorv · hjulspor',.014,relief)
}

import type {Group} from 'three'
import {Batch,random,type Frame,type P} from '../geometry'
import {yardSoil} from '../fladen/soil'
import {readPathMask} from '../rosenborg/meadow'
import {north,position,west} from '../gates/site'
import {eastGate} from './approaches'
import {hayWagons} from './plan'

// City-side aprons and the paths outside Vesterport. Stop at the arches,
// bridge and moat. Where the ground runs into a bank it passes under it.
function courts(f:Frame):P[][]{
  if(f===west)return [
    [[-104,-62],[-70,-40],[-47,-27],[-20,-40],[-4.8,-52.6],[5,-52.6],[30,-73],[35,-106],
      [-25,-108],[-62,-115],[-93,-122],[-145,-139],[-158,-111],[-132,-92]],
    [[-55,-5],[-5,-16.8],[8.49,-16.8],[4.05,-.51],[-2,4.21],[-50,43.25]]
  ]
  if(f===north)return [[[-37,-31],[-5,-36.423],[5,-36.423],[56,-29],[53,-56],[6,-65],[-39,-61]]]
  return [[[-46,-34],[-5,-39],[5,-39],[22,-33],[26,-51],[32,-64],[28,-86],[8,-90],[-5,-94],[-17,-89],[-24,-88],[-48,-70]]]
}

// Share Nyholm's sand, hoof marks, live wheel wear and contact shadows.
// Green exposes the cobbles. Red records foot traffic and blue the
// darker earth caught in ruts, at doors and in the shade of trees.
export function forecourt(parent:Group,f:Frame){
  const east=f===eastGate.f
  const r=random(east?1842:f===west?1807:1831)
  const plots=courts(f)
  const polygons=plots.map(p=>p.map(a=>f.point(...a)))
  const points=polygons.flat()
  const X=points.map(p=>p[0]),Z=points.map(p=>p[1])
  const x=Math.floor(Math.min(...X))-1,z=Math.floor(Math.min(...Z))-1
  const w=Math.ceil(Math.max(...X))-x+1,h=Math.ceil(Math.max(...Z))-z+1
  const canvas=document.createElement('canvas'),res=4
  canvas.width=w*res
  canvas.height=h*res
  const g=canvas.getContext('2d',{willReadFrequently:true})!
  g.fillStyle='#00ff00'
  g.fillRect(0,0,canvas.width,canvas.height)
  g.setTransform(res*f.dx,res*f.dz,res*f.dz,-res*f.dx,res*(f.x-x),res*(f.z-z))
  g.lineCap=g.lineJoin='round'
  const path=(p:P[])=>{
    g.beginPath()
    for(const a of p)g.lineTo(...a)
  }
  const stroke=(colour:string,width:number)=>{
    g.strokeStyle=colour
    g.lineWidth=width
    g.stroke()
  }
  // Bank toes, coarse grass and spill from the market.
  const strip=(p:P[],d:number,turf=false)=>{
    path(p)
    stroke('#b74866',d+3.1)
    stroke('#ac1c67',d+1.66)
    stroke(turf?'#660047':'#b60076',d+.53)
    stroke(turf?'#1a001d':'#ce003a',d)
    for(const [a,b] of p){
      for(let j=0;j<21;j++){
        g.beginPath()
        g.ellipse(a+(r()-.5)*(d+4),b+(r()-.5)*(d+4),.28+r()*1.34,.19+r()*.65,r()*Math.PI,0,2*Math.PI)
        g.fillStyle=turf&&j%3?'#3c003d':j%2?'#b33669':'#b86c71'
        g.fill()
      }
    }
  }
  const road=(p:P[],d:number,cobbles=false)=>{
    path(p)
    stroke('#c2006d',d+2.18)
    stroke(cobbles?'#c94d53':'#cd0029',d+1.03)
    stroke(cobbles?'#de8f43':'#e20014',d)
    stroke(cobbles?'#d9ff43':'#f2000d',d*.66)
  }

  if(east){
    // A broad sandy fork like Juuel's view, worn down to the stones at
    // the foot of the arch, the sentry and the excise doors.
    strip([[-43,-44],[-28,-45],[-19,-48],[-4,-45],[11,-47],[21,-46],[27,-50]],15)
    strip([[-38,-70],[-23,-73],[-6,-75],[11,-73],[22,-72]],14)
    strip([[-32,-57],[-19,-57],[-8,-60],[4,-61],[17,-59],[22,-60]],12)
    strip([[-25,-78],[-21,-83.3],[-15,-80.8],[-12.6,-85.19],[-6,-82.3],[1,-86.71],[9,-81.6]],4.86)
    strip([[-42,-68],[-29,-68],[-17,-73],[-14,-78],[-17.9,-80.42]],5.8,true)
    strip([[17,-82],[23,-74],[29,-62],[26,-57]],5.7,true)
    strip([[-37,-38],[-24,-42],[-21,-48]],6.12,true)
    strip([[5,-39],[6.9,-41],[12,-42],[22,-44],[26,-48]],4.1,true)
    strip([[-7,-39],[-5,-42],[-5.7,-47]],2.62,true)
    road([[-44,-56],[-31,-57],[-18,-57],[-7,-60],[0,-62],[1,-74],[-1,-82]],5.42)
    road([[24,-78],[23,-68],[16,-62],[7,-58],[1,-53]],4.22)
    road([[0,-38],[.13,-46],[-.54,-54],[-1.27,-62],[-.22,-68],[1.076,-74],[-1.86,-83],[-1.124,-88]],4.863,true)
    road([[-18,-50],[-10,-51],[-4,-50]],2.51,true)
    road([[2,-55],[9,-55],[14,-55.72],[20,-55]],3.69,true)
    strip([[6,-49],[5,-54],[6,-55]],1.63)
    strip([[-19,-62],[-18,-63],[-15,-64]],2.68)
  }else if(f===west){
    // A separate gravel walk behind the grille at Kirsebærgangen.
    strip([[-48,28],[-32,17],[-16,4],[-7,-5],[1,-8]],14.4,true)
    strip([[-34,11],[-25,3],[-13,-7],[-8,-12],[3,-14]],9.82,true)
    road([[-52,25],[-39,15],[-25,5.21],[-12,-3],[-5,-7.76]],3.417)
    road([[-.21,-.35],[-.14,-6],[0,-15],[0,-17]],6.42,true)
    strip([[5,-14],[4.16,-8],[4.1,-3]],2.103,true)
    strip([[-5,-3],[-5,-6]],1.19,true)
    strip([[-54,-49],[-36,-48],[-20,-49],[-8,-55]],7.43,true)
    strip([[4.72,-55],[11,-74],[17,-79],[26,-84]],4.164,true)
    strip([[-34,-91],[-26,-86],[-24,-77],[-19,-73]],4.681)
    strip([[-19,-73],[-12,-69],[-8,-67],[-4,-61]],1.733)
    strip([[-24,-47],[-16,-55],[-10.7,-63.8]],3.238,true)
    strip([[-15,-61],[-11.2,-64.25]],1.141)
    strip([[-55,-71],[-43,-79],[-39,-86],[-35,-86]],4.76)
    strip([[4,-86],[11,-90],[21,-91]],2.96)
    road([[.26,-52],[.4,-59],[-.45,-68],[1,-78],[-3,-84],[-13,-86]],6.384,true)
    road([[-37,-92],[-31,-87],[-23,-79],[-22,-73],[-17,-69]],2.412,true)
    road([[-46,-88],[-33,-89],[-19,-90],[-11,-92],[6,-96]],4.844,true)
    // A broken fringe of grass below the ramp, then a trampled aisle.
    // The stone carriageway along the house fronts stays exposed.
    strip([[-32,-40],[-45,-32],[-54,-37],[-68,-43],[-74,-48]],4.1,true)
    strip([[-78,-51],[-94,-64],[-104,-73],[-121,-90],[-132,-101],[-151,-113]],3.51,true)
    strip([[-47,-70],[-57,-75],[-71,-79],[-85,-82],[-95,-87],[-112,-106]],6.15)
    strip([[-48,-86],[-64,-88],[-73,-92],[-82,-92],[-95,-97],[-108,-102]],5.28)
    strip([[-62,-55],[-76,-72],[-85,-76]],4.31)
    strip([[-113,-98],[-125,-108],[-137,-114]],3.26)
    road([[-58,-76],[-68,-81],[-80,-83],[-87,-84],[-98,-90],[-107,-100],[-116,-108]],3.44,true)
    road([[-54,-59],[-57,-70],[-61,-77],[-65,-81]],2.72)
    road([[-71,-48],[-72,-53],[-73,-62],[-79,-68],[-87,-77]],2.66)
    for(const {f:cart} of hayWagons){
      const at=(u:number,n:number)=>position(f,cart.point(u,n))
      path([at(-2.41,.63),at(-.59,0),at(1.63,-.31),at(4.41,.09)])
      stroke('#be326e',4.38)
      stroke('#c50046',3.08)
      for(const s of [-1,1]){
        const v=.769*s
        path([at(-4.46,v+.38),at(-2.58,v+.053),at(1,v),at(3.21,v-.097)])
        stroke('#ce0096',.347)
      }
    }
  }else{
    strip([[-31,-40],[-16,-40],[-9,-39],[-4,-37]],4.38)
    strip([[4,-36],[13,-36],[22,-35],[39,-34],[52,-33]],3.08,true)
    strip([[22,-39],[15,-40],[7,-42],[3,-39]],2.51)
    strip([[-22,-52],[-14,-54],[-11,-58]],3.348)
    strip([[-28,-40],[-24,-36],[-21,-35]],5.3,true)
    road([[-.2,-36],[.16,-41],[-.98,-48],[-3,-56]],5.384,true)
    road([[20,-45],[12,-43],[5,-45],[-2,-49],[-9,-48],[-18,-47]],3.29,true)
  }
  const b=new Batch()
  for(const [i,p] of plots.entries()){
    path(p)
    g.closePath()
    stroke('#c1716b',3.3)
    stroke('#d8ff3b',1.64)
    b.surface(0xffffff,polygons[i],()=>.017,a=>a)
  }
  const {texture}=readPathMask(g)
  const mesh=b.mesh(parent,yardSoil(texture,-x,-z,w,h),false)!
  mesh.name='Portplads'
  mesh.userData.fixedWorld=mesh.userData.groundDetail=true
}

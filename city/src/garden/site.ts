import {rotunda} from '../rosenborg/walks'
import {along,random,type P} from '../geometry'
import {front,pt} from '../rosenborg/site'

// The old fish pond divided the public promenade from the kitchen and
// fruit gardens. Register its banks to Schlegel's view of the alleys.
export const canal=(u:number)=>173+(u-44)*.056
export const banks:P[]=[[44,-1],[44,1],[282,1],[282,-1]].map(([u,s])=>[u,canal(u)+s*5.08])
export const pond=banks.map(p=>pt(...p))
export const crossing=[77.5,257.24]
export const plankSpans=crossing.map<[number,number,number,number,number]>(u=>[
  ...pt(u,canal(u)-5.49),...pt(u,canal(u)+5.49),2.886
])

export const svane=front(...rotunda,116.3)
export const rim=6.728
export const loge=front(117.456,148.32,181.24)
export const gate=along(pt(366.6,-113.08),pt(270.93,268.25))
// The centre of the main gate is where the castle avenue meets the street.
export const portals=[6.219,123.438,249.662,387.377]
export const booths=[16.18,49.12,82.07,115.04,131.83,168.25,204.62,241.17,258.08,281.6,305.08,328.51,352.15,375.491]
export const frontage=(u:number)=>along(gate.point(u,.25),gate.point(u-1,.25))
// Gaps in the fence have to agree with the route and the moving camera.
export const fence:[number,number][]=[]
let previous=.239
for(const x of portals){
  if(x-2.67>previous)fence.push([previous,x-2.67])
  previous=x+2.67
}
fence.push([previous,393.05])

// June kitchen beds, then the espaliers and orchard on the narrower strip.
export const plots:P[]=[[90,197],[111,198.24],[132,199.4],[90,218],[111,219],[132,220],[155,222]]
export const orchard:P[]=[]
const r=random(1827)
for(let i=0;i<17;i++){
  const u=149+i*6.277
  for(let j=0;j<9;j++){
    const n=canal(u)+14.4+j*6.58
    if(n>201+.244*u||j===2||i<4&&j>=3&&j<5)continue
    orchard.push([u+r()*.793,n+r()*.613])
  }
}

export function gardenGround(g:CanvasRenderingContext2D){
  g.fillStyle='#ff0000'
  g.beginPath()
  g.ellipse(117.68,139.435,15.46,12.178,-.021,0,Math.PI*2)
  g.fill()
  g.fillRect(107.2,147.2,20.72,13.43)
  g.beginPath()
  g.arc(...rotunda,rim+.314,0,Math.PI*2)
  g.fill()
  g.lineWidth=3.116
  g.strokeStyle='#ff0000'
  g.stroke(new Path2D('M103 163 Q111 134 117 136 L146 152 M117 131 L117.2 141 M70 155 Q92 153 94 145 L109 138 M70 186 L252 196 Q260 196 275 198 M70 206 L268 215 M78 210 L77.5 152 M257 158 L257.5 210 L244 254 M80 163 L269 177'))
  for(const [x,z]of plots){
    g.fillStyle='#874664'
    g.fillRect(x-9,z-7.83,18,15.66)
    for(let i=0;i<5;i++){
      g.fillStyle='#ef24cd'
      g.fillRect(x-8.5,z+3.031*(i-2)-1.16,17,2.32)
    }
  }
  g.lineWidth=2.025
  g.stroke(new Path2D('M144 189 L143 234 M78 210 L76 223 M139 230 L245 246 M178 191 L176 239'))
  g.save()
  g.translate(366.6,-113.08)
  g.rotate(1.81654)
  g.fillStyle='#e10000'
  g.fillRect(0,-.466,393.15,5.869)
  g.fillRect(225.333,5.012,19.1,10.681)
  for(const u of portals){
    g.beginPath()
    g.ellipse(u,7.36,5.639,14.31,0,0,2*Math.PI)
    g.fill()
  }
  g.lineWidth=4.712
  g.stroke(new Path2D('M4 13 Q25 23 43 23 M123 4 L123 31 M248 4 Q249 24 245 37 M50 15 Q54 46 94 52 M270 10 L271 35 M388 11 L386 43'))
  g.restore()
  g.fillStyle='#00ff00'
  g.beginPath()
  for(const p of banks)g.lineTo(...p)
  g.closePath()
  g.fill()
}

// Grove clumps at the ends of the winding walks. Keep the principal
// sight lines open across the meadow and through both long avenues.
export const clumps=[
  [87,117,6,9,4.6],[99,125,6,7,3.8],[92,146,7,4,3.4],[105,153,3,7,2.9],
  [132,145,3,3,2.8],[142,142,8,7,3.6],[153,121,13,9,4.8],[143,101,12,7,4.2],
  [165,105,4,12,3.2],[178,144,6,5,4.1],[193,139,8,12,5.1],[190,64,5,8,2.8],
  [139,26,8,6,3.4],[140,67,7,3,2.6],[177,21,6,6,3.4],[170,78,6,6,2.9],
  [131,81,6,12,4.4],[96,74,6,9,3.2],[122,-69,5,13,2.9],[153,-14,7,8,4.1],
  [191,-40,4,16,3.6],[181,-89,7,7,4.2],[269,74,8,21,5.1],[253,30,7,8,3.4],
  [264,142,8,16,3.8],[235,137,6,11,3.3],[236,72,8,8,4.2],[301,51,9,16,4.6],
  [296,101,6,12,3.6],[328,-52,8,17,4.2],[299,-53,8,25,4.6],[282,-91,9,13,3.5],
  [242,-27,9,21,3.6],[262,-14,10,7,3.5],[215,-84,5,17,3.4],[324,-88,11,5,3.4],
  [90,-113,8,7,3.9],[106,-77,5,7,3.6],[255,117,6,11,4.1],[303,0,13,5,3.6]
]
export const gardenTrees=[...orchard.map(([u,n])=>({at:pt(u,n),scale:.671+.226*r(),height:.541+.212*r()})),
  ...[[82,120],[84,148],[98,138],[105,128],[105,158],[131,142],[137,136],[147,127],[141,152],[133,121],
    [151,148],[185,139],[185,128],[195,107],[181,153],[201,146],[230,160],[237,163],[244,154],[245,171],
    [87,161],[58,164],[62,157],[88,182],[223,243],[269,211],[262,236],[262,226],[266,249],[145,236],
    [126,233],[253,111],[240,121],[216,148],[226,148],[234,78],[247,4],[166,79],[184,26],[135,26],
    [98,81],[131,116],[188,98],[232,88],[290,121],[317,25],[275,153],[251,160],[186,171]]
    .map(([u,n])=>({at:pt(u,n),scale:1.438+r()*.951,height:1.161+r()*.997}))]

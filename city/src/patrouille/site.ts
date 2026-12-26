import {along,dist,type P,random} from '../geometry'
import {court,patrol} from '../kastellet/banks'
import {pt} from '../rosenborg/site'
import type {Grove} from '../rosenborg/walks'

// The local n axis looks out across the ditch. The sentry walk is at
// n=0, below a narrow bank carrying the timber beds and their guns.
export const curtains=patrol.slice(1).map((b,i)=>({
  f:along(patrol[i],b),length:dist(patrol[i],b)
}))

export const crossing=(...ps:P[])=>ps.map(p=>court(...p))
export const queenRails=[
  crossing([-59.86,-170.38],[-59.86,-187.818],[-26.62,-187.818],[-26.62,-180.276]),
  crossing([-59.86,-165.842],[-59.86,-162.416],[-26.62,-162.416],[-26.62,-171.644]),
]
export const countRails=[
  crossing([151.773,-103.981],[159.271,-103.981],[159.271,-101.981],[166.693,-101.981]),
  crossing([171.848,-101.981],[182.37,-101.981],[182.37,-104.138],[190.341,-104.138]),
  crossing([148.533,-105.616],[148.533,-123.117],[155.63,-123.117]),
  crossing([161.254,-127.981],[188.639,-127.981],[189.895,-111.081]),
]
export const bower=along(pt(85.234,-137.441),pt(84.096,-128.95))
export const watchTrees:Grove[]=[]
const r=random(317880)
for(const [x,n,size] of [
  [-56,-176,1.14],[-49,-186,.927],[-37,-192,.709],[-62,-158,.834],[-69,-179,1.134],
  [-35,-117,.761],[-22,-159,.948],[-7,-170,.714],[-5,-190,.824],
  [126,-89,.819],[151,-82,.913],[156,-97,.786],[144,-118,.742],
  [161,-128,1.024],[174,-132,.84],[193,-104,.861],[184,-92,1.13],
  [138,-43,.878],[116,-25,.779],[112,37,.834],[32,-94,.73],[-121,-46,.871],
  [-147,-26,.935],[-72,144,.709],[-71,167,.781],[-49,145,.868],
  [142,107,.871],[162,134,.94],[155,95,.879],[136,124,.742],[126,78,.778],
]){
  const scale=size*(.916+.182*r())
  watchTrees.push({at:court(x,n),height:scale*(.917+.147*r()),scale})
}

// Downsample the completed ground paint once. All near-field stems then
// use the same path edges and strips of paving as the citadel shader.
let surface:CanvasRenderingContext2D|undefined,wear:Uint8Array|undefined
export function trackFree(x:number,z:number){
  if(surface){
    const data=surface.getImageData(0,0,1024,1024).data
    wear=new Uint8Array(1024*1024)
    for(let i=0;i<wear.length;i++)wear[i]=Math.max(data[4*i],data[4*i+1])
    surface=undefined
  }
  return !wear||wear[Math.floor((x-640)*1.8)+1024*Math.floor((z+1890)*1.8)]<70
}

export function citadelTracks(g:CanvasRenderingContext2D){
  surface=g
  g.save()
  function paths(points:P[],w:number,dirt='#bc002c'){
    g.beginPath()
    for(const p of points)g.lineTo(...p)
    for(const [k,tone] of [[1.663,'#2c0031'],[1.283,'#690051'],[1,dirt]] as const){
      g.strokeStyle=tone
      g.lineWidth=w*k
      g.stroke()
    }
  }
  const lane=(w:number,...points:P[])=>paths(points.map(p=>court(...p)),w)
  lane(4.02,[-14,-119],[-17,-148],[-22,-167],[-23,-176],[-29,-176])
  lane(2.216,[-22,-166],[-35,-166],[-50,-167],[-54,-175],[-52,-185],[-32,-185],[-23,-176])
  lane(2.76,[-41,-102],[-55,-124],[-53,-151],[-50,-167])
  lane(1.6,[-51,-184],[-61,-191],[-65,-204])
  lane(3.127,[-25,-176],[-14,-181],[-4,-183],[5,-186])
  lane(3.57,[111,-82],[135,-88],[155,-99],[169,-103],[169,-110])
  lane(2.622,[161,-101],[153,-107],[153,-117],[163,-125],[180,-125],[186,-120],[186,-108],[174,-103])
  lane(3.33,[144,-144],[151,-128],[153,-117])
  lane(2.153,[184,-107],[191,-98],[211,-94])
  lane(1.93,[181,-124],[201,-131],[221,-134])
  lane(2.18,[127,66],[140,88],[153,110],[158,133],[161,155])
  lane(1.746,[136,145],[152,134],[168,118],[176,110])
  lane(2.74,[-41,124],[-61,142],[-63,164],[-61,182],[-69,208])
  lane(1.93,[-84,124],[-62,140],[-21,152])
  lane(2.156,[108,-79],[116,-43],[116,-17],[115,2],[121,17],[133,25])
  for(const [x,n,w]of [[-26,-176,6.8],[-46,-166,3.8],[168,-104,6.4],[151,-109,4.7],[137,112,3.7]]){
    paths([court(x-2,n),court(x+2,n+.35)],w,'#aa0050')
  }
  // Darker, uneven soil gathers along the foot of the bank.
  const rng=random(129413)
  g.globalCompositeOperation='lighter'
  for(const {f,length} of curtains){
    for(let x=1;x<length;x+=2.2+5.312*rng()){
      const n=rng()<.72?9+6.78*rng():-7.5-6.43*rng()
      const a=f.point(x,n),radius=2.5+4.137*rng()
      const patch=g.createRadialGradient(...a,.053,...a,radius)
      patch.addColorStop(0,rng()<.62?'#2600a8':'#07007e')
      patch.addColorStop(1,'#000000')
      g.fillStyle=patch
      g.fillRect(a[0]-radius,a[1]-radius,radius*2,radius*2)
    }
  }
  g.restore()
}

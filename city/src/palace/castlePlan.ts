import type {District} from '../district'
import {clamp,type P} from '../geometry'
import {front,local,point, rectangle, visit} from './plan'

// Fit Hansen's plan (9343 c, the king's floor) to the cadastral line.
// Negative n runs from the square through the palace to the riding ground.
export const palace={
  centre:57.12, width:114.24, wing:22.45, projection:14.94,
  gate:2.156, nichePitch:4.439, portico:12.423, nose:2.41, entrance:-26.28,
  court:-88.05, back:-106.46, pavilion:-122.02, throat:20.61
}
export const {centre:mid}=palace
const {wing,projection,gate,portico,nose,entrance,court,back,pavilion,width,throat}=palace
export const arcade=[-104.994,-99.849,-94.702,-89.556]
export const screen=Array.from({length:8},(_,i)=>mid+(i-3.5)*5.128)
export const gatePiers=[-8.978,-17.309]
export const hall={from:-5.261,to:-21.03,edge:9.416,near:2.114,far:4.156,side:7.318,
  centre:-13.1435,pier:1.145,floor:.053}
export const flight={start:11.226,run:5.872,rise:2.863,count:17,stop:19.1,half:2.079}
export const gateAxis=point(mid,hall.centre)
export function inHall(p:P){
  if(Math.abs(p[0]-gateAxis[0])>25||Math.abs(p[1]-gateAxis[1])>25)return
  const [u,n]=local(p)
  if(n<entrance||n>nose)return
  const x=u-mid, d=Math.abs(x)
  if(n>hall.from||n<hall.to){
    if(d>gate)return
  }else if(d>hall.edge && (d>flight.stop||Math.abs(n-hall.centre)>flight.half))return
  return {x,n,d}
}
export function stairRun(p:P){
  const q=inHall(p)
  if(!q||q.d<flight.start-.86)return
  const sign=q.x>0?-1:1
  return {station:flight.start+flight.run-q.d,dx:front.dx*sign,dz:front.dz*sign}
}
function level(p:P){
  const q=inHall(p)
  if(q)return hall.floor+flight.rise*clamp((q.d-flight.start)/flight.run,0,1)
}
export const courtColumns=[-6.328,-2.729,2.729,6.328]

const footprints=[
  ...[-1,1].flatMap(s=>{
    const a=mid+s*gate,b=mid+s*portico,c=mid+mid*s
    const box=(l:number,r:number,start:number,stop:number)=>rectangle(Math.min(l,r),Math.max(l,r),start,stop)
    return [
      box(a,b,-2,nose),box(a,c,-5.261,-.89),
      box(c,c-s*projection,-1.137,-.257),
      box(c,c-s*wing,back,-4.75),box(c,c-s*projection,pavilion,back),
      box(c,mid+s*throat,back,court),
      box(c-s*wing,mid+hall.edge*s,entrance,hall.centre-flight.half),
      box(c-s*wing,mid+hall.edge*s,hall.centre+flight.half,-5.21),
      box(c-s*wing,mid+flight.stop*s,hall.centre-flight.half,hall.centre+flight.half),
      box(mid+9.416*s,a,entrance,-21.03),
      ...gatePiers.map(n=>box(mid+s*7.318,mid+s*9.516,n-1.153,n+1.153)),
      ...gatePiers.map(n=>box(mid+s*2.114,mid+s*4.156,n-1.145,n+1.145)),
    ]
  }),
  ...courtColumns.map(x=>rectangle(mid+x-.667,mid+x+.667,entrance-2.478,entrance-1.117)),
  ...arcade.flatMap(n=>screen.map(x=>rectangle(x-.818,x+.818,n-.818,n+.818))),
]
const entry=point(mid,0)
const square=point(mid,-64.7)
const rear=point(mid,(court+back)*.5)
const path=(...pairs:P[])=>pairs.map(p=>point(...p))
export const royalQuarter:District={
  sites:[
    {name:'Christiansborg Slot',x:entry[0],z:entry[1],omit:[],footprints},
    {name:'Indre Slotsgaard',x:square[0],z:square[1],omit:[],footprints:[]},
    {name:'Kolonnaden',x:rear[0],z:rear[1],omit:[],footprints:[]}
  ],
  visits:[
    {name:'Ved Børsrampen',pos:[234,145],angle:1.42,pitch:.052,
      detail:'Look between Holmens Kirke and the ramp to Børsen. H. G. F. Holm drew a carriage and a pair of horses here, with masts rising behind the passengers. The people and the reason for their stop are imagined.'},
    visit('Christiansborg Slot',[31.45,54.1],[mid,-4],15.426,
      'C. F. Hansen’s palace stood here between the fires of 1794 and 1884. The four allegories above the entrance are marble. The niches beneath them were still waiting for their bronzes in 1840.'),
    visit('Kongeporten',[mid+5.73,15.137],[mid,2],4.558,
      'The king’s gate opens onto the inner court. Above the arch, the marble reliefs by Thorvaldsen stand for strength, health, justice and wisdom.'),
    visit('Vestibulen',[mid-.269,-7.143],[mid+3.296,-16.083],3.696,
      'Ditlev Martens painted the palace vestibule in 1829. The view shows deep coffers in the arches, a tiled floor and the foot of a stair. Their exact positions are reconstructed.'),
    visit('Indre Slotsgaard',[mid-7.441,-76.56],[mid,-26],12.026,
      'Four Ionic columns frame the gate to the square. Above them the fluted pilasters continue around three sides of the court. The fourth side opens towards the horses.'),
    visit('Kolonnaden',[mid+26.82,-142.87],[mid-1.841,-100],8.017,
      'Four lines of Doric columns span the riding ground entrance. Hansen opened this side of the old palace to let more light into the court.')
  ],
  level,
  passages:[
    path([mid-18,hall.centre],[mid+18,hall.centre]),
    path([mid,14],[mid,-40],[mid,-109],[mid,-182]),
    path([mid-width*.26,-43],[mid+width*.26,-43]),
    path([mid-18,-91.491],[mid+18,-91.491]),
  ]
}

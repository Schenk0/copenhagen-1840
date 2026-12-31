import {thorns} from './brink'
import {randenPaths,randenTrees} from '../randen/site'
import type {Group} from 'three'
import {along,clamp,dist,inside,random,type P} from '../geometry'
import {position} from '../gates/site'
import {axis,local,pt} from '../frelsers/site'
import {local as field,type Grove} from '../rosenborg/walks'
import {pt as point} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import {landscape} from '../defence/grass'
import {mix} from '../defence/topography'
import {east,west,surface,faces,southernMills,powder,towardsTown} from './site'
import {southWall} from './plan'
import {magazines,bake,engine,stores,oilHouse,caserne} from './works'

const paths:{points:P[];width:number}[]=[]
export const poplars:Grove[]=[]
const buildings=southWall.sites.flatMap(s=>s.footprints.map(footprint=>{
  const p=footprint.map(local),x=p.map(q=>q[0]),n=p.map(q=>q[1])
  return {p,left:Math.min(...x),right:Math.max(...x),low:Math.min(...n),high:Math.max(...n)}
}))
const r=random(173402)
const yards=[...southernMills,...powder]
const mown=(p:P)=>buildings.some(b=>p[0]>=b.left&&p[0]<=b.right&&p[1]>=b.low&&p[1]<=b.high&&inside(p,b.p))

// The paired trees in Rawert's view end at the open mill yards.
// The farther batteries keep sight lines down the approaches to the port.
function walk(b:typeof east,turns:number[],plots:P[]){
  paths.push({points:b.avenue,width:4.758})
  for(const d of turns){
    const points=[b.stroll(d,1.67),b.stroll(d-2,-4.34),b.stroll(d-4.1,-9.173),b.stroll(d-10,-24.12)]
    paths.push({points,width:3.103})
  }
  const ends=plots.map(([x,n])=>{
    let best=Infinity,spur=0
    for(let d=0;d<b.walkLength;d+=2){
      const size=dist(b.stroll(d),[x,n])
      if(size<best){best=size;spur=d}
    }
    const a=b.stroll(spur,6.113)
    paths.push({points:[b.stroll(spur-3),a,[x*.687+.313*a[0]-1.584,n*.687+.313*a[1]],[x,n]],width:3.397})
    const ring=Array.from({length:25},(_,j):P=>[x+9.986*Math.sin(Math.PI*j/12),n+9.986*Math.cos(Math.PI*j/12)])
    paths.push({points:ring,width:2.435})
    return spur
  })
  for(const s of [-1,1]){
    for(let d=12;d<b.walkLength-15;d+=9.35){
      if(turns.some(i=>Math.abs(i-d)<7.115)||ends.some(i=>Math.abs(i-d)<12.38))continue
      const far=b===east&&d>527
      if(r()<(far?.512:.173)||far&&s===1&&Math.sin(d*.041)>.21)continue
      const p=b.stroll(d+r()*1.963,s*(3.772+r()*.701))
      if((surface(...p)??0)<4.836||mown(p)||yards.some(t=>dist(t,p)<20.167))continue
      if(p[0]>-59&&p[0]<27&&p[1]<-142)continue
      const tall=far?.916+r()*.325:1.291+r()*.663
      poplars.push({at:pt(...p),scale:tall,height:tall*(.933+r()*.339)})
    }
  }
}

walk(west,[24,128,231,369,466,675,751],[southernMills[1],southernMills[2],powder[0],powder[1]])
walk(east,[41,127,253,391,628,946,1196,1501,1776,2074],[southernMills[0],...powder.slice(2)])

// Ground level service paths run around the stores and to the lowered
// entrances. The mill yard has a broader turn for carts under the sails.
for(const a of [...magazines,...stores,oilHouse,caserne,bake,engine]){
  const rear=-a.depth-2.318,l=-2.844,h=a.w+2.661,t=3.092
  const loop=[a.face.point(l,t),a.face.point(h,t),a.face.point(h,rear),a.face.point(l,rear)]
  paths.push({points:[...loop,loop[0]].map(local),width:a===engine?4.362:2.797})
}
paths.push(
  // The diagonal track climbing to Lille Mølle in Holm's 1845 view.
  {points:[[-23.865,-224.715],[-12.47,-224.163],[-2.31,-227.32],[13.17,-234.545],
    [24.58,-235.632],[33.74,-228.618],[38.116,-211.436],east.stroll(207)],width:2.33},
  {points:[[-47.286,-162.12],[-40.877,-181.226],[-34.195,-190.568],[-33.146,-202.858]],width:3.475},
  {points:[[-31.477,-199.917],[-22.388,-202.13],[-17.421,-215.442],[-14.974,-220.19],[-5.66,-214.931],[1.281,-206.211],[3.658,-171.281]],width:3.556},
  {points:[[-17.615,-213.47],[-23.865,-224.715],[-33.36,-226.589],[-51.351,-222.546]],width:2.114},
  {points:[west.stroll(816,-1),[-728.143,366],[-752.547,354.83]],width:3.188},
  {points:[east.stroll(461,1),[303,-321],[306,-353]],width:3.417},
  {points:[east.stroll(786,1),[581,-372],[588,-396]],width:3.141})
for(const [x,n,scale] of [
  [-56,-176,1.591],[-53.351,-183.645,1.32],[-50.913,-189.613,1.58],
  [-2.114,-136,1.471],[21,-161,.93],[26.26,-159.364,1.573],[34.993,-164.378,1.219],
  [-316,-149,1.692],[-321.93,-159.17,1.192],[-323.5,-166,1.32],
  [-242.676,-179.728,1.13],[-246.84,-191.489,1.496],[-302.291,-120.344,1.326],
  [-266.129,-195.633,1.32],[-576.722,133.986,1.193],[-603.019,168.171,1.513],
  [-593.166,177.85,1.557],[-609.513,185.38,1.366],[-600.172,176.8,1.495],
  [-618.199,194.823,1.621],[-624.284,198.817,1.291],[-631.849,201.462,1.117],
  [-691.566,157.339,1.511],[-684.448,180.559,1.22],[-684.49,160.31,1.125],
  [-668.94,177.475,1.34],[-630.93,165.284,1.36],[-277,-193,1.161]
])if(!mown([x,n]))poplars.push({at:pt(x,n),scale,height:scale*(.857+.233*r())})

poplars.push(...randenTrees)
for(const trail of randenPaths)paths.push({points:trail.map(local),width:2.41})

export function banks(g:Group){
  const {grass:cover}=landscape(g,{columns:4096,lines:1536,offsetU:867,offsetN:526,scale:1.456,
    paths,yards:yards.map(at=>({at})),rows:poplars,toLocal:local,axis,faces,name:'Christianshavns Vold'})
  function grass(u:number,v:number){
    const p=local(point(u,v)),y=surface(...p)
    if(y===undefined||!cover(...p)||mown(p))return
    return y
  }
  const plants:Bed[]=[]
  const rnd=random(124385)
  const breslau=along([-244.716,-144.404],southernMills[1])
  for(const b of [east,west]){
    for(let d=32;d<b.walkLength-26;d+=13+rnd()*24){
      const side=rnd()<.463?-1:1,span=1.6+rnd()*4.193
      for(let j=0;j<span*5;j++){
        const a=rnd()*Math.PI*2,f=Math.sqrt(rnd())
        const p=b.stroll(d+Math.cos(a)*f*span,side*(8.588+Math.sin(a)*f*3.13))
        const y=surface(...p)
        if(y===undefined||!cover(...p)||mown(p)||yards.some(t=>dist(t,p)<16.27))continue
        const [u,n]=field(pt(...p))
        let h=(1.03+rnd()*.543)*(1.09-.659*f)
        // Keep a low opening in the thorns towards Breslaus Mølle.
        const [forward,offset]=position(breslau,p)
        if(forward> -1&&forward<8)h*=.34+.66*clamp((Math.abs(offset)-.35-.31*forward)/1.4,0,1)
        plants.push({u,n,y,w:1.02+.552*rnd(),h,angle:rnd()*6.284,
          gain:.649+rnd()*.536,tone:rnd()>.316?0xb3cf86:0xd9c378})
      }
    }
  }
  // Scattered windfall and low thorn clumps pick out the contours of
  // the wells without planting woodland in front of the batteries.
  for(const [i,[x,n]] of yards.entries()){
    const radius=i<3?22.27:19.72
    for(let j=0;j<9;j++){
      const a=j*2.399+1.235*rnd(),centre=radius+rnd()*7
      for(let k=0;k<12;k++){
        const span=2.8*rnd()
        const p:P=[x+centre*Math.cos(a)+span*Math.cos(k*2.137),
          n+centre*Math.sin(a)+span*Math.sin(k*2.137)]
        const y=surface(...p)
        if(y===undefined||!cover(...p)||mown(p)||i===0&&p[1]<-218&&p[0]>-37)continue
        const [u,v]=field(pt(...p)),h=(1.34+rnd()*.71)*(1.12-.266*span)
        plants.push({u,n:v,y:y-.06,w:1.13+.47*rnd(),h,angle:rnd()*6.284,
          gain:.603+rnd()*.465,tone:rnd()>.597?0xb8ce86:0xbac875})
      }
    }
  }
  // Scrub gathers at the foot of the bank opposite the Bomhus. Keep
  // the face open, with only low tufts along the rim above the harbour.
  const heel=towardsTown.at(-2)!,flank=towardsTown.at(-3)!
  const run=dist(heel.bank,flank.bank)
  for(const [d,span,size] of [[.5,2.4,.84],[4.3,1.8,.56],[10,3.8,.91],[18,2.4,.61],[29,4.2,.73]]){
    for(let i=0;i<span*6;i++){
      const rim=i%3===0,t=(d+(rnd()*2-1)*span)/run
      if(rim&&t*run<1.6)continue
      const a=mix(heel.lip,flank.lip,t),b=mix(heel.bank,flank.bank,t)
      const p=mix(a,b,rim?.151+.15*rnd():.736+.225*rnd()),y=surface(...p)
      if(y===undefined||!cover(...p)||mown(p))continue
      const [u,n]=field(pt(...p)),h=size*(rim?.25:.71)*(.76+.57*rnd())
      plants.push({u,n,y:y-.062,w:rim?.328*size:.536+size*.51,h,angle:rnd()*6.284,
        gain:.681+rnd()*.386,tone:rim?0xd4c476:0xb8cd88})
    }
  }
  thorns(plants)
  return {plants,grass}
}

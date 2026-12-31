import {amagerRoad,sowing} from '../christiansvold/islands'
import {yardMask} from '../rodhoppe/site'
import {blegdammeGround} from '../blegdamme/ground'
import {amagerbierGround} from '../amagerbier/ground'
import {blegedamGround} from '../blegedam/ground'
import {vestersoeGround} from '../vestersoe/ground'
import {ditch,northBank} from '../frederik77/north'
import {storkeneGround} from '../storkene/meadow'
import {kalvebodstiGround} from '../kalvebodsti/ground'
import {sundstiGround} from '../sundsti/ground'
import {peblingeGround} from '../peblinge/ground'
import {farimagsGround} from '../farimags/ground'
import {strandvejGround} from '../strandvej/ground'
import {lakebankGround} from '../lakebank/ground'
import {pasturePaths} from '../enghave/ground'
import {stadsgravTrees,stadsgravTracks} from '../stadsgrav/site'
import {tendFaelled} from '../faelled/site'
import {extraPastures} from '../grazing/fields'
import {udenforGround} from '../udenfor/ground'
import {furrows} from './crops'
import {banks,bleachery,spinneys,tending} from './tending'
import {grassland} from './grain'
import {roundel} from '../vestre/site'
import * as T from 'three'
import {along,dist,random,type P} from '../geometry'
import {flats} from '../udkant78/flats'
import {yardSoil} from '../fladen/soil'
import {pt} from '../rosenborg/site'
import {local} from '../rosenborg/walks'
import type {Bed} from '../rosenborg/thicket'
import {grid,pastures,plots,drives,roads,paths,elevation,grade,countryTrees} from './site'
import {relief} from './relief'
import {walks} from '../walks'
import {nearest} from '../world'

const x0=1576,z0=2320,columns=4096,lines=3776
const reserved=plots.concat(pastures)
const openField=([x,z]:P)=>!bleachery([x,z])&&!reserved.some(([u,v,r])=>(x-u)**2+(z-v)**2<(r+2)**2)

// A single sheet in metres. Country paths share the park material, with
// a pair of softer wheel marks inside a beaten carriageway.
export function country(parent:T.Group){
  const sheet=document.createElement('canvas')
  sheet.width=columns
  sheet.height=lines
  const g=sheet.getContext('2d',{willReadFrequently:true})!
  g.fillStyle='#ff0000'
  g.fillRect(0,0,columns,lines)
  g.setTransform(1,0,0,1,x0,z0)
  g.lineJoin=g.lineCap='round'
  g.fillStyle='#000000'
  g.beginPath()
  for(const [a,...rest] of grid.shore){
    g.moveTo(...a)
    for(const p of rest)g.lineTo(...p)
    g.closePath()
  }
  g.fill()
  // Keep the earlier planting sequence outside Norges Ravelin. Cut
  // the ditch out of the planting mask only after the common is sown.
  ditch(g,'#000000')
  sowing(g)
  function line(points:P[],width:number,tone:string){
    g.beginPath()
    for(const a of points)g.lineTo(...a)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  const seed=random(19338)
  for(const route of paths){
    line(route,4.87,'#300021')
    line(route,2.77,'#73001e')
    line(route,1.332+seed()*.737,'#d10011')
  }
  for(const {route,width,sides} of roads){
    line(route,width+4.476,'#450033')
    line(route,width+2.291,'#97002f')
    line(route,width,'#d9000b')
    for(let j=1;j<route.length;j++){
      const a=route[j-1],b=route[j],l=dist(a,b),f=along(a,b)
      for(const side of sides)for(const rut of [-.79,.79]){
        const marks:P[]=[]
        for(let k=0;k<=Math.ceil(l/4);k++){
          const x=l*k/Math.ceil(l/4)
          marks.push(f.point(x,side*width*.226+rut+.146*Math.sin(x*.167)+seed()*.083))
        }
        line(marks,.862,'#fd007c')
      }
    }
  }
  roundel(g)
  yardMask(g)
  tending(g)
  furrows(g)
  const margin=new Uint8Array(columns*lines)
  function read(){
    for(let j=0;j<lines;j+=192){
      const section=g.getImageData(0,j,columns,Math.min(192,lines-j)).data
      for(let k=0;k<section.length;k+=4)margin[j*columns+k/4]=section[k]
    }
  }
  read()
  function wearAt(x:number,z:number){
    const u=Math.floor(x+x0),v=Math.floor(z+z0)
    return u>0&&u<columns&&v>0&&v<lines?margin[v*columns+u]:255
  }
  const grassAt=(x:number,z:number)=>wearAt(x,z)<60
  const plants:Bed[]=[]
  const occupied=new Set<number>()
  function tree(at:P,factor:number,tall=false,placed=false){
    const [x,z]=at
    if(!grassAt(x,z)||!placed&&!openField(at))return
    const code=Math.floor(x/4)+Math.floor(z/4)*2048
    if(occupied.has(code))return
    occupied.add(code)
    const scale=factor*(.768+seed()*.456)
    countryTrees.push({at,scale,height:scale*(tall?1.196+.31*seed():.824+.224*seed())})
  }
  function bush([x,z]:P,size:number,placed=false){
    if(!grassAt(x,z)||!placed&&!openField([x,z]))return
    const [u,n]=local([x,z])
    plants.push({u,n,y:grade+elevation(x,z),w:size*(.73+.392*seed()),h:size*(.382+.418*seed()),
      angle:seed()*6.284,gain:.726+.412*seed(),tone:seed()>.31?0xcbd49a:0xbdb777})
  }
  function planting(points:P[],interval:number,offset:number,style:'hedge'|'road'|'shore'|'break'){
    for(let j=1;j<points.length;j++){
      const a=points[j-1],b=points[j],l=dist(a,b),f=along(a,b)
      const spacing=l/Math.max(1,Math.ceil(l/interval))
      for(let s=spacing*.5;s<l;s+=spacing){
        const x=s+(seed()-.5)*spacing*.344
        const n=offset+(seed()-.5)*(style==='road'?1.1:style==='hedge'?.65:9.51)
        const at=f.point(x,n)
        if(style==='hedge'){
          if(seed()<.914)bush(at,.89+seed()*.45)
        }else if(style==='road'){
          if(seed()<.934)tree(at,1.194+seed()*.617,true)
          if(seed()<.31)bush(f.point(x+1.31,n+Math.sign(offset)*1.21),1.46)
        }else{
          if(seed()<.71)tree(at,.961+seed()*1.173,style==='shore')
          if(style==='shore'&&seed()<.42){
            const s=.68+seed()
            for(let k=0;k<4;k++)bush(f.point(x+k*1.387,n+(seed()-.5)*2),s)
          }
        }
      }
    }
  }
  for(const [i,row] of drives.entries())for(const s of [-1,1]){
    if(i===4)continue
    planting(row,11.64,s*(i===5?6.114:8.497),'road')
  }
  for(const [i,n] of [[0,13],[3,-7],[5,-14],[12,11],[19,-13],[22,-11],[23,11],[28,9],[31,8],[33,-8]])
    planting(paths[i],14.911,n,'shore')
  for(const i of [6,7,9,13,16,24,29,30,32,34])planting(paths[i],2.332,3.682,'hedge')
  for(const edge of [
    [[-1618,777],[-1477,646],[-1483,194],[-1451,-194],[-1454,-1013],[-1489,-1369],[-1494,-2092]],
    [[-1201,-2069],[-732,-2079],[-407,-2146],[-11,-2233],[472,-2110],[759,-2165],[1087,-2048]],
    [[890,1171],[1378,1101],[1629,1261],[2081,1128],[2256,858],[2310,406]]
  ] as P[][])for(const d of [-43,-24,-8,6,21,49,82])planting(edge,10.03,d,'break')

  // Concentrate cover along drains, hedges and banks. Keep clear sight
  // lines across each open meadow and at the ends of the bridge decks.
  for(let i=0;i<513;i++){
    const x=seed()*3611-1222,z=seed()*3290-2111
    if(!grassAt(x,z))continue
    const scale=.815+seed()*.633
    for(let k=0;k<5;k++){
      const p:P=[x+(seed()-.5)*24,z+(seed()-.5)*17]
      if(k<2)tree(p,1.286*scale)
      bush(p,scale)
      if(seed()>.44)bush([p[0]+1.547,p[1]+.782],scale*.776)
    }
  }
  banks(tree,bush)
  spinneys(tree,bush)

  // Some walks cross grass without a marked path. Keep a shoulder's
  // width beyond the tree trunks even if a new road changes the seed
  // sequence. Leave deliberately planted avenues and garden trees alone.
  for(const {path} of walks){
    const xs=path.map(p=>p[0]),zs=path.map(p=>p[1])
    const x0=Math.min(...xs)-1,x1=Math.max(...xs)+1
    const z0=Math.min(...zs)-1,z1=Math.max(...zs)+1
    for(let i=countryTrees.length-1;i>=0;i--){
      const p=countryTrees[i].at
      if(p[0]<x0||p[0]>x1||p[1]<z0||p[1]>z1)continue
      if(path.some((a,j)=>j>0&&dist(p,nearest(p,path[j-1],a))<1))countryTrees.splice(i,1)
    }
  }

  // Add new clearings after planting so a gate or trail in one suburb
  // cannot change the random sequence and plant trees in another.
  tendFaelled(g,countryTrees,plants)
  udenforGround(g,countryTrees,plants)
  stadsgravTracks(g,plants)
  pasturePaths(g,countryTrees,plants)
  strandvejGround(g,countryTrees,plants)
  lakebankGround(g,countryTrees,plants)
  farimagsGround(g,countryTrees,plants)
  peblingeGround(g,plants)
  sundstiGround(g,countryTrees,plants)
  kalvebodstiGround(g,countryTrees,plants)
  vestersoeGround(g,countryTrees,plants)
  blegedamGround(g,countryTrees,plants)
  blegdammeGround(g,countryTrees,plants)
  amagerbierGround(g,countryTrees,plants)
  storkeneGround(g,countryTrees,plants)
  amagerRoad(g,countryTrees,plants)
  northBank(g,countryTrees,plants)
  read()
  function pasture([x,z]:P){
    return extraPastures.some(([u,v,r])=>(x-u)**2+(z-v)**2<(r+2)**2)
  }
  for(let i=countryTrees.length-1;i>=0;i--){
    const p=countryTrees[i].at
    if(pasture(p))countryTrees.splice(i,1)
  }
  for(let i=plants.length-1;i>=0;i--){
    const b=plants[i]
    if(pasture(pt(b.u,b.n)))plants.splice(i,1)
  }
  countryTrees.push(...stadsgravTrees)
  g.globalCompositeOperation='lighter'
  for(const {at:[x,z],scale} of countryTrees){
    const shadow=g.createRadialGradient(x,z,.238,x,z,scale*2.824)
    shadow.addColorStop(0,'#1d00d1')
    shadow.addColorStop(1,'#000000')
    g.fillStyle=shadow
    g.fillRect(x-9,z-9,18,18)
  }
  flats(g,parent,countryTrees)
  const texture=new T.CanvasTexture(sheet)
  texture.flipY=false
  texture.anisotropy=4
  relief(parent,yardSoil(texture,x0,z0,columns,lines))
  function grass(u:number,n:number){
    const [x,z]=pt(u,n)
    if(grassAt(x,z))return grade+elevation(x,z)
  }
  // Between grazing and beaten earth, leave only tufts of short turf.
  // This includes the edge of the camp but stops at its tent pitches.
  grass.fringe=(u:number,n:number)=>{
    const [x,z]=pt(u,n)
    const pressure=wearAt(x,z)
    if(pressure<117)return {y:grade+elevation(x,z),length:.13+.0063*(117-pressure)}
  }
  function field([x,z]:P){
    if(x> -492&&z> -1130&&x<1017&&z<610&&(x>0||z> -779))return
    for(const dx of [-13,0,13])for(const dz of [-13,0,13]){
      if(wearAt(x+dx,z+dz)<117)return grass
    }
  }
  return {field,plants,wearAt,update:grassland(parent,grassAt)}
}

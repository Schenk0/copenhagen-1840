import * as T from 'three'
import {dist,inside,random,type P} from '../../geometry'
import {loadModel} from '../../models'
import {grassHeads} from '../../rosenborg/grass'
import {local as park} from '../../rosenborg/walks'
import {foliage,plant,Row} from '../../rosenborg/plants'
import blades from '../../../assets/rosenborg/grass_medium_01.webp'
import leaves from '../../../assets/rosenborg/shrub_02.webp'
import box from '../../../assets/rosenborg/hedgerow0.webp'
import broad from '../../../assets/rosenborg/hedgerow1.webp'
import plants from '../../../assets/nyhavn/botany.glb'
import fern from '../../../assets/nyhavn/fern_02.webp'
import daisy from '../../../assets/nyhavn/flower_gazania.webp'
import ursinia from '../../../assets/nyhavn/flower_ursinia.webp'
import myrtle from '../../../assets/nyhavn/periwinkle_plant.webp'
import sideA from '../../../assets/nyhavn/border0.webp'
import sideB from '../../../assets/nyhavn/border1.webp'
import {at,local,botanicalTrees,botanical} from './plan'
import {beds} from './paths'

const stems=new Map<string,T.BufferGeometry>()

export async function collectBorder(){
  const gltf=await loadModel(plants)
  gltf.updateMatrixWorld()
  gltf.traverse(obj=>{
    if(obj instanceof T.Mesh){
      stems.set(obj.name,obj.geometry.applyMatrix4(obj.matrixWorld))
    }
  })
}

type Grass=(u:number,d:number)=>boolean
type Root={x:number;d:number;point:P;w:number;h:number;kind:number;turn:number;tone:number;gain:number}

function patches(grass:Grass){
  const rnd=random(18420610)
  const yieldAt=(x:number,d:number)=>grass(x,d)&&
    !botanical.sites[0].footprints.some(p=>inside(at(x,d),p))
  const clumps:Root[]=[]
  function sow(x:number,d:number,w:number,h:number,kind:number,tone:number){
    clumps.push({x,d,point:park(at(x,d)),w,h,kind,tone,turn:6.283*rnd(),gain:.948+.581*rnd()})
  }
  // Old fruit trees, shrubs and long drifts of shorter plants. Keep
  // openings at the steps, the two gates and the axis of the library.
  function group(u:number,v:number,a:number,b:number,height:number,kind=-1){
    const woody=kind<0
    const n=Math.ceil(a*b*(woody?1.126:5.413))
    for(let i=0;i<n;i++){
      const angle=rnd()*Math.PI*2,r=Math.sqrt(rnd())
      const x=u+Math.cos(angle)*r*a,d=v+Math.sin(angle)*r*b
      if(!yieldAt(x,d))continue
      const w=woody?.829+rnd()*.712:.633+rnd()*.588
      const h=height*(1.34-.609*r)*(.72+.549*rnd())
      const tint=woody?(rnd()<.59?0x9dbc72:0xc2cb84):(rnd()<.327?0xf9e4b7:0xf6fcda)
      sow(x,d,w,h,kind,tint)
      if(kind===3)sow(x,d,w*.993,h*.819,0,0xccde8f)
    }
  }
  for(const [x,d,a,b,h]of [
    [30,68,4.4,6.6,1.314],[33,77,6.8,5.3,1.678],[41,76,5.6,3.8,.938],
    [46,67,5.631,3.924,1.455],[53,63,3.816,1.719,.973],[56,75,5,4,.816],
    [67,72,3.944,3.138,.551],[78,70,3.61,4.75,.812],[87,75,5.3,4,.959],
    [88,64,5.371,3.11,.617],[101.8,66,2.4,4,.816],[101.72,83,3.242,5.341,1.162],
    [31,96,4.1,2.441,1.188],[36,102.4,7.614,5.632,1.579],[44.81,98.71,7.62,5.313,1.188],
    [45.399,109.41,6.827,4.9,1.641],[56.63,113.22,7.155,3.361,.921],
    [54.831,99.01,5.993,3.637,.735],[58,105,4.644,6.227,.821],
    [83.43,98.11,7.674,4.483,.984],[85.84,107.11,5.98,7.661,1.064],
    [77.813,111.614,5.317,4.117,.681],[77.621,121.415,6.127,3.339,.773],
    [35.316,119.633,3.93,2.371,.962],[55.7,140.112,6.24,5.719,1.208],
    [62.912,147.2,5.248,4.121,1.388],[76.481,146.63,5.714,3.41,1.487],
    [85.447,137.547,4.67,4.683,1.173],[129.367,92.4,15.77,2.886,.893],
    [156.447,91.717,8.243,2.611,.753],[179,92.813,9.78,1.364,.674],
    [202.337,94.041,8,2.512,.947],[206.131,121.825,5.776,6.908,1.411],
    [200.97,113.014,4.844,4.12,.966],[213.11,139.338,6.141,5.33,1.221],
    [196.363,155.112,11.21,4.414,1.718],[172.1,158.117,17,3.634,.748],
    [159.672,141.733,3.817,6.863,.89],[183.228,146.103,4.387,4.152,.97],
    [119.226,138.655,4.155,3.864,.668],
    [81.676,86.832,9.25,3.558,.924],[95.773,84.43,5.031,4.178,1.332]
  ])group(x,d,a,b,h)
  for(const p of botanicalTrees){
    const [x,d]=local(p.at)
    group(x,d,2.63,2.38,.938,0)
    if(rnd()<.42)group(x+2.03,d,.97,2.933,.995,3)
  }
  for(const [x,d,a,b,h,kind]of [
    [28,64,1.7,2.8,1.34,1],[38,65,4.84,2.8,.761,3],[48,75,2.86,3.8,1.062,2],
    [51.83,65.3,2.391,1.442,1.047,0],[64.931,63.937,2.31,1.361,1.973,2],
    [66.172,77.118,2.091,1.93,1.324,3],[72.513,68.063,1.013,3.544,.863,1],
    [83.547,62.871,6.43,1.34,.73,3],[95.628,71.231,1.633,5.73,1.388,0],
    [93.869,73.122,1.42,3.95,.889,2],[77.341,77.152,2.674,1.934,1.582,1],
    [103.711,76.241,1.532,1.157,1.423,2],[29.481,94.875,3.31,1.592,.861,3],
    [47.11,94.377,4.644,1.585,1.734,1],[56.761,95.427,4.663,2.012,.924,3],
    [62,102.716,1.387,4.983,1.113,0],[74.653,95.918,3.041,2.713,1.382,2],
    [76.416,100.621,1.47,3.942,1.271,0],[73.15,107.733,2.486,2.068,1.273,3],
    [66.431,108.81,3.63,2.522,.796,0],[79.429,104.215,4.313,2.645,1.542,1],
    [89.562,94.712,6.673,2.967,1.633,3],[81.194,118.488,2.963,6,1.373,1],
    [92.011,116.812,1.923,5.118,.93,0],[52.174,132.783,3.333,1.677,.853,3],
    [144.766,154.923,6,2.1,1.551,0],[170,145,3.43,3.821,1.414,3],
    [210.673,113.611,3.44,4.322,1.723,0],
    [72.479,85.844,4.532,3.44,1.244,3],[82.981,89.116,5.028,1.454,.911,2]
  ])group(x,d,a,b,h,kind)

  for(const [x,r,d,b]of beds){
    for(let q=x+.426;q<r;q+=2.031){
      const size=.788+.282*rnd(),kind=Math.floor(4*rnd())
      const growth=.812+rnd()*.638
      for(let v=d+.402;v<b-.113;v+=.446+.242*rnd()){
        const z=kind===0?0xc0c787:kind===3?0xffefd4:0xd9ddb2
        for(let i=0;i<2;i++){
          sow(q+i*.727+rnd()*.164,v+rnd()*.2,size,.557+growth*rnd(),kind,z)
          if(kind===3)sow(q+i*.714,v+rnd()*.2,size,.933*growth,0,0xdbecb3)
        }
      }
    }
  }
  return clumps
}

function spray(i:number){
  const geo=new T.PlaneGeometry(1.18,1.18)
  geo.translate(0,.372,0)
  const uv=geo.getAttribute('uv')
  for(let j=0;j<uv.count;j++)uv.setXY(j,(uv.getX(j)+(i%2))*.5,(uv.getY(j)+(i<2?1:0))*.5)
  return geo
}

export function border(parent:T.Group,grass:Grass){
  const clumps=patches(grass)
  const near:Root[]=[]

  const seed=grassHeads()
  const leavesNear=foliage(leaves,.371)
  const shortGrass=foliage(blades,.333)
  const steppe=new Row(parent,'Græsskråning',seed.geo,seed.material,1648,false)
  const stalks=['sward1','sward3','sward5'].map(k=>new Row(parent,'Græs',plant(k),shortGrass,92,false))
  const shrubs=['switch','willow'].map(k=>new Row(parent,'Buske',plant(k),leavesNear,14))
  const names=['fern_02','flower_ursinia','flower_gazania','periwinkle_plant']
  const maps=[fern,ursinia,daisy,myrtle]
  const cuttings=names.map((name,i)=>{
    const stem=stems.get(name)
    if(!stem)throw Error('Missing border plant '+name)
    return new Row(parent,name,stem,foliage(maps[i],.308),87)
  })
  const panel=new T.PlaneGeometry(2.472,2.472)
  panel.translate(0,.82,0)
  const woodland=[box,broad].map(src=>new Row(parent,'Krat',panel,foliage(src,.167,true),clumps.length))
  const sprites=[sideA,sideB].map(src=>{
    const shader=foliage(src,.164,true)
    return names.map((k,i)=>new Row(parent,k,spray(i),shader,clumps.length))
  })
  const rows=[steppe,...stalks,...shrubs,...cuttings,...woodland,...sprites.flat()]
  let last:P=[Infinity,Infinity]
  return (pos:P)=>{
    if(dist(last,pos)<.761)return
    last=[...pos]
    for(const row of rows)row.clear()
    const [u,v]=local(pos)
    if(u> -143&&u<380&&v> -114&&v<320){
      near.length=0
      const range=({x,d}:Root)=>(x-u)**2+(d-v)**2
      for(const root of clumps){
        const {point:[p,q],w,h,turn,kind,tone,gain}=root
        const r2=range(root)
        const large=kind<0
        if(r2>(large?53912:9237))continue
        const front=large?woodland[0]:sprites[0][kind]
        const side=large?woodland[1]:sprites[1][kind]
        const tint=large?gain:kind===0?gain*2.881:gain*1.98
        const base=large?.017:.028
        front.add(p,q,turn,w,h,tone,tint,base)
        side.add(p,q,turn+1.548,w,h,tone,tint,base)
        if(r2<48)near.push(root)
      }
      // The beds are denser than the budget for individual stems.
      // Keep the closest leaves in full relief whichever gate we enter.
      near.sort((a,b)=>range(a)-range(b))
      for(const root of near){
        const {point:[p,q],w,h,turn,kind,tone,gain}=root
        const reach=Math.min(1,(6.93-Math.sqrt(range(root)))*.573)
        const n=kind<0?2:kind===0?3:4
        for(let j=0;j<n;j++){
          const a=turn+j*2.39
          const row=kind<0?shrubs[j]:cuttings[kind]
          const size=(kind===3?1.52:1.04)*(1+.24*Math.cos(3.21*a))
          const shift=.156+.077*j
          row.add(p+shift*Math.cos(a),q+shift*Math.sin(a),a,w*size,h*size*reach,tone,gain*2.12,.012)
        }
      }
      for(let i=Math.floor(u)-12;i<=u+12;i++)for(let j=Math.floor(v)-12;j<=v+12;j++){
        const d=Math.hypot(i+.5-u,j+.5-v)
        if(d>12)continue
        const r=random(Math.imul(i+351,13172231)^Math.imul(j+239,2654435761))
        for(let k=0;k<4;k++){
          const x=i+r(),z=j+r()
          if(!grass(x,z))continue
          const [a,b]=park(at(x,z)),turn=6.28*r()
          const scale=.662+r()*.744,gain=.707+r()*.735
          const h=.209+.24*r()+.064*Math.sin(.82*x-.775*z)
          steppe.add(a,b,turn,scale,h*Math.min(1,(12-d)*.378),0xbccb80,gain,.023)
          if(d<5.41&&r()<.755)stalks[k%3].add(a,b,turn,.78*scale,h*Math.min(.524,5.41-d),0xc2d287,1.544*gain,.019)
        }
      }
    }
    for(const row of rows)row.upload()
  }
}

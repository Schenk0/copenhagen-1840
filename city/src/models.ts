import {fetchModel, playing, read, type Bytes} from './delivery'
import {refineOnUse} from './surfaces'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import {groundContact} from './traffic'
import {wares} from './ware'
import {turnedStone} from './siding'
import {daybook} from './daybook'
import fish from '../assets/workshop/fish.glb'
import fishSizes from '../assets/workshop/fish.json'
import { swimming } from './shoal'
import { waterTime } from './materials'
import shores from '../assets/workshop/shores.glb'
import shoreSizes from '../assets/workshop/shores.json'
import fruit from '../assets/workshop/morning.glb'
import fruitSizes from '../assets/workshop/morning.json'
import spring from '../assets/workshop/spring.glb'
import springSizes from '../assets/workshop/spring.json'
import shops from '../assets/workshop/stores.glb'
import shopSizes from '../assets/workshop/stores.json'
import salon from '../assets/workshop/salon.glb'
import salonSizes from '../assets/workshop/salon.json'
import pier from '../assets/workshop/pier.glb'
import pierSizes from '../assets/workshop/pier.json'
import bourse from '../assets/workshop/bourse.glb'
import bourseSizes from '../assets/workshop/bourse.json'
import basketWagon from '../assets/workshop/torvevogn.glb'
import wagonSizes from '../assets/workshop/torvevogn.json'
import produce from '../assets/workshop/groent.glb'
import produceSizes from '../assets/workshop/groent.json'
import cornice from '../assets/workshop/gesims.glb'
import corniceSizes from '../assets/workshop/gesims.json'
import timber from '../assets/workshop/tommerbro.glb'
import timberSizes from '../assets/workshop/tommerbro.json'
import port77 from '../assets/frederik77/port77.glb'
import portSizes from '../assets/frederik77/port77.json'
import hoist from '../assets/workshop/hoejbro.glb'
import hoistSizes from '../assets/workshop/hoejbro.json'
import strand70Kit from '../assets/workshop/strand70.glb'
import strand70Sizes from '../assets/workshop/strand70.json'
import brogadeKit from '../assets/workshop/brogade.glb'
import brogadeSizes from '../assets/workshop/brogade.json'
import amalieKit from '../assets/amalie68/amalie68.glb'
import amalieSizes from '../assets/amalie68/amalie68.json'
import signwork from '../assets/workshop/signwork.glb'
import signSizes from '../assets/workshop/signwork.json'
import wheels from '../assets/workshop/wheels.glb'
import wheelSizes from '../assets/workshop/wheels.json'
import market from '../assets/workshop/market.glb'
import marketSizes from '../assets/workshop/market.json'
import pediments from '../assets/workshop/petzold.glb'
import festoons from '../assets/workshop/petzold.json'
import royal from '../assets/workshop/royal.glb'
import royalSizes from '../assets/workshop/royal.json'
import classic from '../assets/workshop/classic.glb'
import stoneSizes from '../assets/workshop/classic.json'
import stock from '../assets/workshop/portable.glb'
import stockSizes from '../assets/workshop/sizes.json'
import fittings from '../assets/workshop/fittings.glb'
import fittingSizes from '../assets/workshop/fittings.json'
import { type Frame,type P, type V, clamp } from './geometry'

export const dimensions={
  ...stockSizes,...fittingSizes,...marketSizes,...wheelSizes,...wagonSizes,...produceSizes,
  ...corniceSizes,...timberSizes,...hoistSizes,...strand70Sizes,...brogadeSizes,...amalieSizes,...signSizes,
  ...portSizes,...stoneSizes,...festoons,...royalSizes,...bourseSizes,...pierSizes,...salonSizes,
  ...shopSizes,...springSizes,...fruitSizes,...shoreSizes,...fishSizes
}
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
export async function loadModel(source:Bytes|string){
  const bytes=typeof source==='string'?await fetchModel(source):source
  const {scene}=await loader.parseAsync(bytes.buffer,'')
  if(typeof source==='string')scene.traverse(node=>{
    if(!(node instanceof T.Mesh)||!node.geometry.userData.predictColour)return
    // Restore the exact RGBA bytes from the web packer before skinning
    // or dyeing. A distant prop and its alias can share this geometry.
    delete node.geometry.userData.predictColour
    const rgb=node.geometry.getAttribute('color').array
    for(let i=4;i<rgb.length;i+=4){
      const g=rgb[i+1],prev=rgb[i-3]
      if(!prev)continue
      rgb[i]+=Math.round(g*rgb[i-4]/prev)
      rgb[i+2]+=Math.round(g*rgb[i-2]/prev)
    }
  })
  return scene
}
export type Model=keyof typeof dimensions
type Instance={ transform:T.Matrix4;colour:T.Color; radius:number }
const registered=new Map<Model,Instance[]>()
const source=new Map<string,T.Object3D>()

declare const __STREET_DETAILS__: string[] | undefined
const details=new Map<string,T.BufferGeometry>()
declare const __ADDITIONS__: Record<string,string[]> | undefined

// Each additional GLB is independently cached and small enough to decode
// in a break between frames. Failed downloads keep the walking-distance mesh.
async function detailsAfterOpening(urls:string[],install:(group:T.Group)=>void){
  await playing
  for(const url of urls){
    try{
      const data=await read(url,'low')
      await new Promise<void>(resume=>{
        if(typeof requestIdleCallback==='function')requestIdleCallback(()=>resume(),{timeout:150})
        else setTimeout(resume,16)
      })
      install(await loadModel(data))
    }catch(error){
      console.warn('Using street detail for '+url,error)
    }
  }
}

export function additionalModels(kit:Bytes|string,install:(group:T.Group)=>void){
  if(typeof kit==='string'&&typeof __ADDITIONS__!=='undefined'){
    const urls=__ADDITIONS__[kit]
    if(urls)void detailsAfterOpening(urls,install)
  }
}

// Keep a visible carving or ship unchanged until the player has moved
// away. Each kit has one close batch per name, including its shadow.
export function refineBatch(mesh:T.InstancedMesh){
  if(mesh.visible||!details.size)return
  const geometry=details.get(mesh.name)
  if(!geometry)return
  mesh.geometry=geometry
  details.delete(mesh.name)
}

// The pins are fixed. Displace the baked folds from the clothesline
// down, with the same gust reaching adjacent pieces at different times.
function airing(){
  const m=wares(),base=m.onBeforeCompile
  m.customProgramCacheKey=()=>'airing'
  m.onBeforeCompile=(shader,renderer)=>{
    base.call(m,shader,renderer)
    shader.uniforms.breeze=waterTime
    shader.vertexShader='uniform float breeze;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 anchor=vec3(modelMatrix[3]);
      #ifdef USE_INSTANCING
        anchor=vec3(instanceMatrix[3]);
      #endif
      float tail=smoothstep(.018,1.164,-position.y);
      float wave=dot(anchor.xz,vec2(.56,.76))+position.x*1.76+position.y*4.02;
      float flutter=sin(3.13*breeze+wave)+.239*sin(5.42*breeze+wave*2.7);
      float billow=tail*(.148+.091*flutter+.047*sin(breeze*1.83+wave*.18));
      transformed.z+=billow;
      transformed.x+=.023*tail*flutter;
      transformed.y+=billow*billow*.566;
    `)
  }
  return m
}

export async function loadStock(){
  // The barrel slings in Nyhavn need the portable kit during construction.
  installStock(await Promise.all([loadModel(stock),loadModel(fittings)]))
}

// Rosendal's produce cart and the wheelwright need actual meshes. The
// other workshops are only placed by dimensions until the market is set.
export async function loadWagons(){
  const scene=await Promise.all([loadModel(market),loadModel(wheels),loadModel(basketWagon),loadModel(produce)])
  const goods=wares()
  for(const kit of scene)kit.traverse(o=>{
    if(o instanceof T.Mesh)o.material=goods
  })
  installStock(scene)
  return goods
}

export async function finishStock(wagons:ReturnType<typeof loadWagons>){
  const kits=[classic,port77,bourse,pier,salon,shops,spring,fruit,shores,fish,royal,
    pediments,signwork,cornice,timber,hoist,strand70Kit,brogadeKit,amalieKit]
  const [goods,...scene]=await Promise.all([wagons,...kits.map(loadModel)])
  const book=wares(daybook()),cloth=airing(),stonework=wares('ashlar')
  const cod=swimming(false),eel=swimming(true)
  for(const kit of scene)kit.traverse(o=>{
    if(!(o instanceof T.Mesh))return
    if(/^(hoej|brogade|amalie|kastel)/.test(o.name))o.material=stonework
    else if(o.name.startsWith('ledger'))o.material=book
    else if(/^(sheet|towel)/.test(o.name))o.material=cloth
    else if(/^(cod|perch|bream)/.test(o.name))o.material=cod
    else if(o.name.startsWith('eel'))o.material=eel
    else o.material=goods
  })
  installStock(scene,[cod,eel])
  for(const name in dimensions)if(!source.has(name)) throw new Error('Missing model '+name)
  if(typeof __STREET_DETAILS__!=='undefined')void detailsAfterOpening(__STREET_DETAILS__,group=>{
    for(const piece of group.children)if(piece instanceof T.Mesh)details.set(piece.name,piece.geometry)
  })
}

function installStock(scene:T.Group[],shoal:T.Material[]=[]){
  const scans=new Map<T.Texture['source'],Set<T.Texture>>()
  for(const item of scene.flatMap(object=>object.children)){
    item.updateWorldMatrix(true,true)
    item.traverse(o=>{
      if(!(o instanceof T.Mesh))return
      o.receiveShadow=true
      // Their full scans replace the distant shapes on the first corner
      // into Løvstræde. Warm the colour, normals and packed surface data.
      if(item.name==='pail'||item.name==='cask')o.material.userData.preload=true
      o.castShadow=!shoal.includes(o.material)
      if(o.material instanceof T.MeshStandardMaterial){
        const m=o.material
        if(typeof stock==='string')for(const map of [m.map,m.normalMap,m.metalnessMap,m.roughnessMap,m.emissiveMap]){
          if(!map?.name.startsWith('assets/'))continue
          const users=scans.get(map.source)??new Set<T.Texture>()
          users.add(map)
          scans.set(map.source,users)
        }
        if(item.name.startsWith('lampPost')&&m.name==='Distemper')o.material=turnedStone
        if(m.name==='Grey glass'){
          o.castShadow=false
          m.depthWrite=false
          m.side=T.DoubleSide
        }
        else if(m.transparent && !m.name.includes('glass')){
          m.transparent=false
          m.alphaTest=.42
          m.side=T.DoubleSide
        }
        if(m.map)m.map.anisotropy=4
      }
    })
    if(source.has(item.name))throw new Error('Duplicate model '+item.name)
    source.set(item.name,item)
  }
  for(const users of scans.values()){
    const maps=[...users]
    refineOnUse(maps,maps[0].name)
  }
}
export function propModel(name:Model,far=false){
  return (source.get(far?name+'_far':name)??source.get(name)!).clone()
}

/** Local axes are along the building, up, and towards its interior. */
export function dress(f:Frame) {
  const angle=-Math.atan2(f.dz,f.dx)
  return (name:Model,u:number,h:number,n:number,turn=0,scale:number|V=1,pitch=0,roll=0,tint=0xffffff)=>
    place(name,f.pos(u,h,n),angle+turn,scale,pitch,roll,tint)
}
export function place(name:Model,at:V,yaw=0,scale:number|V=1,pitch=0,roll=0,tint=0xffffff){
  const k=typeof scale==='number'?new T.Vector3(scale,scale,scale):new T.Vector3(...scale)
  const transform=new T.Matrix4().compose(
    new T.Vector3(...at),new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,roll,'YXZ')),k
  )
  const [x,y,z]=dimensions[name]
  if(at[1]<.14&&at[1]>-.18&&y*k.y>.09&&name!=='barrow'&&name!=='wain'&&name!=='kuglepost'){
    const openBase=name==='table'||name==='ladder'||name==='stool'
    groundContact([at[0],at[2]],-yaw,x*k.x,z*k.z,openBase?.32:.74)
  }
  if(!registered.has(name))registered.set(name,[])
  registered.get(name)!.push({transform,colour:new T.Color(tint),radius:Math.max(x*k.x,y*k.y,z*k.z)})
}

// The lions are cloned and the mounted groups are moved under their own
// plinths. Find the installed meshes once, after all three sites are built.
function statuary(parent:T.Scene){
  const kits=new Map<string,T.Mesh[]>()
  if(typeof __STREET_DETAILS__!=='undefined')parent.traverse(o=>{
    if(!(o instanceof T.Mesh))return
    const {fineStatue,part}=o.geometry.userData
    if(!fineStatue)return
    const users=kits.get(fineStatue)??[]
    users[part]=o
    kits.set(fineStatue,users)
  })
  const waiting=new Set<()=>boolean>()
  async function restore(){
    for(const [url,users] of kits)await detailsAfterOpening([url],group=>{
      const full:T.BufferGeometry[]=[]
      group.traverse(o=>{if(o instanceof T.Mesh)full.push(o.geometry)})
      if(full.length!==users.length)throw new Error('Mismatched sculpture kit')
      // A direct jump can overtake a download. Don't switch a visible
      // silhouette. Count real rendered frames, including the mirror pass.
      let seen=true
      const previous=users.map(mesh=>mesh.onAfterRender)
      for(const mesh of users)mesh.onAfterRender=()=>{seen=true}
      waiting.add(()=>{
        if(seen){seen=false;return false}
        users.forEach((mesh,i)=>{
          mesh.onAfterRender=previous[i]
          mesh.geometry.dispose()
          mesh.geometry=full[i]
        })
        return true
      })
    })
    kits.clear()
  }
  void restore()
  return ()=>{
    for(const ready of waiting)if(ready())waiting.delete(ready)
  }
}

// The same article can be seen in several streets. Only submit nearby
// instances, and share both their buffers and maps across the whole city.
export function arrangeStock(parent:T.Scene){
  const restore=statuary(parent)
  const group=new T.Group()
  group.name='Street goods'
  group.renderOrder=-3
  parent.add(group)
  let lastX=Infinity,lastZ=Infinity
  const buffer=new T.Matrix4()
  const untinted=new T.Color()
  function batch(name:string,count:number){
    const object=source.get(name)!
    const parts:{mesh:T.InstancedMesh;local:T.Matrix4}[]=[]
    object.traverse(o=>{
      if(!(o instanceof T.Mesh))return
      const mesh=new T.InstancedMesh(o.geometry,o.material,count)
      // Even an initially empty batch uses instance colour once in
      // range. Give the shader compiler the same attributes at startup.
      mesh.setColorAt(0,untinted)
      mesh.name=name
      mesh.userData.stock=!(o.material instanceof T.Material&&o.material.transparent)
      mesh.receiveShadow=true
      mesh.castShadow=o.castShadow
      mesh.matrixAutoUpdate=false
      parts.push({mesh,local:o.matrixWorld})
      group.add(mesh)
    })
    let index=0
    return {
      add({transform,colour}:Instance){
        for(const {mesh,local} of parts){
          mesh.setMatrixAt(index,buffer.multiplyMatrices(transform,local))
          mesh.setColorAt(index,colour)
        }
        index++
      },
      finish(){
        for(const {mesh} of parts){
          refineBatch(mesh)
          mesh.count=index
          mesh.visible=index>0
          if(!mesh.visible) continue
          mesh.instanceMatrix.needsUpdate=true
          mesh.instanceColor!.needsUpdate=true
          mesh.computeBoundingSphere()
        }
        index=0
      }
    }
  }
  const sets=Array.from(registered,([name,items])=>({
    items,
    small:name in marketSizes||name in produceSizes||name in salonSizes||name in shopSizes,
    bindings:name==='calf'||name==='volumes'||name==='books',
    monument:name==='dragons',
    sculpture:name in portSizes||name in royalSizes||name in festoons||name==='ionic',
    near:batch(name,items.length),
    far:source.has(name+'_far')?batch(name+'_far',items.length):undefined
  }))
  return ([x,z]:P)=>{
    restore()
    if((lastX-x)**2+(lastZ-z)**2<.96)return
    lastX=x
    lastZ=z
    for(const {items,near,far,small,monument,sculpture,bindings} of sets){
      for(const item of items){
        const pos=item.transform.elements
        const d2=(pos[12]-x)**2+(pos[14]-z)**2
        // The Exchange spire stands above the distant roofline. Let
        // the camera clip its single far instance with the other towers.
        if(!monument&&d2>clamp(item.radius*(small?61:84),16,small?36:315)**2)continue
        if(far && d2>(monument?142:sculpture?54:bindings?3.023:(small?2.45:3.71)+Math.min(14,item.radius*10.51))**2) far.add(item)
        else near.add(item)
      }
      near.finish()
      far?.finish()
    }
  }
}

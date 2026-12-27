import * as T from 'three'
import {download} from './delivery'
import {loadModel} from './models'
import {clamp} from './geometry'
import {textiles} from './textiles'
import assets from '../assets/cast/residents.glb'

type Joint={bone:T.Bone;position:T.Vector3;index:number}
export function armature(child=false){
  const bones:T.Bone[]=[]
  function joint(parent:Joint|null,x:number,y:number,z:number){
    const bone=new T.Bone()
    const position=new T.Vector3(x,y,z)
    bone.position.copy(position)
    if(parent){
      bone.position.sub(parent.position)
      parent.bone.add(bone)
    }
    const index=bones.length
    bones.push(bone)
    return {bone,position,index}
  }
  const pelvis=joint(null,0,.937,-.011)
  const spine=joint(pelvis,0,1.077,-.003)
  const chest=joint(spine,0,1.281,0)
  const head=joint(chest,0,1.544,.009)
  const bag=joint(pelvis,.121,1.038,-.18)
  const sides=[-1,1].map(s=>{
    const eye=child?joint(head,s*.034,1.635,.0935):joint(head,s*.03,1.634,.079)
    const shoulder=joint(chest,s*.192,1.426,.003)
    const elbow=joint(shoulder,s*.244,1.125,-.027)
    const hand=joint(elbow,s*.254,.864,.047)
    const knuckle=joint(hand,s*.251,.776,.038)
    const tips=joint(knuckle,s*.238,.74,.038)
    const parcel=joint(hand,s*.253,.766,.04)
    // Each finger has its own knuckle and two further phalanges. The
    // palm joints provide a common grip control for tools and reins.
    const thumb=joint(hand,s*.242,.827,.068)
    const pad=joint(thumb,s*.229,.796,.086)
    const digits=[
      [.764,.739,.715,.073,.075,.075],
      [.763,.731,.705,.046,.043,.041],
      [.77,.742,.719,.026,.021,.017],
      [.781,.759,.742,.008,.001,-.002],
    ].map(([y,u,v,z,mid,tip])=>{
      const base=joint(hand,s*.254,y,z)
      const hinge=joint(base,s*.253,u,mid)
      return {base,hinge,nail:joint(hinge,s*.249,v,tip)}
    })
    const hip=joint(pelvis,s*.092,.937,-.011)
    const knee=joint(hip,s*.1,.508,.024)
    const shoe=joint(knee,s*.1,.093,-.012)
    const hem=joint(pelvis,s*.098,.971,-.012)
    const train=joint(pelvis,s*.102,.936,-.014)
    return {s,eye,shoulder,elbow,hand,knuckle,tips,parcel,hip,knee,shoe,hem,train,thumb,pad,digits}
  })
  return {bones,pelvis,spine,chest,head,bag,sides}
}

const {pelvis,spine,chest,head,bag,sides}=armature()
const ramp=(x:number,a:number,b:number)=>{
  const t=clamp((x-a)/(b-a),0,1)
  return t*t*(3-2*t)
}

// Fit the same bones to each detail level. Blend continuously between
// sections of the sleeve and across the pleats at the centre of a skirt.
function tailor(g:T.BufferGeometry,close=true){
  const pos=g.getAttribute('position')
  const code=g.getAttribute('uv1')
  const indices=new Uint8Array(pos.count*4)
  const influence=new Float32Array(pos.count*4)
  let k=0
  function add(joint:Joint,weight:number){
    if(weight<=0)return
    indices[k]=joint.index
    influence[k++]=weight
  }
  function pair(a:Joint,b:Joint,t:number){
    add(a,1-t)
    add(b,t)
  }
  function body(y:number){
    if(y<1.126)pair(pelvis,spine,ramp(y,1.011,1.157))
    else pair(spine,chest,ramp(y,1.123,1.328))
  }
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
    const side=sides[Number(x>=0)]
    const {elbow,hand,hip,knee,shoulder,shoe,parcel}=side
    const tag=Math.floor(code.getX(i)*32)
    const part=!close&&tag>=19?4:tag
    k=i*4
    switch(part){
      case 1:add(head,1);break
      case 13:add(side.eye,1);break
      case 14:add(pelvis,1);break
      case 17:pair(hip,pelvis,ramp(y,.574,.945));break
      case 18:{
        // A long riding habit drapes over the left side of the saddle.
        // Leave the seat fixed while the front and back edges catch air.
        const fall=1-ramp(y,.211,.967)
        const front=ramp(z,-.18,.21)
        add(pelvis,1-fall)
        add(side.hem,fall*front)
        add(side.train,fall*(1-front))
        break
      }
      case 15:{
        // Over the upper arms, a shawl follows the moving sleeves.
        const outer=ramp(Math.abs(x),.142,.204)*(1-ramp(y,1.336,1.454)*ramp(Math.abs(x),.247,.149))
        const upper=ramp(y,1.114,1.321)
        add(shoulder,outer)
        add(chest,upper*(1-outer))
        add(spine,(1-upper)*(1-outer))
        break
      }
      case 2:pair(chest,head,ramp(y,1.486,1.587));break
      case 3:{
        if(y>1.326)pair(shoulder,chest,ramp(y,1.336,1.454)*ramp(Math.abs(x),.247,.149))
        else if(y>1.026)pair(elbow,shoulder,ramp(y,1.041,1.214))
        else pair(hand,elbow,ramp(y,.822,.917))
        break
      }
      case 19:{
        const a=ramp(y,.84,.811),b=ramp(y,.807,.783)
        add(hand,1-a)
        add(side.thumb,a*(1-b))
        add(side.pad,a*b)
        break
      }
      case 20:case 21:case 22:case 23:{
        const {base,hinge,nail}=side.digits[part-20]
        const a=ramp(y,base.position.y+.014,base.position.y-.012)
        const b=ramp(y,hinge.position.y+.009,hinge.position.y-.009)
        const c=ramp(y,nail.position.y+.006,nail.position.y-.008)
        add(hand,1-a)
        add(base,a*(1-b))
        add(hinge,a*b*(1-c))
        add(nail,a*b*c)
        break
      }
      case 24:
      case 4:{
        if(y>.797)pair(hand,elbow,ramp(y,.863,.907))
        else{
          const curl=ramp(y,.791,.756)*ramp(z,.101,.074)
          const tips=ramp(y,.758,.721)
          add(hand,1-curl)
          add(side.knuckle,curl*(1-tips))
          add(side.tips,curl*tips)
        }
        break
      }
      case 5:{
        if(y>.71)pair(hip,pelvis,ramp(y,.749,.941)**.81*ramp(Math.abs(x),0,.072)+ramp(Math.abs(x),.072,0)*ramp(y,.765,.832))
        else if(y>.25)pair(knee,hip,ramp(y,.431,.594))
        else pair(shoe,knee,ramp(y,.064,.186))
        break
      }
      case 6:add(shoe,1);break
      case 7:
      case 16:
      case 8:{
        const edge=part===8?ramp(y,.966,.715):ramp(y,.993,.72)
        if(!edge){body(y);break}
        const right=ramp(x,-.108,.108)
        const front=ramp(z,-.158,-.03)
        add(pelvis,1-edge)
        add(sides[0].train,(1-right)*(1-front)*edge)
        add(sides[1].train,right*(1-front)*edge)
        // Coats split into separate panels. Skirts and aprons remain
        // continuous where the two sides meet over the knees.
        if(part===7&&front===1){
          add(sides[0].hem,(1-right)*edge)
          add(sides[1].hem,right*edge)
        }else add(side.hem,front*edge)
        break
      }
      case 9:add(chest,1);break
      case 10:{
        if(y<1.077)pair(bag,pelvis,ramp(y,.982,1.077))
        else body(y)
        break
      }
      case 11:add(parcel,1);break
      default:body(y)
    }
  }
  g.setAttribute('skinIndex',new T.BufferAttribute(indices,4))
  g.setAttribute('skinWeight',new T.BufferAttribute(influence,4))
  return g
}

const pieces=new Map<string,T.BufferGeometry>()
const material=textiles()
function collect(source:T.Object3D){
  source.traverse(o=>{
    if(o instanceof T.Mesh)pieces.set(o.name,o.geometry)
  })
}

// On the web, the remaining close-ups arrive as concatenated GLBs. Decode
// one resident at a time between frames, using the length in each header.
async function portraits(){
  const bytes=await download('residents')
  if(!bytes)return
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  let start=0
  while(start<bytes.length){
    const length=view.getUint32(start+8,true)
    if(length<28||start+length>bytes.length)throw new Error('Invalid resident length')
    await new Promise<void>(resume=>{
      if(typeof requestIdleCallback==='function')requestIdleCallback(()=>resume(),{timeout:150})
      else setTimeout(resume,16)
    })
    collect(await loadModel(bytes.slice(start,start+length)))
    start+=length
  }
}

declare const __STREET_BODIES__: string | undefined
let waitingForBodies=typeof __STREET_BODIES__!=='undefined'
export async function finishCostumes(){
  if(typeof __STREET_BODIES__==='undefined')return
  collect(await loadModel(__STREET_BODIES__))
  waitingForBodies=false
}

export async function makeCostumes(){
  collect(await loadModel(assets))
  portraits().catch(error=>console.warn('Using street models for the remaining residents',error))
}

// Give different households their own combinations of wool and cotton.
// Only the colour stream changes. All versions share the expensive buffers.
const dyes=[
  [0x514330,0x71412d,0x463c34,0xd1b795,0x4c4843],
  [0x413b36,0x575041,0x53472d,0xb7ad8a,0x322c25],
  [0x284944,0x6a432f,0x383735,0xb8a084,0x443934],
  [0x534b47,0x5c4836,0x74654d,0x403031,0x523025],
  [0x43332a,0x665545,0x433b37,0x745833,0x483a31],
  [0x201e1c,0x473b30,0x2d3136,0x354448,0x37302a],
  [0x823c37,0xcac0a6,0x423738,0xe3d1ac,0x7d4230],
  [0x33465a,0xd7ccb1,0x3b3832,0x8c412e,0xebe1ca],
  [0x525944,0xb8947d,0x2d3f49,0xad8750,0x734237],
  [0x6a483d,0xb6b8a8,0x333e47,0x80362c,0xefe1c7],
  [0x4e343e,0xc9bdac,0x443738,0x995230,0x8d754b],
  [0x345454,0xa36f64,0x313336,0xd4c19b,0x694234],
]
const dyed=new Map<string,T.BufferGeometry>()
const peaks=new WeakMap<T.BufferGeometry,Float32Array>()
function tint(source:T.BufferGeometry,palette:number[],court=false){
  // The resident pack stores cloth colours as normalised RGBA bytes.
  // Read them directly and keep the original RGB for undyed parts.
  const {array:col,count,itemSize}=source.getAttribute('color')
  const ids=source.getAttribute('uv1')
  const g=new T.BufferGeometry()
  const rgb=new Uint8Array(count*3)
  // The occlusion bake is a multiplier on the original fabric dye.
  // Normalise each material separately so replacing dark wool with linen
  // preserves both the sunlit crests and the depth of the sleeve folds.
  let peak=peaks.get(source)
  if(!peak){
    peak=new Float32Array(128)
    for(let i=0,k=0;i<count;i++,k+=itemSize){
      const code=Math.floor(ids.getY(i)*128)
      peak[code]=Math.max(peak[code],col[k]/255+col[k+1]/255+col[k+2]/255)
    }
    peaks.set(source,peak)
  }
  const slots=new Uint32Array(10)
  slots.set(palette,1)
  for(let i=0,k=0;i<count;i++,k+=itemSize){
    const code=Math.floor(ids.getY(i)*128)
    const r=col[k],v=col[k+1],b=col[k+2]
    // The short tails use plain wool, separately from the front panels.
    const dyeCode=court&&code===0&&Math.floor(ids.getX(i)*32)===8?1:code
    const dye=slots[dyeCode%10]
    const t=(r/255+v/255+b/255)/Math.max(.01,peak[dyeCode])
    rgb[i*3]=dye?Math.min(255,(dye>>16)*t):r
    rgb[i*3+1]=dye?Math.min(255,(dye>>8&255)*t):v
    rgb[i*3+2]=dye?Math.min(255,(dye&255)*t):b
  }
  g.setIndex(source.index)
  Object.assign(g.attributes,source.attributes)
  g.setAttribute('color',new T.BufferAttribute(rgb,3,true))
  return g
}

function garment(id:number,detail:string,variant:number){
  const name='person'+(id===25?12:id)+detail
  const mesh=pieces.get(name)
  if(!mesh)throw new Error('Missing resident '+name)
  if(!mesh.hasAttribute('skinIndex'))tailor(mesh,detail===''||detail==='_close')
  // Rørbye’s Slutterigade sentry has red sleeves, a blue coat and
  // blue-grey trousers. Keep the infantry model and its original trim.
  if(id===25){
    const key=name+'_court'
    if(!dyed.has(key))dyed.set(key,tint(mesh,[0x2d475b,0,0x4a606b],true))
    return dyed.get(key)!
  }
  if(!variant||id>=20)return mesh
  const key=name+'_'+variant
  if(!dyed.has(key)){
    const index=id<6||id===19?(id+variant-1)%6:6+(id-6+variant-1)%6
    const palette=[...dyes[index]]
    if(id===6||id===10)palette[2]=palette[0]
    dyed.set(key,tint(mesh,palette))
  }
  return dyed.get(key)!
}

export function dressed(id:number,variant=0){
  const pose=armature(id===19)
  const actor=new T.SkinnedMesh(garment(id,'_far',variant),material)
  actor.name='Copenhagen resident '+id
  actor.add(pose.pelvis.bone)
  actor.bind(new T.Skeleton(pose.bones))
  // Only the silhouette is used by the moving shadow map. Reuse the
  // exact bone transforms but omit the face, weave and fine trimmings.
  const shade=new T.SkinnedMesh(actor.geometry,material)
  shade.layers.set(1)
  shade.name='Resident shadow'
  shade.bind(actor.skeleton,actor.bindMatrix)
  shade.castShadow=true
  actor.add(shade)
  actor.receiveShadow=true
  actor.boundingSphere=new T.Sphere(new T.Vector3(0,.965,0),1.25)
  shade.boundingSphere=actor.boundingSphere
  // Share the skeleton and layer mask, including eye-level views. Only
  // nearby faces carry morph targets. Never duplicate them for new dyes.
  const portraitName='expression'+(id===25?12:id)
  const face=new T.SkinnedMesh(pieces.get(portraitName)??pieces.get(portraitName+'_close'),material)
  face.layers=actor.layers
  face.visible=false
  face.name='Portrait'
  face.receiveShadow=true
  face.bind(actor.skeleton,actor.bindMatrix)
  face.boundingSphere=actor.boundingSphere
  actor.add(face)
  // Group bounds include invisible children. The face is only rigged
  // on approach, so use the extent of the whole moving figure here.
  const extent=actor.boundingSphere.getBoundingBox(new T.Box3())
  actor.boundingBox=shade.boundingBox=face.boundingBox=extent
  // Both street meshes use a shared knuckle and fingertip. Leave the 28
  // separate finger bones out of the scene traversal until the close mesh
  // uses them. Their skin indices and bind transforms never change.
  function fingers(show:boolean){
    for(const {hand,thumb,digits} of pose.sides){
      const bones=[thumb.bone,...digits.map(d=>d.base.bone)]
      if(show)hand.bone.add(...bones)
      else hand.bone.remove(...bones)
    }
  }
  fingers(false)
  let current='_far',near=false
  function detail(distance:number){
    shade.visible=distance<37
    if(waitingForBodies)return
    // Choose a portrait on approach. A late download must never replace a
    // face mid-conversation. Both close tiers share the same expressions.
    const finest=distance<3.19&&(near?current==='':pieces.has(portraitName))
    near=distance<3.19
    const level=finest?'':distance<7.5?'_close':distance<20?'_mid':'_far'
    if(level!==current){
      actor.geometry=garment(id,level,variant)
      shade.geometry=garment(id,level===''?'_mid':'_far',0)
      const portrait=pieces.get(portraitName+level)
      if(face.visible!==!!portrait)fingers(!!portrait)
      face.visible=!!portrait
      if(portrait){
        if(!portrait.hasAttribute('skinIndex'))tailor(portrait)
        face.geometry=portrait
      }
      current=level
    }
  }
  return {actor,pose,detail,face}
}

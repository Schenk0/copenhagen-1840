import * as T from 'three'
import {additionalModels,loadModel} from './models'
import {clamp} from './geometry'
import {residentCloth} from './clothFinish'
import {separateLayers,tint} from './wardrobe'
import {comb} from './coiffureMen'
import {marketSuit} from './workclothes'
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
  // Keep the eye pivots and neck fixed when a cap is set back or its
  // brim is drawn further over the face. The same fit casts the shadow.
  const hat=joint(head,0,1.673,0)
  const brim=joint(hat,0,1.65,.005)
  const hair=joint(head,0,1.67,0)
  return {bones,pelvis,spine,chest,head,bag,sides,hat,brim,hair}
}

const {pelvis,spine,chest,head,bag,sides,hat,brim,hair}=armature()
const ramp=(x:number,a:number,b:number)=>{
  const t=clamp((x-a)/(b-a),0,1)
  return t*t*(3-2*t)
}

// Fit the same bones to each detail level. Blend continuously between
// sections of the sleeve and across the pleats at the centre of a skirt.
function fitSkin(g:T.BufferGeometry,close:boolean){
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
  function vertex(i:number){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
    const side=sides[Number(x>=0)]
    const {elbow,hand,hip,knee,shoulder,shoe,parcel}=side
    const tag=Math.floor(code.getX(i)*32)
    const part=!close&&tag>=19?4:tag
    k=i*4
    switch(part){
      case 1:{
        const cloth=Math.floor(code.getY(i)*128/10)
        if(cloth===7){
          // Leave lashes and eyebrows on the face. A larger knot at the
          // nape or a longer lock by the ear can change the profile.
          const back=ramp(z,.004,-.074)
          const lock=ramp(Math.abs(x),.059,.078)*ramp(y,1.654,1.593)
          pair(head,hair,Math.max(back,lock))
        }else if(cloth===4||cloth===5)add(head,1)
        else pair(hat,brim,ramp(z,.004,.106)*ramp(y,1.57,1.667))
        break
      }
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
        const outer=ramp(Math.abs(x),.117,.19)*(1-ramp(y,1.336,1.454)*ramp(Math.abs(x),.247,.149))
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
  let at=0
  return (batch=pos.count)=>{
    const end=Math.min(at+batch,pos.count)
    while(at<end)vertex(at++)
    if(at<pos.count)return false
    g.setAttribute('skinIndex',new T.BufferAttribute(indices,4))
    g.setAttribute('skinWeight',new T.BufferAttribute(influence,4))
    return true
  }
}

// On approach, fit each shared portrait in small batches. At a camera
// cut finish the same job straight away, before binding the mesh.
const fittings=new WeakMap<T.BufferGeometry,ReturnType<typeof fitSkin>>()
type Fit={id?:number;close?:boolean;batch?:number}
function tailor(mesh:T.BufferGeometry,{id,close=true,batch}:Fit={}){
  if(mesh.hasAttribute('skinIndex'))return true
  let step=fittings.get(mesh)
  if(!step){
    if(id!==undefined)separateLayers(mesh,id)
    step=fitSkin(mesh,close)
    fittings.set(mesh,step)
  }
  if(!step(batch))return false
  fittings.delete(mesh)
  return true
}

const pieces=new Map<string,T.BufferGeometry>()
const material=residentCloth()
// A map jump can skip the moment a resident leaves close range. At a
// camera cut it is safe to show a portrait delivered during the last visit.
let cameraView=0
export function refreshPortraits(){cameraView++}
function collect(source:T.Object3D){
  source.traverse(o=>{
    if(o instanceof T.Mesh)pieces.set(o.name,o.geometry)
  })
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
  additionalModels(assets,collect)
}

const dyed=new Map<string,T.BufferGeometry>()
function garment(id:number,detail:string,variant:number,cut:'street'|'uncovered'|'carter'){
  let name='person'+(id===25?12:id)+detail
  let mesh=pieces.get(name)
  if(!mesh)throw new Error('Missing resident '+name)
  if(cut!=='street'){
    name+='_'+cut
    if(!pieces.has(name))pieces.set(name,
      cut==='carter'?marketSuit(mesh,pieces.get('person1'+detail)!,detail):comb(mesh,id))
    mesh=pieces.get(name)!
  }
  tailor(mesh,{id,close:detail===''||detail==='_close'})
  // Indigo for the walker and blue with red sleeves for Rørbye’s sentry.
  // Keep the other uniforms in their original colours, even on patrol.
  if(id===0||id===25)variant=0
  else if((!variant&&cut!=='carter')||id===12||id===13||id>=20)return mesh
  const key=name+'_'+id+'_'+variant
  if(!dyed.has(key))dyed.set(key,tint(mesh,id,variant,cut==='carter'))
  return dyed.get(key)!
}

// One unrigged pattern per distant silhouette. Pick a dye at each
// instance, sharing the colour buffers with the animated street rig.
export function distantSuit(id:number){
  const pattern=garment(id,'_far',0,'street')
  const suit=new T.BufferGeometry()
  suit.setIndex(pattern.index)
  for(const name of ['position','normal','color','uv1'])suit.setAttribute(name,pattern.getAttribute(name))
  for(let i=1;i<=5;i++)suit.setAttribute('dye'+i,garment(id,'_far',i,'street').getAttribute('color'))
  return suit
}

export function dressed(id:number,variant=0,uncovered=false,carter=false){
  const pose=armature(id===19)
  const bare=uncovered&&(id===2||id===4||id===5)
  const cut=carter?'carter':bare?'uncovered':'street'
  const actor=new T.SkinnedMesh(garment(id,'_far',variant,cut),material)
  actor.name='Copenhagen resident '+id
  actor.add(pose.pelvis.bone)
  actor.bind(new T.Skeleton(pose.bones))
  if(carter){
    pose.hat.bone.rotation.set(-.084+.014*variant,0,.052-.027*variant)
    pose.hat.bone.scale.y=1-.031*variant
    pose.brim.bone.scale.z=.933+.028*variant
  }
  // Only the silhouette is used by the moving shadow map. Reuse the
  // exact bone transforms but omit the face, weave and fine trimmings.
  const shade=new T.SkinnedMesh(actor.geometry,material)
  shade.layers.set(1)
  shade.name='Resident shadow'
  shade.bind(actor.skeleton,actor.bindMatrix)
  shade.castShadow=true
  actor.add(shade)
  actor.receiveShadow=true
  actor.userData.depthFirst=true
  actor.boundingSphere=new T.Sphere(new T.Vector3(0,.965,0),1.25)
  shade.boundingSphere=actor.boundingSphere
  // Share the skeleton and layer mask, including eye-level views. Only
  // nearby faces carry morph targets. Never duplicate them for new dyes.
  const pattern=id===25?12:id
  const portraitName='expression'+pattern
  const bodyName='person'+pattern
  const closeName=bodyName+'_close'
  // Bind all four expression channels before a specialist's close kit
  // arrives. Only that resident's own face can become visible below.
  const template=pieces.get(portraitName)??pieces.get(portraitName+'_close')??pieces.get('expression0')
  const face=new T.SkinnedMesh(template,material)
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
  let current='_far',near=false,within=false,view=cameraView
  function detail(distance:number){
    shade.visible=distance<37
    if(waitingForBodies)return
    if(view!==cameraView){
      view=cameraView
      near=within=false
    }
    // Choose a portrait on approach. A late download must never replace a
    // face mid-conversation. Both close tiers share the same expressions.
    const finest=distance<3.19&&(near?current==='':pieces.has(portraitName)&&(!carter||pieces.has('person1')))
    near=distance<3.19
    const close=distance<7.5&&(within?current==='_close'||current==='':pieces.has(closeName))
    within=distance<7.5
    const level=finest?'':close?'_close':distance<20?'_mid':'_far'
    if(level!==current){
      actor.geometry=garment(id,level,variant,cut)
      shade.geometry=garment(id,level===''?'_mid':'_far',variant,cut)
      const portrait=pieces.get(portraitName+level)
      if(face.visible!==!!portrait)fingers(!!portrait)
      face.visible=!!portrait
      if(portrait){
        tailor(portrait)
        face.geometry=portrait
      }
      current=level
    }else if(level==='_close'&&!near){
      // A 110k-vertex coat takes seven steps at about 1 ms each.
      // Keep the current mesh on screen throughout the fitting.
      const portrait=pieces.get(portraitName)
      const batch=16384
      if(portrait&&(cut!=='street'||tailor(pieces.get(bodyName)!,{id,batch}))){
        tailor(portrait,{batch})
      }
    }
  }
  return {actor,pose,detail,face}
}

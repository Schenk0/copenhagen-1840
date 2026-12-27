import {BufferAttribute,BufferGeometry,SkinnedMesh} from 'three'

// The civic infantryman's coat follows the red wool and pale blue
// facings on Nationalmuseet 61331. Keep the existing sentry's shako,
// crossed belts and cartridge pouch, but leave the musket by the tree.
const coats=new WeakMap<BufferGeometry,BufferGeometry>()
function coat(source:BufferGeometry){
  const found=coats.get(source)
  if(found)return found
  const tag=source.getAttribute('uv1')
  const y=source.getAttribute('position')
  const colour=source.getAttribute('color')
  const dye=colour.array.slice()
  const keep=new Uint8Array(tag.count)
  for(let i=0,k=0;i<tag.count;i++,k+=colour.itemSize){
    const part=Math.floor(tag.getX(i)*32)
    keep[i]=Number(part!==14)
    // The undyed dark blue wool is confined to the plastron, standing
    // collar, shoulder rolls and cuffs. Retain the baked shading.
    const facing=dye[k+2]>dye[k]
    if((part===0||part===2||part===3)&&tag.getY(i)<1/128&&(facing||part===3&&y.getY(i)<.937)){
      const light=facing?dye[k+2]/54:dye[k]/173
      dye[k]=113*light
      dye[k+1]=163*light
      dye[k+2]=185*light
    }
  }
  const index=source.index!.array,faces=index.slice()
  let end=0
  for(let i=0;i<index.length;i+=3){
    if(keep[index[i]]&&keep[index[i+1]]&&keep[index[i+2]]){
      faces[end++]=index[i]
      faces[end++]=index[i+1]
      faces[end++]=index[i+2]
    }
  }
  const mesh=new BufferGeometry()
  mesh.setIndex(new BufferAttribute(faces.subarray(0,end),1))
  Object.assign(mesh.attributes,source.attributes)
  mesh.setAttribute('color',new BufferAttribute(dye,colour.itemSize,colour.normalized))
  coats.set(source,mesh)
  coats.set(mesh,mesh)
  return mesh
}

// Detail changes as the camera approaches. Apply the same cut to the
// moving shadow without editing a buffer shared with other soldiers.
export function citizen(actor:SkinnedMesh){
  const shade=actor.children.find(c=>c instanceof SkinnedMesh&&c.castShadow)
  return ()=>{
    actor.geometry=coat(actor.geometry)
    if(shade instanceof SkinnedMesh)shade.geometry=coat(shade.geometry)
  }
}

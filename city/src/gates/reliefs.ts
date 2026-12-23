import {BufferAttribute,Color,Mesh,PlaneGeometry} from 'three'
import {honed} from '../siding'
import type {Work} from '../mason'
import data from '../../assets/gates/reliefs.bin'
import {north as f} from './site'

// The engraving supplies the shadows between trophies and the tiny
// carvings of the Doric frieze. The broad crowns are shaped separately.
export function trophies(w:Work){
  const sheet=new DataView(data.buffer,data.byteOffset,data.length)
  let offset=0
  function tablet(x:number,y:number,n:number,width:number,height:number,depth:number,bulge=0){
    const nx=sheet.getUint16(offset,true),ny=sheet.getUint16(offset+2,true)
    offset+=4
    const slab=new PlaneGeometry(width,height,nx-1,ny-1)
    const p=slab.attributes.position
    const rgb=new BufferAttribute(new Float32Array(p.count*3),3)
    const stone=new Color(0xc3ac91)
    for(let i=0;i<p.count;i++){
      const u=p.getX(i),v=p.getY(i)
      const tone=data[offset++]/255
      const boss=Math.exp(-1.492*(u*u+v*v))
      const face=bulge*(.418+.617*boss+.25*Math.cos(u*4.912)*Math.cos(1.63*v))
      p.setXYZ(i,...f.pos(x-u,y+v,n+face+depth*tone))
      const value=.376+.833*tone
      rgb.setXYZ(i,stone.r*value,stone.g*value,stone.b*value)
    }
    slab.setAttribute('color',rgb)
    slab.computeVertexNormals()
    const carving=new Mesh(slab,honed)
    carving.castShadow=carving.receiveShadow=true
    carving.name='Nørreport · sandstensrelief'
    w.group.add(carving)
  }
  tablet(0,8.226,.143,5.052,2.214,.111,.154)
  tablet(0,6.246,.413,11.771,.657,.063)
  for(const s of [1,-1])tablet(s*3.849,5.352,.198,1.386,.743,.076)
  for(const s of [1,-1])tablet(s*3.849,1.183,.418,1.15,.496,.053)
}

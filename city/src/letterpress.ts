import * as T from 'three'
import {type Frame,Batch} from './geometry'
import {type Work} from './mason'
import {paint} from './materials'
import {print} from './prints'

export function broadside(work:Work,f:Frame,x:number,y:number,n:number,w:number,h:number,lines:[number,string][],curl=.725){
  const res=Math.min(1536,Math.round(864*h/w))
  const page=paint(864,res,g=>{
    g.fillStyle='#efe1bc'
    g.fillRect(0,0,864,res)
    g.lineWidth=7
    g.strokeStyle='#4b3b2b'
    g.strokeRect(25,27,814,res-54)
    g.lineWidth=2
    g.strokeRect(36,38,792,res-76)
    g.fillStyle='#281e16'
    g.textBaseline='middle'
    g.textAlign='center'
    const total=lines.reduce((sum,[s])=>sum+Math.abs(s)*1.381,0)
    const scale=Math.min(1,(res-112)/total)
    g.translate(432,(res-total*scale)/2)
    g.scale(1,scale)
    for(const [size,text] of lines){
      const h=Math.abs(size)
      if(!text)g.fillRect(-94,h*.691,188,3)
      else{
        g.font=size>0?h+'px Maguntia, serif':'bold '+h+'px Georgia, serif'
        g.fillText(text,0,h*.754,724)
      }
      g.translate(0,h*1.381)
    }
  },15)
  page.wrapS=page.wrapT=T.ClampToEdgeWrapping
  const mesh=new Batch()
  print(mesh,f,x,y,n,w,h,undefined,curl)
  mesh.mesh(work.group,new T.MeshStandardMaterial({map:page,side:T.DoubleSide,roughness:.964}),false)
  for(const s of [-1,1])work.iron.box(0x584336,f,x+s*w*.365,y+.458*h+curl*.007*s,n+.004,.014,.015,.006)
}

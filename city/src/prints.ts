import * as T from 'three'
import {Batch,type Frame,type V} from './geometry'
import {type Work,sides} from './mason'
import {texture} from './surfaces'
import {raised} from './moulding'
import {darkOak} from './joinery'

/** In a front view, the positive direction along the wall is to the left.
 * The optional crop gives edges measured from the top left of the sheet. */
export function print(b:Batch,f:Frame,x:number,y:number,n:number,w:number,h:number,
                      [l,t,r,d]=[0,0,1,1],curl=0,tone=0xffffff){
  const at=(u:number,v:number):V=>f.pos(x+(.5-u)*w,
    y+(v-.5)*h+curl*.017*(u-.5),
    n+curl*(.003*Math.sin(16*u+v*5)+.018*(1-v)**6+.008*u**9))
  const count=curl?9:1
  for(let i=0;i<count;i++)for(let j=0;j<count;j++){
    const a=i/count,bottom=j/count,e=(i+1)/count,q=(j+1)/count
    const u=l+a*(r-l),end=l+e*(r-l),v=1-d+bottom*(d-t),top=1-d+q*(d-t)
    b.tri(tone,at(a,bottom),at(a,q),at(e,q),[u,v],[u,top],[end,top])
    b.tri(tone,at(e,q),at(e,bottom),at(a,bottom),[end,top],[end,v],[u,v])
  }
}

export function printMesh(b:Work,sheets:Batch,url:string){
  const map=texture(url,true)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  const material=new T.MeshStandardMaterial({map,vertexColors:true,side:T.DoubleSide,roughness:.821})
  sheets.mesh(b.group,material,false)
  return material
}

/** A bevelled frame with a dark slip between two gilt mouldings. */
export function pictureFrame(b:Work,f:Frame,x:number,y:number,n:number,w:number,h:number,band=.11){
  const edge=band*2
  b.wood.box(darkOak,f,x,y,n+band*.298,w+edge,h+edge,band*.59)
  for(const [width,depth,colour] of [[.98,.792,0xae7a31],[.82,.819,0xecc476],[.713,.754,0x68401e],
    [.613,.736,0x9b6227],[.402,.784,0x443020],[.268,.893,0xd3a24e],[.112,.91,0xf6d381]]){
    const material=colour===0x443020?b.wood:b.iron
    const size=edge*width
    raised(material,colour,f,x,y,n+band*(depth-.17),w+size,h+size,band*.17,band*Math.min(width*.6,.087))
  }
  for(const s of sides)for(const e of sides){
    const corner=x+s*(w/2+band*.78),cy=y+e*(h/2+band*.78)
    raised(b.iron,0xd0a757,f,corner,cy,n+band*.801,band*.39,band*.39,band*.184,band*.13)
  }
  return n+band*.941
}

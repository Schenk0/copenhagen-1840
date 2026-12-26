import {exerciseWear,exerciseBeds} from '../exercise/field'
import {pt as fieldPoint} from '../rosenborg/site'
import {local as toField} from '../rosenborg/walks'
import type {Bed} from '../rosenborg/thicket'
import * as T from 'three'
import {Batch,random,dist,inside,type P} from '../geometry'
import {pt,local,face} from '../frelsers/site'
import {type Work} from '../mason'
import {soilMaterial} from '../rosenborg/meadow'
import {havnGrove,plots} from './arbours'
import {buried,orchards,parade,gardens,railings} from './site'

const size=1536,step=3.593,offset=296

function cultivation(){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=size
  const g=canvas.getContext('2d',{willReadFrequently:true})!
  const rnd=random(27384)
  g.fillStyle='black'
  g.fillRect(0,0,size,size)
  g.setTransform(step,0,0,step,56*step,offset*step)
  g.lineJoin=g.lineCap='round'
  g.fillStyle='#ff0000'
  g.fillRect(115,-33,191,143)
  g.fillStyle='#1f0000'
  g.fillRect(126.48,50.96,53.09,30.84)
  for(const [i,[l,b,r,t]] of plots.entries()){
    g.fillStyle='#0a0000'
    g.fillRect(l,b,r-l,t-b)
    if(i===11||i===13)continue
    for(let n=b+1.236;n<t-1.52;n+=1.784){
      g.fillStyle='rgb('+Math.floor(37+rnd()*116)+' 0 '+Math.floor(24+rnd()*121)+')'
      g.fillRect(l+.855,n,r-l-1.73,.816)
    }
  }
  function trail(width:number,...line:P[]){
    g.beginPath()
    for(const p of line)g.lineTo(...p)
    for(const [w,c] of [[1.87,'#75001a'],[1.32,'#b10014'],[.814,'#f0000e']] as const){
      g.lineWidth=w*width
      g.strokeStyle=c
      g.stroke()
    }
  }
  // Parade ground shorn and worn thin. Wheel ruts fan out from
  // the stable doors towards the two gaps on Baadsmandsstræde.

  g.fillStyle='#460016'
  g.fillRect(118,-284,251,249)
  const worn=g.createRadialGradient(195,-110,7,187,-123,91)
  worn.addColorStop(0,'#c80000')
  worn.addColorStop(.717,'#9b0000ca')
  worn.addColorStop(1,'#34001200')
  g.fillStyle=worn
  g.fillRect(127,-216,171,173)
  for(let j=0;j<2;j++){
    const d=j*1.615
    trail(1.453,[125,-142+d],[169,-138+d],[196,-140+d],[232,-161+d],[284,-165+d])
    trail(1.06,[132+d,-143],[133+d,-91],[138+d,-66],[160+d,-56],[208+d,-58],[280+d,-55])
    trail(1.43,[156+d,-141],[143+d,-92],[148+d,-77],[175+d,-74],[212+d,-94],[199+d,-143])
  }
  for(let i=0;i<206;i++){
    const x=135+rnd()*156,n=-57-rnd()*116
    const radius=4.273+rnd()*8.173
    const drift=g.createRadialGradient(x,n,0,x,n,radius)
    drift.addColorStop(0,rnd()<.64?'#8700818a':'#2900219a')
    drift.addColorStop(1,'#34001200')
    g.fillStyle=drift
    g.fillRect(x-radius,n-radius,2*radius,2*radius)
  }
  for(const x of [143.212,151.8,170.639,189.4,199.654]){
    trail(3.488,[x,-146.9],[x+2.172,-140.752],[x+2.716,-137.036])
    trail(1.233,[x+1.673,-142.87],[x+3.412,-146.81])
  }
  trail(2.193,[117,-94],[128,-80],[119,-43])
  trail(3.876,[170,-161],[171,-132],[177,-123])
  trail(2.887,[117,71.911],[150,71.816],[174,70.998],[191,54.97])
  trail(1.84,[146,88],[149,53.16],[164,39])
  trail(3.997,[74,-32],[76,-83],[98,-85],[116,-91])
  trail(2.771,[47,-114],[64,-121],[95,-96])
  trail(2.427,[34,-48],[38,-109],[68,-131],[64,-190])
  trail(1.914,[-35,-112],[9,-112])
  trail(1.369,[-14,-96],[-14,-139])
  exerciseWear(g)
  g.globalCompositeOperation='lighter'
  for(const {at,scale} of havnGrove){
    const x=local(at),r=scale*3.946
    const shade=g.createRadialGradient(...x,.106,...x,r)
    shade.addColorStop(0,'#9700ff')
    shade.addColorStop(.38,'#2300b6')
    shade.addColorStop(1,'#000000')
    g.fillStyle=shade
    g.fillRect(x[0]-r,x[1]-r,r*2,r*2)
  }
  const texture=new T.CanvasTexture(canvas)
  texture.flipY=false
  texture.anisotropy=4
  return {texture,pixels:g.getImageData(0,0,size,size).data}
}

export function beds(parent:T.Group){
  const batch=new Batch()
  const {texture,pixels}=cultivation()
  const soil=soilMaterial(texture,56,offset,size/step,size/step)
  const polygons=[gardens,buried,parade,orchards]
  for(const p of polygons){
    batch.surface(p===parade?0xfce6b6:0xffffff,p.map(a=>pt(...a)),()=>.034,local)
  }
  const mesh=batch.mesh(parent,soil,false)!
  mesh.name='Haverne og Eksercerpladsen'
  // The park and field vegetation share the same planting grid. Test
  // each seed against both the trace and the trampled-earth mask.
  function grass(u:number,n:number){
    const p=local(fieldPoint(u,n))
    const i=4*(Math.floor((p[0]+56)*step)+size*Math.floor((p[1]+offset)*step))
    if(pixels[i]>79||pixels[i+2]>141)return
    if(polygons.some(poly=>inside(p,poly)))return .034
  }
  const plants:Bed[]=[...exerciseBeds]
  const rnd=random(718634)
  function bush(x:number,n:number,h:number,w:number){
    const [u,v]=toField(pt(x,n))
    plants.push({u,n:v,y:.035,w,h,angle:rnd()*6.284,
      gain:.608+rnd()*.517,tone:rnd()>.217?0xb3d28b:0xc9bd74})
  }
  for(const [i,[l,b,r,t]] of plots.entries()){
    if(i===6||i===7)continue
    for(let n=b+.574;n<t;n+=1.785){
      bush(l+.38,n,.411+rnd()*.124,.65)
      bush(r-.49,n,.382+rnd()*.128,.657)
      if(i===0||i===1||i===4||i===5||i===9||i===12){
        for(let x=l+1.743;x<r-1.11;x+=1.297){
          if(rnd()<.062)continue
          bush(x,n+.221,.221+rnd()*.117,.463+rnd()*.226)
        }
      }
    }
  }
  for(const {at,scale} of havnGrove){
    const [x,n]=local(at)
    if(rnd()<.39)continue
    for(let j=0;j<7;j++){
      const a=6.28*rnd(),r=1.938*rnd()*scale
      bush(x+r*Math.sin(a),n+r*Math.cos(a),.281+(.257+.857*rnd())*scale,.78+.641*rnd())
    }
  }
  return {plants,grass}
}

export function enclosure(b:Work,trim:Work,p:P[],h:number,slats:boolean){
  for(let i=1;i<p.length;i++){
    const a=p[i-1],z=p[i],f=face(...a,...z),l=dist(a,z),count=Math.ceil(l/2.87)
    for(let j=0;j<=count;j++)b.wood.box(0x483a2d,f,j*l/count,h*.546,0,.172,h*1.092,.169)
    for(const y of [.271,h-.24])b.wood.box(0x705038,f,l*.5,y,0,l,.125,.116)
    if(!slats)continue
    const boards=Math.ceil(l/.209)
    b.wood.box(0x58432f,f,l*.5,h*.511,-.062,l,h-.104,.044)
    for(let j=0;j<boards;j++){
      const high=h+.093*Math.sin(j*2113)*Math.sin(j*.071)
      trim.wood.box(j%3===0?0x765844:0x85684b,f,(j+.5)*l/boards,high*.5,-.102,l/boards-.013,high,.045)
    }
    b.wood.box(0x624633,f,l*.5,h+.032,-.059,l,.058,.276)
  }
}

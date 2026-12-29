import * as T from 'three'
import {clamp,random,type Frame} from '../geometry'
import type {Work} from '../mason'

const loaves={
  // Width, height, depth, shoulder colour, crown, exposed crumb.
  rye:[.435,.128,.203,0x95502c,0x4c2016,0xc18a55],
  sifted:[.327,.146,.204,0xe39c4c,0x923c19,0xf6c783],
  wheat:[.449,.102,.136,0xe8a347,0xb4531c,0xffdb94],
  round:[.264,.152,.252,0xd18a43,0x8c401a,0xffcc79],
  dough:[.234,.091,.171,0xdec290,0xf5dfb9,0xf5dfb9],
  roll:[.101,.066,.094,0xeaa258,0xb85018,0xffd597],
} as const
type Kind=keyof typeof loaves|'kringle'|'hanging'|'half'|'slice'
const trays=new WeakMap<Work,{position:number[],color:number[],uv:number[],index:number[]}>()
const {smoothstep}=T.MathUtils
const sliceLean=.593

// Make a little tile of blistered crust. Pits and flour change the colour
// and the surface relief together. The same two maps serve the entire shop.
function crust(){
  const size=128,r=random(1241840),height=new Float32Array(size*size)
  const dye=new Uint8ClampedArray(size*size*4),relief=new Uint8ClampedArray(dye.length)
  const pixel=(x:number,y:number)=>(x&(size-1))+size*(y&(size-1))
  for(let i=0;i<height.length;i++)height[i]=(r()-.5)*.49
  for(let i=0;i<1450;i++){
    const x=r()*size,y=r()*size,rad=i<137?3+11*r():.52+1.6*r()
    const depth=i<137?(r()-.5)*1.45:r()<.32?-1.14:.62
    for(let j=Math.ceil(y-rad);j<y+rad;j++)for(let k=Math.ceil(x-rad);k<x+rad;k++){
      const falloff=1-((x-k)**2+(y-j)**2)/(rad*rad)
      if(falloff>0)height[pixel(k,j)]+=depth*falloff*falloff
    }
  }
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=pixel(x,y),h=height[i],ash=clamp(h-.12,0,.8)
    dye[4*i]=167+77*h
    dye[4*i+1]=159+94*h+35*ash
    dye[4*i+2]=152+108*h+74*ash
    relief[4*i]=128+31*(height[pixel(x-1,y)]-height[pixel(x+1,y)])
    relief[4*i+1]=128+31*(height[pixel(x,y-1)]-height[pixel(x,y+1)])
    relief[4*i+2]=dye[4*i+3]=relief[4*i+3]=255
  }
  function tile(data:Uint8ClampedArray){
    const t=new T.DataTexture(new Uint8Array(data.buffer),size,size)
    t.wrapS=t.wrapT=T.RepeatWrapping
    t.generateMipmaps=true
    t.magFilter=T.LinearFilter
    t.minFilter=T.LinearMipmapLinearFilter
    t.needsUpdate=true
    return t
  }
  return new T.MeshStandardMaterial({map:tile(dye),normalMap:tile(relief),color:new T.Color().setScalar(1.41),
    vertexColors:true,roughness:.846,side:T.DoubleSide})
}

export function bread(work:Work,f:Frame,kind:Kind,u:number,bottom:number,n:number,seed:number,yaw=0,scale=1){
  let tray=trays.get(work)
  if(!tray){
    tray={position:[],color:[],uv:[],index:[]}
    trays.set(work,tray)
  }
  const {position,color,uv,index}=tray,r=random(seed)
  const dx=scale*Math.cos(yaw),dn=scale*Math.sin(yaw),start=position.length/3
  const strand=kind==='kringle'||kind==='hanging',cut=kind==='half'||kind==='slice'
  const offset=r(),phase=r()*Math.PI*2,bake=.8+r()*.42
  const sides=strand?8:kind==='roll'?14:kind==='round'?24:cut?28:16
  const pigment=new T.Color()
  function vertex(x:number,y:number,z:number,s:number,t:number){
    if(kind==='hanging')[y,z]=[-z,y]
    // Lean the slice against the heel with its bottom on the board.
    if(kind==='slice')x+=sliceLean*y
    position.push(...f.pos(u+dx*x-dn*z,bottom+scale*y,n+dn*x+dx*z))
    color.push(pigment.r,pigment.g,pigment.b)
    uv.push(offset+s/.113,phase+t/.113)
  }

  if(strand){
    // Follow one strand from one pressed-down end to the other. The
    // second pass rises over the first in the centre of the knot.
    const knots=[
      [-42,17,39],[-20,17,17],[0,9,-7],[30,11,-46],[57,11,-48],
      [72,11,-25],[64,11,8],[39,12,39],[0,13,50],[-39,12,39],
      [-64,11,8],[-72,11,-25],[-57,11,-48],[-30,11,-46],[0,31,-7],
      [20,23,17],[42,17,39],
    ].map(([x,y,z])=>new T.Vector3((x+r()*3-1.5)*.001,y*.001,(z+r()*3-1.5)*.001))
    const path=new T.CatmullRomCurve3(knots).getPoints(48)
    const gold=new T.Color(0xffbb5b),caramel=new T.Color(0xb24a17)
    let length=0
    for(let j=0;j<path.length;j++){
      const a=path[j-1]??path[j],b=path[j+1]??path[j],p=path[j]
      const angle=Math.atan2(b.z-a.z,b.x-a.x)
      length+=p.distanceTo(a)
      const end=Math.min(j,path.length-1-j)
      const rad=(.0116+.0031*smoothstep(p.z,.017,.05)+.0008*Math.sin(phase+length*93))*
        (.61+.39*smoothstep(end,0,2))
      for(let k=0;k<=sides;k++){
        const theta=Math.PI*(2*k/sides-1),side=rad*Math.sin(theta),top=Math.cos(theta)
        const h=Math.max(0,p.y+rad*.921*top)
        pigment.copy(gold).lerp(caramel,smoothstep(top,-.12,1))
          .multiplyScalar(bake*(.34+.66*smoothstep(h,0,.012))*(.93+.14*r()))
        vertex(p.x-side*Math.sin(angle),h,p.z+side*Math.cos(angle),length,theta*.012)
      }
    }
  }else{
    const [width,height,depth,edge,top,inside]=loaves[cut?'rye':kind]
    const shoulder=new T.Color(edge),crown=new T.Color(top),crumb=new T.Color(inside)
    const flour=new T.Color(0xf0ddbb)
    const rye=kind==='rye'||cut,roll=kind==='roll',round=kind==='round'
    const roundness=rye?4.1:round||roll?2:kind==='wheat'?1.76:2.48
    const cuts={
      dough:0,slice:0,round:1,half:2,wheat:4,
      rye:r()<.54?0:4,roll:Number(r()>.32),sifted:2+Math.floor(1.47*r())
    }[kind]
    const slant=cut?0:round||roll?.035:rye?.024+r()*.16:.222+r()*.152
    const dust=(round?.582:rye?.063:roll?.071:.247)*(.61+.72*r())
    const rise=height*(.936+.107*r())

    // The cross sections follow the knife so every cut has a toasted
    // lip, a narrow crease, exposed crumb, and a raised edge.
    function section(at:number,lip=0,spread=0){
      for(let k=0;k<=sides;k++){
        const angle=Math.PI*(2*k/sides-1)
        const theta=round?angle*(.38+.62*Math.abs(angle)/Math.PI):angle
        const a=Math.sin(theta),b=Math.cos(theta)
        const tear=smoothstep(b,.13+.14*Math.sin(phase+at*7),.88)
        const x=at+spread*(.64+.47*tear+.19*Math.cos(8*a+phase+at*34))
        const t=cut?x:x+(1-x*x)*(slant*a+.034*Math.sin(3*theta+phase+2*x))
        const radius=(1-Math.abs(t)**roundness)**(1/roundness)
        const wave=.028*Math.sin(phase+t*8+a*5)+.013*Math.sin(t*21-3*theta)
        const ridge=lip===-1?.069:lip===1?.036:lip===2?-.053:lip===-2?-.138:0
        const cross=round?1-smoothstep(Math.abs(theta)+.022*Math.sin(t*15+phase),.021,.151):0
        const h=Math.max(0,.353+radius*(.635*b+wave+tear*ridge-.103*cross))
        const z=depth*.5*radius*a*(1+wave)
        const streak=Math.sin(phase+11*t-3*theta)+Math.sin(7*theta+t*8)
        pigment.copy(shoulder).lerp(crown,smoothstep(h+.081*streak,.21,.87))
        if(lip===2)pigment.lerp(crumb,tear)
        else if(lip===-2)pigment.multiplyScalar(1-.66*tear)
        else{
          if(lip)pigment.multiplyScalar(1-tear*(lip===-1?.39:.18))
          pigment.lerp(flour,dust*smoothstep(streak+r(),-.25,2.38)*smoothstep(h,.28,.8))
        }
        if(cross)pigment.lerp(crumb,cross*.914)
        pigment.multiplyScalar(bake*(.22+.78*smoothstep(h,0,.26))*(.85+.29*r()))
        vertex(width*t*.5,rise*h,z,width*(t*.35+.15*Math.asin(t)),theta*depth*radius*.434)
      }
    }
    // Include a few unscored rolls, with just the irregular rise of the dough.
    let previous=-1
    function shoulderTo(x:number){
      const count=Math.ceil((x-previous)/.27)
      for(let k=1;k<count;k++)section(previous+(x-previous)*k/count)
      section(x)
      previous=x
    }
    if(cut){
      previous=kind==='slice'?-.055:-.284
      section(previous)
    }else for(const t of [-.997,-.962,-.854])shoulderTo(t)
    for(let j=0;j<cuts;j++){
      const x=(kind==='half'?.092+.421*j:((j+.5)/cuts-.5)*1.47)+(r()-.5)*.066
      const w=(rye?.048:roll||round?.161:kind==='wheat'?.077:.111)*(.81+.3*r())
      shoulderTo(x-2*w)
      section(x,-1,-w)
      section(x,-2,-.37*w)
      section(x,2,.26*w)
      section(x,1,w)
      previous=x+2*w
      section(previous)
    }
    if(kind==='slice')section(.055)
    else for(const t of [.854,.962,.997])shoulderTo(t)
  }

  const last=position.length/3-sides-1
  for(let a=start;a<last;a+=sides+1)for(let k=0;k<sides;k++){
    const i=a+k,j=i+sides+1
    index.push(i,j,i+1,i+1,j,j+1)
  }
  // Give the cut faces their own normals, grain and thin, toasted rind.
  // The cut edge is sharp even though the shoulders are smooth.
  function crumb(face:number,reverse:boolean){
    const cx=(reverse?1:-1)*loaves.rye[0]*(kind==='slice'?.055:.284)*.5
    const mid=cx+(kind==='slice'?sliceLean*.056:0)
    const c=position.length/3,centre=f.pos(u+dx*mid,bottom+.056*scale,n+dn*mid)
    const tone=new T.Color(0xe5b883)
    for(const radius of [1,.916,.572]){
      for(let j=0;j<sides;j++){
        const i=3*(face+j)
        const a=position[i]-centre[0],b=position[i+1]-centre[1],d=position[i+2]-centre[2]
        position.push(centre[0]+radius*a,centre[1]+radius*b,centre[2]+radius*d)
        pigment.copy(tone).multiplyScalar((radius===1?.207:.74+r()*.369)*bake)
        color.push(pigment.r,pigment.g,pigment.b)
        uv.push(offset+radius*(a*f.dz-d*f.dx)*9,phase+radius*b*9)
      }
    }
    pigment.copy(tone).multiplyScalar(bake)
    vertex(cx,.056,0,0,0)
    const triangle=(a:number,b:number,d:number)=>reverse?index.push(a,d,b):index.push(a,b,d)
    for(let j=0;j<sides;j++){
      const k=(j+1)%sides
      for(const row of [c,c+sides]){
        triangle(row+j,row+k,row+sides+j)
        triangle(row+k,row+sides+k,row+sides+j)
      }
      triangle(c+2*sides+j,c+2*sides+k,c+3*sides)
    }
    // Air holes in the exposed rye crumb catch the darker crust tone.
    if(reverse)return
    for(let i=0;i<97;i++){
      const a=i*2.39996,rho=Math.sqrt(r()),z=.091*rho*Math.sin(a)
      const y=.058+.047*rho*Math.cos(a),rad=.0011+.0031*r()**3
      const first=position.length/3
      pigment.setHex(i%4?0x9e6d44:0x744c2a)
      for(let j=0;j<5;j++){
        const t=2*Math.PI*j/5
        vertex(cx-.0007,y+rad*Math.sin(t),z+rad*1.231*Math.cos(t),z,y)
      }
      for(let j=1;j<4;j++)triangle(first,first+j,first+j+1)
    }
  }
  if(cut)crumb(start,false)
  if(kind==='slice')crumb(last,true)
  for(let k=1;k<sides-1;k++){
    if(!cut)index.push(start,start+k,start+k+1)
    if(kind!=='slice')index.push(last,last+k+1,last+k)
  }
}

export function finishBread(work:Work){
  const tray=trays.get(work)
  if(!tray)return
  trays.delete(work)
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(tray.position,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(tray.uv,2))
  geometry.setAttribute('color',new T.Float32BufferAttribute(tray.color,3))
  geometry.setIndex(tray.index)
  geometry.computeVertexNormals()
  const mesh=new T.Mesh(geometry,crust())
  mesh.name='Faber · brød og kringler'
  mesh.castShadow=mesh.receiveShadow=true
  work.group.add(mesh)
}

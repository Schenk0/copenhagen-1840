import * as T from 'three'
import { type Front,trades } from './designs'
import { Batch,type V,type Frame } from './geometry'
import { paint } from './materials'
import { texture } from './surfaces'
import { rod } from './moulding'
import linen from '../assets/details/rough_linen.webp'
import linenN from '../assets/details/rough_linen-n.webp'
import fifth from '../assets/papers/05.webp'
import ninth from '../assets/papers/09.webp'
import tenth from '../assets/papers/10.webp'

export const canvas=new T.MeshStandardMaterial({
  vertexColors:true,map:texture(linen,true),normalMap:texture(linenN),normalScale:new T.Vector2(.29,.29),
  roughness:.936,side:T.DoubleSide
})
// Retain the yarn, staining and weave of the blue cloth scan. The dye
// colour on each individual awning is supplied by its vertex colours.
canvas.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader
    .replace('#include <map_fragment>',`
      float yarn=dot(texture2D(map,vMapUv).rgb,vec3(.31,.52,.17));
      diffuseColor.rgb*=.415+1.31*yarn;
    `)
    .replace('#include <emissivemap_fragment>',`
      vec3 sunDirection=mat3(viewMatrix)*normalize(vec3(85.,81.,34.));
      float backlit=max(0.,-dot(normal,sunDirection));
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.184,.161,.129)*backlit;
    `)
}
const print=paint(1024,1024,g=>{
  g.textAlign='center'
  g.textBaseline='middle'
  g.fillStyle='white'
  for(let i=0;i<16;i++){
    const x=(i%8)*128+64,y=Math.floor(i/8)*128+64
    g.font=i===0?'italic 67px Georgia, serif':'bold 92px Georgia, serif'
    g.fillText('Nº0123456789abcd'[i],x,y,112)
  }
  for(const [i,t] of trades.entries()){
    const x=i%2*512+256,y=256+Math.floor(i/2)*96+46
    g.font='bold 59px Georgia, serif'
    g.fillText(t,x,y,441)
    g.lineWidth=1.6
    g.strokeStyle='white'
    for(const dy of [-34,34]){
      g.beginPath()
      g.moveTo(x-82,y+dy)
      g.lineTo(x+82,y+dy)
      g.stroke()
      g.beginPath()
      g.arc(x,y+dy,4.2,0,2*Math.PI)
      g.fill()
    }
  }
})
print.wrapS=print.wrapT=T.ClampToEdgeWrapping
export const lettering=new T.MeshStandardMaterial({
  vertexColors:true,side:T.DoubleSide,map:print,alphaTest:.35,roughness:.65
})

function strip(b:Batch,c:number,corners:V[],x:number,y:number,w:number,h:number){
  const [a,e,f,g]=corners
  const l=x/1024,r=(x+w)/1024,top=1-y/1024,base=top-h/1024
  b.tri(c,a,e,f,[l,base],[l,top],[r,top])
  b.tri(c,a,f,g,[l,base],[r,top],[r,base])
}

export function paintFront(front:Front,letters:Batch){
  const {face,key,y,base,door,w,bw,trade,fitting,entry}=front
  if(!entry)return
  const {pos}=face
  const h=base+y-.14
  if(fitting==='boardSign' && w>4.5){
    for(const side of [-1,1]){
      const x=door+(door>w*.5?-1:1)*Math.max(bw*.5,entry.width+.013)+side*.041
      const edge=(u:number,v:number)=>pos(x,h-.511+v,.782+side*u)
      strip(letters,0xf5d39a,[edge(-.383,-.085),edge(-.383,.085),edge(.383,.085),edge(.383,-.085)],
        trade%2*512,256+Math.floor(trade/2)*96,512,96)
    }
  }
  const old=key.split(':')[1]?.toLowerCase()
  if(!old||!/^\d{1,3}[a-d]?$/.test(old))return
  const label='Nº'+old
  const h0=entry.top+.028
  for(let i=0;i<label.length;i++){
    const glyph='Nº0123456789abcd'.indexOf(label[i])
    const x=door-(i-(label.length-1)*.5)*.084
    strip(letters,0x423626,[pos(x+.064,h0-.059,.194),pos(x+.064,h0+.059,.194),pos(x-.064,h0+.059,.194),pos(x-.064,h0-.059,.194)],
      glyph%8*128,Math.floor(glyph/8)*128,128,128)
  }
}

const printers=[fifth,ninth,tenth].map(src=>{
  const map=texture(src,true)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  return new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.94,color:0xfff1d5})
})

// Stage a copy of the dated issue at the place it concerns.
export function notice(g:T.Group,front:Pick<Front,'key'|'face'|'door'|'w'>,wood:Batch,iron:Batch,offset?:number){
  const {key,face,w,door}=front
  const paper=key==='Frimands:123'?1:key==='Frimands:118'?2:key==='Strand:16'?0:-1
  if(paper<0)return
  const x=offset??door+(door>w*.5?-1:1)*1.186
  const {pos}=face
  const sheet=new Batch()
  const at=(s:number,t:number)=>pos(x+(.5-s)*.458,1.197+t*.649+.011*s,
    .066+.0036*Math.sin(s*22+t*6)+.041*(1-t)**9+.008*(s*t)**4)
  wood.box(0x66442b,face,x,1.524,.022,.517,.729,.064)
  for(let i=0;i<16;i++){
    for(let j=0;j<20;j++){
      const l=i/16,r=(i+1)/16,b=j/20,t=(j+1)/20
      sheet.tri(0xffffff,at(l,b),at(l,t),at(r,t),[l,b],[l,t],[r,t])
      sheet.tri(0xffffff,at(l,b),at(r,t),at(r,b),[l,b],[r,t],[r,b])
    }
  }
  for(const s of [-1,1])iron.box(0x3c3933,face,x+.205*s,1.824,.074,.021,.022,.008)
  sheet.mesh(g,printers[paper])
}

export function shade(front:Front,linen:Batch,metal:Batch){
  const {w,bays,bw,base,y,seed,face,door,awning}=front
  if(!awning || bays<3 || front.entry?.gate)return
  const {pos}=face
  const wide=Math.min(3,bays-1)
  const l=door>w*.5?.3:bw+.242
  const r=l+bw*wide-.554
  const h=base+y-.293
  const reach=1.68+(seed%4)*.123
  const fall=Math.min(1.25,h-2.411)
  for(const x of [l,r]){
    rod(metal,0x484333,pos(x,h-1.189,.074),pos(x,h-fall,reach),.023)
    rod(metal,0x524637,pos(x,h,.059),pos(x,h-fall,reach),.023)
  }
  rod(metal,0x474037,pos(l-.066,h-fall,reach),pos(r+.066,h-fall,reach),.032)
  const stripes=Math.ceil((r-l)/.212)
  const point=(k:number,t:number)=>{
    const x=l+(r-l)*(k/stripes)
    const sag=(.168+.012*Math.sin(16.1*x))*4.*t*(1.-t)+.04*Math.sin(k*2.519)*t
    return pos(x,h-fall*t-sag,.046+t*reach)
  }
  for(let j=0;j<stripes;j++){
    const c=j%2||seed%3===1?0xfff2d5:seed%4===0?0x749290:seed%4===1?0xc19479:0xe9ddb6
    for(let i=0;i<6;i++)linen.quad(c,point(j,i/6),point(j,(i+1)/6),point(j+1,(i+1)/6),point(j+1,i/6),.21,.38)
    const a=point(j,1),b=point(j+1,1)
    linen.quad(c,a,[a[0],a[1]-.12,a[2]],[b[0],b[1]-.12,b[2]],b,.21,.122)
  }
}

/** Short canvas sun blinds seen on both banks in the summer views. */
export function blind(linen:Batch,metal:Batch,f:Frame,u:number,width:number,h:number,drop:number,seed:number){
  const r=drop*.736
  const p=(j:number,i:number)=>{
    const s=i/8,t=j/12
    const ripple=Math.sin(25*t+1.8*s)*.012+Math.cos(39*t+seed)*.011
    return f.pos(u+width*(t-.5),h-drop*s-.079*s*(1-s)*4+ripple*(.25+s),.084+r*s+ripple)
  }
  for(const s of [-1,1]){
    const x=u+width*.50*s
    rod(metal,0x685746,f.pos(x,h-drop-.189,.073),f.pos(x,h-drop,.079+r),.021)
    rod(metal,0x917455,f.pos(x,h,.084),f.pos(x,h-drop,.079+r),.009)
  }
  rod(metal,0x946c47,p(0,8),p(12,8),.033)
  const c=[0xe9dbbc,0xdac6a6,0xe8dfce,0xe3d3b5][seed%4]
  for(let j=0;j<12;j++){
    const u=j*width/12,v=(j+1)*width/12,length=Math.hypot(drop,r)
    for(let i=0;i<9;i++){
      const lo=i*length/8,hi=i<8?(i+1)*length/8:length+.156
      const a=p(j,i),b=p(j+1,i)
      const l:V=i<8?p(j,i+1):[a[0],a[1]-.156,a[2]+.025]
      const r:V=i<8?p(j+1,i+1):[b[0],b[1]-.156,b[2]+.025]
      linen.tri(c,a,l,r,[u,lo],[u,hi],[v,hi])
      linen.tri(c,a,r,b,[u,lo],[v,hi],[v,lo])
    }
  }
}


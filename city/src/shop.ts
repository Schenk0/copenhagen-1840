import supplement from '../assets/papers/supplement.webp'
import {postings} from './notices/plan'
import type {MarketCloth,ClothPoint} from './marketCloth'
import * as T from 'three'
import { type Front,trades } from './designs'
import {along,Batch,type V,type Frame} from './geometry'
import {lights} from './facade'
import { paint } from './materials'
import { texture } from './surfaces'
import { rod } from './moulding'
import {blade,drawDevices} from './shopSigns'
import {shopTrim} from './shopTrim'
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
  drawDevices(g)
  g.save()
  g.scale(.5,.5)
  for(let i=0;i<16;i++){
    const x=(i%8)*128+64,y=Math.floor(i/8)*128+64
    g.font=i===0?'italic 67px Georgia, serif':'bold 92px Georgia, serif'
    g.fillText('Nº0123456789abcd'[i],x,y,112)
  }
  g.restore()
  g.font='bold 54px Georgia, serif'
  for(const [i,name] of ['J. D. FABER','P. R. KOCH'].entries())g.fillText(name,768,32+i*64,462)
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

export function paintFront(front:Front,letters:Batch,wood:Batch){
  const {face,key,y,base,door,w,bw,trade,fitting,entry}=front
  if(!entry)return
  const {pos}=face
  const trimmed=shopTrim(front,letters,wood)
  const h=base+y-.14
  if(front.lane?.lot===124||front.lane?.lot===121){
    const baker=front.lane.lot===124
    const rail=entry.top-entry.rise-(entry.rise?.047:.473)
    const radius=entry.half-.054
    const c=baker?0x314335:0x293f3c
    wood.box(c,face,door,rail,.082-entry.depth,radius*2,.183,.097)
    for(const s of [-1,1])wood.box(0xb68b49,face,door,rail+s*.083,.134-entry.depth,radius*2,.013,.018)
    const at=(u:number,v:number)=>pos(door-u,rail+v,.143-entry.depth)
    strip(letters,0xffdf9f,[at(-radius,-.078),at(-radius,.078),at(radius,.078),at(radius,-.078)],
      512,baker?0:64,512,64)
  }
  if(fitting==='boardSign' && w>4.5){
    for(const side of [-1,1]){
      const x=door+(door>w*.5?-1:1)*Math.max(bw*.5,entry.width+.013)+side*.041
      const edge=(u:number,v:number)=>pos(x,h-.511+v,.782+side*u)
      strip(letters,0xf5d39a,[edge(-.383,-.085),edge(-.383,.085),edge(.383,.085),edge(.383,-.085)],
        trade%2*512,256+Math.floor(trade/2)*96,512,96)
    }
  }
  // The trade reads from the opposite pavement as well as end-on
  // from a hanging board. The gilding follows each painted fascia.
  if(trade>=0&&front.counter){
    const finish=[0x30443d,0x542a22,0x253339,0x514031,0x363824][front.seed%5]
    const gilt=[0xe9c87d,0xf5dfaa,0xecc481][front.seed%3]
    const u=bw*(front.counter.bay+.5)
    const span=Math.min(3.43,2*Math.min(u,w-u)-.348)
    const lift=h+.137
    const frontY=.255
    wood.box(finish,face,u,lift,.124,span,.526,.206)
    for(const side of [-1,1]){
      wood.box(finish,face,u,lift+side*.258,.161,span+.08,.047,.18)
      wood.box(gilt,face,u,lift+side*.216,.231,span-.065,.019,.016)
      wood.box(gilt,face,u+side*(span*.5-.062),lift,.231,.019,.439,.016)
    }
    const l=u+span*.43,r=u-span*.43
    strip(letters,gilt,[pos(l,lift-.192,frontY),pos(l,lift+.192,frontY),pos(r,lift+.192,frontY),pos(r,lift-.192,frontY)],
      trade%2*512,256+Math.floor(trade/2)*96,512,96)
  }
  const old=key.split(':')[1]?.toLowerCase()
  if(!old||!/^\d{1,3}[a-d]?$/.test(old))return
  // Plot 114 was divided in 1817. Fit the number of the corner house
  // within the projecting keystone on the square.
  const arch=key==='Frimands:114'
  const label='Nº'+old+(arch?'a':'')
  const h0=entry.top+(arch?.142:.028),n=arch?.27:trimmed?.226:.194
  const scale=arch?.632:1
  for(let i=0;i<label.length;i++){
    const glyph='Nº0123456789abcd'.indexOf(label[i])
    const x=door-(i-(label.length-1)*.5)*.084*scale
    const dx=.064*scale,dy=.059*scale
    strip(letters,0x423626,[pos(x+dx,h0-dy,n),pos(x+dx,h0+dy,n),pos(x-dx,h0+dy,n),pos(x-dx,h0-dy,n)],
      glyph%8*64,Math.floor(glyph/8)*64,64,64)
  }
}

function printed(src:string){
  const map=texture(src,true)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  return new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.94,color:0xfff1d5})
}
const printers={auction:printed(fifth),brewery:printed(ninth),shoes:printed(tenth),sale:printed(supplement)}

// The gate and shop in Løvstræde carry large, closely printed sheets.
// Pay for their first GPU upload before the sprint down the street.
export const openingNotices=[printers.brewery.map!,printers.shoes.map!]

// Stage a copy of the dated issue at the place it concerns.
export function notice(g:T.Group,key:string,wood:Batch,iron:Batch){
  const board=postings.get(key)
  if(!board)return
  const {id,face,x,n,y}=board
  const {pos}=face
  if(id==='brewery'){
    // A barley sheaf above the barrels, on the pier facing Faber's shop.
    const sign=new Batch()
    blade(wood,sign,face,2.2,3.126,'wheat',0x663121)
    sign.mesh(g,lettering,false)
  }
  const sheet=new Batch()
  const at=(s:number,t:number)=>pos(x+(.5-s)*.458,y+1.197+t*.649+.011*s,
    n+.066+.0036*Math.sin(s*22+t*6)+.041*(1-t)**9+.008*(s*t)**4)
  wood.box(0x66442b,face,x,y+1.524,n+.022,.517,.729,.064)
  for(let i=0;i<16;i++){
    for(let j=0;j<20;j++){
      const l=i/16,r=(i+1)/16,b=j/20,t=(j+1)/20
      sheet.tri(0xffffff,at(l,b),at(l,t),at(r,t),[l,b],[l,t],[r,t])
      sheet.tri(0xffffff,at(l,b),at(r,t),at(r,b),[l,b],[r,t],[r,b])
    }
  }
  for(const s of [-1,1])iron.box(0x3c3933,face,x+.205*s,y+1.824,n+.074,.021,.022,.008)
  const edition=id==='brewery'||id==='auction'?id:id==='vogn'||id==='hoppe'||id==='svane'?'sale':'shoes'
  sheet.mesh(g,printers[edition])
}

// The directory puts Haase on this plot. The choice of windows and
// the colours of the cloth hung outside them are an interpretation.
function clothMerchant(front:Front,linen:MarketCloth,metal:Batch){
  const {face,bw,base,h,floors}=front
  const {y,head}=lights(base,(h-base)/floors,0,floors)
  const x=bw*6
  const rack=along(face.point(x,0),face.point(x,1))
  const v=head-.208
  const iron=0x433730
  metal.box(iron,face,x,v+.17,.161,.102,.626,.118)
  rod(metal,iron,rack.pos(.163,v,0),rack.pos(1.386,v,0),.029)
  rod(metal,iron,rack.pos(.147,v+.426,0),rack.pos(1.032,v,0),.018)
  rod(metal,0xb18a42,rack.pos(1.31,v,0),rack.pos(1.384,v,0),.059,8)
  // A length of madder cloth faces the walk down the alley. Its lower
  // edge clears the footway, the shorter pieces lie against the cases.
  linen.hanging(rack,.807,v-.013,0,1.08,1.534,0)
  for(const [bay,dye,drop] of [[5,0x354e6a,.837],[6,0xe3c799,.68]]){
    const u=(bay+.5)*bw
    const h=y+.442
    rod(metal,0x806041,face.pos(u-.643,h,.451),face.pos(u+.643,h,.451),.023)
    for(const s of [-1,1]){
      const a=u+s*.573
      rod(metal,iron,face.pos(a,h,.316),face.pos(a,h,.489),.021)
    }
    // Two rows around the dowel hold the fold still. Leave the hem
    // loose enough to flutter without entering the window glass.
    for(const [dx,width,length,field] of [[-.23,.676,drop,dye],[.368,.406,drop-.221,bay===5?0xefe2c4:0xb47737]]){
      const trim=field===0x354e6a?0xf9eccd:0x743c31
      linen.patch(18,8,width,{field,trim,braid:4},(s,t)=>{
        const arc=Math.min(1,4*t)*Math.PI
        const hang=Math.max(0,(4*t-1)/3)
        const fold=Math.sin(18*s+.66*hang+bay)+.43*Math.sin(29*s-1.6*hang)
        const n=.451-.031*Math.cos(arc)+hang*(.055+.039*fold)
        const y=h+.031*Math.sin(arc)-hang*(length+.021*fold)
        return {p:face.pos(u+dx+width*(s-.5),y,n),grain:[s*width,arc*.031+hang*length],
          hem:length*(1-hang),slack:.395*hang*hang}
      })
    }
  }
}

// The rod at the front stays straight. Wind can lift the belly of the
// cloth and catch the valance below it. A projecting box needs a return
// over its roof so the shade clears the glass and the wooden cornice.
export function shade(front:Front,linen:MarketCloth,metal:Batch){
  const {w,bays,bw,base,y,seed,face,door,awning,hasBay,lane}=front
  if(lane?.lot===53&&front.entry?.gate)clothMerchant(front,linen,metal)
  if(lane?.lot===124){
    const sill=lights(base,(front.h-base)/front.floors,0,front.floors).y
    linen.throw(face,3.5*bw-.341,sill+.026,.108,.607,.526,3)
  }
  // Faber's view of Ulfeldts Plads shows a striped shade below Wahl's
  // inscription. Carry it over the entrance and four display windows.
  const books=front.address?.lot===118
  if((!awning&&!books)||bays<3||front.entry?.gate)return
  const {pos}=face
  const wide=books?5:Math.min(3,bays-1)
  const l=books?bw+.13:door>w*.5?.3:bw+.242
  const width=bw*wide-(books?.361:.554)
  const h=base+y-.273
  const rear=hasBay?.421:.083
  const reach=books?1.914:1.527+(seed%4)*.123
  const fall=Math.min(1.31,h-2.455)
  const length=Math.hypot(reach-rear,fall)
  const shop=lane?.lot
  const tints=[0x8a4d38,0x32475b,0x94642f,0x465947,0x813e34]
  const spec={
    field:books?0xf3e7c7:[0xe8dbc4,0xe6d4b0,0xdfd5c3,0xeee0c4][seed%4],
    trim:books?0x183939:shop===124?0x9d4833:tints[seed%tints.length],
    braid:books?2:shop===124?6:shop===52?3:seed%5===1?2:seed%2,
  }
  const {sin,cos,PI}=Math
  for(const x of [l,l+width]){
    const edge=pos(x,h-fall-.021,reach)
    rod(metal,0x484333,pos(x,h-1.184,.056),edge,.019)
    rod(metal,0x574a37,pos(x,h-.034,rear),edge,.015)
    if(hasBay){
      rod(metal,0x514637,pos(x,h-.028,.026),pos(x,h-.028,rear),.025)
      rod(metal,0x514637,pos(x,h-.398,.022),pos(x,h-.028,rear),.018)
    }
    for(const dy of [-1.184,-.03])metal.box(0x443928,face,x,h+dy,.035,.092,.183,.058)
  }
  for(const [d,n] of [[fall,reach],[0,rear]]){
    rod(metal,0x67513a,pos(l-.057,h-d-.031,n),pos(l+width+.057,h-d-.031,n),.029)
  }
  const folds=Math.round(width/.39)
  const drop=books?.212:shop===124?.217:.136+.016*(seed%4)
  const edge=(u:number,v:number,t=0):ClothPoint=>{
    const a=sin(PI*u)
    const b=sin(PI*v)
    const x=width*u
    const belly=a*b
    const crease=sin(PI*(x*4.73+v*.47)+seed)*.015+sin(PI*(x*7.27-u-v*.43))*.006
    const drape=.085+.042*sin(2*PI*u+seed)+.041*sin(PI*u)
    const curl=cos(17.37*x)+.43*sin(35.39*x-2*t+seed)
    const dropHeight=drop+(shop===124?.048*cos(folds*2*PI*u):seed%3===0?.025*cos(folds*2*PI*u):.008*curl)
    const dy=b*(.018+crease)+belly*(drape+crease)+t*dropHeight
    const n=rear+(reach-rear+.038)*v+t*(.036+.022*curl*a)
    return {
      p:pos(l+x,h-fall*v-dy,n),grain:[x,length*v+t*drop],
      hem:(1-v)*length+(1-t)*drop,slack:belly*.256+t*(.29+.26*a),
    }
  }
  const steps=folds*7
  if(hasBay)linen.patch(steps,1,width,spec,(u,v)=>({
    p:pos(l+width*u,h+.013*(1-v),.034+(rear-.034)*v),
    grain:[width*u,rear*(v-1)],hem:length+drop,slack:0,
  }))
  linen.patch(steps,10,width,spec,edge)
  linen.patch(steps,4,width,spec,(u,v)=>edge(u,1,v))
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


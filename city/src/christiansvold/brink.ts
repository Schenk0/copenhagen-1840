import * as T from 'three'
import {mix} from '../defence/topography'
import {pt,local as field} from '../frelsers/site'
import {position} from '../gates/site'
import {along,clamp,dist,random,type Frame,type P} from '../geometry'
import {waterline} from '../landing'
import {Work} from '../mason'
import {plant,Row,sway} from '../rosenborg/plants'
import type {Bed} from '../rosenborg/thicket'
import {local} from '../rosenborg/walks'
import {texture} from '../surfaces'
import shingle from '../../assets/rosenborg/grass_path_2.webp'
import shingleN from '../../assets/rosenborg/grass_path_2-n.webp'
import {amager,surface,towardsHolmen,towardsTown} from './site'
import {outer} from './crossing'
import {western,eastern} from './redan'

const {abs,sin,cos,PI}=Math
const banks=[towardsTown.slice(0,8),towardsHolmen.slice(0,5)]

// In Rawert's 1837 watercolour the darker clumps follow the break of slope,
// with a few strays on the face. Keep the line of fire over the moat clear.
export function thorns(plants:Bed[]){
  const r=random(183704)
  for(const bank of banks)for(let i=1;i<bank.length;i++){
    const a=bank[i-1],b=bank[i],length=dist(a.bank,b.bank)
    for(let d=i===1?3.1:.3;d<length;d+=2.686+r()*(i>3?5.617:2.387)){
      const cover=sin(d*.223+b.lip[0])+.381*sin(d*.64+a.lip[1])
      if(cover<-.358&&r()<.878)continue
      const high=r()<.119
      const n=high?.33+r()*.3:.814+r()*.113
      const size=high?.514:.613+cover*.271+r()*.387
      const count=high?3:3+Math.floor(r()*2.9)
      for(let j=0;j<count;j++){
        const t=clamp((d+r()*4.127-2.067)/length,0,1)
        const p=mix(mix(a.lip,b.lip,t),mix(a.bank,b.bank,t),n+.142*r()-.071)
        const y=surface(...p)
        if(y===undefined)continue
        const [u,v]=local(pt(...p))
        plants.push({u,n:v,y:y-.137,w:.674+.924*size,h:size*(.519+.364*r()),
          angle:PI*2*r(),gain:.665+r()*.57,tone:r()<.206?0xc2be73:0xa3bc72})
      }
    }
  }
  // Follow the base of the redoubts. The open yard has no bank height.
  for(const ring of [western,eastern])for(const [i,a] of ring.entries()){
    const b=ring[(i+1)%ring.length],f=along(a,b)
    for(let d=2;d<dist(a,b)-2;d+=3.056+r()*2.732){
      if(sin(.365*d+f.x)<-.193)continue
      for(let j=0;j<4;j++){
        const p=f.point(d+2*r()-1,.65+1.53*r())
        const y=surface(...field(p))
        if(y===undefined)continue
        const [u,n]=local(p)
        plants.push({u,n,y:y-.128,w:.724+.748*r(),h:.271+.473*r(),
          angle:PI*2*r(),gain:.731+.467*r(),tone:r()<.25?0xbcc270:0xadbd76})
      }
    }
  }
}

type Stem={at:P;w:number;h:number;angle:number;gain:number}
function reeds(parent:T.Group,name:string,beds:Stem[]){
  const leaf=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  leaf.userData.outdoors=true
  leaf.onBeforeCompile=sway
  const row=new Row(parent,'Stadsgraven · '+name,plant(name),leaf,beds.length,false)
  for(const {at,w,h,angle,gain} of beds)
    row.add(...local(at),angle,w,h,0xffffff,gain,waterline-.138)
  row.upload()
}

// Offset both ends of a face along the angle bisectors. Neighbouring
// strips then agree all the way down the slope, even at a salient.
function turn(a:Frame,b:Frame){
  return (a.dx*b.dz-a.dz*b.dx)/(1+a.dx*b.dx+a.dz*b.dz)
}

// The surveyed ditch is edged by a vertical wall. Keep its dry side and
// walking line. Follow the actual shore across the throat of the bridge,
// where the gate's bank profile veers inland towards the stonework.
export function ditch(parent:T.Group){
  const w=new Work(),r=random(183706)
  const grasses:Stem[]=[],rushes:Stem[]=[]
  const throat=amager.width*.5+2.21
  const xyz:number[]=[],uv:number[]=[],rgb:number[]=[],index:number[]=[]
  const paint=new T.Color(),stain=new T.Color()
  function clearance(span:typeof amager,at:P){
    const [u,n]=position(span,at)
    return Math.hypot(u,n-clamp(n,0,span.length))
  }
  function shore(bank:P[],closed=false,near=false){
    const faces=bank.slice(1).map((b,i)=>along(bank[i],b))
    const bridge=banks[1].length-2
    let s=0,last=-1
    for(const [i,f] of faces.entries()){
      const len=dist(bank[i],bank[i+1])
      const steps=Math.ceil(len/(near&&abs(i-bridge)<=2?1.048:closed?1.417:1.624))
      const start=i||closed?-turn(faces.at(i-1)!,f):0
      const end=i+1<faces.length||closed?turn(f,faces[(i+1)%faces.length]):0
      for(let j=i?1:0;j<=steps;j++){
        const u=len*j/steps,p=f.point(u,0)
        const side=Math.min(clearance(amager,p),clearance(outer,p))
        if(side<throat){
          last=-1
          continue
        }
        const d=closed&&j===steps&&i===faces.length-1?0:s+u,skew=start+(end-start)*u/len
        const point=(h:number,n:number)=>f.pos(u+skew*n,h,n)
        // Fine sediment and larger reed beds in the sheltered corners.
        // Carry the same contours past each bend. Leave the shoulders bare.
        const shelter=Math.max(0,start*1.6-u/18,-end*1.6-(len-u)/18)
        const taper=closed?1:Math.min(d/13,i===faces.length-1?(len-u)/13:1)
        const spread=clamp(Math.min((side-throat)/6,taper),0,1)
        const swale=sin(.139*d+1.723*sin(.057*d)+.243*cos(.11*d))+.416*cos(.359*d)+.158*sin(.687*d)
        const tuft=sin(.287*d)+.429*sin(.731*d)+.198*cos(1.347*d)
        const cover=clamp(.103+.63*swale+.183*tuft+.827*shelter,0,1)*spread
        const finger=clamp(.482+.331*swale+.319*tuft+.313*shelter,0,1)
        const toe=.489+(near?1:closed?.528:.742)*spread*(1.053+2.472*finger+1.549*cover+.168*sin(d*1.583))
        const rim=.043+spread*(.142+.111*finger+.041*cos(1.257*d))
        const lip=.302+spread*(.179+.471*finger)
        const height=waterline+.214+.099*tuft
        const first=xyz.length/3
        function add(h:number,n:number,c:number,damp:number){
          const [x,y,z]=point(h,n)
          const k=xyz.length/3-first
          xyz.push(x,y,z)
          uv.push(x*.324,z*.324)
          paint.setHex(c).lerp(stain.setHex(damp),cover).multiplyScalar(1+.119*tuft)
          rgb.push(paint.r,paint.g,paint.b)
          if(k&&last>=0)index.push(last+k-1,first+k-1,first+k,last+k-1,first+k,last+k)
        }
        add(.006,-1.621-.288*tuft,0xbec771,0x829857)
        add(.033+.097*spread,-.429-.286*swale,0xd1d88c,0x87963f)
        add(rim,lip,0xd5cc87,0x94b34d)
        add(-.37+.67*rim,lip+.45*(toe-lip),0xfde5b7,0xa7a663)
        add(-.853+.386*rim,lip+.741*(toe-lip),0xffedc9,0xc0ad76)
        add(height,toe,0xdfc9a1,0x8b8852)
        add(waterline-.364,toe+.344,0x64513c,0x4b4935)
        last=first
        if(cover>.313){
          for(let l=0;l<(near?3:2);l++){
            if(cover<.313+l*.28||r()>.33+.643*cover)continue
            const depth=toe+.219+1.492*l+r()*.96
            const at=f.point(u+skew*depth+r()*.627,depth)
            if(!near&&Math.min(clearance(amager,at),clearance(outer,at))<throat+.5)continue
            const set=r()<.143?rushes:grasses
            set.push({at,angle:PI*2*r(),
              w:1.346+.926*r(),h:.793+.391*cover+.324*r(),gain:.836+.614*r()})
          }
        }
        if(cover>.349||spread<.92||r()>.297)continue
        const stone=w.stone,scale=.12+.317*r()
        const crown=point(height+.49*scale,toe-.187)
        const edge=(j:number)=>f.pos(u+skew*toe+scale*cos(PI*j/3),height-scale*(.39+.72*sin(PI*j/3)),toe-.172+scale*sin(PI*j/3))
        for(let l=0;l<6;l++)stone.tri(l%2?0x685f4a:0x716955,crown,edge(l),edge(l+1))
      }
      s+=len
    }
  }
  const main=[...banks[1].slice(1).reverse(),...banks[0].slice(1)].map(a=>pt(...a.bank))
  shore(main,false,true)
  for(const ring of [western,eastern])shore([ring[0],...ring.slice().reverse()],true)
  // Continue the Amager salt meadow from the end of udkant78/marsh.
  shore([[1074,991],[1091,884],[1084,812],[1119,770],[1183,780],[1229,740],[1307,729]])
  const soil=new T.MeshStandardMaterial({map:texture(shingle,true),normalMap:texture(shingleN),
    roughness:.963,vertexColors:true,side:T.DoubleSide})
  soil.userData.outdoors=true
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(index)
  g.computeVertexNormals()
  const bankFace=new T.Mesh(g,soil)
  bankFace.receiveShadow=true
  bankFace.name='Bred ved Amagerport'
  w.group.add(bankFace)
  reeds(w.group,'tagror',grasses)
  reeds(w.group,'dunhammer',rushes)
  w.finish(parent,'Stadsgraven ved Amagerport',amager.point(0,51),386)
}

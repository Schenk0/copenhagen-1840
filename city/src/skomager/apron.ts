import * as T from 'three'
import type {armature} from '../costume'

type Rig=ReturnType<typeof armature>
const {abs,sin,cos,exp,PI}=Math
const {smoothstep,lerp}=T.MathUtils
const bell=(n:number)=>exp(-n*n)

// Cut in millimetres. The bib follows the coat's two blends, while the
// heavy lap is patterned over both knees in the cobbler's seated pose.
function cut({pelvis,spine,chest}:Rig){
  const pos:number[]=[],uv:number[]=[],role:number[]=[],colour:number[]=[]
  const joints:number[]=[],weights:number[]=[],indices:number[]=[]
  const p=new T.Vector3(),sit=new T.Vector3(7,569,-11)
  const inverse=new T.Quaternion().setFromEuler(new T.Euler(.053,.028,0)).invert()
  function vertex(x:number,y:number,z:number,u:number,v:number,shade:number,lap=false){
    p.set(x,y,z)
    if(lap)p.sub(sit).applyQuaternion(inverse).multiplyScalar(.001).add(pelvis.position)
    else p.multiplyScalar(.001)
    const lower=lap||y<1126
    const f=lap?0:lower?smoothstep(y,1011,1157):smoothstep(y,1123,1328)
    joints.push(lower?pelvis.index:spine.index,lower?spine.index:chest.index,0,0)
    weights.push(1-f,f,0,0)
    pos.push(p.x,p.y,p.z)
    uv.push(u*.001,v*.001)
    role.push(8.5/32,20.5/128)
    const rub=shade*(1+.024*sin(u*.122+v*.097)*cos(v*.137)+.029*cos(.058*u+.031*v))
    colour.push(160*rub,112*rub,72*rub,255)
  }
  function panel(width:number,height:number,stitch:(i:number,j:number)=>void){
    const base=pos.length/3
    for(let j=0;j<height;j++)for(let i=0;i<width;i++){
      const n=base+i+j*width
      stitch(i,j)
      if(j&&i)indices.push(n-width-1,n-1,n-width,n-width,n-1,n)
    }
  }

  // With the top edge drawn up at its corners the folds fan down into
  // the waist. Leave space over the raised lapels and the coat buttons.
  const bib=[
    [1379,107,154,127],[1375,108,155,128],[1368,109,158,129],
    [1350,110,163,134],[1326,113,164,137],[1302,116,166,135],
    [1278,119,164,128],[1253,122,162,117],[1232,125,161,110],
    [1211,128,157,104],[1188,133,145,92],[1168,138,137,87],
    [1147,144,131,75],[1125,151,131,61],[1108,157,128,51],
    [1085,162,126,37],[1065,168,131,31],[1040,176,139,28],
  ]
  // Depth from the stool, half-width, crest over either thigh, sag in
  // the middle, drop over the outer side and distance down the hide.
  const skirt=[
    [177,214,654,660,3,61,407],[205,235,644,649,9,65,451],
    [239,248,641,648,19,66,487],[271,259,630,638,29,69,523],
    [303,268,625,633,38,77,557],[335,276,619,628,43,91,593],
    [370,283,614,626,48,107,630],[405,286,606,620,54,112,668],
    [435,287,595,607,55,111,701],[461,288,579,591,42,110,732],
    [483,289,557,573,29,107,761],[503,290,528,546,18,98,791],
    [516,290,493,517,10,83,835],[522,288,445,471,5,63,879],
    [521,286,397,426,2,48,925],[516,283,362,396,0,31,967],
    [517,282,353,387,0,27,976],[518,282,350,384,0,26,979],
  ]
  const width=49
  panel(width,bib.length+skirt.length,(i,j)=>{
    const t=i/(width-1)*2-1,k=abs(t)
    const u=sin(t*1.433)/sin(1.433),a=abs(u)
    const edge=i===0||i===width-1||j===0||j===bib.length+skirt.length-1
    const seam=k>.95||j===1||j===bib.length+skirt.length-2
    const line=edge?.71:seam?1.14:1
    if(j<bib.length){
      const [y,w,front,outer]=bib[j],h=(1379-y)/339
      const crease=bell((a-.747+h*.141)/.083)-.61*bell((a-.626+h*.081)/.085)
      const ridge=sin(13*u+5*h+.74)*sin(PI*h)
      const z=lerp(front,outer,u*u*(.49+.51*u*u))+2.7+3.2*bell((y-1300)/96)+3.9*crease+2.1*ridge
      const fall=lerp(-8,4,a*a)*(1-h)-3*h*cos(5*u)
      const wear=.944+.043*ridge+.042*crease-.108*h+.071*bell((u+.42)*3)
      vertex(w*u,y+fall,z,190*u,1379-y,wear*line)
    }else{
      const [z,w,right,left,sag,drop,d]=skirt[j-bib.length]
      const b=smoothstep(d,402,802),hem=smoothstep(d,758,970)
      const fold=sin(u*14+b*2.7+.66)+.59*sin(27*u+5*b-.43)
      const curl=smoothstep(d,667,973)*smoothstep(k,.634,1)
      const drape=drop*k**4.4
      const top=lerp(right,left,smoothstep(u,-.28,.28))-sag*bell(u/.344)
      const worn=bell((d-609)/108)*bell((u-.34)/.447)
      const y=top-drape+fold*(1.7+hem*6)+hem*(7*cos(5*u)-6*sin(8*u))+curl*(42-7*u)
      const depth=z-((1-b)*64+23)*k*k+hem*(fold*12+sin(7*u)*9+10)-42*curl
      const wear=.928-.142*bell(u/.37)*b-.155*k*k+.128*worn+.044*fold
      vertex(w*u,y,depth,300*u,d,wear*line,true)
    }
  })

  // The neck strap passes over the shoulder just outside the collar.
  const neck=[
    [85,1348,160],[85,1367,155],[85,1391,138],[88,1419,121],
    [92,1448,102],[101,1466,77],[109,1478,44],[115,1491,13],
    [115,1490,-17],[110,1480,-49],[100,1463,-79],[81,1453,-99],
    [51,1454,-114],[23,1455,-121],[0,1456,-122],
  ]
  for(const s of [-1,1])panel(5,neck.length,(i,j)=>{
    const [x,y,z]=neck[j],k=(i-2)*.5
    const turn=smoothstep(j,8,12),arc=j*PI/12
    vertex(s*(x+11*k*(1-turn)),y-11*k*turn+sin(arc)*1.6*(1-k*k),
      z+cos(arc)*2*(1-k*k)-6*k*(1-smoothstep(j,1,3)),11*k,j*29,k===0?.958:abs(k)<1?1.08:.758)
  })
  // Narrow leather ties drawn around the small of his back.
  panel(7,49,(i,j)=>{
    const angle=1.09+(2*PI-2.18)*j/48,r=(i-3)/3
    const bulge=2.2*(1-r*r)
    vertex((168+bulge)*sin(angle),1101+r*10+3.1*cos(2*angle),
      (130+bulge)*cos(angle)-6,i*4,j*13,abs(r)===1?.651:.829)
  })
  // Crossed ends tucked under the knot, with the longer one hanging
  // over the coat seam. They take the bend of the waist as he leans.
  for(const s of [-1,1])panel(5,10,(i,j)=>{
    const t=j/9,k=(i-2)/2,twist=sin(PI*t)
    vertex(38+s*(25*twist+22*t)+8*k,1099-(78+14*s)*t+s*k*(3+2*twist),
      -141-10*twist+3*k*sin(6*t)+6*t*s,10*k,j*14,.862-.14*k*k)
  })
  panel(7,11,(i,j)=>{
    const angle=j*.568-.94,k=(i-3)/3
    vertex(38+11*k+5*sin(angle),1099+15*sin(angle)-3*k,
      -134-22*cos(angle)+2*k*k,i*5,j*9,.96-.11*k*k)
  })
  const g=new T.BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('uv1',new T.Float32BufferAttribute(role,2))
  g.setAttribute('color',new T.Uint8BufferAttribute(colour,4,true))
  g.setAttribute('skinIndex',new T.Uint8BufferAttribute(joints,4))
  g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  g.computeVertexNormals()
  return g
}

let leather:T.BufferGeometry|undefined
export function apron(actor:T.SkinnedMesh,pose:Rig){
  const hide=new T.SkinnedMesh(leather??=cut(pose),actor.material)
  hide.bind(actor.skeleton,actor.bindMatrix)
  hide.boundingSphere=actor.boundingSphere
  hide.boundingBox=actor.boundingBox
  hide.castShadow=hide.receiveShadow=true
  hide.layers.enable(1)
  actor.add(hide)
}

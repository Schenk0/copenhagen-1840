import {collectRelief} from './theatre/figures'
import * as T from 'three'
import model from '../../assets/kongens/hesten.glb'
import {along,dist,type Batch,type P,type V} from '../geometry'
import {loadModel} from '../models'
import {rod} from '../moulding'
import {metal} from '../siding'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {barrier} from '../world'
import {fence,horse,middle,openings,posts} from './site'

let figures:T.Group

export async function loadMonument(){
  ;[figures]=await Promise.all([loadModel(model),collectRelief()])
  // Corrosion greys the lead. Traces of the original warm surface
  // survive on projecting edges where the light catches the modelling.
  const lead=new T.MeshStandardMaterial({map:metal.map,metalness:.417,roughness:.571,
    vertexColors:true,side:T.DoubleSide})
  lead.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 modelPoint;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>',`
      #include <begin_vertex>
      modelPoint=(modelMatrix*vec4(transformed,1.)).xyz;
    `)
    shader.fragmentShader='varying vec3 modelPoint;\n'+shader.fragmentShader.replace(
      '#include <map_fragment>',`
      vec2 uv0=vec2(dot(modelPoint.xz,vec2(.657,.801)),modelPoint.y+modelPoint.x*.063);
      float stain=texture2D(map,uv0*.427).r;
      float pits=texture2D(map,uv0*2.813).g;
      float patina=smoothstep(.096,.199,stain+.731*pits);
      vec3 tone=mix(vec3(.073,.074,.068),vec3(.132,.111,.072),patina);
      diffuseColor.rgb*=tone*(.911+1.231*pits+stain);
    `)
  }
  figures.rotation.y=-Math.atan2(horse.dz,horse.dx)
  figures.position.set(...horse.pos(0,3.137,0))
  figures.traverse(obj=>{
    if(obj instanceof T.Mesh){
      obj.material=lead
      obj.castShadow=obj.receiveShadow=true
      obj.layers.enable(1)
    }
  })
}

const soot=0x433e37, brass=0x917349
function plinth(b:Batch){
  // Round the four corners, carrying the profile right around the shaft.
  function rim(c:number,x:number,n:number,r:number,profile:P[]){
    let previous:V[]=[]
    for(const [h,d] of profile){
      const ring:V[]=[]
      for(let j=0;j<4;j++){
        const a=(j===0||j===3?1:-1)*(x-r)
        const z=(j<2?1:-1)*(n-r)
        for(let i=0;i<=6;i++){
          const t=(j+i/6)*Math.PI/2
          ring.push(horse.pos(a+(r+d)*Math.cos(t),h,z+(r+d)*Math.sin(t)))
        }
      }
      if(previous.length)ring.forEach((v,i)=>{
        const k=(i+1)%ring.length
        b.quad(c,previous[i],v,ring[k],previous[k])
      })
      previous=ring
    }
    const y=previous[0][1]
    b.surface(c,previous.map(([x,,z])=>[x,z]),()=>y)
  }
  rim(0x958574,2.529,2.277,.174,[[0,0],[.114,0],[.142,-.023]])
  rim(0xaea08d,2.331,2.133,.163,[[.14,0],[.25,0],[.279,-.024]])
  rim(0xb2a58e,2.112,1.796,.245,[[.277,0],[.373,0],[.399,-.016]])
  rim(0x94836c,1.861,1.262,.327,[[.391,.044],[.454,.044],[.48,0],[.55,-.057],
    [.86,-.057],[.955,0],[.988,.032],[1.028,.032],[1.054,.012]])
  rim(0xb5a490,1.623,.741,.534,[[1.039,.091],[1.134,.091],[1.147,.044],
    [1.209,.044],[1.229,0],[2.542,0],[2.572,.036],[2.606,.036],[2.618,.023],
    [2.695,.068],[2.756,.154],[2.793,.154],[2.824,.189],[2.881,.189],[2.896,.122]])
  rim(0x6a604d,1.614,.791,.636,[[2.895,.049],[2.944,.049],[2.976,.021],[3.137,0]])
  groundContact(middle,Math.atan2(horse.dz,horse.dx),5.242,4.679,.91)
}

function spear(b:Batch,p:P){
  b.post(0x665c4a,p,.192,1.482,.015,.013,6)
  for(const s of [-1,1]){
    const h=s>0?1.413:.208
    b.post(soot,p,h,h+.044*s,.016,.034,5)
    b.post(0x605241,p,h+.044*s,h+.149*s,.034,0,5)
  }
  b.post(brass,p,1.372,1.409,.023,.023,6)
}

function grille({body,trim}:YardWork){
  for(let j=0;j<4;j++){
    const a=fence[j],q=fence[(j+1)%4]
    const f=along(a,q),w=dist(a,q)
    const spans=j%2===0?6:4,span=w/spans
    body.stone.box(0x908271,f,w/2,.067,0,w,.134,.192)
    for(const h of [.189,1.387])body.iron.box(soot,f,w/2,h,0,w,.049,.043)
    for(let i=0;i<spans;i++){
      const p=f.point(i*span,0)
      body.stone.post(0x8e806f,p,.007,1.396,.146,.132,10)
      trim.stone.post(0xac9f8c,p,1.396,1.477,.155,.14,10)
      trim.stone.post(0xbeb099,p,1.477,1.604,.142,.037,10)
      trim.iron.post(soot,p,1.59,1.721,.028,.034,8)
      trim.iron.post(brass,p,1.69,1.763,.047,.006,8)
      for(let k=1;k<11;k++)spear(trim.iron,f.point((i+k/11)*span,0))
    }
    groundContact(f.point(w/2,0),Math.atan2(f.dz,f.dx),w*.66,.297,.54)
  }
}

function circle({body,trim}:YardWork){
  // Sterm shows a circle of dots in the open space. Low rails and posts
  // surround the inner grille in Koch’s 1845 view. Leave eight entrances.
  posts.forEach((p,i)=>{
    const q=posts[(i+1)%posts.length]
    const f=along(p,q),w=dist(p,q)
    body.stone.post(0x877b69,p,0,.733,.185,.17,9)
    body.stone.post(0xa89885,p,.733,.849,.17,.052,9)
    trim.iron.post(soot,p,.823,.92,.029,.041,6)
    groundContact(p,0,.527,.527,.791)
    if(openings.includes(i))return
    barrier([p,q],'rail')
    const m=f.point(w*.5,0)
    body.iron.post(soot,m,0,.846,.037,.03,6)
    trim.iron.post(brass,m,.846,.915,.041,.002,6)
    const at=(u:number)=>f.pos(w*u,.783-.139*Math.abs(Math.sin(u*2*Math.PI)),0)
    for(let k=0;k<8;k++){
      rod(body.iron,soot,at(k/8),at((k+1)/8),.021,5)
    }
  })
}

export function monument(work:YardWork){
  plinth(work.body.stone)
  grille(work)
  circle(work)
  work.body.group.add(figures)
}

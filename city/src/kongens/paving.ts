import * as T from 'three'
import sand from '../../assets/details/gravelly_sand.webp'
import bed from '../../assets/details/gravelly_sand-n.webp'
import {turn} from '../faelled/site'
import {barrow} from '../carts'
import {along,Batch,type Frame,type P,random,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {texture} from '../surfaces'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {barrier,prop} from '../world'
import {Fieldstone} from './fieldstone'
import {at,grade,square,team as site} from './site'

const {sin,cos,PI}=Math
const tau=2*PI
type Source=()=>number

export function heap(stones:Fieldstone,b:Batch,rng:Source,f:Frame,x:number,y:number,n:number,w:number,d:number,h:number,cart=false){
  const point=(a:number,t:number):V=>{
    const spread=t*(1+.047*cos(a*3+x)+.071*sin(a*5+n))
    const y0=y+h*(1-t**1.453)+t*.054*sin(a*6+t)-.082
    return [x+w*(cos(a)*spread+.097*t),y0,n+d*sin(a)*spread]
  }
  const loc=(i:number,j:number)=>f.pos(...point(i*tau/24,j/5))
  for(let j=0;j<5;j++)for(let i=0;i<24;i++){
    b.quad(0x41352c,loc(i,j),loc(i+1,j),loc(i+1,j+1),loc(i,j+1))
  }
  const count=Math.floor(108*w*d)
  for(let i=0;i<count;i++){
    const r=Math.sqrt((i+.5)/count)
    const [u,v,t]=point(2.399963*i+rng()*.032,r)
    stones.add(f,u,v+.061+(rng()-.5)*.083,t,.083+.064*rng())
  }
  if(cart)return
  for(let i=0;i<119;i++){
    const [u,,t]=point(rng()*tau,1+.271*rng())
    stones.add(f,u,.012,t,.027+.072*rng())
  }
  prop(Array.from({length:16},(_,i)=>{
    const [u,,t]=point(i*tau/16,.962)
    return f.point(u,t)
  }))
  groundContact(f.point(x,n),Math.atan2(f.dz,f.dx),w*2.176,d*2.179,.926)
}

// The sand thins into the joints of the existing roadway.
function bedding(parent:T.Group,site:Frame){
  const grains=new Batch(),rng=random(3341)
  const rings=8,count=47
  let previous:V[]=[]
  for(let i=0;i<=rings;i++){
    const ring:V[]=[]
    for(let j=0;j<count;j++){
      const a=tau*j/count
      const t=i/rings
      const span=t*(.96+.12*sin(7*a)+.098*cos(13*a))
      const h=.035-.073*t*t*t+(rng()-.5)*.025
      ring.push(site.pos(.179+span*7.737*cos(a),h,span*3.473*sin(a)))
    }
    if(i>0)for(let j=0;j<count;j++){
      const k=(j+1)%count
      const uv=([x,,z]:V):P=>[x*.453,z*.453]
      const tri=(a:V,b:V,c:V)=>grains.tri(0xffffff,a,b,c,uv(a),uv(b),uv(c))
      tri(previous[j],ring[j],ring[k])
      if(i>1)tri(previous[j],ring[k],previous[k])
    }
    previous=ring
  }
  const material=new T.MeshStandardMaterial({map:texture(sand,true),normalMap:texture(bed),
    roughness:.872,side:T.DoubleSide,transparent:true,depthWrite:false,normalScale:new T.Vector2(.831,.831)})
  material.forceSinglePass=true
  material.onBeforeCompile=shader=>{
    shader.uniforms.centre={value:new T.Vector2(...site.point(.179,0))}
    shader.uniforms.axis={value:new T.Vector2(site.dx,site.dz)}
    shader.fragmentShader='uniform vec2 centre,axis;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 delta=vMapUv/.453-centre;
      vec2 uv0=vec2(dot(delta,axis),dot(delta,vec2(axis.y,-axis.x)));
      vec3 grains=texture2D(map,vMapUv).rgb;
      float fine=dot(grains,vec3(.413,.421,.166));
      float ripple=texture2D(map,vMapUv*.41).r;
      float radius=length(uv0/vec2(7.84,3.531));
      diffuseColor.rgb=mix(vec3(fine),grains,.324)*vec3(.514,.503,.479);
      diffuseColor.a*=.934*(1.-smoothstep(.377,.872,radius+.142*ripple-.183*fine));
    `)
  }
  const mesh=grains.mesh(parent,material,false)!
  mesh.name='Sand under brolægningen'
}

function pavers({body,trim}:YardWork,rng:Source,stones:Fieldstone){
  const p=site.point,q=site.pos
  bedding(body.group,site)
  heap(stones,body.stone,rng,site,-1.912,0,1.016,2.52,1.429,1.469)
  const cart=along(p(-2.187,-1.481),p(1.37,-1.837))
  barrow(cart.point(0,0),Math.atan2(cart.dz,cart.dx),'empty')
  heap(stones,body.stone,rng,cart,0,.751,0,.842,.512,.403,true)
  // Stones stand proud until driven home. A taut cord runs between
  // stakes alongside the stretch already laid in the sand.
  for(let i=0;i<17;i++)for(let j=0;j<7;j++){
    const x=1.351+i*.193,n=-1.482+j*.182
    if(i<2&&j*i===0)continue
    stones.add(site,x+(rng()-.5)*.048,-.021,n,.109,false)
  }
  for(const n of [-1.714,1.396]){
    for(const x of [1.124,4.981]){
      body.wood.box(0x8e704e,site,x,.286,n,.067,.648,.069)
    }
    rod(trim.wood,0xb58d5b,q(1.124,.233,n),q(4.981,.233,n),.008)
    barrier([p(1.124,n),p(4.981,n)],'rail')
  }
  for(let j=0;j<33;j++)stones.add(site,5.336+rng()*.669,.024,rng()*1.834-1.144,.072+.075*rng())
  const place=stand(site)
  place('waterPail',.598,.918,-1.76)
  dress(site)('sack',.894,.023,.829,1.468)
  onDuty(p(2.092,.231),p(1.983,-.681),1,'ram')
  onDuty(p(.713,.296),p(-.036,.429),3,'stoop')
  onDuty(p(4.42,.372),p(5.63,.244),5,'watch')
  onDuty(p(5.63,.244),p(4.42,.372),3,'talk')
}

function repairs({body,trim}:YardWork,stones:Fieldstone,rng:Source,south:Frame,west:Frame){
  // The heaps hide an unfinished strip from one side. From the theatre
  // approach the string line, partially laid bed and tools come into view.
  const bed=turn(south,.87,-4.159,-.089),p=bed.point
  bedding(body.group,bed)
  for(const s of [-1,1]){
    const n=s*1.391
    for(const x of [-4.713,.947,5.368]){
      body.wood.box(0x916548,bed,x,.428,n,.101,.928,.117)
      trim.wood.box(0xb59967,bed,x,.731,n,.121,.046,.128)
    }
    for(const [x,r] of [[-4.713,.947],[.947,5.368]]){
      const mid=(x+r)/2
      rod(trim.wood,0xb69464,bed.pos(x,.719,n),bed.pos(mid,.589,n),.017)
      rod(trim.wood,0xb69464,bed.pos(mid,.589,n),bed.pos(r,.719,n),.017)
      barrier([p(x,n),p(r,n)],'rail')
    }
  }
  for(let i=0;i<36;i++)for(let row=0;row<10;row++){
    if(i>12+row*2+rng()*4)continue
    stones.add(bed,-4.574+i*.208,-.008,-1.16+row*.209+(rng()-.5)*.064,.113,false)
  }
  for(let i=0;i<53;i++)stones.add(bed,2.911+rng()*1.315,.026,.87-rng()*1.814,.071+.067*rng())
  stand(bed)('waterPail',2.289,.646,.137)
  dress(bed)('sack',2.711,.023,.752,.671)
  onDuty(p(-1.325,-.239),p(-1.91,-.445),3,'ram')
  onDuty(p(.434,.332),p(-.157,.517),1,'stoop')
  onDuty(p(4.79,-.172),p(4.117,.428),5,'watch')
  // Load a two-wheeled barrow under the western bank and leave a path
  // round its handles to the outer mounted circuit.
  const cart=turn(west,.311,4.264,.115)
  barrow(cart.point(0,0),Math.atan2(cart.dz,cart.dx),'empty')
  heap(stones,body.stone,rng,cart,0,.751,0,.812,.518,.471,true)
  onDuty(cart.point(.377,-1.356),cart.point(.032,-.054),3,'tend')
  onDuty(cart.point(3.695,.091),cart.point(.185,0),1,'watch')
  onDuty(cart.point(4.256,1.119),cart.point(3.695,.091),4,'talk')
}

// A torn-up run by the hotel approach, then the end of the new work
// on the Store Kongensgade side. The two cuts leave the crossing open.
function lifted({body,trim}:YardWork,stones:Fieldstone,rng:Source){
  const west=along(at(-27.9,-16.37),at(-24.6,-22.1))
  heap(stones,body.stone,rng,west,.27,0,0,2.414,1.363,1.124)
  heap(stones,body.stone,rng,west,-3.04,0,.473,1.378,.961,.673)

  const bed=along(at(-20.869,29.744),at(-8.089,35.87)),p=bed.point
  bedding(body.group,bed)
  // Follow the irregular leading edge of the stone courses into the
  // sand. Short runs of older cobbles stand clear of the new level.
  for(let row=0;row<12;row++){
    const count=Math.floor(13+rng()*6+2*Math.sin(.63*row))
    for(let i=0;i<count;i++){
      const n=(row-5.5)*.216+.027*(rng()-.5)
      const x=-5.66+.203*i+.091*(row%2)+.32*n
      stones.add(bed,x,.036+rng()*.021,n,.112,false)
    }
  }
  for(const s of [-1,1]){
    for(const x of [-5.62,-.18,5.334]){
      body.wood.box(0x846446,bed,x,.325,1.632*s,.093,.768,.09)
      trim.wood.box(0xbea586,bed,x,.622,1.632*s,.098,.056,.099)
    }
    const a=bed.pos(-5.62,.558,1.632*s),b=bed.pos(-.18,.561,1.632*s),c=bed.pos(5.334,.542,1.632*s)
    rod(trim.wood,0x90714c,a,b,.012)
    rod(trim.wood,0x90714c,b,c,.012)
    barrier([p(-5.62,1.632*s),p(5.334,1.632*s)],'rail')
  }
  heap(stones,body.stone,rng,bed,8.107,0,.777,2.018,1.392,1.382)
  const cart=turn(bed,5.719,3.717,2.663)
  barrow(cart.point(0,0),Math.atan2(cart.dz,cart.dx),'empty')
  heap(stones,body.stone,rng,cart,0,.751,0,.803,.503,.412,true)
  onDuty(p(-1.238,-.599),p(-1.961,-.23),3,'ram')
  onDuty(p(-1.08,.706),p(-2.141,.507),1,'stoop')
  onDuty(p(4.861,2.47),p(6.362,1.776),5,'tend')
  onDuty(p(6.362,1.776),p(4.861,2.47),4,'watch')
  stand(bed)('waterPail',1.814,2.47,.53)
  // Isolated stones left behind on the uneven shoulder. No continuous
  // kerb or garden edge around the monument yet.
  for(const [angle,arc] of [[.694,.731],[2.65,.53],[4.339,.581]]){
    for(let i=0;i<78;i++){
      const a=angle+rng()*arc,r=18.72+2.581*sin(5*a)+2.594*rng()
      const x=r*cos(a),n=r*sin(a)
      stones.add(square,x,grade(at(x,n))+.006,n,.04+.068*rng())
    }
  }
}

// Villads Christensen records the heaped cobbles and the popular dig at
// the mayor, “Schæfferhøj”. The crew and exact positions are imagined.
export function resurfacing(work:YardWork){
  const rng=random(8421)
  const stones=new Fieldstone()
  pavers(work,rng,stones)
  const south=along(at(14.413,-34.199),at(25.831,-30.782))
  heap(stones,work.body.stone,rng,south,-.346,0,0,3.519,1.973,1.861)
  heap(stones,work.body.stone,rng,south,3.729,0,-.362,1.688,1.847,1.113)
  heap(stones,work.body.stone,rng,south,-6.754,0,-.637,2.187,1.475,1.438)
  const west=along(at(-35.773,11.478),at(-32.108,22.341))
  heap(stones,work.body.stone,rng,west,.18,0,-.31,2.712,1.963,1.623)
  heap(stones,work.body.stone,rng,west,5.791,0,.336,2.265,1.891,1.214)
  repairs(work,stones,rng,south,west)
  lifted(work,stones,rng)
  stones.finish(work.trim.group)
}

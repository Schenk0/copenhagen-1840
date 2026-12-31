import * as T from 'three'
import {breezeShader,windTime} from '../breeze'
import {reedBed,type Plant} from '../bred75/shallows'
import land from '../../data/waters.json'
import {channel} from '../frederik77/north'
import {banks} from '../coast'
import {along,Batch,clamp,dist,random,type Frame,type P,type V} from '../geometry'
import {jetty} from '../glacis/lots'
import {waterline} from '../landing'
import {Work} from '../mason'
import {plant as cutting} from '../rosenborg/plants'
import {texture} from '../surfaces'
import {bridge,water} from '../world'
import shingle from '../../assets/rosenborg/grass_path_2.webp'
import shingleN from '../../assets/rosenborg/grass_path_2-n.webp'
import {ground,lakes} from './site'

const {sin,cos,PI}=Math

// One fan serves both the short tussocks on the lip and the tall sedges
// in the shallows. Give the outer blades a bend and a few old straw tips.
function sedge(){
  const blades=new Batch(),r=random(183806)
  const greens=[0x868740,0x6a773c,0xa9a454,0x85924e,0x656e39,0x707e37,0xb6a261]
  for(let i=0;i<18;i++){
    const a=2.4*i,dx=cos(a),dz=sin(a),radius=.26*r()
    const spread=.123+.32*r()+radius*.741,height=.644+.41*r()-.91*radius
    const width=.012+.019*r()
    const leaf=(h:number,w:number):V=>{
      const reach=radius+spread*h*h
      return [dx*reach-dz*w,h*height-.17*spread*h**4,dz*reach+dx*w]
    }
    const tone=greens[i%greens.length]
    const h=i%3?.56:.78
    if(i%3)blades.quad(tone,leaf(0,-width),leaf(0,width),leaf(h,width*.59),leaf(h,-width*.59))
    else{
      blades.quad(tone,leaf(0,-width),leaf(0,width),leaf(.41,width*.88),leaf(.41,-width*.88))
      blades.quad(tone,leaf(.41,-width*.88),leaf(.41,width*.88),leaf(h,width*.59),leaf(h,-width*.59))
    }
    blades.tri(tone,leaf(h,-width*.59),leaf(h,width*.59),leaf(1,0))
  }
  for(const s of [-1,1]){
    const x=s*.127,z=.076*s,h=1+s*.105
    blades.quad(0x958748,[x-.013,0,z],[x+.013,0,z],[x*2+.007,h,z*2],[x*2-.007,h,z*2])
    blades.tri(0xb7a366,[x*2-.016,h*.986,z*2],[x*2+.019,h*.986,z*2],[x*2.33,h+.113,z*2.26])
  }
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    shader.uniforms.windTime=windTime
    shader.vertexShader=breezeShader+shader.vertexShader
      .replace('#include <color_vertex>',`
        #include <color_vertex>
        vColor.rgb*=.31+.78*smoothstep(0.,.85,position.y);
      `)
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 root=instanceMatrix[3].xyz;
          vec3 breeze=vec3(.143,0.,-.052)*windAt(root)*instanceMatrix[1].y;
          vec2 bend=vec2(dot(breeze,normalize(instanceMatrix[0].xyz)),dot(breeze,normalize(instanceMatrix[2].xyz)));
          // A reed and its leaves share the same lean. A quadratic offset
          // separates a leaf midway up the straight stem from its joint.
          transformed.xz+=bend*position.y;
          transformed.y*=1.-smoothstep(94.,163.,distance(cameraPosition.xz,root.xz));
        #endif
      `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal=normalize(normal+.74*viewMatrix[1].xyz);
    `)
  }
  return blades.mesh(new T.Group(),m,false)!
}

function bed(group:T.Group,geometry:T.BufferGeometry,material:T.Material,plants:Plant[]){
  if(!plants.length)return
  const mesh=new T.InstancedMesh(geometry,material,plants.length)
  const transform=new T.Matrix4(),scale=new T.Vector3(),colour=new T.Color()
  for(const [i,{p,w,h,azimuth,gain}] of plants.entries()){
    transform.makeRotationY(azimuth).scale(scale.set(w,h,w)).setPosition(...p)
    mesh.setMatrixAt(i,transform)
    mesh.setColorAt(i,colour.setScalar(gain))
  }
  mesh.name='Star og siv'
  mesh.receiveShadow=true
  mesh.matrixAutoUpdate=false
  group.add(mesh)
}

function boulder(stone:Batch,f:Frame,u:number,n:number,y:number,size:number,r:()=>number){
  const tone=[0x847359,0x766b5b,0x7d7464,0x8c7661,0x625e51][Math.floor(r()*5)]
  const cap=r()>.62?0x70713d:tone
  const height=size*(.515+r()*.54),angle=r()*PI
  const apex=f.pos(u+.12*size,y+height,n)
  const ring=Array.from({length:6},(_,i)=>{
    const a=angle+i*PI/3,reach=size*(.765+r()*.462)
    const x=cos(a)*reach,z=sin(a)*reach*.84
    return {base:f.pos(u+x,y-size*.38,n+z),rim:f.pos(u+.79*x,y+height*(.45+r()*.484),n+.69*z)}
  })
  for(const [i,a] of ring.entries()){
    const b=ring[(i+1)%6]
    stone.quad(tone,a.base,b.base,b.rim,a.rim)
    stone.tri(cap,a.rim,b.rim,apex)
  }
}

// The surveyed bank and the collision boundary stay fixed. All the
// relief descends on the water side, hiding the straight retaining wall.
function reach(parent:T.Group,f:Frame,length:number,lake:boolean,soil:T.Material,tuft:ReturnType<typeof sedge>,outwork:boolean){
  const seed=Math.floor(1541*f.x+1837*f.z)
  const r=random(seed),steps=Math.ceil(length/(lake?1.06:1.55)),tiles=Math.ceil(length/114)
  const stride=length/steps
  const tint=new T.Color()
  function section(i:number){
    const u=i*stride
    const curl=.44*sin(u*.134+f.x)+.33*cos(u*.323+f.z)+.23*sin(u*1.061+f.x)
    const thick=clamp(.414+.361*sin(u*.092+f.z)+.326*cos(u*.249+f.x)+.207*sin(u*.718),0,1)
    const width=clamp(Math.min(u,length-u)*.27,.1,1)
    const lip=.35+width*(.377+.211*curl+.165*sin(u*2.307+f.z))
    const slope=width*(lake?1:.773)*(1.08+.39*curl+.74*thick+.216*sin(u*2.516))
    const y=ground(f.point(u,0))
    return {u,thick,curl,lip,slope,y}
  }
  for(let tile=0;tile<tiles;tile++){
    const start=Math.floor(steps*tile/tiles),end=Math.floor(steps*(tile+1)/tiles)
    const at=f.point((start+end)*.5*stride,0)
    const w=new Work(),plants:Plant[]=[]
    const shallows=lake||outwork?reedBed(f,length):undefined
    const positions:number[]=[],uv:number[]=[],colours:number[]=[],faces:number[]=[]
    const rows=6
    for(let i=start;i<=end;i++){
      const {u,thick,curl,lip,slope,y}=section(i)
      const deck=outwork&&bridge(f.point(u,0))
      const foot=lip+slope,top=deck?.028:y+.065+.053*curl+.031*sin(2.07*u)
      function layer(n:number,h:number,tone:number,gain:number,alpha=1){
        positions.push(...f.pos(u,h,n))
        uv.push(u*.377,(n-h)*.311)
        tint.setHex(tone).multiplyScalar(gain)
        colours.push(tint.r,tint.g,tint.b,alpha)
      }
      // Feather only the part above dry ground. The margin is fully
      // opaque before the end of the meadow and the drop to the lake.
      layer(-.913+.248*sin(u*1.63+f.x),y+.016,0xe5e2bd,1,0)
      layer(-.064,y+.022,0xdeddb4,.957-thick*.216)
      layer(lip,top,0xc0d688,.926-thick*.347)
      layer(lip+.42*slope,-.42+.18*curl,0xdfd5ad,.83-thick*.32)
      layer(foot-.103,waterline+.127+.063*curl,0xceb997,.817-thick*.294)
      layer(foot+.162,waterline-.265,0x65594b,.642)
      if(i===start)continue
      for(let j=0;j<rows-1;j++){
        const a=(i-start-1)*rows+j,b=a+rows
        faces.push(a,b,b+1,a,b+1,a+1)
      }
      const p=f.point(u,0)
      if(dist(p,jetty)<2.78||!lake&&bridge(p))continue
      if(outwork&&(bridge(f.point(u,foot))||bridge(f.point(u,foot+3))))continue
      shallows?.section(u,lip,foot,y)
      function plant(n:number,base:number,w:number,h:number){
        plants.push({p:f.pos(u-.53*r(),base,n),w,h,azimuth:PI*2*r(),gain:.636+.487*r()})
      }
      if(lake&&curl<-.44){
        const size=.092+.169*r()
        boulder(w.stone,f,u,lip,top-size*.373,size,r)
        if(r()>.46)boulder(w.stone,f,u-.274,lip-.163,top-.034,size*.516,r)
      }
      if(r()<.37+thick*.84){
        const scale=.39+.46*r()
        plant(lip-.293,y-.062,scale,.184+scale*thick*.67)
        if(thick>.51)plant(-r()*.63,y-.052,.531+r()*.37,.24+r()*.469)
        if(lake)plant(lip-.164*r(),y-.033,.351+.361*r(),.226+.271*r())
      }
      if(thick>.51&&slope>.61){
        const h=.686+thick*.937+.391*r()
        plant(foot+.086,waterline-.184,.763+.47*r(),h)
        if(thick>.76)plant(foot+.614*r(),waterline-.143,.421+.517*r(),h*(.42+.61*r()))
      }else if(r()<.163){
        const scale=.204+r()*.313
        boulder(w.stone,f,u,foot,waterline-.087,scale,r)
        if(r()<.613)boulder(w.stone,f,u-.495,foot+.17,waterline-.061,scale*.613,r)
      }
    }
    const shape=new T.BufferGeometry()
    shape.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    shape.setAttribute('color',new T.Float32BufferAttribute(colours,4))
    shape.setIndex(faces)
    shape.computeVertexNormals()
    const skin=new T.Mesh(shape,soil)
    skin.matrixAutoUpdate=false
    skin.receiveShadow=true
    w.group.add(skin)
    bed(w.group,tuft.geometry,tuft.material,plants)
    if(shallows)for(const [name,row] of Object.entries(shallows.rows))bed(w.group,cutting(name),tuft.material,row)
    w.finish(parent,lake?'Søbred':'Gravens brink',at,247)
  }
}

export function margins(parent:T.Group){
  const soil=new T.MeshStandardMaterial({map:texture(shingle,true),normalMap:texture(shingleN),
    normalScale:new T.Vector2(.87,.87),roughness:.962,vertexColors:true,alphaHash:true})
  const tuft=sedge(),littoral=new Set(lakes.flat())
  // Both halves of the ditch meet at this cut. The coast survey drops
  // the artificial seam so there is no bank through the middle of it.
  const moat=new Set(water.filter(loop=>loop.some(([x,z])=>x===-886.49&&z===-450.56)).flat())
  // The cut western and eastern shores meet the new earthwork at
  // either end of the notch. Keep the stone of the bastions bare.
  const ravelins=new Set([...channel,...land.ravelin,[1004.28,-1799.22],
    [783.57,-1946.36],[1205.73,-1830.72]].map(p=>p.join(',')))
  for(const {a,b} of banks){
    const lake=littoral.has(a)
    const outwork=ravelins.has(a.join(','))&&ravelins.has(b.join(','))
    if(!lake&&!moat.has(a)&&!outwork)continue
    // At Rosendal the dressed stone wall meets the water directly.
    if(lake&&a[0]===9&&a[1]===-2020)continue
    const length=dist(a,b)
    if(length>5)reach(parent,along(a,b),length,lake,soil,tuft,outwork)
  }
}

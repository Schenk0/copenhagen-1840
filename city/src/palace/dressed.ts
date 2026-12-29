import {Mesh} from 'three'
import {type Batch,type Frame,type P,type V} from '../geometry'
import {honed,stone} from '../siding'
import type {YardWork} from '../wing'

// Run the stone grain around the shafts. A world-space planar projection
// would restart the veining on every facet of the same column.
const dressed=stone.clone()
dressed.normalScale.set(.37,.37)
dressed.roughness=.76
dressed.onBeforeCompile=shader=>{
  shader.uniforms.mineral={value:honed.map}
  shader.vertexShader='varying float grade;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    grade=position.y;
    vec2 plane=abs(normal.y)>.82 ? position.xz : vec2(dot(position.xz,vec2(-normal.z,normal.x)),position.y);
    vMapUv=uv.x>=128. ? uv-vec2(128.,0.) : plane*.471;
    vNormalMapUv=vMapUv*1.5;
  `)
  shader.fragmentShader='varying float grade; uniform sampler2D mineral;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec3 grain=texture2D(map,vMapUv).rgb*vec3(4.5,5.65,7.3);
      vec3 vein=texture2D(mineral,vMapUv*.5).rgb*vec3(1.75,2.18,3.01);
      float wash=texture2D(map,vMapUv*vec2(1.5,.33)).r;
      float damp=1.-smoothstep(.17,.95,grade-.28*wash);
      vec3 cut=mix(vec3(1.),grain,.33)*mix(vec3(1.),vein,.48);
      diffuseColor.rgb*=cut*(.90+.55*wash-.31*damp);
    `)
}

export function finishStone({body,trim}:YardWork){
  for(const {group} of [body,trim])for(const mesh of group.children)
    if(mesh instanceof Mesh&&mesh.material===stone)mesh.material=dressed
}

// The separate base and abacus close this surface at either end. Drop
// the hidden horizontal disks between adjacent drums and neck mouldings.
export function shaft(b:Batch,c:number,[x,z]:P,levels:P[],count:number){
  const ring=([h,r]:P)=>Array.from({length:count},(_,i):V=>{
    const a=2*Math.PI*i/count
    return [x+r*Math.cos(a),h,z+r*Math.sin(a)]
  })
  let base=ring(levels[0])
  for(let j=1;j<levels.length;j++){
    const rim=ring(levels[j]),h=levels[j-1][0],y=levels[j][0]
    for(let i=0;i<count;i++){
      const k=(i+1)%count,l=128+2*i/count,r=128+2*(i+1)/count
      b.tri(c,base[i],rim[i],rim[k],[l,h*.45],[l,y*.45],[r,y*.45])
      b.tri(c,base[i],rim[k],base[k],[l,h*.45],[r,y*.45],[r,h*.45])
    }
    base=rim
  }
}

// Where the arc reaches the lintel, only one triangle remains.
export function spandrel(b:Batch,c:number,l:V,r:V,top:number){
  const a:V=[l[0],top,l[2]],z:V=[r[0],top,r[2]]
  if(r[1]<top-.0001)b.tri(c,l,r,z)
  if(l[1]<top-.0001)b.tri(c,l,z,a)
}

// A coffer in the gap between four projecting beam faces.
export function soffit(b:Batch,f:Frame,x:number,y:number,n:number,w:number,d:number){
  const border=(a:number,h:number)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>
    f.pos(x+u*(w*.5-a),y+h,n+v*(d*.5-a)))
  let edge=border(0,0)
  for(const [a,h,c] of [[.072,-.146,0x928979],[.216,-.158,0xd1c4ab],[.245,-.086,0xb19d83],
    [.33,-.073,0xe6d9bf],[.421,-.02,0xbfb5a3]]){
    const inner=border(a,h)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      b.quad(c,edge[i],inner[i],inner[j],edge[j])
    }
    edge=inner
  }
  b.quad(0xd3c5a9,edge[0],edge[1],edge[2],edge[3])
}

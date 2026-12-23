import * as T from 'three'
import {metal,timber} from '../../siding'
import {texture} from '../../surfaces'
import plank from '../../../assets/interiors/old_wooden_floor_03.webp'
import scratches from '../../../assets/interiors/old_wooden_floor_03-n.webp'

// The rubbed wood in the flat has a finer, less exposed grain than
// the outdoor boarding. The wall panelling retains most of its paint.
const wax=new T.MeshStandardMaterial({map:texture(plank,true),normalMap:texture(scratches),
  roughness:.393,normalScale:new T.Vector2(.124,.137),vertexColors:true,side:T.DoubleSide})
wax.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    vec2 plane=abs(normal.y)>.812 ? position.xz : vec2(dot(position.xz,vec2(-normal.z,normal.x)),position.y);
    vMapUv=plane*vec2(.714,.421);
    vNormalMapUv=vMapUv;
  `)
  shader.fragmentShader=shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec3 grain=texture2D(map,vMapUv).rgb;
      float pore=texture2D(map,(vMapUv.yx+vMapUv*.11)*vec2(.932,1.336)).r;
      float varnish=1.-smoothstep(.31,.6,vColor.g);
      float fine=dot(grain,vec3(.44,.33,.23));
      float tint=clamp(.517+fine*2.822+pore*.883,.391,1.221);
      diffuseColor.rgb*=mix(vec3(.867+.38*fine),vec3(tint,tint*.96,tint*.907),varnish);
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.519-.141*varnish+.16*(.182-pore),.271,.592);
    `)
}
const fittings=new T.MeshStandardMaterial({roughness:.379,metalness:.471,vertexColors:true,side:T.DoubleSide})

export function polish(group:T.Group){
  for(const item of group.children){
    if(!(item instanceof T.Mesh))continue
    if(item.material===timber)item.material=wax
    else if(item.material===metal)item.material=fittings
  }
}

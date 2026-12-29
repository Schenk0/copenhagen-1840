import {Mesh} from 'three'
import wash from '../../assets/details/concrete_wall_003.webp'
import pits from '../../assets/details/rough_plaster_brick_04-h.jpg'
import {honed,stone} from '../siding'
import {texture} from '../surfaces'
import type {YardWork} from '../wing'
import {centrePoint} from './ruinPlan'

// The shafts in figs. 59 and 111 are smooth. Dark, broken bands wrap
// around individual drums, particularly where rain enters their joints.
// Keep the mineral veins continuous around each joint and across the arch.
const exposed=honed.clone()
exposed.normalMap=stone.normalMap
exposed.normalScale.set(.39,.39)
exposed.roughness=.84
exposed.onBeforeCompile=shader=>{
  shader.uniforms.runoff={value:texture(wash,true)}
  shader.uniforms.scars={value:texture(pits)}
  shader.uniforms.churchCentre={value:centrePoint}
  const coords='varying vec3 block, weight;\n'
  shader.vertexShader=coords+'uniform vec2 churchCentre;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    block=position;
    block.xz-=churchCentre;
    weight=normal*normal;
    weight*=weight;
    weight/=dot(weight,vec3(1.));
    vNormalMapUv=vec2(dot(block.xz,vec2(-normal.z,normal.x)),block.y)*.64;
    if(abs(normal.y)>.71)vNormalMapUv=block.xz*.64;
  `)
  shader.fragmentShader=coords+'uniform sampler2D runoff, scars;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec3 p=block*.314;
      vec3 vein=weight.x*texture2D(map,p.zy).rgb+weight.y*texture2D(map,p.zx).rgb+weight.z*texture2D(map,p.xy).rgb;
      vec2 wall=vec2(block.x+.93*block.z,block.y);
      vec2 across=vec2(block.z-.61*block.x,block.y);
      float worn=texture2D(runoff,mix(wall,block.xz,weight.y)*.243).r;
      float streak=texture2D(scars,wall*vec2(.429,.062)).r;
      float chips=texture2D(scars,mix(across,block.zx,weight.y)*.81).r;
      float edge=min(vMapUv.y,1.-vMapUv.y);
      float bed=clamp(vMapUv.x-3.,0.,1.)*(1.-smoothstep(.045,.263,edge+.25*(worn-.65)+.22*(chips-.5)));
      float under=1.-smoothstep(.04,1.67,abs(block.y-11.18)+.62*chips);
      float drip=(.21+.87*under+.33*smoothstep(12.,17.,block.y))*(1.-smoothstep(.21,.57,streak));
      float rising=1.-smoothstep(.91,2.54,block.y+.58*streak);
      float damp=clamp(.31*rising+.95*bed+.68*drip+.37*(.63-worn),0.,.91);
      vec3 patina=mix(vec3(1.),vec3(.126,.145,.16),damp);
      vec3 mineral=mix(vec3(1.),vein*vec3(1.76,2.19,3.01),.81);
      diffuseColor.rgb*=mineral*patina*(.703+.37*worn+.193*chips);
    `)
}

// Apply after Work.finish so other buildings keep their polished marble.
export function weatherChurch({body,trim}:YardWork){
  for(const {group} of [body,trim])for(const mesh of group.children)
    if(mesh instanceof Mesh&&mesh.material===honed)mesh.material=exposed
}

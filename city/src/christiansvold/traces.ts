import * as T from 'three'
import {Batch} from '../geometry'
import {texture} from '../surfaces'
import oak from '../../assets/details/weathered_brown_planks.webp'
import dirt from '../../assets/stone/stony_dirt_path-h.jpg'
import {amager as f} from './site'

// The bridge planks are shared Blender instances, eleven to a section.
// Carry stains and tracks continuously across their joints. A multiply pass
// preserves the light on the wood, the iron pins and the moving shadows.
export function traces(parent:T.Group){
  const skin=new T.ShaderMaterial({
    transparent:true,premultipliedAlpha:true,blending:T.MultiplyBlending,depthWrite:false,
    uniforms:{oak:{value:texture(oak,true)},dirt:{value:texture(dirt)},radius:{value:f.width*.5}},
    vertexShader:`
      varying vec2 lane;
      void main(){
        lane=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader:`
      varying vec2 lane;
      uniform sampler2D oak,dirt;
      uniform float radius;
      void main(){
        float n=lane.y;
        vec2 st=lane+.097*sin(lane.yx*.925);
        float grit=texture2D(dirt,st*.827).r-.56;
        float dust=texture2D(dirt,st*vec2(.197,.113)).r-.56;
        float chips=texture2D(dirt,vec2(lane.x*1.72,n*5.31)).r-.56;
        float grain=.079-texture2D(oak,vec2(lane.x*.243,n*.137+grit*.054)).g;
        float drift=.153*sin(n*.322)+.081*sin(n*.761)+.563*grit;
        float x=abs(lane.x+drift);
        float wheel=1.-smoothstep(.058,.322,abs(x-.937-.228*dust));
        float tread=1.-smoothstep(.206,1.671,x);
        float margin=smoothstep(radius-1.11,radius,abs(lane.x)+.887*dust);
        float mud=smoothstep(.011,.139,grit*.573+chips+.331*dust);
        float shade=.211+1.93*grain+.83*dust+.516*grit;
        shade+=wheel*(.162+.248*mud)+tread*(.097+.127*mud);
        shade+=margin*(.325+.45*mud)+.091*sin(n*.713+2.1*dust);
        gl_FragColor=vec4(mix(vec3(1.),vec3(.26,.339,.39),clamp(shade,0.,.928)),1.);
      }
    `
  })
  // Just over the crowns of the boards. Only the original deck carries feet.
  const path=new Batch(),w=f.width*.5-.089
  const p=(u:number,n:number)=>f.pos(u,.114,n)
  const l=f.length
  path.tri(0xffffff,p(-w,0),p(w,0),p(w,l),[-w,0],[w,0],[w,l])
  path.tri(0xffffff,p(-w,0),p(w,l),p(-w,l),[-w,0],[w,l],[-w,l])
  const scuffs=path.mesh(parent,skin,false)!
  scuffs.name='Slid over Amagerbroen'
}

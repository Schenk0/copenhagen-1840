import * as T from 'three'
import {Batch,type V} from '../geometry'
import {texture} from '../surfaces'
import {grade} from '../glacis/site'
import oak from '../../assets/details/weathered_brown_planks.webp'
import dirt from '../../assets/stone/stony_dirt_path-h.jpg'
import {amager as f} from './site'
import {outerStart,outerEnd,roadPoint} from './crossing'

// The bridge planks are shared Blender instances, eleven to a section.
// Carry stains and tracks continuously across their joints. A multiply pass
// preserves the light on the wood, the iron pins and the moving shadows.
export function traces(parent:T.Group){
  const skin=new T.ShaderMaterial({
    transparent:true,premultipliedAlpha:true,blending:T.MultiplyBlending,depthWrite:false,
    uniforms:{oak:{value:texture(oak,true)},dirt:{value:texture(dirt)},radius:{value:f.width*.5},
      yard:{value:new T.Vector2(f.length,outerStart)}},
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
      uniform vec2 yard;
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
        // A light layer of road dust gives way to packed grit in each
        // wheel track. Fade the outside edges into the Bomhus apron.
        float edge=min(n-yard.x,yard.y-n);
        if(edge>0.){
          float laneWidth=abs(x-1.041);
          float rut=1.-smoothstep(.074,.36,abs(laneWidth-.68+.16*dust));
          float hooves=1.-smoothstep(.261,1.32,laneWidth+.371*grit);
          float use=smoothstep(.031,.271,.111+grit+mud*.217+dust);
          shade=(.051+.16*hooves+.212*rut+.101*use)*(1.-margin)*smoothstep(0.,1.24,edge);
        }
        gl_FragColor=vec4(mix(vec3(1.),vec3(.26,.339,.39),clamp(shade,0.,.928)),1.);
      }
    `
  })
  // Just over the timber crowns and the packed earth of the apron.
  // Leave the actual riding heights to the two decks and the paving.
  const path=new Batch(),w=f.width*.5-.089
  function strip(a:number,b:number,h:number){
    const p=(u:number,d:number):V=>{
      const [x,z]=roadPoint(u,d)
      return [x,h,z]
    }
    path.tri(0xffffff,p(-w,a),p(w,a),p(w,b),[-w,a],[w,a],[w,b])
    path.tri(0xffffff,p(-w,a),p(w,b),p(-w,b),[-w,a],[w,b],[-w,b])
  }
  strip(0,f.length,.114)
  const steps=Math.ceil(outerStart-f.length)
  const at=(i:number)=>f.length+(outerStart-f.length)*i/steps
  for(let i=0;i<steps;i++)strip(at(i),at(i+1),grade+.012)
  strip(outerStart,outerEnd,.114)
  const scuffs=path.mesh(parent,skin,false)!
  scuffs.name='Slid over Amagerbroerne'
}

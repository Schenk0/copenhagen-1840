import {DoubleSide,type Group,MeshLambertMaterial,Vector3,Vector4} from 'three'
import marks from '../../assets/details/concrete_wall_003-h.jpg'
import {Batch} from '../geometry'
import {texture} from '../surfaces'
import {axis,bays,ceil,entry,floor,room,span} from './plan'
import {mirror,rear} from './salon'

// Reproject the existing room photograph onto the actual walls. The
// window opposite stays in place as the eye moves past the silver.
// No second scene render or new reflection target is needed.
export function lookingGlass(parent:Group){
  const silver=new MeshLambertMaterial({map:texture(marks),side:DoubleSide})
  silver.onBeforeCompile=shader=>{
    shader.uniforms.foilFrame={value:new Vector4(axis.x,axis.z,axis.dx,axis.dz)}
    shader.uniforms.foilMin={value:new Vector3(room.left,floor,-room.back)}
    shader.uniforms.foilMax={value:new Vector3(room.right,ceil,-room.front)}
    shader.uniforms.foilBays={value:new Vector4(bays[0],bays[1],span,entry.x)}
    shader.fragmentShader=`
      uniform vec4 foilFrame,foilBays;
      uniform vec3 foilMin,foilMax;
      vec3 salonVector(vec3 p){
        return vec3(dot(p.xz,foilFrame.zw),p.y,dot(p.xz,vec2(foilFrame.w,-foilFrame.z)));
      }
      vec3 salonPoint(vec3 p){
        return salonVector(p-vec3(foilFrame.x,0.,foilFrame.y));
      }
      vec3 reflectedRoom(samplerCube views,vec3 origin,vec3 hit,vec3 wall,float blur){
        vec3 p=salonPoint(origin);
        if(all(greaterThan(p,foilMin))&&all(lessThan(p,foilMax))){
          return min(textureLod(views,hit-origin,blur).rgb,vec3(2.1));
        }
        // A probe taken out on Gothersgade would put the street behind
        // solid plaster. Keep the two sources of light and the cornice
        // until the next complete indoor capture is available.
        float y=wall.y;
        float windowEdge=min(abs(wall.x-foilBays.x),abs(wall.x-foilBays.y));
        float nearFront=smoothstep(foilMax.z-.24,foilMax.z,wall.z);
        float aperture=1.-smoothstep(.46,.51,windowEdge/foilBays.z);
        float bar=min(abs(windowEdge-.564),windowEdge);
        float rail=min(abs(y-2.096),abs(y-2.671));
        float panes=(.09+.91*smoothstep(.008,.047,min(rail,bar)))*aperture*smoothstep(.99,1.14,y);
        float door=1.-smoothstep(.782,.882,abs(wall.x-foilBays.w));
        float daylight=nearFront*max(panes,door)*(1.-smoothstep(3.018,3.187,y));
        vec3 tone=mix(vec3(.029,.032,.022),vec3(.132,.157,.129),smoothstep(.86,1.19,y));
        tone*=1.-.55*smoothstep(3.386,3.474,y)+.67*smoothstep(3.506,3.624,y);
        return mix(tone,vec3(1.121,1.134,1.093),daylight);
      }
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 uv=vMapUv;
      vec2 edge=min(uv,1.-uv);
      float rim=1.-smoothstep(.0,.051,min(edge.x,edge.y));
      float bloom=texture2D(map,uv*.463).r;
      float pits=texture2D(map,uv*2.39).r;
      float loss=smoothstep(.26,.86,.48*rim+.42*pits+.29*bloom);
      vec3 ray=reflect(normalize(streetPoint-cameraPosition),streetNormal);
      vec3 start=salonPoint(streetPoint);
      vec3 dir=salonVector(ray);
      vec3 plane=mix(foilMin,foilMax,step(vec3(0.),dir));
      vec3 reach=abs(plane-start)/max(abs(dir),vec3(.0001));
      float t=min(reach.x,min(reach.y,reach.z));
      vec3 hit=streetPoint+t*ray;
      vec3 wall=start+t*dir;
      float blur=1.44+loss*1.78;
      vec3 reflection=vec3(.048,.057,.05);
      if(!photographing&&fadeEnv>=0.){
        reflection=reflectedRoom(streetEnv,probeOrigin,hit,wall,blur);
        if(fadeEnv<1.)reflection=mix(reflectedRoom(lastEnv,lastOrigin,hit,wall,blur),reflection,fadeEnv);
      }
      vec3 foil=reflection*vec3(.608,.655,.623)+vec3(.021,.027,.022);
      outgoingLight=mix(foil,.081*outgoingLight+vec3(.018,.012,.007),loss*.723);
      #include <opaque_fragment>
    `)
  }
  const b=new Batch(),{x,y,n,w,h}=mirror
  const p=rear.pos
  b.quad(0xffffff,p(x-w*.5,y-h*.5,n),p(x-w*.5,y+h*.5,n),p(x+w*.5,y+h*.5,n),p(x+w*.5,y-h*.5,n))
  const glass=b.mesh(parent,silver,false)!
  glass.name='Speilglas'
}

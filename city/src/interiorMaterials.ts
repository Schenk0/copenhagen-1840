import * as T from 'three'
import { texture } from './surfaces'
import oak from '../assets/interiors/wood_planks.webp'
import relief from '../assets/interiors/wood_planks-n.webp'
import grain from '../assets/interiors/old_wooden_floor_03.webp'
import wear from '../assets/interiors/old_wooden_floor_03-n.webp'
import marks from '../assets/details/concrete_wall_003-h.jpg'
import lye from '../assets/details/plastered_wall_03.webp'
import linen from '../assets/fronts/renderNormal.webp'

// Real, see-through panes at rooms the player can enter. The moulded
// window frames and glazing bars cast shadows independently of the glass.
export const crownGlass=new T.MeshLambertMaterial({
  transparent:true, side:T.DoubleSide, vertexColors:true, depthWrite:false
})
crownGlass.forceSinglePass=true
crownGlass.onBeforeCompile=shader=>{
  shader.uniforms.scum={value:texture(marks)}
  shader.vertexShader='varying vec2 panes;\n'+shader.vertexShader.replace('#include <uv_vertex>', 'panes=uv;')
  shader.fragmentShader='varying vec2 panes; uniform sampler2D scum;\n'+shader.fragmentShader
    .replace('#include <opaque_fragment>',`
      vec2 f=fract(panes);
      vec2 edge=min(f,1.-f);
      float rim=1.-smoothstep(.0,.09,min(edge.y,edge.x));
      vec2 pane=floor(panes);
      float ripple=texture2D(scum,panes*.19).r;
      float dirt=texture2D(scum,panes*.066).r;
      vec2 wave=vec2(sin(pane.x*5.7+pane.y),cos(pane.y*9.+pane.x*4.9));
      vec2 tilt=wave*.019+.006*sin(f*6.28+ripple*4.);
      vec3 n=normalize(streetNormal+vec3(-streetNormal.z,0.,streetNormal.x)*tilt.x+vec3(0.,tilt.y,0.));
      vec3 eye=normalize(cameraPosition-streetPoint);
      vec3 reflection=reflectedStreet(streetPoint+n*.166,reflect(-eye,n),.06+.088*rim);
      float grazing=pow(1.-clamp(dot(n,eye),0.,1.),4.);
      float intensity=.083+.69*grazing;
      diffuseColor.a=clamp(intensity+.081+.16*rim+.17*max(0.,dirt-.5),0.,1.);
      outgoingLight=(reflection*vec3(.817,.933,1.04)*intensity+
                  outgoingLight*(.011+.027*ripple+.037*rim))/diffuseColor.a;
      #include <opaque_fragment>
    `)
}

// Wide scrubbed planks with a duller surface at the edges of the room.
// Sample an independent layer at an oblique angle for scuffs and grain.
// The same timber first appears in distant rooms. Include all four
// layers in the shop warm-up, including the two custom shader samplers.
export const boardMaps=[texture(oak,true),texture(relief),texture(grain,true),texture(wear)]
export const floorboards=new T.MeshStandardMaterial({
  map:boardMaps[0],normalMap:boardMaps[1],side:T.DoubleSide,vertexColors:true,
  normalScale:new T.Vector2(.293,.468),roughness:.562
})
floorboards.onBeforeCompile=shader=>{
  shader.uniforms.fibres={value:boardMaps[2]}
  shader.uniforms.scratches={value:boardMaps[3]}
  shader.fragmentShader='uniform sampler2D fibres, scratches;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 uv0=vMapUv;
      vec2 a=uv0.yx*vec2(1.7,1.8);
      vec2 b=uv0*mat2(.31,-.08,.14,.53);
      vec3 board=texture2D(map,uv0).rgb;
      float shade=texture2D(fibres,b).r;
      vec3 dry=texture2D(fibres,a).rgb;
      float patina=clamp(.19+.531*shade,0.,.61);
      vec3 tone=board*vec3(1.08,1.37,1.66);
      diffuseColor.rgb*=mix(tone,dry*vec3(.95,1.57,2.38),patina)*(.79+.54*shade);
    `)
    .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.424+.17*shade+.39*dry.g+.29*board.r,.43,.814);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 flake=texture2D(scratches,a).yx-.5;
      vec2 coarse=texture2D(normalMap,uv0).xy-.5;
      normal=normalize(tbn*vec3(coarse*normalScale*1.3+flake*.69,1.));
    `)
}

export const whitewash=new T.MeshStandardMaterial({
  map:texture(lye,true),normalMap:texture(linen),side:T.DoubleSide,
  vertexColors:true,roughness:.862,normalScale:new T.Vector2(.41,.41)
})
whitewash.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    vMapUv=abs(normal.y)>.83?position.xz*.33:vec2(dot(position.xz,vec2(-normal.z,normal.x)),position.y)*.353;
    vNormalMapUv=vMapUv*1.234;
  `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    float stain=texture2D(map,vMapUv).g;
    float leak=texture2D(map,vMapUv*.46+vec2(.123,.483)).g;
    diffuseColor.rgb*=clamp(.64+.55*stain+.23*leak,.56,1.116);
  `)
}

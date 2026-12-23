import {DoubleSide,MeshStandardMaterial} from 'three'
import {texture} from '../surfaces'
import brick from '../../assets/details/worn_brick_wall.webp'
import joints from '../../assets/details/worn_brick_wall-n.webp'
import plaster from '../../assets/details/rough_plaster_brick_04.webp'
import relief from '../../assets/details/rough_plaster_brick_04-n.webp'
import deposits from '../../assets/details/concrete_wall_003.webp'
import stain from '../../assets/details/rough_plaster_brick_04-h.jpg'

// The lime coat has spent twenty-three winters open to the rain.
// UVs carry the surviving cover and smoke on each face. Project the
// courses in metres, continuously across openings and broken edges.
export function exposed(){
  const m=new MeshStandardMaterial({
    side:DoubleSide,vertexColors:true,roughness:.921,map:texture(brick,true),normalMap:texture(joints),
  })
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      plaster:{value:texture(plaster,true)},relief:{value:texture(relief)},
      deposits:{value:texture(deposits,true)},stain:{value:texture(stain)},
    })
    const v='varying vec3 place; varying vec2 coat;\n'
    shader.vertexShader=v+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec2 s=position.xz-vec2(855.,560.);
      vec2 p=abs(normal.y)>.9?s:vec2(dot(s,vec2(-normal.z,normal.x)),position.y);
      place=vec3(p,position.y);
      coat=uv;
      vMapUv=p*vec2(.411,.629);
      vNormalMapUv=vMapUv;
    `)
    shader.fragmentShader=v+'uniform sampler2D plaster,relief,deposits,stain;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=place.xy;
        vec3 clay=texture2D(map,vMapUv).rgb;
        vec3 lime=texture2D(plaster,p*.434).rgb;
        float old=texture2D(stain,p*vec2(.138,.211)).r;
        float patches=texture2D(deposits,p*.085+vec2(.148,.32)).r;
        float scab=texture2D(deposits,p*.365).r;
        float drops=texture2D(stain,p*vec2(1.748,.091)).r;
        float tide=1.-smoothstep(.043,.249+.77*old,place.z);
        float runs=texture2D(deposits,p*vec2(.614,.112)+.074*old).r;
        float darkness=.29*patches+.21*old+.19*runs+.13*scab+.18*drops;
        float age=darkness+.24*lime.r-.068*tide+.108*clay.r;
        float fragment=age+.315*coat.x-.882;
        float white=smoothstep(-.007,.014,fragment);
        float lip=smoothstep(-.046,-.008,fragment)*(1.-white);
        vec3 glaze=vec3(.75,.566,.384)*(.37+2.69*lime.g);
        vec3 raw=clay*vec3(1.241,.71,.504)*(.571+.612*old+.23*drops);
        raw=mix(raw,vec3(.51,.349,.203)*(.427+lime.r),lip);
        vec3 smoke=mix(vec3(1.),vec3(.411,.396,.384),coat.y*(.413+.752*(1.-runs)));
        vec3 salt=mix(vec3(1.),vec3(.581,.646,.579),tide);
        diffuseColor.rgb*=mix(raw,glaze,white)*smoke*salt*(.589+.683*darkness);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 rough=texture2D(normalMap,vNormalMapUv).xy-.5;
        vec2 chips=texture2D(relief,p*.434).xy-.5;
        vec2 change=vec2(dFdx(white),dFdy(white));
        normal=normalize(tbn*vec3(mix(rough*1.72,chips*1.37,white),1.)+vec3(change*.323,0.));
      `)
  }
  return m
}

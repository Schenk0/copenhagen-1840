import * as T from 'three'
import type {V} from './geometry'
import {waterTime} from './materials'
import {texture} from './surfaces'
import grit from '../assets/details/rough_plaster_brick_04-h.jpg'

export function hearthLight(q:V,strength=1){
  const glow=new T.MeshStandardMaterial({roughness:.837,vertexColors:true,side:T.DoubleSide})
  glow.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.uniforms.firePower={value:strength}
    shader.uniforms.sinter={value:texture(grit)}
    shader.uniforms.ember={value:new T.Vector3(...q)}
    shader.vertexShader='varying vec3 oven;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      oven=position;
    `)
    shader.fragmentShader='varying vec3 oven; uniform float seconds,firePower; uniform vec3 ember; uniform sampler2D sinter;\n'+shader.fragmentShader
      .replace('#include <emissivemap_fragment>',`
        vec3 across=ember-oven;
        float falloff=1./(.123+dot(across,across));
        float angle=max(.0,dot(normal,normalize(mat3(viewMatrix)*across)));
        float flutter=1.+.118*sin(seconds*11.168)+.17*sin(seconds*4.113+oven.x*11.)+.068*sin(seconds*16.841+oven.y*22.);
        vec2 st=(oven.xz+oven.y*vec2(.521,.924));
        float grit=texture2D(sinter,st*3.652).r;
        float seam=texture2D(sinter,st*1.836).r;
        float heat=smoothstep(.151,.635,diffuseColor.r);
        flutter*=firePower;
        float cracks=smoothstep(.227,.547,.754*grit+.519*seam-.162*across.y);
        float shell=heat*(.094+.891*cracks)*flutter;
        float soot=smoothstep(.074,.312,grit*.447+seam*.371);
        diffuseColor.rgb*=.31*soot+.165;
        totalEmissiveRadiance+=vec3(1.379,.319,.051)*angle*falloff*flutter*diffuseColor.r;
        totalEmissiveRadiance+=vec3(2.917,.847,.073)*vec3(1.,shell*.693,.287)*(vec3(.615,.117,.157)+1.85*diffuseColor.rgb)*shell;
      `)
  }
  return glow
}

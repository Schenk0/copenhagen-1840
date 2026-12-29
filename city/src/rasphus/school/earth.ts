import * as T from 'three'
import {axis} from '../../frelsers/site'
import {texture} from '../../surfaces'
import {impressions,shoePrints} from '../../ridebane/impressions'
import sand from '../../../assets/details/dense_sand.webp'
import fine from '../../../assets/details/dense_sand-n.webp'
import straw from '../../../assets/details/raked_dirt.webp'
import rough from '../../../assets/details/raked_dirt-n.webp'
import earth from '../../../assets/details/dirt_floor.webp'
import tread from '../../../assets/details/hoofmarks.webp'
import {yardHeight} from './site'

function earthMaterial(){
  const m=new T.MeshStandardMaterial({map:texture(sand,true),normalMap:texture(fine),side:T.DoubleSide,roughness:.921})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      straw:{value:texture(straw,true)},stalks:{value:texture(rough)},
      impressions,trail:{value:texture(tread)},clay:{value:texture(earth,true)}
    })
    shader.fragmentShader=shoePrints+'uniform sampler2D straw,stalks,trail,clay;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        vec2 grain=mat2(.91,.42,-.42,.91)*p*.471;
        vec2 along=p*.396;
        float skin=texture2D(clay,grain*.217).r;
        vec3 grit=texture2D(map,grain).rgb;
        vec3 loam=texture2D(clay,along).rgb;
        vec3 blades=texture2D(straw,along).rgb;
        // A pair of curving traces cut across the sand between
        // the gates. The dressing thins where stone starts to show.
        float warp=skin*.921+grit.r*.834;
        float walk=length((p-vec2(23.116,2.787))*vec2(.762,.831))-14.757;
        float turn=length((p-vec2(4.527,3.719))*vec2(.714,1.31))-10.933;
        float track=min(abs(abs(walk+.75*warp)-.594),abs(abs(turn-.47*warp)-.614));
        float wheel=1.-smoothstep(.043,.229,track);
        float rut=1.-smoothstep(.891,1.837,min(abs(walk+.75*warp),abs(turn-.47*warp)));
        float litter=texture2D(straw,p*.091).r*.792+.421*skin+.272*grit.b;
        float hay=smoothstep(.331,.451,litter+.126*(1.-smoothstep(-15.,-8.,p.y)));
        float wear=smoothstep(.501,.676,skin+.164*warp);
        vec2 trace=vec2(.53,.497)+p*vec2(.01042,.00833);
        vec2 hoof=texture2D(trail,trace).rg;
        vec3 marks=hoofRelief(p+vec2(.31*skin,.22*warp))*(.24+.391*rut+.37*wear);
        vec3 field=mix(grit*vec3(.919,.984,1.215),loam*vec3(.552,.776,1.049),.779*wear);
        vec3 floor=mix(field,blades*vec3(1.047,1.021,1.138),hay*.938);
        float drift=texture2D(clay,along*.071).r;
        float dust=smoothstep(.392,.606,drift+(.481-skin)*.711+(grit.r-.286)*.683);
        vec3 stain=mix(vec3(.325,.344,.369),vec3(.899,.952,1.034),dust);
        floor*=max(.132,.604+.553*warp-.23*rut-.247*wheel-.422*hoof.x+1.947*(hoof.y-.502)+1.035*marks.z);
        diffuseColor.rgb*=floor*stain;
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 a=mat2(.91,-.42,.42,.91)*(texture2D(normalMap,grain).xy-.5);
        vec2 b=texture2D(stalks,along).xy-.5;
        vec2 steps=vec2(1./3072.,0.);
        float u=texture2D(trail,trace-steps).g-texture2D(trail,trace+steps).g;
        float v=texture2D(trail,trace-steps.yx).g-texture2D(trail,trace+steps.yx).g;
        vec2 n=mix(3.616*a,2.716*b,hay)+2.02*vec2(u,v)+1.87*marks.xy;
        normal=normalize(tbn*vec3(n,1.));
      `)
  }
  return m
}

export function ridingYard(parent:T.Group){
  const pos=[],uv=[],faces=[],count=88
  for(let i=0;i<=count;i++)for(let j=0;j<=count;j++){
    const u=(j-count/2)*.397,v=(i-count/2)*.384
    const x=u-80,n=v-4
    pos.push(...axis.pos(x,yardHeight(x,n),n))
    uv.push(u,v)
    if(i===count||j===count)continue
    const a=i*(count+1)+j,b=a+count+1
    faces.push(a,a+1,b,b,a+1,b+1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,earthMaterial())
  mesh.receiveShadow=true
  mesh.name='Veterinairskolen · gårdsplads'
  parent.add(mesh)
}

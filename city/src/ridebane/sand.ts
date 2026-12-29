import * as T from 'three'
import {texture} from '../surfaces'
import {lane} from './site'
import {arenaHeight,middle} from './arena'
import sand from '../../assets/details/dense_sand.webp'
import fine from '../../assets/details/dense_sand-n.webp'
import flint from '../../assets/details/gravelly_sand.webp'
import coarse from '../../assets/details/gravelly_sand-n.webp'
import tread from '../../assets/details/hoofmarks.webp'
import {impressions,shoePrints} from './impressions'
import furrows from '../../assets/details/raked_dirt.webp'

function going(){
  const m=new T.MeshStandardMaterial({
    map:texture(sand,true),normalMap:texture(fine),
    side:T.DoubleSide,roughness:.946
  })
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      field:{value:texture(tread)},gravel:{value:texture(flint,true)},gravelFace:{value:texture(coarse)},
      impressions,harrow:{value:texture(furrows,true)},
      line:{value:new T.Vector2(lane.dx,lane.dz)}
    })
    shader.fragmentShader=shoePrints+'uniform sampler2D field,gravel,gravelFace,harrow; uniform vec2 line;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        vec2 extent=abs(p-vec2(0.,199.57));
        float outside=max(max(extent.x-44.316,extent.y-54.368),.707*(extent.x+extent.y-90.944));
        vec2 f=p*.526;
        vec2 g=mat2(.816,.578,-.578,.816)*p*.406;
        vec3 grit=texture2D(gravel,g).rgb;
        vec3 bed=texture2D(map,f).rgb;
        vec3 tone=texture2D(map,g*.074).rgb;
        vec2 tracks=vec2((p.x+48.)/96.,(p.y-139.)/120.);
        vec2 trail=texture2D(field,tracks).rg;
        float old=trail.r,hoof=trail.g-.502;
        float damp=smoothstep(.223,.455,tone.r-.26*old);
        // The large map records where each rider works. A second,
        // much finer impression holds the shoe and the raised fringe.
        vec3 beds=texture2D(harrow,vec2(p.y*.078,p.x*.102)).rgb;
        vec2 drift=vec2(tone.r-.302,beds.r-.161);
        // Keep the footprint close to a metre as the full map streams in.
        float metre=log2(float(textureSize(field,0).x)/96.);
        float wear=textureLod(field,tracks+.057*drift,metre).r;
        float depth=smoothstep(.015,.237,old*.628+.734*wear);
        vec3 mark=hoofRelief(p+.686*drift);
        vec3 scuff=texture2D(harrow,vec2(p.y*.361,p.x*.297)+tone.rg*.16).rgb;
        float broken=smoothstep(.156,.361,scuff.r+grit.r*.372+.88*drift.y);
        float track=smoothstep(.011,.134,wear)*(.24+.78*broken);
        float loose=smoothstep(.225,.406,bed.r*.496+tone.r*.431+grit.r*.263);
        float shingle=clamp(.19+.367*loose+.413*smoothstep(-3.,.43,outside)-.24*old,.06,.837);
        vec3 dirt=mix(bed*vec3(.767,.753,.71),grit*vec3(.833,.937,1.321),shingle);
        dirt*=.765+.43*loose+.103*texture2D(gravel,p*.046).g;
        dirt*=mix(vec3(.678,.596,.526),vec3(1.),damp);
        // Faint parallel ridges left by the drag break up where the
        // horses have circled. Fade them before they start to alias.
        float angle=p.y*36.82+sin(p.x*.317+p.y*.044)*1.527+5.33*grit.b;
        float rake=(1.-depth)*sin(angle)*(1.-smoothstep(.52,3.8,fwidth(angle)));
        float scoured=clamp(.06+.212*broken+.391*track+.615*depth,0.,.908);
        vec3 looseSand=mix(dirt,scuff*vec3(1.289,1.25,1.185),.48*scoured);
        dirt=mix(looseSand,dirt*vec3(.509,.521,.545),.58*scoured);
        dirt*=clamp(.98+drift.x*1.72+drift.y*1.195,.821,1.227);
        dirt*=1.-.266*old+1.563*hoof+.069*rake+1.43*mark.z*scoured;
        diffuseColor.rgb*=dirt*vec3(.851,.936,1.143);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 tilt=mat2(.816,-.578,.578,.816)*(texture2D(gravelFace,g).xy-.5);
        vec2 ripples=texture2D(normalMap,f).xy-.5;
        vec2 grain=mix(ripples*1.873,tilt*2.034,shingle);
        vec2 s=vec2(1./3072.,0.),t=vec2(0.,1./3840.);
        float slopeU=texture2D(field,tracks-s).g-texture2D(field,tracks+s).g;
        float slopeV=texture2D(field,tracks-t).g-texture2D(field,tracks+t).g;
        vec2 slope=grain+vec2(.0,.059*rake)+1.556*vec2(slopeU,slopeV)
             +mark.xy*(scoured*2.15);
        vec2 xz=mat2(line.y,-line.x,line.x,line.y)*slope;
        normal=normalize(mat3(viewMatrix)*vec3(xz.x,1.,xz.y));
      `)
  }
  return m
}

// The lip tapers out over the paving. Disturb the verge slightly, so
// the edge is made by hooves and drag marks rather than a kerbstone.
export function sandCourse(parent:T.Group){
  const nx=178,nz=218,p=[],uv=[],faces=[]
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
    const x=(i-nx*.5)*.51,d=(j-nz*.5)*.51+middle
    const a=x+.154*Math.sin(d*1.18)+.046*Math.sin(6*d+.32*x)
    const b=d+.132*Math.sin(x*1.541)+.097*Math.sin(x*3.4-d)
    const y=arenaHeight(a,b)
    const h=y===undefined?-.079:y+.0087*Math.sin(x*1.981-d)*Math.sin(2.31*d+x*.625)
    p.push(...lane.pos(d,h,x))
    uv.push(x,d)
    if(i===nx||j===nz)continue
    const left=j*(nx+1)+i,right=left+nx+1
    faces.push(left,right,left+1,right,right+1,left+1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,going())
  mesh.receiveShadow=true
  mesh.userData.fixedWorld=mesh.userData.groundDetail=true
  mesh.name='Riding ground'
  parent.add(mesh)
}

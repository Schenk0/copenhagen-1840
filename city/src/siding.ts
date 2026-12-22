import * as T from 'three'
import { texture } from './surfaces'
import lime from '../assets/details/plastered_wall_03.webp'
import linen from '../assets/fronts/renderNormal.webp'
import rain from '../assets/details/concrete_wall_003.webp'
import relief from '../assets/details/concrete_wall_003-n.webp'
import masonryColour from '../assets/details/whitewashed_brick.webp'
import pointing from '../assets/details/whitewashed_brick-n.webp'
import brick from '../assets/details/worn_brick_wall.webp'
import joints from '../assets/details/worn_brick_wall-n.webp'
import stain from '../assets/details/rough_plaster_brick_04-h.jpg'
import face from '../assets/details/rough_plaster_brick_04.webp'
import chips from '../assets/details/rough_plaster_brick_04-n.webp'
import grain from '../assets/details/old_planks_02.webp'
import splinter from '../assets/details/old_planks_02-n.webp'
import oldPaint from '../assets/details/wood_peeling_paint_weathered.webp'
import worn from '../assets/details/wood_peeling_paint_weathered-n.webp'
import rust from '../assets/details/rusty_metal_04.webp'
import rustN from '../assets/details/rusty_metal_04-n.webp'

// Project in metres so the material continues across triangles and reveals.
// The secondary pair remains available for the elevation in bays and storeys.
const coordinates = 'varying vec3 place; varying vec2 plan;\n'
const projection = `
  #include <uv_vertex>
  vec2 flatPoint=abs(normal.y)>.82 ? position.xz : vec2(dot(position.xz,vec2(-normal.z,normal.x)),position.y);
  place=vec3(flatPoint,position.y);
  plan=uv;
  vMapUv=flatPoint*.5;
  vNormalMapUv=vMapUv;
`

export const masonry=new T.MeshStandardMaterial({
  vertexColors:true,side:T.DoubleSide,map:texture(lime,true),normalMap:texture(linen),roughness:.89
})
masonry.userData.outdoors=true
masonry.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{
    wash:{value:texture(rain,true)},pits:{value:texture(relief)},
    pale:{value:texture(masonryColour,true)},paleN:{value:texture(pointing)},
    dark:{value:texture(brick,true)},darkN:{value:texture(joints)},
    marks:{value:texture(stain)}
  })
  shader.vertexShader=coordinates+shader.vertexShader.replace('#include <uv_vertex>',projection)
  shader.fragmentShader=coordinates+`
    uniform sampler2D wash,pits,pale,paleN,dark,darkN,marks;
  `+shader.fragmentShader
    .replace('#include <map_fragment>',`
      float height=place.z;
      float kind=floor(plan.y*.1);
      vec2 local=vec2(plan.x,mod(plan.y,10.));
      vec2 bay=fract(local);
      vec2 p=place.xy;
      vec2 brickUv=p*vec2(.481,.478);
      vec2 shift=vec2(1.161*sin(p.x*.31+.276*p.y),1.124*cos(p.x*.43-p.y*.243));
      vec2 faceUV=p*.262+.115*shift;
      vec3 chalk=texture2D(map,faceUV).rgb;
      float leaks=texture2D(marks,p*vec2(.22,.069)).r;
      float flaws=texture2D(marks,p*.56).r;
      vec2 pattern=vec2(.124*cos(p.y*.711+p.x*.123),.163*sin(p.y*.392+p.x*.253));
      vec2 weatherUV=p*vec2(.193,.233)+.129*shift+pattern+vec2(.127+.009*sin(p.y*.82),.211);
      vec3 grime=texture2D(wash,weatherUV).rgb;
      float wet=1.-smoothstep(.0,.44+.86*leaks,height);
      float mineral=texture2D(wash,p*vec2(-.068,.085)).r;
      float patina=clamp(.63-grime.r+.13*(leaks-.52),0.,1.)*(.42+.44*min(.84,mineral));
      float oxides=smoothstep(.22,.61,patina+.19*wet);
      float base=1.-step(1.5,kind);
      float reveal=1.-step(.5,kind);
      float faceBrick=step(4.5,kind);
      float first=faceBrick*(1.-step(1.,local.y));
      float bare=step(3.5,kind)-first;
      float bands=step(2.5,kind)*(1.-bare)*(1.-step(1.,local.y));
      float abraded=smoothstep(.461,.597,.376*(1.-flaws)+.354*patina+.151*leaks+.11*wet+.11*(mineral-.47));
      float bricks=max(bare,abraded*(1.-base));
      vec3 old=texture2D(dark,brickUv*vec2(.647,.674)).rgb;
      vec3 newBrick=texture2D(pale,brickUv).rgb;
      vec3 tint=mix(vec3(.94),chalk*vec3(3.88,4.27,5.02),.69);
      tint*=clamp(.97+.155*(leaks-.46)-.53*patina+.068*(flaws-.59),.34,1.21);
      tint=mix(tint,tint*newBrick*vec3(2.61,3.,3.8),.079+.32*abraded);
      tint*=mix(vec3(1.),vec3(.69,.61,.49),oxides);
      // Sill drips, weathering of the plinth and the shadow from projecting trim.
      float fromEdge=min(bay.x,1.-bay.x);
      float run=(1.-smoothstep(.009,.058,abs(fromEdge-.206+.011*flaws)))*(1.-smoothstep(.047,.421,mod(1.24-bay.y,1.)));
      float under=1.-smoothstep(.0,.133,mod(1.23-bay.y,1.));
      float belt=1.-smoothstep(.0,.079,1.-bay.y);
      tint*=1.-(1.-base)*(.18*run*(.37+leaks)+.29*under*smoothstep(.16,.263,fromEdge)+.12*belt);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.354,.298,.243),first);
      vec3 limewash=diffuseColor.rgb*tint;
      vec3 scab=old*vec3(1.065,.848,.698)*mix(.73,1.15,leaks);
      vec3 exposed=mix(scab,newBrick*diffuseColor.rgb*2.35,bare);
      vec3 masonry=diffuseColor.rgb*(vec3(.67)+3.18*old+newBrick*.411);
      exposed=mix(exposed,masonry,bare*faceBrick);
      diffuseColor.rgb=mix(limewash,exposed,bricks);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.51,.47),wet);
      diffuseColor.rgb*=.72+.28*smoothstep(.019,.368,height+.097*flaws);
      vec2 courses=vec2(p.x*1.14,local.y*9.);
      courses.x+=.5*mod(floor(courses.y),2.);
      vec2 boundary=fract(courses);
      float groove=(1.-smoothstep(.018,.049,abs(boundary.y-.052)))*bands;
      float mortar=(1.-smoothstep(.0,.017,abs(boundary.x-.033)))*bands;
      diffuseColor.rgb*=1.-.39*groove-.089*mortar;
      float plinth=base*(1.-reveal);
      diffuseColor.rgb*=1.-plinth*(.134+.24*(1.-flaws));
      float lip=sign(boundary.y-.052)*groove;
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 n1=texture2D(normalMap,p*.386).xy-.5;
      vec2 n2=texture2D(pits,weatherUV).xy-.5;
      vec2 n3=texture2D(paleN,brickUv).xy-.5;
      vec2 n4=texture2D(darkN,brickUv*vec2(.647,.674)).xy-.5;
      vec2 n=mix(n1*1.07+n2*(.68+patina)+n3*(.132+.7*abraded),mix(n4,n3,bare*(1.-faceBrick))*1.76,bricks);
      n.y+=lip*.375;
      normal=normalize(tbn*vec3(n,1.));
    `)
}
export const stone=new T.MeshStandardMaterial({
  vertexColors:true,side:T.DoubleSide,map:texture(face,true),normalMap:texture(chips),
  normalScale:new T.Vector2(.76,.76),roughness:.81
})
stone.onBeforeCompile=shader=>{
  shader.vertexShader=coordinates+shader.vertexShader.replace('#include <uv_vertex>',projection)
  shader.fragmentShader=coordinates+shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 surface=texture2D(map,vMapUv).rgb;
    float worn=texture2D(map,vMapUv*.41).r;
    float damp=1.-smoothstep(.025,.69,place.z);
    float fleck=texture2D(map,vMapUv*3.13).r;
    vec3 grain=mix(vec3(1.),surface*vec3(4.5,5.65,7.3),.66);
    diffuseColor.rgb*=grain*(.77+.47*fleck+.41*worn-.14*damp);
  `)
}
export const timber=new T.MeshStandardMaterial({
  vertexColors:true,side:T.DoubleSide,map:texture(grain,true),normalMap:texture(splinter),
  roughness:.74
})
timber.onBeforeCompile=shader=>{
  shader.uniforms.flakes={value:texture(oldPaint,true)}
  shader.uniforms.flakesN={value:texture(worn)}
  shader.vertexShader=coordinates+shader.vertexShader.replace('#include <uv_vertex>',projection)
  shader.fragmentShader=coordinates+`
    uniform sampler2D flakes,flakesN;
  `+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 uv0=vMapUv;
      vec3 oak=texture2D(map,uv0).rgb;
      float grain=dot(oak,vec3(.38,.48,.14));
      vec3 peeled=texture2D(flakes,uv0.yx*vec2(1.09,2.1)).rgb;
      float mark=texture2D(flakes,uv0.yx*.43).r;
      float crack=smoothstep(.088,.222,peeled.r)*(.26+.63*mark);
      float foot=1.-smoothstep(.07,.53,place.z);
      vec3 paint=diffuseColor.rgb;
      float field=clamp(.605+4.3*grain,.32,1.38);
      paint*=field*(.88+.84*min(.21,peeled.g))*(1.-.27*foot);
      diffuseColor.rgb=mix(paint,oak*vec3(.73,.65,.56),crack*(.47+foot));
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 ring=texture2D(normalMap,uv0).xy-.5;
      vec2 pit=texture2D(flakesN,uv0.yx*vec2(1.09,2.1)).yx-.5;
      normal=normalize(tbn*vec3(ring*1.12+pit*.72,1.));
    `)
}
export const metal=new T.MeshStandardMaterial({
  vertexColors:true,side:T.DoubleSide,map:texture(rust,true),normalMap:texture(rustN),
  normalScale:new T.Vector2(.19,.19),metalness:.58,roughness:.51,
})
metal.onBeforeCompile=shader=>{
  shader.vertexShader=coordinates+shader.vertexShader.replace('#include <uv_vertex>',projection)
  shader.fragmentShader=coordinates+shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 patina=texture2D(map,vMapUv*.76).rgb;
    diffuseColor.rgb*=.73+patina*vec3(2.,2.74,2.9);
  `)
}

import red from '../assets/details/red_bricks_04.webp'
import redN from '../assets/details/red_bricks_04-n.webp'
import yellow from '../assets/details/yellow_brick.webp'
import yellowN from '../assets/details/yellow_brick-n.webp'

function bondedBrick(clay:string,pores:string){
  const m=new T.MeshStandardMaterial({map:texture(clay,true),normalMap:texture(pores),vertexColors:true,
    side:T.DoubleSide,roughness:.844,normalScale:new T.Vector2(.831,.831)})
  m.onBeforeCompile=shader=>{
    shader.uniforms.leak={value:texture(stain)}
    shader.uniforms.discolour={value:texture(rain,true)}
    shader.vertexShader=coordinates+shader.vertexShader.replace('#include <uv_vertex>',projection)
    shader.fragmentShader=coordinates+'uniform sampler2D leak,discolour;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 st=vMapUv;
        vec3 clay=texture2D(map,st).rgb;
        float value=dot(clay,vec3(.39,.48,.13));
        float tide=texture2D(leak,st*vec2(.72,.212)).r;
        vec3 grime=texture2D(discolour,st*vec2(.51,.32)).rgb;
        float shade=1.-smoothstep(.056,.838+tide*.43,place.z);
        vec3 fired=mix(vec3(value),clay,.536)*vec3(3.82,4.23,4.73);
        float salt=smoothstep(.57,.84,tide)*smoothstep(.21,.56,grime.r);
        vec3 damp=mix(vec3(1.),vec3(.459,.483,.395),shade);
        diffuseColor.rgb*=fired*damp*(.76+grime.r*.33+tide*.39);
        diffuseColor.rgb+=vec3(.18,.169,.145)*salt;
      `)
  }
  return m
}
export const redBrick=bondedBrick(red,redN)
export const yellowBrick=bondedBrick(yellow,yellowN)

// A straight projection along the tangent collapses to a line on a
// circular shaft. Blend three stone projections across the curved face.
export const turnedStone=stone.clone()
turnedStone.onBeforeCompile=shader=>{
  const shape='varying vec3 shaft,axis;\n'
  shader.vertexShader=shape+shader.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    shaft=position;
    axis=normal;
    vNormalMapUv=vec2(position.x-position.z,position.y);
  `)
  shader.fragmentShader=shape+`
    vec3 triplanar(sampler2D source,vec3 p,vec3 s) {
      return texture2D(source,p.zy).rgb*s.x+texture2D(source,p.zx).rgb*s.y+texture2D(source,p.xy).rgb*s.z;
    }
  `+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec3 amount=axis*axis;
      amount*=amount;
      amount/=dot(amount,vec3(1.));
      vec3 granite=triplanar(map,shaft*.556,amount);
      vec3 grit=triplanar(map,shaft*3.65,amount);
      float stain=1.-smoothstep(.074,.314,shaft.y+.164*granite.b);
      vec3 hue=mix(vec3(1.),granite*vec3(4.5,5.65,7.3),.487);
      diffuseColor.rgb*=hue*(.712+1.4*grit.r-.294*stain);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 poke=triplanar(normalMap,shaft*.556,amount).xy-.5;
      normal=normalize(normal+vec3(poke*.54,0.));
    `)
}

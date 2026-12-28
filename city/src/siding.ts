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
masonry.userData.depthFirst=true
masonry.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{
    wash:{value:texture(rain,true)},pits:{value:texture(relief)},
    pale:{value:texture(masonryColour,true)},paleN:{value:texture(pointing)},
    dark:{value:texture(brick,true)},darkN:{value:texture(joints)},
    marks:{value:texture(stain)}
  })
  // Split off the packed bay count before interpolation. At arm's length
  // the large offset would quantise the derivatives used to locate sills.
  shader.vertexShader=coordinates+shader.vertexShader.replace('#include <uv_vertex>',projection+`
    vMapUv.x=floor(uv.x/256.);
    plan.x=uv.x-vMapUv.x*256.;
  `)
  shader.fragmentShader=coordinates+`
    uniform sampler2D wash,pits,pale,paleN,dark,darkN,marks;
  `+shader.fragmentShader
    .replace('#include <map_fragment>','')
    .replace('#include <color_fragment>',`
      #include <color_fragment>
      float height=place.z;
      vec2 extent=vec2(vMapUv.x,floor(plan.y/100.));
      float kind=mod(floor(plan.y*.1),10.);
      vec2 local=vec2(plan.x,mod(plan.y,10.));
      vec2 p=place.xy;
      float reveal=1.-step(.5,kind);
      float base=1.-step(1.5,kind);
      float plinth=base-reveal;
      float faceBrick=step(4.5,kind);
      float first=faceBrick*(1.-step(1.,local.y));
      float bare=step(3.5,kind)-first;
      float bands=step(2.5,kind)*(1.-bare)*(1.-step(1.,local.y));
      float age=fract(dot(diffuseColor.rgb,vec3(3.422,1.739,5.355)));
      float years=(.361+.593*age-.138*bands)*mix(.67,1.,step(.5,extent.x));
      // The lime binder bleaches in sun. Each application has a different
      // opacity, from fresh opaque paint to a thin veil over fired brick.
      vec2 shift=vec2(sin(p.x*.31+.276*p.y),cos(p.x*.43-p.y*.243));
      vec2 washUV=p*vec2(.193,.233)+.157*shift+vec2(.127,.211)+age*vec2(.42,.81);
      vec3 chalk=texture2D(map,p*.268+.083*shift).rgb;
      vec3 grime=texture2D(wash,washUV).rgb;
      float patches=texture2D(wash,p*vec2(-.071,.085)+shift*.026).r;
      float leaks=texture2D(marks,p*vec2(.25,.073)+age).r;
      float flaws=texture2D(marks,p*.58).r;
      float streaks=texture2D(marks,p*vec2(1.57,.14)+.041*shift).r;
      float pitsAt=texture2D(wash,p*.614+.011*shift).r;
      float stain0=clamp(.706-grime.r,0.,1.);
      float oxides=smoothstep(.285,.657,stain0+.16*leaks);
      float damp=1.-smoothstep(.028,.356+leaks*.84+.137*flaws,height+.088*streaks);
      float salt=(1.-smoothstep(.024,.135,abs(height-.34-.52*leaks+.18*(pitsAt-streaks))))*
                 smoothstep(.34,.68,flaws+.45*(.64-pitsAt));

      // Water enters at a party wall, trails under sills and pools at
      // the foot of the wall. Keep the stone courses level throughout.
      // Modelled monuments use raw metre UVs. Only a house facade
      // carries a measured bay layout for gutter and sill stains.
      float wall=(1.-base)*step(.5,extent.x);
      float spacing=clamp(fwidth(p.x)/max(fwidth(plan.x),.00001),1.,6.);
      float drain=min(abs((local.x-.004)*spacing-.125),(extent.x+.004-local.x)*spacing+.082);
      float pipe=1.-smoothstep(.052,.255+.198*leaks,drain-.073*streaks);
      float cornice=1.-smoothstep(.012,.148+.128*flaws,extent.y-local.y);
      float joint=wall*max(pipe*.77,cornice);
      // Match facade.windowWidth and lights, including the sill overhang.
      float span=min(.756,min(.203+.227*spacing,.345*spacing));
      float end=abs(fract(local.x)-.504)*spacing-span-.075;
      float row=floor(local.y+.5);
      float sill=mix(.224,.211,step(extent.y-1.,row));
      float fall=row+mix(.207,sill,step(.5,row))+.001-local.y;
      float below=wall*step(row+.5,extent.y)*step(0.,fall);
      float drips=below*(1.-smoothstep(.024,.19+.42*leaks,fall));
      float run=drips*(1.-smoothstep(.012,.067+.105*flaws,abs(end+.045*(streaks-.5))));
      float under=below*(1.-smoothstep(.013,.126,fall))*(1.-smoothstep(-.05,.048,end));
      float runoff=run*(.31+1.24*streaks)+joint*(.42+.76*streaks+.29*leaks);
      float darken=min(.77,.37*runoff+under*(.199+.197*leaks));
      // Successive coats leave islands of fresher lime. The previous wash
      // and the brick bond read through at the thin, rain-scoured edges.
      float coat=smoothstep(.53,.69,.4*patches+.33*leaks+.27*flaws+.21*(pitsAt-.63));
      float weather=wall*(1.-bare);
      float thin=weather*(1.-coat)*years;
      float opacity=.548+.336*patches+.189*flaws+.212*(1.-age);
      float patina=years*(stain0+.433*(.61-patches)+.171*(.5-flaws));
      float abrasion=years*(.57*stain0+.28*(1.-flaws)+.36*(.59-patches)+
                     .261*(1.-pitsAt)+.21*darken+.14*(.41-streaks));
      float edge=abrasion+.183*damp+.093*joint+.197*(.5-chalk.r)+
                 weather*(.073*runoff+.16*(.59-pitsAt)-.046*coat);
      float abraded=smoothstep(.566,.607,edge)*(1.-reveal);
      float flake=smoothstep(.465,.554,edge)*(1.-reveal)-abraded;
      float bricks=max(bare,abraded);
      vec2 brickUv=p*vec2(.481,.478);
      vec2 oldUv=brickUv*vec2(.814,1.08);
      vec3 old=texture2D(dark,oldUv).rgb;
      vec3 newBrick=texture2D(pale,brickUv).rgb;
      vec3 tint=mix(vec3(.984),chalk*vec3(4.,4.67,5.57),.824);
      tint*=clamp(.97+.212*(leaks-.47)-.682*patina+.104*(flaws-.53)+.147*(pitsAt-.61),.38,1.21);
      float showing=clamp(1.027-opacity+.096*age+.41*abrasion,.015,.792);
      showing=mix(showing,showing*(.5-.25*coat)+.48*smoothstep(.275,.52,edge),weather);
      tint*=mix(vec3(1.),old*vec3(3.84,4.52,5.32),showing*.83);
      tint*=mix(vec3(1.),vec3(.783,.652,.481),oxides*mix(.836,.37+.59*age,weather));
      vec3 pigment=mix(diffuseColor.rgb,vec3(.472,.416,.348),first);
      pigment*=1.+weather*(vec3(.154,.187,.219)*coat-.055)-.078*thin;
      vec3 thinner=vec3(.65,.535,.417)*(.72+flaws*.46);
      float fade=clamp(.445-opacity*.42+.317*patina+.432*flake+.259*salt,0.,.75);
      vec3 limewash=mix(pigment,thinner,fade)*tint;
      vec3 scab=old*vec3(.883,.539,.385)*(.59+.73*leaks);
      vec3 exposed=mix(scab,newBrick*diffuseColor.rgb*2.35,bare);
      vec3 masonry=diffuseColor.rgb*(vec3(.67)+3.18*old+newBrick*.411);
      exposed=mix(exposed,masonry,bare*faceBrick);
      diffuseColor.rgb=mix(limewash,exposed,bricks);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.46,.384),damp);
      diffuseColor.rgb*=(.73+.27*smoothstep(.019,.368,height+.097*flaws));
      diffuseColor.rgb*=1.-vec3(.79,.86,.92)*darken;
      // Dressed joints on the lower storey, partly filled by lime on the plinth.
      vec2 courses=vec2(p.x*1.14,local.y*mix(9.,3.,plinth));
      vec2 width=max(vec2(.012,.036),.5*fwidth(courses));
      courses.x+=.5*mod(floor(courses.y),2.);
      vec2 line=fract(courses+vec2(.467,.448))-.5;
      vec2 cut=(1.-smoothstep(vec2(0.),width+vec2(.012,.046),abs(line)))*vec2(.012,.036)/width;
      cut*=bands+plinth*(.73-.47*coat);
      diffuseColor.rgb*=1.-.46*cut.y-.21*cut.x;
      diffuseColor.rgb*=1.-plinth*(.134+.24*(1.-flaws));
      vec2 lip=sign(line)*cut;
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 n1=texture2D(normalMap,p*.386).xy-.5;
      vec2 n2=texture2D(pits,washUV).xy-.5;
      vec2 n3=texture2D(paleN,brickUv).xy-.5;
      vec2 n4=texture2D(darkN,oldUv).xy-.5;
      vec2 render=n1*1.361+n2*(.783+1.57*patina)+n4*(.089+showing*.82);
      vec2 n=mix(render,mix(n4,n3,bare*(1.-faceBrick))*1.76,bricks);
      n+=lip*vec2(.19,.375);
      vec3 recess=vec3(dFdx(abraded),dFdy(abraded),0.);
      normal=normalize(tbn*vec3(n,1.)+.379*recess);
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

// A dressed interior stone keeps the tool marks and subtle veins. The
// stonework on street fronts has a separate, much rougher weathering pass.
import vein from '../assets/details/marble_rock_02.webp'
export const honed=new T.MeshStandardMaterial({
  vertexColors:true,side:T.DoubleSide,map:texture(vein,true),normalMap:texture(linen),
  normalScale:new T.Vector2(.116,.116),roughness:.659
})
honed.onBeforeCompile=shader=>{
  shader.uniforms.chalk={value:texture(lime,true)}
  shader.vertexShader=coordinates+shader.vertexShader.replace('#include <uv_vertex>',projection)
  shader.fragmentShader=coordinates+'uniform sampler2D chalk;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 uv0=vMapUv;
      vec3 mineral=texture2D(map,uv0*.77).rgb;
      float shade=texture2D(chalk,uv0*1.73).r;
      float grains=texture2D(chalk,uv0.yx*.419).r;
      float edge=1.-smoothstep(.028,.228,place.z);
      diffuseColor.rgb*=mix(vec3(1.),mineral*vec3(1.47,1.77,2.24),.354+.25*edge);
      diffuseColor.rgb*=.701+.737*shade+.47*grains;
    `)
    .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.758-.13*edge+.50*shade-mineral.r*.357,.36,.91);
    `)
}

import granite from '../assets/details/cobblestone_floor_08.webp'
import graniteNormal from '../assets/details/cobblestone_floor_08-n.webp'
// Stone laid in courses, with the rows set by the bridge or gateway.
export const graniteSetts=new T.MeshStandardMaterial({
  map:texture(granite,true),normalMap:texture(graniteNormal),vertexColors:true,
  normalScale:new T.Vector2(.826,.826),side:T.DoubleSide,roughness:.773
})
graniteSetts.onBeforeCompile=shader=>{
  shader.uniforms.soil={value:texture(lime,true)}
  shader.fragmentShader='uniform sampler2D soil;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 uv0=vMapUv;
      vec3 stone=texture2D(map,uv0).rgb;
      float warm=texture2D(soil,uv0*.558).r;
      float dirt=texture2D(soil,uv0.yx*.187).r;
      float film=smoothstep(.206,.478,dirt+.297*warm);
      diffuseColor.rgb*=mix(stone,vec3(.269,.193,.117),film*.71)*(.57+.82*warm);
    `)
}

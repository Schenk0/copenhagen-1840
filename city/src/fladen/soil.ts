import {start,stretch} from '../udkant78/flats'
import {traffic} from '../paving'
import {impressions,shoePrints} from '../ridebane/impressions'
import {soilMaterial} from '../rosenborg/meadow'
import {texture} from '../surfaces'
import grit from '../../assets/stone/soil.webp'

// Continue the city's wheel marks and soft contact shadows through the
// patches of dry grit, right to the exposed paving on the quay.
export function yardSoil(...args:Parameters<typeof soilMaterial>){
  const soil=soilMaterial(...args)
  const field=soil.onBeforeCompile
  soil.onBeforeCompile=(shader,renderer)=>{
    field.call(soil,shader,renderer)
    Object.assign(shader.uniforms,traffic.uniforms,{impressions,yardDirt:{value:texture(grit)}})
    shader.fragmentShader=shoePrints+`
      uniform vec2 wearCentre;
      uniform float wearSpan;
      uniform sampler2D roadMask,yardDirt;
    `+shader.fragmentShader
      // Beyond the walk, the country atlas continues south at a smaller
      // scale. Keep the uncompressed coordinates for the ground detail.
      .replace('vec3 groundPlan=',`
        float meadowZone=step(1000.,field.w)*step(0.,p.x)*step(${start}.,p.y);
        xy.y-=meadowZone*(p.y-${start}.)*(1.-1./${stretch}.)/field.w;
        vec3 groundPlan=`)
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        vec2 district=(p-wearCentre)/wearSpan;
        vec4 use=texture2D(roadMask,district+.5);
        float nearYard=1.-smoothstep(.342,.484,max(abs(district.x),abs(district.y)));
        float tread=nearYard*use.r;
        float contact=mix(1.,use.a,nearYard);
        vec4 dust=texture2D(yardDirt,p*.561+.049*tint);
        vec4 bedrock=texture2D(yardDirt,acres*.081);
        // Group exposed stones in decimetre patches. The high-frequency
        // normal and sand grain should never punch holes through the soil.
        float shore=(.194*groundPlan.g+.806*edge.g)*(1.-meadowZone);
        if(shore>.075){
          float coarse=textureLod(yardDirt,acres*.081,4.28).a-.564;
          float fine=textureLod(yardDirt,p*.249,3.951).a-.565;
          shore+=2.172*coarse+.671*fine;
          if(shore>.327)discard;
        }
        float track=smoothstep(.04,.826,tread+1.16*(dust.a-.583));
        float yardDry=smoothstep(.267,.788,.381*bedrock.b+.547*dust.a+.644*longGrain.r);
        float polish=smoothstep(.052,.826,stain*1.12+.32*track+.31*use.g*nearYard+.296*(.42-yardDry));
        vec3 chips=vec3(.172,.127,.097)*(.22+.846*dust.b+.562*dust.a);
        float mark=path*(.193+.556*yardDry+.212*track);
        vec3 shoe=hoofRelief(p+.347*bedrock.ba+.186*tint);
        vec3 sand=mix(trail,chips,.483-.274*yardDry);
        sand*=mix(vec3(.71,.698,.668),vec3(1.364,1.278,1.187),yardDry);
        sand*=vec3(.932,.972,1.06)*clamp(1.-.483*polish-.224*track+1.589*shoe.z*mark,.277,1.138);
        vec3 turf=lawn*mix(vec3(.808,.867,.951),vec3(1.242,1.023,1.133),yardDry);
        turf=mix(turf,sand,.249*smoothstep(.185,.58,trample+soilLine+.356*(yardDry-.5)));
        float margin=smoothstep(.183,.327,shore);
        diffuseColor.rgb=mix(turf,sand,path)*(1.-.233*edge.g-.26*margin);
        if(meadowZone>.5){
          vec3 grazing=groundPlan*(.846+.672*tint.g+.473*longGrain.r);
          diffuseColor.rgb=mix(diffuseColor.rgb,grazing,smoothstep(${start}.,${start+39}.,p.y));
        }
      `)
      .replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=.931-path*(.31*polish+.092*track);
      `)
      .replace('#include <clearcoat_normal_fragment_begin>',`
        vec2 rough=(dust.xy-.5)*path*.718+shoe.xy*(mark*2.35);
        normal=normalize(normal+tbn*vec3(rough,0.));
        #include <clearcoat_normal_fragment_begin>
      `)
      .replace('#include <aomap_fragment>',`
        reflectedLight.indirectDiffuse*=contact;
        reflectedLight.indirectSpecular*=.621*contact;
        reflectedLight.directSpecular*=.547;
      `)
  }
  return soil
}

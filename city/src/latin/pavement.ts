import {Batch, type P} from '../geometry'
import {honed} from '../siding'
import type {Chapel} from './craft'
import {point,plinth,local,rear,half,ambulatory} from './site'

const pavement=honed.clone()
pavement.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 uv0=vMapUv;
      vec2 t=uv0/.284;
      float tower=1.-step(20.8,uv0.x);
      vec2 tile=mix(t,t*.493,tower);
      vec2 id=floor(tile);
      vec2 m=abs(fract(tile)-.5);
      float octagon=.709-m.x-m.y;
      float diamond=1.-step(0.,octagon);
      float edge=min(.5-max(m.x,m.y),abs(octagon)*.704);
      if(tower>.5){diamond=0.;edge=.5-max(m.x,m.y);}
      float soft=clamp(.325*length(fwidth(tile)),.001,.07);
      float joint=1.-smoothstep(.007-soft,.012+soft,edge);
      float bevel=1.-smoothstep(.006-soft,.028+soft,edge);
      float cloud=fract(sin(dot(mod(id,63.),vec2(23.321,51.708)))*7462.33);
      vec3 mineral=texture2D(map,uv0*.241+.236*cloud).rgb;
      vec3 grain=texture2D(map,uv0*.749).rgb;
      vec3 ochre=mix(vec3(.357,.201,.109),vec3(.513,.357,.187),cloud);
      vec3 colour=mix(ochre,vec3(.063,.058,.056),diamond);
      colour=mix(colour,vec3(.277,.211,.152)*(.86+.297*cloud),tower);
      float scar=smoothstep(.109,.741,grain.g);
      float wear=clamp(.86+.396*(mineral.g-.491)+.174*scar,.574,1.056);
      vec3 fired=colour*wear*mix(1.,.839,bevel);
      fired=mix(fired,vec3(.081,.059,.046),joint);
      diffuseColor.rgb=fired;
    `)
    .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.692-.287*scar+.279*joint+.052*cloud,.336,.996);
    `)
    .replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      vec3 tangent=vec3(dFdx(bevel),dFdy(bevel),0.);
      normal=normalize(normal+.239*tangent);
    `)
}
export function floor({body}:Chapel){
  const b=new Batch()
  const poly:P[]=[point(0,-half),point(rear,-half)]
  for(let j=0;j<=32;j++){
    const a=-Math.PI*.5+j*Math.PI/32
    poly.push(point(rear+ambulatory*Math.cos(a),ambulatory*Math.sin(a)))
  }
  poly.push(point(rear,half),point(0,half))
  b.surface(0xb79269,poly,()=>plinth,local)
  const m=b.mesh(body.group,pavement)
  if(m)m.name='Vor Frue · teglfliser'
}

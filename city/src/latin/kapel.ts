import {DoubleSide,Group,MeshBasicMaterial} from 'three'
import {Batch} from '../geometry'
import {honed} from '../siding'
import {Chapel} from './craft'
import {chapelShell} from './kapelShell'
import {end,garden,north,outer,right,south,threshold,westEdge} from './kapelSite'
import {fittings} from './kapelObjects'
import {groins} from './kapelVault'
import {local,pt} from './petriSite'

function pavement(w:Chapel){
  const b=new Batch()
  const poly=[
    pt(westEdge(south),south),pt(right,south),pt(right,north),pt(outer(false,north),north),
    pt(outer(false,end),end),pt(garden(false,end),end),pt(garden(false,north),north),
    pt(garden(true,north),north),pt(garden(true,end),end),pt(westEdge(end),end),
  ]
  b.surface(0xb39c84,poly,()=>threshold,local)
  const slate=honed.clone()
  slate.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 st=vMapUv;
        float wear=smoothstep(.851,1.103,abs(st.y-24.174));
        float old=step(31.731,st.y);
        vec2 p=mix(st/vec2(.756,.729),st/vec2(.137,.279),old);
        p.x+=.5*mod(floor(p.y),2.);
        vec2 id=floor(p);
        float tile=fract(sin(dot(mod(id,31.),vec2(17.263,62.773)))*5011.491);
        vec2 edge=abs(fract(p)-.5);
        float rim=.5-max(edge.x,edge.y);
        float filterWidth=clamp(.431*length(fwidth(p)),.001,.16);
        float joint=1.-smoothstep(.004-filterWidth,.012+filterWidth,rim);
        vec3 speckle=texture2D(map,st*.353+.341*tile).rgb;
        vec3 slab=mix(vec3(.179,.149,.112),vec3(.39,.362,.294),tile);
        vec3 fired=mix(vec3(.176,.081,.052),vec3(.327,.147,.072),tile);
        vec3 surface=mix(slab,fired,old)*(.639+.878*speckle.g)*(1.-.139*wear);
        diffuseColor.rgb=mix(surface,vec3(.061,.045,.031),joint);
      `)
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(.639+.14*wear+.129*joint+.091*tile,.398,.874);
      `)
  }
  const m=b.mesh(w.body.group,slate)
  if(m)m.name='Sankt Petri kapel · fliser'
}

export function burialChapels(parent:Group){
  const a=new Group()
  a.name='Sankt Petri kapel'
  parent.add(a)
  const w=new Chapel(),centre=pt(-43.371,31.742)
  chapelShell(w)
  pavement(w)
  groins(w)
  fittings(w)
  const source=w.windows.mesh(w.body.group,new MeshBasicMaterial({side:DoubleSide,vertexColors:true}),false)
  if(source){
    source.name='Sankt Petri kapel window'
    source.visible=false
  }
  w.body.finish(a,'Sankt Petri kapel · fløje',centre,218)
  w.trim.finish(a,'Sankt Petri kapel · arkader',centre,119)
  w.fine.finish(a,'Sankt Petri kapel · gitre',centre,89)
}

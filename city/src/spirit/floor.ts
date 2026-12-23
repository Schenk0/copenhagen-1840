import {Batch} from '../geometry'
import {honed} from '../siding'
import {type Chapel,cream} from '../latin/craft'
import {at,axis,base,choirFloor,eastLine,inner,local,nave,outer,porch,pt,screen,step,western} from './site'

// Tile joints are evaluated in church coordinates, including the round
// return of the black and white marble sanctuary pavement.
export function pavement(w:Chapel){
  const b=new Batch()
  b.surface(0xbab2a7,[
    pt(.953,-outer),pt(porch-3.169,-outer),pt(porch-3.169,step),pt(porch+3.169,step),pt(porch+3.169,-outer),
    pt(screen+.459,-outer),pt(screen+.459,outer),pt(.953,outer),
  ],()=>base,local)
  b.surface(0xc8beac,[pt(screen,-5.226),pt(screen,5.226),...eastLine.map(p=>pt(...p))],()=>choirFloor,local)
  const paving=honed.clone()
  paving.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 st=vMapUv;
        float altar=1.-step(2.487,length(vec2(min(st.x-46.924,0.),st.y)));
        float walk=1.-step(1.562,abs(st.y));
        vec2 diagonal=mat2(.707,.707,-.707,.707)*st;
        vec2 t=mix(st/vec2(.636,.624),diagonal/.441,altar);
        vec2 id=floor(t),edge=abs(fract(t)-.5);
        float filterWidth=clamp(.431*length(fwidth(t)),.001,.164);
        float joint=1.-smoothstep(.004-filterWidth,.012+filterWidth,.5-max(edge.x,edge.y));
        float randomTile=fract(sin(dot(mod(id,31.),vec2(17.263,62.773)))*5011.491);
        vec3 speckle=texture2D(map,st*.353+.341*randomTile).rgb;
        vec3 stone=mix(vec3(.172,.127,.097),vec3(.397,.333,.274),randomTile);
        vec3 marble=mix(vec3(.041,.032,.029),vec3(.747,.681,.603),mod(id.x+id.y,2.));
        vec3 value=mix(stone,marble,altar)*(.628+.94*speckle.g)*(1.-.122*walk);
        diffuseColor.rgb=mix(value,vec3(.061,.045,.031),joint);
      `)
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(.667-.114*walk-.143*altar+.126*joint+.149*randomTile,.386,.919);
      `)
  }
  const m=b.mesh(w.body.group,paving)
  if(m)m.name='Helliggeistes · fliser'
  for(let i=0;i<3;i++){
    const x=screen-.728+i*.336,h=base+(i+1)*.159
    w.body.stone.box(0x9d8c7c,axis,x,h/2,0,.353,h,9.313)
    w.trim.stone.box(cream,axis,x-.166,h-.029,0,.082,.057,9.317)
  }
  for(const [x,n,r] of [[western,-outer,1.524],[porch,step,1.75]]){
    w.body.stone.box(0xa19788,axis,x,.061,n-.624,r*2,.122,1.054)
    w.body.stone.box(0xb4a594,axis,x,.113,n-.249,r*2-.037,.225,.533)
  }
  w.body.stone.quad(0x776451,at(nave-.053,.061,-inner),at(nave-.053,base,-inner),at(.793,base,-inner),at(.793,.061,-inner))
}

import {Batch} from '../geometry'
import {honed} from '../siding'
import type {Chapel} from './craft'
import {axis,choirFloor,east,eastLine,endDoor,local,north,outer,pocket,pt,sill,south,westEnd} from './petriSite'

const flagstone=honed.clone()
flagstone.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 uv0=vMapUv;
      vec2 a=abs(uv0);
      float aisle=1.-step(1.071,a.y);
      if(a.x<1.175 || a.y>8.923&&a.y<11.434 || a.x>10.23)aisle=1.;
      vec2 t=mix(uv0/vec2(.123,.269),uv0/.534,aisle);
      if(aisle<.5)t.y+=.5*mod(floor(t.x),2.);
      vec2 id=floor(t),rim=abs(fract(t)-.5);
      float edge=.5-max(rim.x,rim.y);
      float rough=clamp(.321*length(fwidth(t)),.001,.13);
      float joint=1.-smoothstep(.007-rough,.015+rough,edge);
      float bevel=1.-smoothstep(.003-rough,.027+rough,edge);
      float block=fract(sin(dot(mod(id,29.),vec2(23.321,51.708)))*7462.33);
      vec3 mineral=texture2D(map,uv0*.241+.236*block).rgb;
      vec3 grain=texture2D(map,uv0*.663).rgb;
      vec3 colour=mix(vec3(.258,.131,.066),vec3(.417,.243,.124),block);
      vec3 grey=mix(vec3(.166,.153,.141),vec3(.316,.276,.214),block);
      colour=mix(colour,grey,aisle);
      float polish=smoothstep(.316,.741,grain.g);
      float age=clamp(.739+.794*(mineral.g-.491)+.174*polish,.574,1.204);
      colour*=age*(1.-.196*bevel);
      diffuseColor.rgb=mix(colour,vec3(.062,.04,.031),joint);
    `)
    .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.82-.326*polish+.151*joint+.038*block,.344,.979);
    `)
}

export function floor(w:Chapel){
  const b=new Batch()
  b.surface(0xb69274,[
    pt(-outer,south),pt(-endDoor,south),pt(-endDoor,south-2.031),pt(endDoor,south-2.031),pt(endDoor,south),
    pt(outer,south),pt(outer,-pocket),pt(east+.785,-pocket),pt(east+.785,pocket),
    pt(outer,pocket),pt(outer,north),pt(-outer,north),pt(-outer,pocket),
    pt(westEnd,pocket),pt(westEnd,-pocket),pt(-outer,-pocket),
  ],()=>sill,local)
  b.surface(0xc9b090,[pt(9.251,5.067),...eastLine.slice(1,-1).map(([x,n])=>pt(x,n)),pt(9.251,-5.067)],()=>choirFloor,local)
  for(const [x,h] of [[8.718,sill+.144],[9.059,choirFloor]]){
    w.body.stone.box(0xa19784,axis,x,h/2,0,.387,h,9.526)
    w.trim.stone.box(0xc5b29f,axis,x-.184,h-.035,0,.073,.071,9.526)
  }
  const m=b.mesh(w.body.group,flagstone)
  if(m)m.name='Sankt Petri · fliser og tegl'
}

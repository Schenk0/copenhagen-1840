import {broendFloor,broendWalk} from '../broend/site'
import {royalGarden} from '../nordervold/site'
import {gardenGround} from '../garden/site'
import {canal} from './water'
import * as T from 'three'
import {Batch,random,type P} from '../geometry'
import {texture} from '../surfaces'
import {walks,parade,grounds,rotunda,limes,local,estate} from './walks'
import {pt} from './site'
import {wear} from './orders'
import {winding,linden} from './strolls'
import {inside} from '../geometry'
import ground from '../../assets/rosenborg/grass_ground.webp'
import tufts from '../../assets/rosenborg/grass_ground-n.webp'
import gravel from '../../assets/rosenborg/grass_path_2.webp'
import sand from '../../assets/rosenborg/grass_path_2-n.webp'
import clover from '../../assets/trees/leafy_grass_diff_1k.jpg'

const side=2048,step=side/544
export type Paths={grass:(u:number,n:number)=>boolean;texture:T.Texture}

export const pathMasks:T.DataTexture[]=[]

// Planting already reads the finished mask. The same bytes can go to
// the GPU without a second canvas copy when the garden comes into view.
export function readPathMask(g:CanvasRenderingContext2D){
  const {width,height}=g.canvas
  const pixels=g.getImageData(0,0,width,height).data
  const texture=new T.DataTexture(new Uint8Array(pixels.buffer),width,height)
  texture.magFilter=T.LinearFilter
  texture.minFilter=T.LinearMipmapLinearFilter
  texture.generateMipmaps=true
  texture.anisotropy=4
  texture.needsUpdate=true
  pathMasks.push(texture)
  return {texture,pixels}
}

// One metre-based field drives both the continuous paths and the plants.
// Red marks trodden earth, green gives the original stone paving room
// to show around the gates. Blue records patches of wear under mature trees.
export function design():Paths{
  const sheet=document.createElement('canvas')
  sheet.width=sheet.height=side
  const g=sheet.getContext('2d',{willReadFrequently:true})!
  g.fillStyle='black'
  g.fillRect(0,0,side,side)
  g.setTransform(step,0,0,step,112*step,258*step)
  const poly=(colour:string,path:P[])=>{
    g.beginPath()
    for(const a of path)g.lineTo(...a)
    g.closePath()
    g.fillStyle=colour
    g.fill()
  }
  g.lineJoin=g.lineCap='round'
  g.strokeStyle='#ff0000'
  for(const {d,w}of walks){
    g.lineWidth=w
    g.stroke(new Path2D(d))
  }
  g.lineWidth=7.433
  g.beginPath()
  g.arc(...rotunda,17.33,0,2*Math.PI)
  g.stroke()
  wear(g,parade)
  poly('#e40000',[[-74,-61],[-72,-229],[-65.297,-224],[-67,-63]])
  poly('#e30000',[[-88,-66],[-64,-62],[-62,0],[-86,1]])
  poly('#ea0000',[[-82,-43],[-65,-49],[43,-46],[57,-31],[66,-0.1],[42,8],[29,25],[-37,28],[-64,25],[-71,41],[-87,23]])
  poly('#13160e',[[1,-37],[46,-36],[50,-22],[46,-11],[13,-24],[1,-28]])
  poly('#1c130a',[[-48,1],[-45,-25],[-13,-31],[-6,-27],[-7,-23],[-34,-16],[-42,-2]])
  poly('#00ff00',[[-28,-9],[-21,-10],[-17,-15],[4,-17],[22,-13],[28,-11],[29,5],[26,12],[23,14],[1,15],[-25,12],[-28,8]])
  poly('#150d10',[[-67,-17],[-63,-1],[-57,1],[-51,-1],[-38,-10],[-33,-17],[-44,-24],[-59,-17]])
  poly('#131311',[[-68,21],[-64,15],[-58,13],[-50,15],[-43,22],[-47,25],[-59,26]])
  poly('#00ff00',[[-88,13],[-82,12],[-59,9.73],[-39,8.8],[-25,8.67],[-23,3.8],[-47,4.23],[-68,6.03],[-89,6.62]])
  poly('#00ff00',[[-39,33],[-76,24],[-79,24],[-75,49],[-63,63],[-41,60]])
  poly('#00ff00',[[74,-199],[78,-183],[207,-146],[224,-160]])
  poly('#0c0b09',[[24,24],[34,10],[35,5],[48,7],[59,18],[49,23],[36,20],[31,26]])
  // An uneven rim of worn soil where the parade meets the lime walks.
  g.beginPath()
  g.moveTo(...estate[0])
  for(const p of estate)g.lineTo(...p)
  g.closePath()
  g.lineWidth=5.44
  g.stroke()
  poly('#00ff00',canal)
  poly('#00ff00',broendFloor)
  broendWalk(g)
  royalGarden(g)
  gardenGround(g)
  g.globalCompositeOperation='lighter'
  for(const t of limes){
    const p=local(t.at)
    const mark=g.createRadialGradient(...p,.163,...p,t.scale*3.175)
    mark.addColorStop(0,'#9200fd')
    mark.addColorStop(.21,'#1200b6')
    mark.addColorStop(1,'#000000')
    g.fillStyle=mark
    g.fillRect(p[0]-8,p[1]-8,16,16)
  }
  g.globalCompositeOperation='source-over'
  const {texture,pixels}=readPathMask(g)
  function grass(u:number,n:number){
    const i=4*(Math.floor((u+112)*step)+side*Math.floor((n+258)*step))
    return pixels[i]<72 && pixels[i+1]<74 && pixels[i+2]<182
  }
  return {texture,grass}
}

export function soilMaterial(plan:T.Texture,u:number,n:number,w:number,h:number){
  const soil=new T.MeshStandardMaterial({map:texture(ground,true),normalMap:texture(tufts),roughness:.899,side:T.DoubleSide})
  soil.userData.outdoors=true
  soil.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      walkPlan:{value:plan},field:{value:new T.Vector4(u,n,w,h)},verge:{value:texture(clover,true)},
      peaShingle:{value:texture(gravel,true)},pebbles:{value:texture(sand)}})
    shader.fragmentShader='uniform sampler2D walkPlan,verge,peaShingle,pebbles; uniform vec4 field;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        mat2 angle=mat2(.832,.554,-.554,.832);
        vec2 f=p*.693+vec2(.047,-.083)*sin(p.yx*1.471);
        vec3 stones=texture2D(peaShingle,f).rgb;
        vec2 acres=angle*p;
        float bed=textureLod(map,acres*.051,5.).g;
        float hill=textureLod(peaShingle,p.yx*.038,4.1).g;
        vec2 tint=texture2D(map,f*.127).gr;
        vec2 streak=.166*(tint-.076)*vec2(4.,3.)+.15*(stones.rg-.17);
        vec2 xy=(p+field.xy+streak)/field.zw;
        vec3 groundPlan=texture2D(walkPlan,xy).rgb;
        vec3 edge=textureLod(walkPlan,xy,2.38).rgb;
        if(groundPlan.g>.529)discard;
        float mottling=(texture2D(verge,p*.19).g-.11)*.87;
        float trample=.64*groundPlan.r+.36*edge.r;
        float soilLine=.197*(stones.r-.16)-mottling;
        float worn=.127*sin(.424*p.x+.016*sin(p.y))+.21*sin(.139*p.y-.051*p.x)+.33*tint.g;
        float path=smoothstep(.22,.71,trample+soilLine+(1.-smoothstep(.66,.814,trample))*(worn-.23));
        float margins=1.-abs(2.*edge.r-1.);
        float scatter=smoothstep(.023,.16,.53*bed+.44*tint.r+.48*mottling+.17*hill);
        // Break the fine tile with a second scale of broad, irregular patches.
        vec2 drift=.053*sin(.846*acres.yx+1.66*tint);
        vec3 clump=texture2D(verge,.387*acres+drift+.054*tint).rgb;
        vec3 grass=texture2D(map,f*.516).rgb;
        vec3 lawn=mix(grass*vec3(.45,.84,.493),clump*vec3(.476,.823,.488),.286+.468*scatter);
        float stain=clamp(.634*groundPlan.b+.264*edge.b,0.,1.);
        lawn=mix(lawn,lawn*vec3(.553,.403,.332),stain);
        float lush=smoothstep(.047,.285,.72*clump.g+.45*grass.g);
        lawn*=mix(vec3(.663,.758,.68),vec3(1.05,1.05,.926),lush)*(.411+.34*scatter+.345*hill);
        // Dry crowns of the bastions, greener gullies and grain left
        // standing along their edges. Use the same coordinates on slopes.
        if(field.w>1000.){
          // From a spire, intersecting sine waves made every meadow look
          // chequered. Bend the edges of a broad, uneven drying pattern.
          vec2 swale=acres*vec2(.017,.036)+.221*sin(.061*acres.yx+.393*sin(.137*p));
          vec2 cell=floor(swale),v=fract(swale);
          v=v*v*(3.-2.*v);
          vec4 east=cell.x+vec4(0.,1.,0.,1.),north=cell.y+vec4(0.,0.,1.,1.);
          vec4 cuts=fract(sin(29.157*east+45.991*north)*12481.497);
          vec2 band=mix(cuts.xz,cuts.yw,v.x);
          float crown=1.583*(mix(band.x,band.y,v.y)-.456);
          // Let fine ripples merge into the sward when seen from a tower.
          float closeGrass=1.-smoothstep(74.,241.,length(vViewPosition));
          float spur=sin(.923*acres.x+2.7*sin(.142*acres.y))*.173*closeGrass;
          float dry=smoothstep(-.044,.932,crown+spur+.814*(scatter-.452));
          float weaving=cos(acres.y*2.311+.699*cos(.76*acres.x)+8.*tint.x)*closeGrass;
          lawn*=mix(vec3(.735,.812,.687),vec3(1.746,1.187,.886),dry)*(.966+.066*weaving);
          lawn=mix(lawn,stones*vec3(.921,.818,.682),.27*smoothstep(.384,1.071,dry+.663*mottling+.11*weaving));
        }
        vec3 longGrain=texture2D(peaShingle,angle*p*.21).rgb;
        stones=mix(stones,longGrain,.327+.122*sin(f.x*.21));
        vec3 trail=stones*vec3(1.295,1.113,.929)*(.773+.773*tint.r+.766*hill);
        trail=mix(trail,vec3(.216,.172,.12)*(1.+mottling),.26*(1.-margins));
        trail*=1.-.39*margins-.45*stain;
        diffuseColor.rgb*=mix(lawn,trail,path)*(1.-.441*edge.g);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 blades=texture2D(normalMap,f*.516).xy-.5;
        vec2 grit=texture2D(pebbles,f).xy-.5;
        normal=normalize(tbn*vec3(mix(blades*1.82,grit*1.661,path),1.));
      `)
  }
  return soil
}

export function lawn(parent:T.Group,paths:Paths){
  const turf=new Batch()
  const soil=soilMaterial(paths.texture,112,258,544,544)
  turf.surface(0xffffff,grounds,()=>.017,local)
  const m=turf.mesh(parent,soil,false)
  if(m)m.name='Kongens Have · grus og plæner'
}

// Install the irregular clumps after the axes were drawn. Museum views
// leave an opening between two groups at the foot of the promenade.
export function copses(paths:Paths){
  const r=random(1838)
  const clear=[winding,linden].flatMap(path=>{
    const route=new T.CatmullRomCurve3(path.map(([x,z])=>new T.Vector3(x,0,z)),true)
    return route.getPoints(Math.ceil(route.getLength()))
  })
  for(let i=0;i<931;i++){
    const u=-8+365*r(),n=379*r()-176
    if(!paths.grass(u,n)||!inside([u,n],estate))continue
    if(u<44||u<105&&n>0&&n<85)continue
    if(u>40&&n>154||u>273&&n>146)continue
    if((n-rotunda[1])**2+(u-rotunda[0])**2<576)continue
    const at=pt(u,n)
    if(limes.some(({at:[x,z]})=>(at[0]-x)**2+(at[1]-z)**2<72))continue
    if(clear.some(v=>(v.x-at[0])**2+(v.z-at[1])**2<4.472))continue
    const scale=1.02+.804*r()
    limes.push({at,scale,height:scale*(.778+.426*r())})
  }
}

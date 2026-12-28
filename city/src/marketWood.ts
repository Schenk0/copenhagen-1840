import * as T from 'three'
import type {Batch,Frame} from './geometry'
import {rod} from './moulding'
import {rectangle} from './placement'
import {prop} from './world'
import {texture} from './surfaces'
import boards from '../assets/market/weathered_planks_diff_1k.jpg'
import grain from '../assets/market/weathered_planks_nor_gl_1k.jpg'
import peeling from '../assets/details/wood_peeling_paint_weathered.webp'
import chips from '../assets/details/wood_peeling_paint_weathered-n.webp'

// Muted earths, iron red, a few blue and green shutters. The colours are
// conjectural. Both the horizontal joints and exposed fibres run in plank UVs.
const washes=[
  0x7f523a,0x596257,0x7b6051,0x8c785f,0x615842,0x995d40,
  0x7f836a,0x825c48,0x815b44,0x496157,0xa48464,0x776b5a,
  0x844c37,0x675349,0x615346,0x927157,0x8b614e,0x6a6149,
  0x576868,0x76513b,0x776957,0x605645,0x89503c,0x526755,
  0x997356,0xa54a35,0x456858,0x775746,0x857359,
]
export function boardsAt(i:number){
  return washes[i%washes.length]
}

export function plankMaterial(){
  const m=new T.MeshStandardMaterial({
    map:texture(boards,true),normalMap:texture(grain),
    vertexColors:true,roughness:.822,side:T.DoubleSide
  })
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    shader.uniforms.paintWear={value:texture(peeling,true)}
    shader.uniforms.chipNormal={value:texture(chips)}
    shader.vertexShader='varying vec3 plankPosition;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>',`
        #include <begin_vertex>
        plankPosition=position;
      `)
    shader.fragmentShader='varying vec3 plankPosition; uniform sampler2D paintWear,chipNormal;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        vec3 weathered=texture2D(map,p).rgb;
        float value=dot(weathered,vec3(.277,.57,.153));
        // Shift the worn paint independently of the joints. The long
        // streaks run down the boards and continue over the gable cuts.
        vec2 drift=plankPosition.xz*vec2(.114,.129);
        vec2 fibre=p.yx*vec2(1.64,1.58)+drift;
        vec3 scar=texture2D(paintWear,fibre).rgb;
        vec3 broad=texture2D(paintWear,p.yx*vec2(.311,.816)+drift.yx).rgb;
        float edge=fract(p.x*9.+.462);
        float plank=floor(p.x*9.+.462);
        float width=min(edge,1.-edge)*2.;
        float oil=.49+.51*sin(plank*3.481+dot(vColor.rgb,vec3(19.3,36.2,12.76)));
        float foot=1.-smoothstep(.0,.64,plankPosition.y+.24*scar.r+.18*oil-.21*broad.r);
        float split=1.-smoothstep(.035,.217,width);
        float rubbed=smoothstep(.084,.287,scar.r+.37*broad.r+.055*foot+.045*oil+.056*split);
        float bleach=smoothstep(.104,.31,broad.r+.089*oil+.05*scar.g);
        float grooves=clamp(.19+10.528*value,.097,1.31);
        vec3 paint=mix(vColor.rgb,vec3(.39,.298,.188),.213*bleach)*(.798+.608*broad.r)*grooves;
        vec3 bare=weathered*vec3(2.117,1.864,1.654);
        vec3 surface=mix(paint,bare,.059+.779*rubbed);
        float contact=1.-smoothstep(.017,.104,width);
        float grime=.792+.251*oil+.351*(broad.r-.12)-.321*contact;
        surface*=grime*mix(vec3(1.),vec3(.385,.367,.321),foot);
        diffuseColor.rgb*=surface;
      `)
      .replace('#include <color_fragment>','')
      .replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=.906-.144*rubbed-.063*foot;
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 grain=texture2D(normalMap,p).xy-.5;
        vec2 nick=texture2D(chipNormal,fibre).yx-.5;
        vec2 lip=vec2(.254*contact*sign(edge-.5),0.);
        normal=normalize(tbn*vec3(grain*2.08+nick*1.219+lip,1.));
      `)
  }
  return m
}

// Some hinged shutters lift up to form a stiff roof on trestles. Others
// need an open lane beside them, so braces cantilever the edge instead.
export function shutter(boards:Batch,wood:Batch,iron:Batch,f:Frame,
  w:number,front:number,eaves:number,id:number){
  const n=front+.087
  const depth=id===100?1.281:id===6?.862:1.034
  const h=eaves-.078
  const fall=id===100?.089:id===6?.091:.213
  const {pos}=f
  const lifted=(u:number,v:number,t=0)=>pos(u,h-v*fall+t,n+v*depth)
  const half=w*.5+.02
  const paint=id===100?0x846240:id===6?0x76513f:0x826348
  for(const s of [-1,1]){
    const a=s*.006,b=half*s
    boards.quad(paint,lifted(a,1),lifted(a,0),lifted(b,0),lifted(b,1),half*.5,depth*.5)
    for(const z of [a,b]){
      wood.quad(0x563f2d,lifted(z,1),lifted(z,1,-.052),lifted(z,0,-.052),lifted(z,0))
    }
    const u=b-s*.086
    wood.box(0x684d34,f,b/2,h-fall-.031,n+depth,half-.006,.075,.067)
    for(const x of [u,s*.182]){
      rod(wood,0x523e2f,lifted(x,0,-.039),lifted(x,1,-.039),.035,4)
      iron.box(0x4d372d,f,x,h,n-.021,.093,.092,.047)
      rod(iron,0x544032,lifted(x,0,.009),lifted(x,.209,.009),.016,4)
    }
    if(id===100||id===6||id===22){
      const p=f.point(u,n+depth-.045)
      wood.post(0x63472f,p,.018,h-fall-.038,.043,.033)
      iron.post(0x59402d,p,.012,.16,.046)
      rod(wood,0x593b2b,lifted(u,.717,-.048),lifted(u,.961,-.364),.023)
      prop(rectangle(f,u,n+depth-.045,.077,.077))
    }else{
      rod(wood,0x614730,pos(u,h-.779,front),lifted(u,.944,-.053),.034)
    }
  }
}

// Doors away from the selling side. Exposed rails carry the hinge straps.
export function backDoor(boards:Batch,wood:Batch,iron:Batch,f:Frame,
  id:number,front:number,eaves:number){
  const x=(id%2===0?-.92:.857)
  const n=-front-.052
  const w=.842+(id%3)*.06,side=w/2
  const h=eaves-.292
  const {pos}=f
  const c=boardsAt(id*7+5)
  boards.quad(c,pos(x-side,.139,n),pos(x-side,h,n),pos(x+side,h,n),pos(x+side,.139,n),w/2,(h-.139)/2)
  wood.box(0x443329,f,x,h,n-.009,w+.151,.112,.104)
  for(const s of [-1,1]){
    wood.box(0x5c4232,f,x+s*(side+.049),h/2,n,.089,h,.088)
  }
  for(const y of [.419,h-.187]){
    wood.box(0x694930,f,x,y,n-.021,w-.044,.099,.051)
    iron.box(0x42322b,f,x-side+.133,y,n-.056,.401,.034,.019)
    iron.post(0x3c2d23,f.point(x-side-.006,n-.059),y-.062,y+.062,.024)
  }
  iron.box(0x4d402b,f,x+side-.091,.99,n-.026,.258,.049,.036)
  iron.box(0x3b3226,f,x+side-.166,.953,n-.059,.041,.093,.041)
}

import * as T from 'three'
import {breezeShader, windTime} from '../breeze'
import {Batch, frame, type Frame, type P, random} from '../geometry'
import {sides} from '../mason'
import {raised, rod} from '../moulding'
import {texture} from '../surfaces'
import {sphere, turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import soil from '../../assets/stone/soil.webp'
import turf from '../../assets/holmen/grass.webp'
import turfNormal from '../../assets/holmen/grass-n.webp'
import path from '../../assets/holmen/path.webp'
import pathNormal from '../../assets/holmen/path-n.webp'
import {axis, crossing, gardenUV, parishLimes, lawns, memorials} from './plan'
import {ash, cream, lime, sandstone, shadow} from './stonework'

// The lighter walks are trampled soil. A narrow, more scuffed track
// runs along the crypt openings and connects the stair with the porch.
export const ground=new T.MeshStandardMaterial({map:texture(turf,true),side:T.DoubleSide,roughness:.913})
ground.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{
    earth:{value:texture(soil)},turfNormal:{value:texture(turfNormal)},
    gravelColour:{value:texture(path,true)},gravelNormal:{value:texture(pathNormal)}
  })
  shader.fragmentShader=`
    uniform sampler2D earth,turfNormal,gravelColour,gravelNormal;
    float walkDistance(vec2 p,vec2 a,vec2 b){
      vec2 s=b-a;
      return length(p-a-s*clamp(dot(p-a,s)/dot(s,s),0.,1.));
    }
  `+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 p=vMapUv;
      vec4 grain=texture2D(earth,.656*p);
      vec4 dry=texture2D(earth,.139*p);
      vec2 sward=mat2(.379,.199,-.199,.379)*p;
      vec2 groundUV=p*.574;
      vec3 growth=texture2D(map,sward).rgb;
      vec3 wear=texture2D(gravelColour,vec2(-.063,.078)*p).rgb;
      float field=texture2D(earth,.026*p).a;
      float t=walkDistance(p,vec2(-20.,25.),vec2(-4.,30.))-1.26;
      t=min(t,walkDistance(p,vec2(-4.,30.),vec2(12.,30.))-1.31);
      t=min(t,walkDistance(p,vec2(-22.,9.2),vec2(-11.,12.))-.624);
      t=min(t,walkDistance(p,vec2(-11.,12.),vec2(-10.,28.))-.811);
      t=min(t,walkDistance(p,vec2(-13.,45.),vec2(-4.,30.))-.694);
      t=min(t,walkDistance(p,vec2(0.,25.),vec2(0.,30.))-1.164);
      t=min(t,walkDistance(p,vec2(12.,30.),vec2(31.,13.))-1.224);
      t=min(t,walkDistance(p,vec2(31.,13.),vec2(34.,-12.))-1.137);
      t=min(t,walkDistance(p,vec2(24.,0.),vec2(33.,0.))-1.01);
      t=min(t,walkDistance(p,vec2(8.,9.1),vec2(31.5,9.1))-.781);
      t=min(t,walkDistance(p,vec2(10.,-15.),vec2(58.,-5.64))-.77);
      t=min(t,walkDistance(p,vec2(34.,1.),vec2(54.,2.))-.697);
      t=min(t,walkDistance(p,vec2(54.,2.),vec2(37.,37.))-.682);
      t=min(t,walkDistance(p,vec2(-24.,-10.),vec2(-13.,-11.))-.859);
      t=min(t,walkDistance(p,vec2(-13.,-11.),vec2(-11.,-20.))-.627);
      float noise=1.723*(grain.a-.519)+2.235*(dry.a-.471)+1.561*(wear.g-.261);
      float border=smoothstep(-.321,.697,t+noise);
      float swath=texture2D(earth,.041*p).a;
      float meadow=clamp(.861+.827*wear.g+1.812*(dry.a-.518)+.831*(field-.47),.287,.981);
      vec3 gravel=texture2D(gravelColour,groundUV).rgb*vec3(1.131,1.055,.962);
      gravel*=.281+.581*grain.z+.561*grain.a+.215*dry.z;
      vec3 green=(growth*vec3(1.592,1.221,.957)+wear*vec3(.177,.196,.134))*(.394+.813*dry.a+.414*grain.a);
      green*=mix(vec3(.63,.793,.591),vec3(1.183,1.08,.973),smoothstep(.397,.593,swath));
      float tuft=border*meadow;
      float yard=min(max(abs(p.x)-7.,abs(p.y)-26.),max(abs(p.y)-7.35,abs(p.x)-23.));
      float foot=min(abs(p.y+19.534-p.x*.207),yard);
      float stain=1.-smoothstep(.041,.61,foot+noise*.141);
      diffuseColor.rgb=mix(gravel,green,tuft)*(.763+.418*field+.217*noise);
      diffuseColor.rgb*=1.-stain*.306;
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 cut=texture2D(turfNormal,sward).xy-.5;
      vec2 tracks=texture2D(gravelNormal,groundUV).xy-.5;
      vec2 slope=mix(tracks,cut,tuft)*1.532+(grain.xy-.5)*.58+(dry.xy-.5)*.272;
      normal=normalize(mat3(viewMatrix)*vec3(slope.x,1.,slope.y));
    `)
}

function agedSlabs({body,trim}:YardWork){
  const rng=random(1654)
  const palette=[0xac9f87,0x928979,0xa29685,0x827a6a]
  const groups:P[]=[[11.51,13.07],[11.52,20.19],[18.54,16.46],[37.25,8.48],[38.58,13.05],[44.29,4.14],[13.2,34.84],[12.15,-11.22],[19.4,-9.41],[25.91,33.08],[36.03,23.18]]
  for(const [x,z] of groups){
    for(let i=0;i<3;i++){
      const n=z+i*1.354
      const u=x+rng()*.42
      const h=.063+rng()*.067,w=.975+rng()*.238
      const c=palette[Math.floor(rng()*palette.length)]
      body.stone.box(c,crossing,u,h*.5,n,2.067,h,w)
      for(const s of sides){
        trim.stone.box(ash,crossing,u,h,n+s*(w*.5-.088),1.898,.009,.026)
        trim.stone.box(ash,crossing,u+s*.929,h,n,.026,.009,w-.152)
      }
      for(let j=0;j<6;j++){
        trim.stone.box(0x756e61,crossing,u+j*.127,h,n,.016,.009,w*(.38+rng()*.21))
      }
    }
  }
  for(const [i,p] of memorials.entries()){
    const f=axis(...p)
    const b=body.stone
    b.box(ash,f,0,.088,0,.879,.172,1.018)
    b.box(sandstone,f,0,.229,0,.739,.171,.873)
    b.box(shadow,f,0,.734,0,.591,.847,.727)
    b.box(lime,f,0,1.179,0,.724,.129,.842)
    for(const s of sides){
      const face=frame(f.point(0,0),s*f.dx,s*f.dz)
      raised(trim.stone,sandstone,face,0,.729,.351,.456,.624,.049,.016)
      for(let j=0;j<5;j++)trim.stone.box(ash,face,0,.791+j*.043,.409,.205+.057*rng(),.012,.025)
    }
    if(i%2===0){
      turnings(b,lime,f,0,0,[[1.24,.148],[1.298,.162],[1.41,.131],[1.589,.224],[1.662,.225],
        [1.73,.268],[1.782,.206],[1.838,.084]],12)
      sphere(trim.stone,cream,f,0,1.884,0,.069)
    }else{
      turnings(b,sandstone,f,0,0,[[1.23,.431],[1.387,.362],[1.882,.29],[2.12,0]],4,Math.PI*.25)
    }
  }
}

const foliage=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
foliage.onBeforeCompile=shader=>{
  shader.uniforms.windTime=windTime
  shader.vertexShader=breezeShader+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float tip=position.y-.02;
    transformed.xz+=vec2(.114,-.048)*tip*(windAt(position)+.17*sin(windTime*3.1+position.x*9.41));
  `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(.186,.202,.171);
  `)
}

export function grasses(work:YardWork,crossing:Frame,rng:()=>number){
  const b=new Batch()
  function tussock(u:number,n:number,s:number){
    const c=[0xa1ad52,0x919c48,0xb7b658,0xada954,0xaaa65a,0x78914a][Math.floor(rng()*6)]
    for(let j=0;j<17;j++){
      const h=s*(.065+rng()*.181),a=rng()*Math.PI*2,r=rng()*.162
      const x=u+Math.cos(a)*r,z=n+Math.sin(a)*r
      const w=.006+rng()*.013
      b.tri(c,crossing.pos(x-w,.021,z),crossing.pos(x+w,.021,z+w),crossing.pos(x+Math.cos(a)*h*.454,h,z+Math.sin(a)*h*.371))
    }
    if(rng()<.13){
      const h=.186*s
      rod(b,0x6b7946,crossing.pos(u,.021,n),crossing.pos(u+.026,h,n),.006,3)
      b.quad(0xdacb93,crossing.pos(u,h,n),crossing.pos(u+.019,h+.018,n+.037),crossing.pos(u+.054,h,n),crossing.pos(u+.028,h,n-.027))
    }
  }
  return {tussock,finish:()=>b.mesh(work.trim.group,foliage,false)}
}

function verges(work:YardWork){
  const rng=random(1816),grass=grasses(work,crossing,rng)
  const {tussock}=grass
  for(const p of parishLimes){
    const [x,z]=gardenUV(p)
    for(let j=0;j<44;j++){
      const d=.307+1.932*rng()**1.83,a=rng()*Math.PI*2
      tussock(x+d*Math.cos(a),z+d*Math.sin(a),.747+rng()*.53)
    }
  }
  for(const [x,z] of memorials){
    for(let i=0;i<29;i++)tussock(x+(rng()-.5)*1.61,z+(rng()-.5)*1.65,.698)
  }
  for(let i=0;i<336;i++){
    const u=7.327+rng()*52.432
    if(Math.abs(u-33.63)<2.334)continue
    tussock(u,-17.953+(u-7)*.207+.476+rng()*.589,.917)
  }
  for(const [x,z] of [[29.4,6],[32.6,19.5],[16,23],[37.5,-4],[20,-11],[-12.6,19],[-14,-18]]){
    for(let i=0;i<43;i++){
      const d=.168+rng()*1.516,a=2*Math.PI*rng()
      tussock(x+d*Math.cos(a),z+d*Math.sin(a),rng()*.536+.362)
    }
  }
  grass.finish()
}

export function garden(work:YardWork){
  const bed=new Batch()
  for(const p of lawns)bed.surface(0xffffff,p,()=>.0157,gardenUV)
  bed.mesh(work.body.group,ground,false)
  agedSlabs(work)
  verges(work)
}

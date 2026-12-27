import * as T from 'three'
import {random} from '../geometry'
import {texture} from '../surfaces'
import grit from '../../assets/details/gravelly_sand.webp'
import shingle from '../../assets/details/gravelly_sand-n.webp'
import clay from '../../assets/details/dirt_floor.webp'
import bed from '../../assets/details/dirt_floor-n.webp'
import field from '../../assets/trees/leafy_grass_diff_1k.jpg'
import trail from '../../assets/stone/stony_dirt_path.webp'
import pebble from '../../assets/stone/stony_dirt_path-n.webp'
import {tracks,yardHeight} from './groundPlan'
import {axis,local,oldTrees} from './site'
import {booths} from './booths'
import {depots,cooper,farmstead} from './stockyard'

// Red is the beaten path, green the quieter patches underneath trees,
// blue the loss of light at the foot of the stalls.
function footsteps(){
  const c=document.createElement('canvas')
  const s=9
  c.width=128*s
  c.height=84*s
  const ctx=c.getContext('2d')!
  ctx.fillStyle='black'
  ctx.fillRect(0,0,c.width,c.height)
  ctx.globalCompositeOperation='lighter'
  ctx.lineCap=ctx.lineJoin='round'
  ctx.scale(s,s)
  ctx.translate(17,41)
  const r=random(763241)
  for(const [w,...points] of tracks){
    const line=new T.CatmullRomCurve3(points.map(([x,n])=>new T.Vector3(x,0,n)))
    for(let i=0;i<13;i++){
      ctx.strokeStyle=i===0?'#410000':'#0e0000'
      ctx.lineWidth=w*(i===0?2.54:.42+1.23*r())
      const d=(r()-.5)*w*1.67
      ctx.beginPath()
      for(const v of line.getSpacedPoints(53)){
        const u=(r()-.5)*.51
        ctx.lineTo(v.x+d+u,v.z+d-u)
      }
      ctx.stroke()
    }
  }
  function soft(x:number,n:number,a:number,d:number,tone:string){
    ctx.save()
    ctx.translate(x,n)
    ctx.scale(a,d)
    const m=ctx.createRadialGradient(0,0,.199,0,0,1)
    m.addColorStop(0,tone)
    m.addColorStop(1,'#000000')
    ctx.fillStyle=m
    ctx.fillRect(-1,-1,2,2)
    ctx.restore()
  }
  for(const tree of oldTrees){
    const [x,n]=local(tree)
    soft(x,n,3.911,4.413,'#00a000')
    soft(x,n,.731,.642,'#0000dd')
    for(let i=0;i<13;i++)soft(x+3.44*r()-1.72,n+4.781*r()-2.391,.772+1.086*r(),.771+2.617*r(),'#004600')
  }
  for(const {g,depth,w,open,footprint,hut} of booths){
    const [x,n]=local(g.point(0,-depth*.5))
    ctx.save()
    ctx.translate(x,n)
    ctx.rotate(Math.atan2(g.dx*axis.dz-g.dz*axis.dx,g.dx*axis.dx+g.dz*axis.dz))
    if(open){
      soft(.029,depth*.5+.97,w*.756,2.371,'#cd0000')
      soft(.06,depth*.5+.76,w*.375,.631,'#960000')
    }
    const l=w/2,d=depth/2
    if(hut){
      for(let i=0;i<9;i++){
        const pad=.554*(i/8)**2+.049
        ctx.fillStyle='#00001c'
        ctx.fillRect(-l-pad,-d-pad,w+2*pad,depth+2*pad)
      }
      soft(0,-d,w*.664,2.26,'#00540c')
    }else{
      soft(0,depth*.5,w*.652,.949,'#00005e')
    }
    ctx.restore()
    for(const p of footprint){
      const [u,v]=local(p)
      soft(u,v,.497,.49,'#00004f')
    }
  }
  for(const footprint of depots){
    const pts=footprint.map(local)
    ctx.beginPath()
    for(const [x,n] of pts)ctx.lineTo(x,n)
    ctx.closePath()
    ctx.fillStyle='#00008b'
    ctx.fill()
    for(const [w,c] of [[.157,'#00004d'],[.427,'#000023'],[.834,'#000014']] as const){
      ctx.lineWidth=w
      ctx.strokeStyle=c
      ctx.stroke()
    }
  }
  for(const g of [cooper,farmstead]){
    for(const x of [-.936,.942]){
      for(const n of [-.753,.753])soft(...local(g.point(x,n)),.36,.274,'#000087')
    }
    soft(...local(g.point(0,0)),2.161,1.231,'#000073')
    soft(...local(g.point(3.128,0)),1.44,.821,'#000072')
  }
  const map=new T.CanvasTexture(c)
  map.flipY=false
  return map
}

// The first long view past Amagertorv reaches this ground. Its extra
// samplers live in the shader and cannot be found via material.map.
export const yardMaps=new Set<T.Texture>()
function dirt(){
  const layers={
    earth:{value:texture(clay,true)},earthN:{value:texture(bed)},
    groundUse:{value:footsteps()},meadow:{value:texture(field,true)},
    rocks:{value:texture(trail,true)},stones:{value:texture(pebble)},
  }
  for(const {value} of Object.values(layers))yardMaps.add(value)
  const soil=new T.MeshStandardMaterial({
    map:texture(grit,true),normalMap:texture(shingle),side:T.DoubleSide,roughness:.921,
  })
  soil.userData.outdoors=true
  soil.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,layers)
    shader.fragmentShader='uniform sampler2D earth,earthN,groundUse,meadow,rocks,stones;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        mat2 angle=mat2(.8253,.5646,-.5646,.8253);
        vec2 m=angle*p*.439,g=p*.517,q=angle*angle*p*.237;
        vec3 coarse=texture2D(map,m).rgb;
        vec3 clay=texture2D(earth,g).rgb;
        vec3 broken=texture2D(rocks,q).rgb;
        vec3 turf=texture2D(meadow,m*.711).rgb;
        float age=texture2D(rocks,p*.033).r-.079;
        float eddy=textureLod(earth,p*.077,3.2).r-.472;
        float flecks=1.712*(coarse.r-.292)+1.293*(clay.g-.264);
        vec2 shift=vec2(eddy,age)*2.527+.219*vec2(flecks,-flecks);
        vec2 uv=p+vec2(17.,41.);
        vec3 wear=texture2D(groundUse,(uv+shift)/vec2(128.,84.)).rgb;
        float foot=texture2D(groundUse,uv/vec2(128.,84.)).b;
        float path=smoothstep(.096,.949,wear.r+.46*flecks+3.251*age);
        float grass=smoothstep(.199,.928,wear.g-.552*path+1.817*age+.7*flecks+.219*turf.r);
        float chips=clamp(.318+4.6*age+1.3*eddy+.707*flecks+.269*broken.r,.125,.819);
        float dry=smoothstep(-.046,.058,.672*eddy+.571*age+.081*flecks);
        vec3 floor=mix(clay*vec3(.317,.433,.612),coarse*vec3(.598,.764,1.143),.639-.171*path);
        vec3 road=mix(floor,broken*vec3(1.465,1.861,2.36),chips);
        road*=mix(vec3(.797,.836,.853),vec3(1.217,1.164,1.085),dry);
        road*=mix(vec3(.785,.761,.727),vec3(1.273,1.319,1.374),path);
        vec3 litter=mix(road*.74,turf*vec3(.343,.522,.541),.661);
        diffuseColor.rgb*=mix(road,litter,grass)*(1.-.789*foot);
      `)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=.943-.119*path*(1.-dry);')
      .replace('#include <normal_fragment_maps>',`
        vec2 bank=texture2D(earthN,g).xy-.5;
        vec2 shell=(texture2D(normalMap,m).xy-.5)*angle;
        vec2 gravel=(texture2D(stones,q).xy-.5)*angle*angle;
        vec2 ridges=mix(bank*1.75+shell*1.89,gravel*2.83,chips);
        normal=normalize(tbn*vec3(ridges*(1.-.242*path),1.));
      `)
  }
  return soil
}

export function earth(parent:T.Group){
  const xyz=[],uv=[],index=[]
  const nx=228,nz=139
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
    const x=i*.548-16.473,n=j*.566-37.77
    const u=x+.142*Math.sin(n*2.318+x*.78)+.054*Math.sin(x*5.22+n*2.357)
    const v=n+.177*Math.sin(x*1.785+n*.45)+.079*Math.sin(n*4.952-x*.52)
    const h=yardHeight(u,v)
    const y=h===undefined?-.064:h+.0083*Math.sin(u*2.082-v)*Math.cos(v*1.94+u)
    xyz.push(...axis.pos(u,y,v))
    uv.push(u,v)
    if(i===nx||j===nz)continue
    const l=j*(nx+1)+i,k=l+nx+1
    index.push(l,l+1,k,k,l+1,k+1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(index)
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,dirt())
  mesh.userData.fixedWorld=true
  mesh.userData.groundDetail=true
  mesh.receiveShadow=true
  mesh.name='Nicolai · kirkegaard'
  parent.add(mesh)
}

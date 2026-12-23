import {Color,DataTexture,DoubleSide,InstancedMesh,LinearFilter,Matrix4,MeshStandardMaterial,Vector2,Vector3} from 'three'
import {Batch,clamp,inside,random,type P} from '../geometry'
import {type Work} from '../mason'
import {grassHeads} from '../rosenborg/grass'
import {texture} from '../surfaces'
import {shrubs} from '../latin/planting'
import grass from '../../assets/rosenborg/grass_ground.webp'
import tufts from '../../assets/rosenborg/grass_ground-n.webp'
import sand from '../../assets/holmen/path.webp'
import grains from '../../assets/holmen/path-n.webp'
import soil from '../../assets/stone/soil.webp'
import {axis,hospital,local,porch,pt,tau,western} from './site'
import {cartWay,parcel,spiritLimes} from './yardPlan'

type Walk=[radius:number,...points:P[]]
const lane=hospital.door
const walks:Walk[]=[
  [1.579,[western,-29.774],[western,-14.257],[western,-10.623]],
  [1.677,[porch,-42.456],[porch,-24.051],[porch,-13.661]],
  [1.311,[-14.471,cartWay],[-7.469,-13.343],[western,-14.722],[19.967,-14.527],[22.399,-15.461],[24.147,-17.451],[porch,-17.933]],
  [1.131,[porch,-17.933],[37.137,-16.688],[44.116,-9.421],[51.744,-6.487],[55.853,-1.799],[70.316,-1.659]],
  [1.171,[55.853,-1.799],[55.461,5.141],[48.837,9.414],[46.195,8.843]],
  [1.048,[54.086,6.771],[53.438,18.335],[50.439,23.511],[43.018,lane],[33.231,lane],[26.267,lane],[8.143,lane]],
  [1.448,[42.481,52.141],[43.136,43.441],[42.709,34.061],[43.018,lane],[40.876,18.164],[39.34,16.441]],
  [.896,[33.413,lane],[33.861,18.211],[31.861,17.356],[29.987,16.426]],
  [.951,[14.639,lane],[15.931,22.047],[16.449,16.263],[14.94,14.611],[9.827,14.187],[8.477,16.341],[8.994,20.776],[14.639,lane]],
  [1.119,[13.417,lane],[16.448,28.466],[17.674,35.703],[20.219,38.813],[25.436,39.117],[35.696,38.918],[42.973,39.394]],
  [.933,[42.973,39.394],[51.641,38.471],[53.361,35.274],[53.817,23.11],[53.438,18.335]],
  [.819,[26.267,lane],[26.386,37.302],[25.436,39.117]],
  [.827,[39.757,34.242],[18.223,34.522],[14.883,33.133],[12.197,33.392]],
  [1.252,[-13.029,lane],[hospital.a,lane]],
  [1.153,[-7.469,-13.343],[-6.211,-9.903],[-4.992,1.881],[-5.288,8.117],[-7.917,11.413],[-7.221,19.386],[-7.417,lane],[-7.386,39.635]],
  [1.114,[western,-20.873],[9.445,-21.238],[15.26,-22.178],[19.691,-26.574],[24.631,-28.62],[porch,-28.756]],
  [.871,[porch,-28.756],[32.673,-28.754],[39.267,-24.583],[46.139,-18.111],[46.33,-12.468],[44.116,-9.421]],
  [.671,[39.267,-24.583],[48.619,-22.838],[55.861,-20.661],[59.618,-15.451],[60.346,-1.317]],
]

const width=768,height=896,scale=8
const x0=-16,n0=-54
function surface(){
  const data=new Uint8Array(4*width*height)
  const index=(x:number,n:number)=>4*(Math.floor((x-x0)*scale)+width*Math.floor((n-n0)*scale))
  // Red covers the worn ways, green the dry earth at their edges.
  // Blue marks wear under limes. Alpha is the limit for live grasses.
  function trace(a:P,b:P,r:number,root=false){
    const dx=b[0]-a[0],dn=b[1]-a[1],l=dx*dx+dn*dn||1
    const u0=Math.floor((Math.min(a[0],b[0])-r-1.21-x0)*scale)
    const v0=Math.floor((Math.min(a[1],b[1])-r-1.21-n0)*scale)
    const u1=Math.ceil((Math.max(a[0],b[0])+r+1.21-x0)*scale)
    const v1=Math.ceil((Math.max(a[1],b[1])+r+1.21-n0)*scale)
    for(let i=Math.max(0,u0);i<Math.min(width,u1);i++)for(let j=Math.max(0,v0);j<Math.min(height,v1);j++){
      const x=x0+(i+.5)/scale-a[0],n=n0+(j+.5)/scale-a[1]
      const k=clamp((x*dx+n*dn)/l,0,1)
      const d=Math.hypot(x-k*dx,n-k*dn),id=4*(i+width*j)
      if(root)data[id+2]=Math.max(data[id+2],255*clamp(1-d/r,0,1))
      else{
        data[id]=Math.max(data[id],255*clamp(.507+(r-d)*.711,0,1))
        data[id+1]=Math.max(data[id+1],255*clamp(.812+(r-d)*.541,0,1))
        data[id+3]=Math.max(data[id+3],255*clamp(1.34+(r-d)*.951,0,1))
      }
    }
  }
  for(const [r,...p] of walks)for(let j=1;j<p.length;j++)trace(p[j-1],p[j],r)
  for(const {at,scale:s} of spiritLimes)trace(local(at),local(at),s*2.13,true)
  const field=new DataTexture(data,width,height)
  field.magFilter=field.minFilter=LinearFilter
  field.needsUpdate=true
  const allowed=(x:number,n:number)=>{
    const i=index(x,n)
    return data[i+3]<92&&data[i+2]<182
  }
  return {field,allowed}
}
function ground(field:DataTexture){
  const m=new MeshStandardMaterial({side:DoubleSide,map:texture(grass,true),normalMap:texture(tufts),roughness:.871})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      walks:{value:field},soil:{value:texture(soil)},shingle:{value:texture(sand,true)},
      stones:{value:texture(grains)},bearing:{value:new Vector2(axis.dx,axis.dz)},
    })
    shader.fragmentShader='uniform sampler2D walks,soil,shingle,stones; uniform vec2 bearing;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 st=vMapUv;
        mat2 spin=mat2(.81,.586,-.586,.81);
        vec4 mask=texture2D(walks,(st+vec2(16.,54.))/vec2(96.,112.));
        vec4 fineMud=texture2D(soil,st*.477);
        vec4 low=texture2D(soil,st*.073);
        vec4 broad=texture2D(soil,st*.032);
        vec2 grassUV=spin*st*.348;
        vec2 pathUV=spin*spin*st*.311;
        vec3 leaf=texture2D(map,grassUV).rgb;
        vec3 grit=texture2D(shingle,pathUV).rgb;
        float spot=.418*low.a+.441*fineMud.a+.141*broad.a;
        float jitter=spot-.474+.477*(grit.g-.28);
        float lane=smoothstep(.19,.769,mask.r+.752*jitter);
        float wear=smoothstep(.16,.707,mask.g+.5*jitter+.621*mask.b);
        vec3 gravel=grit*vec3(1.15,1.076,.923)*(.801+.763*spot);
        vec3 moss=mix(vec3(.057,.041,.025),vec3(.114,.122,.054),smoothstep(.261,.641,spot));
        vec3 turf=leaf*vec3(.474,.831,.436)*(.442+1.021*spot);
        turf=mix(turf,moss,clamp(.763*wear+.417*mask.b,.0,.952));
        diffuseColor.rgb=mix(turf,gravel,lane)*(.688+.513*broad.a+.246*jitter)*(1.-.568*mask.b);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 g=transpose(spin)*(texture2D(normalMap,grassUV).xy-.5);
        vec2 d=transpose(spin*spin)*(texture2D(stones,pathUV).xy-.5);
        vec2 slope=mix(g,d,lane)*1.639+.573*(fineMud.xy-.5)+.252*(low.xy-.5);
        vec2 n=mat2(bearing.x,bearing.y,bearing.y,-bearing.x)*slope;
        normal=normalize(mat3(viewMatrix)*vec3(n.x,1.,n.y));
      `)
  }
  return m
}

export function burialGround(w:Work,trim:Work){
  const {field,allowed}=surface(),b=new Batch()
  b.surface(0xffffff,parcel.map(q=>pt(...q)),()=>.024,local)
  const m=b.mesh(w.group,ground(field),false)
  if(m)m.name='Helliggeistes · kirkegård'
  const {row,plant,finish}=shrubs(trim,axis,1840)
  const rng=random(1738)
  const cut=grassHeads()
  const stems=new InstancedMesh(cut.geo,cut.material,936)
  const matrix=new Matrix4(),colour=new Color(),v=new Vector3()
  let count=0
  for(const {at,scale} of spiritLimes){
    const [u,h]=local(at)
    const tall=rng()*.913+.23
    if(tall>.641)plant(u-.636,h+.18,tall,.8+rng()*.437)
    for(let j=0;j<28;j++){
      const angle=rng()*tau,distance=(.422+2.151*Math.sqrt(rng()))*scale
      const x=u+Math.sin(angle)*distance,n=h+Math.cos(angle)*distance
      if(!allowed(x,n)||!inside([x,n],parcel))continue
      const [a,d]=pt(x,n)
      matrix.makeRotationY(tau*rng()).scale(v.set(.471+rng()*.844,.552+rng()*1.213,.697+rng()*.619))
      matrix.setPosition(a,.022,d)
      stems.setMatrixAt(count,matrix)
      stems.setColorAt(count++,colour.setHex(rng()<.5?0xc7d09f:0x9dab75).multiplyScalar(.715+.596*rng()))
    }
  }
  stems.name='Helliggeistes · græstuer'
  stems.count=count
  stems.receiveShadow=true
  trim.group.add(stems)
  for(const [a,b,c,d,h,s] of [
    [-2.317,-20.722,1.741,-23.188,.538,1.272],[8.215,-27.933,14.167,-31.162,.669,1.247],
    [16.231,-31.407,21.385,-35.176,.682,1.148],[36.849,-43.127,39.879,-44.876,.773,1.437],
    [44.667,-36.451,52.716,-38.567,.806,1.476],[53.412,-33.278,54.031,-26.225,.941,1.711],
    [56.771,-19.513,58.991,-18.81,.796,1.214],[49.347,-9.842,50.671,-8.88,.586,.76],
    [-2.214,-8.427,-2.083,.326,.799,1.261],[-10.669,4.762,-10.917,9.477,.741,.982],
    [-10.542,30.311,-10.116,39.031,1.072,1.55],[10.548,43.528,19.113,44.398,.619,1.063],
    [24.819,45.387,38.151,46.419,.737,1.472],[48.716,45.689,56.84,46.662,.857,1.796],
    [58.959,39.84,61.437,20.447,1.02,1.893],[62.377,17.623,63.752,7.127,.916,1.076],
    [60.548,-6.079,63.433,-8.743,.721,.871],[11.238,12.254,20.324,12.391,.492,.843],
    [21.627,15.292,24.349,18.084,.631,.986],[23.629,31.814,18.936,31.591,.514,.989],
    [33.752,30.256,39.524,30.783,.597,1.074],[48.671,32.277,47.237,37.131,.494,1.187],
  ])row(a,b,c,d,h,s)
  finish()
}

import {DataTexture,DoubleSide,LinearFilter,MeshStandardMaterial,RedFormat,Vector2} from 'three'
import {Batch,random,type P} from '../geometry'
import type {Work} from '../mason'
import {texture} from '../surfaces'
import grass from '../../assets/holmen/grass.webp'
import grassN from '../../assets/holmen/grass-n.webp'
import sand from '../../assets/holmen/path.webp'
import grains from '../../assets/holmen/path-n.webp'
import soil from '../../assets/stone/soil.webp'
import {axis,local,pt} from './petriSite'
import {yardLimes} from './petriYardPlan'
import {shrubs} from './planting'
import {tau} from './site'

type Walk=[radius:number,...points:P[]]
const walks:Walk[]=[
  [1.73,[0,-25.419],[0,-17.756],[0,-14.654]],
  [1.288,[31.931,-5.151],[24.281,-5.346],[22.749,-10.841],[20.128,-13.737],[14.967,-14.483],[10.742,-13.846]],
  [1.512,[27.635,20.281],[23.923,19.917],[23.77,12.25],[24.312,4.125],[24.217,-7.765]],
  [1.071,[23.787,15.114],[18.387,14.023],[14.313,11.603],[9.648,10.243]],
  [1.016,[23.946,18.922],[21.867,23.751],[16.728,25.393],[12.417,27.295],[7.534,28.735],[-10.477,28.31],[-12.882,26.721]],
  [1.087,[11.316,20.917],[11.815,13.336],[11.717,8.468],[13.977,7.303],[17.31,6.182],[19.743,6.671],[22.173,3.456],[24.001,.183]],
  [1.239,[23.042,-2.856],[20.663,-5.658],[20.369,-10.958],[17.032,-12.134],[12.561,-11.987],[11.311,-16.251],[9.491,-17.689],[4.852,-18.111],[.224,-19.921]],
  [1.653,[1.34,-19.963],[-10.293,-22.844],[-16.793,-22.418],[-21.876,-19.539],[-24.949,-13.684],[-26.717,-8.351],[-26.394,-4.274],[-23.819,1.724],[-22.731,5.644],[-20.937,12.591],[-18.883,18.277],[-12.134,18.096]],
  [1.027,[-10.758,-17.627],[-15.492,-12.537],[-17.536,-9.538],[-15.207,-6.117]],
  [1.339,[-68.761,17.921],[-63.797,17.459],[-55.411,13.761],[-48.919,10.229],[-45.571,8.302],[-41.183,6.739],[-36.868,4.357],[-30.197,-1.774],[-26.726,-7.813]],
  [1.127,[-45.168,7.739],[-45.621,14.406],[-44.659,21.536]],
  [.973,[-45.733,9.087],[-44.041,12.195],[-42.286,12.719],[-28.716,12.689],[-23.448,15.833],[-20.376,18.828]],
  [1.082,[-46.332,7.366],[-46.373,1.181],[-44.702,-11.704],[-43.476,-18.319],[-40.126,-24.998],[-37.339,-27.402],[-33.953,-27.741],[-18.796,-24.413],[-13.484,-23.229]],
  [1.036,[-45.887,8.916],[-41.228,2.822],[-39.081,-3.324],[-35.534,-11.591],[-29.749,-17.473],[-21.448,-21.117]],
  [.863,[-22.219,17.734],[-46.119,18.315],[-68.571,18.446]],
  [.871,[-67.611,17.586],[-65.464,6.934],[-63.922,-8.897],[-60.463,-11.019],[-55.924,-11.862],[-48.363,-17.764],[-43.378,-19.649]],
  [1.02,[-60.973,-25.446],[-55.141,-23.403],[-52.104,-19.136],[-52.348,-14.493],[-54.965,-10.134]],
  [.714,[-48.532,-25.719],[-55.976,-28.687],[-57.698,-29.129]],
  [1.176,[-48.687,39.441],[-53.889,39.484],[-57.475,40.34],[-59.104,44.377],[-59.338,52.041],[-60.175,64.396],[-61.776,68.981],[-64.153,70.071],[-75.827,68.907]],
  [.824,[-60.882,69.133],[-61.968,78.319],[-58.941,79.815],[-52.321,79.83],[-51.278,74.028],[-50.621,57.261],[-52.594,52.553],[-52.811,36.788],[-55.481,34.672],[-61.027,34.792],[-63.717,40.277],[-66.133,58.729],[-70.937,66.129],[-71.471,76.667],[-64.038,78.788],[-61.131,78.757]],
]

// Store the signed distance to the nearest path in decimetre-scale
// cells. The fragment shader blends gravel, grass and the worn edge.
function paths(){
  const size=1024,channels=new Uint8Array(size*size).fill(255)
  for(const [r,...path] of walks)for(let i=1;i<path.length;i++){
    const [x,n]=path[i-1],[u,v]=path[i]
    const du=u-x,dv=v-n,d=r+1.151
    const a=Math.max(0,Math.floor((Math.min(x,u)-d+80)*8)),b=Math.min(size,Math.ceil((Math.max(x,u)+d+80)*8))
    const c=Math.max(0,Math.floor((Math.min(n,v)-d+44)*8)),e=Math.min(size,Math.ceil((Math.max(n,v)+d+44)*8))
    for(let j=c;j<e;j++)for(let k=a;k<b;k++){
      const dx=(k+.5)/8-80-x,dn=(j+.5)/8-44-n
      const t=Math.max(0,Math.min(1,(dx*du+dn*dv)/(du*du+dv*dv)))
      const value=127.5+116*(Math.hypot(dx-t*du,dn-t*dv)-r)
      if(value<channels[j*size+k])channels[j*size+k]=Math.max(0,value)
    }
  }
  const mask=new DataTexture(channels,size,size,RedFormat)
  mask.minFilter=mask.magFilter=LinearFilter
  mask.needsUpdate=true
  return mask
}

function meadow(){
  const m=new MeshStandardMaterial({
    side:DoubleSide,roughness:.921,map:texture(grass,true),normalMap:texture(grassN),
  })
  const mask=paths()
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      walk:{value:mask},mud:{value:texture(soil)},pebbles:{value:texture(sand,true)},
      sandN:{value:texture(grains)},bearing:{value:new Vector2(axis.dx,axis.dz)},
    })
    shader.fragmentShader='uniform sampler2D walk,mud,pebbles,sandN; uniform vec2 bearing;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        mat2 spin=mat2(.713,.702,-.702,.713);
        vec2 meadowUV=spin*p*.411;
        vec2 lane=spin*spin*p*.328;
        vec3 blades=texture2D(map,meadowUV).rgb;
        vec3 stones=texture2D(pebbles,lane).rgb;
        vec4 grit=texture2D(mud,p*.619);
        vec4 damp=texture2D(mud,p*.084);
        float shade=texture2D(mud,p*.027).a;
        float ombre=.43*damp.a+.57*shade;
        float mark=texture2D(walk,(p+vec2(80.,44.))/128.).r;
        float wobble=grit.a-.519+.877*(damp.a-.46)+.655*(stones.g-.27);
        float fringe=smoothstep(.262,.761,mark+.632*wobble);
        vec3 surface=stones*vec3(1.161,1.063,.946)*(.348+.598*grit.b+.661*grit.a);
        float uneven=smoothstep(.361,.597,ombre);
        vec3 loam=mix(vec3(.073,.057,.044),vec3(.195,.145,.082),uneven);
        vec3 foliage=blades*vec3(1.471,1.252,1.013)*(.577+.481*grit.a+.611*damp.a);
        float growth=clamp(.691+.214*uneven+.827*(damp.a-.436)+.182*grit.b,.485,1.);
        foliage=mix(loam,foliage,growth)*mix(vec3(.476,.577,.466),vec3(1.214,1.146,.847),uneven);
        surface=mix(surface,loam,.161+.211*mark);
        diffuseColor.rgb=mix(surface,foliage,fringe)*(.779+.417*shade+.253*wobble);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 grassSlope=transpose(spin)*(texture2D(normalMap,meadowUV).xy-.5);
        vec2 gritSlope=transpose(spin*spin)*(texture2D(sandN,lane).xy-.5);
        vec2 face=mix(gritSlope,grassSlope,fringe)*1.937+(grit.xy-.5)*.792+(damp.xy-.5)*.368;
        vec2 slope=mat2(bearing.x,bearing.y,bearing.y,-bearing.x)*face;
        normal=normalize(mat3(viewMatrix)*vec3(slope.x,1.,slope.y));
      `)
  }
  return m
}

export function burialGround(w:Work,trim:Work){
  const b=new Batch()
  const outline:P[]=[
    [-66.913,-13.119],[-65.599,-43.174],[-46.148,-37.645],[-14.88,-28.73],[33.17,-16.08],
    [25.96,25.94],[23.365,34.684],[-17.819,34.761],[-17.884,31.642],[-43.542,31.772],
    [-44.081,57],[-47.77,56.732],[-49.23,83.69],[-77.11,80.44],[-68.171,14.74],
  ]
  b.surface(0xffffff,outline.map(p=>pt(...p)),()=>.024,local)
  const m=b.mesh(w.group,meadow(),false)
  if(m)m.name='Sankt Petri · kirkegård'
  const rnd=random(1840)
  const {plant,row,finish}=shrubs(trim,axis,1840)
  for(const tree of yardLimes){
    const [x,n]=local(tree)
    const area=.644+1.214*rnd()
    for(let j=0;j<20;j++){
      const v=tau*rnd(),l=rnd()*area
      const u=x+l*Math.cos(v),b=n+l*Math.sin(v)
      for(let k=0;k<8;k++){
        const a=tau*rnd(),h=.134+rnd()*.22
        const dx=.026*Math.cos(a),dz=.026*Math.sin(a)
        trim.get('chips').tri([0x6a803a,0x809144,0x646e31,0x5d7132][k%4],axis.pos(u+dx,.024,b+dz),axis.pos(u-dx,.024,b-dz),axis.pos(u-5.337*dz,h,b+3.782*dx))
      }
    }
    if(rnd()<.44)plant(x+.474,n-.482,.316+.461*rnd(),.377+.649*rnd())
  }
  for(const [a,d,u,v,h,s] of [
    [-63.561,20.38,-48.377,20.245,.694,1.031],[-41.57,20.386,-23.271,20.128,.831,1.441],
    [-37.337,18.997,-32.128,19.044,.493,.812],[-65.347,1.094,-65.934,-9.736,.911,1.594],
    [-54.88,-25.364,-48.033,-23.238,1.214,1.934],[-57.484,-15.811,-57.04,-21.553,.787,.913],
    [-16.894,7.112,-20.47,6.922,.587,1.141],[-49.197,4.713,-52.164,7.148,.814,1.063],
    [-53.277,32.705,-60.277,32.622,.613,1.218],[-71.626,55.581,-72.84,65.539,1.014,1.838],
    [-67.86,79.417,-52.91,81.817,.971,1.672],[-64.16,40.234,-65.314,50.273,.671,1.117],
    [-50.316,44.301,-50.873,51.271,.577,1.007],[11.506,4.759,14.873,4.745,.458,.896],
    [19.977,24.189,17.114,26.118,.419,1.033],[5.304,33.371,-12.131,33.274,.832,1.428],
    [3.873,-20.958,8.321,-19.916,.431,.877],[19.346,-16.582,26.412,-14.676,.693,1.135],
  ])row(a,d,u,v,h,s)
  finish()
}

import type {Frame,P} from '../geometry'
import * as T from 'three'
import {bankShader,tides} from '../coast'
import {traffic} from '../paving'
import {texture} from '../surfaces'
import {axis} from '../frelsers/site'
import sand from '../../assets/details/dense_sand.webp'
import fine from '../../assets/details/dense_sand-n.webp'
import earth from '../../assets/details/dirt_floor.webp'
import relief from '../../assets/details/dirt_floor-n.webp'
import gravel from '../../assets/details/gravelly_sand.webp'
import gravelNormal from '../../assets/details/gravelly_sand-n.webp'
import hoof from '../../assets/details/hoofmarks.webp'

// A shallow bed of spoil, scattered around the skids and timber yard.
// The same wheel and contact map passes through the exposed cobbles.
function ballast(){
  const m=new T.MeshStandardMaterial({map:texture(sand,true),normalMap:texture(fine),
    roughness:.903,side:T.DoubleSide})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      ...traffic.uniforms,tides,
      gravel:{value:texture(gravel,true)},stones:{value:texture(gravelNormal)},
      clay:{value:texture(earth,true)},relief:{value:texture(relief)},hoof:{value:texture(hoof)}
    })
    shader.vertexShader='attribute float deposit; varying vec3 yard;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        yard=vec3(position.xz,deposit);
      `)
    shader.fragmentShader=bankShader+`
      uniform vec2 wearCentre;
      uniform float wearSpan;
      uniform sampler2D gravel,stones,clay,relief,roadMask,hoof;
      varying vec3 yard;
    `+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        vec2 fineBed=mat2(.91,.42,-.42,.91)*p*.471;
        vec2 tracery=mat2(.864,-.504,.504,.864)*p*.463;
        vec2 local=(yard.xy-wearCentre)/wearSpan;
        vec4 mask=texture2D(roadMask,local+.5);
        float nearView=1.-smoothstep(.341,.487,max(abs(local.x),abs(local.y)));
        float tread=mask.r*nearView;
        float contact=mix(1.,mask.a,nearView);
        float damp=texture2D(clay,p*.0173).r;
        vec3 grit=texture2D(map,fineBed).rgb;
        vec3 pebbles=texture2D(gravel,tracery).rgb;
        vec3 mud=texture2D(clay,p*.321).rgb;
        float grain=texture2D(gravel,p*.0781).r;
        float bed=texture2D(clay,fineBed*.191).g;
        float drift=2.113*(damp-.476)+1.513*(grain-.293)+1.317*(grit.r-.292)+1.647*(bed-.262);
        float loam=smoothstep(.118,.597,.353+drift+1.732*(mud.g-.27));
        float bank=canalDepth(yard.xy);
        float depth=yard.z+drift-1.6*smoothstep(-3.,-.421,bank)+.121*tread;
        float dry=smoothstep(.144,.429,grain+.834*drift+1.941*(mud.r-.469));
        float rut=smoothstep(.027,.912,tread);
        vec2 track=p*vec2(.00791,.00971);
        vec2 marks=texture2D(hoof,track).rg;
        vec3 base=mix(grit*vec3(.784,.853,1.091),pebbles*vec3(.62,.803,1.114),dry);
        base=mix(base,mud*vec3(.393,.634,.997),.662*dry+.277*(1.-dry));
        base*=mix(vec3(.347,.321,.309),vec3(1.023,.996,.981),loam);
        base*=1.-.281*smoothstep(.539,.99,marks.g)-.236*mask.g*nearView;
        base*=1.-.391*rut-.472*marks.r+2.142*(marks.g-.503);
        if(bank>-.384||depth<.24+.296*(.341-pebbles.r))discard;
        diffuseColor.rgb*=max(vec3(.009),base);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 sanded=mat2(.91,-.42,.42,.91)*(texture2D(normalMap,fineBed).rg-.5);
        vec2 rocky=mat2(.864,.504,-.504,.864)*(texture2D(stones,tracery).rg-.5);
        vec2 n=mix(sanded*2.965,rocky*2.14,dry)+1.03*(texture2D(relief,p*.321).rg-.5);
        vec2 edge=vec2(1./1024.,0.),at=local+.5;
        n+=vec2(texture2D(roadMask,at+edge).r-texture2D(roadMask,at-edge).r,
                texture2D(roadMask,at+edge.yx).r-texture2D(roadMask,at-edge.yx).r)*nearView*.234;
        vec2 d=vec2(1./3072.,0.);
        n+=vec2(texture2D(hoof,track-d).g-texture2D(hoof,track+d).g,
                texture2D(hoof,track-d.yx).g-texture2D(hoof,track+d.yx).g)*1.291;
        normal=normalize(tbn*vec3(n,1.));
      `)
      .replace('#include <aomap_fragment>',`
        reflectedLight.indirectDiffuse*=contact;
        reflectedLight.indirectSpecular*=.614*contact;
        reflectedLight.directSpecular*=.58;
      `)
  }
  return m
}

export function spoil(parent:T.Group){
  const patches=[
    [211,333,38,34],[211,307,28,21],[239,304,16,31],[246,236,48,57],[274,194,71,34],
    [296,228,35,46],[180,192,11,38],[318,264,22,17],[379,270,9,38],
    [412,204,41,12],[462,243,9,36],[548,244,12,43],
  ]
  spread(parent,'Wilders Plads · oplaget',axis,139,139,223,118,patches)
}

// Read the same deposit as the ground shader. The transition is noisy
// at boot scale, so take the interpolated depth before the grain is added.
const beds:{frame:Frame,left:number,base:number,columns:number,rows:number,depth:Float32Array}[]=[]
export function onBallast([x,z]:P){
  for(const {frame:f,left,base,columns,rows,depth:d} of beds){
    const u=((x-f.x)*f.dx+(z-f.z)*f.dz-left)/2
    if(u<0||u>=columns-1)continue
    const v=((x-f.x)*f.dz-(z-f.z)*f.dx-base)/2
    if(v<0||v>=rows-1)continue
    const i=Math.floor(u),j=Math.floor(v),k=i+j*columns
    const a=u-i,b=v-j,across=d[k+columns+1]
    const cover=a>b ? d[k]*(1-a)+d[k+1]*(a-b)+across*b
      : d[k]*(1-b)+d[k+columns]*(b-a)+across*a
    if(cover>.24)return true
  }
  return false
}

export function spread(parent:T.Group,name:string,frame:Frame,left:number,base:number,columns:number,rows:number,
    patches:number[][]){
  const pos=[],uv=[],faces=[],weight=[]
  for(let i=0;i<rows;i++)for(let j=0;j<columns;j++){
    const x=left+2*j,n=base+2*i
    let cover=-1
    for(const [u,v,a,b] of patches){
      let dx=x-u,dn=n-v
      if(frame===axis){
        if(v<245)dn-=dx*.079
        else dx-=dn*.159
      }
      cover=Math.max(cover,1.32-1.071*((dx/a)**2+(dn/b)**2))
    }
    const here=pos.length/3,above=here-columns
    const h=.015+.009*Math.sin(.631*x+.287*n)*Math.sin(.113*x-.768*n)
    pos.push(...frame.pos(x,h,n))
    uv.push(x,n)
    weight.push(cover)
    if(i===0||j===0||Math.max(cover,weight[here-1],weight[above],weight[above-1])<-.49)continue
    faces.push(above-1,above,here,above-1,here,here-1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const depth=new Float32Array(weight)
  geo.setAttribute('deposit',new T.BufferAttribute(depth,1))
  beds.push({frame,left,base,columns,rows,depth})
  geo.setIndex(faces)
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,ballast())
  mesh.name=name
  mesh.userData.fixedWorld=true
  mesh.userData.groundDetail=true
  mesh.receiveShadow=true
  parent.add(mesh)
}

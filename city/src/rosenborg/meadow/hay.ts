import * as T from 'three'
import {waterTime} from '../../materials'
import {texture} from '../../surfaces'
import hay from '../../../assets/rosenborg/sward.webp'

// Each clump has a different profile and its own root. The camera comes inside
// the individual blades before it gets close enough to see the planes.
export function hayGrass(start:number,end:number){
  const geo=new T.BufferGeometry()
  const corners:number[]=[],normals:number[]=[],uv:number[]=[],indices:number[]=[]
  for(const [u,n,angle,w,h] of [[.11,-.52,.38,.772,.969],[-.49,.145,1.779,.747,.851],
    [.187,.553,2.911,.669,.762],[.52,-.13,4.063,.721,1.14]]){
    const dx=Math.cos(angle),dz=Math.sin(angle)
    const a=corners.length/3
    for(const [x,y] of [[-1,0],[1,0],[1,1],[-1,1]]){
      corners.push(u+x*w*dx,y*h,n+x*w*dz)
      normals.push(-dz*.055,.992,dx*.055)
      uv.push(x<0?a/2:a/2+1,y)
    }
    indices.push(a,a+1,a+2,a,a+2,a+3)
  }
  geo.setIndex(indices)
  geo.setAttribute('position',new T.Float32BufferAttribute(corners,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const map=texture(hay,true)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  map.anisotropy=1
  const material=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.427})
  material.userData.outdoors=true
  material.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.uniforms.hayRange={value:new T.Vector2(start,end)}
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal*=faceDirection;
    `)
    shader.vertexShader='uniform float seconds; uniform vec2 hayRange;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec2 foot=instanceMatrix[3].xz;
      float arm=floor(uv.x*.5);
      float id=floor(4.*fract(dot(foot,vec2(.427,.73))))+arm;
      vec2 origin=vec2(mod(id,2.),mod(floor(id*.5),2.));
      vMapUv=.5*(origin+vec2(.077,.037)+vec2(.846,.919)*vec2(uv.x-arm*2.,uv.y));
      float d=distance(foot,cameraPosition.xz);
      transformed.y*=smoothstep(4.626,9.117,d)*(1.-smoothstep(hayRange.x,hayRange.y,d));
      float beat=dot(foot,vec2(.356,.224))-seconds*1.262;
      float gust=sin(beat)+.52*sin(beat*2.7+foot.y*.454);
      transformed+=vec3(.143,0.,.068)*mat3(instanceMatrix)*gust*transformed.y*instanceMatrix[1].y;
    `)
  }
  return {geo,material}
}

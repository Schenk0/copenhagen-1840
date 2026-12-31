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
    // Break the straight root line of the clump when viewed from above.
    // The arch turns outwards, lifting the ears away from the centre.
    const arm=indices.length/12
    for(let i=0;i<3;i++){
      const x=i-1,a=corners.length/3
      for(const y of [0,1]){
        const bow=(1-x*x)*.196+.108*y
        corners.push(u+x*w*dx-dz*bow,y*h,n+x*w*dz+dx*bow)
        normals.push(-dz*.055,.992,dx*.055)
        uv.push(2*arm+i*.5,y)
      }
      if(i)indices.push(a-2,a,a+1,a-2,a+1,a-1)
    }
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
    // Break the clipped edge at the foot of the atlas. A thin collar of
    // paler blades reflects light from the ground between clumps.
    shader.fragmentShader='varying float growth;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float foot=1.-smoothstep(.0,.50,growth);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.254,.232,.074),foot*.78)+vec3(.056,.046,.015);
      float gaps=.43+.19*sin(vMapUv.x*211.)+.22*cos(vMapUv.x*539.)+.24*cos(vMapUv.x*108.);
      diffuseColor.a*=(1.-.33*foot)*(1.-smoothstep(.15,.83,foot*gaps));
    `).replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal*=faceDirection;
    `)
    shader.vertexShader='varying float growth; uniform float seconds; uniform vec2 hayRange;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      growth=uv.y;
      vec2 foot=instanceMatrix[3].xz;
      float arm=floor(uv.x*.5);
      float id=floor(4.*fract(dot(foot,vec2(.427,.73))))+arm;
      vec2 origin=vec2(mod(id,2.),mod(floor(id*.5),2.));
      vMapUv=.5*(origin+vec2(.077,.037)+vec2(.846,.919)*vec2(uv.x-arm*2.,uv.y));
      float d=distance(foot,cameraPosition.xz);
      // Lower the roots into the turf as the individual blades take
      // over. Scaling the whole clump to zero exposed dark straight
      // streaks at the player's feet.
      float reach=smoothstep(4.9,10.6,d)*(1.-smoothstep(hayRange.x,hayRange.y,d));
      float root=sin(21.*position.x+11.*position.z+dot(foot,vec2(.33,.51)));
      transformed.xz*=mix(.53,1.0,smoothstep(.15,.55,instanceMatrix[1].y))*reach;
      transformed.y-=1.5*(1.-reach)+.07+.061*root;
      float beat=dot(foot,vec2(.356,.224))-seconds*1.262;
      float gust=sin(beat)+.52*sin(beat*2.7+foot.y*.454);
      transformed+=vec3(.143,0.,.068)*mat3(instanceMatrix)*gust*max(0.,transformed.y)*instanceMatrix[1].y;
    `)
  }
  return {geo,material}
}

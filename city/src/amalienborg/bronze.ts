import * as T from 'three'
import {along,dist,type Frame} from '../geometry'
import {loadModel} from '../models'
import {metal} from '../siding'
import type {YardWork} from '../wing'
import {groundContact} from '../traffic'
import {sides} from '../mason'
import {rod} from '../moulding'
import saly from './saly.glb'
import {pt,axis,rectangle,railX,railN} from './site'

const facing=along(pt(0,0),pt(0,10))
const bronze=0x46534a,iron=0x49453f,ivory=0xd7cbb7,marble=0xc6b69e
let rider:T.Group

export async function loadSaly(){
  rider=await loadModel(saly)
  const surface=new T.MeshStandardMaterial({map:metal.map,metalness:.459,roughness:.511,
    vertexColors:true,side:T.DoubleSide})
  surface.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 relief;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nrelief=(modelMatrix*vec4(transformed,1.)).xyz;')
    shader.fragmentShader='varying vec3 relief;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 uv=vec2(dot(relief.xz,vec2(.604,.772)),relief.y+.23*relief.z);
      float tarnish=texture2D(map,uv*.86).r;
      float pits=texture2D(map,uv*4.211).g;
      vec3 oxide=mix(vec3(.115,.073,.043),vec3(.091,.173,.147),smoothstep(.06,.262,tarnish+.68*pits));
      diffuseColor.rgb*=oxide*(.784+1.314*pits+tarnish);
    `)
  }
  rider.rotation.y=-Math.atan2(facing.dz,facing.dx)
  rider.position.set(...facing.pos(.084,6.418,0))
  rider.traverse(o=>{
    if(o instanceof T.Mesh){
      o.material=surface
      o.castShadow=o.receiveShadow=true
      o.layers.enable(1)
    }
  })
}

function medals({body,trim}:YardWork,f:Frame){
  for(const x of [-1.273,1.273]){
    const p=(a:number,r:number,n:number)=>f.pos(x+.734*r*Math.cos(a),3.774+.901*r*Math.sin(a),n)
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16,b=a+Math.PI/16
      body.iron.tri(bronze,p(a,0,.052),p(a,1,.053),p(b,1,.053))
      body.iron.quad(iron,p(a,1,0),p(a,1,.054),p(b,1,.054),p(b,1,0))
      rod(trim.iron,0x776b4f,p(a,.95,.061),p(b,.95,.061),.018)
    }
    for(let i=-6;i<=6;i++){
      const w=1.052*Math.sqrt(1-i*i/72)
      trim.iron.box(0x887758,f,x,3.763+i*.084,.061,w,.019,.016)
    }
    body.iron.box(iron,f,x,4.701,.032,.254,.189,.154)
    for(let i=0;i<12;i++){
      const at=(k:number)=>f.pos(x+.09*Math.sin(k*Math.PI/6),4.866+.09*Math.cos(k*Math.PI/6),.084)
      rod(trim.iron,bronze,at(i),at(i+1),.027)
    }
  }
}

function pedestal(work:YardWork){
  const {body,trim}=work
  const p=body.stone
  const steps=[
    [0,6.164,5.007],[.184,5.793,4.609],[.371,5.421,4.236],[.561,5.028,3.875],
    [.739,4.612,3.414],[.921,3.35,1.924],[1.08,3.164,1.732],[1.215,3.064,1.627],
    [1.961,3.123,1.661],[2.133,3.062,1.589],[2.239,2.911,1.437],
    [5.073,3.031,1.517],[5.139,2.994,1.477],[5.392,3.11,1.558],
    [5.477,3.156,1.643],[5.681,3.416,1.821],[5.816,3.492,1.896],
    [5.891,2.996,1.662],[6.061,2.932,1.502],[6.174,2.717,1.297],[6.298,2.599,1.18],
    [6.43,0,0]
  ]
  for(let i=1;i<steps.length;i++){
    const [a,x,n]=steps[i-1],[b]=steps[i]
    p.box(i%2?ivory:marble,facing,0,(a+b)*.5,0,2*x,b-a,2*n)
  }
  for(const s of sides){
    const side=along(facing.point(0,s*1.437),facing.point(s,s*1.437))
    medals(work,side)
    const end=along(facing.point(s*2.911,0),facing.point(s*2.911,-s))
    p.box(0xb7a58d,end,0,3.695,.022,2.199,1.611,.053)
    for(let i=-4;i<=4;i++)trim.iron.box(0x96836c,end,0,3.72+i*.126,.056,1.217+.28*Math.cos(.6*i),.029,.018)
    for(let i=-10;i<=10;i++)trim.stone.box(ivory,side,.299*i,5.581,.224,.183,.212,.274)
  }
  groundContact(pt(0,0),Math.atan2(facing.dz,facing.dx),12.361,10.193,.93)
  body.group.add(rider)
}

export function monument(w:YardWork){
  pedestal(w)
  const {body,trim}=w
  const inside=rectangle(axis,0,0,12.681,14.663)
  const edge=rectangle(axis,0,0,2*railX,2*railN)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    const a=along(inside[i],inside[j]),b=along(edge[i],edge[j])
    const width=dist(inside[i],inside[j]),outer=dist(edge[i],edge[j])
    body.stone.box(marble,a,width/2,.095,0,width+.197,.201,.242)
    for(const y of [.304,1.371])body.iron.box(iron,a,width/2,y,0,width,.049,.048)
    const count=Math.floor(width/.154)
    for(let m=0;m<count;m++){
      const u=width*m/count
      const end=m%10===0
      trim.iron.box(iron,a,u,.784,0,end?.053:.024,1.214,.036)
      if(end)trim.iron.post(bronze,a.point(u,0),1.391,1.52,.053,.024,6)
    }
    const length=outer/(i%2?8:9)
    for(let m=0;m<(i%2?8:9);m++){
      const p=b.point(m*length,0)
      body.stone.post(0x968475,p,.013,.691,.154,.139,8)
      body.stone.post(0xc5b79e,p,.691,.793,.139,.043,8)
      groundContact(p,0,.483,.483,.763)
      const point=(k:number)=>b.pos((m+k)*length,.644-1.773*k*(1-k),0)
      for(let k=1;k<=10;k++)rod(body.iron,iron,point((k-1)/10),point(k/10),.018,5)
    }
  }
}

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
const bronze=0x65746a,iron=0x49453f,ivory=0xe0d5c1,marble=0xc6bba4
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
      rod(trim.iron,0xab9b70,p(a,.95,.061),p(b,.95,.061),.018)
    }
    for(let i=-8;i<=8;i++){
      const w=1.109*Math.sqrt(1-i*i/82)
      trim.iron.box(0xc3ac77,f,x,3.763+i*.078,.06,w,.015,.013)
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
    p.box(0x978573,end,0,3.695,.022,2.199,1.691,.053)
    for(let i=-4;i<=4;i++)trim.iron.box(0x96836c,end,0,3.72+i*.147,.056,1.217+.28*Math.cos(.6*i),.029,.018)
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
    // The marble pavement belongs to the fenced monument. Mitre the
    // two courses at the corners, leaving cobbles beyond the chain.
    const gap=dist(a.point(width/2,0),b.point(outer/2,0))
    const offset=(outer-width)/2
    const slabs=i%2?16:18
    const left=b.pos(0,.058,0),right=b.pos(outer,.058,0)
    body.stone.quad(0x968776,left,right,a.pos(width,.058,0),a.pos(0,.058,0))
    body.stone.quad(0x827464,left,b.pos(0,-.042,0),b.pos(outer,-.042,0),right)
    for(let k=0;k<2;k++)for(let m=0;m<slabs;m++){
      const at=(u:number,v:number)=>{
        const n=(k+v)/2
        return b.pos(offset*n+(m+u)*(outer-2*offset*n)/slabs,.068,gap*n)
      }
      const c=[0xc0ad98,0xb5a991,0xc3b7a3,0xb1a695][(m*7+k*3+i)%4]
      body.stone.quad(c,at(.006,.006),at(.994,.006),at(.994,.994),at(.006,.994))
    }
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
      body.stone.post(0x968475,p,-.019,.691,.154,.139,8)
      body.stone.post(0xc5b79e,p,.691,.778,.139,.094,8)
      body.stone.post(0xb5aa92,p,.778,.797,.094,.035,8)
      groundContact(p,0,.483,.483,.763)
      const point=(k:number)=>b.pos((m+k)*length,.644-1.773*k*(1-k),0)
      for(let k=1;k<=10;k++)rod(body.iron,iron,point((k-1)/10),point(k/10),.018,5)
    }
  }
}

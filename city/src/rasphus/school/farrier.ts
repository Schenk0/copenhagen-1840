import * as T from 'three'
import {Batch,random,type V} from '../../geometry'
import {onDuty} from '../../holmen/yard/exterior'
import {waterTime} from '../../materials'
import {texture} from '../../surfaces'
import grit from '../../../assets/details/rough_plaster_brick_04-h.jpg'
import {rod} from '../../moulding'
import {beam} from '../../timbers'
import {type Works,iron} from '../building'
import {bench,depth,farrier,forge as f,striking} from './site'

const floor=.031,face=.815+floor
const p=f.pos

// The anvil is clamped to an elm block. The projecting bick and square
// heel clear the block so the smith can turn iron over either end.
function anvil(w:Works){
  const u=bench,v=-3.428
  const b=w.joinery.iron,k=w.joinery.wood
  const a=f.point(u,v)
  k.post(0x765034,a,.027,.529,.239,.218,14)
  k.post(0x9a6e43,a,.519,.562,.223,.223,14)
  for(const y of [.133,.412])b.post(0x54463a,a,y,y+.056,.25-.041*y,.25-.041*y,14)
  b.box(iron,f,u,.585,v,.222,.056,.303)
  for(const s of [-1,1]){
    b.box(iron,f,u+s*.098,.504,v,.052,.161,.046)
    for(const z of [-1,1]){
      b.box(0x5b483b,f,u+s*.113,.573,v+z*.091,.033,.078,.04)
      b.box(0x58493a,f,u+s*.091,.615,v+z*.092,.072,.023,.04)
    }
  }
  b.box(0x4c433b,f,u,.682,v,.117,.161,.193)
  b.box(0x493f35,f,u,.772,v,.156,.087,.344)
  b.box(0x6d665e,f,u,face-.019,v-.012,.16,.038,.414)
  b.box(0x988b78,f,u,face-.002,v-.012,.152,.004,.412)
  b.box(0x342c28,f,u,face+.001,v-.185,.021,.003,.021)
  const ring=(d:number,r:number,i:number)=>p(u+Math.cos(i*Math.PI/7)*r,.767+Math.sin(i*Math.PI/7)*r,v+d)
  for(let i=0;i<14;i++)b.quad(0x64574c,ring(.147,.063,i),ring(.356,.012,i),ring(.356,.012,i+1),ring(.147,.063,i+1))
  onDuty(farrier,striking,1,'forge')
}

function hearthLight(q:V){
  const glow=new T.MeshStandardMaterial({roughness:.837,vertexColors:true,side:T.DoubleSide})
  glow.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.uniforms.sinter={value:texture(grit)}
    shader.uniforms.ember={value:new T.Vector3(...q)}
    shader.vertexShader='varying vec3 oven;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      oven=position;
    `)
    shader.fragmentShader='varying vec3 oven; uniform float seconds; uniform vec3 ember; uniform sampler2D sinter;\n'+shader.fragmentShader
      .replace('#include <emissivemap_fragment>',`
        vec3 across=ember-oven;
        float falloff=1./(.123+dot(across,across));
        float angle=max(.0,dot(normal,normalize(mat3(viewMatrix)*across)));
        float flutter=1.+.118*sin(seconds*11.168)+.17*sin(seconds*4.113+oven.x*11.)+.068*sin(seconds*16.841+oven.y*22.);
        vec2 st=(oven.xz+oven.y*vec2(.521,.924));
        float grit=texture2D(sinter,st*3.652).r;
        float seam=texture2D(sinter,st*1.836).r;
        float heat=smoothstep(.151,.635,diffuseColor.r);
        float cracks=smoothstep(.227,.547,.754*grit+.519*seam-.162*across.y);
        float shell=heat*(.094+.891*cracks)*flutter;
        float soot=smoothstep(.074,.312,grit*.447+seam*.371);
        diffuseColor.rgb*=.31*soot+.165;
        totalEmissiveRadiance+=vec3(1.379,.319,.051)*angle*falloff*flutter*diffuseColor.r;
        totalEmissiveRadiance+=vec3(2.917,.847,.073)*vec3(1.,shell*.693,.287)*(vec3(.615,.117,.157)+1.85*diffuseColor.rgb)*shell;
      `)
  }
  return glow
}

function hearth(w:Works,u:number,lit:boolean){
  const v=-depth*.5
  const b=lit?new Batch():w.main.iron
  const rng=random(84753),r=w.main.get('red')
  r.box(0x784132,f,u,.446,v,1.959,.913,1.467)
  w.main.stone.box(0x53463e,f,u,.926,v,2.127,.172,1.526)
  for(const s of [-1,1]){
    r.box(0x59362a,f,u+s*.908,1.492,v-.424,.253,1.23,.661)
    r.box(0x453731,f,u+s*.926,1.087,v,.184,.174,1.471)
    b.box(0x463a32,f,u+s*.802,1.438,v-.432,.058,.891,.666)
  }
  r.box(0x452a22,f,u,1.443,v-.636,1.722,1.058,.227)
  b.box(0x45332a,f,u,1.412,v-.51,1.554,.849,.076)
  b.box(0x3f332d,f,u,1.006,v,1.666,.026,1.296)
  b.box(0x715242,f,u,1.783,v+.847,2.201,.168,.132)
  const wall=(i:number,y:number,r:number)=>p(u+(i===0||i===3?-1:1)*r,y,v+(i<2?.83:-.7)*r)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    b.quad(0x624f41,wall(i,1.792,1.079),wall(i,3.019,.461),wall(j,3.019,.461),wall(j,1.792,1.079))
    rod(w.joinery.iron,iron,wall(i,1.792,1.079),wall(i,3.019,.461),.021)
    for(let k=1;k<10;k++){
      const left=wall(i,1.79,1.105),right=wall(j,1.79,1.105)
      const q=left.map((x,a)=>x+(right[a]-x)*k/10)
      w.trim.iron.post(0x715948,[q[0],q[2]],1.758,1.796,.019,.018,6)
    }
  }
  r.box(0x53302b,f,u,3.607,v,.904,1.837,.807)
  // Broken fuel has a cooler crust and more fissures at the heart.
  for(let j=0;j<356;j++){
    const theta=rng()*Math.PI*2,d=Math.sqrt(rng()),x=u+Math.cos(theta)*d*.674,z=v+Math.sin(theta)*d*.456
    const radius=.028+rng()*.058,h=1.019+(1-d)*.124+rng()*.046
    const dark=d>.876||rng()<.218+.238*d||!lit
    const c=dark?(rng()<.5?0x3b342e:0x493f36):d<.27?0xffd568:d<.571?0xf47322:0x9c3422
    const arc=Array.from({length:6},(_,i):V=>{
      const a=i*Math.PI/3+theta,r=radius*(.691+.564*rng())
      return p(x+Math.cos(a)*r,h+radius*(rng()-.619),z+Math.sin(a)*r)
    })
    const peak=p(x+.478*radius*(rng()-.5),h+radius*(.36+.384*rng()),z+.317*radius)
    const below=p(x,.928,z-.387*radius)
    for(let i=0;i<arc.length;i++){
      b.tri(c,arc[i],peak,arc[(i+1)%arc.length])
      b.tri(c,arc[i],arc[(i+1)%arc.length],below)
    }
  }
  if(lit)b.mesh(w.main.group,hearthLight(p(u,1.238,v+.053)))
  for(const [x,a] of [[-.31,.177],[.213,.333]]){
    rod(w.joinery.iron,iron,p(u+x,.995,v+.781),p(u+x+a,1.084,v+.236),.017,8)
    rod(w.joinery.wood,0x7d5236,p(u+x,.995,v+.781),p(u+x-.051,.974,v+.983),.028,8)
  }
}

function bellows(w:Works,u:number){
  const v=-depth*.5
  const b=w.joinery.wood
  for(const d of [v-.53,v+.53]){
    b.box(0x664327,f,u,1.037,d,.136,2.052,.124)
    b.box(0x936a3e,f,u,1.984,d,1.53,.145,.143)
  }
  const pos=(i:number,h:number)=>{
    const a=2*Math.PI*i/21,x=Math.cos(a)
    return p(u+x*.787,1.117+h*(.844+.622*x),v+.45*Math.sin(a)*(.841+x*.226))
  }
  let y=-.231
  for(let j=1;j<=6;j++){
    const h=-.231+j*.108
    for(let i=0;i<21;i++){
      const colour=j===1||j===6?0x8c5c37:j%2?0x453427:0x58412b
      b.quad(colour,pos(i,y),pos(i,h),pos(i+1,h),pos(i+1,y))
      if(j===6)b.tri(0x754421,pos(i,h),pos(i+1,h),p(u,1.469,v))
    }
    y=h
  }
  beam(w.joinery.wood,0x96673b,p(u-.48,1.952,v),p(u+.996,2.104,v),.078,.081)
  rod(w.joinery.iron,iron,p(u+.852,2.08,v),p(u+.634,1.51,v),.019)
}

export function forgeWork(w:Works){
  hearth(w,bench,true)
  hearth(w,-bench,false)
  bellows(w,bench+1.793)
  racks(w)
  anvil(w)
}

// A rail hung with finished shoes behind the farrier. A second work
// surface runs beneath the lower casements, close to the daylight.
function racks(w:Works){
  const b=w.joinery.wood,t=w.trim.iron
  const side=8.987,start=-8.774,end=-6.166
  for(const z of [start,end])b.box(0x513728,f,side,.899,z,.136,1.779,.141)
  for(const h of [.839,1.181,1.641])b.box(0x845d3c,f,side-.021,h,(start+end)*.5,.117,.141,end-start)
  for(let i=0;i<8;i++){
    const v=start+.193+i*.316,h=i%3===0?1.204:1.662
    const a=side-.203
    rod(t,iron,p(side-.04,h,v),p(a-.043,h+.046,v),.018)
    const at=(j:number,s:number)=>p(a+s*.014,h-.049+.101*Math.cos(j*.17),v+.082*Math.sin(j*.17))
    for(let j=-13;j<13;j++){
      const c=i%3?0x5c5144:0x867663
      t.quad(c,at(j,1),at(j,-1),at(j+1,-1),at(j+1,1))
      rod(t,c,at(j,-1),at(j+1,-1),.012,5)
    }
  }

  const x=4.317,v=-8.958
  for(const u of [x-2.147,x,x+2.147]){
    for(const z of [v-.254,v+.254])b.box(0x5d422a,f,u,.454,z,.143,.893,.137)
    b.box(0x63442e,f,u,.769,v,.144,.141,.812)
  }
  for(const z of [v-.233,v,v+.233])b.box(0x8c6b47,f,x,.903,z,4.663,.109,.227)
  for(const z of [v-.232,v+.232])b.box(0x735539,f,x,.232,z,4.354,.123,.114)
  for(let i=0;i<6;i++){
    const u=x-.451+i*.241
    rod(t,iron,p(u,.969,v-.167),p(u+.056,.976,v+.272),.014,6)
    rod(b,0x956c3e,p(u-.011,.982,v-.317),p(u,.969,v-.169),.027,8)
    if(i===2||i===5)t.box(0x584e45,f,u+.056,.997,v+.221,.134,.078,.073)
  }
}

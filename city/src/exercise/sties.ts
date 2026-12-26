import * as T from 'three'
import {Batch,frame,type Frame,random} from '../geometry'
import {waterTime} from '../materials'
import {sides} from '../mason'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {texture} from '../surfaces'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import soil from '../../assets/rosenborg/grass_path_2.webp'
import tread from '../../assets/rosenborg/grass_path_2-n.webp'
import {sties} from './site'

const {PI,sin,cos}=Math
const black=0x302a28,mottle=0x5c4941,blush=0xa46356

// Both pens share one mesh. Weight the head and ears in local
// coordinates so each animal can root at its own pace in the same pass.
export function pig(b:Batch,f:Frame,yaw:number,k:number,id:number){
  const first=b.xyz.length
  const p=f.pos
  const hide=[0xba9274,0xb1836b,0x765d51,0xc4a390,0x4c4239][id%5]
  const legs=hide===0x4c4239?mottle:0x906953
  // Long rounded back, deep belly, taper from the jowl into a mobile snout.
  const contour=[
    [-.761,.56,.091,.114],[-.642,.508,.235,.252],[-.501,.497,.315,.301],
    [-.251,.481,.337,.329],[.114,.484,.318,.327],[.314,.514,.264,.284],
    [.472,.463,.236,.227],[.603,.407,.194,.165],[.691,.351,.143,.124],
    [.779,.27,.11,.095],[.858,.222,.086,.093],[.874,.214,.093,.092],[.885,.209,.081,.087]
  ]
  const at=(i:number,j:number)=>{
    const [x,y,h,r]=contour[i],a=j*PI/9
    return p(x,y+h*cos(a),r*sin(a))
  }
  for(let i=1;i<contour.length;i++)for(let j=0;j<18;j++){
    const patch=id%3===0&&(i===2||i===3&&cos(j*.74)>.18||i===8&&j<3)
    const tint=i>10?blush:patch?mottle:cos((j+.5)*PI/9)<-.47?legs:hide
    b.quad(tint,at(i-1,j),at(i,j),at(i,j+1),at(i-1,j+1))
    if(i===1)b.tri(hide,at(0,j),at(0,j+1),p(-.783,.535,0))
    if(i===12)b.tri(blush,at(i,j),at(i,j+1),p(.928,.172,0))
  }
  for(const s of sides){
    for(const t of sides){
      const x=t*.45+s*.071,y=s*.16
      turnings(b,legs,f,x,y,[[.064,.041],[.16,.061],[.234,.058],[.31,.098],[.486,.126]],7)
      for(const q of sides)sphere(b,black,f,x+.026,.057,y+q*.029,.039,6,.053)
    }
    const a=p(.507,.621,.079*s),d=p(.598,.563,.128*s),e=p(.634,.723,.224*s)
    const tip=p(.711,.658,.237*s),c=p(.536,.766,.156*s)
    b.tri(hide,a,d,c)
    b.tri(blush,d,c,e)
    b.tri(hide,d,e,tip)
    sphere(b,black,f,.657,.424,.129*s,.024,7)
    sphere(b,0x271c17,f,.913,.197,.038*s,.018,6,.012)
  }
  const curl=(a:number)=>p(-.777+.045*sin(a),.629+.057*cos(a),.008*a)
  for(let q=0;q<9;q++)rod(b,legs,curl(q),curl(q+1),.012,4)
  // UV stores the bend and phase, preserving a single contiguous vertex buffer.
  for(let i=first;i<b.xyz.length;i+=3){
    const x=(b.xyz[i]-f.x)*f.dx+(b.xyz[i+2]-f.z)*f.dz
    b.uv[2*i/3]=Math.max(0,(x/k-.37)*1.944)
    b.uv[2*i/3+1]=id*1.697
  }
  groundContact(f.point(0,0),yaw,1.35*k,.681*k,.849)
}

export function herd({body,trim}:YardWork){
  const animals=new Batch(),earth=new Batch()
  const rnd=random(20761)
  let id=0
  for(const f of sties){
    const p=f.pos
    earth.quad(0x9a7261,p(-8.89,.038,-8.7),p(-8.89,.038,8.7),p(8.89,.038,8.7),p(8.89,.038,-8.7),5,5)
    for(const s of sides){
      for(let j=-4;j<=4;j++){
        body.wood.box(0x64472f,f,2.218*j,.654,s*8.637,.194,1.317,.197)
        body.wood.box(0x64472f,f,s*8.885,.652,2.159*j,.214,1.314,.218)
      }
      for(const y of [.164,.416,.759,1.09]){
        body.wood.box(0x886345,f,0,y,s*8.606,17.832,.171,.098)
        body.wood.box(0x715741,f,s*8.849,y,0,.088,.148,17.321)
      }
      trim.wood.box(0x533c2a,f,.5,.122,7*s,8.226,.216,.661)
      body.wood.box(0xb79262,f,.5,.227,7*s,8.136,.064,.558)
      for(const u of sides)trim.wood.box(0x84634b,f,.5,.24,7*s+u*.318,8.248,.175,.057)
    }
    for(const [x,n,a,k] of [
      [-3,-5.911,-1.691,.998],[-1.42,-5.877,-1.373,1.08],[.317,-6.069,-1.15,.82],
      [3,-4.485,-2.523,.571],[2.685,-5.81,-1.029,1.026],[5.187,-2.634,-1.43,.611],
      [3.62,.133,.317,1.114],[-5.735,1.612,1.246,.837],[-1.33,5.91,1.428,1.144],
      [1.617,5.94,1.637,.93],[5.228,2.491,2.469,.561]
    ]){
      const yaw=Math.atan2(f.dz,f.dx)-a-.154*(rnd()-.5)
      const g=frame(f.point(x,n),cos(yaw),sin(yaw))
      pig(animals,{...g,pos:(x,y,n)=>g.pos(x*k,.038+y*k,n*k)},yaw,k,id++)
    }
  }
  earth.mesh(body.group,new T.MeshStandardMaterial({map:texture(soil,true),normalMap:texture(tread),
    vertexColors:true,side:T.DoubleSide,roughness:.913}),false)
  const hide=new T.MeshStandardMaterial({vertexColors:true,roughness:.781,side:T.DoubleSide})
  hide.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.vertexShader='uniform float seconds;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float stepTime=seconds*(1.12+.32*sin(uv.y))+uv.y;
      float pivot=sin(2.7*stepTime)+.39*sin(6.26*stepTime);
      transformed.y+=uv.x*(.021*pivot+.118*smoothstep(.763,.976,sin(.46*stepTime)));
      transformed.x+=.057*sin(1.82*stepTime)*uv.x;
      transformed.y+=position.y*.008*sin(3.018*stepTime);
    `)
  }
  const pen=animals.mesh(trim.group,hide)!
  pen.name='Svin på Hambros Plads'
  pen.userData.moving=true
}

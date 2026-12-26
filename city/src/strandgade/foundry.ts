import {DoubleSide,Group,MeshStandardMaterial,Vector3} from 'three'
import {along,Batch,frame,random} from '../geometry'
import {axis,pt,rect} from '../frelsers/site'
import {prop} from '../world'
import {onDuty} from '../holmen/yard/exterior'
import {sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pitched} from '../pitched'
import {metal} from '../siding'
import {beam,ring} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {spread} from '../wilders/earth'
import type {YardWork} from '../wing'
import {drive,flues,frontOf,moulding,postsAlongFoundry,shopFront,shopWidth,smith,span} from './site'

const iron=0x453e36,oak=0x644634,bronze=0xb88a4e,tar=0x392b24
export const mechanisms:((time:number)=>void)[]=[]

// A small engine turning over on its bed. The connecting rod runs from
// the crank pin to a crosshead sliding on two guides, with a fixed throw.
function engine({body,trim}:YardWork){
  const f=drive,p=f.pos,b=body.iron,c=trim.iron
  const centre=1.866,radius=1.508,red=0x79392c,brass=0xc79554
  const barrel=.037
  body.stone.box(0x73604b,f,-1.123,.207,-.461,5.271,.429,2.411)
  for(const s of sides){
    const x=s*1.12
    beam(b,0x443d36,p(x,.412,-.571),p(s*.143,centre,-.571),.193,.226)
    b.box(iron,f,x,.448,-.571,.485,.221,.803)
    b.box(0x50443d,f,-2.613,centre+s*.266,barrel,1.744,.103,.154)
    b.box(0x5a4a39,f,-3.591,.946,barrel+s*.271,.298,1.162,.24)
    rod(c,brass,p(-3.294,centre+s*.34,barrel),p(-3.91,centre+s*.34,barrel),.044)
  }
  rod(b,0x715238,p(-4,centre,barrel),p(-3.197,centre,barrel),.459,17)
  for(const x of [-3.996,-3.282])rod(b,0x3e3933,p(x,centre,barrel),p(x+.094,centre,barrel),.527,19)
  rod(b,0x594537,p(0,centre,-1.293),p(0,centre,1.113),.144,12)
  b.box(0x36322c,f,0,centre,-.671,.649,.322,.637)
  for(const x of [-3.872,-3.338]){
    rod(c,bronze,p(x,centre,barrel),p(x,2.707,barrel),.058,7)
    ring(c,iron,f,x,2.697,barrel,.183,.022,0,14)
  }
  rod(c,0x855937,p(-3.468,2.525,barrel),p(-3.468,2.525,-1.861),.091)
  const g=new Group()
  trim.group.add(g)
  g.position.set(...p(0,centre,0))
  g.rotation.y=-Math.atan2(f.dz,f.dx)
  const local=frame([0,0],1,0),wheel=new Batch(),bar=new Batch(),chuck=new Batch()
  const pin=.532,n=-.041,length=2.471
  const q=local.pos
  for(const z of [.716,.878])ring(wheel,red,local,0,0,z,radius,.084,0,36)
  ring(wheel,0x7d6852,local,0,0,.81,radius+.035,.061,0,36)
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    rod(wheel,red,q(0,0,.807),q(radius*Math.cos(a),radius*Math.sin(a),.807),.068,7)
    rod(wheel,iron,q(.183*Math.cos(a),.183*Math.sin(a),.925),q(.183*Math.cos(a),.183*Math.sin(a),1.011),.029,6)
  }
  rod(wheel,iron,q(0,0,.604),q(0,0,.925),.266,14)
  rod(wheel,brass,q(0,0,.905),q(0,0,.973),.226,15)
  rod(wheel,red,q(0,0,.26),q(pin,0,.26),.146)
  rod(wheel,brass,q(pin,0,-.116),q(pin,0,.289),.09,9)
  bar.box(0x837568,local,-length*.5,0,0,length,.132,.118)
  for(const x of [0,-length]){
    rod(bar,0x604633,q(x,0,-.121),q(x,0,.12),.154,11)
    rod(bar,brass,q(x,0,.118),q(x,0,.168),.092,9)
  }
  chuck.box(iron,local,0,0,0,.228,.416,.239)
  rod(chuck,0xafa08b,q(0,0,0),q(-1.215,0,0),.067,10)
  const flywheel=wheel.mesh(g,metal)!,link=bar.mesh(g,metal)!,slide=chuck.mesh(g,metal)!
  mechanisms.push(t=>{
    if(!trim.group.visible)return
    const a=1.741*t,x=pin*Math.cos(a),y=pin*Math.sin(a)
    flywheel.rotation.z=a
    link.position.set(x,y,-n)
    link.rotation.z=Math.asin(y/length)
    slide.position.set(x-Math.sqrt(length*length-y*y),0,-barrel)
  })
}

function hearth({body,trim}:YardWork){
  const f=smith,p=f.pos,b=new Batch()
  const k=-.973
  b.box(0x794736,f,0,.424,k,2.573,.881,1.936)
  b.box(0x51443a,f,0,.882,k,2.671,.185,1.993)
  b.box(0x432d24,f,0,1.59,k-.693,2.571,1.392,.438)
  for(const s of sides){
    b.box(0x5a3c2c,f,s*1.054,1.396,k,.447,1.466,1.316)
    beam(trim.iron,iron,p(s*1.464,1.711,k+1.116),p(s*.469,3.396,k+.409),.153,.069)
    b.quad(0x654730,p(s*1.446,1.788,k+1.093),p(s*.498,3.369,k+.443),p(s*.498,3.369,k-.51),p(s*1.446,1.788,k-1.024))
  }
  b.quad(iron,p(-1.446,1.788,k+1.093),p(-.498,3.369,k+.443),p(.498,3.369,k+.443),p(1.446,1.788,k+1.093))
  b.box(0x2d2621,f,0,1.793,k+1.094,2.974,.152,.111)
  const rnd=random(874)
  for(let j=0;j<78;j++){
    const a=rnd()*Math.PI*2,d=Math.sqrt(rnd()),r=.063+rnd()*.086
    const u=Math.cos(a)*d*.826,v=k+.481+Math.sin(a)*d*.474
    const h=.951+(1-d)*.153+rnd()*.11
    const dark=d>.843||rnd()<.261
    const colour=dark?0x462e23:d<.22?0xffd57f:d<.49?0xff9238:0xb83c17
    b.post(colour,f.point(u,v),h-r*.466,h+.048,r,r*.49,5)
  }
  // Only the forge receives this short-lived orange light. A scene-wide
  // light here would force every other visible material to change program.
  const fire=new MeshStandardMaterial({vertexColors:true,roughness:.876,side:DoubleSide})
  const pulse={value:1}
  fire.onBeforeCompile=shader=>{
    shader.uniforms.hearthFlicker=pulse
    shader.uniforms.hearthCore={value:new Vector3(...p(0,1.361,k+.631))}
    shader.vertexShader='varying vec3 hearthPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      hearthPos=position;
    `)
    shader.fragmentShader='varying vec3 hearthPos; uniform float hearthFlicker; uniform vec3 hearthCore;\n'+
      shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      vec3 forgeRay=hearthCore-hearthPos;
      float rays=max(.035,dot(normal,normalize(mat3(viewMatrix)*forgeRay)));
      float coals=smoothstep(.30,.62,diffuseColor.r);
      vec3 bounce=vec3(2.714,.796,.169)*rays*sqrt(diffuseColor.rgb)/(.236+dot(forgeRay,forgeRay));
      vec3 glow=5.75*vec3(1.,.817,.662)*coals*diffuseColor.rgb;
      totalEmissiveRadiance+=(bounce+glow)*hearthFlicker;
    `)
  }
  b.mesh(body.group,fire)
  mechanisms.push(t=>{
    if(body.group.visible)pulse.value=1+.193*Math.sin(t*7.674)+.13*Math.sin(t*13.333)
  })
  for(let j=0;j<6;j++){
    const x=-1.674+.144*j
    beam(trim.iron,iron,p(x,.066,.079),p(x+.316,1.212+rnd()*.622,-.592),.068,.068)
  }
  const a=f.point(.081,1.712)
  prop(rect(f,-.17,.339,1.428,2.018))
  body.wood.post(oak,a,0,.54,.32,.27,12)
  for(const y of [.137,.427])trim.iron.post(iron,a,y,y+.056,.324-y*.081,.321-y*.081,12)
  body.iron.box(iron,f,.081,.573,1.712,.306,.088,.352)
  body.iron.box(iron,f,.081,.679,1.712,.15,.143,.236)
  body.iron.box(0x736658,f,.081,.783,1.712,.189,.083,.46)
  rod(body.iron,0x635749,p(.081,.762,1.831),p(.081,.762,2.043),.062,8)
  onDuty(f.point(.732,1.712),a,1,'forge')
}

export function foundry(w:YardWork){
  const {body,trim}=w
  const f=shopFront,p=f.pos,width=shopWidth,h=4.393,peak=6.779
  wall(body.get('red'),0x805242,frontOf(moulding),0,span(moulding),-.08,h)
  wall(body.get('red'),0x533627,f,0,width,-.035,h,-4.961)
  const end=along(moulding.p[3],moulding.p[0])
  wall(body.get('red'),0x885742,end,0,5.364,-.037,h)
  pitched(body,moulding.p,h,peak-h,0x874934,.123)
  body.wood.quad(tar,p(-.083,h,-.052),p(-.083,peak,-2.643),p(width+.149,peak,-2.643),p(width+.149,h,-.052))
  body.wood.quad(tar,p(-.083,peak,-2.643),p(-.083,h,-5.199),p(width+.149,h,-5.199),p(width+.149,peak,-2.643))
  for(const n of [-.141,-4.852])body.wood.box(tar,f,width/2,h-.153,n,width,.307,.33)
  for(const x of postsAlongFoundry){
    body.wood.box(oak,f,x,h*.5,-.135,.238,h,.237)
    body.stone.box(0x6a6153,f,x,.291,-.135,.307,.582,.321)
    body.wood.box(tar,f,x,h-.327,-2.583,.194,.257,5.347)
    for(const n of [-.068,-5.124])beam(body.wood,oak,p(x,h-.202,n),p(x,peak-.216,-2.65),.221,.196)
    beam(body.wood,oak,p(x,h-1.398,-.223),p(x,h-.304,-1.425),.117,.148)
    for(const s of sides){
      const u=x+1.381*s
      if(u>width||u<0)continue
      beam(body.wood,oak,p(x,h-1.524,-.15),p(u,h-.165,-.15),.143,.159)
      trim.iron.box(iron,f,x+s*.068,h-.401,-.019,.064,.713,.053)
    }
    for(const y of [.538,1.336,3.994])trim.iron.box(iron,f,x,y,-.132,.262,.074,.259)
  }
  for(const [j,{x,n,height}]of flues.entries()){
    const at=pt(x,n),brick=body.get('red')
    const low=j===2?6.141:3.006
    if(j===1){
      turnings(body.iron,0x593e32,axis,x,n,[[.025,.751],[.231,.778],[.341,.693],[2.617,.693],[3.269,.644]],17)
      for(const y of [.292,.654,1.637,2.606])ring(trim.iron,0x383128,axis,x,y,n,.724,.045,Math.PI*.5,18)
    }
    brick.post(0x7a4734,at,low,height-1.136,.871,.422,8)
    brick.post(0x693c2c,at,height-1.155,height-.456,.453,.468,8)
    brick.post(0x523329,at,height-.468,height,.521,.593,8)
    trim.iron.post(0x302722,at,height,height+.014,.42,.42,8)
    for(let i=0;i<4;i++){
      const y=height-1.833*i-1.035,r=.467+.078*i
      trim.iron.post(0x40342c,at,y-.066,y,r,r,8)
    }
  }
  body.wood.box(tar,f,19.998,4.027,-.531,11.816,.214,.313)
  for(let i=0;i<2;i++){
    const u=i?15.711:23.171
    const put=dress(f)
    for(let j=0;j<2;j++)rod(trim.iron,iron,p(u+.059*j,4.104,-.466),p(u+.059*j,3.318,-.466),.023)
    put('lantern',u,2.877,-.466,.772,.894)
    for(let j=0;j<8;j++){
      const a=3.817-.166*j
      ring(trim.iron,iron,f,u+1.213,a,-.546,.122,.026,(j%2)*1.571,10)
    }
    sphere(trim.iron,iron,f,u+1.213,2.398,-.546,.151)
  }
  spread(body.group,'Ankersmedien · sand og slagger',axis,95,148,19,29,
    [[110.864,168.319,7.14,10.19],[107.681,179.313,7.865,15.711],[117.274,194.261,5.122,5.917]])
  engine(w)
  hearth(w)
}

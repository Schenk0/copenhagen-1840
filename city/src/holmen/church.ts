import {tiles} from '../facade'
import {Batch, along, dist, frame, type Frame, type P} from '../geometry'
import {arch, archFace, bead, cornice, shifted, sides, wall} from '../mason'
import {course, raised, rod} from '../moulding'
import {outline, sphere, turnings} from '../trinity/carving'
import {fanlight, glass} from '../windows'
import type {YardWork} from '../wing'
import {Dials} from './clock'
import {eave, gable, ridge} from './gables'
import {arm, crossing, east, nave, north, point, porch, sacristy, south, west} from './plan'
import {ash, bronze, copper, doorLeaf, gilding, type Light, light, oil, pierce, quoins} from './stonework'
import {inscription} from './lettering'
import {lanterns} from './tower'

const {PI,sin,cos,hypot}=Math
const {cream,lime,pearl,sandstone,shadow}=oil
const black=0x31343b
const glaze=tiles.clone()
glaze.roughness=.656
glaze.normalScale.set(.952,1.08)
glaze.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 fired=texture2D(map,vMapUv).rgb;
    vec3 surface=texture2D(aoMap,vAoMapUv).rgb;
    float clay=dot(fired,vec3(.30,.58,.12));
    float soot=texture2D(map,vMapUv*vec2(.254,.463)).r;
    float joint=1.-smoothstep(.0,.35,surface.b);
    vec3 tile=mix(vec3(clay),fired,.056)*4.64;
    tile*=mix(vec3(.79,.91,1.),vec3(1.34,1.26,1.08),smoothstep(.07,.31,soot));
    diffuseColor.rgb*=tile*(.537+.611*surface.r-.342*joint);
  `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+.12*joint-.15*soot,.372,.761);
  `)
}

// Align the ends of the courses at the crossing. Adjacent slopes meet at
// real valleys with folded metal in the joints rather than clipping roofs.
function slopes({body,trim}:YardWork,roof:Batch,f:Frame,length:number,half:number,cross:number){
  const u=half+.367,base=eave+.096,p=f.pos
  const run=hypot(u,ridge-base),w=run/1.978
  for(const s of sides){
    const l=.389,r=length-cross-.367
    const a=p(s*u,base,-l),b=p(s*u,base,-r),c=p(0,ridge,-length),d=p(0,ridge,-l)
    roof.tri(black,a,b,c,[l/2.09,0],[r/2.09,0],[length/2.09,w])
    roof.tri(black,a,c,d,[l/2.09,0],[length/2.09,w],[l/2.09,w])
    rod(body.iron,0x535553,b,c,.127,8)
    rod(body.wood,0x493e32,a,b,.09)
    rod(trim.iron,0x595450,a,b,.106)
    // The small lights sketched by Hansen lie flat in the tile fields.
    // Their folded flashings overlap the roof all the way around.
    for(const n of [r*.294,r*.738]){
      const t=.466,nx=(ridge-base)/run,ny=u/run
      const pane=(i:number,j:number,z:number)=>p(s*(u*(1-t)-ny*j+nx*z),base+t*(ridge-base)+nx*j+ny*z,-n-s*i)
      const rim=(x:number,h:number,z:number)=>[
        pane(-x,-h,z),pane(-x,h,z),pane(x,h,z),pane(x,-h,z)
      ] as const
      const skirt=rim(.489,.59,-.009),frame=rim(.394,.477,.03)
      for(let j=0;j<4;j++){
        const k=(j+1)%4
        body.iron.quad(0x514f47,skirt[j],skirt[k],frame[k],frame[j])
      }
      body.iron.quad(0x3e3a34,...frame)
      glass(body.panes,0x625e55,Math.round(n*411),pane(-.311,-.385,.047),pane(-.311,.385,.047),
        pane(.311,.385,.047),pane(.311,-.385,.047),fanlight)
      for(const i of [-.333,0,.333])rod(body.iron,0x878170,pane(i,-.414,.052),pane(i,.414,.052),i?.035:.017,5)
      for(const j of [-.414,.414])rod(body.iron,0xb0a591,pane(-.36,j,.053),pane(.36,j,.053),.041,5)
    }
    const cover=p(s*(half-.009),eave+.021,-.389)
    body.stone.tri(pearl,p(0,eave+.021,-l),cover,d)
    body.stone.quad(shadow,p(s*half,eave-.099,.008),p(s*u,eave+.084,.008),a,cover)
  }
  rod(body.iron,0x43403f,p(0,ridge,-length),p(0,ridge,-.291),.123,8)
  for(let n=.414;n<length-1.6;n+=.374){
    rod(trim.iron,0x544d46,p(0,ridge,-n),p(0,ridge,-n-.046),.142,8)
  }
}

function plinth({body,trim}:YardWork,f:Frame,l:number,r:number,y:number){
  body.stone.box(ash,f,(l+r)*.5,y*.5-.041,.012,r-l,y+.079,.157)
  quoins(trim.stone,f,l,r,-.057,y,Math.round(y/.44),.029)
  course(body.stone,sandstone,f,l,r,y,[[-.081,0],[-.081,.167],[-.014,.18],[.055,.052],[.066,-.011]])
}

function flank(work:YardWork,from:P,to:P,lights:Light[],entry?:Light){
  const {body}=work
  const f=along(from,to),w=dist(from,to)
  const windows=lights.map(v=>({...v,x:v.x*w}))
  pierce(body.get('render'),f,0,w,-.076,eave,entry?[...windows,entry]:windows,pearl)
  windows.forEach((v,i)=>light(work,f,v,Math.round(i+from[0]*2)))
  cornice(body,f,w,eave,lime,true)
  if(entry){
    plinth(work,f,0,entry.x-entry.w*.5,.92)
    plinth(work,f,entry.x+entry.w*.5,w,.92)
    doorLeaf(work,f,entry,.268)
    for(const s of sides)body.stone.box(sandstone,f,entry.x+s*(entry.w/2+.102),1.186,.066,.213,2.426,.152)
    body.stone.box(lime,f,entry.x,2.46,.096,entry.w+.594,.16,.263)
  }else plinth(work,f,0,w,.92)
}

function tall(x:number,y=1.063,w=1.392):Light{
  return {x,y,w,h:7.763-y,rise:.451}
}

function longWalls(work:YardWork){
  flank(work,point(nave,-arm),point(nave,west),[tall(.47),tall(.285),tall(.09,2.42)])
  for(const s of sides){
    if(s===-1){
      flank(work,point(-nave,west),point(-nave,-arm),[.215,.443,.659,.871].map(x=>tall(x,3.682)))
      flank(work,point(-nave,arm),point(-nave,east),[.281,.553,.817].map(x=>tall(x)))
    }else{
      flank(work,point(nave,east),point(nave,arm),[.212,.49,.754].map(x=>tall(x)))
    }
    const l=s===-1?north:nave,r=s===-1?-nave:south
    flank(work,point(r,-arm),point(l,-arm),[.173,.448,.722].map(x=>tall(x)))
    flank(work,point(l,arm),point(r,arm),s===-1?[.161,.45,.712].map(x=>tall(x)):[.314,.609,.868].map(x=>tall(x)),
      s===1?{x:1.403,y:.05,w:1.161,h:2.331}:undefined)
  }
}

function portal(work:YardWork,f:Frame,v:Light,carved:boolean){
  const {body,trim}=work
  const {w,y,h,rise=0}=v
  const crown=y+h,at=archFace(f,0,crown-rise,w/2,rise)
  doorLeaf(work,f,v,.489,carved?0x34261f:0x493428)
  arch(body.stone,sandstone,at,0,.287,-.045,.289,11)
  bead(trim.stone,cream,at,.019,.24,.046)
  bead(trim.stone,lime,at,.246,.24,.049)
  const m=crown-rise
  for(const s of sides){
    const x=s*(w/2+.169)
    body.stone.box(lime,f,x,crown*.5,.112,.343,crown,.277)
    body.stone.box(sandstone,f,x,.146,.167,.397,.318,.384)
    raised(body.stone,sandstone,f,x,m,.023,.47,.216,.342,.043)
    raised(trim.stone,cream,f,x,m+.099,.058,.517,.074,.343,.018)
    if(!carved)continue
    for(let i=0;i<5;i++){
      const t=.32+(m-.418)*(i+.5)/5
      raised(trim.stone,sandstone,f,x,t,.238,.322,(m-.452)/5,.067,.017)
      if(i%2===0)outline(trim.stone,cream,f,x,t,.311,.116,.058,.019)
      else for(const j of [-1,0,1])raised(trim.stone,cream,f,x+j*.089,t,.302,.044,.18,.035,.014)
    }
    raised(trim.stone,lime,f,x,(m+crown)*.5,.213,.294,crown-m-.114,.122,.034)
    for(const j of [-1,0,1])trim.stone.box(sandstone,f,x+j*.089,(m+crown)*.5,.334,.036,crown-m-.198,.029)
    for(const d of [crown-.171,crown+.217])raised(trim.stone,cream,f,x,d,.152,.422,.111,.252,.029)
    for(const angle of [1,2,3,4]){
      const a=PI*.5+angle*s*PI/11
      const stone=(i:number)=>at(a+.096*cos(i*PI/5),.136+.073*sin(i*PI/5),.274)
      for(let j=0;j<10;j++)rod(trim.stone,cream,stone(j),stone(j+1),.018,5)
    }
    // The jambs carry stepped pendants up to a projecting impost.
    raised(body.stone,sandstone,f,x,crown+.015,.018,.382,.387,.317,.029)
    raised(trim.stone,lime,f,x,crown+.016,.322,.265,.268,.067,.034)
    for(let i=0;i<3;i++)raised(trim.stone,cream,f,x+.091*(i-1),crown-.421,.331,.074,.334,.059,.022)
  }
  const hw=w*.5+.487
  body.stone.box(lime,f,0,crown+.449,.138,hw*2-.094,.471,.314)
  course(body.stone,cream,f,-hw,hw,crown+.699,[[-.169,.184],[-.132,.344],[-.09,.361],[-.074,.44],[.027,.466],[.042,-.018]])
  if(!carved)return
  raised(trim.stone,bronze,f,0,crown+.41,.302,w+.134,.249,.039,.023)
  const y0=crown+.756
  for(const s of sides){
    raised(trim.stone,shadow,f,s*1.037,crown+.41,.289,.294,.26,.049,.026)
    raised(trim.stone,lime,f,s*1.037,crown+.41,.331,.249,.223,.053,.035)
    const p=(a:number)=>{
      const r=.254-.227*a
      return f.pos(s*(1.101+sin(a*PI*2.57)*r),y0+.21+r*cos(a*PI*2.57),.336)
    }
    for(let i=0;i<22;i++)rod(trim.stone,cream,p(i/22),p((i+1)/22),.048,6)
    body.stone.box(sandstone,f,s*.817,y0+.203,.124,.659,.428,.302)
    rod(body.stone,lime,f.pos(s*.657,y0+.426,.217),f.pos(s*1.151,y0+.437,.217),.096)
    rod(trim.stone,cream,f.pos(s*.622,y0+.421,.334),p(0),.049)
    rod(body.stone,lime,f.pos(s*.18,y0+.897,.258),f.pos(s*.623,y0+.409,.258),.107)
    // Opposed curls grow out of the cartouche, as on the older north
    // entrance. The later recutting only informs the carved profile.
    for(const [x,y,r] of [[.143,.801,.175],[.514,.646,.144],[.638,.298,.137],[.732,.124,.095]]){
      const leaf=(j:number)=>{
        const a=j*PI*.168,radius=r*(1-.055*j)
        return f.pos(s*(x+radius*sin(a)),y0+y+radius*cos(a),.391+.023*sin(a))
      }
      const h=y0+y
      turnings(trim.stone,sandstone,f,s*x,.287,[[h-r*.9,0],[h-r*.53,.78*r],[h,r],[h+r*.54,.76*r],[h+r*.9,0]],8)
      for(let j=0;j<15;j++)rod(trim.stone,lime,leaf(j),leaf(j+1),.027,5)
    }
  }
  const y1=y0+.389
  const shield=archFace(f,0,y1,.554,.342)
  for(let i=0;i<24;i++){
    const a=PI*i/12,b=PI*(i+1)/12
    body.stone.tri(0x65594d,f.pos(0,y1,.467),shield(a,0,.467),shield(b,0,.467))
    body.stone.quad(sandstone,shield(a,0,.467),shield(b,0,.467),shield(b,.073,.124),shield(a,.073,.124))
  }
  outline(body.stone,cream,f,0,y1,.47,.552,.341,.043,28)
  turnings(body.stone,lime,f,0,.261,[[y1+.497,.151],[y1+.546,.169],[y1+.586,.079],
    [y1+.669,.129],[y1+.764,.137],[y1+.846,.107],[y1+.91,.049],[y1+.936,0]],12)
  sphere(trim.stone,cream,f,0,y1+.963,.261,.048)
  const seal=archFace(f,0,crown+.105,.107,.116)
  outline(trim.iron,gilding,f,0,crown+.105,.343,.11,.119,.014,18)
  for(let i=0;i<18;i++)trim.stone.tri(0x534a3f,f.pos(0,crown+.105,.335),seal(i*PI/9,0,.314),seal((i+1)*PI/9,0,.314))
}

function endFace(work:YardWork,dials:Dials,f:Frame,end:Parameters<typeof gable>[4],half:number,length:number,cross:number,roof:Batch){
  const {body}=work
  const old=end==='choir',side=end==='north'||end==='south'
  const head=side?8.278:eave
  const doorway=end==='north'?{x:0,y:.055,w:1.592,h:2.623,rise:.796}:end==='organ'?{x:0,y:.105,w:1.774,h:2.949,rise:.718}:undefined
  const windows:Light[]=end==='organ'?[
    ...sides.map(s=>({x:s*3.821,y:1.09,w:1.537,h:2.708})),
    ...[-1,0,1].map(s=>({x:s*3.821,y:5.151,w:1.433,h:2.38}))
  ]:[tall(-3.933),tall(0,side?3.558:3.294),tall(3.933)]
  pierce(body.get('render'),f,-half,half,-.071,head,doorway?[...windows,doorway]:windows,pearl)
  windows.forEach((v,i)=>{
    light(work,f,v,137+Math.round(f.x)+i,end==='organ'?'chapel':'church')
    if(end==='organ'){
      for(const s of sides)body.stone.box(lime,f,v.x+s*(v.w*.5+.117),v.y+v.h*.5,.069,.235,v.h+.077,.171)
      body.stone.box(lime,f,v.x,v.y+v.h+.125,.103,v.w+.614,.232,.248)
    }
  })
  if(old){
    body.stone.box(ash,f,0,-.284,.49,half*2,2.456,1.136)
    quoins(body.stone,f,-half,half,-1.481,2.389,5,.965)
    course(body.stone,sandstone,f,-half,half,.891,[[-.081,1.05],[-.046,1.13],[.066,1.141],[.113,.984],[.132,0]])
    // Iron anchors held the old forge's granite foot against the wash
    // of passing vessels. The low part of the central light was filled.
    for(const s of sides)for(const d of [1.731,5.854]){
      const x=s*d
      body.iron.box(bronze,f,x,.231,1.107,.097,1.035,.069)
      rod(body.iron,bronze,f.pos(x,.231,1.12),f.pos(x,.231,1.205),.108,8)
      raised(body.iron,0x554539,f,x,.231,1.168,.14,.124,.06,.021)
    }
    wall(body.stone,0xa9a496,f,-.698,.698,1,3.284,.026)
  }else if(doorway){
    for(const s of sides)plinth(work,f,s===1?doorway.w*.5+.302:-half,s===1?half:-doorway.w*.5-.302,.96)
    portal(work,f,doorway,end==='north')
  }else plinth(work,f,-half,half,.941)
  gable(work,dials,f,half,end)
  slopes(work,roof,f,length,half,cross)
}

function additions(work:YardWork){
  const {body}=work
  const {x,w}=porch
  const f=along(point(x,w),point(x,-w))
  const door={x:w,y:.056,w:1.52,h:2.63,rise:.721}
  const windows=[.844,4.876].map(x=>({x,y:.991,w:.804,h:1.589}))
  pierce(body.get('render'),f,0,2*w,-.037,3.581,[...windows,door],pearl)
  windows.forEach((v,i)=>light(work,f,v,442+i,'chapel'))
  portal(work,shifted(f,w,0),{...door,x:0},false)
  for(const s of sides){
    const side=along(point(s===1?south:x,s*w),point(s===1?x:south,s*w))
    wall(body.get('render'),pearl,side,0,x-south,-.084,3.594)
    cornice(body,side,x-south,3.568,lime)
  }
  cornice(body,f,2*w,3.554,lime)
  const p=f.pos
  const a=p(-.354,3.611,-2.066),b=p(-.354,3.611,.354),c=p(2*w+.354,3.611,.354),d=p(2*w+.354,3.611,-2.066)
  const l=p(1.321,4.602,-2.066),r=p(2*w-1.321,4.602,-2.066)
  const metal=body.get('sheet')
  metal.quad(copper,b,l,r,c,5.74,2.624)
  metal.tri(copper,a,l,b,[0,0],[1.76,1.19],[2.42,0])
  metal.tri(copper,c,r,d,[0,0],[1.76,1.19],[2.42,0])
  rod(body.iron,copper,l,b,.073)
  rod(body.iron,copper,r,c,.073)
  const tower=-9.703
  const core=-7.831
  turnings(body.stone,pearl,crossing,core,tower,[[0,1.392],[6.646,1.392],[6.777,1.524],[6.861,1.524]],8,PI/8)
  turnings(metal,0x56574c,crossing,core,tower,[[6.861,1.524],[7.879,.699],[8.354,0]],8,PI/8)
  const sac=sacristy
  const back=along(point(sac.x,sac.far),point(sac.x,west-.178))
  const front=along(point(-nave,sac.far),point(sac.x,sac.far))
  const side=along(point(sac.x,west-.178),point(-nave,west))
  const len=sac.far-west+.178
  wall(body.get('render'),pearl,front,0,3.48,-.088,3.31)
  wall(body.get('render'),pearl,side,0,3.488,-.088,3.31)
  const v={x:1.022,y:.09,w:1.148,h:2.281}
  const panes=[{x:2.883,y:1.022,w:1.004,h:1.869},{x:5.717,y:1.022,w:1.004,h:1.869}]
  pierce(body.get('render'),back,0,len,-.081,3.162,[v,...panes],pearl)
  doorLeaf(work,back,v,.279)
  panes.forEach((v,i)=>light(work,back,v,478+i,'chapel'))
  for(const h of [side,front])body.stone.tri(pearl,h.pos(0,3.312,0),h.pos(3.48,3.312,0),h.pos(h===front?0:3.48,4.211,0))
  cornice(body,back,len,3.152,lime)
  metal.quad(0x5e605e,back.pos(-.264,3.223,.281),back.pos(-.264,4.26,-3.546),back.pos(len+.304,4.26,-3.546),back.pos(len+.304,3.223,.281),len+.591,3.94)
  body.stone.box(ash,side,1.744,-.291,.548,3.54,2.39,1.149)
  quoins(body.stone,side,0,3.51,-1.468,2.363,5,1.029)
}

export function church(work:YardWork){
  const {dx,dz}=crossing
  const roof=new Batch()
  const dials=new Dials()
  longWalls(work)
  endFace(work,dials,frame(point(0,west),-dx,-dz),'choir',nave,-west,arm,roof)
  endFace(work,dials,frame(point(0,east),dx,dz),'organ',nave,east,arm,roof)
  endFace(work,dials,frame(point(north,0),dz,-dx),'north',arm,-north,nave,roof)
  endFace(work,dials,frame(point(south,0),-dz,dx),'south',arm,south,nave,roof)
  roof.mesh(work.body.group,glaze)
  dials.finish(work)
  inscription(work.trim.group)
  additions(work)
  lanterns(work)
}

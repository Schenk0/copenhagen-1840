import {type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {outline} from '../trinity/carving'
import {type Chapel,copper,cream,cutArch,deep,doric,gable,gilt,grille,limestone,pier,sandstone} from './craft'
import {bremen,mitre,mortar} from './frueStone'
import {axis,face,point,pos,stair,tau,tower} from './site'

const midpoint=stair*.5,main=6.399,top=5.354
const walk=40.059,roof=54.183

function clock(w:Chapel,f:Frame){
  const {body,trim}=w
  const at=f.pos
  const h=36.836,r=1.277
  const disk=(angle:number,t:number,n:number)=>at(-t*Math.sin(angle),h+t*Math.cos(angle),n)
  for(let i=0;i<36;i++){
    const a=i*tau/36,b=(i+1)*tau/36
    body.iron.tri(0x496b63,at(0,h,.067),disk(a,.738,.067),disk(b,.738,.067))
    body.iron.quad(0x2d3e3a,disk(a,.738,.067),disk(a,r,.067),disk(b,r,.067),disk(b,.738,.067))
  }
  outline(trim.iron,gilt,f,0,h,.089,.738,.738,.031,32)
  outline(body.iron,gilt,f,0,h,.088,r,r,.058,36)
  const digits=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']
  for(let i=0;i<12;i++){
    const a=i*tau/12
    const digit=digits[i]
    for(let k=0;k<digit.length;k++){
      const centre=a+(k-(digit.length-1)*.5)*.107
      const up=(e:number,y:number)=>disk(centre+e,y,.117)
      if(digit[k]==='I')rod(trim.iron,gilt,up(0,.789),up(0,1.178),.043,4)
      else for(const s of sides){
        const from=digit[k]==='X'?-.052*s:0
        rod(trim.iron,gilt,up(from,.789),up(s*.048,1.178),.032,4)
      }
    }
  }
  for(const [a,d] of [[.75*tau,1.101],[8.75*tau/12,.76]]){
    rod(body.iron,gilt,disk(a,-.187,.182),disk(a,d,.182),.04,7)
    body.iron.quad(gilt,disk(a,d+.023,.192),disk(a+.11,.791*d,.192),disk(a,.493*d,.192),disk(a-.11,.791*d,.192))
  }
}

function belfryLevel(w:Chapel,f:Frame){
  const {body,trim}=w
  const c=mortar
  const fill=body.get('render')
  const h=27.81,hole=1.273
  for(const s of sides){
    const x=s*1.617
    pier(fill,c,f,Math.min(s*main,s*1.968),Math.max(s*main,s*1.968),h,walk,-.765,1.54)
    pier(fill,c,f,Math.min(s*1.968,s*hole),Math.max(s*1.968,s*hole),31.922,walk,-.765,1.54)
    doric(w,f,x,-.093,h+.218,31.922,.33,0xcba989)
    trim.stone.post(bremen,f.point(x,-.093),h+.211,h+.486,.334,.334,16)
    body.stone.box(deep,f,x,31.923,-.301,.853,.206,1.509)
  }
  pier(fill,c,f,-1.968,1.968,h,h+.208,-.787,1.56)
  cutArch(fill,c,f,0,h+.197,hole,31.876,walk,0,-1.567)
  grille(trim.iron,f,0,28.514,-.079,hole*2,.904,11)
  mitre(body.stone,sandstone,f,-main,main,h,[[-.298,.422],[-.237,.546],[-.073,.571],[.116,.571],[.199,-.072]])
  clock(w,f)
  const edge=main+1.173
  mitre(body.stone,0xb38c79,f,-main,main,walk,[[-1.414,-.091],[-1.267,.192],[-1.132,.208],[-.99,.052],[-.431,.038],[-.433,1.153],[-.163,1.158],[-.05,1.274],[.131,1.274],[.154,-1.053]])
  const profile:P[]=[[-1.231,.173],[-1.168,.421],[-.997,.476],[-.862,.569],[-.779,.848],[-.649,.943],[-.575,1.021],[-.449,1.113]]
  for(let j=-4;j<=4;j++){
    const x=j*1.558
    // The promenade rests on carved brackets of reused Norwegian marble.
    course(trim.stone,limestone,f,x-.286,x+.286,walk,profile)
    for(const s of sides)for(let k=1;k<profile.length;k++){
      const at=(i:number,d=profile[i][1])=>f.pos(x+s*.286,walk+profile[i][0],d)
      trim.stone.quad(0xcbb393,at(k-1,.029),at(k-1),at(k),at(k,.029))
    }
    trim.stone.box(cream,f,x,walk-.477,.584,.703,.156,1.138)
  }
  grille(trim.iron,f,0,walk+.651,1.058,edge*2-.094,.966,51)
}

function watch(w:Chapel,f:Frame,front:boolean){
  const {body,trim}=w
  const b=body.get('render')
  const c=mortar,d=1.001
  pier(b,c,f,-top,-d,walk,49.12,-.66,1.339)
  pier(b,c,f,d,top,walk,49.12,-.66,1.339)
  pier(b,c,f,-d,d,43.939,49.12,-.669,1.375)
  body.wood.box(0x44332b,f,0,42.033,-.473,d*2,4.087,.122)
  for(const s of sides){
    body.stone.box(sandstone,f,1.144*s,42.241,.132,.299,4.183,.386)
    trim.stone.box(cream,f,1.274*s,44.175,.189,.381,.349,.517)
  }
  gable(body,f,0,44.221,.447,1.727,.57,limestone)
  if(front){
    let x=-top
    for(let i=-1;i<=1;i++){
      const m=i*2.886
      pier(b,c,f,x,m-.848,49.12,roof,-.804,1.607)
      for(let j=-2;j<=2;j++)trim.stone.post(limestone,f.point(m+j*.339,-.146),49.13,49.861,.054,.096,7)
      body.stone.box(cream,f,m,49.955,-.14,1.74,.139,.358)
      body.stone.box(deep,f,m,53.619,-.607,1.988,1.144,1.785)
      x=m+.848
    }
    pier(b,c,f,x,top,49.12,roof,-.754,1.508)
  }else pier(b,c,f,-top,top,49.12,roof,-.797,1.604)
  mitre(body.stone,0xa78170,f,-top,top,roof,[[-.842,.018],[-.616,.194],[-.415,.303],[-.403,.819],[-.146,.848],[-.067,.998],[.102,.988],[.171,-.051]])
  for(let j=-8;j<=8;j++)trim.stone.box(bremen,f,j*.673,roof-.55,.494,.351,.466,.601)
}

// The upper part of the old west arch became a glazed door. Recess it
// behind the heavy sandstone rail and cut a real opening through the wall.
function stairLight({body,trim}:Chapel){
  const front=face(midpoint-tower,0,0,1),p=front.pos
  const r=1.354,spring=23.132,foot=22.061
  const fill=body.get('render')
  for(const s of sides){
    pier(fill,mortar,front,Math.min(s*tower,s*r),Math.max(s*tower,s*r),17.433,27.88,-.405,.81)
    body.stone.box(deep,front,s*1.659,21.743,.227,.612,.513,.729)
    body.stone.box(cream,front,s*1.662,22.608,.023,.618,1.129,.417)
  }
  pier(fill,mortar,front,-r,r,17.433,foot,-.405,.81)
  cutArch(fill,mortar,front,0,foot,r,spring,27.88,0,-.81,20)
  const glass=body.get('crownGlass')
  body.wood.box(0x26211e,front,0,23.337,-.751,r*2,2.351,.121)
  const n=-.371
  const at=(j:number)=>p(r*Math.cos(j*Math.PI/20),spring+r*Math.sin(j*Math.PI/20),n)
  glass.quad(0xd0dae2,p(-r,foot,n),at(20),at(0),p(r,foot,n))
  for(let j=0;j<20;j++)glass.tri(0xd0dae2,p(0,spring,n),at(j),at(j+1))
  for(let i=-3;i<=3;i++){
    const x=i*r/4,hi=spring+Math.sqrt(r*r-x*x)
    trim.wood.box(0x745642,front,x,(foot+hi)/2,n+.059,i===0?.112:.051,hi-foot,.095)
  }
  for(const y of [0,.438,.876])trim.wood.box(0x745642,front,0,spring+y,n+.08,2*Math.sqrt(r*r-y*y),.061,.098)
  // In Hetsch's longitudinal section the heavy foot projects well
  // beyond the rail. The balusters sit within the arched reveal.
  body.stone.box(limestone,front,0,foot,.114,4.369,.257,1.131)
  body.stone.box(bremen,front,0,23.112,.014,4.182,.154,.506)
  for(let i=-4;i<=4;i++)trim.stone.post(sandstone,front.point(i*.288,.029),22.139,23.068,.114,.072,7)
}

export function belfry(w:Chapel){
  const {body,trim}=w
  const p=body.get('render')
  p.box(mortar,axis,midpoint+.405,22.657,0,tower*2-.81,10.447,tower*2)
  stairLight(w)
  const up=54.294
  for(const s of sides){
    for(const dir of [true,false]){
      const f=dir?face(midpoint-main*s,0,0,s):face(midpoint,main*s,s,0)
      belfryLevel(w,f)
      const g=dir?face(midpoint-top*s,0,0,s):face(midpoint,top*s,s,0)
      watch(w,g,dir)
      const t=top+1.063
      const a=g.pos(-t,up,1.064),b=g.pos(t,up,1.064),peak=pos(midpoint,56.67,0)
      body.get('sheet').tri(copper,a,b,peak,[0,0],[12.839,0],[6.419,6.758])
      rod(trim.iron,copper,a,peak,.055,7)
    }
  }
  const centre=point(midpoint,0)
  body.stone.box(deep,axis,midpoint,40.119,0,12.974,.107,12.974)
  body.stone.box(deep,axis,midpoint,49.073,0,10.593,.127,10.593)
  body.wood.box(0x302724,axis,midpoint,27.781,0,11.929,.156,11.929)
  body.iron.post(gilt,centre,56.383,60.361,.137,.107,12)
  body.iron.box(gilt,axis,midpoint,59.159,0,.199,.221,2.218)
}

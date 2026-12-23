import {type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {outline} from '../trinity/carving'
import {type Chapel,copper,cream,cutArch,deep,doric,gable,gilt,grille,limestone,pier,sandstone} from './craft'
import {axis,face,point,pos,stair,tau,tower,west} from './site'

const midpoint=stair*.5,main=6.399,top=5.354
const walk=40.059,roof=54.183

function clock(w:Chapel,f:Frame){
  const {body,trim}=w
  const at=f.pos
  const h=36.836,r=1.207
  const disk=(angle:number,t:number,n:number)=>at(-t*Math.sin(angle),h+t*Math.cos(angle),n)
  for(let i=0;i<36;i++)body.iron.tri(0x3e5b54,at(0,h,.067),disk(i*tau/36,r,.067),disk((i+1)*tau/36,r,.067))
  outline(body.iron,gilt,f,0,h,.088,r,r,.058,36)
  const digits=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']
  for(let i=0;i<12;i++){
    const a=i*tau/12
    const digit=digits[i]
    for(let k=0;k<digit.length;k++){
      const centre=a+(k-(digit.length-1)*.5)*.084
      const up=(e:number,y:number)=>disk(centre+e,y,.117)
      if(digit[k]==='I')rod(trim.iron,gilt,up(0,.761),up(0,1.103),.029,4)
      else for(const s of sides){
        const from=digit[k]==='X'?-.052*s:0
        rod(trim.iron,gilt,up(from,.761),up(s*.047,1.103),.022,4)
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
  const c=0xb48c79
  const fill=body.get('whitewash')
  const h=27.81,hole=1.273
  for(const s of sides){
    pier(fill,c,f,Math.min(s*main,s*hole),Math.max(s*main,s*hole),h,walk,-.765,1.54)
    doric(w,f,s*1.617,.128,h+.218,31.922,.33,0xbb957e)
  }
  pier(fill,c,f,-hole,hole,h,h+.208,-.787,1.56)
  cutArch(fill,c,f,0,h+.197,hole,31.876,walk,0,-1.567)
  grille(trim.iron,f,0,28.514,.067,hole*2,.904,11)
  course(body.stone,sandstone,f,-main-.067,main+.067,h,[[-.368,-.381],[-.293,.327],[-.113,.446],[.113,.443],[.199,-.072]])
  for(const s of sides)body.stone.box(deep,f,s*1.561,31.923,.087,.899,.206,.846)
  clock(w,f)
  const edge=main+1.173
  course(body.stone,0xb38c79,f,-edge,edge,walk,[[-1.222,.007],[-1.084,.224],[-.944,.237],[-.727,.046],[-.431,.038],[-.433,1.153],[-.163,1.158],[-.05,1.274],[.131,1.274],[.154,-1.053]])
  const profile:P[]=[[-.934,.186],[-.933,.513],[-.781,.844],[-.637,.857],[-.55,.932],[-.449,1.113]]
  for(let j=-4;j<=4;j++){
    const x=j*1.558
    course(trim.stone,limestone,f,x-.242,x+.242,walk,profile)
    trim.stone.box(sandstone,f,x,walk-.663,.426,.499,.499,.837)
    trim.stone.box(cream,f,x,walk-.477,.768,.656,.134,.582)
  }
  grille(trim.iron,f,0,walk+.651,1.058,edge*2-.094,.966,51)
}

function watch(w:Chapel,f:Frame,front:boolean){
  const {body,trim}=w
  const b=body.get('whitewash')
  const c=0xb99280,d=1.001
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
      body.stone.box(deep,f,m,53.151,.097,1.988,.232,.419)
      x=m+.848
    }
    pier(b,c,f,x,top,49.12,roof,-.754,1.508)
  }else pier(b,c,f,-top,top,49.12,roof,-.797,1.604)
  const edge=top+.916
  course(body.stone,0xa78170,f,-edge,edge,roof,[[-.842,.018],[-.616,.194],[-.415,.303],[-.403,.819],[-.146,.848],[-.067,.998],[.102,.988],[.171,-.051]])
  for(let j=-8;j<=8;j++)trim.stone.box(0xb6987e,f,j*.673,roof-.55,.397,.341,.243,.527)
}

export function belfry(w:Chapel){
  const {body,trim}=w
  const c=0xae816d
  const p=body.get('whitewash')
  p.box(c,axis,midpoint,22.657,0,tower*2,10.447,tower*2)
  p.box(c,axis,midpoint,18.091,0,tower*2+.387,1.181,tower*2+.564)
  body.stone.box(0x967c6c,axis,midpoint,18.662,0,tower*2+.563,.168,tower*2+.731)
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
  const front=face(midpoint-tower,0,0,1)
  const centre=point(midpoint,0)
  const arch=(j:number)=>front.pos(1.33*Math.cos(j*Math.PI/18),23.067+1.333*Math.sin(j*Math.PI/18),.057)
  for(let j=0;j<18;j++){
    body.wood.tri(0x342c28,front.pos(0,23.036,.057),arch(j),arch(j+1))
    rod(trim.stone,deep,arch(j),arch(j+1),.064)
  }
  body.stone.box(limestone,west,0,22.428,.236,4.362,.281,1.131)
  body.stone.box(deep,west,0,23.182,.372,4.49,.182,.791)
  for(let i=-7;i<=7;i++)trim.stone.post(sandstone,west.point(i*.279,.352),22.535,23.137,.085,.076,7)
  body.stone.box(deep,axis,midpoint,40.119,0,12.974,.107,12.974)
  body.stone.box(deep,axis,midpoint,49.073,0,10.593,.127,10.593)
  body.wood.box(0x302724,axis,midpoint,27.781,0,11.929,.156,11.929)
  body.iron.post(gilt,centre,56.383,60.361,.137,.107,12)
  body.iron.box(gilt,axis,midpoint,59.159,0,.199,.221,2.218)
}

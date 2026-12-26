import {Group,MathUtils} from 'three'
import {Batch,frame,type Frame,type P,random,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {level} from '../kastellet/banks'
import {project} from '../kastellet/buildings'
import {sides} from '../mason'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {metal,timber} from '../siding'
import {beam,ring} from '../timbers'
import {voldLevel} from '../vestervold/site'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {fascine,gabion} from './parapet'
import {curtains} from './site'

const {sin,cos,PI}=Math
const pitch=0x49392e,wood=0x84613e,ash=0xa58357,iron=0x342c28
const tones=[0x8c8173,0x897565,0x686460,0x827c6f,0x6a6661,0x948670,0x665c53]
type Ground=(p:P)=>number|undefined

// A partial skin of stones along the wet toe. Variation in the outline,
// strata and amount buried keeps these from reading as a masonry course.
function scree({body}:YardWork,f:Frame,x:number,n:number,l:number,ground:Ground,seed:number){
  const r=random(seed),b=body.stone
  for(let u=x;u<x+l;u+=.328+r()*.431){
    const v=n+.398*sin(u*1.683)+.47*r()
    const base=ground(f.point(u,v))
    if(base===undefined||base<.018||base>.97)continue
    const a=.183+.34*r(),d=.231+.337*r(),h=.143+.467*r(),spin=6.28*r()
    const ring=(j:number,t:number,y:number)=>{
      const angle=spin+2*PI*j/6
      return f.pos(u+cos(angle)*a*t,base+y*h,v+sin(angle)*d*t)
    }
    const foot:V[]=[],side:V[]=[],head:V[]=[]
    for(let i=0;i<6;i++){
      const radius=.83+.41*r()
      foot.push(ring(i,.836*radius,-.813))
      side.push(ring(i,radius,.41*r()))
      head.push(ring(i,.592*radius,.464+.32*r()))
    }
    const c=tones[Math.floor(tones.length*r())],top=f.pos(u+.12*a,base+.706*h,v-.11*d)
    for(let i=0;i<6;i++){
      const j=(i+1)%6
      b.quad(c,foot[i],side[i],side[j],foot[j])
      b.quad(c,side[i],head[i],head[j],side[j])
      b.tri(c,head[i],top,head[j])
    }
  }
}

function hurdles({body,trim}:YardWork,f:Frame,x:number,n:number,length:number,ground:Ground){
  const count=Math.ceil(length/.613)
  const point=(i:number,j:number)=>{
    const u=x+i*length/count
    const v=n+.116*cos(i*.915)
    const y=ground(f.point(u,v))??0
    return f.pos(u,y+.063+j*.079,v+.13+.064*cos((i+j)*PI))
  }
  for(let i=0;i<=count;i++){
    const u=x+i*length/count,v=n+.116*cos(i*.915)
    const y=ground(f.point(u,v))
    if(y===undefined)continue
    const height=y+.677+.075*cos(3.784*i)
    rod(body.wood,i%3?wood:pitch,f.pos(u,y-.153,v),f.pos(u,height,v+.217),.06,5)
    body.wood.post(ash,f.point(u,v+.217),height-.042,height+.018,.063,.056,6)
    if(!i)continue
    for(let j=0;j<7;j++){
      const a=point(i-1,j),b=point(i,j)
      const board=j%2?trim.wood:body.wood
      board.quad(j%3?0x72583d:0x897051,[a[0],a[1]-.068,a[2]],a,b,[b[0],b[1]-.068,b[2]])
    }
  }
  prop(rectangle(f,x+length/2,n+.091,length,.257))
}

function ladder(w:YardWork,f:Frame,x:number,start:number,end:number,ground:Ground){
  const y=(n:number)=>(ground(f.point(x,n))??0)+.183
  const top=y(start),foot=y(end)
  for(const s of sides)beam(w.body.wood,wood,f.pos(x+s*.413,top,start),f.pos(x+s*.413,foot,end),.102,.138,0)
  const steps=Math.ceil(Math.hypot(end-start,top-foot)/.362)
  for(let j=1;j<steps;j++){
    const n=start+(end-start)*j/steps
    w.body.wood.box(j%3?ash:wood,f,x,top+(foot-top)*j/steps+.033,n,.903,.061,.137)
  }
}

export function shoals(parent:Group){
  for(const [i,x,l]of [
    [0,4,43],[1,8,24],[2,2,34],[2,53,22],[3,7,17],[4,23,48],[5,18,42],[6,9,23],[9,9,26],[10,25,53],
    [11,3,33],[12,16,30],[12,55,34],[13,9,19],[14,26,38],[15,26,32],[16,8,25],
    [18,13,22],[19,12,42],[20,42,37],[21,5,21],[22,9,42],[23,1,39],[24,3,41]
  ]){
    const f=curtains[i].f
    project(parent,'Sten ved Graven',f.point(x+l/2,15),w=>{
      scree(w,f,x,15.528,l,level,1+31*i+x)
      if(i===2||i===23){
        const u=i===2?11.466:28.649
        hurdles(w,f,u-4,10.634,6.52,level)
        hurdles(w,f,u+1.732,13.775,6.532,level)
        ladder(w,f,u+.83,9.362,16.18,level)
        for(let j=0;j<3;j++)fascine(w,f,u-1.942,6.871+(j===2?.33:0),6.835+j*.39-(j===2?.611:0),3.893,i+j)
        onDuty(f.point(u-.641,9.223),f.point(u+.216,10.517),3,'stoop')
        onDuty(f.point(u-1.736,8.243),f.point(u-.641,9.222),12,'watch')
      }else if([0,4,10,14,16,19,22].includes(i)){
        hurdles(w,f,x+l*.216,13.791,6.476+.753*(i%6),level)
      }
    },143)
  }
}

// A temporary inclined way for hauling roundwood out of the ditch.
// It sits entirely above the waterline and leaves the crest open.
const track=frame([-500.842,370.868],-1,0)
const slope=.759
const high=(n:number)=>7.117-slope*n
const tilt=Math.atan(slope)
function supports(w:YardWork){
  const {body,trim}=w,p=track.pos
  for(const s of sides){
    const x=s*.703
    beam(body.wood,pitch,p(x,high(.47),.47),p(x,high(8.393),8.393),.226,.236)
    beam(trim.iron,iron,p(x,high(.47)+.143,.47),p(x,high(8.393)+.143,8.393),.127,.032,.006)
    for(const n of [.865,2.822,4.817,6.821,8.282]){
      const foot=(voldLevel(track.point(x,n))??0)-.163
      body.wood.box(wood,track,x,(high(n)+foot)/2,n,.225,high(n)-foot,.232)
    }
    const post=1.458*s
    body.wood.box(wood,track,post,7.559,-.283,.276,1.963,.297)
    body.iron.box(iron,track,post,8.384,-.283,.303,.121,.318)
    beam(body.wood,wood,p(post,6.623,-2.047),p(post,8.08,-.32),.143,.188)
    beam(body.wood,pitch,p(post,6.334,.848),p(post,8.133,-.291),.174,.162)
    body.wood.box(pitch,track,post,6.749,-.816,.39,.188,2.734)
    prop(rectangle(track,post,-.687,.318,2.688))
  }
  for(const n of [.865,2.822,4.817,6.821,8.282]){
    body.wood.box(wood,track,0,high(n)-.146,n,2.086,.16,.149)
    for(const s of sides)trim.iron.box(iron,track,s*.938,high(n)-.042,n,.039,.037,.039)
  }
  prop(rectangle(track,0,3.994,2.131,8.529))
  body.iron.box(iron,track,0,7.949,-.281,4.097,.099,.098)
  for(const [x,n]of [[3.925,-1.944],[4.863,-1.783],[5.892,-1.719]]){
    gabion(w,track,x,6.786,n,Math.round(x),false)
  }
  for(let i=0;i<3;i++)fascine(w,track,-6.377,6.987+(i===2?.328:0),-1.723+(i===1?.4:i===2?.2:0),4.271,101+i)
  onDuty(track.point(2.554,-1.083),track.point(1.622,-.538),3,'tend')
  onDuty(track.point(3.114,-1.942),track.point(2.022,-.518),8,'talk')
  onDuty(track.point(-2.613,-1.322),track.point(-1.659,.701),13,'watch')
  onDuty(track.point(-5.889,-2.426),track.point(-6.172,-1.761),3,'stoop')
  scree(w,track,-10.387,8.185,28.093,voldLevel,834)
  scree(w,track,22.386,7.429,29.178,voldLevel,842)
  hurdles(w,track,-11.052,5.932,8.014,voldLevel)
  hurdles(w,track,4.827,3.342,12.436,voldLevel)
  hurdles(w,track,21.027,6.164,16.281,voldLevel)
  ladder(w,track,2.723,1.175,8.35,voldLevel)
  ladder(w,track,-3.93,1.384,5.388,voldLevel)
}

type Drive=(clock:number)=>void
let move:Drive|undefined
export function inclinedWay(parent:Group){
  project(parent,'Slæbested ved Vestervold',[track.x,track.z],supports,218)
  const machine=new Group()
  machine.name='Tømmerslæden'
  machine.userData.moving=true
  parent.add(machine)
  const sled=new Group(),roller=new Group()
  machine.add(sled,roller)
  const f=frame([0,0],-1,0),p=f.pos
  const woodwork=new Batch(),drum=new Batch(),wire=new Batch(),cable=new Batch()
  const disk=frame([0,0],0,1)
  for(const s of sides){
    woodwork.box(pitch,f,s*.692,.011,0,.183,.171,2.37)
    for(const n of [-.947,.947]){
      woodwork.box(wood,f,s*.921,.495,n,.144,1.063,.149)
    }
    const spoke=(a:number,r:number)=>p(s*1.78,r*cos(a),r*sin(a))
    for(let i=0;i<8;i++){
      const a=i*PI/4
      rod(drum,wood,spoke(a,.112),spoke(a,.734),.049,6)
    }
    ring(drum,pitch,disk,0,0,s*1.78,.653,.062,0,16)
    ring(wire,iron,disk,0,0,s*1.78,.719,.022,0,16)
    rod(drum,wood,p(s*1.763,0,0),p(s*1.88,0,0),.166,12)
    rod(drum,wood,p(s*.931,0,0),p(s*1.008,0,0),.422,16)
  }
  for(const s of sides)woodwork.box(wood,f,0,.158,s*.947,1.982,.177,.172)
  for(let j=0;j<7;j++){
    const x=(j-3)*.258
    woodwork.box(j%2?wood:0x754f37,f,x,.264,0,.252,.07,2.004)
  }
  for(let k=0;k<3;k++){
    const z=k===2?0:k?.249:-.249,y=k===2?.793:.491
    for(let i=0;i<7;i++){
      const a=i*2*PI/7
      rod(woodwork,i%3?wood:pitch,p(-1.215,y+.081*cos(a),z+.083*sin(a)),p(1.103,y+.081*cos(a),z+.083*sin(a)),.067)
    }
    for(const s of sides)ring(woodwork,ash,disk,z,y,s*.728,.148,.027,0,12)
  }
  rod(drum,wood,p(-1.179,0,0),p(1.179,0,0),.246,16)
  for(let j=-13;j<=13;j++)ring(drum,ash,disk,0,0,j*.063,.25,.033,0,12)
  woodwork.mesh(sled,timber)
  drum.mesh(roller,timber)
  wire.mesh(roller,metal)
  roller.position.set(...track.pos(0,7.949,-.281))
  sled.rotation.x=tilt
  rod(cable,ash,p(0,0,0),p(0,0,1),.033)
  const cord=cable.mesh(machine,timber)!
  cord.position.set(...track.pos(0,7.886,-.045))
  move=(clock:number)=>{
    const t=(clock+5.733)%37.683
    const a=MathUtils.smoothstep(t,3.6,18.33)-MathUtils.smoothstep(t,24.237,34.839)
    const n=7.051-5.612*a
    sled.position.set(...track.pos(0,high(n)+.318,n))
    roller.rotation.x=a*5.612/cos(tilt)/.279
    const span=n-.916,drop=7.886-(high(n)+.318+.233*cos(tilt)+1.2*sin(tilt))
    cord.rotation.x=Math.atan2(drop,span)
    cord.scale.z=Math.hypot(drop,span)
  }
  move(0)
}

export function haulage([x,z]:P,clock:number){
  if((x-track.x)**2+(z-track.z)**2<211*211)move?.(clock)
}

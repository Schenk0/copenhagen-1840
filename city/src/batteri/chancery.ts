import type {Wing} from '../courts'
import {type Frame} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {at} from '../orlog/site'
import {dormer} from '../pitched'
import {mould,outline,sphere} from '../trinity/carving'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {council,facade,length,lerche,link,palazzo,porch,rear,red,storm} from './site'

const slate=0x535151,brick=0x9a4936,stone=0xb6a48b,cream=0xdec8a6
const pale=0xe6d5bd,brown=0x4e3e32
const entry={spring:3.379,rise:1.04,colour:0x4c4840}
const high=13.661

// In Thurah's elevation the relief occupies seven bays. The curve is
// a segment of a circle, with tile and flashing behind its upper edge.
function pediment(w:YardWork,f:Frame,span:number){
  const half=span/2,h=6.446
  const r=(half*half+h*h)/(2*h)
  const angle=Math.asin(half/r)
  const curve=(u:number,d:number,n:number)=>f.pos((r+d)*Math.sin(angle*u),high+h-r+(r+d)*Math.cos(angle*u),n)
  const b=w.body,t=w.trim
  for(let i=0;i<34;i++){
    const a=2*i/34-1,c=a+2/34
    const l=curve(a,0,.136),m=curve(c,0,.136)
    const z=curve(a,0,-6.331),q=curve(c,0,-6.331)
    b.get('red').quad(brick,[l[0],high-.094,l[2]],l,m,[m[0],high-.094,m[2]],.422,2.7)
    b.roof.quad(slate,l,z,q,m,.451,3.349)
    b.get('red').tri(brick,z,f.pos(0,high+.11,-6.331),q)
  }
  mould(b.stone,stone,curve,[[0,.087],[0,.307],[.138,.356],[.26,.396],[.29,.551],[.42,.563],[.472,-.079]],34)
  mould(t.stone,pale,curve,[[-.024,.097],[-.021,.336],[.041,.349],[.078,.331]],34)
  course(b.stone,stone,f,-half-.551,half+.551,high,[[.114,.035],[.115,.468],[.016,.583],[-.147,.581],[-.206,.209],[-.214,.112]])
  const p=(u:number,y:number,n:number)=>f.pos(u,high+y,n),carve=dress(f)
  for(const s of sides){
    // Folded stone standards. Each pole rises out of the central trophy.
    for(let i=0;i<6;i++){
      const tilt=(.279+i*.185)*s
      const ray=(r:number,d:number,n:number)=>p(s*1.287+r*Math.sin(tilt)+d*Math.cos(tilt),
        1.064+r*Math.cos(tilt)-d*Math.sin(tilt),n)
      const reach=[4.33,4.521,4.736,4.691,5.237,5.857][i]
      const n=.252+.031*i
      rod(b.stone,i%2?stone:cream,ray(0,0,n),ray(reach,0,n),.094,7)
      sphere(t.stone,cream,f,s*1.287+reach*Math.sin(tilt),high+1.064+reach*Math.cos(tilt),n,.158)
      if(i%2===0)continue
      for(let j=0;j<9;j++){
        const fold=(u:number,v:number)=>ray(reach-.428-v*(1.834+.201*Math.sin(u*4)),
          u*s*.846,n+.171+.119*Math.sin(14*u+1.5*v))
        const l=j/9,k=(j+1)/9
        b.stone.quad(i===1?pale:stone,fold(l,0),fold(k,0),fold(k,1),fold(l,1))
      }
    }
    const shaft=p(3.229*s,.952,.476),mouth=p(6.007*s,2.671,.506)
    if(s>0){
      rod(b.stone,stone,shaft,mouth,.298,11)
      rod(b.stone,cream,p(5.832,2.566,.508),mouth,.399,11)
      outline(b.stone,cream,f,3.899,high+.993,.666,.766,.741,.114,15)
      for(let j=0;j<6;j++){
        const a=Math.PI*j/6
        rod(t.stone,stone,p(3.899+.732*Math.cos(a),.993+.698*Math.sin(a),.657),
          p(3.899-.732*Math.cos(a),.993-.698*Math.sin(a),.657),.077)
      }
    }else{
      rod(b.stone,cream,shaft,mouth,.109,8)
      rod(b.stone,stone,p(-5.258,3.081,.517),p(-6.172,1.871,.517),.118)
      outline(t.stone,pale,f,-6.194,high+2.768,.524,.245,.238,.091)
      for(const d of sides)rod(t.stone,pale,shaft,p(-3.85+.568*d,1.396+1.023*d,.57),.107)
    }
    carve('festoon',s*3.23,high+.389,.324,0,[.995,1.339,.814],0,.187*s,0xeee1cb)
    carve('shellKey',s*2.091,high+1.13,.345,0,[1.343,1.352,1.151],0,-s*1.201,0xbfb099)
    for(let j=0;j<6;j++)sphere(t.stone,j%2?stone:cream,f,s*(5.193+.421*j),high+.426+.32*Math.sin(.63*j),.41,.349)
  }
  raised(b.stone,cream,f,0,high+2.022,.215,2.398,2.421,.36,.113)
  b.stone.tri(cream,p(-1.178,.937,.57),p(1.178,.937,.57),p(0,.219,.659))
  b.stone.box(pale,f,0,high+1.999,.654,.208,2.466,.144)
  b.stone.box(pale,f,0,high+2.021,.648,2.511,.226,.173)
  for(let j=0;j<3;j++)for(const s of sides)for(const d of sides){
    const y=2.042+d*.669+(j-1)*.233
    sphere(t.stone,stone,f,.642*s,high+y,.613,.132)
  }
  carve('giltCrown',0,high+3.156,.447,0,[1.46,1.022,.879],0,0,0xe5d5b9)
  carve('carvingKing',0,high+4.164,.341,0,[1.018,1.014,.613],0,0,0xfffcf6)
}

// The principal floor alternates triangular and curved window heads.
function caps(w:YardWork,f:Frame,span:number,bays:number,level:number){
  for(let i=0;i<bays;i++){
    const middle=(i+.5)*span/bays
    const half=Math.min(span/bays*.39,1.02)
    const curve=(u:number,d:number,n:number)=>f.pos(middle+u*(half+d),level+d+.356*(1-(i%2?u*u:Math.abs(u))),n)
    for(const s of sides)w.body.stone.tri(stone,curve(0,0,.021),curve(s,0,.021),f.pos(middle,level,.021))
    mould(w.body.stone,stone,curve,[[0,0],[0,.236],[.094,.25],[.163,.353],[.218,.355],[.218,0]],i%2?8:2)
    w.body.stone.box(stone,f,middle,level-.052,.123,half*2,.124,.301)
    w.trim.stone.box(cream,f,middle,level-.006,.198,half*2+.097,.046,.276)
  }
}

function threshold(w:YardWork,h:Wing,base:number,crown:boolean){
  if(!h.gate)return
  const [x,,wide]=h.gate
  const f=facade(h)
  const a=wide*.5+.449,stonework=w.body.stone
  for(const s of sides){
    const u=x+s*a
    if(!crown)continue
    for(let j=0;j<10;j++)raised(stonework,j%2?stone:0xc2b39e,f,u,.246+j*.477,.011,.429,.466,.329,.037)
    stonework.box(cream,f,u,4.816,.19,.648,.211,.452)
    rod(stonework,stone,f.pos(u+s*.303,4.973,.281),f.pos(x+s*.718,5.494,.281),.178,5)
  }
  course(stonework,stone,f,x-a-.206,x+a+.206,base,[[-.164,.012],[-.146,.21],[-.123,.362],[.094,.414],[.121,.031]])
  const ornament=dress(f)
  if(crown){
    ornament('giltCrown',x,base+.051,.302,0,.911)
    ornament('festoon',x,base-.142,.21,0,[.712,.868,.91])
  }else ornament('shellKey',x,base-.605,.16,0,.798)
}

export function chancery(w:YardWork){
  const street:Exterior={
    family:'red',colour:brick,wood:brown,cap:stone,sash:0xeee4cc,bays:23,
    rows:[[2.268,4.997],[7.064,9.738],[11.317,12.715]],cellar:true,surrounds:true
  }
  const court={...street,surrounds:false,cellar:false,colour:0x98533d}
  buildWing(w,red,{front:street,back:{...court,bays:21},otherEnd:{...street,bays:4},entry,
    roof:{tile:slate,high,rise:9.381,hip:.711,stacks:[.013,.253,.5,.75,.98]}},1716)
  buildWing(w,porch,{front:{...street,bays:7},back:{...court,bays:8},entry,
    roof:{tile:slate,high,rise:8.221,hip:.171,stacks:[.29]}},1721)
  buildWing(w,council,{front:{...court,bays:8},back:{...court,bays:10,door:[1]},end:{...court,bays:3},
    roof:{high:12.97,tile:slate,rise:5.483,stacks:[.119,.913],hip:.091}},1746)

  for(const [h,bays]of [[red,23],[porch,7]] as const){
    const f=facade(h),span=length(h)
    caps(w,f,span,bays,10.03)
    course(w.body.stone,stone,f,0,span,6.812,[[-.194,.021],[-.144,.119],[-.008,.202],[.042,.206],[.075,-.021]])
    for(let i=0;i<bays;i++){
      const x=(i+.5)*span/bays
      if(Math.abs(x-h.gate![0])<2)continue
      w.body.stone.box(stone,f,x,5.113,.069,1.804,.171,.261)
    }
    threshold(w,h,4.778,h===porch)
  }
  const f=facade(red),span=length(red)
  for(const s of sides){
    for(const i of [5,8])dormer(w.body,f,span*.5+s*(i+.034)*span/23,high,-.558,46+i,true,slate)
    for(const i of [6,8])dormer(w.body,f,span*.5+s*i*span/23,high+2.972,-2.712,48+i,true,slate)
    const x=span*.5+s*span*3.517/23
    w.body.stone.box(stone,f,x,7.665,.079,.153,11.413,.141)
    for(let j=0;j<20;j++)w.trim.stone.box(stone,f,x,2.089+j*.564,.081,.235,.55,.211)
  }
  pediment(w,at(f,span*.5,0),7.047*span/23)
}

// Harsdorff's link did not acquire its upper storey until 1850.
export function offices(w:YardWork){
  const old:Exterior={family:'render',colour:0xd9c69e,wood:0x4e5747,sash:0xeee7d6,
    bays:12,rows:[[2.002,4.541],[6.615,9.407],[11.066,12.523]],surrounds:true,cellar:true}
  buildWing(w,link,{front:{...old,bays:5,rows:old.rows.slice(0,2)},back:{...old,bays:4,rows:old.rows.slice(0,2)},
    roof:{high:10.684,tile:0x855446,rise:5.623,hip:.083}},1783)
  buildWing(w,storm,{front:{...old,colour:0xb97961},back:{...old,colour:0xc7ab83},entry,
    roof:{high:13.373,rise:6.924,tile:slate,hip:.054,stacks:[.068,.43,.814],dormers:[6.14,15.42,24.145]}},1696)
  threshold(w,storm,4.716,false)
  const palace={...old,bays:25,colour:0xbb7b6a}
  const roof={high:13.339,rise:6.284,tile:0x6a5450,hip:.117,stacks:[.063,.298,.714,.93]}
  buildWing(w,lerche,{front:palace,back:{...palace,colour:0xccad88,rows:old.rows.slice(0,2),cellar:false,surrounds:false},entry,roof},1744)
  const a=length(lerche),f=facade(lerche),bay=a/25
  const plaster=w.body.get('render')
  for(const s of sides){
    for(const i of [2.5,8.5,12.34]){
      const x=a*.5+bay*i*s
      plaster.box(cream,f,x,6.719,.091,.579,13.245,.264)
      for(const y of [1.73,6.032,12.719])w.body.stone.box(pale,f,x,y,.177,.837,.289,.376)
    }
    if(s===1)for(const y of [5.66,10.037]){
      course(plaster,cream,f,0,a,y,[[-.123,.013],[-.061,.193],[.056,.226],[.105,.001]])
    }
    for(const i of [4,9])dormer(w.body,f,a*.5+i*bay*s,13.343,-.692,99+i,true,slate)
    dress(f)('festoon',a*.5+bay*1.51*s,5.381,.188,0,[.832,1.051,.657])
  }
  threshold(w,lerche,4.926,true)
  for(const [i,h] of [...rear,...palazzo].entries()){
    const low=i===4||i===6
    const bays=Math.round(length(h)/3.638)
    const back:Exterior={family:i%2?'render':'straw',colour:[0xcaa971,0xd5c19d,0xc0ad89,0xe1c9a6,0xc28055,0xd7b592,0xb49b77][i],
      bays,rows:low?[[1.136,3.207]]:[[1.095,3.506],[4.779,7.133]],door:[1,bays-2],
      sash:i%2?0x4e605a:0xb6ac91,shutter:[0,2,bays-3]}
    buildWing(w,h,{front:back,back:{...back,door:[0]},entry:{spring:2.547,rise:.697,colour:i%2?0x4a5140:0x654130},
      end:{...back,bays:2,door:[]},otherEnd:{...back,bays:2,door:[]},
      roof:{high:low?4.183:8.294,rise:4.109,tile:i%2?0xa65538:0x8e4734,hip:.225,stacks:[.113,.844]}},1691+i*64)
  }
}

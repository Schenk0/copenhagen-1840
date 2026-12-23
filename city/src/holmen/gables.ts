import {type Batch, type Frame} from '../geometry'
import {archFace, bead, shifted, sides, wall} from '../mason'
import {course, raised, rod} from '../moulding'
import {sphere, turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import type {Dials} from './clock'
import {ash, bronze, cream, gilding, lime, type Light, light, pearl, pierce, reveal, sandstone} from './stonework'

const {PI, sin, cos}=Math
export const eave=8.91, ridge=17.78

// Scrolling raised copings stand clear of the roof. Each quadrant is a
// separate solid with the rail continuing around a pair of rolled ends.
function scroll({body,trim}:YardWork,f:Frame,s:number,outer:number,inner:number,y:number,height:number){
  const b=body.stone
  const p=(a:number,n:number,lift=0)=>f.pos(s*(outer-(outer-inner)*sin(a)),y+height*(1-cos(a))+lift,n)
  for(let i=0;i<12;i++){
    const a=PI*i/24,d=PI*(i+1)/24
    const l=p(a,0),r=p(d,0)
    const m=f.pos(s*inner,l[1],0),v=f.pos(s*inner,r[1],0)
    b.tri(pearl,l,m,r)
    if(i<11)b.tri(pearl,r,m,v)
    b.quad(lime,p(a,-.516),p(a,.101),p(d,.101),p(d,-.516))
    b.quad(sandstone,p(a,.101),p(a,.101,.136),p(d,.101,.136),p(d,.101))
    b.quad(cream,p(a,.101,.136),p(a,-.516,.136),p(d,-.516,.136),p(d,.101,.136))
    rod(trim.stone,cream,p(a,.116,.116),p(d,.116,.116),.059)
  }
  for(const end of [0,1]){
    const x=(end?inner:outer)+.024,h=y+height*end+.164
    rod(b,sandstone,f.pos(s*x,h,-.5),f.pos(s*x,h,.165),.177,10)
    const at=(i:number)=>{
      const r=.041+.133*i/15,a=PI*(1.42-2.06*i/15)
      return f.pos(s*(x+r*cos(a)),h+r*sin(a),.18)
    }
    for(let i=0;i<15;i++)rod(trim.stone,cream,at(i),at(i+1),.027,5)
  }
}

function pilaster({body,trim}:YardWork,f:Frame,x:number,low:number,high:number,fluted:boolean){
  const w=fluted?.301:.359
  body.stone.box(lime,f,x,(low+high)*.5,.073,w,high-low,.201)
  for(const y of [low,high-.199]){
    raised(body.stone,sandstone,f,x,y+.094,0,w+.124,.223,.259,.029)
    trim.stone.box(cream,f,x,y+.168,.123,w+.169,.067,.323)
  }
  if(fluted)for(const d of [-.078,0,.078]){
    trim.stone.box(0xb4a68f,f,x+d,(low+high)*.5,.174,.031,high-low-.462,.013)
  }
}

function belt(b:Batch,f:Frame,l:number,r:number,y:number){
  b.box(lime,f,(l+r)*.5,y-.213,.063,r-l,.383,.169)
  course(b,cream,f,l-.03,r+.03,y,[
    [-.461,-.01],[-.446,.122],[-.405,.193],[-.362,.194],[-.348,.127],[-.183,.156],
    [-.139,.229],[-.095,.256],[-.087,.347],[.026,.357],[.036,-.465]
  ])
}

function crest(work:YardWork,f:Frame,y:number,hw:number,round:boolean,high:boolean){
  const {body,trim}=work
  belt(body.stone,f,-hw-.244,hw+.244,y)
  const rise=round?1.87:high?1.212:1.482
  const b=body.stone
  if(round){
    const at=archFace(f,0,y,hw,rise)
    for(let i=0;i<24;i++)b.tri(pearl,f.pos(0,y,-.021),at(PI*i/24,0,-.021),at(PI*(i+1)/24,0,-.021))
    bead(b,lime,at,-.044,-.035,.175)
    bead(trim.stone,cream,at,.057,.118,.074)
    bead(trim.stone,sandstone,at,-.083,.076,.057)
    turnings(b,lime,f,0,-.119,[[y+rise,.23],[y+rise+.209,.241],[y+rise+.282,.181],[y+rise+1.052,0]],4,PI*.25)
  }else{
    const p=f.pos
    b.tri(pearl,p(-hw,y,0),p(0,y+rise,0),p(hw,y,0))
    for(const s of sides){
      const slope=(d:number,t:number,n:number)=>p(hw*s*d,y+(1-d)*rise+t,n)
      b.quad(lime,slope(0,0,.16),slope(1,0,.16),slope(1,.224,.16),slope(0,.224,.16))
      b.quad(cream,slope(0,.224,.16),slope(1,.224,.16),slope(1,.224,-.479),slope(0,.224,-.479))
      rod(trim.stone,ash,slope(0,.04,.16),slope(1,.04,.16),.026)
      rod(trim.stone,cream,slope(0,.208,.16),slope(1,.208,.16),.055)
      sphere(b,lime,f,s*(hw+.066),y+.289,-.015,.145)
    }
    sphere(b,lime,f,0,y+rise+.376,-.093,.261)
  }
  if(high){
    const h=y+rise+.44
    body.iron.post(bronze,f.point(0,-.104),h,h+1.571,.036)
    rod(body.iron,bronze,f.pos(-.901,h+.719,-.104),f.pos(.847,h+.719,-.104),.037)
    sphere(body.iron,gilding,f,0,h+1.575,-.104,.103)
    body.iron.tri(gilding,f.pos(-.994,h+.73,-.104),f.pos(-.641,h+.893,-.104),f.pos(-.641,h+.567,-.104))
  }
}

type End='choir'|'north'|'south'|'organ'
export function gable(work:YardWork,dials:Dials,f:Frame,half:number,end:End){
  const {body,trim}=work
  const old=end==='choir', round=end==='north'||end==='south'
  const lower=old?4.975:4.832,upper=old?2.894:2.102
  const band=old?13.829:13.173,top=old?17.834:16.559
  const y=round?8.278:old?9.056:9.171
  const lights:Light[]=old?[
    {x:0,y,w:1.465,h:3.774,rise:.416},
    ...sides.map(s=>({x:s*3.86,y:11.233,w:.847,h:1.746,rise:.421})),
  ]:[-1,0,1].map(s=>({x:s*3.933,y,w:1.392,h:12.351-y,rise:.424}))
  const extended=round?lights:[]
  const bottom=round?y:eave
  pierce(body.get('render'),f,-lower,lower,bottom,band,lights)
  for(const s of sides){
    const side=shifted(f,s*lower,0)
    const h=(band-.23-eave)*.5,w=(half-lower)*.473
    if(round)wall(body.get('render'),pearl,side,Math.min(0,s*(half-lower)),Math.max(0,s*(half-lower)),y,eave+.072)
    wall(body.get('render'),pearl,f,Math.min(s*lower,s*(lower+w)),Math.max(s*lower,s*(lower+w)),eave,eave+h+.064)
    scroll(work,f,s,half,lower+w,eave+.06,h)
    scroll(work,f,s,lower+w,lower,eave+h+.06,h)
    scroll(work,f,s,lower-.167,upper,band+.067,top-band-.611)
  }
  let x=-half
  for(const v of [...extended,{x:half,w:0}]){
    belt(body.stone,f,x,v.x-v.w/2,eave)
    x=v.x+v.w/2
  }
  belt(body.stone,f,-lower-.153,lower+.153,band)
  wall(body.get('render'),pearl,f,-upper,upper,band,top)
  for(const s of sides){
    const u=old?2.869:1.917
    for(const p of old?[u,4.731]:[u]){
      pilaster(work,f,s*p,eave+.065,band-.369,old)
      if(old){
        raised(body.stone,sandstone,f,s*p,eave-.581,.013,.362,.412,.267,.042)
        raised(trim.stone,cream,f,s*p,eave-.419,.151,.426,.081,.192,.023)
      }
    }
    pilaster(work,f,s*(upper-.19),band+.038,top-.355,old)
  }
  lights.forEach((v,i)=>{
    if(!old)light(work,f,v,411+i)
    else{
      reveal(work,f,v,.285)
      wall(body.wood,i===0?0x4c3b2c:0x56534d,f,v.x-v.w*.5,v.x+v.w*.5,v.y,v.y+v.h,-.264)
      if(!i)for(let k=0;k<11;k++)for(const s of sides){
        const h=v.y+.162+k*.271
        rod(trim.wood,0x72604b,f.pos(0,h,-.223),f.pos(s*v.w*.5,h+.621,-.223),.066,5)
      }
    }
  })
  dials.face(work,f,(band+top)*.5-.265,old?2.652:1.899)
  crest(work,f,top,upper,round,old)
}

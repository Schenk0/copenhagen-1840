import {type Batch, type Frame} from '../geometry'
import {archFace, bead, sides, wall} from '../mason'
import {course, raised, rod} from '../moulding'
import {sphere, turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import type {Dials} from './clock'
import {ash, bronze, gilding, light, oil, pierce, reveal} from './stonework'

const {cream,lime,pearl,sandstone,shadow}=oil
const {PI, sin, cos}=Math
export const eave=8.91, ridge=17.78

// Raked stone with a dark sunk fillet and a bead under the coping.
// The long upper scroll bends less sharply to clear the steep new roof.
function scroll({body,trim}:YardWork,f:Frame,s:number,outer:number,inner:number,y:number,height:number,bend:number,joined=false){
  const b=body.stone
  function p(t:number,n:number,lift=0){
    const a=PI*t*.5
    const u=outer-(outer-inner)*(t+bend*(sin(a)-t))
    const h=y+height*(t+bend*(1-cos(a)-t))
    // At the upright end the top of the coping moves out, not up.
    return f.pos(s*(u+sin(a)*lift),h+cos(a)*lift,n)
  }
  for(let i=0;i<12;i++){
    const a=i/12,d=(i+1)/12
    const l=p(a,0),r=p(d,0)
    const m=f.pos(s*inner,l[1],0),v=f.pos(s*inner,r[1],0)
    b.tri(pearl,l,m,r)
    if(i<11)b.tri(pearl,r,m,v)
    b.quad(shadow,p(a,-.516),p(a,.145),p(d,.145),p(d,-.516))
    b.quad(sandstone,p(a,.145),p(a,.145,.207),p(d,.145,.207),p(d,.145))
    b.quad(cream,p(a,.145,.207),p(a,-.516,.207),p(d,-.516,.207),p(d,.145,.207))
    b.quad(ash,p(a,.151,.119),p(a,.151,.162),p(d,.151,.162),p(d,.151,.119))
    rod(trim.stone,cream,p(a,.16,.054),p(d,.16,.054),.051)
  }
  for(const end of joined?[0]:[0,1]){
    const x=(end?inner+.091:outer),h=y+height*end+.113
    rod(b,lime,f.pos(s*x,h,-.506),f.pos(s*x,h,.18),.202,12)
    const disk=archFace(f,s*x,h,.196,.196)
    for(let i=0;i<12;i++)b.tri(shadow,f.pos(s*x,h,.18),disk(i*PI/6,0,.18),disk((i+1)*PI/6,0,.18))
    const at=(i:number)=>{
      const r=.033+.151*i/15,a=PI*(1.42-2.06*i/15)
      return f.pos(s*(x+r*cos(a)),h+r*sin(a),.209)
    }
    for(let i=0;i<15;i++)rod(trim.stone,cream,at(i),at(i+1),.036,5)
  }
}

function pilaster({body,trim}:YardWork,f:Frame,x:number,low:number,high:number,fluted:boolean){
  const w=fluted?.358:.401
  body.stone.box(lime,f,x,(low+high)*.5,.073,w,high-low,.201)
  for(const y of [low,high-.199]){
    raised(body.stone,sandstone,f,x,y+.094,0,w+.124,.223,.259,.029)
    trim.stone.box(cream,f,x,y+.168,.123,w+.169,.067,.323)
  }
  if(fluted)for(const d of [-.101,0,.101]){
    const p=f.pos,a=low+.24,h=high-.219,u=x+d
    trim.stone.quad(shadow,p(u-.024,a,.18),p(u-.024,h,.18),p(u+.024,h,.18),p(u+.024,a,.18))
    trim.stone.quad(cream,p(u+.024,a,.18),p(u+.024,h,.18),p(u+.048,h,.193),p(u+.048,a,.193))
  }
}

function belt(b:Batch,f:Frame,l:number,r:number,y:number){
  b.box(lime,f,(l+r)*.5,y-.213,.063,r-l,.383,.169)
  wall(b,shadow,f,l,r,y-.194,y-.108,.17)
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
    for(let i=0;i<24;i++){
      const a=i*PI/24,d=(i+1)*PI/24
      b.tri(pearl,f.pos(0,y,-.021),at(a,0,-.021),at(d,0,-.021))
      b.quad(lime,at(a,.131,-.526),at(d,.131,-.526),at(d,.131,-.035),at(a,.131,-.035))
    }
    bead(b,lime,at,-.044,-.035,.175)
    bead(trim.stone,cream,at,.057,.118,.074)
    bead(trim.stone,sandstone,at,-.083,.076,.057)
    turnings(b,lime,f,0,-.119,[[y+rise,.23],[y+rise+.209,.241],[y+rise+.282,.181],[y+rise+1.052,0]],4,PI*.25)
  }else{
    const p=f.pos
    b.tri(pearl,p(-hw,y,0),p(0,y+rise,0),p(hw,y,0))
    for(const s of sides){
      const slope=(d:number,t:number,n:number)=>p(hw*s*d,y+(1-d)*rise+t,n)
      b.quad(shadow,slope(0,-.061,-.479),slope(1,-.061,-.479),slope(1,-.061,.16),slope(0,-.061,.16))
      b.quad(lime,slope(0,-.061,.16),slope(1,-.061,.16),slope(1,.224,.16),slope(0,.224,.16))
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
  const y=round?8.278:9.171
  const lights=old?[
    {x:0,y:10.666,w:1.465,h:2.313,rise:.416},
    ...sides.map(s=>({x:s*3.86,y:11.233,w:.847,h:1.746,rise:.421})),
  ]:[-1,0,1].map(s=>({x:s*3.933,y,w:1.392,h:12.351-y,rise:.424}))
  // In 1756 the north and south lights were cut through the cornice.
  const extended=round?lights:[]
  const bottom=round?y:eave
  pierce(body.get('render'),f,-lower,lower,bottom,band,lights,pearl)
  for(const s of sides){
    // The builders lifted the double volutes in 1834–36. Carry the
    // shoulders down into the belt and close the cheeks behind them.
    const foot=eave+1.079,h=(band-.247-foot)*.5,m=(half+lower)*.5
    const cheek=(a:number,b:number,y0:number,y1:number)=>{
      wall(body.get('render'),pearl,f,Math.min(a*s,b*s),Math.max(a*s,b*s),y0,y1)
      body.stone.quad(pearl,f.pos(b*s,y0,0),f.pos(b*s,y1,0),f.pos(b*s,y1,-.516),f.pos(b*s,y0,-.516))
    }
    cheek(lower,half,bottom,foot)
    cheek(lower,m,foot,foot+h)
    cheek(upper,lower-.123,band,band+.097)
    scroll(work,f,s,half,m,foot,h,.88,true)
    scroll(work,f,s,m,lower,foot+h,h,.88)
    scroll(work,f,s,lower-.123,upper,band+.097,top-band-.577,old?.93:.416)
  }
  let x=-half
  for(const v of [...extended,{x:half,w:0}]){
    belt(body.stone,f,x,v.x-v.w/2,eave)
    x=v.x+v.w/2
  }
  belt(body.stone,f,-lower-.153,lower+.153,band)
  wall(body.get('render'),pearl,f,-upper,upper,band,top)
  for(const s of sides){
    const u=old?upper-.19:1.917
    for(const p of old?[u,4.731]:[u]){
      pilaster(work,f,s*p,eave+.065,band-.369,old)
      if(old){
        const x=s*p
        raised(body.stone,sandstone,f,x,eave-.617,.013,.362,.431,.184,.042)
        // The small curved consoles repeat the pilaster pairs below
        // the eaves on the old forge gable alone.
        course(body.stone,lime,f,x-.159,x+.159,eave,
          [[-.827,.088],[-.799,.227],[-.729,.252],[-.654,.201],[-.594,.231],[-.511,.318],[-.423,.345],[-.402,.059]])
        raised(trim.stone,cream,f,x,eave-.419,.151,.426,.081,.225,.023)
      }
    }
    pilaster(work,f,s*(upper-.19),band+.038,top-.355,old)
  }
  lights.forEach((v,i)=>{
    if(!old)light(work,f,v,411+i)
    else{
      reveal(work,f,v,.285,pearl)
      const sill=v.w+.142
      wall(i?body.stone:body.wood,i?0x938b7c:0x49332a,f,v.x-v.w*.5,v.x+v.w*.5,v.y,v.y+v.h,-.264)
      raised(body.stone,sandstone,f,v.x,v.y-.049,-.03,sill,.13,.224,.029)
      const at=archFace(f,v.x,v.y+v.h-v.rise,v.w*.5,v.rise)
      bead(body.stone,lime,at,0,-.011,.092,12)
      if(i)return
      for(const s of sides){
        const outer=s*v.w*.5
        for(let k=0;k<9;k++){
          const h=v.y+.042+k*.183
          const a=f.pos(0,h,-.182),b=f.pos(outer,h+.448,-.182)
          body.wood.quad(k%3===0?0x735136:0x856042,a,b,f.pos(outer,h+.619,-.216),f.pos(0,h+.171,-.216))
          body.wood.quad(0x513b29,a,b,f.pos(outer,h+.448,-.242),f.pos(0,h,-.242))
        }
        for(const y of [v.y+.354,v.y+1.462])trim.iron.box(bronze,f,.712*outer,y,-.152,.423,.058,.052)
      }
      body.wood.box(0x493729,f,0,v.y+v.h*.5,-.172,.081,v.h-.061,.084)
    }
  })
  dials.face(work,f,(band+top)*.5-.265,old?2.652:1.899)
  crest(work,f,top,upper,round,old)
}

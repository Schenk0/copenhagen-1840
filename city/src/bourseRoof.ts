import {type Batch,type Frame,type V} from './geometry'
import {type Work,sides} from './mason'
import {bay} from './boursePlan'

// The roof was repaired in 1834. Its covering was still lead when the
// first photographs were taken. Run the rolls down each fall, including
// the cross roofs whose valleys die out just below the main ridge.
export const eave=10.034,ridge=18.855
const run=9.687,rise=ridge-eave
const slope=Math.hypot(run,rise)
const tones=[0x69717a,0x73787c,0x707880,0x747c83,0x676f78,0x6d7476,0x7d8184]

type Fall=(u:number,t:number,lift?:number)=>V
function lead(b:Batch,point:Fall,length:number,count:number,depth:(u:number)=>number){
  const width=length/count
  for(let i=0;i<count;i++){
    const l=width*i,r=width*(i+1)
    const a=point(l,0),d=point(r,0),c=point(r,1),e=point(l,1)
    const x=i/1.235,y=(i+1)/1.235
    const shade=tones[(i+Math.floor(i*.371))%tones.length]
    b.tri(shade,a,e,c,[x,0],[x,depth(l)],[y,depth(r)])
    b.tri(shade,a,c,d,[x,0],[y,depth(r)],[y,0])
    if(i===0)continue
    const high=point(l,1,.053),low=point(l,0,.053)
    for(const s of sides){
      const u=l+s*.037
      b.quad(0x858889,point(u,0),low,high,point(u,1),.064,depth(u))
    }
  }
}

export function roof(body:Work,f:Frame,north:boolean){
  const metal=body.get('sheet')
  const onRoof=(x:number,t:number,lift=0)=>f.pos(x,eave+rise*t+lift,.187-run*t)
  lead(metal,(x,t,h)=>onRoof(x-63,t,h),126,156,()=>slope)
  metal.box(0x676f73,f,0,eave-.013,.173,126,.139,.223)
  if(north)metal.box(0x72787a,f,0,ridge,-9.5,126,.156,.284)

  // Ten lights and one central gable on the south in the 1780 survey.
  // Keep the lights small, before the larger openings cut in the 1850s.
  for(const s of sides)for(const i of north?[3,7,11,15,18.48]:[2,6,10,14,18]){
    const x=s*i*bay
    const p=(u:number,v:number,h=.096)=>onRoof(x+u,.19+v/slope,h)
    const strip=(b:Batch,c:number,l:number,r:number,a:number,d:number,h:number)=>{
      b.quad(c,p(l,a,h),p(l,d,h),p(r,d,h),p(r,a,h),r-l,d-a)
    }
    strip(metal,0x474f53,-.668,.668,-.094,1.332,.061)
    strip(body.iron,0x354447,-.538,.538,0,1.214,.078)
    for(const u of [-.54,0,.54])strip(metal,0x918e85,u-.032,u+.032,0,1.214,.094)
    for(const v of [0,.607,1.214])strip(metal,0x868988,-.588,.588,v-.036,v+.036,.098)
    for(const u of [-.586,.586])metal.quad(0x696b6b,p(u,0,0),p(u,1.25,0),p(u,1.25),p(u,0))
  }
}

export function crossRoof(body:Work,f:Frame,w:number,h:number,big:boolean){
  const metal=body.get('sheet')
  // The face stands .041 m beyond the brickwork. Intersect both plane
  // equations at each width instead of tapering an extra panel to zero.
  const foot=(y:number)=>(y-eave)*run/rise-.146
  const top=ridge-(big?.128:.496)
  const length=Math.hypot(w,top-h)
  const depth=(d:number)=>Math.min(1,(foot(top)-d)/(foot(top)-foot(h)))
  for(const s of sides){
    const point=(d:number,t:number,lift=0)=>{
      const v=1-(1-t)*depth(d)
      return f.pos(s*(w*(1-v)+lift),h+(top-h)*v+lift,-d)
    }
    const end=foot(top)-.018
    lead(metal,point,foot(h),5,()=>length)
    lead(metal,(d,t,lift)=>point(d+foot(h),t,lift),end-foot(h),7,d=>depth(d+foot(h))*length)
    const toe=point(foot(h),0),peak=point(end,0)
    metal.quad(0x626568,toe,peak,f.pos(0,top+.036,-end-.178),f.pos(s*(w+.136),h+.046,-foot(h)))
    metal.box(0x5d6163,f,s*w,h,-foot(h)/2,.145,.12,foot(h)+.07)
    // Slate cheeks, described separately from the lead covering.
    for(let i=0;i<8;i++){
      const y=h-.429*i,a=y-.432
      const p=(v:number,d:number)=>f.pos(s*(w-.027),v,-d)
      metal.quad(i%3?0x57595b:0x626364,p(a,0),p(y,0),
        p(y,foot(y)+.106),p(a,foot(a)+.106),.426,foot(y))
    }
  }
  metal.box(0x75797c,f,0,top,-foot(top)/2,.212,.109,foot(top))
}

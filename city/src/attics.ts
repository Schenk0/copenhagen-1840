import type { RoofForm } from './roofs'
import type { Front } from './designs'
import { type Batch, type V, type P, random } from './geometry'
import { glass } from './windows'

type Opening = {x:number; half:number; base:number; eave:number; peak:number; n:number; count:number; wall:boolean}

// The city silhouette and the street model use the same positions, even
// as we pass from one side of a square or a canal to the other.
export function roofline({key,seed,w,bw,bays,survey,gable,address,h,high,rise}: Front) {
  const r=random(8178+seed*2707)
  const no=address?.lot
  const windows:Opening[]=[]
  function dormers(xs:number[]) {
    for(const x of xs) {
      const wallwidth=no===119?.711:.602+r()*.13
      const n=-.493-r()*.23
      const base=h-n*rise/high-.147
      const eave=base+1.414+r()*.187
      const peak=eave+(no===119||seed%3===0?.194:.357)
      if(peak<h+rise+.12 && x>wallwidth && x<w-wallwidth){
        windows.push({x,half:wallwidth,n,base,eave,peak,wall:false,count:1})
      }
    }
  }
  if(no===7&&gable){
    windows.push({x:w*.5,half:1.715*bw,n:.073,base:h-.22,eave:h+2.318,
      peak:h+4.551,wall:true,count:3})
    dormers([w*.164,w*.836])
  }else if((no===53||no===54)&&gable){
    const half=1.644*bw
    windows.push({x:w*.5,half,n:.062,base:h-.276,eave:h+(no===54?2.36:.063),
      peak:h+(no===54?4.314:3.58),wall:true,count:no===54?3:0})
    if(no===53)dormers([w*.169,w*.831])
  }else if(gable||address?.roof==='pediment'){
    const pediment=address?.roof==='pediment'
    const half=pediment?w*.5:no===118?bw*2.08:no===110?w*.491:no===107?bw*1.155:
      no===113?bw*1.711:no===112?bw*1.547:no===111||no===108?w*.443:Math.min(3.43,w*.38)
    const steep=no===118||no===110||no===108||no===111
    const peak=h+Math.min(rise-.11,pediment?half*.472:steep?half*1.41:half*.822+1.98)
    const eave=pediment?h+.014:steep?h+.603:Math.min(peak-.364,h+2.434)
    const x=no===118?bw*4.5:w*.5
    windows.push({x,half,n:.019,base:h-.152,eave,peak,wall:true,count:pediment?0:half>1.973?2:1})
  }else if(no===52)dormers([w*.193,w*.482,w*.756])
  else if(no===119 && address?.roof==='hip')dormers([w*.325,w*.723])
  else if(no===99 || no===114)dormers([w*.268,w*.671])
  else if(survey&&key==='Strand:7')dormers([2.81,7.287,11.71])
  else if(survey&&['Strand:10','Strand:4'].includes(key))dormers([w*.289,w*.727])
  else if(!['Strand:14','Strand:12'].includes(key)&&address?.roof!=='plain'&&rise>2.66&&(survey||r()<.743)){
    const count=Math.floor(bays/2)
    if(count===1)dormers([w*.495])
    else for(let i=1;i<bays;i+=2)dormers([Math.min(w-1.236,(i+.321)*bw)])
  }
  const n=Math.max(1,Math.floor(w/9.334)+(w>10.23&&seed%3===0?1:0))
  const stacks=Array.from({length:n},(_,i)=>{
    const x=(i+.202+.587*r())/n*w
    return {x,height:.762+r()*1.073,size:.679+.439*r()}
  })
  if(no===119&&address?.roof==='hip'){
    stacks.splice(0,stacks.length,{x:w*.492,height:.838,size:1.829})
  }
  if(no===118){
    stacks.splice(0,stacks.length,{x:w*.185,height:1.15,size:1.522},{x:w*.477,height:1.425,size:1.09},{x:w*.877,height:.913,size:1.242})
  }
  return {stacks,windows}
}

type Materials = {wood:Batch;stone:Batch;panes:Batch;roof:Batch;walls:Batch}

// The broad wall gables of the post-1728 houses grow straight out of
// the façade. A dormer sits back in its own weatherboarded frame.
function opening(front:Front, site:Opening, simple:Batch, finish?:Materials){
  const {face,h,high,rise,color,tile,seed,sash,edge}=front
  const {x,half,n,base,eave,peak,count,wall}=site
  const {pos:p}=face
  const l=x-half,r=x+half
  const coat=wall?color:seed%3===0?0x4b5147:0x665c4d
  const body=finish?.walls??simple, top=finish?.roof??simple
  const apron=wall?.185:.111
  const end=(y:number)=>-(y-h)*high/rise
  const uv:P=[0,0]
  body.tri(coat,p(l,eave,n),p(r,eave,n),p(x,peak,n),uv,uv,uv)
  body.quad(coat,p(l,base,n),p(l,eave,n),p(r,eave,n),p(r,base,n),0,0)
  for(const u of [l,r]){
    const crown=peak+.058
    const hip=eave+.046
    const a=p(u,hip,n+apron), b=p(u,hip,end(hip)), c=p(x,crown,end(crown)), d=p(x,crown,n+apron)
    body.tri(coat,p(u,base,n),p(u,hip,n),p(u,hip,end(hip)),uv,uv,uv)
    if(!finish){
      top.quad(tile,a,b,c,d,0,0)
      continue
    }
    const slope=Math.hypot(half,peak-eave)/2.07
    const offset=(v:number)=>(n+apron-end(v))/2.18
    top.tri(tile,a,b,c,uv,[offset(hip),0],[offset(crown),slope])
    top.tri(tile,a,c,d,uv,[offset(crown),slope],[0,slope])
    // Raking cornice with a darker undercut and a projecting fillet.
    const {stone,wood}=finish
    const mould=wall?stone:wood
    const rim=wall?edge:0xc2b79e
    const height=wall?.23:.134
    const course=(paint:number,low:number,back:number,upper:number,front:number)=>{
      mould.quad(paint,p(u,hip+low,n+back),p(u,hip+upper,n+front),
        p(x,crown+upper,n+front),p(x,crown+low,n+back))
    }
    course(0x675341,-height-.04,-.006,-height,.051)
    course(rim,-height,.051,-height*.5,.087)
    course(0x9c8468,-height*.5,.087,-height*.463,apron-.018)
    course(rim,-height*.463,apron-.018,-.003,apron)
    mould.quad(0x5e493a,p(u,hip-.06,n),a,d,p(x,crown-.06,n))
    if(wall){
      stone.box(rim,face,u,eave-.174,n+.055,.17,.236,.227)
      stone.box(rim,face,u,eave-.226,n+.057,.272,.098,.253)
    }else{
      wood.box(0x514b44,face,u,eave,n+.021,.141,.161,.193)
    }
  }

  const steep = eave-base<1.292
  const sw = wall?Math.min(.549,half*(count===2?.233:.445)):.476
  const ll = wall?h+.173:base+.153
  const hh = wall?Math.min(steep?peak-1.081:eave-.14,ll+1.727):eave-.096
  const pitch=count===3?half*.588:wall?Math.min(1.71,half*.663):0
  if(hh>ll+.264)for(let i=0;i<count;i++){
    const u=x+(i-(count-1)*.5)*pitch
    const at=(d:number,y:number)=>p(u+d,y,n+.043)
    if(!finish){
      simple.quad(0x595c5e,at(-sw,ll),at(-sw,hh),at(sw,hh),at(sw,ll),0,0)
      continue
    }
    const {wood,stone,panes}=finish
    const paint=wall?sash:0xd9d3bb
    glass(panes,paint,seed*43+i+41,at(-sw,ll),at(-sw,hh),at(sw,hh),at(sw,ll),-1,!wall)
    for(const s of [-1,1]){
      const cx=u+s*(sw+.041)
      wood.box(paint,face,cx,(ll+hh)*.5,n+.064,.083,hh-ll+.085,.111)
    }
    wood.box(paint,face,u,hh+.032,n+.057,sw*2+.145,.081,.099)
    wood.box(paint,face,u,(hh+ll)/2,n+.094,.04,hh-ll,.044)
    stone.box(wall?edge:0x5f564d,face,u,ll-.044,n+.088,sw*2+.224,.105,.256)
  }
  if(!finish || !wall)return
  if(!steep||count===0){
    finish.stone.box(edge,face,x,eave-.077,n+.072,2*half+.069,.143,.212)
    finish.stone.box(0x846e54,face,x,eave-.191,n+.054,2*half+.037,.052,.11)
  }
  if((peak-hh>.92&&count>0||front.lane?.lot===53) && (front.address || seed%3===1)){
    const large=front.lane?.gate==='central'||front.lane?.lot===53
    const centre=peak-(large?1.311:.77)
    const point=(k:number,r:number,d:number):V=>p(x+(large?2.13:1)*r*Math.sin(k*Math.PI/6),centre+(large?2.13:1)*r*Math.cos(k*Math.PI/6),n+d)
    for(let i=0;i<12;i++){
      finish.wood.tri(0x241e15,point(i,.137,.073),point(i+1,.137,.073),point(i,0,.073))
      finish.stone.quad(edge,point(i,.22,.102),point(i,.131,.08),point(i+1,.131,.08),point(i+1,.22,.102))
    }
  }
}

export function roofFurniture(simple:Batch, front:Front, form:RoofForm, finish?:Materials){
  const {face,color,high,seed}=front
  const {stacks,windows}=roofline(front)
  const b=finish?.walls??simple
  for(const [i,{x,height,size}] of stacks.entries()){
    const {u,foot}=form.chimney(x)
    const top=foot+height
    const c=seed%7>2?0xa38569:color
    b.box(c,face,u,foot+height/2-.562,-high,size,height+1.124,.704)
    b.box(0x665549,face,u,top+.041,-high,size+.15,.157,.834)
    if(!finish)continue
    b.box(0xc0ad95,face,u,top-.119,-high,size+.083,.15,.779)
    b.box(0x47372e,face,u,top+.122,-high,size*.657,.032,.402)
    if((seed+i)%3===1 || front.address?.lot===118&&i===1){
      for(const q of [-1,1]){
        const center=face.point(u+size*.225*q,-high)
        b.post(0x92513a,center,top+.033,top+.368,.134,.113,7)
        b.post(0x78442b,center,top+.349,top+.408,.135,.141,7)
        b.post(0x33231d,center,top+.404,top+.414,.079,.086,7)
      }
    }
  }
  for(const site of windows){
    if(!site.wall){
      // A hip can cut the supporting slope away beneath a dormer.
      // Its two rear corners must actually meet the roof.
      const rear=-(site.eave-front.h)*high/front.rise
      const fits=(x:number)=>form.level(face.point(x,rear))>=site.eave-.063
      if(!fits(site.x-site.half)||!fits(site.x+site.half))continue
    }
    opening(front,site,simple,finish)
  }
}

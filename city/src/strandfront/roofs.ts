import {roofline} from '../attics'
import type {Front} from '../designs'
import type {Batch,P} from '../geometry'
import {rod} from '../moulding'

const lead=0x5d584d

// Run the tile coping up the actual party line. The back corners of these
// narrow plots can be almost a metre off the perpendicular to the street.
function coping(b:Batch,{face,h,rise,high,w}:Front,rear:P,right:boolean){
  const u=right?w:0
  const dx=rear[0]-face.x,dz=rear[1]-face.z
  const drift=(dx*face.dx+dz*face.dz-u)/(dz*face.dx-dx*face.dz)
  const at=(d:number,s:number,y:number)=>face.pos(u+d*drift+s,h+rise*d/high+y,-d)
  const course=(c:number,l:number,lo:number,r:number,hi:number)=>{
    b.quad(c,at(0,l,lo),at(high,l,lo),at(high,r,hi),at(0,r,hi))
  }
  course(lead,-.208,.023,.208,.023)
  course(0xb19a79,-.116,-.036,-.116,.136)
  course(0xd0b794,-.13,.136,.13,.136)
  course(0x87705b,.116,.136,.116,-.036)
  // The street end of the flashing closes over the deep cornice.
  b.quad(0xad9476,at(0,-.116,-.08),at(0,-.116,.136),at(0,.116,.136),at(0,.116,-.08))
}

// The short upper lights read as tiny pale rings against the dark tiles in
// the exposure. The hood meets the slope over its full circumference.
function eye(b:Batch,{face,h,rise,high}:Front,x:number){
  const d=high*.551,y=h+rise*d/high+.398
  const ring=(i:number,r:number,back=false)=>{
    const a=i*Math.PI/7,v=y+r*Math.sin(a)
    return face.pos(x+r*Math.cos(a),v,back?-(v-h)*high/rise:-d)
  }
  const hub=face.pos(x,y,-d)
  for(let i=0;i<14;i++){
    const a=ring(i,.439),c=ring(i+1,.439)
    b.quad(lead,a,ring(i,.439,true),ring(i+1,.439,true),c)
    b.quad(0xd2c6af,a,c,ring(i+1,.293),ring(i,.293))
    b.tri(0x312f29,hub,ring(i,.293),ring(i+1,.293))
  }
  rod(b,0xb4a893,face.pos(x,y-.31,-d+.012),face.pos(x,y+.31,-d+.012),.017,4)
}

// Match the receding low line of attic lights above the former three-storey
// houses. These lots have no openings in the ordinary roof generator.
function light(b:Batch,{face,h,rise,high}:Front,x:number){
  const {pos:p}=face
  const n=-.608,base=h-rise*n/high-.092,eave=base+1.481,peak=eave+.198
  const at=(u:number,y:number,offset=0)=>p(x+u,y,n+offset)
  const back=(u:number,y:number)=>p(x+u,y,-(y-h)*high/rise)
  b.quad(0x62584a,at(-.63,base),at(-.63,eave),at(.63,eave),at(.63,base))
  b.tri(0xb3a586,at(-.63,eave),at(0,peak),at(.63,eave))
  b.quad(0x393631,at(-.456,base+.14,.018),at(-.456,eave-.135,.018),at(.456,eave-.135,.018),at(.456,base+.14,.018))
  for(const s of [-1,1]){
    const u=s*.631
    b.tri(lead,at(u,base),at(u,eave),back(u,eave))
    b.quad(0x6a5245,at(u,eave,.116),at(0,peak,.116),back(0,peak),back(u,eave))
    rod(b,0xd4c5ab,at(u,eave,.114),at(0,peak,.114),.069,4)
    b.box(0xc9baa1,face,x+s*.493,(base+eave)/2,n+.036,.096,eave-base-.121,.091)
    b.box(0xc9baa1,face,x,s>0?eave-.103:base+.104,n+.06,1.115,.092,.146)
  }
  b.box(0xe4ddc9,face,x,(base+eave)/2,n+.042,.053,eave-base-.182,.048)
  b.box(0xe4ddc9,face,x,eave-.582,n+.042,.931,.053,.048)
}

export function roofs(b:Batch,front:Front,p:P[]){
  const {key,face,h,rise,high,w}=front
  const {windows,stacks}=roofline(front)
  // Set off the pale lead seams and the dark weatherboarding on each cheek.
  // The stock sides lose their trim when the block's distance mesh takes over.
  for(const {x,half,n,eave,peak,base} of windows){
    for(const s of [-1,1]){
      const u=x+s*(half+.014)
      const r=-(eave-h)*high/rise
      const a=face.pos(u,eave-.088,n+.126),c=face.pos(x,peak-.073,n+.126)
      rod(b,0xe0d4b8,a,c,.057,4)
      rod(b,0xb2a58a,face.pos(u,eave-.043,n+.093),face.pos(u,eave-.043,r),.058,4)
      rod(b,0x948977,face.pos(u,base+.06,n),face.pos(u,eave-.041,n),.047,4)
      for(const v of [.33,.68]){
        const d=n+v*(r-n)
        const y=h-d*rise/high
        rod(b,lead,face.pos(u,y,d),face.pos(u,eave,d),.026,4)
      }
    }
  }
  if(key==='Strand:12')for(const u of [.204,.477,.791])light(b,front,u*w)
  if(key==='Strand:14')for(const u of [.267,.729])light(b,front,u*w)
  if(key==='Strand:7')for(const u of [.475,.833])eye(b,front,u*w)
  if(key==='Strand:11')eye(b,front,w*.764)
  if(['Strand:3','Strand:4','Strand:7','Strand:8','Strand:10','Strand:13'].includes(key)){
    coping(b,front,p[p.length-1],false)
  }
  if(['Strand:4','Strand:5','Strand:10','Strand:11','Strand:13'].includes(key)){
    coping(b,front,p[2],true)
  }
  // The wide brick front and two of the receding roofs have a stepped
  // silhouette with several adjacent flues instead of one square stack.
  function flue(u:number,height:number,size:number){
    const x=u*w,y=h+rise
    b.box(0x9a775e,face,x,y+height*.5-.251,-high,size,height+.502,.725)
    b.box(0x744f3d,face,x,y+height-.194,-high,size+.127,.106,.827)
    b.box(0xa2866c,face,x,y+height-.065,-high,size+.215,.155,.895)
    for(const s of [-1,1])b.box(0x44382b,face,x+s*size*.227,y+height+.016,-high,.275,.032,.391)
  }
  if(key==='Strand:7'){flue(.137,1.22,.814);flue(.814,.874,1.227)}
  if(key==='Strand:10')flue(.808,.952,.862)
  if(key==='Strand:13'){flue(.193,1.212,.881);flue(.842,1.127,.864)}
  for(const [i,{x,height,size}] of stacks.entries()){
    const y=h+rise+height
    b.box(0x5f4e3e,face,x,y-.26,-high,size+.121,.081,.793)
    // Taller flue on the far side of a few of the low chimney crowns.
    if(height<1.38 && key!=='Strand:4' && (front.seed+i)%3!==1){
      const point=face.point(x-.173,-high)
      b.post(0x885341,point,y+.11,y+.451,.152,.118,7)
      b.post(0x473b32,point,y+.438,y+.505,.144,.139,7)
    }
  }
}

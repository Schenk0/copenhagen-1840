import * as T from 'three'
import {Batch,type Frame,type P,along} from '../geometry'
import {glass,mezzanine} from '../windows'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import type {YardWork} from '../wing'
import {texture} from '../surfaces'
import tile from '../../assets/details/roof_slates_03.webp'
import split from '../../assets/details/roof_slates_03-n.webp'
import {length,reach,pier,step} from './rankPlan'

const slate=new T.MeshStandardMaterial({
  map:texture(tile,true),normalMap:texture(split),
  normalScale:new T.Vector2(.873,.88),roughness:.674,vertexColors:true,side:T.DoubleSide
})
slate.userData.outdoors=true
const lead=0x42423f,patina=0x729789,umber=0x696052
export const eave=12.858
const knee=17.519,crest=22.537
const inset=1.945,ridge=reach*.5
const {cos,PI}=Math

function dormer({body,trim}:YardWork,f:Frame,x:number,id:number){
  const n=-.784,bottom=eave+1.092,top=bottom+1.747
  const p=f.pos
  const sidesheet=body.get('sheet')
  body.iron.box(0x443d32,f,x,(top+bottom)*.5,n-.096,1.525,top-bottom,.189)
  const l=x-.592,r=x+.592,a=bottom+.164,b=top-.074
  glass(body.panes,0xd1c7b1,id,p(l,a,n+.011),p(l,b,n+.011),p(r,b,n+.011),p(r,a,n+.011),mezzanine)
  for(const s of sides){
    const u=x+.736*s
    sidesheet.quad(lead,p(u,bottom,n),p(u,top,n),p(u,top,n-1.071),p(u,bottom,n-1.071),1.25,1.89)
    trim.iron.box(lead,f,u-.053*s,(top+bottom)*.5,n+.02,.144,top-bottom,.127)
    trim.wood.box(umber,f,u-.115*s,(top+bottom)*.5,n+.031,.069,top-bottom,.089)
  }
  trim.wood.box(umber,f,x,(a+b)*.5,n+.021,.077,b-a,.068)
  for(const h of [a,(a+b)*.5,b])trim.wood.box(umber,f,x,h,n+.021,r-l,.056,.077)
  course(body.iron,lead,f,x-.848,x+.848,bottom,[[-.067,n-.399],[-.046,n+.151],[.101,n+.159],[.157,n-.212]])
  const bend=(i:number,d:number,dy=0)=>p(x+(i-4)*.249,top+.128*cos((i-4)*PI/8)+dy,n+d)
  for(let i=0;i<8;i++){
    body.iron.quad(lead,bend(i,.188),bend(i+1,.188),bend(i+1,-1.269),bend(i,-1.269))
    body.iron.quad(lead,bend(i,.188),bend(i+1,.188),bend(i+1,.188,-.161),bend(i,.188,-.161))
    rod(trim.iron,0x64645a,bend(i,.191,-.024),bend(i+1,.191,-.024),.042,6)
  }
}

/** The black lower slope flares out to throw rain clear of the stone.
 * Keep the same hip at each corner on the curved and straight sections. */
function slope(work:YardWork,b:Batch,f:Frame,width:number){
  const {body,trim}=work
  const p=f.pos
  const sheet=body.get('sheet')
  const profile:P[]=[[eave-.055,-.386],[eave+.18,-.071],[eave+.543,.291],
    [eave+1.014,.613],[eave+1.663,.934],[eave+2.271,1.198],[knee,inset]]
  const under=(i:number,s:number)=>p(s<0?profile[i][1]:width-profile[i][1],profile[i][0],-profile[i][1])
  for(let i=1;i<profile.length;i++){
    const [y,d]=profile[i-1],[h,c]=profile[i]
    const uv=(u:number,v:number):P=>[u/3,(v-eave)/2.742]
    const tint=i<2?0x5f5e54:0x848694
    b.tri(tint,under(i-1,-1),under(i,-1),under(i,1),uv(d,y),uv(c,h),uv(width-c,h))
    b.tri(tint,under(i-1,-1),under(i,1),under(i-1,1),uv(d,y),uv(width-c,h),uv(width-d,y))
    rod(body.iron,lead,under(i-1,-1),under(i,-1),.067,7)
  }
  const corner=(s:number,t:number)=>p(s<0?t:width-t,knee+(crest-knee)*(t-inset)/(ridge-inset),-t)
  const uv=(s:number,t:number):P=>[s<0?t:width-t,t*1.086]
  sheet.tri(patina,corner(-1,inset),corner(-1,ridge),corner(1,ridge),uv(-1,inset),uv(-1,ridge),uv(1,ridge))
  sheet.tri(patina,corner(-1,inset),corner(1,ridge),corner(1,inset),uv(-1,inset),uv(1,ridge),uv(1,inset))
  rod(body.iron,0x699588,corner(-1,inset),corner(-1,ridge),.128,8)
  rod(body.iron,0x445848,corner(-1,inset),corner(1,inset),.117,8)
  for(let x=2.61;x<width-2.011;x+=1.612){
    const d=Math.min(x,ridge,width-x)
    rod(trim.iron,0x47695e,p(x,knee,-inset),p(x,knee+(crest-knee)*(d-inset)/(ridge-inset),-d),.021,5)
  }
}

export function mansard(work:YardWork,f:Frame,id:number){
  const {body,trim}=work
  const roof=new Batch()
  const corners=[f.point(0,0),f.point(length,0),f.point(length,-reach),f.point(0,-reach)]
  for(let k=0;k<4;k++){
    const run=along(corners[k],corners[(k+1)%4])
    slope(work,roof,run,k%2?reach:length)
    if(k%2===0)for(let j=1;j<=11;j+=2)dormer(work,run,(j+.5)*step+pier*.5,id+j+k*79)
  }
  roof.mesh(body.group,slate)
  rod(body.iron,0x719282,f.pos(ridge-.12,crest,-ridge),f.pos(length-ridge+.12,crest,-ridge),.184,9)
  for(const s of sides){
    const x=length*.5+(length*.5-ridge-.286)*s
    body.get('straw').box(0xc9baa1,f,x,crest-.149,-ridge,1.563,2.434,1.211)
    body.stone.box(0x9b8b72,f,x,crest+.866,-ridge,1.727,.226,1.352)
    body.stone.box(0x897359,f,x,crest+1.091,-ridge,1.824,.218,1.43)
    trim.iron.box(0x3e382f,f,x,crest+1.217,-ridge,1.42,.066,1.024)
  }
}

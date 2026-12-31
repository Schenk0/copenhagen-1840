import {resident} from '../crowd'
import type {Frame} from '../geometry'
import {ash,clay,elevation,gabled,onDuty,rows,stacks,tar,teal} from '../holmen/yard/exterior'
import {face,type House} from '../holmen/yard/plan'
import {cornice,legend,sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {type Hole,pierced,recess} from '../palace/masonry'
import {deck,hawser,lineHand,shed,workingAngle} from '../peblinge/site'
import {rectangle} from '../placement'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {glass,warehouse} from '../windows'
import {prop} from '../world'
import {landing} from './quay'

const cream=0xe7d5ac,umber=0x5e4430,iron=0x433a32,rope=0xb18a5a
const eave=7.426,rise=6.332,paint=0xe1bb78,depth=14.424
const door=0x42554b

// A triangular cheek on either side dies into the main roof. The school
// has three lights in a single broad dormer, the stores one per gable.
function dormer({body,trim}:YardWork,f:Frame,x:number,n:number,y:number,tile:number,broad=false){
  const half=broad?3.667:.901,head=y+(broad?2.227:1.482),peak=head+(broad?1.224:.698)
  const p=(u:number,h:number,b=0)=>f.pos(x+u,h,n-b)
  const c=broad?0xe5c180:0xbba68c
  const run=broad?4.7:2.783
  for(const s of sides){
    body.wood.tri(c,p(s*half,y-.112),p(s*half,head),p(s*half,head,run))
    const a=p(s*(half+.124),head,-.173),b=p(0,peak,-.173)
    body.roof.quad(tile,a,b,p(0,peak,run),p(s*(half+.124),head,run),half*.554,run*.486)
    rod(body.wood,cream,a,b,broad?.096:.069,5)
    body.wood.box(c,f,x+s*(half-.049),head-.735,n,.119,1.552,.137)
  }
  body.wood.tri(c,p(-half,head),p(0,peak),p(half,head))
  body.wood.box(c,f,x,(head+y)*.5,n-.112,half*2,head-y+.136,.168)
  for(const u of broad?[-2.139,0,2.139]:[0]){
    const width=broad?1.441:1.127,h=broad?1.682:1.119,z=head-h-.153
    const l=u-width*.5,r=u+width*.5
    glass(body.panes,broad?cream:teal,Math.round(x+u+413),p(l,z),p(l,z+h),p(r,z+h),p(r,z),warehouse,true)
    for(const v of [l,u,r])trim.wood.box(cream,f,x+v,z+.5*h,n+.022,.054,h,.067)
    trim.wood.box(cream,f,x+u,z-.039,n+.037,width+.172,.098,.193)
  }
  body.wood.box(cream,f,x,head-.054,n+.043,half*2+.089,.142,.197)
}

export function schoolhouse(w:YardWork,h:House){
  const {body}=w
  const top=4.127,high=4.089
  for(let i=0;i<4;i++){
    const {w:width,f}=face(h,i)
    const lights=rows(width,i%2?3:9,[[1.011,2.211]],1.553)
    if(i===2)for(const j of [2,6]){
      const x=lights[j].x
      lights[j]={x,y:.302,h:2.769,w:1.713,rise:.416,type:'door',tone:0x344c43}
      for(const s of sides){
        body.stone.box(cream,f,x+s*.953,1.667,.073,.193,3.059,.224)
        body.stone.box(0xdac6a5,f,x+s*.953,.498,.097,.267,.519,.372)
        body.stone.box(cream,f,x+s*.953,2.633,.131,.308,.162,.312)
      }
      body.stone.box(cream,f,x,3.125,.114,2.348,.163,.348)
      body.stone.box(cream,f,x,3.774,.219,2.52,.146,.484)
      legend(w.trim,f,x,3.449,.214,2.096,.441,[j===2?'Contoir':'Skole'])
    }
    elevation(w,f,width,{paint:0xe1b365,eave:top,base:i===2?.194:.614,sash:0xd9c699,drain:true,cap:cream},lights)
    for(const s of sides){
      const x=s<0?.598:width-.598
      body.stone.box(0xdbc38d,f,x,2.221,.056,.724,3.336,.193)
      for(let j=0;j<7;j++)w.trim.stone.box(cream,f,x,.799+j*.458,.089,.774,.409,.178)
    }
    if(i%2===0){
      dormer(w,f,width/2,-.188,top+.318,clay,true)
      if(i===0)legend(w.trim,f,width/2,3.621,.214,4.117,.546,['Ankerøens Skole'])
      body.stone.box(cream,f,width*.5,3.749,.056,7.503,.141,.174)
    }
  }
  gabled(w,h,top,high,clay,0xdeaf65)
  stacks(w,h,top+high,[.182,.823],0xddc08d)
  for(const j of [1,3]){
    const {w:width,f}=face(h,j)
    for(const d of sides){
      const a=width*.5+d*1.338
      const x=at(f,a,0)
      body.wood.box(cream,x,0,5.403,.043,1.472,1.817,.127)
      glass(body.panes,teal,57+j,x.pos(-.618,4.619,.113),x.pos(-.618,6.17,.113),
        x.pos(.618,6.17,.113),x.pos(.618,4.619,.113),-1,true)
    }
  }
}

// Stagger the conversion on complete stretches of roof. In 1840 there
// are still projecting wooden dormers beside the new iron roof lights.
function rooflights(w:YardWork,f:Frame,width:number,id:number,tile:number,back:boolean){
  const {body,trim}=w
  const k=rise/(depth/2+.31)
  for(let j=0;j<36;j++){
    const x=(j+.5)*width/36
    if((j+id*13+(back?5:0))%36<(id?19:22)){
      dormer(w,f,x,-1.543,eave+k*1.853,tile)
      continue
    }
    const p=(u:number,a:number,h=.071)=>f.pos(x+u,eave+(1.914+a)*k+h,.31-1.914-a)
    body.iron.quad(iron,p(-.706,0),p(-.706,1.151),p(.706,1.151),p(.706,0))
    body.iron.quad(0x657173,p(-.62,.061,.092),p(-.62,1.062,.092),p(.62,1.062,.092),p(.62,.061,.092))
    for(const u of [-.235,.235])rod(trim.iron,iron,p(u,0,.104),p(u,1.152,.104),.024,4)
  }
}

function doorLeaves({body,trim}:YardWork,f:Frame,v:Hole,open:boolean,c:number){
  const {x,y,w,h}=v
  for(const s of sides){
    const g=open?at(f,x+s*w/2,.207,-s*1.016):at(f,x,-.147)
    const mid=y+h/2,u=s*w/4
    body.wood.box(c,g,u,mid,0,w/2-.012,h-.019,.095)
    for(const j of [-1,1]){
      const t=mid+j*h*.359
      trim.wood.box(c,g,u,t,.066,w/2-.022,.153,.079)
      trim.iron.box(iron,g,s*w*.31,t,.117,w*.367,.058,.031)
    }
    beam(trim.wood,c,g.pos(s*.074*w,mid+h*.33,.064),g.pos(s*.437*w,mid-h*.34,.064),.086,.072,0)
    if(y<1&&open)prop(rectangle(g,u,0,w/2,.149))
  }
}

function store(w:YardWork,f:Frame,v:Hole,kind:'lines'|'blocks'|'carriages'){
  const {body,trim}=w
  const {x,y,h,w:width}=v,g=at(f,x,0),p=g.pos,put=dress(g)
  const l=-width/2,r=-l
  // Keep the passage visibly occupied. The player can look in behind
  // the threshold and see the racks disappear back into the unlit bay.
  recess(body.wood,f,v,0x554331,3.697)
  wall(body.wood,0x251f1b,g,l,r,y,y+h,-3.695)
  for(const d of sides)body.wood.box(tar,g,d*(r-.124),y+h/2,-1.773,.164,h,.227)
  for(const n of [-.467,-1.794,-3.149]){
    trim.wood.box(umber,g,0,y+h-.151,n,width,.293,.177)
  }
  for(const z of [.417,1.722]){
    body.wood.box(umber,g,0,y+z,-2.163,width,.154,1.253)
    if(kind==='lines'){
      put('hawser',0,y+z+.077,-2.135,-.056,1.31)
      put('hawser',-.014,y+z+.528,-2.104,.233,1.187)
    }else if(kind==='blocks'){
      for(const a of [-.617,0,.615])put('block',a,y+z+.077,-1.913,.093,1.216)
    }else put('case',0,y+z+.077,-2.144,.049,1.423)
  }
  body.wood.box(umber,g,0,y+.112,-.692,width-.19,.222,.946)
  if(kind==='lines')put('hawser',0,y+.224,-.697,.057,1.26)
  if(kind==='blocks'){
    // A hand-driven block turner's lathe. The drive axis lies along
    // the bench with the blank between the centres.
    body.wood.box(0xa77b4d,g,0,y+.739,-.531,1.823,.197,.62)
    for(const d of sides){
      body.wood.box(umber,g,d*.683,y+.447,-.558,.114,.688,.391)
      body.wood.box(umber,g,d*.543,y+1.018,-.538,.139,.468,.206)
    }
    rod(trim.iron,iron,p(-.907,y+1.121,-.536),p(.763,y+1.121,-.536),.038)
    rod(body.wood,0xc79962,p(-.284,y+1.121,-.536),p(.31,y+1.121,-.536),.157,10)
    const end=at(g,-.792,-.536,Math.PI/2)
    ring(trim.wood,tar,end,0,y+1.121,0,.344,.056,0,12)
    for(const s of sides)rod(trim.wood,umber,end.pos(-.263,y+1.121+s*.209,0),end.pos(.263,y+1.121-s*.209,0),.035)
  }
  if(kind==='carriages'){
    for(const d of sides){
      body.wood.box(0x903d2b,g,0,y+.602,-.692+d*.282,1.547,.416,.141)
      for(const a of sides){
        rod(body.wood,tar,p(.518*a,y+.432,-.692+d*.33),p(.518*a,y+.432,-.692+d*.448),.206,10)
      }
    }
  }
  if(y<1)trim.wood.box(0x9d764d,g,0,.917,.082,width,.093,.093)
}

function hoist({body,trim}:YardWork,f:Frame,x:number,loading:boolean){
  const p=(h:number,n:number)=>f.pos(x,h,n)
  body.wood.box(tar,f,x,6.991,.947,.237,.256,2.144)
  beam(trim.wood,umber,p(7.356,.119),p(7.103,1.777),.109,.147)
  for(const n of [.241,1.07,1.753])trim.iron.box(iron,f,x,6.998,n,.253,.291,.114)
  rod(trim.iron,iron,p(6.991,1.781),p(6.562,1.781),.046)
  body.wood.box(0x9d6f46,f,x,6.496,1.781,.216,.318,.188)
  const y=loading?2.041:5.521
  for(const d of sides){
    rod(body.wood,rope,p(6.472,1.778+d*.111),p(y,1.78+d*.088),.021,5)
    rod(trim.wood,rope,p(y,1.787),p(y-.498,1.784+d*.367),.028,5)
  }
  trim.wood.box(umber,f,x,y,1.781,.124,.234,.147)
  if(!loading)return
  body.wood.box(0x936a42,f,x,y-.911,1.782,1.46,.136,1.029)
  for(const d of sides){
    for(const s of sides)rod(trim.wood,rope,p(y-.104,1.774),f.pos(x+d*.655,y-.899,1.776+s*.466),.026)
  }
  dress(f)('hawser',x,y-.842,1.765,-.063,.912)
  groundContact(f.point(x,1.782),Math.atan2(f.dz,f.dx),1.471,1.064,.44)
  prop(rectangle(f,x,1.782,1.474,1.057))
  onDuty(f.point(x+1.211,1.722),f.point(x,1.78),4,'tend')
}

// Transform the animated splicer's whole station into the door's frame.
// The coiled end, hands and seat of the rope then share one local origin.
export function splicing({body}:YardWork,f:Frame,x:number){
  const g=at(f,x,1.778),h=hawser.y-deck
  const dx=lineHand[0]-shed.x,dz=lineHand[1]-shed.z
  const u=hawser.x-dx*shed.dx-dz*shed.dz,n=hawser.n-dx*shed.dz+dz*shed.dx
  resident(g.point(0,0),workingAngle+Math.atan2(shed.dz,shed.dx)-Math.atan2(g.dz,g.dx),3,'splice')
  body.wood.box(0x936944,g,-.141,h-.051,n,1.991,.102,.573)
  for(const s of sides)body.wood.box(tar,g,-.141+.766*s,h/2-.051,n,.146,h-.098,.449)
  dress(g)('hawser',u,h,n,hawser.turn,hawser.scale)
  prop(rectangle(g,-.141,n,1.991,.486))
  groundContact(g.point(-.141,n),Math.atan2(g.dz,g.dx),1.991,.652)
}

function front(w:YardWork,h:House,id:number,back:boolean,tile:number){
  const {body,trim}=w
  const {w:width,f}=face(h,back?2:0)
  const step=width/54
  const open=id?[4,18,35,41,49]:[4,12,18,31,43,49]
  const working=id?41:12
  const holes=rows(width,54,[[.984,2.079],[4.561,1.898]],1.294)
  const portals=new Set<number>()
  for(let j=0;j<54;j++){
    const bay=Math.min(j,53-j)
    if(bay%2!==0||(back&&[4,10,16,24].includes(bay)))continue
    portals.add(j)
    const x=(j+.5)*step
    holes[j]={x,y:.124,w:2.071,h:3.021}
    holes[j+54]={x,y:3.972,w:1.661,h:2.584}
  }
  pierced(body.get('render'),f,width,paint,eave,holes)
  cornice(body,f,width,eave-.024,cream)
  body.stone.box(ash,f,width/2,.017,.007,width,.213,.186)
  body.stone.box(cream,f,width/2,3.619,.066,width,.196,.317)
  for(let j=0;j<holes.length;j++){
    const i=j%54,ground=j<54
    const v=holes[j],{x,y,h,w:span}=v
    const active=!back&&open.includes(i)&&(ground||i===working||i===18||i===35)
    if(portals.has(i)){
      const c=(i+id)%4?door:0x5c6351
      doorLeaves(w,f,v,active,c)
      if(active)store(w,f,v,id||!ground||i<24?'lines':i===31?'carriages':'blocks')
      else recess(body.stone,f,v,0xb7a385,.17)
      if(ground){
        for(const s of sides)body.stone.box(0xcab695,f,x+s*1.112,1.653,.078,.152,3.281,.218)
        body.stone.box(cream,f,x,3.287,.073,2.423,.219,.261)
        if([4,12,18,31,35,41,49].includes(i))hoist(w,f,x,!back&&i===working)
        if(!back&&i===18)splicing(w,f,x)
        if(active&&i!==18&&i!==working)onDuty(f.point(x+.447,.769),f.point(x,-.711),i===31?5:3,i===49?'tend':'watch')
      }else body.stone.box(ash,f,x,y-.071,0,span+.214,.146,.318)
    }else{
      recess(body.stone,f,v,0xb2a28a,.219)
      const p=(u:number,z:number)=>f.pos(x+u,y+z,-.197)
      const a=span/2
      glass(body.panes,cream,78+j+id*143,p(-a,0),p(-a,h),p(a,h),p(a,0),warehouse,true)
      body.stone.box(ash,f,x,y-.061,.011,span+.21,.144,.316)
      trim.wood.box(teal,f,x,y+h*.5,-.136,.064,h,.131)
      trim.wood.box(teal,f,x,y+h*.645,-.132,span,.073,.132)
    }
  }
  for(const x of [.164,step*13.873,width*.5,step*40.127,width-.164]){
    const u=x===width*.5?.221:.342
    body.stone.box(cream,f,x,3.664,.074,u,7.227,.282)
  }
  rooflights(w,f,width,id,tile,back)
}

export function riggingStore(w:YardWork,h:House,id:number){
  const {body,trim}=w
  const tile=id?0xa64e33:0xac5534
  landing(w,id)
  front(w,h,id,false,tile)
  front(w,h,id,true,tile)
  gabled(w,h,eave,rise,tile,paint)
  for(const i of [1,3]){
    const {f,w:width}=face(h,i)
    const gallery=i===(id?3:1)
    const lights=rows(width,5,[[1.113,1.939],[4.596,1.927]],1.329)
    for(const j of gallery?[2,7]:[2]){
      lights[j]={x:width/2,y:j===2?.139:3.992,w:2.177,h:j===2?3.036:2.58,type:'hatch',tone:door}
    }
    elevation(w,f,width,{paint,eave,base:.166,sash:teal,cap:cream},lights)
    body.stone.box(cream,f,width*.5,3.619,.066,width,.196,.317)
    body.wood.box(tar,f,width*.5,9.547,.076,2.084,3.176,.176)
    for(let j=0;j<10;j++)trim.wood.box(door,f,width*.5,8.107+j*.315,.157,1.967,.253,.106)
  }
}

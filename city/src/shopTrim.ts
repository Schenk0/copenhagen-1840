import {projecting,type Front} from './designs'
import {lights,windowWidth} from './facade'
import type {Batch} from './geometry'
import {course,raised,rod} from './moulding'
import {deviceFace,hangingTrade} from './shopSigns'
import {bayDepth,bayInset} from './stoops'

// Paint schemes are interpretations. The open shops pick up the colours of
// the cupboards and sash bars inside. Exposed arrises catch a lighter line.
type Finish=[paint:number,edge:number,field:number]
const finishes:Partial<Record<number,Finish>>={
  52:[0x473226,0xa8804d,0x714734],
  53:[0x424e47,0x9b9f82,0x596c61],
  107:[0x59372c,0xbd9861,0x78483a],
  108:[0x44503c,0xa5a47a,0x697051],
  109:[0x303f43,0x83948a,0x496365],
  118:[0x243b35,0xa08657,0x446257],
  120:[0x4c352a,0xb68758,0x714b31],
  121:[0x254338,0x9aa77f,0x3e6156],
  124:[0x334a3d,0xe3b970,0x65836a],
  125:[0x572e28,0xbd8b60,0x764035],
  126:[0x333f48,0xb7af90,0x51616a],
  128:[0x3e3931,0xb09572,0x745942],
}

function doorCase(wood:Batch,front:Front,[paint,edge,field]:Finish){
  const {face,entry}=front
  if(!entry)return
  const {pos}=face
  const {x,half,width,top,bottom,rise,depth,gate,walkIn}=entry
  const spring=top-rise
  const rail=spring-(rise?.047:.473)
  const foot=bottom+.282
  const height=rail-foot-.086
  const jamb=width-half
  for(const s of [-1,1]){
    const u=x+s*(half+jamb*.5)
    // Set the reeded stiles forward of the stone casing, stopping on
    // plinth blocks. Leave the entire opening clear for operable leaves.
    raised(wood,paint,face,u,foot+height*.5,.129,jamb-.009,height,.049,.015)
    wood.box(field,face,u,foot+height*.5,.176,.071,height-.095,.029)
    for(const k of [-1,1])wood.box(edge,face,u+k*.042,foot+height*.5,.186,.011,height-.117,.014)
    raised(wood,paint,face,u,bottom+.144,.135,jamb+.023,.284,.071,.016)
    for(const v of [foot,rail-.095]){
      wood.box(paint,face,u,v,.159,jamb+.044,.071,.112)
      wood.box(edge,face,u,v+.028,.211,jamb+.051,.013,.024)
    }
    wood.box(paint,face,x+s*(half-.021),bottom+(rail-bottom)/2,.019,.042,rail-bottom,.172)
    if(!rise){
      wood.box(paint,face,u,(rail+top)*.5,.143,jamb-.018,top-rail-.075,.066)
      raised(wood,field,face,u,(rail+top)*.5,.172,.094,.288,.029,.018)
    }
  }
  if(rise){
    // Twin elliptical fillets continue the moulding round the fanlight.
    const arc=(i:number,r:number,n:number)=>pos(x+(half+r)*Math.cos(i*Math.PI/20),spring+(rise+r)*Math.sin(i*Math.PI/20),n)
    for(let i=0;i<20;i++){
      for(const [a,b,n,c] of [[.013,.126,.118,paint],[.025,.042,.124,edge],[.087,.109,.124,field]]){
        wood.quad(c,arc(i,a,n),arc(i,b,n),arc(i+1,b,n),arc(i+1,a,n))
      }
      wood.quad(paint,arc(i,.013,.093),arc(i,.013,.118),arc(i+1,.013,.118),arc(i+1,.013,.093))
    }
    if(!gate)for(let i=0;i<12;i++){
      const fan=(j:number)=>pos(x+half*.49*Math.cos(j*Math.PI/12),spring+rise*.57*Math.sin(j*Math.PI/12),.05-depth)
      rod(wood,edge,fan(i),fan(i+1),.012,4)
    }
  }else{
    course(wood,paint,face,x-width-.055,x+width+.055,top,[
      [.104,.179],[.123,.229],[.151,.224],[.191,.264],[.192,.292],[.228,.292],[.248,.092],[.248,.0]
    ])
    wood.box(edge,face,x,top+.128,.231,width*2+.102,.016,.018)
  }
  if(gate||walkIn||entry.passage)return
  // The brass kick plates and mitred field borders follow the leaf divisions
  // already cut in entrances.ts, including the narrower single street doors.
  const count=entry.single?1:2,span=(2*half-.116)/count
  const fractions=front.seed%3===0?[.072,.313,.526,.952]:[.073,.414,.949]
  for(let i=0;i<count;i++){
    const u=x+(i-(count-1)/2)*span
    wood.box(0x9c713e,face,u,bottom+.087,.052-depth,span-.049,.11,.016)
    for(let j=1;j<fractions.length;j++){
      const a=fractions[j-1],b=fractions[j]
      const v=bottom+(b+a)*(rail-bottom)*.5
      const h=(b-a)*(rail-bottom)-.162,w=span-.201
      raised(wood,paint,face,u,v,.095-depth,w-.008,h-.008,.021,.009)
      raised(wood,field,face,u,v,.111-depth,w-.056,h-.056,.025,.02)
    }
  }
}

function windowCase(wood:Batch,letters:Batch,front:Front,i:number,[paint,edge,field]:Finish){
  const {face,bw,base,h,floors,address}=front
  const {y:regular,head}=lights(base,(h-base)/floors,0,floors)
  const work=front.entry?.workLight
  const y=work?.bay===i?work.sill:regular
  const half=windowWidth(bw)
  const u=(i+.5)*bw
  const box=projecting(front,i)
  const n=box?bayDepth:.034
  const outside=half+(box?.055:.074)
  const post=box?half-bayInset:half+.033
  const bottom=base+.056,top=y-(box?.163:.084)
  const height=top-bottom
  const w=2*outside
  // Shallow stock mouldings catch the light even looking along the wall.
  for(const s of [-1,1]){
    const x=u+s*post
    raised(wood,paint,face,x,(y+head)/2,n-.014,box?.094:.105,head-y+.03,.075,.014)
    wood.box(field,face,x,(y+head)/2,n+.059,.042,head-y-.136,.024)
    wood.box(edge,face,x+s*.03,(y+head)/2,n+.062,.01,head-y-.123,.014)
    for(const v of [y+.031,head-.046])wood.box(paint,face,x,v,n+.031,.136,.092,.117)
  }
  const cap=box?.393:.164
  const start=head+(box?.12:.033)
  wood.box(paint,face,u,start-.037,cap*.48,w+.046,.15,cap)
  course(wood,paint,face,u-outside-.069,u+outside+.069,start,[
    [-.038,cap-.037],[.012,cap+.02],[.025,cap+.012],[.064,cap+.05],[.093,cap+.05],[.108,.008]
  ])
  wood.box(edge,face,u,start+.011,cap+.022,w+.136,.017,.024)
  // Keep the bookseller’s pinned notice clear up to its top edge.
  if(address?.lot===118&&i===4)return
  const sill=box?.368:.159
  wood.box(paint,face,u,y-.083,sill*.53,w+.026,.126,sill)
  course(wood,field,face,u-outside-.021,u+outside+.021,y,[
    [-.155,sill-.069],[-.11,sill+.004],[-.085,sill+.001],[-.079,sill+.031],[-.039,sill+.031],[-.024,sill-.05]
  ])
  wood.box(paint,face,u,(bottom+top)/2,n*.52,w-.054,height,n+.024)
  const wide=address?.lot===124||address?.lot===118||address?.lot===121
  const count=wide?1:2
  for(let j=0;j<count;j++){
    const span=(w-.137)/count
    const x=u+(j-(count-1)*.5)*span,v=(top+bottom)/2
    raised(wood,edge,face,x,v,n+.018,span-.027,height-.068,.024,.011)
    raised(wood,paint,face,x,v,n+.039,span-.053,height-.094,.021,.007)
    raised(wood,field,face,x,v,n+.057,span-.115,height-.165,.024,.016)
    if(wide&&box){
      const size=Math.min(.133,(height-.18)*.5)
      deviceFace(letters,address?.lot===124?'wheat':'book',(a,b)=>face.pos(x-a,v+b,n+.088),size)
    }
  }
  if(box){
    for(const s of [-1,1]){
      const x=u+s*(half-.137)
      const underside=(v:number,d:number)=>face.pos(x,bottom+v,d)
      rod(wood,paint,underside(-.26,.032),underside(-.039,.319),.043,4)
      wood.box(paint,face,x,bottom-.052,.164,.101,.116,.346)
    }
  }
}

// Two separate, splayed windows under one rain hood. The back of the
// little canopy is built into the brick pier between the glass returns.
function pairedCases(wood:Batch,front:Front,centre:number,[paint,edge,field]:Finish){
  const {face,bw,base,h,floors}=front
  const {y,head}=lights(base,(h-base)/floors,0,floors)
  const half=windowWidth(bw)
  const span=bw*.5+half+.173
  const post=bw-2*half-.158
  const top=head+(front.lane?.lot===124?.061:.219)
  wood.box(paint,face,centre,top,.186,2*span,.141,.464)
  course(wood,paint,face,centre-span,centre+span,top,[
    [-.044,.327],[.021,.441],[.052,.493],[.107,.488],[.172,-.008]
  ])
  wood.box(edge,face,centre,top+.036,.474,2*span+.018,.025,.054)
  wood.box(paint,face,centre,(top+base)/2,.048,post,top-base,.129)
  for(const s of [-1,1]){
    const u=centre+s*(post-.121)*.5
    raised(wood,field,face,u,(top+base)/2,.092,.107,top-base,.085,.025)
    for(const v of [base+.144,y-.101,top-.182]){
      wood.box(paint,face,u,v,.147,.162,.179,.215)
      wood.box(edge,face,u,v+.061,.253,.17,.021,.022)
    }
  }
  raised(wood,field,face,centre,(base+y)/2,.101,post-.291,y-base-.158,.046,.026)
}

export function shopTrim(front:Front,letters:Batch,wood:Batch){
  const {address,lane,face,w,base,y,bw,bays,entry}=front
  if(!address||!entry||!front.key.startsWith('Frimands:'))return false
  const {lot}=address
  if(lot===110){
    raised(wood,0xe4d8bc,face,entry.x,entry.top+.028,.145,.515,.152,.073,.014)
    return true
  }
  const palette=finishes[lot]
  if(!palette)return false
  if(lane&&!lane.sign){
    if(!lane.bay)return false
    const [a,b]=lane.bay
    for(const i of lane.bay)windowCase(wood,letters,front,i,palette)
    pairedCases(wood,front,(a+b+1)*bw*.5,palette)
    return false
  }
  if(lane?.lot===124)pairedCases(wood,front,2*bw,palette)
  doorCase(wood,front,palette)
  hangingTrade(front,letters,wood)
  const [paint,edge]=palette
  const plate=entry.top+.028
  raised(wood,paint,face,entry.x,plate,.146,.535,.162,.063,.017)
  raised(wood,0xeee0bf,face,entry.x,plate,.207,.49,.131,.015,.008)
  if(lane?.sign||lot===118||lot===107){
    // Fit a projecting cap and two end blocks to the permanent painted
    // board on the house shell. Its inscription stays legible at distance.
    const half=Math.min(w*.85,lot===118?3.25:3.8)*.5
    const v=base+y+.06
    const l=w*.5-half,r=w*.5+half
    for(const x of [l-.049,r+.049]){
      raised(wood,paint,face,x,v,.104,.108,.592,.113,.016)
      wood.box(edge,face,x,v,.218,.019,.449,.018)
    }
    course(wood,paint,face,l-.137,r+.137,v,[
      [.252,.158],[.263,.231],[.289,.215],[.33,.293],[.365,.298],[.381,.022]
    ])
    wood.box(edge,face,w*.5,v+.269,.232,half*2+.245,.019,.018)
    wood.box(paint,face,w*.5,v-.273,.161,half*2+.223,.045,.112)
  }
  for(let i=0;i<bays;i++){
    const u=bw*(i+.5)
    if(Math.abs(entry.x-u)<entry.width)continue
    if(front.hasBay&&!projecting(front,i))continue
    if(!front.hasBay&&Math.abs(entry.x-u)>bw*2.1)continue
    windowCase(wood,letters,front,i,palette)
  }
  return true
}

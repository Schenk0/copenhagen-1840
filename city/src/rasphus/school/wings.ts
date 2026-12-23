import {face} from '../../frelsers/site'
import {type Frame} from '../../geometry'
import {cornice,plankDoor,shifted,shutters,sides,wall} from '../../mason'
import {course,raised,rod} from '../../moulding'
import {head,line,panel} from '../../nikolaj/masonry'
import {mezzanine} from '../../windows'
import {type Works,elevation,iron} from '../building'
import {dormer,pitch,stack} from '../tile'
import {depth,dwelling,front,prinsesse,stable,stalls,street,study} from './site'

const bone=0xd4c4a4,green=0x465747

function door(w:Works,f:Frame,x:number){
  const b=w.main.stone,t=w.joinery.wood
  const gap=1.147
  for(let i=0;i<6;i++){
    const h=(6-i)*gap/6
    b.box(i%2?0x958572:0xa2907a,f,x,h*.5,.087+.261*i,1.719,h,.449)
    w.joinery.stone.box(0xb19e85,f,x,h-.035,.267+i*.261,1.736,.079,.139)
  }
  for(const s of sides){
    const u=x+.791*s
    for(const j of [0,5]){
      const y=(6-j)*gap/6,n=.217+.261*j
      rod(w.joinery.iron,iron,f.pos(u,y-.031,n),f.pos(u,y+.836,n),.027,8)
      for(const h of [.121,.279,.758])w.joinery.iron.post(iron,f.point(u,n),y+h,y+h+.066,.056,.046,8)
    }
    rod(w.joinery.iron,iron,f.pos(u,gap+.833,.189),f.pos(u,gap/6+.833,1.531),.034,9)
    b.box(0xd0b890,f,x+.627*s,2.52,.092,.146,2.92,.261)
    raised(b,bone,f,x+s*.643,3.911,.156,.211,.299,.161,.037)
  }
  w.main.wood.box(green,f,x,2.532,.051,1.121,2.835,.169)
  t.box(0x251e19,f,x,3.643,.152,1.042,.493,.1)
  for(const u of [-.346,-.173,0,.173,.346])t.box(0xa3a182,f,x+u,3.643,.215,.031,.491,.039)
  for(const s of sides){
    for(const [y,h] of [[1.521,.452],[2.114,.441],[2.939,.83]]){
      const u=x+.271*s
      raised(t,0x354539,f,u,y,.14,.437,h,.063,.029)
      raised(t,0x57644e,f,u,y,.202,.391,h-.047,.049,.028)
    }
  }
  raised(w.trim.iron,0xa98545,f,x+.147,2.195,.214,.098,.279,.028,.023)
  rod(w.trim.iron,0xa98545,f.pos(x+.147,2.224,.227),f.pos(x+.147,2.224,.288),.026,8)
  rod(w.trim.iron,0xb38a43,f.pos(x+.147,2.224,.281),f.pos(x+.292,2.224,.281),.022,8)
  course(b,bone,f,x-.859,x+.859,4.117,[[-.227,.01],[-.196,.13],[-.066,.252],[.05,.323],[.131,.323],[.131,0]])
}

// The gable on the professor's house is four bays wide and off-centre.
// Its roof meets the ridge behind the dormer, above the library rooms.
function gable(w:Works,g:Frame,span:number,side:number,eave:number,knee:number,top:number,tint:number){
  const half=span*.5,p=g.pos
  const y=knee+.279,h=(top-knee)*.327
  const lights=side===0?[half-.419,half+.419]:[half]
  const width=side===0?.512:.614
  const b=w.main.get('render')
  const inset=half*(y+h-knee)/(top-knee)
  const foot=half*(y-knee)/(top-knee)
  panel(b,tint,g,[[0,knee],[foot,y],[span-foot,y],[span,knee]])
  panel(b,tint,g,[[inset,y+h],[half,top],[span-inset,y+h]])
  const l=lights[0]-width*.5,r=lights.at(-1)!+width*.5
  panel(b,tint,g,[[foot,y],[inset,y+h],[l,y+h],[l,y]])
  panel(b,tint,g,[[r,y],[r,y+h],[span-inset,y+h],[span-foot,y]])
  elevation(w,g,r-l,lights.map(x=>x-l),{start:l,foot:y,eave:y+h-.084,tone:tint,trim:0,plinth:false,
    rows:[{bottom:y,height:h,width,palette:0x735b42,room:mezzanine}]})
  const reach=side===0?depth*.5+.359:0
  for(const s of sides){
    const a=half+half*s
    for(const [off,d,r] of [[-.093,.049,.084],[.012,.094,.069],[.119,.174,.071]]){
      rod(w.main.stone,bone,p(a,knee+off,d),p(half,top+off,d),r,5)
    }
    if(!reach)continue
    const n=-.5*depth*(knee-eave)/(top-eave)
    b.tri(tint,p(a,knee,0),p(a,eave,0),p(a,knee,n),[0,20],[0,21],[-n*.366,20])
    w.main.roof.quad(0x9b563e,p(a,knee,.211),p(half,top,.211),p(half,top,-reach),p(a,knee,n),reach*.447,(top-knee)*.56)
  }
  if(reach)rod(w.main.stone,0xa75a40,p(half,top+.036,.216),p(half,top+.036,-reach),.104,9)
}

function library(w:Works){
  const breadth=study-dwelling,step=breadth/9
  const eave=8.338,top=14.268,tone=0xd9c298
  const rows=[
    {bottom:.321,height:1.021,width:.766,palette:0x655643},
    {bottom:2.101,height:1.791,width:.961,palette:0x72583d,room:2},
    {bottom:5.441,height:1.853,width:.984,palette:0x765d46,room:4},
  ]
  const yard=face(front,dwelling,front,study),road=face(street,study,street,dwelling)
  elevation(w,yard,breadth,9,{eave,tone,rows,id:460,omit:(j,i)=>i===3&&j!==2,trim:0})
  elevation(w,road,breadth,9,{eave,tone:0xddc499,rows,id:364})
  door(w,yard,3.5*step)
  const cross=shifted(yard,4*step,.367)
  const h=10.961
  elevation(w,cross,4*step,4,{foot:eave-.286,eave:h-.093,trim:0,plinth:false,tone,
    rows:[{bottom:8.712,height:1.599,width:.947,palette:0x665238,room:2}],id:522})
  gable(w,cross,4*step,0,eave,h,top,tone)
  cornice(w.main,yard,4*step,eave,bone)
  cornice(w.main,shifted(yard,8*step,0),step,eave,bone)
  for(const u of [4,8]){
    const x=u*step
    w.main.stone.box(0xc9ae87,yard,x,(h+eave)*.5-.154,.262,.137,h-eave+.39,.361)
  }
  for(const i of [1,-1]){
    const f=i>0?face(front,study,street,study):face(street,dwelling,front,dwelling)
    const knee=10.967
    elevation(w,f,depth,4,{eave,tone,rows,id:i>0?131:221,trim:0,omit:(j,k)=>i<0&&j<2&&k<2})
    const inset=depth*.5*(knee-eave)/(top-eave)
    const span=depth-2*inset
    elevation(w,f,span,2,{start:inset,eave:knee-.09,foot:eave+.021,tone,trim:0,plinth:false,id:i>0?773:667,
      rows:[{bottom:eave+.156,height:1.627,width:.894,palette:0x76573e,room:mezzanine}]})
    // The full gable slopes from the eaves. Frame two lights in the
    // narrower band below the attic shutter.
    for(const s of sides){
      const x=s>0?depth:0,q=x-s*inset
      panel(w.main.get('render'),tone,f,[[x,eave],[q,eave],[q,knee]])
      rod(w.main.stone,bone,f.pos(x,eave,.08),f.pos(q,knee,.08),.11,5)
    }
    gable(w,shifted(f,inset,0),span,i,eave,knee,top,tone)
  }
  pitch(w,shifted(yard,0,.321),{x:-.116,length:breadth+.232,depth:depth+.642,eave,rise:top-eave,tile:0x9b563e})
  for(const x of [1.315,breadth-1.621])stack(w,yard,x,-depth*.5,top+.083,0xd1bb93,.948)
  dormer(w,yard,1.921,eave+.541,-.603,0x9a8d75,true)
  dormer(w,road,6.419,eave+.551,-.578,0x928573)
}

function stallDoor(w:Works,f:Frame,x:number){
  const opening={x,r:.813,y:.09,spring:2.197,rise:.436}
  const chain=line(opening)
  panel(w.main.wood,0x2b221d,f,chain,.068)
  for(let i=0;i<12;i++){
    const u=(i-5.5)*.135
    const h=2.197+.442*Math.sqrt(1-(u/.816)**2)
    w.main.wood.box(i%2?green:0x4b5143,f,x+u,(h+.107)*.5,.117,.13,h-.107,.134)
  }
  head(w.main.stone,0xc3b093,f,opening,.018,.188,.107,.101,13)
  for(const s of sides){
    w.main.stone.box(bone,f,x+s*.914,1.11,.091,.205,2.207,.221)
    for(const y of [.302,1.237,2.068]){
      w.joinery.iron.box(iron,f,x+s*.557,y,.193,.644,.064,.043)
      w.joinery.iron.box(0x53463c,f,x+s*.853,y,.213,.069,.214,.046)
    }
  }
  w.main.wood.box(0x343e34,f,x,1.229,.189,1.655,.089,.056)
}

function infirmary(w:Works){
  const length=stable-prinsesse,bays=6,eave=8.01,tone=0xdbc69e
  const rows=[
    {bottom:1.181,height:1.591,width:1.217,palette:0x786146},
    {bottom:4.331,height:2.723,width:1.326,palette:0x736047,room:2},
  ]
  const inner=face(front,prinsesse,front,stable),outer=face(street,stable,street,prinsesse)
  elevation(w,inner,length,bays,{eave,tone,rows,id:684,omit:(j,i)=>j===0&&i>=4,trim:bone})
  elevation(w,outer,length,bays,{eave,tone,rows,id:384,trim:bone})
  for(const i of [4,5])stallDoor(w,inner,length*(i+.5)/bays)
  for(const [j,g] of [face(front,stable,street,stable),face(street,prinsesse,front,prinsesse)].entries())
    elevation(w,g,depth,4,{eave,tone,rows,id:263+j*31,trim:bone,omit:(k,i)=>!j&&k===0&&i===3})
  pitch(w,shifted(inner,0,.331),{x:-.304,length:length+.608,depth:depth+.662,eave,rise:3.757,hip:4.773,tile:0xa25c3c})
  stack(w,inner,length-4.825,-depth*.5,eave+3.983,0xd1bb91,.856)
  stack(w,inner,5.134,-depth*.5,eave+3.847,0xc4ad89,.772)

  const west=-100.347,long=front-west-.019,width=stalls-prinsesse,h=7.629
  const yard=face(west,stalls,front,stalls),road=face(front-.019,prinsesse,west,prinsesse)
  const storeys=[
    {bottom:1.025,height:1.512,width:1.057,palette:0x67543e},
    {bottom:4.972,height:1.907,width:1.187,palette:0x70553e,room:3},
  ]
  for(const [j,g] of [yard,road].entries()){
    const shade=j?0xd4bc97:0xd9c6a9
    elevation(w,g,long,15,{eave:h,tone:shade,rows:storeys,trim:bone,id:251-j*55,
      omit:(k,i)=>!k&&(!j?[2,7,12]:[5,10]).includes(i)})
    for(const i of j?[5,10]:[2,7,12])stallDoor(w,g,long*(i+.5)/15)
    for(const x of [8.942,19.294,29.746])dormer(w,g,x,h+.489,-.72,0x8c7555,true)
    for(const i of j?[1,8,12]:[4,10])shutters(w.joinery,g,long*(i+.5)/15,1.025,1.057,1.512,0x5b6254)
    for(let i=0;i<15;i++)w.joinery.stone.box(0xae9e87,g,long*(i+.5)/15,3.647,.045,.276,.204,.163)
    course(w.main.stone,0xcdbb9c,g,0,long,3.804,[[-.051,0],[-.042,.122],[.051,.122],[.062,0]])
  }
  const end=face(west,prinsesse,west,stalls)
  elevation(w,end,width,3,{eave:h,tone:0xbfa487,rows:storeys})
  pitch(w,shifted(yard,0,.341),{x:-.311,length:long+.638,depth:width+.682,eave:h,rise:4.619,hip:5.567,tile:0x8b4637})
  for(const u of [6.067,15.137,25.126,32.361])stack(w,yard,u,-width*.5,h+4.808,0xc6ac8a,.763)
  w.trim.drain(yard,long,7.23,148)
  w.trim.drain(road,long,13.421,382)
}

export function wings(w:Works){
  library(w)
  infirmary(w)
}

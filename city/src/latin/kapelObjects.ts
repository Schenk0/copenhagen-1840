import {along,dist,type Frame} from '../geometry'
import {archFace,bead,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {outline,sphere,turnings} from '../trinity/carving'
import {type Chapel,brass,cream,grey,iron,sandstone} from './craft'
import {lettering} from './inscriptions'
import {cross,portrait} from './kapelRelief'
import {arcade,end,north,outer,right,south,stride,threshold,westEdge,xAt} from './kapelSite'
import {chandelier} from './petriBronze'
import {axis,pt,side} from './petriSite'
import {tau} from './site'

const aged=0xb6a48c,black=0x392f2a,marble=0xd4c4ae,oak=0x533e2a

function medallion(w:Chapel,f:Frame,y:number,n:number,rx:number,ry:number,c:number){
  const p=(j:number)=>f.pos(rx*Math.sin(j*tau/32),y+ry*Math.cos(j*tau/32),n)
  for(let i=0;i<32;i++)w.body.stone.tri(c,f.pos(0,y,n),p(i),p(i+1))
  outline(w.body.stone,aged,f,0,y,n+.043,rx,ry,.122,28)
  outline(w.trim.stone,cream,f,0,y,n+.146,rx+.03,ry+.029,.063,27)
  for(let i=0;i<30;i++){
    const a=tau*i/30
    sphere(w.trim.stone,i%2?marble:sandstone,f,Math.sin(a)*(rx+.111),y+(ry+.111)*Math.cos(a),n+.128,.067,6,.086)
  }
}

function festoon(w:Chapel,f:Frame,x:number,y:number,n:number,span:number,drop:number){
  const p=(j:number)=>f.pos(x+span*(j/12-.5),y-drop*Math.sin(Math.PI*j/12),n)
  for(let j=0;j<12;j++){
    const a=p(j),b=p(j+1)
    rod(w.trim.stone,aged,a,b,.059,6)
    const u=x+span*((j+.489)/12-.5)
    sphere(w.fine.stone,cream,f,u,a[1]-.014+Math.sin(j*1.398)*.031,n+.054,.047,6)
    sphere(w.fine.stone,sandstone,f,u,b[1]+.049,n+.035,.043,6)
  }
}

function founder(w:Chapel,schupp:boolean){
  const {body,trim,fine}=w
  const x=xAt(schupp?4:5),n=(arcade+north)*.5
  const f=side(x,n,0,schupp?-1:1)
  const base=schupp?2.104:1.591
  body.stone.box(aged,f,0,1.341,.224,2.447,2.143,.211)
  const arc=archFace(f,0,.622,.914,.447)
  bead(body.stone,grey,arc,.011,.348,.183,18)
  body.stone.box(0x736356,f,0,.461,.36,1.821,.374,.087)
  for(let j=0;j<18;j++)body.stone.tri(0x736356,f.pos(0,.622,.414),arc(j*Math.PI/18,0,.414),arc((j+1)*Math.PI/18,0,.414))
  for(const s of sides){
    const u=1.106*s
    for(let i=0;i<4;i++){
      const v=.423+i*.309
      raised(body.stone,i%2?marble:aged,f,u,v,.214,.434,.303,.374,.053)
    }
    const p=(k:number)=>{
      const a=k*.493,r=.236-k*.011
      return f.pos(u+s*r*Math.cos(a),base-.202+r*Math.sin(a),.633)
    }
    for(let j=0;j<13;j++)rod(trim.stone,marble,p(j),p(j+1),.061,6)
    body.stone.box(grey,f,s*.983,2.887,.226,.221,2.862,.211)
    for(let i=0;i<8;i++){
      const h=base+.163+i*.243,d=1.141+.061*Math.sin(i*.793)
      sphere(trim.stone,i%2?aged:marble,f,s*d,h,.434,.159,7,.177)
      rod(trim.stone,marble,f.pos(s*d,h,.462),f.pos(.951*s,h+.181,.463),.063)
      sphere(fine.stone,cream,f,1.122*s,h+.084,.544,.061,6)
    }
    festoon(w,f,.56*s,base+.009,.519,.977,.173)
  }
  course(body.stone,marble,f,-1.288,1.288,base,[[-.093,.204],[-.098,.594],[-.041,.648],[.039,.669],[.072,.517],[.121,.132]])
  body.stone.box(grey,f,0,3.187,.183,1.911,2.344,.188)
  const y=schupp?3.274:2.746
  if(schupp){
    medallion(w,f,y,.372,.781,.784,0x29221e)
    portrait(w,f)
    body.stone.box(black,f,0,1.596,.426,1.761,.639,.121)
    lettering(trim.iron,brass,f,0,1.628,.492,'Heinrich Schupp',.089,1.462)
    lettering(trim.iron,brass,f,0,1.426,.49,'1690',.079,.633)
  }else{
    medallion(w,f,y,.477,.719,1.042,black)
    lettering(trim.iron,brass,f,0,3.092,.497,'Thomas Ocksen',.071,1.127)
    lettering(trim.iron,brass,f,0,2.851,.498,'Elisabeth Thofall',.064,1.143)
    for(let i=0;i<11;i++){
      const v=2.688-i*.049
      fine.iron.box(0x947854,f,0,v,.485,.891-.191*Math.cos(i*1.378),.013,.018)
    }
    for(let j=0;j<14;j++){
      const a=(j-6.5)*.136
      rod(trim.stone,j%2?marble:aged,f.pos(0,4.062,.481),f.pos(.467*Math.sin(a),4.063+.476*Math.cos(a),.418),.046,6)
    }
  }
  for(const s of sides){
    const u=.856*s,h=schupp?4.271:4.037
    const a=f.pos(u,h,.487),b=f.pos(.459*s,h+.292,.454)
    rod(trim.stone,aged,a,b,.124,7)
    sphere(trim.stone,cream,f,.464*s,h+.392,.499,.125,8,.146)
    sphere(trim.stone,marble,f,.933*s,h+.161,.473,.089,8,.213)
    rod(trim.stone,marble,f.pos(.567*s,h+.201,.538),f.pos(.26*s,h+.161,.561),.059)
    festoon(w,f,.563*s,h+.163,.317,.896,.213)
  }
  turnings(body.stone,aged,f,0,.297,[[4.331,.307],[4.493,.281],[4.597,.142],[4.746,.185],[4.867,.097]],13)
  sphere(trim.stone,marble,f,0,4.981,.284,.154,9)
}

function chest(w:Chapel,f:Frame,x:number,marble:boolean){
  const {body,trim}=w
  const colour=marble?0xc2b6ab:0x73563d,edge=marble?0xe0d4c1:0x95774e
  const b=marble?body.stone:body.iron
  const u=.511,d=1.261
  for(const q of sides)for(const s of sides)sphere(b,edge,f,x+q*.409,.451,d+s*1.072,.121,7,.174)
  b.box(colour,f,x,.853,d,u*2,.674,2.417)
  for(const y of [.589,1.243]){
    b.box(edge,f,x,y,d,1.176,.139,2.556)
    trim.stone.box(colour,f,x,y+.094,d,1.144,.071,2.51)
  }
  for(const s of sides){
    const p=f.pos
    b.quad(colour,p(x+u*s,1.269,d+1.228),p(x+u*s,1.269,d-1.228),p(x+.314*s,1.544,d-1.007),p(x+.314*s,1.544,d+1.007))
    b.quad(colour,p(x-u,1.269,d+s*1.228),p(x+u,1.269,d+s*1.228),p(x+.314,1.544,d+s*1.007),p(x-.314,1.544,d+s*1.007))
  }
  b.box(colour,f,x,1.551,d,.693,.044,2.065)
  outline(trim.iron,edge,f,x,.889,.004,.252,.198,.045,12)
}

function seats(w:Chapel,f:Frame){
  const {body,trim}=w
  body.wood.box(oak,f,0,.742,.453,3.892,.081,.528)
  body.wood.box(oak,f,0,1.123,.174,3.903,.887,.092)
  body.wood.box(0x876349,f,0,1.554,.169,3.927,.091,.149)
  for(let i=-3;i<=3;i++){
    const x=.536*i
    raised(trim.wood,0x684a34,f,x,1.161,.222,.498,.634,.067,.028)
    if(i%3===0)for(const q of sides)body.wood.box(oak,f,x,.507,.439+.19*q,.093,.494,.108)
  }
}

function monuments(w:Chapel){
  for(const west of [true,false]){
    const a=pt(outer(west,north),north),b=pt(outer(west,end),end)
    const f=west?along(b,a):along(a,b),len=dist(a,b)
    for(let j=0;j<8;j++){
      const u=(j+.5)*len/8
      const c=j%3===0?aged:grey
      w.body.stone.box(c,f,u,.567,.756,1.419,.583,.594)
      w.body.stone.box(cream,f,u,.827,.756,1.498,.121,.623)
      if(!west&&j===0){
        raised(w.body.stone,aged,f,u,2.353,.531,1.841,2.932,.212,.064)
        const g=side(outer(false,north+1.264),north+1.264,0,1)
        cross(w,g)
        medallion(w,g,2.231,1.132,.456,.549,cream)
        for(const s of sides)festoon(w,g,s*.316,1.628,1.116,.765,.178)
        continue
      }
      const top=2.321+.161*(j%3)
      raised(w.body.stone,j%2===0?marble:0x797064,f,u,.876+top*.5,.481,1.412,top,.157,.067)
      raised(w.trim.stone,c,f,u,1.877,.646,1.191,1.704,.064,.046)
      outline(w.trim.stone,sandstone,f,u,2.889,.718,.313,.253,.057,12)
      for(let i=0;i<8;i++)w.fine.iron.box(0x68594a,f,u,2.248-.106*i,.715,.939-.191*Math.cos(j+i*1.521),.027,.023)
    }
  }
}

function terminal(w:Chapel,west:boolean){
  const {body,trim}=w
  const n=24.166,x=west?westEdge(n)+.627:right-.568
  const f=west?side(x,n,.1347,-.9909):side(x,n,0,1)
  const h=3.158,r=west?1.434:1.291
  const arch=archFace(f,0,h,r,1.2),c=west?grey:cream
  const p=f.pos
  for(let i=0;i<20;i++)body.wood.tri(west?0x3e3734:oak,p(0,h,.046),arch(i*Math.PI/20,0,.046),arch((i+1)*Math.PI/20,0,.046))
  bead(body.stone,c,arch,0,-.071,.223,20)
  bead(trim.stone,marble,arch,.173,-.031,.277,20)
  for(const s of sides){
    body.stone.box(c,f,(r+.12)*s,1.736,.021,.339,3.007,.278)
    body.stone.box(sandstone,f,(r+.127)*s,h-.028,.068,.423,.157,.377)
  }
  if(west){
    body.stone.box(0x392f2a,f,0,1.671,.053,2*r,h-threshold,.101)
    for(let i=-10;i<=10;i++){
      const u=i*r/10
      const top=h+1.201*Math.sqrt(1-(i/10)**2)
      body.iron.box(iron,f,u,(threshold+top)*.5,.171,.039,top-threshold,.041)
      if(i%2!==0)outline(trim.iron,0x806848,f,u,2.911,.202,.107,.166,.024,12)
    }
    for(const y of [.413,1.221,2.431,h])body.iron.box(iron,f,0,y,.181,r*2,.056,.092)
    outline(trim.stone,cream,f,0,4.871,.146,.381,.331,.077)
    for(const s of sides)festoon(w,f,s*.771,4.101,.243,.943,.263)
  }else{
    for(const s of sides){
      const u=r*.5*s
      body.wood.box(0x654a31,f,u,1.717,.024,r,2.919,.177)
      for(const y of [.959,2.388])raised(trim.wood,0x503820,f,u,y,.109,r-.217,1.177,.103,.071)
      for(const y of [1.451,1.807])trim.iron.box(iron,f,s*(r-.288),y,.203,.577,.071,.089)
      sphere(trim.iron,brass,f,s*.154,1.584,.245,.052,7)
    }
    course(body.wood,oak,f,-r-.209,r+.209,h,[[-.128,-.093],[-.078,.172],[.071,.251],[.149,.212],[.175,-.051]])
    for(let j=0;j<8;j++)rod(trim.iron,iron,p(0,h,.156),arch(j*Math.PI/7,0,.146),.034)
  }
}

export function fittings(w:Chapel){
  terminal(w,true)
  terminal(w,false)
  founder(w,true)
  founder(w,false)
  monuments(w)
  for(const i of [1,6,8])seats(w,side(xAt(i+.5),south+.699,1,0))
  const f=side(xAt(1.5),north-.728,-1,0)
  for(const s of sides)chest(w,f,s*stride*.205,s<0)
  for(const i of [1,2,3,5,6,7,8,9]){
    const parts=i%3===0?12:8
    chandelier(w,xAt(i+.5),24.177,3.319+(i%3)*.131,parts===8?.666:.831,false,parts)
  }
  for(let i=0;i<10;i++){
    if(i===4)continue
    for(const s of sides){
      const x=xAt(i+.5)+s*stride*.236,n=25.774
      w.body.stone.box(0x847465,axis,x,threshold-.057,n,1.843,.132,1.169)
      for(let j=-2;j<=2;j++)w.body.wood.box(j%2?0x6a4830:0x684d39,axis,x+.337*j,threshold-.023,n,.332,.076,1.01)
      for(const q of sides)w.trim.iron.box(iron,axis,x,threshold+.016,n+.321*q,1.694,.016,.063)
    }
  }
}

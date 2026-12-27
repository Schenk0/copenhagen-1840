import type {Group} from 'three'
import {along,dist,type Frame} from '../geometry'
import {Work,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,ivory} from '../nyhavn/lodging/joinery'
import {Textiles} from '../nyhavn/lodging/textiles'
import {panelling} from '../openShop'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {copper,heart,iron,oak,pressFrame,stain} from './machine'
import {axis,bench,ceil,centre,entry,floor,point,pos,room,steps} from './plan'
import {mansard} from './roof'
import {green,street} from './street'

const {left,right,front,back}=room
export const inkWall=along(point(left,0),point(left,1))
export const paperWall=along(point(right,0),point(right,-1))
const wall=0x94a9a0,edging=0x58695d,cypress=0x4a6155
const drawer=0xa4683b,walnut=0x6a462e,paper=0xeeddbf

function studio(work:YardWork){
  const {body,trim}=work
  const plaster=body.get('whitewash')
  const x=(left+right)*.5,d=(front+back)*.5,w=right-left
  plaster.box(0xeee7d8,axis,x,ceil+.074,-d,w,.148,back-front+.261)
  for(const u of [left-.103,right+.103]){
    plaster.box(wall,axis,u,(ceil+floor)*.5,-d,.206,ceil-floor,back-front+.208)
  }
  const planks=body.get('floorboards')
  const threshold=entry.x+entry.w*.5
  for(const [l,r,a] of [[left,threshold,steps.end],[threshold,right,front]]){
    const b=back+.117
    planks.quad(0xf2bc82,pos(l,floor,a),pos(l,floor,b),pos(r,floor,b),pos(r,floor,a),(r-l)*.412,(b-a)*.427)
    body.wood.box(0xac733e,axis,(l+r)*.5,floor-.087,-(a+b)*.5,r-l,.165,b-a)
  }
  body.wood.box(oak,axis,entry.x,floor-.026,-steps.end,entry.w,.062,.047)
  const corners=[point(left,front),point(left,back),point(right,back),point(right,front)]
  for(let i=0;i<4;i++){
    const a=corners[i],b=corners[(i+1)%4]
    const f=along(a,b),u=dist(a,b)
    course(plaster,chalk,f,0,u,ceil,[[-.12,0],[-.12,.041],[-.091,.055],[-.066,.084],[-.059,.128],[0,.138]])
    trim.wood.box(edging,f,u*.5,ceil-.206,.009,u,.022,.018)
    if(i===3)continue
    trim.wood.box(cypress,f,u*.5,floor+.091,.025,u,.182,.056)
    trim.wood.box(edging,f,u*.5,floor+.183,.043,u,.033,.061)
  }
  panelling(trim,point(left,steps.end),point(left,3.126),floor,.731,0xc3b99e,0xd7cbb0)
  panelling(trim,corners[1],corners[2],floor,.673,0xbfb799,0xe3d3b1)
  for(const z of [1.804,5.896,9.961]){
    beam(body.wood,0xd0c3a5,pos(left,ceil-.063,z),pos(right,ceil-.063,z),.178,.172,.014)
  }
}

function counter({body,trim}:YardWork){
  const f=along(point(7.452,1.138),point(2.171,1.138))
  const width=5.281,top=floor+.825
  body.wood.box(green,f,width*.5,top-.438,-.359,width-.071,.781,.692)
  for(let i=0;i<7;i++){
    const x=(i+.5)*width/7
    raised(trim.wood,edging,f,x,top-.421,-.024,width/7-.018,.681,.044,.017)
    raised(trim.wood,cypress,f,x,top-.421,.017,width/7-.094,.589,.028,.011)
    trim.iron.box(brass,f,x+.239,top-.404,.046,.039,.096,.011)
  }
  body.wood.box(heart,f,width*.5,top-.032,-.338,width,.064,.741)
  body.wood.box(walnut,f,width*.5,top-.084,-.014,width,.042,.098)
}

function drawingTable({body,trim}:YardWork){
  const {x,d,w,span,y}=bench
  for(const s of sides){
    const u=x+s*(w*.5-.168)
    for(const t of sides){
      const z=d+t*(span*.5-.122)
      beam(body.wood,heart,pos(u,floor,z),pos(u,y-.062,z),.118,.113,.009,axis)
      rod(trim.iron,iron,pos(u,y-.148,z+.072*t),pos(u,y-.148,z+.019*t),.013)
    }
    body.wood.box(heart,axis,u,floor+.137,-d,.089,.092,span-.23)
    body.wood.box(heart,axis,u,y-.124,-d,.081,.132,span-.23)
    body.wood.box(oak,axis,x,y-.143,-d+s*(span*.5-.122),w-.327,.165,.093)
  }
  beam(body.wood,walnut,pos(x-w*.5+.068,floor+.155,d),pos(x+w*.5-.068,floor+.155,d),.081,.122,.009)
  for(let i=0;i<4;i++){
    const z=d+span*(i-1.5)/4
    beam(body.wood,[0xb88554,0xc89155,0xd1995c,0xbd8756][i],pos(x-w*.5,y-.032,z),pos(x+w*.5,y-.032,z),span/4-.002,.064,.003)
  }
}

export const inkingHeight=floor+.986
function dresser({body,trim}:YardWork){
  const f=inkWall,h=inkingHeight,x=4.978
  body.wood.box(heart,f,x,h-.035,.372,3.714,.07,.763)
  for(let i=0;i<4;i++){
    const u=x+(i-1.5)*.903
    body.wood.box(walnut,f,u,h-.421,.321,.893,.73,.604)
    raised(trim.wood,oak,f,u,h-.503,.611,.855,.519,.029,.012)
    raised(trim.wood,drawer,f,u,h-.503,.639,.766,.442,.022,.011)
    raised(trim.wood,heart,f,u,h-.148,.617,.859,.172,.034,.014)
    trim.iron.box(brass,f,u,h-.148,.652,.113,.052,.014)
    rod(trim.iron,iron,f.pos(u-.039,h-.153,.688),f.pos(u+.039,h-.153,.688),.013)
    for(const s of sides)trim.wood.post(stain,f.point(u+s*.368,.533),floor,h-.745,.044,.038)
  }
  // Fire pan, grate and copper plate warming beside the wiping slab.
  body.iron.post(iron,f.point(6.141,.387),h,h+.263,.203,.241,14)
  trim.iron.post(copper,f.point(6.141,.387),h+.248,h+.271,.252,.252,14)
  for(const s of sides)rod(trim.iron,iron,f.pos(6.141+s*.116,h+.288,.146),f.pos(6.141+s*.116,h+.288,.637),.019)
  body.iron.box(0xc67649,f,6.142,h+.314,.394,.337,.013,.434)
  body.stone.box(0x494848,f,4.145,h+.013,.394,1.086,.026,.562)
  trim.iron.box(0xb76745,f,4.019,h+.032,.403,.387,.012,.481)
}

function shelves({body,trim}:YardWork,f:Frame,a:number,width:number,columns:number,c:number){
  const x=a+width*.5,w=width/columns,h=floor+2.348
  body.wood.box(0x563623,f,x,floor+1.179,.053,width,2.319,.072)
  for(let i=0;i<=columns;i++){
    body.wood.box(c,f,a+w*i,floor+1.194,.273,.058,2.317,.493)
  }
  body.wood.box(c,f,x,h,.279,width+.137,.117,.573)
  body.wood.box(heart,f,x,h-.083,.49,width+.084,.052,.113)
  body.wood.box(heart,f,x,floor+.068,.256,width+.056,.136,.536)
  for(let i=0;i<columns;i++){
    const u=a+w*(i+.5)
    body.wood.box(walnut,f,u,floor+.534,.268,w-.044,.804,.421)
    for(let j=0;j<4;j++){
      const y=floor+.235+j*.198
      raised(trim.wood,i%2?drawer:oak,f,u,y,.462,w-.082,.187,.053,.013)
      trim.iron.box(brass,f,u,y,.518,.137,.063,.011)
      trim.wood.box(ivory,f,u,y,.526,.104,.042,.007)
      for(const s of sides)trim.iron.box(brass,f,u+s*w*.301,y,.535,.077,.034,.038)
    }
    for(let j=0;j<3;j++){
      const y=floor+.947+j*.446
      body.wood.box(c,f,u,y-.021,.271,w-.031,.043,.481)
      // Parcels of sheets lying flat between pasteboard covers.
      for(let k=0;k<(1+(i*3+j)%4);k++){
        const d=.037*Math.cos(i*13+j*3+k),up=y+k*.088
        trim.wood.box(k%2?0xd4c09c:paper,f,u+d,up+.039,.286,w*.71,.077,.392)
        trim.wood.box([0x6e4534,0x44615d,0x975e43][j],f,u+d,up+.081,.292,w*.75,.013,.413)
        trim.wood.box(0xc19364,f,u+w*.18+d,up+.037,.49,.032,.088,.019)
      }
    }
  }
}

function washstand({body,trim}:YardWork){
  const x=7.059,d=10.488,w=.754
  body.wood.box(cypress,axis,x,floor+.402,-d,w,.794,1.411)
  for(const z of [10.178,10.825]){
    raised(trim.wood,edging,paperWall,-z,floor+.415,.447,.586,.634,.041,.013)
    raised(trim.wood,green,paperWall,-z,floor+.415,.483,.515,.536,.022,.012)
    trim.iron.box(brass,paperWall,-z,floor+.636,.519,.058,.053,.017)
  }
  body.stone.box(0xcebe99,axis,x,floor+.83,-d,w+.061,.067,1.468)
}

function blinds(work:YardWork){
  const cloth=new Textiles()
  for(const [x,open] of [[1.179,.167],[3.059,.423],[4.864,.231],[6.701,.541]]){
    const y=ceil-.321
    rod(work.trim.iron,brass,pos(x-.751,y,10.97),pos(x+.751,y,10.97),.019)
    for(const s of sides){
      rod(work.trim.iron,brass,pos(x+.635*s,y,11.377),pos(x+.635*s,y,10.97),.015)
      rod(work.trim.iron,stain,pos(x+.624*s,y,10.97),pos(x+.624*s,y-.731,10.97),.003,4)
    }
    cloth.patch(0xe4cfa4,17,7,[1.317,open],(u,v)=>pos(x+1.317*(u-.5),
      y-v*(open+.037*Math.sin(Math.PI*u))-.017*Math.cos(8*v),
      10.97+.019*Math.cos(65*u)-.062*Math.sin(v*.5*Math.PI)),0,.622)
  }
  cloth.finish(work.trim.group)
}

export function house(parent:Group){
  const work={body:new Work(),trim:new Work()}
  street(work)
  mansard(work)
  work.body.finish(parent,'Myntergade 130',centre,273)
  work.trim.finish(parent,'Trykkeriets Vinduer',centre,58)
  const interior={body:new Work(),trim:new Work()}
  studio(interior)
  counter(interior)
  drawingTable(interior)
  pressFrame(interior.body)
  dresser(interior)
  shelves(interior,inkWall,7.828,2.988,3,edging)
  shelves(interior,paperWall,-7.594,5.33,5,green)
  washstand(interior)
  blinds(interior)
  interior.body.finish(parent,'Kobbertrykkeriet',centre,67)
  interior.trim.finish(parent,'Papirer og Plader',centre,27)
}

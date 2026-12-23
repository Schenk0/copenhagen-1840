import {Group} from 'three'
import {along,dist,frame,type Frame} from '../geometry'
import {sash,shifted,sides,wall,Work} from '../mason'
import {gabled} from '../holmen/yard/exterior'
import {house} from '../holmen/yard/plan'
import {deck} from '../defence/topography'
import {smock} from '../defence/smock'
import {blades} from '../defence/sails'
import {plank,platform} from '../defence/undermill'
import {pt} from '../frelsers/site'
import {type Exterior,type YardWork,buildWing,front} from '../wing'
import {southernMills} from './site'
import {engine,bake,mills,sacks} from './works'

const lift=2.267
const wood=0x5c4131,sand=0xdfc693,light=0xe0ceac
// Above the slope the three-storey brick lower mill has eight faces,
// with a projecting timber gallery carrying the winch and cap ladder.
function octagon({body,trim}:YardWork,axis:Frame){
  const high=platform-.153,base=deck-lift
  const side=5.878*Math.tan(Math.PI/8)
  const lime=body.get('render')
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    const f=shifted(frame(axis.point(0,0),axis.dx*Math.cos(a)+axis.dz*Math.sin(a),axis.dz*Math.cos(a)-axis.dx*Math.sin(a)),0,5.878)
    body.stone.box(0x95816e,f,0,base+.041,-.096,side*2+.05,.883,.316)
    const door=i===3||i===7
    let low=base+.338
    if(door){
      plank({body,trim},f,base+.069,2.38,2.308,wood)
      body.stone.box(light,f,0,base+2.453,.036,2.817,.194,.236)
    }
    for(let j=door?1:0;j<3;j++){
      const y=base+.883+j*2.589
      for(const x of [-1,1])wall(lime,sand,f,x*(side+.438)/2-(side-.438)/2,x*(side+.438)/2+(side-.438)/2,y,y+1.153)
      wall(lime,sand,f,-side,side,low,y)
      sash(body,trim,f,{x:0,y,width:.876,h:1.153,id:786+14*i+j,frame:0xbba880,small:true})
      low=y+1.153
    }
    wall(lime,sand,f,-side,side,low,high)
    for(const y of [base+2.667,base+5.33]){
      for(const s of sides){
        trim.iron.box(0x454239,f,s*1.397,y,.033,.062,.56,.052)
        trim.iron.box(0x544633,f,s*1.397,y,.038,.231,.068,.063)
      }
    }
    body.wood.box(wood,f,0,high-.188,.048,side*2+.038,.281,.195)
  }
}

function steam(w:YardWork){
  const {body,trim}=w
  const {face:f,p}=engine
  const rows:Exterior['rows']=[[1.231,2.302],[4.282,5.351],[7.356,8.615],[10.49,11.774]]
  const style:Exterior={family:'render',colour:0xe0cfaa,sash:0xb5ab92,cap:light,wood,bays:3,rows}
  for(let i=0;i<4;i++){
    const a=p[i],b=p[(i+1)%4]
    const end=!(i%2),g=along(a,b),l=dist(a,b)
    front(w,g,l,12.76,{...style,bays:end?3:6,door:i===1?[2]:undefined},932+i*43)
    if(!end)continue
    const a1=shifted(g,l/2,.016)
    plank(w,a1,12.591,1.617,2.159,0x806144)
    for(const s of sides){
      const x=l*.5+s*2.215
      body.wood.box(0x3e3732,g,x,13.453,.037,.97,1.091,.056)
      for(let j=0;j<3;j++){
        trim.wood.box(light,g,x+(j-1)*.477,13.453,.076,.065,1.161,.046)
        trim.wood.box(light,g,x,13.453+(j-1)*.518,.08,1.087,.064,.043)
      }
    }
    body.wood.box(wood,g,l*.5,15.123,.463,.176,.208,1.413)
    trim.iron.post(0x443c32,g.point(l*.5,1.04),14.746,15.06,.067)
  }
  gabled(w,house(p[1],p[2],dist(p[0],p[1])),12.764,4.528,0xa35335,style.colour)
  const x=4.825,n=-12.94,y=23.484
  const kiln=body.get('straw')
  for(let j=0;j<13;j++){
    const s=1.722-j*.028
    kiln.box(j>10?0xb39973:0xc9a578,f,x,10.99+(j+.5)*.961,n,s,.988,s)
  }
  for(const h of [18.697,21.047,22.764,23.266]){
    const s=h>22?1.671:1.528
    body.stone.box(h>23?0x746352:0xaa8863,f,x,h,n,s,.163,s)
  }
  body.iron.box(0x514138,f,x,y,n,1.47,.12,1.47)
  const e:Exterior={family:'render',colour:0xd9bf8c,wood,sash:0xd9cdae,bays:4,rows:[[1.3,2.455],[6.282,7.653]]}
  buildWing(w,bake,{front:e,back:e,end:{...e,bays:3},roof:{high:8.616,rise:3.093,tile:0xa95d37,hip:.19,dormers:[3.875]}},369)
  plank(w,shifted(bake.face,2.214,.076),deck-.084,3.126,2.619,0x67513e)
  const side:Exterior={family:'straw',colour:0xc5ac88,sash:0xb2a47f,wood,bays:8,rows:[[1.273,2.41]]}
  buildWing(w,sacks,{front:{...side,door:[2,5]},back:side,end:{...side,bays:2},roof:{high:3.562,rise:3.012,tile:0x894834,hip:.487}},728)
}
export const millChimney=engine.face.pos(4.825,23.551,-12.94)

export function millYards(parent:Group){
  const work={body:new Work(),trim:new Work()}
  steam(work)
  work.body.finish(parent,'Dampmøllen',engine.face.point(6,-8),1284)
  work.trim.finish(parent,'Dampmøllen · jern',engine.face.point(6,-8),131)
  const turn=mills.map((mill,j)=>{
    const house={body:new Work(),trim:new Work()},id=[4,6,7][j]
    const at=pt(...southernMills[j])
    const level=new Group()
    if(j===0)level.position.y=lift
    parent.add(level)
    smock(house,mill,id,j===0?octagon:undefined)
    house.body.finish(level,mill.name,at,1845)
    house.trim.finish(level,mill.name+' · galleriet',at,168)
    return blades(level,mill,id)
  })
  return (time:number)=>{for(const spin of turn)spin(time)}
}

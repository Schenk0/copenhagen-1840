import type {Group} from 'three'
import {casement} from '../casement'
import {along,dist,type Frame} from '../geometry'
import {cornice,sash,shutters,sides,wall,Work} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {fanlight,glass,warehouse as warehouseRoom} from '../windows'
import {front,type YardWork} from '../wing'
import {eaves,house,loft,range,roofs} from './roofs'
import {plot} from './plan'
import {warehouse} from './warehouse'

const stone=0xe6d6b7,iron=0x493d35,paint=0x426054
const plinth=1.043

function cellar({body,trim}:YardWork,f:Frame,o:Hole){
  const {x,w,y,h}=o
  recess(body.stone,f,o,0x645341,.221)
  body.wood.box(0x2a241b,f,x,y+h*.5,-.221,w,h,.031)
  trim.stone.box(0x9a876f,f,x,y-.033,-.071,w+.099,.068,.254)
  for(let i=-3;i<=3;i++)trim.iron.box(iron,f,x+i*w*.13,y+h*.5,-.042,.029,h,.051)
  trim.iron.box(iron,f,x,y+h*.53,-.028,w,.046,.039)
}

function carriage({body}:YardWork,f:Frame,x:number){
  const p=f.pos
  dress(f)('brogadePort',x,0,0)
  // Fit the spandrels to the actual curve over the two gate leaves.
  const at=(t:number,top:boolean)=>p(x+1.23*Math.cos(t),top?3.42:2.56+.858*Math.sin(t),0)
  for(let j=0;j<20;j++){
    const a=j*Math.PI/20,b=(j+1)*Math.PI/20
    body.get('render').quad(house,at(a,false),at(a,true),at(b,true),at(b,false))
  }
  // The deep backing remains behind the fan and closed doors at distance.
  const left=x-1.23,right=x+1.23
  body.wood.box(0x2b3d33,f,x,1.725,-.427,2.55,3.478,.055)
  glass(body.panes,paint,182,p(left,2.538,-.362),p(left,3.42,-.362),
    p(right,3.42,-.362),p(right,2.538,-.362),fanlight)
  body.stone.box(0x8a8275,f,x,.011,-.115,2.55,.079,.539)
}

function aired({body,trim}:YardWork,f:Frame,o:Hole){
  const {x,y,w,h}=o
  // Keep the glazed leaves and the gathered linen in the close batch.
  wall(body.wood,0x44332a,f,x-w,x+w,y-.387,y+h+.619,-.534)
  casement({body:trim,trim},f,o,.531,true)
  for(const s of sides){
    const at=(i:number,j:number)=>{
      const t=i/8,v=j/5
      const width=.109+.48*Math.abs(v-.391)
      return f.pos(x+s*(w*.5-width*t),y+.061+v*(h-.128),-.357+.046*Math.sin(t*15+v))
    }
    for(let i=0;i<8;i++)for(let j=0;j<5;j++)
      trim.get('whitewash').quad(0xefddb9,at(i,j),at(i,j+1),at(i+1,j+1),at(i+1,j),.1,.35)
  }
}

function residence(w:YardWork,f:Frame,length:number,street:boolean){
  const {body,trim}=w
  const bay=length/6,p=f.pos,put=dress(f)
  const openings:Hole[]=[],below:Hole[]=[]
  const door=bay
  if(street){
    const o={x:door,y:-.09,h:3.51,w:2.46}
    openings.push(o)
    below.push(o)
    carriage(w,f,door)
  }
  for(const [floor,[y,h]] of [[1.521,2.187],[4.943,2.279],[8.432,1.753]].entries()){
    const width=street?1.073:1.168
    for(let i=0;i<6;i++){
      if(street&&!floor&&i<2)continue
      const x=bay*(i+.5),id=195+floor*12+i+(street?0:6)
      const frame=street?0xd4caaf:0xe5dcc4
      const o={x,y,h,w:width}
      openings.push(o)
      if(street?floor===1&&i===3:floor===2&&i===2)aired(w,f,o)
      else sash(body,trim,f,{x,width,y,h,id,frame,small:true})
      if(floor===1){
        put('brogadeLintel',x,y+h,0)
        for(const s of sides)trim.stone.box(stone,f,x+s*(width*.5+.047),y+h*.5,.034,.099,h+.083,.107)
        body.stone.box(stone,f,x,y-.127,.072,width+.267,.179,.235)
      }
      if(!floor){
        const o={x,y:.219,h:.566,w:width-.097}
        below.push(o)
        cellar(w,f,o)
        if(i===4||(!street&&i===1))shutters(trim,f,x,y,width,h,paint)
      }
    }
  }
  pierced(body.stone,f,length,0x918275,plinth,below)
  pierced(body.get('render'),f,length,house,eaves,openings,plinth)
  for(const [l,r] of street?[[0,door-1.24],[door+1.24,length]]:[[0,length]])
    body.stone.box(0xbdaa8a,f,(l+r)*.5,plinth+.004,.031,r-l,.143,.171)
  // A pale channel through the full width of the corner in Grove's photograph.
  course(body.stone,stone,f,-.021,length+.023,4.127,[
    [-.043,-.021],[-.043,.079],[0,.144],[.167,.144],[.205,.218],[.268,.218],[.341,-.024]
  ])
  body.stone.box(0xe4cfab,f,length*.5,7.994,.019,length,.123,.119)
  if(street){
    cornice(body,f,length,eaves-.091,stone,true)
    const x=length-.218
    for(const [a,b,n,m] of [[.217,10.618,.139,.139],[10.618,11.081,.139,.478],[.217,.108,.139,.316]])
      rod(body.iron,0x65594d,p(x,a,n),p(x,b,m),.063,8)
    for(let y=.4;y<10.61;y+=1.983)rod(trim.iron,iron,p(x,y,.139),p(x,y+.059,.139),.077,9)
  }else cornice(body,f,length,eaves-.037,stone)
}

export function brogadeQuay(group:Group){
  const [a,b,c,d]=plot
  const w={body:new Work(),trim:new Work()}
  const quay=along(a,b),length=dist(a,b)
  const split=quay.point(range,0),rear=along(d,c).point(range,0)
  residence(w,along(d,a),dist(d,a),true)
  residence(w,quay,range,false)
  warehouse(w,along(split,b),length-range,eaves,loft)
  // Narrow yard between this property and the next houses.
  front(w,along(rear,d),range,eaves,{family:'render',colour:0xc9ae81,bays:6,
    rows:[[1.51,3.674],[4.937,7.233],[8.416,10.132]],door:[4]},236)
  front(w,along(c,rear),dist(c,rear),eaves,{family:'straw',colour:loft,bays:7,
    rows:[[.95,2.108],[3.32,4.717],[6.02,7.269],[8.547,9.786]],door:[3],room:warehouseRoom},267)
  // The end wall continues the old boundary behind the neighbouring plot.
  wall(w.body.get('straw'),loft,along(b,c),0,dist(b,c),-.094,eaves)
  roofs(w,[a,split,rear,d],false)
  roofs(w,[split,b,c,rear],true)
  w.body.finish(group,'Brogade 1',[615,269],670)
  // Keep the shutters and hoist visible from the yard across the water.
  w.trim.finish(group,'Brogade 1 · snedkerarbejde',[615,269],183)
}

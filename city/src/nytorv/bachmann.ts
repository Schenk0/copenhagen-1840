import {along,dist,type Frame,type P} from '../geometry'
import {type Chapel,gable} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {sash,shifted,sides,wall} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {tongue} from '../trinity/carving'
import {house,type Storeys,stringCourse} from './houses'
import {bachmann,chamfer} from './northPlan'
import {anta} from './order'

const warm=0xd4c9b8,marble=0xefe6d4,soot=0xa69b87
const apron=2.946,neck=13.276,top=14.651
export const bachmannRows:Storeys=[[3.63,5.984],[7.542,9.74],[11.399,13.114]]

function giant(w:Chapel,f:Frame,x:number){
  const u=1.178
  anta(w,f,x,apron,neck,u)
  const h=neck-.812
  dress(f)('ionic',x,h,.051,0,[1.515,1.52,.766],0,0,0xfff3e5)
  w.body.stone.box(marble,f,x,neck-.082,.228,1.538,.161,.574)
}

function scrolls(w:Chapel,f:Frame,l:number,r:number){
  const y=10.496
  w.body.stone.box(0xbdb3a3,f,(l+r)*.5,y,.041,r-l,.419,.146)
  for(const s of sides)w.trim.stone.box(marble,f,(l+r)*.5,y+s*.236,.092,r-l,.067,.227)
  // Repeating running-dog frieze below the upper lights.
  const count=5,span=(r-l)/count
  for(let i=0;i<count;i++){
    const u=l+span*(i+.5)
    tongue(w.trim.stone,marble,f,u,y,.148,
      [[-.225,-.155],[-.186,.042],[-.117,.12],[-.011,.141],[.083,.113],
        [.143,.041],[.133,-.049],[.086,-.097],[.006,-.091],[-.031,-.052],[-.025,-.009],[.017,.008]],.024)
    rod(w.trim.stone,marble,f.pos(u-.16,.047+y,.146),f.pos(u+.225,y-.155,.146),.024)
  }
}

function pediment(w:Chapel,f:Frame,u:number){
  const half=5.766,rise=2.149
  gable(w.body,f,u,top+.136,.371,half,rise,warm,1.11)
  const peak=top+rise+.128
  for(const s of sides){
    const base=top+.123
    const a=f.pos(u+s*half,base,.317),b=f.pos(u,peak,.317)
    w.body.stone.tri(warm,a,b,f.pos(u,peak,-3.131))
    w.body.stone.tri(warm,a,f.pos(u,peak,-3.131),f.pos(u+s*half,base,-.611))
    for(let i=0;i<11;i++){
      const v=(i+.413)/11
      w.trim.stone.box(marble,f,u+s*v*half,peak-v*rise-.096,.513,.169,.133,.217)
    }
  }
  course(w.trim.stone,marble,f,u-half-.106,u+half+.106,top,[[-.227,.061],[-.213,.511],[-.072,.593],[.032,.677],[.106,.624],[.147,.017]])
}

export function porticoFront(w:Chapel){
  const {f,l,line}=house(w,bachmann,{
    id:6,rows:bachmannRows,bays:[{x:1.886,w:1.393},{x:5.702,w:1.357},{x:8.858,w:1.357},
      {x:12.017,w:1.357},{x:15.307,w:1.393}],
    high:top,cellar:2.859,shade:0xd9d3c4,paint:0x343b37,sash:0xe9e7da,edge:marble,formal:true,
    basementDoor:0,gate:{spring:4.256,rise:1.54,paint:0x353934},
    surround:(i,k)=>(i===0||i===4)&&k>0,arch:(i,k)=>(i===0||i===4)&&k===1,
    roof:{tile:0x795044,rise:5.578,hip:.027,stacks:[.116,.853]},
  })
  const xs=[4.111,7.281,10.437,13.597]
  for(const x of xs)giant(w,f,x)
  for(let i=1;i<xs.length;i++)scrolls(w,f,xs[i-1]+.577,xs[i]-.577)
  const start=3.359,end=14.303
  stringCourse(w,f,start,end,apron-.022,marble)
  for(const h of [6.38,6.51])stringCourse(w,f,.023,l-.028,h,marble)
  for(const h of [13.233,13.599])stringCourse(w,f,-.049,l+.04,h,marble)
  for(const [a,d] of [[start,4.811],[6.609,7.969],[9.752,11.114],[12.907,13.797]]){
    for(let i=0;i<8;i++){
      const y=.162+i*.354
      w.trim.stone.box(i%2?0xb7af9f:0xbdb39e,f,(a+d)*.5,y,.061,d-a,.332,.157)
      w.fine.stone.box(soot,f,(a+d)*.5,y-.162,.091,d-a,.031,.072)
    }
  }
  for(const i of [0,4])for(const s of sides){
    const x=line[i].x+s*.664
    w.trim.stone.box(marble,f,x,7.288,.097,.171,.35,.216)
    w.trim.stone.box(marble,f,x,11.143,.106,.157,.316,.257)
  }
  pediment(w,f,l*.5)
  // The gates are open. The gridded fanlight remains in the arch.
  const x=15.307
  for(let j=0;j<20;j++){
    const at=(i:number,n:number)=>{
      const a=i/20*Math.PI
      return f.pos(x+1.377*Math.cos(a),4.256+1.501*Math.sin(a),n)
    }
    const p=f.pos(x,4.256,-.211)
    w.body.get('crownGlass').tri(0x958470,p,at(j,-.211),at(j+1,-.211))
    rod(w.trim.wood,0x443c32,at(j,-.187),at(j+1,-.187),.061)
  }
  for(let j=-2;j<=2;j++){
    const v=j*.47
    const y=1.52*Math.sqrt(1-(v/1.398)**2)
    w.trim.wood.box(0x443c32,f,x+v,4.264+y*.5,-.177,.069,y,.061)
  }
  w.body.wood.box(0x3f433f,f,x,4.012,-.207,2.77,.467,.172)
  lettering(w.fine.iron,marble,f,x,3.911,-.091,'6',.187,.31)
}

export function roundedBays(w:Chapel){
  const [a,b,c,d]=chamfer
  const p=(u:number):P=>[a[0]*(1-u)**2+2*u*(1-u)*d[0]+u*u*c[0],a[1]*(1-u)**2+2*u*(1-u)*d[1]+u*u*c[1]]
  const r=[p(0),p(.168),p(.388),p(.622),p(.84),p(1)]
  const colour=0xd9b276
  for(let i=0;i<5;i++){
    const f=along(r[i],r[i+1]),l=dist(r[i],r[i+1])
    if(i===1||i===3){
      const size=l*.83
      let low=-.074
      for(const [k,[y,h]] of bachmannRows.entries()){
        wall(w.body.get('render'),colour,f,0,l,low,y)
        wall(w.body.get('render'),colour,f,0,(l-size)*.5,y,h)
        wall(w.body.get('render'),colour,f,(l+size)*.5,l,y,h)
        sash(w.body,w.trim,shifted(f,0,-.013),{x:l*.5,width:size,y,h:h-y,frame:marble,id:15+3*i+k})
        low=h
      }
      wall(w.body.get('render'),colour,f,0,l,low,top)
    }else wall(w.body.get('render'),colour,f,0,l,-.074,top)
    for(const y of [2.77,6.487,14.438])stringCourse(w,f,-.036,l+.028,y,marble)
  }
  w.body.roof.surface(0x794634,[a,b,c,d],()=>top)
}

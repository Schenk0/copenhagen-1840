import {type Frame,Batch} from './geometry'
import {Work,shifted,sides} from './mason'
import {darkOak,panel} from './joinery'
import {rod,raised,course} from './moulding'
import {porticoHeight as level} from './boursePlan'
import {counter} from './display'
import {dress} from './models'

// An assembled light-timber booth, independent of the building structure.
// Hinged leaves close down on a counter, or are stowed against a partition.
export type Workshop={body:Work;trim:Work;shadows:Batch}
export const sill=level+.965
export const shelfEdge=-1.674
const brass=0xb48a49
const lining=0x9b7c54
const foot=0x584535

function casework(b:Work,t:Work,f:Frame,w:number,d:number,c:number){
  const half=w*.5,thickness=.604
  const fascia=level+.883
  b.wood.box(c,f,0,level+.448,-thickness*.5,w-.047,.883,thickness-.084)
  b.wood.box(foot,f,0,level+.067,-thickness*.5,w,.135,thickness-.025)
  const panels=Math.max(1,Math.round(w/1.211))
  for(let i=0;i<panels;i++){
    const x=(i+.5)*w/panels-half
    panel(t.wood,f,x,level+.484,-.043,w/panels-.165,.549,c)
  }
  b.wood.box(darkOak,f,0,fascia,-thickness*.5,w-.009,.073,thickness)
  b.wood.box(d,f,0,sill-.027,-.292,w,.053,thickness+.041)
  course(t.wood,d,f,-half,half,sill,[[-.072,.002],[-.061,.012],[-.042,.038],[-.019,.044],[.002,.021]])
}

export function countertop({body,trim,shadows}:Workshop,f:Frame,w:number,colour:number){
  casework(body,trim,f,w,0x775339,colour)
  return counter(shadows,f,sill,-.284)
}

function shutter(b:Work,t:Work,f:Frame,w:number,c:number,h:number,split:number){
  const top=level+h
  const x=w*.5
  const run=top-sill-.049
  b.wood.box(c,f,0,sill+run*.5,-.203,w-.097,run,.074)
  const count=Math.ceil(w/1.029)
  for(let i=0;i<count;i++){
    const u=w*((i+.5)/count-.5)
    const panelWidth=w/count-.081
    const base=colourVariation(c,i+split)
    b.wood.box(base,f,u,sill+run*.5,-.139,panelWidth+.074,run-.013,.051)
    for(let k=0;k<2;k++){
      const high=sill+run*(.257+k*.477)
      raised(t.wood,base,f,u,high,-.113,panelWidth-.083,run*.39,.031,.021)
    }
    const s=i<count*.5?-1:1
    for(const dy of [.153,run-.147]){
      const tx=u+s*(panelWidth/2-.064)
      t.iron.post(0x484031,f.point(tx,-.081),sill+dy-.056,sill+dy+.056,.016)
      t.iron.box(0x55452f,f,tx-.048*s,sill+dy,-.092,.133,.043,.017)
    }
  }
  for(const s of sides)b.wood.box(foot,f,s*(x-.059),sill+run*.5,-.084,.093,run,.149)
  b.wood.box(0x655039,f,0,sill+.529,-.059,w-.21,.096,.073)
  t.iron.box(0x463d2d,f,0,sill+.529,-.005,.124,.139,.043)
  t.iron.post(brass,f.point(0,.026),sill+.423,sill+.496,.028)
}

export function colourVariation(c:number,id:number){
  return c+(id%5-2)*0x040302
}

export function booth(work:Workshop,f:Frame,w:number,c:number,height:number,closed=false){
  const {body:b,trim:t,shadows}=work
  const top=level+height
  const half=w/2
  const depth=2.066
  const end=top-.081,bottom=end-.122
  b.wood.box(0x665033,f,0,level+height*.5,-depth,w-.024,height,.073)
  const side=0x795b3b
  b.wood.box(side,f,0,top-.097,-1.03,w-.012,.079,2.104)
  for(const s of sides){
    const x=s*(half-.039)
    b.wood.box(side,f,x,(top+level)*.5,-1.037,.084,height,2.027)
    b.wood.box(c,f,x,level+height*.5,-.049,.101,height,.111)
    t.wood.box(lining,f,x,level+height*.5,.014,.026,height,.018)
    t.wood.box(foot,f,x,level+.085,-.061,.117,.17,.168)
  }
  const front=countertop(work,f,w-.082,c)
  b.wood.box(c,f,0,top-.111,-.051,w,.218,.153)
  course(t.wood,c,f,-half-.024,half+.024,top,[
    [-.167,.013],[-.167,.046],[-.129,.052],[-.086,.092],[-.061,.085],[-.03,.132],[.007,.137],[.016,-.16]
  ])
  if(closed){
    shutter(b,t,f,w-.123,c,height-.191,Math.round(w*111))
  }else{
    // Keep an open band behind the sign, with a thin framed transom.
    const paneH=.315
    const transom=bottom-paneH
    b.wood.box(c,f,0,transom,-.032,w-.115,.053,.08)
    const n=Math.max(1,Math.round(w/.33))
    for(let i=1;i<n;i++)t.wood.box(0x796244,f,(i/n-.5)*w,bottom-paneH*.5,-.036,.022,paneH,.032)
    b.get('crownGlass').quad(0xc6cdc3,f.pos(-half,transom,-.017),f.pos(-half,bottom,-.017),
      f.pos(half,bottom,-.017),f.pos(half,transom,-.017),n,1)
  }
  const shelf=(y:number)=>{
    const h=level+y
    const length=w-.145
    b.wood.box(0x8e6945,f,0,h-.028,shelfEdge-.17,length,.056,.346)
    t.wood.box(0x9d7c54,f,0,h-.029,shelfEdge,length,.052,.025)
    return counter(shadows,f,h,shelfEdge-.155)
  }
  return {front,shelf,f,w,top,put:dress(f)}
}

export function hang(b:Work,f:Frame,top:number,w:number){
  const y=top-.63
  const half=w*.5-.087
  rod(b.iron,brass,f.pos(-half,y,-.211),f.pos(half,y,-.211),.017,9)
  for(const s of sides)rod(b.iron,brass,f.pos(s*half,y,-.211),f.pos(s*half,y+.27,-.211),.011)
  return (x:number,width:number,h:number,tint:number)=>{
    dress(f)('shawl',x,y-h*.753,-.221,.009,[width,h,.81],0,0,tint)
  }
}

// Paired doors along the lower wall cabinets. Recess each end panel
// rather than interrupt the narrow walking lane with outward handles.
export function cupboards({body:b,trim:t}:Workshop,f:Frame,w:number,h:number,d:number,c:number){
  b.wood.box(c,f,0,level+h*.5,-d*.5-.046,w-.009,h-.061,d)
  const count=Math.max(1,Math.round(w/.867)),cell=w/count
  for(let i=0;i<count;i++){
    const x=(i+.5)*cell-w*.5
    panel(t.wood,f,x,level+h*.53,-.043,cell-.076,h-.266,c,colourVariation(c,i))
    t.iron.box(brass,f,x+cell*(i%2?.331:-.331),level+h*.718,.032,.039,.037,.038)
  }
  b.wood.box(foot,f,0,level+.069,-d*.5,w,.138,d-.006)
  b.wood.box(0x724d30,f,0,level+h-.032,-d*.5,w,.064,d+.057)
}

export function counterTopOnWall(work:Workshop,f:Frame,w:number,h:number,d:number,c:number){
  cupboards(work,f,w,h,d,c)
  return counter(work.shadows,shifted(f,0,-.29),level+h,0)
}

import {along,dist,type Frame} from '../geometry'
import {cornice,sash,shifted,shutters,sides,wall} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {brass,chalk,frame,leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import type {YardWork} from '../wing'
import {axis,ceiling,entry,floor,lane,length,plot,point,room,steps,wallEnd,width} from './plan'

export const green=0x46584b,slate=0x536765,custard=0xecdcbf
export const blueLime=0xafbbb0,iron=0x483e34
const tar=0x463c31,eave=9.355,ochre=0xd6ac6c,flint=0x836d58
const bays=[.977,2.673,4.369,6.065,7.761,9.457]
const returns=[1.298,3.196,5.156,7.231,9.243]
const opening=(x:number):Hole=>({x,w:1.123,y:floor+.735,h:1.662})
export const lights=bays.slice(2,4).map(opening)
export const corners=returns.slice(0,3).map(opening)
const door={x:entry.x,w:entry.w,y:0,h:entry.head}
const fan=floor+2.146

// Each lower leaf has a separate hinge line and a stay from its sill.
// The centre post remains in place when both panes are thrown open.
function casement({body,trim}:YardWork,f:Frame,o:Hole,depth:number,open:boolean){
  const {x,y,w,h}=o,p=f.pos,rail=y+1.141
  const windows=body.get('crownGlass')
  recess(body.get('whitewash'),f,o,custard,depth)
  body.stone.box(0xb9a383,f,x,y-.042,.017,w+.147,.084,.257)
  body.wood.box(chalk,f,x,y-.042,-depth+.079,w+.131,.081,.423)
  for(const s of sides){
    const u=x+s*(w*.5-.035)
    body.wood.box(green,f,u,y+h*.5,-.106,.069,h+.011,.138)
    trim.wood.box(chalk,f,u+s*.051,y+h*.5,-depth,.109,h+.104,.065)
    for(const [a,b,rows] of [[y+.053,rail-.042,3],[rail+.041,y+h-.041,1]]){
      const swing=open&&rows===3
      const leaf=along(f.point(u,-.049),swing?f.point(u+.34*s,.518):f.point(x,-.049))
      const q=leaf.pos,m=w*.5-.074
      windows.quad(0xd1d3c5,q(0,a,0),q(0,b,0),q(m,b,0),q(m,a,0),1,rows)
      const tone=swing?custard:green
      for(const v of [.011,m-.014])body.wood.box(tone,leaf,v,(a+b)*.5,0,.033,b-a,.048)
      for(let j=0;j<=rows;j++){
        const edge=!j||j===rows
        body.wood.box(tone,leaf,m*.5,a+(b-a)*j/rows,0,m,edge?.036:.017,edge?.055:.031)
      }
      for(const v of [a+.069,b-.148])rod(trim.iron,iron,q(0,v,0),q(0,v+.076,0),.012,6)
      trim.iron.box(brass,leaf,m-.021,a+.162,-s*.035,.024,.115,.019)
      if(swing)rod(trim.iron,iron,p(x+s*.146,y+.066,-.015),q(m-.018,a+.047,0),.009,5)
    }
  }
  for(const v of [y+.031,rail,y+h-.025])body.wood.box(green,f,x,v,-.093,w,.075,.136)
  body.wood.box(green,f,x,y+h*.5,-.087,.071,h,.151)
  trim.wood.box(chalk,f,x,rail,-.172,w,.055,.041)
  trim.wood.box(chalk,f,x,y+h*.5,-.166,.05,h,.032)
  trim.wood.box(chalk,f,x,y+h+.031,-depth,w+.235,.096,.067)
}

function entrance(work:YardWork){
  const {body,trim}=work
  const {x,w,h}=door,p=axis.pos
  const l=x-w*.5,r=x+w*.5
  recess(body.get('whitewash'),axis,door,chalk,room.front)
  const tread=(steps.end-steps.start)/steps.count
  for(let i=0;i<steps.count;i++){
    const d=steps.start+tread*i,y=floor*(i+1)/steps.count
    body.stone.box(i?0x95836b:0x867869,axis,x,y*.5-.014,-d-tread*.5,w+.108,y+.028,tread+.008)
    course(trim.stone,0xb7a58d,axis,l-.054,r+.054,y,[
      [-.067,-d-.017],[-.038,-d+.011],[-.013,-d+.014],[.003,-d+.003],[.003,-d-tread]
    ])
  }
  frame(work,axis,x,floor,w,h-floor,green)
  for(const s of sides){
    const a=x+s*(w*.5-.029)
    body.wood.box(green,axis,a,(floor+h)*.5,-.128,.074,h-floor,.267)
    trim.wood.box(custard,axis,a,(floor+h)*.5,-.298,.062,h-floor,.115)
    rod(trim.iron,brass,p(a,fan+.021,-.088),p(x+s*.134,h-.035,-.088),.014,6)
    rod(trim.iron,brass,p(x,fan+.03,-.088),p(x+s*.398,h-.033,-.088),.009,6)
  }
  body.get('crownGlass').quad(0xcfd4be,p(l,fan,-.087),p(l,h,-.087),p(r,h,-.087),p(r,fan,-.087),3,1)
  body.wood.box(green,axis,x,fan,-.102,w,.108,.226)
  body.wood.box(chalk,axis,x,fan,-.283,w,.089,.147)
  body.wood.box(green,axis,x,h-.019,-.108,w,.084,.191)
  const open=along(point(r-.045,.281),point(r-.098,1.58))
  leaf(work,open,w-.089,floor+.011,fan-floor-.072,0x405450)
  // The number goes on the corner pier. Leave the opposite jamb free
  // for the blue notice pasted on the limewash.
  raised(trim.wood,tar,axis,10.03,1.766,.006,.456,.291,.033,.016)
  body.wood.box(tar,axis,x,floor-.007,-.131,w,.044,.183)
  trim.iron.box(brass,axis,x,floor+.011,-.115,w,.009,.061)
  dress(axis)('scraper',r+.275,.058,.306,-.174,.849)
}

function anchor({trim}:YardWork,f:Frame,x:number,h:number){
  const p=f.pos
  rod(trim.iron,iron,p(x,h-.272,.062),p(x,h+.246,.062),.024,6)
  rod(trim.iron,iron,p(x,h-.026,.019),p(x,h-.026,.087),.047,8)
  for(const s of sides){
    rod(trim.iron,iron,p(x,h+.072,.063),p(x+.105*s,h+.203,.063),.013,5)
    rod(trim.iron,iron,p(x+.105*s,h+.203,.063),p(x+.073*s,h+.236,.063),.013,5)
  }
}

function elevation(work:YardWork,f:Frame,w:number,front:boolean){
  const {body,trim}=work
  const xs=front?bays:returns,id=front?3130:3160
  const holes=front?[...lights,door]:corners
  const depth=front?room.front:room.side
  const inner=shifted(f,0,-depth)
  const finish=front?room.left:wallEnd(room.back)
  const u=front?finish:0
  const plaster=body.get('render')
  // Only the occupied corner has clear glass. The rest of the house
  // has parallax rooms behind the same small-pane casements.
  const closed=(front?xs.slice(0,2):xs.slice(3)).map(opening)
  const upper=xs.flatMap(x=>[{x,w:1.073,y:3.941,h:1.767},{x,w:1.067,y:6.948,h:1.598}])
  pierced(plaster,f,w,front?ochre:0xd9b47d,eave,[...holes,...closed,...upper])
  pierced(body.get('whitewash'),shifted(inner,u,0),(front?w:finish)-u,blueLime,ceiling+.062,
    holes.map(o=>({...o,x:o.x-u})),floor-.038)
  for(const [i,o] of [...closed,...upper].entries()){
    sash(body,trim,f,{...o,width:o.w,id:id+i,frame:i<2?green:slate,room:(313+i)%8})
  }
  if(front)shutters(trim,f,closed[1].x,closed[1].y,closed[1].w,1.139,0x795b43)
  else shutters(trim,f,closed[0].x,closed[0].y,closed[0].w,1.145,green)
  for(const [i,o] of (front?lights:corners).entries())casement(work,f,o,depth,i===1)
  for(const [l,r] of front?[[0,door.x-door.w*.5],[door.x+door.w*.5,w]]:[[0,w]]){
    body.stone.box(flint,f,(l+r)*.5,.248,.01,r-l,.588,.088)
    course(body.stone,0xa18b72,f,l,r,.528,[[-.063,.044],[-.034,.077],[.004,.08],[.046,.009]])
  }
  for(const y of [3.268,6.286]){
    course(body.stone,0xe1c38f,f,0,w,y,[[-.101,0],[-.091,.066],[-.044,.077],[-.027,.109],[.016,.098],[.049,-.008]])
    for(const x of front?[1.826,5.217,8.595]:[.396,4.188,8.226])anchor(work,f,x,y-.131)
  }
  cornice(body,f,w,eave,0xe4cda2)
  const x=front?.185:w-.166,p=f.pos
  rod(body.iron,0x6a6153,p(x,eave-.291,.117),p(x,.246,.117),.051,8)
  rod(trim.iron,0x6a6153,p(x,.246,.117),p(x,.107,.342),.063)
  for(let i=0;i<6;i++)trim.iron.box(iron,f,x,.371+i*1.728,.097,.145,.05,.182)
}

export function street(work:YardWork){
  const {body,trim}=work
  const {a,b,c,e}=plot
  elevation(work,axis,width,true)
  elevation(work,lane,length,false)
  entrance(work)
  for(const [u,v] of [[c,e],[e,a]])wall(body.get('render'),0xbc996b,along(u,v),0,dist(u,v),-.062,eave,-.017)
  const flue=pitched(body,[a,b,c,e],eave,4.216,0x9d5032,.354)
  flue(.192,0xa96246,.749)
  flue(.901,0x9e6643,.553)
  for(const [i,f] of [axis,lane].entries())dormer(body,f,5.083,eave,-.071,31332+i,true)
  // The washing line across Pistolstræde meets this tie on the return.
  trim.iron.box(iron,lane,4.188,5.724,.027,.077,.201,.094)
  rod(trim.iron,iron,lane.pos(4.188,5.724,.067),lane.pos(4.188,5.724,.166),.024)
  for(const s of sides)trim.iron.box(iron,lane,4.188,5.724+s*.069,.079,.031,.029,.019)
  // A timber guard takes the knocks of cartwheels at the junction.
  body.wood.post(0x5f4632,b,-.041,1.083,.116,.099,9)
  for(const y of [.271,.89,1.033])trim.iron.post(iron,b,y-.038,y+.021,.113,.113,9)
  dress(axis)('oil',10.273,3.702,.096,0,.93)
}

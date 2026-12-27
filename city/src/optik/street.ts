import {joinery,surround} from '../entrances'
import {along,dist,type Frame} from '../geometry'
import {cornice,sash,shifted,shutters,sides,wall} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {chalk,frame,leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {glass} from '../windows'
import type {YardWork} from '../wing'
import {a,axis,b,bay,c,ceiling,common,e,elbow,entry,floor,jog,point,room,stand,steps,test,width} from './plan'

export const blue=0x28484b,brass=0xe6b357,ivory=0xf6e8c9
const corn=0xe2c393,putty=0xcbb391,lead=0x72695f,iron=0x40362b
const eaves=13.417,band=3.781,tile=0x984929
const door={x:entry.x,w:entry.w,y:0,h:entry.head}
const shop=[3,5,6].map(i=>({x:(i+.5)*bay,w:1.858,y:1.039,h:2.047}))
const rear=along(elbow,e)
const end=(elbow[0]-a[0])*axis.dx+(elbow[1]-a[1])*axis.dz
const yard=[stand.x,9.824].map(x=>({x:end-x,w:1.584,y:1.12,h:1.965}))

// The test room has a pair of outward-opening leaves with a meeting
// stile. The telescope looks through the gap below the fixed transom.
function light({body,trim}:YardWork,f:Frame,o:Hole,depth:number,open=false){
  const {x,y,w,h}=o,top=y+h,bar=top-.485,p=f.pos
  const windows=body.get('crownGlass')
  recess(body.get('whitewash'),f,o,ivory,depth)
  body.stone.box(putty,f,x,y-.057,.012,w+.166,.118,.307)
  body.wood.box(chalk,f,x,y-.042,-depth+.109,w+.204,.088,.459)
  for(const s of sides){
    const u=x+s*(w*.5-.036)
    body.wood.box(blue,f,u,y+h*.5,-.116,.075,h+.009,.205)
    trim.wood.box(chalk,f,u+s*.038,y+h*.5,-depth,.127,h+.226,.066)
    for(const [a,b,rows] of [[y+.038,bar-.033,4],[bar+.035,top-.041,1]]){
      const swing=open&&rows>1
      const leaf=along(f.point(u,-.079),swing?f.point(u+.386*s,.857):f.point(x,-.079))
      const q=leaf.pos,m=w*.5-.043,colour=swing?chalk:blue
      windows.quad(0xd1e4dc,q(0,a,0),q(0,b,0),q(m,b,0),q(m,a,0),2,rows)
      for(const v of [.031,m*.5,m-.021]){
        trim.wood.box(colour,leaf,v,(a+b)*.5,0,v===m*.5?.021:.045,b-a,.055)
      }
      for(let j=0;j<=rows;j++){
        trim.wood.box(colour,leaf,m*.5,a+(b-a)*j/rows,0,m,j%rows?.019:.043,.049)
      }
      if(rows>1){
        for(const v of [a+.069,b-.148])rod(trim.iron,iron,q(0,v,0),q(0,v+.099,0),.012,6)
        trim.iron.box(brass,leaf,m-.021,a+.262,-s*.035,.024,.094,.021)
        if(swing)rod(trim.iron,iron,p(x+s*.246,y+.116,-.018),q(m-.023,a+.065,0),.01,5)
      }
    }
  }
  for(const v of [y+.031,bar,top-.022])body.wood.box(blue,f,x,v,-.124,w,.072,.155)
  trim.wood.box(chalk,f,x,bar,-.199,w,.065,.044)
  trim.wood.box(ivory,f,x,top+.036,-depth,w+.249,.104,.079)
}

function entrance(work:YardWork){
  const {body,trim}=work
  const {x,w,head,rail}=entry,p=axis.pos
  const tread=(steps.end-steps.start)/steps.count
  recess(body.get('whitewash'),axis,door,chalk,room.front)
  for(let i=0;i<steps.count;i++){
    const d=steps.start+tread*i,y=floor*(i+1)/steps.count
    body.stone.box(i?0x9b8973:0x807469,axis,x,y*.5-.016,-d-tread*.5,w+.128,y+.032,tread+.008)
    course(trim.stone,0xb5a089,axis,x-w*.5-.064,x+w*.5+.064,y,[
      [-.049,-d-.014],[-.037,-d+.012],[-.009,-d+.012],[.002,-d-.008],[.002,-d-tread]
    ])
  }
  frame(work,axis,x,floor,w,head-floor,blue)
  for(const s of sides){
    const u=x+s*(w*.5-.043)
    body.wood.box(blue,axis,u,(head+floor)*.5,-.163,.086,head-floor,.315)
    trim.wood.box(chalk,axis,u+s*.062,(head+floor)*.5,-room.front,.113,head-floor,.049)
    const open=along(point(u,.317),point(u-s*.023,.993))
    leaf(work,open,w*.5-.054,floor+.015,rail-floor-.071,blue)
    for(const t of [.347,.684])rod(trim.iron,brass,p(x,rail+.042,-.075),p(x+s*t,head-.027,-.075),.012)
  }
  body.wood.box(blue,axis,x,rail,-.148,w,.101,.24)
  body.wood.box(blue,axis,x,head-.018,-.133,w,.088,.221)
  body.get('crownGlass').quad(0xcfd4be,p(x-w*.5,rail,-.087),p(x-w*.5,head,-.087),
    p(x+w*.5,head,-.087),p(x+w*.5,rail,-.087),3,1)
  body.wood.box(blue,axis,x,floor-.011,-.21,w,.024,.341)
  trim.iron.box(brass,axis,x,floor+.006,-.104,w,.008,.063)
}

function downpipe({body,trim}:YardWork,f:Frame,x:number){
  const p=f.pos
  rod(body.iron,lead,p(x,eaves-.268,.133),p(x,.258,.133),.054,8)
  rod(trim.iron,lead,p(x,.271,.133),p(x,.104,.377),.061,8)
  for(let j=0;j<7;j++)trim.iron.box(iron,f,x,1.12+j*1.976,.105,.147,.049,.186)
}

const upper=[{y:4.473,h:2.01},{y:7.684,h:1.804},{y:10.868,h:1.532}]
// The distant lights use the painted sash already in the city glass.
function upperLight(body:YardWork['body'],f:Frame,o:Hole,id:number){
  const {x,y,w,h}=o,p=f.pos,l=x-w*.5,r=x+w*.5
  recess(body.stone,f,o,0xb7a58d,.156)
  glass(body.panes,chalk,id,p(l,y,-.149),p(l,y+h,-.149),p(r,y+h,-.149),p(r,y,-.149),id%8,true)
  body.stone.box(putty,f,x,y-.048,-.023,w+.176,.096,.289)
}

function frontage(work:YardWork){
  const {body,trim}=work,render=body.get('render')
  const xs=Array.from({length:10},(_,i)=>(i+.5)*bay)
  const neighbours=[1,2,7,8,9].map(i=>({x:xs[i],w:1.276,y:1.298,h:1.82}))
  const lights=xs.flatMap(x=>upper.map(({y,h})=>({x,w:1.291,y,h})))
  const hall={x:common.x,w:common.half*2,y:0,h:common.top}
  const ground=[hall,...neighbours,...shop,door]
  pierced(render,axis,width,putty,band,ground)
  pierced(render,axis,width,0xe4cfaa,eaves,lights,band)
  const inner=shifted(axis,room.left,-room.front)
  pierced(body.get('whitewash'),inner,room.right-room.left,0xe1d5b9,ceiling+.036,
    [...shop,door].map(o=>({...o,x:o.x-room.left})),floor-.043)
  for(const [i,o] of neighbours.entries()){
    sash(body,trim,axis,{...o,width:o.w,id:46100+i,frame:0x50584b,room:(i+2)%8})
  }
  for(const [i,o] of lights.entries())upperLight(body,axis,o,46105+i)
  for(const i of [1,3])shutters(trim,axis,neighbours[i].x,1.298,1.276,1.284,0x697162)
  for(const o of shop)light(work,axis,o,room.front)
  entrance(work)
  const portal={face:axis,entry:common,join:0x3c5044,edge:ivory,seed:527}
  surround(body.wood,body.stone,portal)
  joinery(trim.wood,trim.stone,trim.iron,portal)
  dress(axis)('knocker',common.x-.338,common.bottom+1.523,.115-common.depth)
  dress(axis)('latch',common.x+.113,common.bottom+1.043,.132-common.depth)
  for(const [l,r] of [[0,common.x-common.width],[common.x+common.width,door.x-door.w*.5],
    [door.x+door.w*.5,width]]){
    body.stone.box(0x877666,axis,(l+r)*.5,.249,.003,r-l,.604,.097)
    course(body.stone,0xb29b7e,axis,l,r,.553,[[-.072,.048],[-.041,.089],[-.014,.089],[.034,.009]])
  }
  for(const o of neighbours){
    trim.wood.box(iron,axis,o.x,.845,.013,.874,.318,.041)
    for(let i=-3;i<=3;i++)trim.iron.box(0x63554a,axis,o.x+i*.113,.845,.044,.017,.322,.032)
  }
  course(body.stone,ivory,axis,0,width,band,[
    [-.124,-.01],[-.109,.111],[-.074,.146],[-.018,.148],[-.011,.243],[.062,.242],[.101,-.008]
  ])
  course(body.stone,corn,axis,0,width,10.204,[[-.055,0],[-.027,.049],[.032,.053],[.073,0]])
  cornice(body,axis,width,eaves,ivory)
  for(const x of [.152,width-.185])downpipe(work,axis,x)
  for(const x of [bay*3,bay*7]){
    const f=shifted(axis,x,0)
    for(const v of [6.943,10.154]){
      trim.iron.box(iron,f,0,v,.032,.046,.53,.057)
      rod(trim.iron,lead,f.pos(-.104,v,.084),f.pos(.104,v,.084),.024)
    }
  }
  // The upstairs leases and the shoemaker share the old entrance.
  raised(trim.wood,blue,axis,2.526,1.893,.008,.806,.409,.046,.019)
}

function yardWall(work:YardWork,f:Frame,w:number,xs:number[],offset:number){
  const {body}=work,main=f===rear
  const closed=xs.filter(x=>!main||!yard.some(o=>Math.abs(o.x-x)<.01))
  const lights=[...closed.map(x=>({x,y:1.12,w:1.173,h:1.761})),
    ...xs.flatMap(x=>upper.map(({y,h})=>({x,y:y-.035,h:h-.087,w:1.166})))]
  pierced(body.get('render'),f,w,0xc3a777,eaves,main?[...lights,...yard]:lights)
  for(const [i,o] of lights.entries())upperLight(body,f,o,offset+i)
  body.stone.box(0x90806b,f,w*.5,.204,.014,w,.492,.093)
  cornice(body,f,w,eaves,putty)
  if(!main)return
  const depth=.366
  const start=end-test.right
  pierced(body.get('whitewash'),shifted(f,start,-depth),test.right-test.left,0xe5daba,ceiling+.036,
    yard.map(o=>({...o,x:o.x-start})),floor-.056)
  for(const [i,o] of yard.entries())light(work,f,o,depth,!i)
  downpipe(work,f,.281)
}

export function street(work:YardWork){
  const {body}=work
  frontage(work)
  yardWall(work,rear,dist(elbow,e),[.948,3.126,5.384,stand.x,9.824,12.422,15.033,17.705].map(x=>end-x),46200)
  yardWall(work,along(c,jog),dist(c,jog),[1.524,4.383],46250)
  for(const [u,v] of [[b,c],[jog,elbow],[e,a]])wall(body.get('render'),0xb99674,along(u,v),0,dist(u,v),-.09,eaves)
  const stack=pitched(body,[a,b,c,e],eaves,5.35,tile,.014)
  for(const u of [.131,.486,.889])stack(u,0xb77854,.706)
  for(const i of [1,4,7])dormer(body,axis,bay*(i+.5),eaves,-.119,46269+i,false,tile)
  for(const i of [1,2])dormer(body,rear,6.373*i,eaves,-.215,46284+i,true,tile)
}

import {along,dist,type Frame} from '../geometry'
import {arch,archFace,bead,cornice,sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import type {YardWork} from '../wing'
import {axis,ceiling,depth,entry,floor,gate,plot,point,rear,room,span,steps,width} from './plan'

export const paint=0x304943,cream=0xeadcbb,blue=0xa7bab5,iron=0x443b32
const ash=0x92816d,stone=0xcab691,umber=0x624b38,lead=0x736d5f
const eave=11.289,courseY=3.973
export const board={x:4.373,y:3.641,w:3.579,h:.404}
export const number={x:6.276,y:1.756,w:.414,h:.294}
const streetLights=[3.248,7.254,9.313].map((x,i)=>({x,w:[1.15,1.377,1.319][i],y:1.176,h:1.986}))
const yardLights=[3.343,5.548].map(x=>({x:span-x,w:1.263,y:1.264,h:1.835}))
const door={x:entry.x,y:0,w:entry.w,h:entry.head}

// The front lights have opening lower leaves. Keep the two panes above
// the transom fixed and swing the display pair clear of the saddle.
function casement({body,trim}:YardWork,f:Frame,o:Hole,thickness:number,open=false){
  const {x,w,h,y}=o,bar=y+.687*h,top=y+h,n=-.151
  const colour=f===axis?paint:chalk
  const panes=body.get('crownGlass')
  recess(body.get('whitewash'),f,o,cream,thickness)
  body.stone.box(stone,f,x,y-.057,.008,w+.18,.115,.319)
  body.wood.box(chalk,f,x,y-.039,-(thickness+.272)*.5,w+.108,.078,thickness+.089)
  for(const s of sides){
    const u=x+s*(w*.5-.043)
    body.wood.box(colour,f,u,y+h*.5,n,.088,h,.178)
    trim.wood.box(chalk,f,u+.049*s,y+h*.5,-thickness,.094,h+.083,.048)
    const v=w*.5-.079
    for(const [a,b,rows] of [[y+.038,bar-.048,3],[bar+.046,top-.037,1]]){
      const swing=open&&rows===3
      const light=along(f.point(u,n),swing?f.point(u-.142*s,.419):f.point(x,n))
      const p=light.pos
      panes.quad(0xd0d5c7,p(0,a,0),p(0,b,0),p(v,b,0),p(v,a,0),1,rows)
      for(const r of [.014,v-.014])body.wood.box(colour,light,r,(a+b)*.5,0,.032,b-a,.046)
      for(let j=0;j<=rows;j++){
        const edge=!j||j===rows
        body.wood.box(colour,light,v*.5,a+(b-a)*j/rows,0,v,edge?.043:.018,edge?.051:.029)
      }
      if(rows===1)continue
      for(const k of [a+.103,b-.203])rod(trim.iron,brass,p(0,k,s*.031),p(0,k+.094,s*.031),.012,6)
      rod(trim.iron,brass,p(v-.019,a+.515,-s*.01),p(v-.085,a+.564,-s*.068),.01)
      if(swing)rod(trim.iron,iron,p(v-.074,a+.051,0),f.pos(u-.264*s,a+.026,-.074),.008,5)
    }
  }
  for(const v of [y+.031,bar,top-.032])body.wood.box(colour,f,x,v,n,w,.081,.167)
  body.wood.box(colour,f,x,(top+(open?bar:y))*.5,n,.067,open?top-bar:h,.153)
  trim.wood.box(chalk,f,x,top+.036,-thickness,w+.195,.097,.058)
  trim.wood.box(chalk,f,x,y-.059,-thickness-.04,w+.174,.036,.152)
}

function entrance(work:YardWork){
  const {body,trim}=work
  const {x,w,head,rail}=entry,l=x-w*.5,r=x+w*.5,p=axis.pos
  recess(body.get('whitewash'),axis,door,cream,room.front)
  const tread=(steps.end-steps.start)/steps.count
  for(let i=0;i<steps.count;i++){
    const a=steps.start+tread*i,y=floor*(i+1)/steps.count
    body.stone.box(i===2?0xa89885:ash,axis,x,y*.5-.016,-a-tread*.5,w+.092,y+.029,tread+.004)
    course(trim.stone,0xb6a58f,axis,l-.046,r+.046,y,[
      [-.067,-a-.018],[-.046,-a+.009],[-.009,-a+.018],[0,-a+.009],[0,-a-tread]
    ])
  }
  for(const s of sides){
    const u=x+s*w*.5
    body.wood.box(paint,axis,u-s*.031,(floor+head)*.5,-.203,.082,head-floor,.393)
    raised(trim.wood,paint,axis,u+s*.038,(floor+head)*.5,-.015,.082,head-floor,.098,.017)
    for(const k of [.169,.502]){
      rod(trim.wood,chalk,p(x,rail+.029,-.138),p(x+s*k,head-.054,-.138),.014,6)
    }
  }
  body.get('crownGlass').quad(0xcfd4be,p(l,rail,-.148),p(l,head,-.148),p(r,head,-.148),p(r,rail,-.148),3,1)
  for(const v of [head-.03,rail])body.wood.box(paint,axis,x,v,-.172,w,.091,.318)
  course(body.wood,paint,axis,l-.107,r+.107,head,[[-.032,-.011],[-.031,.096],[.046,.101],[.084,.15],[.086,-.013]])
  body.wood.box(umber,axis,x,floor-.008,-steps.end,w,.037,.106)
  trim.iron.box(brass,axis,x,floor+.012,-steps.end,w,.007,.063)
  const open=along(point(l+.036,.308),point(l+.008,1.611))
  leaf(work,open,w-.089,floor+.008,rail-floor-.057,paint)
  for(const {x,y,w,h} of [board,number])raised(body.wood,paint,axis,x,y,.005,w,h,.106,.017)
}

// Keep the span under the upper floors. Both the paving and the side
// walls meet the surveyed rear line rather than a rectangular proxy.
function port({body,trim}:YardWork){
  const {x,back,half,spring,rise}=gate
  for(const [f,u] of [[axis,x],[rear,back]] as const){
    const curve=archFace(f,u,spring,half,rise),high=spring+rise+.006
    for(let i=0;i<16;i++){
      const a=curve(Math.PI*i/16,0,0),b=curve(Math.PI*(i+1)/16,0,0)
      body.stone.quad(stone,a,b,[b[0],high,b[2]],[a[0],high,a[2]])
      const c=f.pos(u,spring,-.135)
      body.wood.tri(paint,c,curve(Math.PI*i/16,0,-.135),curve(Math.PI*(i+1)/16,0,-.135))
      body.stone.quad(stone,a,b,curve(Math.PI*(i+1)/16,0,-.136),curve(Math.PI*i/16,0,-.136))
      if(i%2)rod(trim.wood,cream,f.pos(u,spring,-.106),curve(Math.PI*i/16,0,-.106),.017,5)
    }
    arch(body.stone,stone,curve,0,.156,-.006,.108,11)
    bead(trim.stone,cream,curve,.011,.094,.028,16)
    body.wood.box(paint,f,u,spring-.029,-.071,half*2,.115,.193)
    for(const s of sides){
      const v=u+s*(half+.08)
      body.stone.box(stone,f,v,spring/2,.037,.159,spring,.088)
      body.stone.box(ash,f,v,.202,.064,.216,.429,.173)
      trim.stone.box(cream,f,v,spring-.068,.071,.233,.124,.193)
    }
  }
  const low=(s:number,h:number)=>axis.pos(x+s*half,h,0)
  const high=(s:number,h:number)=>rear.pos(back-s*half,h,0)
  const lime=body.get('whitewash')
  lime.quad(0xc9b894,low(-1,spring),low(1,spring),high(1,spring),high(-1,spring))
  body.get('graniteSetts').quad(0xa9967e,low(-1,.013),high(-1,.013),high(1,.013),low(1,.013),.818,depth*.422)
  for(let j=1;j<=6;j++){
    body.wood.box(umber,axis,x,spring-.063,-j*depth/7,half*2+.01,.133,.154)
  }
  for(const s of sides){
    const a=axis.point(x+s*half,0),b=rear.point(back-s*half,0)
    const f=s<0?along(a,b):along(b,a),w=dist(a,b)
    wall(lime,0xe3d3b1,f,0,w,-.03,spring)
    body.stone.box(ash,f,w*.5,.204,.014,w,.421,.041)
    body.wood.box(umber,f,w*.5,spring-.108,.037,w,.213,.079)
    // The oak leaves fold back against the plaster, clear of the cartway.
    const u=s<0?.784:w-.784
    for(let j=0;j<6;j++)body.wood.box(paint,f,u+(j-2.5)*.149,spring*.5,.027,.145,spring-.094,.082)
    for(const y of [.37,spring-.417]){
      body.wood.box(paint,f,u,y,.087,.89,.142,.043)
      trim.iron.box(iron,f,u+s*.11,y,.113,.631,.051,.018)
    }
    for(let j=0;j<9;j++){
      body.stone.box(j%3?0x9a8b75:0xab9b82,axis,x+s*.54,.008,-(j+.5)*depth/9,.244,.034,depth/9-.007)
    }
  }
}

function cellar({body,trim}:YardWork){
  const {x,half}=gate
  for(const [l,r] of [[0,x-half],[x+half,entry.x-entry.w*.5],[entry.x+entry.w*.5,width]]){
    body.stone.box(ash,axis,(l+r)*.5,.355,.006,r-l,.819,.071)
    course(body.stone,stone,axis,l,r,.764,[[-.045,.037],[-.031,.078],[.016,.082],[.045,-.019]])
  }
  for(const {x} of streetLights){
    body.wood.box(0x30271f,axis,x,.327,.055,.968,.451,.043)
    for(const s of sides){
      trim.stone.box(stone,axis,x,.328+s*.236,.076,1.132,.068,.126)
      trim.stone.box(stone,axis,x+s*.494,.328,.076,.065,.467,.126)
    }
    for(let i=-3;i<=3;i++)rod(trim.iron,iron,axis.pos(x+.127*i,.119,.113),axis.pos(x+.127*i,.53,.113),.014,6)
    trim.iron.box(iron,axis,x,.324,.117,.976,.027,.028)
  }
}

function elevation(work:YardWork,f:Frame,w:number,centres:number[],holes:Hole[]){
  const {body,trim}=work,street=f===axis
  const upper=centres.flatMap(x=>[{x,w:1.202,y:4.798,h:2.178},{x,w:1.187,y:8.427,h:1.991}])
  const plaster=body.get('render')
  const port={x:street?gate.x:gate.back,w:gate.half*2,y:-.094,h:gate.spring+gate.rise+.094}
  pierced(plaster,f,w,street?0xd4bb94:0xd9c298,courseY,[...holes,port])
  const panel={x:width*.5,w:5.291,y:7.471,h:.446}
  pierced(plaster,f,w,street?0xe0c083:0xd7b987,eave,street?[...upper,panel]:upper,courseY)
  if(street){
    recess(body.stone,f,panel,stone,.057)
    wall(plaster,0xcba96e,f,panel.x-panel.w*.5,panel.x+panel.w*.5,panel.y,panel.y+panel.h,-.057)
  }
  const closed=street?upper:[...upper,...holes.slice(2)]
  for(const [i,o] of closed.entries()){
    sash(body,trim,f,{...o,width:o.w,id:14510+(street?0:20)+i,frame:street?chalk:paint,room:i%4})
  }
  course(body.stone,cream,f,0,w,courseY,[[-.082,-.017],[-.073,.089],[-.038,.106],[-.011,.169],[.041,.175],[.094,-.01]])
  cornice(body,f,w,eave,cream,street)
  const x=street?w-.139:.151
  rod(body.iron,lead,f.pos(x,.209,.103),f.pos(x,eave-.348,.103),.051,8)
  rod(body.iron,lead,f.pos(x,.214,.103),f.pos(x,.116,.281),.057,8)
  for(let j=0;j<6;j++)trim.iron.box(iron,f,x,.338+j*1.973,.087,.137,.049,.166)
}

export function street(work:YardWork){
  const {body}=work,{a,b,c,e}=plot
  const facade=[...streetLights,door]
  elevation(work,axis,width,[1.229,3.239,entry.x,7.267,9.288],facade)
  const closed=[7.721,9.814].map(x=>({...yardLights[0],x:span-x}))
  elevation(work,rear,span,[gate.back,...yardLights.map(o=>o.x),...closed.map(o=>o.x)],[...yardLights,...closed])
  for(const [l,r] of [[b,c],[e,a]])wall(body.get('render'),0xb49571,along(l,r),0,dist(l,r),-.07,eave,-.014)
  const {left,right,front,return:side}=room
  const lime=body.get('whitewash')
  pierced(lime,shifted(axis,left,-front),right-left,blue,ceiling+.023,facade.map(o=>({...o,x:o.x-left})),floor-.112)
  const k=span-side+.081
  pierced(lime,shifted(rear,k,-.448),side-left+.033,blue,ceiling+.023,yardLights.map(o=>({...o,x:o.x-k})),floor-.112)
  for(const o of streetLights)casement(work,axis,o,front,o===streetLights[0])
  for(const o of yardLights)casement(work,rear,o,.448)
  entrance(work)
  port(work)
  cellar(work)
  const stack=pitched(body,[a,b,c,e],eave,5.209,0xa45638,.077)
  stack(.082,0x985e43,.779)
  stack(.874,0x9d664c,.691)
  for(const [i,u] of [3.239,7.267].entries())dormer(body,axis,u,eave,-.107,14545+i,true)
}

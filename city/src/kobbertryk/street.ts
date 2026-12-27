import {along,dist,type Frame} from '../geometry'
import {cornice,sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,frame,leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import type {YardWork} from '../wing'
import {axis,ceil,entry,floor,plot,point,pos,rear,room,span,steps,width} from './plan'

export const eave=13.714
export const green=0x304943,dark=0x253933,lead=0x776b5e
const plaster=0xbf795d,sill=0xb6a285,ash=0x8c7c69,iron=0x443832
const cladding=0xdda986
const bays=[entry.x,2.526,4.049,5.542,7.039]
export const windows=bays.slice(1).map(x=>({x,w:1.074,h:1.914,y:floor+.771}))
const yard=[.963,2.844,4.662,6.693].map(x=>({x,w:1.136,h:1.914,y:floor+.771}))
const door={x:entry.x,w:entry.w,y:0,h:entry.head}
const fan=3.261

// An outward opening casement. Keep the centre upright behind both
// swinging leaves and the two small fixed lights above them.
function casement({body,trim}:YardWork,f:Frame,o:Hole,open:boolean,depth:number,colour:number){
  const {x,y,w,h}=o,p=f.pos
  const sillY=y+.036,rail=y+1.251
  const panes=body.get('crownGlass')
  recess(body.get('whitewash'),f,o,chalk,depth)
  body.stone.box(sill,f,x,y-.051,-.078,w+.158,.106,.477)
  body.wood.box(chalk,f,x,y-.035,-depth+.075,w+.192,.071,.302)
  for(const s of sides){
    const u=x+s*(w*.5-.035),stop=x+s*.028
    body.wood.box(colour,f,u,y+h*.5,-.137,.071,h,.159)
    trim.wood.box(chalk,f,u+s*.067,y+h*.5,-depth,.101,h+.192,.046)
    for(const [a,b,rows] of [[sillY,rail-.042,3],[rail+.041,y+h-.036,1]]){
      const swing=rows===3&&open
      const leaf=along(f.point(u,-.108),swing?f.point(u-.18*s,.463):f.point(stop,-.108))
      const q=leaf.pos,v=Math.abs(u-stop)-.013
      panes.quad(0xd0d5c7,q(0,a,0),q(0,b,0),q(v,b,0),q(v,a,0),1,rows)
      for(const k of [.013,v-.013])body.wood.box(colour,leaf,k,(b+a)*.5,0,.033,b-a,.044)
      for(let j=0;j<=rows;j++){
        const edge=j===0||j===rows
        body.wood.box(colour,leaf,v*.5,a+(b-a)*j/rows,0,v,edge?.043:.018,edge?.046:.029)
      }
      for(const t of [.089,b-a-.138]){
        rod(trim.iron,brass,q(.009,a+t,s*.027),q(.009,a+t+.077,s*.027),.011)
      }
      if(rows===3){
        trim.iron.box(brass,leaf,v-.024,a+.492,0,.022,.103,.057)
        rod(trim.iron,brass,q(v-.024,a+.492,-s*.029),q(v-.079,a+.547,-s*.065),.007)
      }
    }
  }
  for(const v of [sillY,rail,y+h-.031])body.wood.box(colour,f,x,v,-.133,w,.073,.118)
  body.wood.box(colour,f,x,y+h*.5,-.141,.061,h,.126)
  trim.wood.box(chalk,f,x,y+h+.036,-depth,w+.211,.087,.067)
}

function entrance(work:YardWork){
  const {body,trim}=work
  const {x,w,h}=door,p=axis.pos
  const fall=floor/steps.count,tread=(steps.end-steps.start)/steps.count
  const l=x-w*.5,r=x+w*.5
  recess(body.get('whitewash'),axis,door,chalk,room.front)
  frame(work,axis,x,.519,w,h-.519,dark)
  for(let i=0;i<steps.count;i++){
    const a=steps.start+tread*i,y=fall*(i+1)
    body.stone.box(i%2?ash:0x95816e,axis,x,y*.5-.018,-a-tread*.5,w,y+.027,tread+.004)
    course(trim.stone,0xb6a58e,axis,l,r,y,[
      [-.085,-a-.019],[-.061,-a+.013],[-.011,-a+.027],[0,-a+.014],[0,-a-tread]
    ])
  }
  for(const s of sides){
    const u=x+s*(w*.5-.031)
    body.wood.box(dark,axis,u,2.154,-.118,.085,h-.521,.199)
    for(const a of [-.784,-.339,.116]){
      const base=floor*(1+Math.floor((a-steps.start)/tread))/steps.count
      const end=(a-steps.start)*floor/(steps.end-steps.start)+1.036
      rod(trim.iron,iron,pos(u,base,a),pos(u,end,a),.017,8)
      trim.iron.post(brass,point(u,a),end-.071,end-.047,.031,.023,7)
    }
    rod(body.iron,iron,pos(u,1.083,-.824),pos(u,2.106,.676),.029,9)
    rod(trim.iron,brass,pos(u,1.106,-.824),pos(u,2.129,.676),.019,8)
    body.wood.box(chalk,axis,u,(floor+fan)*.5,-.634,.065,fan-floor,.557)
    for(const v of [.214,.529]){
      rod(trim.wood,brass,p(x,fan+.042,-.106),p(x+s*v,h-.048,-.106),.013)
    }
  }
  for(const y of [fan,h-.037])body.wood.box(green,axis,x,y,-.132,w,.084,.162)
  body.get('crownGlass').quad(0xcfd4be,p(l,fan,-.127),p(l,h,-.127),p(r,h,-.127),p(r,fan,-.127),3,1)
  const openDoor=along(point(l+.036,steps.end),point(l+.058,steps.end+w))
  leaf(work,openDoor,w-.067,floor+.008,fan-floor-.045,green)
  body.wood.box(dark,axis,x,fan,-.588,w,.102,.724)
  raised(trim.wood,green,axis,1.848,1.826,.029,.245,.224,.036,.014)
}

function cellar({body,trim}:YardWork){
  const first=entry.x+entry.w*.5
  for(const [l,r] of [[0,entry.x-entry.w*.5],[first,width]]){
    body.get('render').box(0x995342,axis,(l+r)*.5,.584,.006,r-l,1.264,.044)
    course(body.stone,0x966b51,axis,l,r,1.191,[[-.055,.061],[.021,.067],[.033,.013]])
  }
  for(const {x,w} of windows){
    body.wood.box(0x342921,axis,x,.564,.052,w,.693,.062)
    for(const s of sides){
      trim.stone.box(ash,axis,x+s*w*.5,.564,.103,.079,.762,.106)
      trim.stone.box(0xb38462,axis,x,.564+s*.361,.092,w+.09,.07,.111)
    }
    for(let i=-4;i<=4;i++)rod(trim.iron,iron,pos(x+.113*i,.231,-.123),pos(x+.113*i,.901,-.123),.013,5)
    trim.iron.box(iron,axis,x,.588,.123,w,.022,.031)
  }
}

function upper(work:YardWork,f:Frame,w:number,centres:number[],holes:Hole[],front:boolean){
  const {body,trim}=work
  const openings=centres.flatMap(x=>[
    {x,y:5.146,h:1.892,w:1.028},{x,y:8.206,h:1.896,w:1.028},{x,y:11.215,h:1.713,w:.987}
  ])
  pierced(body.get('render'),f,w,front?plaster:cladding,eave,[...holes,...openings])
  for(const [i,o] of openings.entries()){
    sash(body,trim,f,{...o,width:o.w,id:13032+i+(front?0:100),frame:front?green:chalk,room:i%8})
  }
  course(body.stone,0xe2caa3,f,0,w,4.428,[
    [-.093,-.012],[-.093,.052],[-.047,.062],[-.036,.104],[.011,.133],[.041,.133],[.057,-.034]
  ])
  cornice(body,f,w,eave,0xc3b89e,front)
  for(const x of [.123,w-.124]){
    const p=f.pos
    rod(body.iron,lead,p(x,.271,.103),p(x,eave-.493,.103),.049,8)
    rod(body.iron,lead,p(x,eave-.493,.103),p(x,eave-.094,.337),.054,8)
    rod(trim.iron,lead,p(x,.288,.103),p(x,.176,.294),.059,8)
    for(const y of [.394,2.789,4.191,7.181,10.223])trim.iron.box(iron,f,x,y,.095,.134,.061,.137)
  }
}

export function street(work:YardWork){
  const {body,trim}=work
  const holes=[...windows,door]
  upper(work,axis,width,bays,holes,true)
  upper(work,rear,span,yard.map(o=>o.x),yard,false)
  const {a,b,c,e}=plot
  for(const [v,u] of [[e,a],[b,c]]){
    wall(body.get('render'),0xb89c77,along(v,u),0,dist(v,u),-.064,eave,-.017)
  }
  const lime=body.get('whitewash')
  pierced(lime,shifted(axis,0,-room.front),width,0xe4dbba,ceil+.041,holes,floor-.087)
  pierced(lime,shifted(rear,0,-.466),span,0xe4dbba,ceil+.041,yard,floor-.087)
  for(const [i,o] of windows.entries())casement(work,axis,o,i===1,room.front,green)
  for(const [i,o] of yard.entries())casement(work,rear,o,i===1,.466,0xc8be9f)
  entrance(work)
  cellar(work)
  // The trade board spans the ground-floor lights, below the string course.
  raised(trim.wood,dark,axis,4.786,4.088,.018,5.794,.422,.129,.026)
  body.drain(axis,width,entry.x,1080)
}

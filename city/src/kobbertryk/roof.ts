import type {Frame} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import type {YardWork} from '../wing'
import {glass} from '../windows'
import {axis,pos,rear,span,width} from './plan'
import {dark,eave,green,lead} from './street'

const hip=eave+2.956,ridge=hip+2.219
const tile=0xa45137

// Pair of broad, nearly flat dormer roofs on the front slope.
function garret({body,trim}:YardWork,f:Frame,x:number,id:number){
  const y=eave+.476,w=1.673,h=1.773,p=f.pos
  const n=-.104
  body.wood.box(dark,f,x,y+h*.5,n-.073,w,h,.166)
  for(const s of sides){
    const u=x+s*(w*.5-.031)
    body.iron.quad(lead,p(u,y,n),p(u,y+h,n),p(u,y+h,-1.34),p(u,y,-1.34))
    trim.iron.box(0x706151,f,u,y+h*.5,n+.016,.092,h,.053)
  }
  const v=y+h
  body.iron.box(lead,f,x,v,-.566,w+.173,.098,1.534)
  course(trim.wood,dark,f,x-w*.5-.077,x+w*.5+.077,v,[
    [-.189,n-.009],[-.182,.018],[-.112,.067],[-.092,.153],[-.039,.176],[-.039,n]
  ])
  const base=y+.073,top=v-.182
  glass(body.panes,0xd4c59f,id,p(x-.732,base,n+.021),p(x-.732,top,n+.021),
    p(x+.732,top,n+.021),p(x+.732,base,n+.021),-1,true)
  for(const s of [-1,0,1])body.wood.box(green,f,x+s*.732,(base+top)*.5,n+.047,.058,top-base,.071)
  for(const t of [base,base+.917,top])body.wood.box(green,f,x,t,n+.047,1.515,.054,.072)
  body.iron.box(lead,f,x,y+.019,-.123,w+.136,.087,.494)
}

export function mansard(work:YardWork){
  const {body}=work
  // The break between the two tile pitches is continuous under the
  // flashing. Keep both slopes in the same frame at the shared ridge.
  const row=[[-.327,eave],[1.281,hip],[5.874,ridge],[10.509,hip],[12.058,eave]]
  const vertex=(i:number,s:number)=>pos((s<0?0:width)+row[i][0]*(s<0?.021:.009),row[i][1],row[i][0])
  for(let i=0;i<row.length-1;i++){
    const t=Math.hypot(row[i][0]-row[i+1][0],row[i][1]-row[i+1][1])
    const a=vertex(i,-1),b=vertex(i+1,-1),c=vertex(i+1,1),d=vertex(i,1)
    if(i<2)body.roof.quad(tile,a,b,c,d,3.717,t/1.948)
    else body.roof.quad(tile,d,c,b,a,3.717,t/1.948)
    for(const s of sides){
      const u=vertex(i,s),v=vertex(i+1,s)
      const x=pos(s<0?.125:width+.055,eave,5.866)
      body.get('render').tri(0xb88861,x,u,v)
      rod(body.iron,lead,u,v,.061,6)
    }
  }
  for(const i of [1,2,3])rod(body.wood,i===2?tile:0xa07658,vertex(i,-1),vertex(i,1),i===2?.106:.071,9)
  for(const [f,w] of [[axis,width],[rear,span]] as const){
    rod(body.iron,lead,f.pos(0,eave-.024,.354),f.pos(w,eave-.024,.354),.082,8)
    for(const s of sides)garret(work,f,w*(.5+s*.216),s<0?13079:13080)
  }
  for(const [u,z] of [[.752,5.654],[width-.702,6.411]]){
    const clay=body.get('red')
    clay.box(0xaf6e50,axis,u,ridge-.048,-z,.768,2.369,.626)
    clay.box(0xb77253,axis,u,ridge+.918,-z,.864,.213,.711)
    body.stone.box(0x847765,axis,u,ridge+1.15,-z,.935,.171,.791)
    body.wood.box(0x372b23,axis,u,ridge+1.239,-z,.635,.019,.443)
  }
}

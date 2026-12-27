import {panes} from '../broend/joinery'
import {along,dist,type Frame,type P} from '../geometry'
import {cornice,sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {frame,leaf} from '../nyhavn/lodging/joinery'
import {lintel,pierced,recess,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {beam} from '../timbers'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {mansard} from './mansard'
import {a,b,c,d,e,g,h,j,alley,axis,carriage,entry,floor,passage,point,room,span,steps,width} from './plan'
import {port} from './portal'

const iron=0x343632,cream=0xe7dcbf,stone=0xb9a890,chalk=0xebe0cb
const oak=0x77482d,bottle=0x314d41,slate=0x586365
const rearWash=0xc5ac81
const mainHeight=12.867,smallHeight=9.914

function party({body}:YardWork,p:P,q:P,h:number){
  wall(body.get('render'),0xb7a58d,along(p,q),0,dist(p,q),-.102,h,-.009)
}

function drain({body,trim}:YardWork,f:Frame,x:number,h:number){
  const p=f.pos
  rod(body.iron,slate,p(x,.243,.177),p(x,h-.279,.177),.064,8)
  rod(body.iron,slate,p(x,.279,.177),p(x,.142,.434),.067,8)
  for(let y=.4;y<h-.219;y+=1.791)trim.iron.box(iron,f,x,y,.148,.157,.052,.203)
}

function rear(work:YardWork,p:ReturnType<typeof port>,bays:number,high:number){
  const {body,trim}=work,{rear:f,len:w,far}=p
  const windows:Hole[]=[]
  const rows=high>11?[[1.203,2.38],[5.387,2.53],[9.336,2.403]]:[[.963,1.692],[4.208,1.726],[7.38,1.674]]
  for(let i=0;i<bays;i++){
    const x=(i+.5)*w/bays
    for(const [y,h] of rows){
      if(y<far.h&&Math.abs(x-far.x)<.717+far.w*.5)continue
      windows.push({x,y,h,w:high>11?1.339:1.161})
    }
  }
  pierced(body.get('render'),f,w,rearWash,high,[...windows,far])
  for(const [i,o] of windows.entries())sash(body,trim,f,{...o,width:o.w,id:726+i,frame:cream,room:(i+2)%6})
  for(const [l,r] of [[0,far.x-far.w*.5],[far.x+far.w*.5,w]])
    body.stone.box(0x9a8d7a,f,(l+r)*.5,.269,.02,r-l,.588,.088)
  cornice(body,f,w,high,cream)
  drain(work,f,far.x<w*.5?w-.189:.211,high)
}

function basement({body,trim}:YardWork,f:Frame,o:Hole,id:number){
  const {x,w,h,y}=o,p=f.pos,b=w*.5
  recess(body.stone,f,o,0x897d6b,.166)
  glass(body.panes,0x564835,id,p(x-b,y,-.149),p(x-b,y+h,-.149),p(x+b,y+h,-.149),p(x+b,y,-.149),mezzanine)
  for(let i=1;i<7;i++)rod(trim.iron,iron,p(x+w*(i/7-.5),y,-.017),p(x+w*(i/7-.5),y+h,-.017),.013,5)
  body.stone.box(stone,f,x,y+h+.044,.013,w+.169,.078,.147)
}

// The grilles belong outside the two tall windows of each trade. Thin
// half-rounds line the meeting rails to keep the figures clear behind.
function shopLights(work:YardWork,o:Hole){
  const {x,w,h,y}=o
  const {body,trim}=work,p=axis.pos
  recess(body.get('whitewash'),axis,o,cream,room.front)
  panes(work,axis,o,-.149,bottle,2,3)
  frame(work,axis,x,y,w,h,cream)
  body.stone.box(stone,axis,x,y-.063,.026,w+.387,.146,.39)
  for(const v of [y+.142,y+h*2/3,y+h-.108]){
    trim.iron.box(iron,axis,x,v,.129,w+.195,.036,.034)
    for(const s of sides)trim.iron.box(iron,axis,x+s*w*.522,v,.061,.056,.117,.184)
  }
  for(let i=-3;i<=3;i++){
    const u=x+i*w*.14
    rod(trim.iron,iron,p(u,y,.128),p(u,y+h,.128),.012,5)
    trim.iron.box(0xb78d4b,axis,u,y+h*2/3,.137,.041,.087,.038)
  }
  body.wood.box(cream,axis,x,y-.019,-.323,w+.127,.081,.262)
  for(const s of sides)trim.wood.box(chalk,axis,x+s*(w*.5+.039),y+h*.5,-room.front,.093,h+.066,.102)
}

function stepsUp(work:YardWork){
  const {body,trim}=work,{x,w,head}=entry
  const run=(steps.end-steps.start)/3
  for(let i=0;i<3;i++){
    const top=(i+1)*floor/3,n=-steps.start-i*run,span=w+.077*(3-i)
    body.stone.box(0x978573,axis,x,top*.5-.011,n-run*.5,span,top+.018,run)
    course(trim.stone,stone,axis,x-span*.5,x+span*.5,top,[[-.047,n-.048],[-.046,n+.021],[-.011,n+.024],[.001,n-.003],[0,n-run]])
  }
  recess(body.get('whitewash'),axis,{x,w,y:0,h:head},cream,room.front)
  frame(work,axis,x,floor,w,head-floor,oak)
  lintel(work,axis,x,head,w,chalk,true)
  const transom=3.12
  panes(work,axis,{x,w,y:transom,h:head-transom},-.182,bottle,4,1)
  for(const s of sides){
    const u=x+s*(w*.5+.157)
    body.stone.box(cream,axis,u,(head+floor)*.5,.069,.226,head-floor,.227)
    trim.stone.box(chalk,axis,u,(head+floor)*.5,.188,.144,head-floor,.042)
    body.stone.box(stone,axis,u,floor+.15,.113,.291,.32,.271)
    const v=x+s*(w*.5-.034)
    body.wood.box(bottle,axis,v,(floor+head)*.5,-.177,.081,head-floor,.315)
  }
  const u=x+w*.5-.061
  leaf(work,along(point(u,.176),point(u-.022,1.466)),w-.095,floor+.078,transom-floor-.124,bottle)
  body.wood.box(oak,axis,x,floor-.026,-.036,w,.079,.132)
}

export function front(work:YardWork){
  const {body,trim}=work
  const p=port(axis,c,d,carriage),windows:Hole[]=[],barred:Hole[]=[],shops:Hole[]=[]
  const door={x:entry.x,w:entry.w,y:0,h:entry.head}
  const bay=width/7
  for(let i=0;i<7;i++){
    const x=(i+.5)*bay
    if(i<5&&i!==2){
      shops.push({x,w:1.696,y:1.034,h:2.616})
      barred.push({x,w:1.421,y:.106,h:.518})
    }
    for(const [y,h] of [[5.318,2.623],[9.412,2.268]])windows.push({x,y,w:1.502,h})
  }
  const low=.81
  pierced(body.stone,axis,width,0x9f907c,low,[...barred,p.near,door])
  pierced(body.get('render'),axis,width,0xd5b586,mainHeight,[...windows,...shops,p.near,door],low)
  for(const [i,o] of windows.entries()){
    sash(body,trim,axis,{...o,width:o.w,frame:chalk,room:(i+1)%5,trim:cream,id:i+6653})
    if(i%2===0&&i!==0&&i!==12){
      const x=o.x
      raised(body.stone,0xc0ad8e,axis,x,4.876,.002,1.838,.464,.067,.026)
      raised(trim.stone,chalk,axis,x,4.876,.071,1.686,.381,.036,.016)
      for(const s of sides)rod(trim.stone,stone,axis.pos(x+s*.724,4.876,.103),axis.pos(x+s*.724,4.876,.125),.061,8)
    }
  }
  for(const [i,o] of barred.entries())basement(work,axis,o,6650+i)
  for(const o of shops)shopLights(work,o)
  stepsUp(work)
  for(const [y,col] of [[4.513,chalk],[8.49,cream]]){
    course(body.stone,col,axis,0,width,y,[[-.107,.018],[-.107,.14],[-.034,.14],[-.022,.186],[.062,.204],[.08,.011]])
  }
  // Slim horizontal joints rusticate the ground floor piers.
  for(let i=0;i<6;i++){
    const x=i*bay
    const l=Math.max(0,x-.304),r=Math.min(13.621,x+.304)
    for(let j=0;j<8;j++)trim.stone.box(0xc3a77e,axis,(l+r)*.5,1.132+.386*j,.002,r-l,.019,.016)
  }
  cornice(body,axis,width,mainHeight,cream,true)
  drain(work,axis,.184,mainHeight)
  rear(work,p,7,mainHeight)
  party(work,b,c,mainHeight)
  party(work,d,a,mainHeight)
  p.vault(work,bottle)
  mansard(work,mainHeight)
}

export function innFront(work:YardWork){
  const {body,trim}=work
  const p=port(alley,h,j,passage)
  const windows:Hole[]=[],lights:Hole[]=[]
  for(let i=0;i<3;i++){
    const x=span*(i+.5)/3
    for(const [y,h] of [[4.327,1.921],[7.374,1.779]])windows.push({x,y,w:1.213,h})
  }
  for(const x of [1.124,3.019])lights.push({x,y:.849,h:1.812,w:1.264})
  pierced(body.stone,alley,span,0x9f8c73,.638,[p.near])
  pierced(body.get('render'),alley,span,0xc48756,smallHeight,[...windows,...lights,p.near],.638)
  for(const [i,o] of windows.entries())sash(body,trim,alley,{...o,width:o.w,frame:cream,room:(i+3)%6,id:i+6681})
  const red=0x783c2b
  for(const o of lights){
    const {x,y,h,w}=o
    recess(body.get('whitewash'),alley,o,0xe6d4ad,.31)
    panes(work,alley,o,-.122,cream,2,4)
    frame(work,alley,x,y,w,h,red)
    body.stone.box(stone,alley,x,y-.065,.031,w+.247,.126,.341)
    // Slender hinged boards folded in pairs between the lights.
    for(const s of sides){
      const u=x+s*.839
      body.wood.box(bottle,alley,u,y+h*.5,.087,.269,h,.117)
      for(const v of [.34,1.24]){
        raised(trim.wood,0x496157,alley,u,y+v,.142,.215,v<.8?.471:.947,.039,.014)
        trim.iron.box(iron,alley,u,y+v+.069,.182,.266,.046,.026)
      }
    }
  }
  course(body.stone,cream,alley,0,span,3.561,[[-.087,.013],[-.074,.136],[-.03,.15],[.061,.177],[.073,0]])
  cornice(body,alley,span,smallHeight,cream)
  rear(work,p,3,smallHeight)
  party(work,g,h,smallHeight)
  party(work,j,e,smallHeight)
  p.vault(work,red)
  const flue=pitched(body,[e,g,h,j],smallHeight,4.867,0x99492d,.118)
  flue(.684,0xab8763,.722)
  dormer(body,alley,span*.5,smallHeight,-.31,668,true)
  const top=smallHeight+2.01
  for(const s of sides)beam(trim.wood,cream,alley.pos(span*.5+s*.87,top-.128,-.038),
    alley.pos(span*.5,top+.537,-.038),.08,.061,.008)
  drain(work,shifted(alley,0,-.013),span-.15,smallHeight)
}

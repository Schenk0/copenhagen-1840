import type {Frame} from '../geometry'
import {iron,light,reveal} from '../holmen/stonework'
import {plank,rows} from '../holmen/yard/exterior'
import {face,type House,rectangle} from '../holmen/yard/plan'
import {arch,archFace,cornice,shifted,sides} from '../mason'
import {rod} from '../moulding'
import {at,fod} from '../orlog/site'
import {pierced} from '../palace/masonry'
import {pitched} from '../pitched'
import type {YardWork} from '../wing'
import {fanlight,glass} from '../windows'
import {shotBeds} from './shot'
import {galleries,opening,throat,walls,wings} from './site'

export const blueTiles=0x49494c
const yellow=0xcfa665,trimStone=0xcdbea1,base=0x8e816e
const high=25*fod,rise=6.165

function store(w:YardWork,h:House,south:boolean){
  const {body,trim}=w
  for(let i=0;i<4;i++){
    const {w:width,f}=face(h,i)
    const end=i%2===1, bays=end?2:9
    const eastEnd=i===(south?1:3)
    const columns=eastEnd?[]:rows(width,bays,[[.903,2.788]],1.522)
    // The inward wall still had its tall 1836 windows in 1840.
    const windows=rows(width,bays,[[5.222,1.52]],1.435)
    const doors=[]
    const pilasters=new Set<number>()
    for(const [j,{x}] of columns.entries()){
      if(i===2||i===0&&j%4===0){
        doors.push({x,y:.09,w:2.398,h:4.096,rise:1.199})
        pilasters.add(j)
        pilasters.add(j+1)
      }else windows.push(columns[j])
    }
    pierced(body.get('straw'),f,width,yellow,high,[...windows,...doors])
    body.stone.box(base,f,width/2,.017,.013,width,.113,.083)
    cornice(body,f,width,high-.018,trimStone)
    for(const [j,v] of windows.entries()){
      light(w,f,v,Math.floor(f.z)+j,'sash')
      body.stone.box(trimStone,f,v.x,v.y-.066,0,v.w+.224,.132,.368)
    }
    for(const [j,v] of doors.entries()){
      const {x,y,w:span,rise:r}=v
      reveal(w,f,v,.241,yellow)
      const spring=y+v.h-r
      const p=(u:number,t:number)=>f.pos(x+u,t,-.224)
      glass(body.panes,0x948570,j,p(-r,spring),p(-r,spring+r),p(r,spring+r),p(r,spring),fanlight)
      if(south&&i===2&&j%2===0){
        for(const s of sides){
          const u=x+s*r/2
          body.iron.box(0x413f3b,f,u,(spring+y)/2,-.156,r-.012,spring-y,.084)
          for(const t of [.43,1.496,2.73])trim.iron.box(iron,f,u,t,-.097,r-.053,.076,.057)
        }
      }else plank(w,f,{...v,h:v.h-r,tone:j%3===0?0x5c513d:0x575041},-.108)
      arch(body.stone,0xb38a5a,archFace(f,x,spring,r,r),0,.136,-.022,.073)
      body.stone.box(trimStone,f,x,spring,.022,span+.338,.126,.177)
      for(let k=1;k<6;k++){
        const a=k*Math.PI/6
        rod(trim.iron,iron,f.pos(x,spring,-.12),f.pos(x+r*Math.cos(a),spring+r*Math.sin(a),-.12),.027,5)
      }
    }
    for(const j of pilasters){
      const x=j*width/bays
      body.get('straw').box(yellow,f,x,high/2,.065,.771,high,.18)
      body.stone.box(trimStone,f,x,high-.481,.111,.876,.161,.233)
      body.stone.box(base,f,x,.213,.086,.847,.469,.246)
    }
    if(!end)roofLights(w,f,h.depth,windows.slice(1,8).map(v=>v.x))
  }
  pitched(body,h.p,high,rise,blueTiles)
}

// Low iron skylights follow the slope of the hipped roof.
function roofLights({body,trim}:YardWork,f:Frame,depth:number,centres:number[]){
  const p=(x:number,t:number)=>f.pos(x,high+t*rise+.068,.331-(.331+depth/2)*t)
  for(const [j,x] of centres.entries()){
    const l=x-.398,r=x+.398
    glass(body.panes,0x8d8982,j,p(l,.24),p(l,.39),p(r,.39),p(r,.24),fanlight)
    for(const u of [l,x,r])rod(trim.iron,iron,p(u,.24),p(u,.39),.035,4)
    for(const t of [.24,.315,.39])rod(trim.iron,iron,p(l,t),p(r,t),.035,4)
  }
}

function gallery(w:YardWork,f:Frame){
  const {body,trim}=w
  const half=12*fod
  const door={x:half,y:-.053,w:2*opening,h:4.428,rise:1.242}
  for(const [i,g] of [shifted(f,-half,throat/2),at(f,half,-throat/2,Math.PI)].entries()){
    const windows=i===1?rows(2*half,1,[[5.231,1.488]],1.18):[]
    pierced(body.get('straw'),g,half*2,yellow,high,[door,...windows])
    reveal(w,g,door,throat/2,yellow)
    for(const [j,v] of windows.entries())light(w,g,v,88+j,'gallery')
    const spring=door.h+door.y-door.rise
    arch(body.stone,trimStone,archFace(g,half,spring,opening,door.rise),0,.292,-.032,.128,17)
    body.stone.box(trimStone,g,half,4.876,.076,2*half,.149,.227)
    cornice(body,g,2*half,high-.018,trimStone)
    for(const s of sides){
      const x=half+s*(opening+.195)
      for(let j=0;j<9;j++)body.stone.box(trimStone,g,x,(j+.5)*spring/9,.048,.39,spring/9-.017,.161)
      body.stone.box(base,g,x,.14,.071,.414,.352,.219)
    }
  }
  // Both iron leaves are shown open against the reveals.
  for(const s of sides){
    const x=(opening-.087)*s
    for(let i=0;i<13;i++)trim.iron.box(iron,f,x,1.534,-1.23+i*.158,.042,2.941,.042)
    for(const y of [.178,1.108,2.896])body.iron.box(iron,f,x,y,-.28,.074,.078,2.031)
  }
  pitched(body,rectangle(f,-half,half,throat/2,-throat/2),high,1.447,blueTiles,0)
}

export function shotCourt(w:YardWork){
  for(const [i,h] of wings.entries())store(w,h,i===0)
  for(const g of galleries)gallery(w,g)
  const height=7.5*fod
  for(const {f,w:span} of walls){
    w.body.get('straw').box(yellow,f,span/2,height/2-.078,0,span+.154,height+.03,.564)
    w.body.stone.box(base,f,span/2,.183,0,span+.166,.429,.612)
    w.body.stone.box(trimStone,f,span/2,height-.059,0,span+.182,.136,.684)
  }
  shotBeds(w)
}

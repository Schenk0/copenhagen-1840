import {through} from '../archway'
import {along,type Frame} from '../geometry'
import {arch,archFace,cornice,shifted,shutters,sides,wall} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {fanlight,glass,opened} from '../windows'
import {prop} from '../world'
import {doorLeaf,iron,lime,sandstone,type Light} from '../holmen/stonework'
import {ash,teal} from '../holmen/yard/exterior'
import {face,rectangle} from '../holmen/yard/plan'
import {slope,streetWing,type Front} from './fronts'
import {houses,type House} from './houses'
import {airing,frontage,glazingBars,linen,quayWall} from './quayBays'
import {gallery} from './loggia'
import {roof} from './roofs'
import {courtDoor,lining,trueWindow} from './lodging/lights'
import {entry,front280} from './lodging/site'

const ivory=0xebe1ca,granite=0x837566,lead=0x655d52
const tan=0xa4977f,umber=0x634936

function casement({body,trim}:YardWork,f:Frame,o:Hole,id:number,c:number,room:number,swing:number,framed:boolean){
  const {x,y,w,h}=o,p=f.pos
  const top=y+h,l=x-w*.5,r=x+w*.5
  const pair=swing===2
  recess(body.stone,f,o,0x998e7c,pair?.51:.208)
  if(pair){
    linen({body,trim},f,o,id)
    const high=y+h*.652
    glass(body.panes,c,id,p(l,high,-.195),p(l,top,-.195),p(r,top,-.195),p(r,high,-.195),fanlight)
  }else glass(body.panes,c,id,p(l,y,-.195),p(l,top,-.195),p(r,top,-.195),p(r,y,-.195),room,true,swing)
  body.stone.box(tan,f,x,y-.048,-.039,w+.176,.107,.416)
  trim.stone.box(0x756755,f,x,y-.124,.086,w+.092,.039,.096)
  glazingBars(trim.wood,f,o,c)
  if(framed){
    for(const s of sides)raised(trim.stone,ivory,f,x+s*(w*.5+.056),y+h*.5,-.017,.13,h+.094,.102,.018)
    body.stone.box(ivory,f,x,top+.048,.034,w+.249,.134,.112)
    trim.stone.box(lime,f,x,top+.147,.078,w+.363,.055,.164)
  }
  if(!swing)return
  for(const s of pair?sides:[swing]){
    const hinge=x-s*(w*.5-.043)
    const theta=pair?1.269+(id+s+3)%5*.224:.816+id%7*.144
    const span=w*.477,high=y+h*.627,pivot=theta>1.57?.061:-.079
    const side=along(f.point(hinge,pivot),f.point(hinge+s*span*Math.cos(theta),pivot+span*Math.sin(theta)))
    if(pivot>0){
      for(const v of [y+.134,high-.143])trim.iron.box(lead,f,hinge,v,-.016,.031,.091,.174)
    }
    for(const u of [.019,span-.02])trim.wood.box(c,side,u,(y+high)/2,0,.041,high-y,.051)
    for(let i=0;i<4;i++)trim.wood.box(c,side,span*.5,y+(high-y)*i/3,0,span,i%3?.022:.052,.048)
    const q=side.pos
    trim.get('crownGlass').quad(0xc5cbbc,q(0,y,0),q(0,high,0),q(span,high,0),q(span,y,0),1,3)
  }
}

function stoop(work:YardWork,f:Frame,o:Light,c:number){
  const {x,y,w,h,rise=0}=o,{body,trim}=work
  const steps=Math.max(1,Math.round(y/.172))
  const run=.221,reach=.385+run*(steps-1)
  doorLeaf(work,f,o,.27,c)
  for(let i=0;i<steps;i++){
    const high=y*(1-i/steps),n=i*run
    raised(body.stone,ash,f,x,high*.5,n-.021,w+.329,high,.371,.022)
    trim.stone.box(0x978977,f,x,high-.029,n+.189,w+.376,.066,.379)
  }
  const span=w+.287,top=y+h-rise
  for(const s of sides){
    const u=x+s*(span*.5-.074)
    raised(body.stone,sandstone,f,x+s*(w+.164)*.5,(top+y)*.5,-.031,.163,top-y,.168,.026)
    if(steps<3)continue
    for(let i=0;i<steps;i++){
      const n=.257+run*i,z=y*(1-i/steps)
      trim.iron.box(iron,f,u,z+.443,n,.035,.914,.036)
      for(const h of [.11,.804])trim.iron.post(lead,f.point(u,n),z+h,z+h+.054,.029)
    }
    const a=f.pos(u,y+.906,.257),b=f.pos(u,y/steps+.906,reach-.128)
    rod(body.iron,iron,a,b,.034,7)
    rod(trim.iron,iron,f.pos(u,y+.906,.027),a,.034,7)
    ring(trim.iron,iron,along(f.point(u,0),f.point(u,1)),reach-.084,b[1]-.086,0,.081,.017)
  }
  if(rise)arch(body.stone,sandstone,archFace(f,x,top,w*.5,rise),0,.169,-.031,.172,9)
  else{
    raised(body.stone,sandstone,f,x,top+.067,-.023,w+.383,.181,.227,.028)
    course(trim.stone,ivory,f,x-w*.5-.227,x+w*.5+.227,top+.184,[
      [-.051,0],[-.051,.183],[-.013,.216],[.038,.246],[.088,.246],[.088,-.016]
    ])
  }
  prop(rectangle(f,x-span*.5,x+span*.5,.014,reach-.029))
  groundContact(f.point(x,.366*reach),Math.atan2(f.dz,f.dx),span+.459,reach,.491)
}

function basement({body,trim}:YardWork,f:Frame,o:Hole,bar:boolean,c:number){
  const {x,y,w,h}=o,p=f.pos
  const l=x-w*.5,r=x+w*.5,ledge=y+h
  recess(body.stone,f,o,granite,.272)
  if(!bar){
    glass(body.panes,c,Math.abs(Math.round(f.x+x*23)),p(l,y,-.244),p(l,ledge,-.244),p(r,ledge,-.244),p(r,y,-.244),2,true)
    for(const u of [l+.04,x,r-.04])trim.wood.box(c,f,u,y+h*.5,-.123,.059,h,.162)
    body.stone.box(granite,f,x,y-.069,-.041,w+.143,.136,.343)
    trim.iron.box(lead,f,x,y+h*.5,-.059,w,.041,.046)
    return
  }
  // Narrow upper view into the cellar. The sloping boards mask the
  // point where the stairs would descend under the street surface.
  wall(body.wood,0x31271e,f,l,r,y,ledge,-.274)
  for(const u of [l+.032,r-.032])body.wood.box(c,f,u,ledge*.5,-.085,.104,ledge,.163)
  body.wood.box(c,f,x,ledge-.044,-.086,w,.116,.164)
  body.wood.box(umber,f,x,.039,-.021,w-.061,.084,.257)
  for(const v of [.306,.816,1.184])trim.wood.box(0x171411,f,x,v,-.243,w-.058,.051,.041)
  trim.wood.box(c,f,x-.311,ledge*.499,-.094,w*.37,ledge-.084,.074)
  trim.wood.box(c,f,x+.421,ledge*.5,-.136,w*.244,ledge-.042,.078)
  dress(f)('latch',x-.164,.777,-.035)
  trim.stone.box(granite,f,x,.026,.641,w,.067,.233)
  for(const s of sides){
    const u=x+s*(w*.5+.126)
    body.stone.box(granite,f,u,.091,.38,.245,.242,.934)
    for(const n of [.107,.764])trim.iron.box(iron,f,u,.586,n,.048,.883,.047)
    rod(body.iron,iron,p(u,1.017,.014),p(u,1.017,.843),.033)
    trim.wood.box(c,f,u,1.374,.041,.263,.733,.098)
  }
  prop(rectangle(f,l-.236,r+.236,.024,.832))
}

function rainwater({trim}:YardWork,f:Frame,w:number,y:number){
  const u=w-.151
  const p=(h:number,n:number)=>f.pos(u,h,n)
  trim.iron.post(lead,f.point(u,.111),.339,y-.645,.059,.069)
  rod(trim.iron,lead,p(y-.645,.111),p(y-.091,.309),.063)
  trim.iron.post(lead,f.point(u,.304),y-.224,y-.042,.093,.162)
  rod(trim.iron,lead,p(.339,.111),p(.159,.376),.068,7)
  for(let t=.647;t<y-.71;t+=2.618)trim.iron.box(iron,f,u,t,.103,.188,.052,.203)
}

export function lights(w:number,d:House){
  const base=d.base??1.181,bay=w/d.bays
  const level=(d.eave-base-.242)/d.floors
  const at=(i:number)=>w-bay*(i+.5)
  return {base,bay,level,at}
}

function facade(work:YardWork,h:Front,d:House,side:number,id:number){
  const {body,trim}=work,H=slope(h),{w,f}=face(H,side)
  const front=!side,back=side===2
  const wing=streetWing(h)
  const closed=front?d.coach:undefined
  const gates:Hole[]=[]
  if(wing.gate&&h.portal&&side%2===0)gates.push({
    x:front?wing.gate[0]:w-wing.gate[1],y:-.094,w:wing.gate[2],h:h.portal.spring+h.portal.rise+.094
  })
  const home=h===front280,lot=!back&&houses[h.lot]===d?h.lot:0
  const sailCourt=side===1&&lot===24
  const count=front||home&&back?d.bays:!back&&d.sideBays?d.sideBays:Math.max(1,Math.round(w/(back?2.54:2.328)))
  const {base,bay,level,at}=lights(w,{...d,bays:count})
  const top=d.eave,cap=d.family==='red'?0xd3c0a3:lime
  const lower:Light[]=[],upper:Light[]=[]
  const door=front?d.door:undefined
  const join=d.join??teal
  const sash=d.sash??(back?0xbba888:ivory)
  const width=Math.min(1.364,bay*.637)
  const span=front&&d.projection?bay*d.projection:0
  const raisedFront=shifted(f,0,.129)
  const l=(w-span)*.5,r=l+span
  if(closed){
    const {x,w,spring,rise}=closed
    const leaf={x,y:-.09,w,h:spring+rise+.09,rise}
    gates.push(leaf)
    doorLeaf(work,f,leaf,.255,join)
    arch(body.stone,sandstone,archFace(f,x,spring,w*.5,rise),0,.193,-.02,.148,11)
    for(const s of sides){
      const u=x+s*(w*.5+.106)
      raised(body.stone,sandstone,f,u,spring*.5,-.047,.212,spring,.197,.025)
      body.stone.box(lime,f,u,spring,.067,.37,.14,.245)
      body.stone.post(granite,f.point(u,.143),-.091,.563,.192,.117)
    }
  }
  if(home&&back){
    const opening={x:w-entry.x,y:-.09,w:entry.w,h:entry.high+.09}
    gates.push(opening)
    courtDoor(work,f,opening)
  }
  upper.push(...gates)
  lower.push(...gates)
  for(let i=0;i<count;i++){
    for(let j=0;j<d.floors;j++){
      // The little sail loft closes off the rear of the court below its
      // ridge. The last floor of Holm's house looks out above it.
      if(sailCourt&&i<2&&j<2)continue
      const shift=d.paired?(i%2?.282:-.282):lot===29&&i>0?(i===1?-.229:.229):0
      const x=at(i)+(front&&j?shift:0)
      const short=lot===10&&j===d.floors-1
      const y=base+level*(j+(short?.312:.213))
      const tall=short?.476:j===d.floors-1?.589:.652
      const balcony=front&&j===d.floors-1&&d.gallery?.includes(i)
      const foot=balcony?.43:0
      const light={x,y:y-foot,w:width,h:Math.min(level*tall,2.214)+foot}
      if(balcony)gallery(work,f,x,y-foot-.038,width+.266,.36)
      if(!j){
        if(gates.some(g=>Math.abs(g.x-x)<(width+g.w)*.5+.112))continue
        if(door===i){
          const sill=Math.min(.936,base*.689)
          const aperture={x,y:sill,w:Math.min(1.48,bay*.74),h:y+light.h-sill,rise:id%3===0?.178:0}
          stoop(work,f,aperture,join)
          lower.push(aperture)
          upper.push(aperture)
          continue
        }
        const tavern=front&&(Array.isArray(d.tavern)?d.tavern.includes(i):d.tavern===i)
        const pane={x,y:tavern?.02:.206,w:tavern?1.187:width*.852,h:tavern?base+.333:base-.367}
        lower.push(pane)
        if(tavern)upper.push(pane)
        basement(work,f,pane,tavern,join)
      }
      upper.push(light)
      if(home&&(front&&i>6&&j===2||back&&i<5&&(j===2||i>=3))){
        trueWindow(work,f,light,back?i:count-i-1,back)
        continue
      }
      const open=front?(airing(lot,i,j)?2:opened(id,i,j)):sailCourt&&i===3&&j===1?2:0
      const face=span&&j>0&&x>l&&x<r?raisedFront:f
      casement(work,face,light,id*231+i*11+j,sash,front&&!j?(d.shop??-1):-1,open,!!(d.framed&&front&&j===1))
      if(!j&&front&&d.shutters?.includes(i))shutters(trim,f,x,y,width*.906,light.h,join)
      if(!j&&sailCourt&&i===3)shutters(trim,f,x,y,width*.827,light.h,join)
    }
  }
  pierced(body.stone,f,w,back?granite:0x95836d,base,lower)
  if(lot&&!d.family)quayWall(body.get('render'),f,w,d,lot,count,base,level,upper)
  else pierced(body.get(d.family??'render'),f,w,d.paint,top,upper,base)
  if(home)lining(work,f,w,upper,back)
  cornice(body,f,w,top-.031,cap,d.framed&&front)
  if(front)frontage(work,f,lot,d,w,base,level)
  if(!back){
    const y=base+level
    course(body.stone,cap,f,.008,w-.008,y,[
      [-.092,-.002],[-.092,.089],[-.023,.102],[.012,.154],[.087,.154],[.087,-.001]
    ])
    if(span){
      const holes=upper.filter(v=>v.y>y&&v.x>l&&v.x<r).map(v=>({...v,x:v.x-l}))
      const masonry=body.get(d.family??'render')
      pierced(masonry,shifted(raisedFront,l,0),span,d.paint,top,holes,y)
      for(const x of [l,r])masonry.quad(d.paint,f.pos(x,y,0),f.pos(x,top,0),
        raisedFront.pos(x,top,0),raisedFront.pos(x,y,0))
      body.stone.box(cap,f,w*.5,y,.16,span+.115,.173,.188)
      body.stone.box(cap,f,w*.5,top-.061,.167,span+.171,.224,.36)
    }
    if(!sailCourt){
      trim.drain(f,w,door===undefined?-1:at(door),3*id)
      rainwater(work,f,w,top)
    }
    if(d.ironwork){
      for(let j=1;j<d.floors;j++)for(let i=1;i<count;i+=2){
        const u=i*bay,h=base+j*level-.315
        trim.iron.box(iron,f,u,h,.068,.054,.542,.065)
        trim.iron.box(iron,f,u,h,.074,.182,.067,.088)
      }
    }
  }
}

export function buildHouse(work:YardWork,h:Front,d:House){
  const {body,trim}=work
  const seed=Math.round(h.lot*177+h.p[0][0]*31)
  for(let i=0;i<4;i++){
    const {w,f}=face(slope(h),i)
    if(i===0||i===2||h.side===i||d===houses[24]&&i===1)facade(work,h,d,i,seed+i)
    else wall(body.get('render'),0xb7aa99,shifted(f,0,-.021),0,w,-.145,d.eave+.038)
  }
  if(h.portal)through(body,trim,streetWing(h),h.portal.spring,h.portal.rise,false,d.join)
  roof(work,h,d)
}

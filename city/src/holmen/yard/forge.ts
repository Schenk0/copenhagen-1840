import * as T from 'three'
import {Batch,frame,random,type Frame,type V} from '../../geometry'
import {hip} from '../../hip'
import {archFace,bead,sides,wall} from '../../mason'
import {raised,rod} from '../../moulding'
import {pierced} from '../../palace/masonry'
import {pitched} from '../../pitched'
import {beam,ring} from '../../timbers'
import type {YardWork} from '../../wing'
import {fanlight,glass} from '../../windows'
import {iron,pearl,reveal,shadow} from '../stonework'
import {type Bay,ash,clay,elevation,gabled,oxblood,pine,plank,rows,soot,stacks,tar,teal} from './exterior'
import {anchors,forge,loft} from './grounds'
import {face,house,rectangle} from './plan'
import {ironworksFlues} from './routes'

const buff=0xccbb99
const red=0x9d5034
const charcoal=0x282825

// Two plastered shafts with exposed brick above the final string course.
// The smaller chimneys connect several hearths along the roof ridge.
function flue({body,trim}:YardWork,[x,y,z]:V,large:boolean){
  const f=frame([x,z],forge.f.dx,forge.f.dz)
  const size=large?1.778:1.04
  const bottom=large?6.27:5.72
  const top=y-(large?3.641:1.651)
  const s=body.stone
  s.box(large?0xb7aa94:0x9d8976,f,0,(bottom+top)*.5,0,size,top-bottom,size)
  const dark=body.get('red')
  dark.box(0x754a36,f,0,(top+y)*.5,0,size*.942,y-top,size*.942)
  for(const h of large?[top-5.084,top-2.612,top]:[top]){
    s.box(0x756557,f,0,h-.131,0,size+.116,.11,size+.116)
    s.box(ash,f,0,h,0,size+.187,.176,size+.187)
  }
  for(const h of [top+.403,y-.571])trim.iron.box(iron,f,0,h,0,size*.942+.031,.084,size*.942+.031)
  dark.box(0x5c4235,f,0,y-.202,0,size+.148,.283,size+.148)
  s.box(soot,f,0,y-.046,0,size+.084,.116,size+.084)
  body.iron.box(0x1d1b19,f,0,y+.021,0,size*.773,.029,size*.773)
}

// The glazier's smaller crown-glass lights follow a tall shop opening.
// Unlike the offices, the glass has no domestic curtains.
function clerestory(work:YardWork,f:Frame,v:Bay,id:number){
  const {body,trim}=work
  const {x,w,h,y}=v
  const l=x-w*.5,r=x+w*.5
  const p=(u:number,t:number)=>f.pos(u,t,-.229)
  reveal(work,f,v,.241)
  glass(body.panes,0x897965,id,p(l,y),p(l,y+h),p(r,y+h),p(r,y),fanlight)
  const cols=Math.max(2,Math.round(w/.514))
  const levels=Math.round(h/.458)
  for(let i=0;i<=cols;i++){
    const u=l+i*w/cols
    const a=cols>3&&i%2?.023:.052
    body.wood.box(0x827969,f,u,y+h*.5,-.177,a,h,.111)
  }
  for(let i=0;i<=levels;i++){
    const major=i===0||i===levels||i===Math.round(levels*.583)
    const b=major?body.wood:trim.wood
    b.box(0x7d7361,f,x,y+i*h/levels,-.157,w,major?.061:.021,.087)
  }
  body.stone.box(ash,f,x,y-.063,-.023,w+.181,.135,.422)
}

function coals({body,trim}:YardWork,b:Batch,f:Frame,g:Bay,index:number){
  const {x,y,h,w}=g
  const rng=random(886+index*73)
  const p=f.pos
  const depth=3.12
  const l=x-w*.5,r=x+w*.5
  for(const u of [l,r]){
    body.stone.quad(soot,p(u,y,0),p(u,y+h,0),p(u,y+h,-depth),p(u,y,-depth))
    raised(trim.wood,tar,f,u,y+h*.5,-.139,.191,h,.221,.021)
    for(const z of [.802,h-.419])trim.iron.box(iron,f,u,y+z,.05,.287,.099,.202)
  }
  body.stone.quad(charcoal,p(l,y+h,0),p(l,y+h,-depth),p(r,y+h,-depth),p(r,y+h,0))
  wall(body.get('red'),0x44312a,f,l,r,y,y+h,-depth)
  body.wood.box(tar,f,x,y+h+.032,.036,w+.441,.193,.321)
  const k=x+(index%2?.237:-.124),n=-1.978
  body.get('red').box(0x583835,f,k,.443,n,1.773,.878,1.142)
  body.stone.box(0x483e33,f,k,.898,n,1.891,.139,1.235)
  for(const s of sides)body.stone.box(0x382e27,f,k+s*.791,1.624,n-.348,.229,1.64,.853)
  const c=body.iron
  c.quad(0x47352c,p(k-.987,1.614,n+.81),p(k-.37,y+h,n-.155),p(k+.37,y+h,n-.155),p(k+.987,1.614,n+.81))
  for(const s of sides)c.quad(0x44332a,p(k+s*.987,1.614,n+.81),p(k+s*.37,y+h,n-.155),
    p(k+s*.37,y+h,-depth),p(k+s*.987,1.614,-depth))
  c.box(iron,f,k,1.689,n+.804,2.053,.168,.126)
  // Bright clinker is confined to the mouth of the hearth.
  for(let j=0;j<52;j++){
    const a=rng()*Math.PI*2,d=Math.sqrt(rng()),r=.063+rng()*.084
    const u=k+Math.cos(a)*d*.705,v=n+Math.sin(a)*d*.48
    const t=.941+(1-d)*.13+rng()*.07
    const dark=d>.83||rng()<.34
    const colour=dark?0x4a2d24:d<.22?0xffcd6e:d<.49?0xf58438:0xb33e1d
    const pieces=dark?trim.stone:b
    pieces.post(colour,f.point(u,v),t-r*.517,t+.048,r,r*.49,5)
  }
  // An iron bar across the reveal keeps passers-by clear of the work.
  for(const t of [.283,.927])rod(body.iron,iron,p(l,t,-.133),p(r,t,-.133),.046)
  for(const s of sides)trim.iron.box(iron,f,x+s*w*.269,.475,-.15,.048,.946,.065)
}

function heavy(work:YardWork,fire:Batch){
  const {body,trim}=work
  const eave=3.992
  for(const i of [0,2]){
    const {w,f}=face(forge,i)
    const lights=rows(w,18,[[.958,2.389]],1.797)
    for(const j of [1,4,8,11,15]){
      lights[j]={x:lights[j].x,y:.076,h:3.022,w:2.464,type:i===0&&j!==8?'store':'hatch',
        tone:j===8?teal:0x584337}
    }
    pierced(body.get('render'),f,w,0xc3b795,eave,lights)
    for(const [j,g] of lights.entries()){
      if(g.type==='store')coals(work,fire,f,g,j)
      else if(g.type==='hatch'){
        reveal(work,f,g,.213)
        plank(work,f,g,-.112)
      }else clerestory(work,f,g,837+j)
    }
    body.stone.box(0x756e62,f,w*.5,.087,-.034,w,.239,.16)
    body.wood.box(tar,f,w*.5,eave-.11,.048,w,.211,.342)
    if(i===2)continue
    for(let j=0;j<=18;j+=2){
      const x=w*j/18
      body.wood.box(tar,f,x,1.89,1.497,.163,3.83,.183)
      body.stone.box(0x776659,f,x,.131,1.497,.261,.332,.267)
      beam(body.wood,0x67513a,f.pos(x,3.992,-.08),f.pos(x,3.181,1.993),.139,.196)
      for(const s of sides){
        if(!j&&s===-1||j===18&&s===1)continue
        beam(trim.wood,tar,f.pos(x,2.387,1.491),f.pos(x+s*1.028,3.245,1.491),.101,.103)
      }
    }
    body.wood.box(soot,f,w*.5,3.26,1.48,w,.196,.181)
    for(let j=0;j<18;j++){
      const l=w*j/18,r=w*(j+1)/18
      const p=f.pos
      body.roof.quad(j%4===0?0x805242:0x8a4d39,p(l,3.218,2.051),p(l,4.097,-.017),p(r,4.097,-.017),p(r,3.218,2.051),(r-l)/2.09,1.131)
    }
  }
  gabled(work,forge,eave,4.385,red,0x9d8a71)
}

function foundry(work:YardWork){
  const {body,trim}=work
  const eave=6.121
  const {w,f,depth}=anchors
  const crown=house(f.point(4.883,-8.13),f.point(w-4.883,-8.13),depth-16.26)
  for(let i=0;i<4;i++){
    const {f,w}=face(anchors,i)
    const count=i%2?7:6
    const lights=rows(w,count,[[.956,4.296]],2.237)
    const door=i===0?1:i===1?3:i===2?4:-1
    if(i===3)lights.splice(4,3)
    if(door!==-1)lights[door]={x:lights[door].x,y:.077,w:3.327,h:4.247,type:'hatch',tone:0x4e5143}
    pierced(body.get('render'),f,w,0xd7c9a8,eave,lights)
    for(const [j,v] of lights.entries()){
      if(v.type==='hatch'){
        reveal(work,f,v,.21)
        plank(work,f,v,-.108)
        body.wood.box(tar,f,v.x,4.41,.016,v.w+.292,.211,.276)
        for(const s of sides)body.stone.box(shadow,f,v.x+s*1.737,.41,.018,.254,.898,.289)
        continue
      }
      clerestory(work,f,v,644+i*19+j)
    }
    body.stone.box(0x907e68,f,w*.5,.08,-.035,w,.274,.151)
    for(const t of [-.416,-.172])body.stone.box(buff,f,w*.5,eave+t,.068,w,.126,.257)
    const {f:g,w:span}=face(crown,i)
    const band=rows(span,Math.round(span/2.053),[[8.844,1.548]],1.61)
    body.wood.box(0x493a2e,g,span*.5,9.638,-.628,span,2.041,.114)
    for(const [j,v] of band.entries())clerestory(work,g,v,893+j+i*11)
    for(const u of [0,...band.map(v=>v.x+v.w*.5+.132)])body.wood.box(tar,g,u,9.51,-.137,.329,2.231,.376)
    for(const y of [8.764,10.451])body.wood.box(soot,g,span*.5,y,-.101,span+.18,.198,.39)
    if(i===1){
      for(const s of sides){
        const x=w/2+s*2.033
        trim.iron.box(iron,f,x,4.837,.218,.088,.106,.573)
        rod(trim.iron,iron,f.pos(x,4.774,.472),f.pos(x,4.258,.118),.027)
      }
    }
  }
  hip(body,anchors.p,crown.p,[0,1,2,3],eave,2.62,0x985139)
  pitched(body,crown.p,10.587,2.832,red,.378)
}

// An iron stock anchor on a low timber trestle. The flukes meet the
// shank in a single broad curve, worked hot beneath the steam hammer.
export function anchor(work:YardWork,f:Frame,x:number,n:number){
  const {body,trim}=work
  const p=(u:number,y:number,d=0)=>f.pos(x+u,y,n+d+.257*y)
  const c=body.iron
  for(const s of sides){
    body.wood.box(soot,f,x+s*.711,.211,n+.144,.317,.412,1.99)
    beam(body.wood,tar,p(.711*s,.132,-.541),p(0,2.153,-.219),.182,.179)
    beam(body.wood,tar,p(.711*s,.132,.643),p(.711*s,1.737,-.231),.156,.156)
    for(let i=0;i<8;i++){
      const q=(j:number)=>p(s*j*.164,.461+.0115*j*j)
      beam(c,iron,q(i),q(i+1),.211-i*.011,.209-i*.011,.016)
    }
    for(const d of [-.061,.061]){
      c.tri(iron,p(s*1.377,1.068,d),p(s*.957,1.351,d),p(s*1.477,1.803,d))
      c.tri(iron,p(s*1.377,1.068,d),p(s*1.633,1.253,d),p(s*1.477,1.803,d))
    }
    beam(trim.iron,iron,p(s*1.341,1.189),p(s*1.479,1.726),.169,.101,.02)
  }
  beam(body.wood,pine,p(-.886,1.599,-.226),p(.886,1.599,-.226),.273,.213)
  beam(c,iron,p(0,.388),p(0,3.336),.215,.218)
  ring(c,iron,f,x,3.458,n+.907,.228,.043,0,20)
  for(const s of sides){
    beam(body.wood,0x6d4e36,p(0,2.912,-.968*s),p(0,2.912,-.092*s),.219,.286)
    for(const d of [.264,.68,.899])trim.iron.box(iron,f,x,2.912,n+.747+s*d,.243,.318,.053)
  }
}

function sailCheck(work:YardWork){
  const {body,trim}=work
  const height=7.916
  for(let i=0;i<4;i++){
    const {f,w}=face(loft,i)
    const count=i%2?3:23
    const bays=rows(w,count,[[1.039,2.163],[4.899,2.133]],1.392)
    if(i===1)bays.splice(0,3)
    else if(i===3){
      bays[1]={x:w*.5,y:.089,w:3.171,h:3.476,type:'hatch',tone:oxblood}
      bays[4]={x:w*.5,y:4.176,w:2.552,h:2.881,type:'hatch',tone:teal}
    }else{
      for(const j of i===0?[1,5,6,9,13,16,19,21]:[1,6,18,22]){
        const big=j===1||j===5||j===6||j===19
        bays[j]={x:bays[j].x,y:big?.078:.322,h:big?3.332:2.947,w:big?2.54:1.52,
          type:big?'hatch':'door',tone:big?0x5a4b36:teal}
        if(j===1||j===19)bays[j+count]={x:bays[j].x,y:4.188,w:2.096,h:2.792,type:'hatch',tone:teal}
      }
    }
    elevation(work,f,w,{paint:0xd9c39b,eave:height,sash:0xb0a588,base:.197,drain:true},bays)
    body.stone.box(0xc0ad8e,f,w*.5,4.056,.058,w,.173,.221)
    if(i%2)continue
    for(const x of [0,15.78,31.68,57.02,w-.177]){
      body.stone.box(buff,f,x,3.84,.045,.367,7.66,.182)
      body.stone.box(ash,f,x,.383,.097,.511,.842,.244)
    }
    for(const x of [1.5,19.5]){
      const u=x*w/count
      body.wood.box(soot,f,u,7.52,.782,.182,.197,1.885)
      rod(trim.iron,iron,f.pos(u,6.972,1.688),f.pos(u,7.507,1.688),.027)
      ring(trim.iron,iron,f,u,7.037,1.688,.102,.018)
      for(const s of sides)beam(trim.wood,tar,f.pos(u+s*.217,7.462,.117),f.pos(u,7.423,1.253),.12,.11)
    }
  }
  gabled(work,loft,height,5.092,clay,buff)
  stacks(work,loft,height+5.092,[.088,.516,.747,.91])
  const end=face(loft,3)
  const curve=archFace(end.f,loft.depth*.5,8.084,1.354,1.311)
  for(let i=0;i<18;i++){
    const a=i/18*Math.PI,b=(i+1)/18*Math.PI
    body.stone.tri(charcoal,end.f.pos(loft.depth/2,8.084,.018),curve(a,0,.018),curve(b,0,.018))
    if(i%3===0)rod(trim.wood,ash,end.f.pos(loft.depth/2,8.084,.047),curve(a,0,.047),.03)
  }
  bead(body.stone,pearl,curve,0,.019,.136)
}

export function smithy(work:YardWork){
  const fire=new Batch()
  heavy(work,fire)
  foundry(work)
  sailCheck(work)
  for(const [i,p] of ironworksFlues.entries())flue(work,p,i<2)
  anchor(work,face(anchors,1).f,6.048,1.723)
  fire.mesh(work.trim.group,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),false)
}

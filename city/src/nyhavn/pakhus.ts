import {along,random,type Frame} from '../geometry'
import {iron,shadow} from '../holmen/stonework'
import {ash,clay,pine,plank,tar} from '../holmen/yard/exterior'
import {face,type House} from '../holmen/yard/plan'
import {shifted,sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {rectangle} from '../placement'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {both,store32} from './mouth'
import {casement,shutter,winch} from './storehouse'
import {hoisting} from './tackle'

const clayRed=0xab674d,dust=0xbe8a68,brown=0x5d4332,soot=0x514132
const {PI,sin,cos}=Math

// Single leaf shutters, still opening along the rows of vent lights.
// An arched brick head sits above the square shoulders of the board.
function vent({body,trim}:YardWork,f:Frame,o:Hole,i:number,swing:number){
  const {x,y,w,h}=o,p=f.pos
  const side=i%2?1:-1
  const l=x-w*.5,r=x+w*.5
  recess(body.stone,f,o,shadow,.269)
  wall(body.wood,0x211c14,f,l,r,y,y+h,-.257)
  const colour=[0x815130,0x6a4831,0x90624a,0x775033,0x583f30,0x875b3b,0x654033][(i+Math.round(y))%7]
  const at=(u:number,z:number,n:number)=>p(x+w*u*.5,y+h-.062+.126*(1-u*u)+z,n)
  for(let j=0;j<7;j++){
    const a=2*j/7-1,b=2*(j+1)/7-1
    trim.stone.quad(j%2?dust:clayRed,at(a,0,.033),at(a,.167,.044),at(b,.167,.044),at(b,0,.033))
  }
  const u=x+w*.5*side
  const board=along(f.point(u,.04),f.point(u-side*w*cos(swing),.04+w*sin(swing)))
  const z=side*.052
  body.wood.box(colour,board,w*.5,y+h*.5,0,w-.033,h-.044,.079)
  for(let j=0;j<5;j++)trim.wood.box(colour,board,w*(.1+.2*j),y+h*.5,0,w*.188,h-.026,.103)
  trim.iron.box(iron,board,w*.853,y+.5*h,z,.129,.072,.062)
  body.stone.box(0x875942,f,x,y-.044,-.065,w+.104,.102,.382)
  for(const t of [.163,.837]){
    trim.iron.box(iron,board,w*.412,y+h*t,z,w*.768,.053,.025)
    trim.wood.box(tar,board,w*.5,y+h*t,-z,w*.982,.096,.053)
  }
  if(swing>.38)for(const d of sides)trim.iron.box(iron,f,x+d*w*.199,y+h*.5,-.137,.034,h,.041)
}

function hood({body,trim}:YardWork,f:Frame,x:number,eave:number,h:number,lift:boolean){
  const red=h>5,half=red?1.341:1.425
  const head=eave+2.446,top=head+1.328
  const b=body.get(red?'red':'render')
  const paint=red?clayRed:0xd9a74b
  const p=f.pos
  b.box(paint,f,x,eave+1.218,.068,half*2,2.52,.194)
  b.tri(paint,p(x-half,head,.166),p(x,top,.166),p(x+half,head,.166),[0,21],[.5,22],[1,21])
  const width=red?1.792:1.406
  const frame=shifted(f,0,.171)
  b.box(paint,f,x,head-.016,.213,2*half+.184,.174,.307)
  for(const s of sides){
    const u=x+half*s
    b.quad(paint,p(u,eave,.167),p(u,head,.167),p(u,head,-h),p(u,eave,-h))
    body.roof.quad(red?0x804532:clay,p(u,head,.417),p(x,top,.417),p(x,top,-h),p(u,head,-h),1.106,h*.51)
    beam(body.wood,soot,p(u,head,.444),p(x,top,.444),.122,.166)
    rod(trim.wood,red?dust:tar,p(u,head-.112,.411),p(x,top-.119,.411),.066)
    if(!red)body.wood.box(tar,f,u,eave+1.219,.168,.141,2.541,.143)
  }
  for(const s of sides)body.wood.box(brown,f,x+width*.51*s,eave+1.228,.172,.143,2.149,.194)
  body.wood.box(lift?0x211d16:brown,frame,x,eave+1.205,.031,width,2.026,.082)
  const n=red?2.037:1.785
  if(lift){
    for(const s of sides){
      const u=x+width*s
      body.wood.box(brown,frame,u,eave+1.199,.068,width-.124,2.017,.148)
      for(const y of [.394,1.996])trim.iron.box(iron,frame,u-s*.118,eave+y,.151,width*.766,.066,.029)
    }
  }else{
    for(let i=0;i<10;i++)trim.wood.box(soot,frame,x+width*(i*.1-.45),eave+1.211,.074,width*.095,1.937,.044)
  }
  return n
}

// Two working faces. Within Larsen's second court the three storeys
// are ochre panels between tarred posts. At the quay, four tiers of
// small shuttered vents sit between the two tall loading bays.
function storeFace(work:YardWork,h:House,side:number,eave:number,rise:number){
  const {body,trim}=work
  const {w,f}=face(h,side),p=f.pos
  const timber=h===store32,end=side%2!==0
  const rng=random(Math.round(f.x*53+f.z*361))
  const floors=timber?3:4,count=end?(timber?3:4):timber?10:14
  const base=timber?.156:.819
  const bay=w/count,step=(eave-base-.104)/floors
  const holes:Hole[]=[]
  const colour=timber?0xdaa849:clayRed
  const b=body.get(timber?'render':'red')
  const door=timber?0x544e39:0x684635
  for(let j=0;j<floors;j++){
    const level=base+step*j
    if(timber)body.wood.box(tar,f,w*.5,level,.056,w,.184,.131)
    for(let i=0;i<count;i++){
      const x=bay*(i+.5)
      const trunk=timber?2:3
      const hatch=!end&&(i===trunk||i===count-trunk-1)
      if(hatch){
        const open=side===0&&(timber?j===1:i===trunk?j!==2:j===1||j===3)
        const o={x,y:level+.103,w:timber?1.462:1.678,h:step-.558}
        holes.push(o)
        if(open)shutter(work,f,o,door)
        else{
          recess(body.stone,f,o,brown,.087)
          plank(work,f,{...o,tone:door},-.014)
        }
        body.wood.box(soot,f,x,level+.039,.117,o.w+.291,.122,.381)
        if(open&&j<floors-1){
          const put=dress(f)
          if(i===trunk)put('sack',x+.236,o.y+.025,-.191,.446,1.218)
          else put('case',x-.284,o.y+.009,-.205,-.207,1.148)
        }
        if(!j&&side===0){
          const active=!timber&&i===count-trunk-1
          const n=hood(work,f,x,eave,h.depth*.5,active)
          const y=eave+2.248
          winch(work,f,x,y,n)
          if(active)hoisting(work,{f,x,n,y:y-.26,land:level+step*(floors-1)+.103},9.621)
          else{
            const line=timber?1.011:1.884
            rod(body.wood,pine,p(x,y-.222,n+.136),p(x,y-line,n+.136),.017)
            ring(body.iron,iron,f,x,y-line-.09,n+.136,.107,.026)
          }
        }
      }else if(!timber&&!j&&!end&&i===7){
        const o={x,y:.843,w:1.482,h:2.167}
        holes.push(o)
        recess(body.stone,f,o,soot,.112)
        plank(work,f,{...o,tone:door},-.049)
        for(let z=0;z<5;z++)body.stone.box(ash,f,x,.0843*(5-z),.151+z*.224,1.772,.1686*(5-z),.291)
        prop(rectangle(f,x,.623,1.801,1.126))
      }else{
        const o={x,y:level+step*(timber?.248:.294),w:timber?1.128:.921,h:step*(timber?.521:.362)}
        holes.push(o)
        if(timber)casement(work,f,o,1618+i+j*41,0xe5d5a5)
        else{
          const nearHatch=!end&&[2,4,9,11].includes(i)
          const swing=nearHatch||rng()<.463?.007:.921+1.714*rng()
          vent(work,f,o,i+j*count,swing)
        }
      }
      if(timber&&j>0)body.wood.box(tar,f,bay*i,level+step*.5,.062,.141,step,.143)
      if(!timber&&j>0&&i%3===2){
        const u=bay*i
        trim.iron.box(iron,f,u,level,.041,.045,.432,.057)
        trim.iron.box(iron,f,u,level-.029,.068,.207,.059,.058)
      }
    }
  }
  pierced(b,f,w,colour,eave,holes)
  body.stone.box(timber?0x886e5b:0x8c7661,f,w*.5,base*.459,.073,w,base+.061,.166)
  if(!end){
    body.wood.box(tar,f,w*.5,eave-.07,.122,w,.172,.276)
    for(let i=0;i<count*3;i++)trim.wood.box(brown,f,(i+.5)*w/(count*3),eave-.161,.155,.099,.188,.384)
    return
  }
  const mid=w*.5,peak=eave+rise
  b.tri(colour,p(0,eave,0),p(mid,peak,0),p(w,eave,0),[0,21],[1,22],[2,21])
  for(const s of sides){
    const u=mid+s*mid
    beam(body.wood,tar,p(u,eave,.081),p(mid,peak,.081),.174,.229)
    if(timber)continue
    for(const q of [.198,.451,.667]){
      const x=mid+q*mid*s
      body.get('red').box(0xb87552,f,x,eave+rise*(.5-q*.5),.041,.232,rise*(1-q),.287)
    }
  }
  if(timber)body.wood.box(tar,f,mid,eave,.044,w,.157,.16)
  else{
    plank(work,f,{x:mid,y:eave+.348,w:1.667,h:2.027,tone:door},.109)
    beam(body.wood,soot,p(mid,eave+2.943,-.056),p(mid,eave+2.943,1.506),.128,.168)
    for(const s of sides)beam(trim.wood,brown,p(mid+s*.783,eave+2.923,-.034),p(mid,eave+2.943,.983),.115,.11)
    ring(body.iron,iron,f,mid,eave+2.751,1.317,.123,.047)
  }
}

export function warehouse(work:YardWork,h:House){
  const {body}=work,{f,w,depth}=h
  const yard=h===store32,eave=yard?8.882:12.563,rise=yard?3.92:6.697
  for(let side=0;side<4;side++)storeFace(work,h,side,eave,rise)
  const top=eave+rise,half=depth*.5
  const tile=h===both?0x8d4932:clay
  const peak=(x:number)=>f.pos(x,top,-half)
  for(const s of sides){
    const edge=(x:number)=>f.pos(x,eave,-half+(half+.307)*s)
    body.roof.quad(tile,edge(-.134),peak(-.134),peak(w+.134),edge(w+.134),w*.481,Math.hypot(half,rise)*.5)
  }
  rod(body.wood,tile,peak(-.178),peak(w+.178),.097,9)
}

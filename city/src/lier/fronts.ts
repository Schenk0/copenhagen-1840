import {along,dist,type Frame} from '../geometry'
import {cornice,sash,shifted,sides} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {back,front,lots,middle,tall,type House} from './plan'

const ivory=0xe6dcc7,slate=0x5c635f,iron=0x4c4941

// Only the ground floor is lined out. Bed the joints into the render,
// and cut the courses short at each reveal instead of covering the pane.
function courses({trim}:YardWork,f:Frame,width:number,holes:Hole[],coat:number){
  const block=width/24
  const lines=[.794,1.281,1.727,2.173,2.619,3.065,3.511,3.867]
  for(let i=1;i<lines.length;i++){
    const a=lines[i-1],b=lines[i],mid=(a+b)*.5
    let x=0
    function fill(to:number){
      while(x<to-.001){
        const off=i%2*.5
        const u=(Math.floor(x/block+off+.001)+1-off)*block
        const end=u<to-.193?u:to
        if(end-x>.044)raised(trim.stone,coat,f,(x+end)*.5,mid,-.003,end-x-.006,b-a-.006,.032,.013)
        x=end
      }
    }
    for(const o of holes)if(mid>o.y&&mid<o.y+o.h){
      fill(o.x-o.w*.5)
      x=o.x+o.w*.5
    }
    fill(width)
  }
}

// The point of each paired half-leaf stands off the wall. A second,
// smaller row of eggs is sheltered by the projecting string course.
function frieze({body,trim}:YardWork,f:Frame,w:number,gate:number){
  const p=f.pos
  for(const [a,b] of [[0,gate-1.583],[gate+1.583,w]]){
    body.stone.box(0xb8ab94,f,(a+b)*.5,4.031,.029,b-a,.349,.101)
    const repeats=Math.round((b-a)/.19)
    for(let i=0;i<repeats;i++){
      const u=a+(i+.5)*(b-a)/repeats
      const x=p(u,3.874,.081),y=p(u,4.149,.088),ridge=p(u,4.018,.146)
      for(const s of sides){
        const q=p(u+s*.066,3.951,.108),r=p(u+s*.069,4.081,.109)
        trim.stone.tri(ivory,x,q,ridge)
        trim.stone.quad(ivory,q,r,y,ridge)
        trim.stone.quad(0xd0c3aa,q,p(u+s*.078,3.951,.076),p(u+s*.078,4.082,.076),r)
      }
      for(const s of sides){
        const x=u+s*.048
        const base=p(x,4.156,.098),top=p(x,4.251,.112)
        for(let j=0;j<4;j++){
          const edge=(t:number)=>p(x+.041*Math.cos(t),4.208,.091+.061*Math.sin(t))
          const l=edge(j*Math.PI/4),r=edge((j+1)*Math.PI/4)
          trim.stone.tri(ivory,l,base,r)
          trim.stone.tri(ivory,l,top,r)
        }
      }
    }
  }
  course(body.stone,ivory,f,0,w,3.863,[[-.067,.01],[-.046,.102],[.012,.108],[.023,.074]])
  course(body.stone,ivory,f,0,w,4.259,[[-.038,.079],[-.019,.174],[.012,.179],[.031,.241],[.078,.239],[.083,-.012]])
}

function cellar({body,trim}:YardWork,f:Frame,o:Hole,id:number){
  const {x,w,y,h}=o,p=f.pos,b=w*.5
  recess(body.stone,f,o,0x897d6b,.202)
  glass(body.panes,0x433f37,id,p(x-b,y,-.19),p(x-b,y+h,-.19),p(x+b,y+h,-.19),p(x+b,y,-.19),mezzanine)
  for(const z of [y,y+h])trim.iron.box(iron,f,x,z,-.022,w+.079,.045,.054)
  for(let i=1;i<6;i++)rod(trim.iron,iron,p(x+w*(i/6-.5),y,-.022),p(x+w*(i/6-.5),y+h,-.022),.013,5)
  body.stone.box(0xa6a090,f,x,y+h+.049,.008,w+.176,.094,.192)
}

function openLight({body,trim}:YardWork,f:Frame,o:Hole,id:number,s:number,colour:number){
  const {x,w,y,h}=o,half=w*.5,p=f.pos
  recess(body.stone,f,o,0xc0ad95,.179)
  glass(body.panes,colour,id,p(x-half,y,-.16),p(x-half,y+h,-.16),p(x+half,y+h,-.16),p(x+half,y,-.16),id%4,false,-s)
  const u=x+s*(half-.035),d=half-.079
  const hinge=along(f.point(u,-.036),f.point(u+.127*s,.475))
  const low=y+.038,high=y+h*.659-.028,side=hinge.pos
  body.stone.box(0xbba78f,f,x,y-.057,.043,w+.193,.116,.422)
  for(const a of [-1,0,1])trim.wood.box(colour,f,x+a*(half-.033),y+h*.5,-.106,.063,h,.117)
  for(const a of [y,high+.022,y+h])trim.wood.box(colour,f,x,a,-.106,w,.074,.117)
  trim.get('crownGlass').quad(0xc8d1c7,side(0,low,0),side(0,high,0),side(d,high,0),side(d,low,0),1,2)
  for(const a of [0,d])trim.wood.box(colour,hinge,a,(low+high)*.5,0,.043,high-low,.052)
  for(const a of [low,(low+high)*.5,high])trim.wood.box(colour,hinge,d*.5,a,0,d,.034,.05)
  rod(trim.iron,iron,p(x+.107*s,y+.043,.021),side(d-.024,low+.02,0),.009,5)
  if(id%3!==1)dress(f)(id%2?'plantpot':'daisies',x-.21*s,y+.005,.095,.135,.641)
}

function elevation(work:YardWork,h:House,f:Frame,width:number,centre:number,yard:boolean){
  const {body,trim}=work
  const brick=h===tall,grand=brick&&!yard
  const split=brick?4.304:4.036
  const top=brick?[[4.887,2.154],[8.446,1.992],[11.929,1.853],[15.213,1.411]]:[[4.668,1.923],[8.053,1.791]]
  const id=(brick?2230:2231)*100+(yard?500:0)
  const lights:Hole[]=[],bars:Hole[]=[],upper:Hole[]=[]
  const gate={x:centre,w:h.half*2,y:-.094,h:h.head+.094}
  const bay=width/h.bays
  for(let i=0;i<h.bays;i++){
    const x=(i+.5)*bay
    const w=brick?1.237:1.074
    if(Math.abs(x-centre)>h.half+w*.5){
      lights.push({x,w,y:1.281,h:brick?2.23:2.039})
      bars.push({x,w:w*.679,y:.154,h:.402})
    }
    for(const [y,height] of top)upper.push({x,w,y,h:height})
  }
  const coat=yard?(brick?0xaf5946:0xd9b877):brick?0xe4dece:0x96a799
  const lower=[...lights,gate].sort((a,b)=>a.x-b.x)
  pierced(body.get('render'),f,width,coat,split,lower,.746)
  pierced(body.stone,f,width,0x948677,.746,[...bars,gate])
  pierced(body.get(grand?'red':'render'),f,width,grand?0x934737:yard?coat:0xe6bd6d,h.eave,upper,split)
  if(grand){
    courses(work,f,width,lower,coat)
    frieze(work,f,width,centre)
  }else{
    course(body.stone,yard?0xc1aa83:ivory,f,0,width,split,[[-.145,.017],[-.119,.107],[-.067,.136],[-.048,.193],[.056,.193],[.062,-.023]])
  }
  for(const [l,r] of [[0,centre-h.half],[centre+h.half,width]]){
    course(body.stone,0xb7aa94,f,l,r,.736,[[-.039,-.012],[-.038,.079],[.012,.094],[.06,.046],[.062,-.01]])
  }
  for(const [i,o] of bars.entries())cellar(work,f,o,id+72+i)
  const colour=yard?0xb7b9a2:brick?0xe9e5d7:0xf2e5ce
  for(const [i,o] of [...lights,...upper].entries()){
    const s=(i*17+id)%11
    if(s===4||o.y===1.281&&i===1)openLight(work,f,o,id+i,i%2?1:-1,colour)
    else sash(body,trim,f,{...o,width:o.w,id:id+i,frame:colour,small:false,room:i%4})
    if(grand&&o.y>split)trim.get('red').box(0x743d30,f,o.x,o.y+o.h+.108,.006,o.w+.087,.215,.022)
  }
  cornice(body,f,width,h.eave,yard?0xd4bb95:ivory,grand)
  const x=yard?width-.161:.167,p=f.pos
  rod(body.iron,slate,p(x,h.eave-.178,.142),p(x,.258,.142),.058,8)
  rod(trim.iron,slate,p(x,.258,.142),p(x,.099,.411),.072,8)
  for(let y=.491;y<h.eave-.5;y+=1.694)trim.iron.box(iron,f,x,y,.095,.165,.052,.223)
}

export function fronts(work:YardWork,h:House){
  const a=h===tall?lots.e:back(h.start),b=h===tall?back(h.end):lots.d
  const w=h.end-h.start
  elevation(work,h,shifted(front,h.start,0),w,w*.5,false)
  elevation(work,h,along(b,a),dist(a,b),dist(b,back(middle(h))),true)
}

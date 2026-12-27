import {along,type Batch,type Frame} from '../geometry'
import {shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,frame,leaf,panel} from '../nyhavn/lodging/joinery'
import type {YardWork} from '../wing'
import {axis,counter,floor,point,room} from './plan'

const {left,right,back}=room
const side=2.224,returnAt=back-.501
const length=returnAt-side
const rear=shifted(axis,0,-back+.091)
const walnut=0x6a3924,cherry=0x9a5732,oak=0xb87847,shadow=0x3e2118
const deep=0x263e39,paint=0x496453,lined=0x31504a,leafGold=0xe6bf78
const crown=3.554,top=3.724
const staff=5.137,opening=1.285
const a=staff-opening*.5,b=staff+opening*.5

// The deeper counter and the fronts of the stepped drawers share
// the same clear aisle as the walkable plan. Each bay has its own arch.
export const cases=[
  {f:along(point(left,side),point(left,returnAt)),l:0,w:length,count:4},
  {f:along(point(right,returnAt),point(right,side)),l:0,w:length,count:4},
  {f:rear,l:left,w:a-left,count:2},
  {f:rear,l:b,w:right-b,count:3}
]
export const shelves=[1.612,1.951,2.284,2.629,3.012]
export const cards=[1.317,1.485]

function cabinet({body,trim}:YardWork,{f,l,w,count}:typeof cases[number]){
  const mid=l+w*.5,width=w/count
  const p=f.pos
  body.wood.box(deep,f,mid,(floor+crown)*.5,.047,w,crown-floor,.094)
  body.wood.box(shadow,f,mid,floor+.378,.189,w,.756,.306)
  body.wood.box(walnut,f,mid,1.384,.169,w,.454,.256)
  body.wood.box(walnut,f,mid,floor+.069,.341,w,.138,.093)
  course(body.wood,oak,f,l,l+w,1.182,[
    [-.064,.334],[-.057,.381],[-.023,.391],[-.019,.41],[.021,.41],[.026,.018]
  ])
  for(const [j,y] of shelves.entries()){
    const n=j?.304:.348
    body.wood.box(j?walnut:cherry,f,mid,y-.023,n*.5,w,.046,n)
    trim.wood.box(oak,f,mid,y-.012,n,w,.021,.009)
  }
  for(let i=0;i<count;i++){
    const u=l+i*width
    const cols=Math.round(width/.326)
    const gap=(width-.086)/cols
    for(let k=0;k<cols;k++){
      const x=u+.043+gap*(k+.5)
      for(let j=0;j<3;j++){
        const y=.637+j*.192
        raised(trim.wood,(k+i+j)%3?cherry:0x89492e,f,x,y,.339,gap-.008,.184,.033,.011)
        rod(trim.iron,brass,p(x,y,.37),p(x,y,.401),.009)
        rod(trim.iron,brass,p(x-.046,y,.401),p(x+.046,y,.401),.009)
      }
      for(const y of cards){
        raised(trim.wood,oak,f,x,y,.296,gap-.006,.161,.027,.009)
        for(const s of sides){
          const q=x+s*gap*.348
          rod(trim.iron,brass,p(q,y,.321),p(q,y,.355),.016,6)
          trim.iron.box(brass,f,q,y,.357,.026,.027,.009)
        }
      }
    }
    function curve(j:number,h:number,n:number){
      const t=j/12
      return p(u+.029+(width-.058)*t,3.261+.221*Math.sin(Math.PI*t)**.563+h,n)
    }
    for(let j=0;j<12;j++){
      const v=curve(j,0,.309),q=curve(j+1,0,.309)
      trim.wood.quad(paint,v,[v[0],crown,v[2]],[q[0],crown,q[2]],q)
      trim.wood.quad(deep,curve(j,0,.247),v,q,curve(j+1,0,.247))
      trim.iron.quad(leafGold,curve(j,.004,.314),curve(j,.018,.314),curve(j+1,.018,.314),curve(j+1,.004,.314))
    }
  }
  for(let k=0;k<=count;k++){
    const x=l+k*width
    body.wood.box(walnut,f,x,1.04,.179,.063,1.042,.351)
    body.wood.box(deep,f,x,2.547,.174,.071,1.977,.29)
    trim.wood.box(paint,f,x,2.526,.317,.057,1.912,.029)
    for(const y of [1.672,3.271]){
      raised(trim.wood,oak,f,x,y,.309,.098,.132,.049,.008)
      trim.iron.box(brass,f,x,y+.049,.356,.104,.018,.02)
    }
  }
  cornice(body.wood,f,l,l+w)
}

function cornice(wood:Batch,f:Frame,l:number,r:number){
  wood.box(deep,f,(l+r)*.5,(top+crown)*.5,.146,r-l,top-crown,.292)
  course(wood,paint,f,l,r,crown,[
    [-.016,.26],[-.016,.334],[.02,.334],[.024,.304],[.083,.304],
    [.112,.345],[.126,.367],[.163,.381],[.17,.348],[.17,.008]
  ])
  wood.box(leafGold,f,(l+r)*.5,crown+.091,.332,r-l,.011,.014)
}

// A solid sideboard just inside the window keeps the shutters and end
// of the cabinet out of the street-facing glass.
function cupboard(work:YardWork){
  const f=along(point(left,.466),point(left,side))
  const width=side-.466,m=width*.5
  const {body,trim}=work
  body.wood.box(deep,f,m,(floor+crown)*.5,.184,width,crown-floor,.368)
  for(const s of sides){
    const x=m+s*m*.5
    raised(body.wood,paint,f,x,1.991,.357,m-.014,2.993,.045,.009)
    for(const [y,h] of [[.995,.778],[1.574,.179],[2.566,1.526]]){
      panel(work,f,x,y,.403,m-.197,h,lined)
    }
    raised(trim.iron,brass,f,m+s*.047,1.552,.403,.049,.178,.017,.007)
    rod(trim.iron,brass,f.pos(m+s*.047,1.574,.415),f.pos(m+s*.047,1.574,.438),.022,9)
  }
  body.wood.box(walnut,f,m,floor+.06,.344,width,.12,.171)
  cornice(body.wood,shifted(f,0,.057),0,width)
}

// A closed staff door in the rear run, with a fan over the lintel.
function dispensary(work:YardWork){
  const {body,trim}=work
  const f=shifted(rear,staff,.035),w=opening-.274,h=2.272
  const c=floor+h+.151
  leaf(work,shifted(f,-w*.5,0),w,floor,h,lined)
  frame(work,f,0,floor,w,h,paint)
  body.wood.box(deep,f,0,(c+crown)*.5,.038,opening,crown-c,.048)
  cornice(body.wood,f,-opening*.5,opening*.5)
  const hub=f.pos(0,c,.099)
  const sun=f.pos(0,c,.148)
  const arc=(i:number,r:number)=>f.pos(Math.cos(i*Math.PI/24)*r,c+Math.sin(i*Math.PI/24)*r,.099)
  for(let i=0;i<24;i++){
    trim.wood.tri(i%6<3?0x735034:0x815b3d,hub,arc(i,.51),arc(i+1,.51))
    trim.iron.quad(leafGold,arc(i,.51),arc(i,.538),arc(i+1,.538),arc(i+1,.51))
    trim.iron.tri(brass,sun,arc(i,.094),arc(i+1,.094))
    if(i%3===0)rod(trim.iron,leafGold,hub,arc(i,.524),.009,5)
  }
  trim.iron.box(brass,f,0,c-.014,.156,.23,.041,.067)
}

function desk(work:YardWork){
  const {body,trim}=work
  const {l,r,n,d,y}=counter
  const x=(l+r)*.5,w=r-l
  const face=n+d*.5
  const f=axis
  body.wood.box(walnut,f,x,(floor+y-.059)*.5,n,w-.067,y-floor-.059,d-.132)
  body.wood.box(shadow,f,x,floor+.066,n,w-.017,.132,d-.048)
  body.wood.box(cherry,f,x,y-.057,n,w-.036,.052,d-.043)
  body.wood.box(0xb87542,f,x,y-.021,n,w,.042,d)
  const bay=(w-.117)/6
  for(let k=0;k<6;k++){
    const u=l+.0585+bay*(k+.5)
    panel(work,f,u,floor+.47,face-.066,bay-.127,.553,k%3?cherry:0x904e2e)
    raised(trim.wood,0x743c26,f,u,floor+.47,face-.048,bay-.213,.463,.03,.021)
  }
  course(trim.wood,oak,f,l+.017,r-.017,y,[
    [-.169,face-.067],[-.14,face-.034],[-.118,face-.034],[-.081,face-.008],[-.07,face-.047]
  ])
  for(const z of [floor+.137,y-.062]){
    trim.iron.box(brass,f,x,z,face-.021,w-.036,.011,.019)
  }
  const span=l-left-.41
  body.wood.box(oak,f,l-span*.5,y-.027,n,span-.009,.054,d-.033)
  for(const s of sides){
    trim.iron.box(brass,f,l,y+.003,n+s*.274,.136,.006,.052)
    rod(trim.iron,brass,f.pos(l,y,n+s*.274-.032),f.pos(l,y,n+s*.274+.032),.009,7)
  }
}

export function fittings(work:YardWork){
  for(const c of cases)cabinet(work,c)
  cupboard(work)
  dispensary(work)
  desk(work)
}

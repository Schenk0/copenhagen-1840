import {along,dist,type Frame} from '../geometry'
import {dado} from '../joinery'
import {shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,frame,ivory,oak,panel} from '../nyhavn/lodging/joinery'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {pierced} from '../palace/masonry'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {lights,opening} from './inn'
import {axis,ceiling,doorA,doorB,door,floor,point,room} from './plan'

const {sin,cos,PI}=Math
const {l,r,f,b}=room
const cherry=0x875033,walnut=0x552f21,teal=0xa7bab1,dust=0x748e87
const linen=0xf5ebd6,crimson=0x8e3932,braid=0xe1b467
const front=along(point(r,f),point(l,f))
const rear=shifted(axis,0,-b),left=along(point(l,0),point(l,1))
const entry=along(point(r,b),point(r,f))
const span=r-l,length=b-f

function shell(work:YardWork){
  const {body,trim}=work,plaster=body.get('whitewash')
  body.get('floorboards').box(0xb9865a,axis,(l+r)*.5,floor-.059,-(f+b)*.5,span+.219,.118,length+.079)
  plaster.box(chalk,axis,(l+r)*.5,ceiling+.063,-(f+b)*.5,span+.091,.126,length+.095)
  wall(plaster,teal,rear,l,r,-.137,ceiling)
  wall(plaster,teal,left,f,b,-.137,ceiling)
  pierced(plaster,front,span,teal,ceiling,lights.map(x=>opening(r-x)),floor)
  pierced(plaster,entry,length,teal,ceiling,[{x:b-door.d,y:floor,w:door.w,h:door.top-floor}],floor)
  frame(work,entry,b-door.d,floor,door.w,door.top-floor,chalk)
  body.wood.box(oak,entry,b-door.d,floor-.026,-.111,door.w+.02,.057,.279)
  for(const x of lights){
    const o=opening(x)
    frame(work,front,r-x,o.y,o.w,o.h,chalk)
    body.wood.box(ivory,front,r-x,o.y-.027,.033,o.w+.277,.055,.209)
  }
  for(const [a,i,j] of [[left,f,b],[rear,l,r],[entry,0,length],[front,0,span]] as const){
    course(plaster,chalk,a,i,j,ceiling,[[-.111,0],[-.108,.049],[-.071,.058],[-.027,.1],[-.027,.133],[0,.143]])
    for(const dy of [.141,.213])trim.wood.box(dust,a,(i+j)*.5,ceiling-dy,.009,j-i,.017,.024)
    trim.wood.box(ivory,a,(i+j)*.5,ceiling-.179,.011,j-i,.022,.027)
    if(a!==entry)dado(body,trim,a,i,j,floor,.682,0xcecbbb)
  }
  for(const [i,j] of [[0,b-doorB-.117],[b-doorA+.117,length]])dado(body,trim,entry,i,j,floor,.682,0xcecbbb)
  for(const x of [10.743,13.305]){
    body.wood.box(chalk,axis,x,ceiling-.068,-(b+f)*.5,.182,.137,length)
    trim.wood.box(0xd0c8ab,axis,x,ceiling-.14,-(b+f)*.5,.152,.023,length)
  }
}

function bed(work:YardWork,cloth:Textiles){
  const {body,trim}=work
  const x=9.291,d=4.779,y=2.741,w=1.727,len=2.418
  for(const i of sides){
    const a=x+i*w*.5,n=-d+i*len*.5
    body.wood.box(walnut,axis,a,.464,-d,.097,.238,len)
    body.wood.box(cherry,axis,a,.565,-d,.107,.041,len+.011)
    body.wood.box(walnut,axis,x,i===1?.593:.813,n,w,i===1?.504:.949,.113)
    body.wood.box(cherry,axis,x,i===1?.848:1.291,n,w+.046,.067,.145)
    for(const s of sides){
      const u=x+s*w*.5
      turnings(body.wood,walnut,axis,u,n,[
        [floor,.058],[.082,.071],[.177,.043],[.308,.061],[.355,.084],[.641,.077],[.708,.054],
        [.816,.057],[.85,.069],[.911,.043],[1.197,.062],[1.29,.047],[1.341,.069],[1.403,.042],[y,.031]
      ],9)
      sphere(trim.wood,cherry,axis,u,y+.139,n,.061,10,.087)
      for(const h of [.643,.843,1.34,y+.065])trim.iron.post(brass,point(u,-n),h-.013,h+.012,.071,.071,11)
      panel(work,axis,x+s*.387,i===1?.604:.91,n+.054,.697,i===1?.289:.564,cherry)
    }
  }
  body.wood.box(cherry,axis,x,y,-d,w+.117,.104,len+.092)
  body.wood.box(walnut,axis,x,y+.066,-d,w+.176,.045,len+.148)
  cloth.cushion(0xe4cfaf,axis,x,.645,-d,w,.296,len-.066,0,2)
  cloth.cushion(linen,axis,x,.817,-d+.229,w+.046,.192,len-.512)
  for(const s of sides)cloth.cushion(linen,axis,x+s*.394,.915,-d-.859,.809,.281,.479,-.131)
  // Carry the coverlet over the edge of both mattresses, then let its
  // weight hang vertically down the rail. The checks stay on the grain.
  cloth.patch(0xdbc899,46,16,[2.728,.953],(u,v)=>{
    const a=(2*u-1)*1.354,t=Math.max(0,Math.abs(a)-.813)
    const angle=Math.min(PI*.5,t/.074),drop=Math.max(0,t-.074*PI*.5)
    const fold=cos(28*v+u*4.3)
    const across=Math.min(.813,Math.abs(a))+.113*sin(angle)+drop*(.037+.041*fold)
    const y=.937-.079*(1-cos(angle))-drop+.006*fold+.008*cos(36*u+3.1*v)
    return axis.pos(x+Math.sign(a)*across,y,-d+.031+.934*v+.007*sin(17*u))
  },1)
  // Two lengths of damask draw together at each cord. Their lower
  // edges settle against the post and the mattress.
  const fronts=[point(x-w*.5,d-len*.5),point(x-w*.5,d+len*.5),point(x+w*.5,d+len*.5),point(x+w*.5,d-len*.5)]
  for(const [i,p] of fronts.entries()){
    if(i===0||i===1)continue
    const q=fronts[(i+1)%4],t=along(q,p),width=dist(p,q)
    const pleat=(u:number,v:number)=>.072+.035*cos(u*21*PI+.93*v)
    for(const s of sides){
      const furl=(u:number,v:number)=>{
        const gather=Math.abs(v-.585)
        return t.pos(width*.5+s*(width*.5+.027-u*(.115+1.123*gather*gather)),y-2.49*v,
          pleat(u,v)*(.687+gather)+.051*sin(PI*v))
      }
      cloth.patch(crimson,31,20,[1.001,2.52],furl,0,.235)
      cloth.patch(braid,25,2,[.302,.067],(u,v)=>{
        const [x,h,z]=furl(u,.571+.019*v)
        return [x+t.dz*.009,h,z-t.dx*.009]
      })
      const u=s===1?width-.089:.089
      rod(trim.iron,braid,t.pos(u,1.314,.119),t.pos(u,1.103,.148),.011)
      trim.wood.post(braid,t.point(u,.148),.993,1.103,.032,.016,8)
    }
    const hem=(u:number,v:number,n:number)=>t.pos(u*(width+.132)-.066,
      y+.055-v*(.238+.061*Math.abs(sin(4*PI*u))),.079+n+.024*cos(26*PI*u))
    cloth.patch(crimson,66,4,[width,.32],(u,v)=>hem(u,v,.076))
    cloth.patch(braid,66,2,[width,.025],(u,v)=>hem(u,.86+.084*v,.08))
  }
}

function stove({body,trim}:YardWork){
  const t=along(point(14.866,5.829),point(15.692,6.324)),base=t.point(0,0)
  const iron=0x3e3a34,rim=0x605e57
  body.stone.box(0x988675,axis,14.864,floor+.015,-5.831,1.173,.03,1.036)
  for(const i of sides)for(const j of sides)body.iron.post(iron,t.point(i*.216,j*.251),floor+.031,.274,.032,.058)
  body.iron.box(iron,t,0,.606,0,.617,.718,.622)
  for(const h of [.277,.986])body.iron.box(rim,t,0,h,0,.678,.076,.679)
  for(const h of [.521,.788]){
    raised(trim.iron,rim,t,0,h,.309,.431,.229,.051,.021)
    raised(trim.iron,iron,t,0,h,.348,.372,.171,.025,.013)
    rod(trim.iron,brass,t.pos(-.118,h,.368),t.pos(-.182,h+.011,.427),.014)
  }
  body.iron.post(iron,base,1.018,2.026,.256,.18,15)
  for(const [h,r] of [[1.077,.281],[1.424,.246],[1.93,.208],[2.013,.217]])trim.iron.post(rim,base,h-.03,h+.016,r,r,15)
  body.iron.post(iron,base,2.018,2.412,.093,.092,13)
  rod(body.iron,iron,t.pos(0,2.424,.052),t.pos(0,2.424,-.804),.094,13)
}

function table({body,trim}:YardWork,f:Frame,x:number,n:number,w:number,z:number,y:number){
  body.wood.box(walnut,f,x,y-.034,n,w,.068,z)
  body.wood.box(cherry,f,x,y-.012,n,w+.026,.024,z+.027)
  body.wood.box(walnut,f,x,y-.13,n,w-.083,.126,z-.079)
  for(const s of sides){
    const a=x+s*(w*.5-.083)
    for(const t of sides){
      const v=n+t*(z*.5-.082)
      trim.iron.post(brass,f.point(a,v),floor,floor+.041,.027,.024,8)
      body.wood.post(oak,f.point(a,v),floor+.036,y-.131,.024,.044,8)
      trim.wood.post(cherry,f.point(a,v),y-.251,y-.209,.053,.054,8)
    }
  }
  raised(trim.wood,cherry,f,x,y-.125,n+z*.5-.041,w-.282,.101,.027,.009)
  rod(trim.iron,brass,f.pos(x,y-.125,n+z*.5-.018),f.pos(x,y-.125,n+z*.5+.02),.019,8)
}

export function guest(work:YardWork,cloth:Textiles){
  const {body,trim}=work
  shell(work)
  bed(work,cloth)
  stove(work)
  const press=shifted(left,1.741,.583)
  body.wood.box(oak,press,0,1.126,-.237,1.933,1.836,.479)
  for(const y of [.209,2.055,2.121])body.wood.box(walnut,press,0,y,-.211,2.024,.078,.561)
  for(const s of sides){
    body.wood.post(walnut,press.point(.891*s,-.053),floor,.195,.054,.072)
    body.wood.box(cherry,press,.471*s,1.118,.032,.936,1.739,.066)
    panel(work,press,.471*s,1.316,.064,.697,1.089,oak)
    panel(work,press,.471*s,.518,.064,.697,.288,oak)
    sphere(trim.iron,brass,press,.076*s,1.073,.099,.026,8)
  }
  table(work,rear,11.212,.394,1.347,.651,.923)
  table(work,front,r-11.98,.735,1.914,.922,.826)
  // A towel folded over the rail, and a linen runner facing the windows.
  rod(body.wood,cherry,rear.pos(10.592,1.54,.168),rear.pos(11.781,1.54,.168),.022,9)
  for(const s of sides)rod(body.wood,oak,rear.pos(11.183+s*.539,1.54,0),rear.pos(11.183+s*.539,1.54,.182),.021,8)
  cloth.patch(linen,21,6,[.661,.574],(u,v)=>rear.pos(10.91+u*.536,1.564-v*.524,.193+(.008+.012*v)*sin(31*u+v)),2,.213)
  cloth.patch(linen,14,9,[.781,.929],(u,v)=>front.pos(r-12.017+(u-.5)*.775,.831+.002*sin(23*u+v),.264+.944*v),1)
  cloth.patch(linen,17,5,[.781,.277],(u,v)=>front.pos(r-12.017+(u-.5)*.775,.831-.259*v,1.214+.007*v*sin(29*u+v)),1,.23)
}

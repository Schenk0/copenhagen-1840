import {along,dist,type Frame,type P} from '../geometry'
import {shifted,sides,type Work} from '../mason'
import {course,raised,rod} from '../moulding'
import {frame,leaf} from '../nyhavn/lodging/joinery'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {pierced} from '../palace/masonry'
import {pictureFrame} from '../prints'
import {openings} from './front'
import {axis,bays,ceil,chair,counter,entry,floor,point,pos,room,shelf,span} from './plan'

const {left,right,front,back}=room
export const rear=shifted(axis,0,-back)
export const longWall=along(point(left,0),point(left,1))
export const settle=along(point(right,back),point(right,0))
export const top=floor+counter.top
export const cabinet={x:3.164,w:3.601,h:floor+.883}
export const dressing={x:chair.x,w:2.392,h:floor+.786}
export const mirror={x:chair.x,y:2.313,w:1.291,h:1.524,n:.161}
const cream=0xf6e8cd,honey=0xac7141,mahogany=0x5c3626,walnut=0x78442d
const brass=0xcb9650,gilt=0xe6bc78,ebony=0x382a23
const green=0x9ca892,tea=0xbbc5ac,blue=0x476761

function lining(b:Work){
  const w=right-left,len=back-front
  const x=(left+right)*.5,d=(front+back)*.5
  const wall=b.get('whitewash')
  pierced(wall,shifted(axis,left,-front),w,tea,ceil+.04,openings.map(o=>({...o,x:o.x-left})),floor-.09)
  wall.box(tea,axis,x,(floor+ceil)*.5,-back-.11,w,ceil-floor,.22)
  for(const u of [left-.09,right+.09])wall.box(tea,axis,u,(floor+ceil)*.5,-d,.18,ceil-floor,len)
  wall.box(cream,axis,x,ceil+.081,-d,w,.162,len)
  b.wood.box(walnut,axis,x,floor-.103,-d,w,.196,len)
  b.get('floorboards').quad(0xd9ae85,pos(left,floor,front),pos(left,floor,back),
    pos(right,floor,back),pos(right,floor,front),w*.412,len*.467)
  const ends=[point(left,front),point(left,back),point(right,back),point(right,front)]
  function dado(a:P,c:P){
    const f=along(a,c),w=dist(a,c),count=Math.round(w/.736)
    const h=floor+.594
    b.wood.box(green,f,w*.5,floor+.29,.016,w,.58,.051)
    for(let i=0;i<count;i++)raised(b.wood,tea,f,(i+.5)*w/count,floor+.337,.039,w/count-.088,.362,.024,.016)
    b.wood.box(blue,f,w*.5,floor+.074,.042,w,.147,.099)
    course(b.wood,blue,f,0,w,h,[[-.072,.022],[-.045,.067],[-.01,.096],[.021,.096],[.021,-.021]])
  }
  for(const [i,a] of ends.entries()){
    const c=ends[(i+1)%4],f=along(a,c),len=dist(a,c)
    course(wall,cream,f,0,len,ceil,[
      [-.169,0],[-.169,.059],[-.138,.061],[-.114,.049],[-.06,.091],[-.042,.149],[.023,.151]
    ])
    b.wood.box(blue,f,len*.5,ceil-.246,.012,len,.063,.021)
    b.iron.box(brass,f,len*.5,ceil-.291,.018,len,.011,.016)
    if(i<3)dado(a,c)
  }
  dado(ends[3],point(entry.x+entry.w*.5+.116,front))
  dado(point(entry.x-entry.w*.5-.116,front),ends[0])
  for(const u of bays){
    const f=along(point(u-.5*span,counter.front),point(u+.5*span,counter.front))
    b.wood.box(blue,f,span*.5,(floor+shelf)*.5,-.294,span+.11,shelf-floor-.091,.57)
    for(let i=0;i<3;i++)raised(b.wood,green,f,span*(i+.5)/3,.737,-.013,span/3-.058,.424,.04,.019)
  }
  // The upstairs rooms are reached through the closed pair of doors.
  const pair=shifted(rear,entry.x, .111),door=1.617
  frame({body:b,trim:b},pair,0,floor,door,2.447,cream)
  for(const s of sides){
    const f=along(pair.point(s*door*.5,0),pair.point(0,0))
    leaf({body:b,trim:b},f,door*.5-.004,floor+.015,2.423,green,s<0)
  }
}

function drawers(b:Work,f:Frame,x:number,h:number,n:number,w:number,count:number){
  const y=(h+floor)*.5,high=h-floor
  b.wood.box(mahogany,f,x,y,n-.21,w,high-.146,.408)
  b.wood.box(ebony,f,x,floor+.072,n-.207,w+.043,.117,.459)
  b.wood.box(walnut,f,x,h-.049,n-.209,w+.062,.088,.482)
  b.iron.box(brass,f,x,h-.073,n+.038,w+.037,.016,.018)
  for(let i=0;i<count;i++){
    const u=x+w*((i+.5)/count-.5)
    for(const [v,t] of [[floor+.139+(high-.458)*.5,high-.458],[h-.215,.172]]){
      raised(b.wood,walnut,f,u,v,n-.011,w/count-.036,t,.034,.017)
      raised(b.wood,honey,f,u,v,n+.023,w/count-.145,t-.077,.017,.007)
      b.iron.box(brass,f,u,v,n+.045,.077,.047,.015)
      rod(b.iron,brass,f.pos(u,v,n+.046),f.pos(u,v,n+.084),.016,7)
    }
  }
}

function bench(b:Work,fabric:Textiles){
  const {l,r,front:a,back:c}=counter
  const mid=(l+r)*.5,d=(a+c)*.5
  const face=along(point(r,a),point(r,c))
  drawers(b,face,(c-a)*.5,top,0,c-a,6)
  b.wood.box(mahogany,axis,mid,top-.176,-d,r-l,.221,c-a)
  b.wood.box(honey,axis,mid,top-.029,-d,r-l+.034,.058,c-a+.072)
  b.iron.box(gilt,axis,r+.017,top-.024,-d,.009,.012,c-a)
  const gate=along(point(l,c),point(left,c))
  drawers(b,gate,(l-left)*.5,top,0,l-left,4)
  // A linen square under the block continues down the maker's side.
  fabric.patch(0xe4ddca,16,19,[.748,1.052],(u,v)=>{
    const turn=Math.max(v-.694,0)
    return pos(l+Math.max(0,.694-v)-.031*Math.sin(turn*22)-.023,
      top+.008+.003*Math.cos(17*u+v*9)-turn*.937,2.533+.748*(u-.5)+.01*Math.sin(u*11+v))
  },2,.134)
}

function cases(b:Work){
  const {x,w,h}=cabinet
  drawers(b,rear,x,h,.473,w,6)
  b.wood.box(ebony,rear,x,h+.805,.084,w,1.61,.086)
  for(let i=0;i<=3;i++)b.wood.box(walnut,rear,x+(i/3-.5)*w,h+.823,.266,.073,1.651,.412)
  for(const v of [0,.475,1.042,1.612]){
    b.wood.box(mahogany,rear,x,h+v-.029,.265,w,.058,.422)
    b.iron.box(brass,rear,x,h+v-.03,.479,w,.011,.009)
  }
  course(b.wood,honey,rear,x-w*.5-.083,x+w*.5+.083,h+1.612,[
    [-.09,.135],[-.09,.488],[-.052,.517],[.038,.534],[.065,.584],[.102,.584],[.102,.039]
  ])
  const {x:u,h:y,w:span}=dressing
  drawers(b,rear,u,y,.485,span,4)
  b.get('honed').box(0xe9dcc9,rear,u,y-.026,.347,span+.078,.052,.418)
  pictureFrame(b,rear,mirror.x,mirror.y,.046,mirror.w,mirror.h,.115)
  for(const s of sides){
    const post=u+s*(mirror.w*.5+.134)
    for(const [p,r] of [[.155,.044],[.197,.016]]){
      rod(b.iron,brass,rear.pos(post,1.385,p),rear.pos(post,3.194,p),r,7)
    }
    const n=u+s*.989
    rod(b.iron,brass,rear.pos(n,2.239,.011),rear.pos(n,2.115,.221),.026,7)
    rod(b.iron,gilt,rear.pos(n,2.115,.221),rear.pos(n,2.224,.327),.018,7)
    b.iron.post(brass,rear.point(n,.327),2.223,2.264,.025,.089,12)
    b.wood.post(cream,rear.point(n,.327),2.257,2.513,.025,.021,9)
  }
  // Two rails for the skeins and a row of low cupboards behind the maker.
  drawers(b,longWall,2.754,h-.107,.412,3.003,5)
  for(const y of [2.208,2.917]){
    rod(b.wood,honey,longWall.pos(1.151,y,.208),longWall.pos(4.033,y,.208),.029,9)
    for(const d of [1.209,3.954])rod(b.iron,brass,longWall.pos(d,y-.127,0),longWall.pos(d,y,.21),.021)
  }
}

function seats(b:Work,cloth:Textiles){
  const f=along(point(chair.x,chair.d),point(chair.x-1,chair.d))
  const p=(u:number,h:number,n:number)=>f.pos(u,floor+h,n)
  const red=0x954c39
  for(const s of sides){
    for(const t of sides){
      const leg=f.point(s*.292,t*.282)
      b.wood.post(walnut,leg,floor,floor+.464,.022,.053,9)
      b.iron.post(brass,leg,floor,floor+.043,.031,.029,9)
      b.wood.post(honey,leg,floor+.164,floor+.19,.044,.052,9)
    }
    const x=s*.321
    rod(b.wood,mahogany,p(x,.359,-.279),p(x,1.153,-.372),.036,8)
    rod(b.wood,mahogany,p(x,.384,.251),p(x,.724,.265),.034,8)
    rod(b.wood,walnut,p(x,.739,.331),p(x,.739,-.311),.041,9)
    rod(b.iron,brass,p(x,.739,.334),p(x,.739,.361),.047,9)
  }
  b.wood.box(mahogany,f,0,floor+.396,0,.679,.094,.657)
  cloth.cushion(red,f,0,floor+.471,0,.648,.128,.632)
  cloth.cushion(red,f,0,floor+.857,-.312,.586,.511,.11,-.116)
  raised(b.wood,walnut,f,0,floor+1.121,-.403,.774,.106,.091,.026)
  b.iron.box(gilt,f,0,floor+1.134,-.305,.691,.014,.017)
  // A folded linen wraps one arm and falls outside the seat.
  cloth.patch(0xf1e9d8,10,19,[.252,.673],(u,v)=>{
    const t=(v-.33)*3.041
    return p(.325+.058*Math.tanh(t*4)+.006*Math.sin(u*19+v),
      .799-.226*(Math.hypot(t,.11)-.11),.134+.252*(u-.5)+.024*v)
  },2,.103)
  const x=3.538,y=floor+.441
  b.wood.box(mahogany,settle,x,y-.114,.286,2.804,.144,.433)
  cloth.cushion(blue,settle,x,y,.285,2.702,.134,.422)
  for(const s of sides){
    for(const n of [.106,.433])b.wood.post(walnut,settle.point(x+s*1.292,n),floor,y-.161,.024,.051)
    b.wood.post(walnut,settle.point(x+s*1.372,.123),y-.137,y+.534,.031,.048)
  }
  for(let i=0;i<17;i++){
    const u=x+(i-8)*.154
    rod(b.wood,mahogany,settle.pos(u,y,.125),settle.pos(u,y+.422,.104),.016)
  }
  raised(b.wood,walnut,settle,x,y+.438,.061,2.82,.129,.112,.032)
}

export function salon(room:Work,cloth:Textiles){
  lining(room)
  bench(room,cloth)
  cases(room)
  seats(room,cloth)
}

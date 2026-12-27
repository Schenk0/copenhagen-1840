import {along,dist,type Frame,type P,type V} from '../geometry'
import {cornice,sash,sides,wall} from '../mason'
import {course,rod} from '../moulding'
import {frame,leaf} from '../nyhavn/lodging/joinery'
import {pierced,type Hole} from '../palace/masonry'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {curved,quist} from './plan'

const {fiol,rosen,arc,turn,radius,k,q,r,l}=quist
const clay=0xa85838,pearl=0xc6c6b8,oak=0x5c4331,lead=0x49443b
const dressed=0xc5ac86,ash=0x887968,grey=0x928879
const high=13.14,band=4.045
const storeys=[[1.389,2.214],[4.723,2.157],[7.753,1.996],[10.592,1.786]]

// The street corners of 1827 and 1840 predate today's large panes.
function face(work:YardWork,f:Frame,w:number,count:number,entrance=false){
  const {body,trim}=work
  const windows:Hole[]=[]
  const width=count===1?w-.031:count===5?1.128:1.209
  for(let i=0;i<count;i++){
    const x=(i+.5)*w/count
    for(const [row,[y,h]] of storeys.entries()){
      if(row===0&&i===0&&entrance)continue
      windows.push({x,y,h,w:width})
    }
  }
  pierced(body.get('render'),f,w,grey,band,windows.filter(o=>o.y<band))
  pierced(body.get('render'),f,w,pearl,high,windows.filter(o=>o.y>band),band)
  for(const [i,o] of windows.entries()){
    sash(body,trim,f,{...o,width:o.w,id:1947+i+count,frame:oak,room:o.y<2?(i+count)%5:-1})
    if(o.y>2)continue
    body.wood.box(0x28251e,f,o.x,.596,.023,width-.062,.629,.053)
    for(let i=-3;i<=3;i++)trim.iron.box(lead,f,o.x+.138*i,.604,.059,.022,.638,.035)
    for(const s of sides)trim.stone.box(ash,f,o.x,.6+s*.32,.042,width+.023,.085,.134)
  }
  if(entrance){
    const x=w/(count*2),span=1.169,p=f.pos
    frame(work,f,x,.167,span,3.349,lead)
    leaf(work,along(f.point(x-span*.5,.076),f.point(x,.076)),span,.146,2.543,0x594637)
    const b=x-span*.5,e=x+span*.5
    glass(body.panes,oak,448,p(b,2.77,.035),p(b,3.458,.035),p(e,3.458,.035),p(e,2.77,.035),mezzanine)
    for(let i=-1;i<=1;i++)trim.wood.box(oak,f,x+i*.304,3.105,.068,.035,.683,.045)
    body.wood.box(lead,f,x,2.718,.096,span,.097,.129)
    body.stone.box(ash,f,x,.053,.101,1.314,.137,.269)
  }
}

function mouldings({body}:YardWork,f:Frame,w:number){
  body.stone.box(ash,f,w*.5,.068,.024,w,.237,.066)
  course(body.stone,dressed,f,0,w,band,
    [[-.114,0],[-.115,.066],[-.067,.112],[.029,.124],[.043,.184],[.099,.185],[.127,0]])
  cornice(body,f,w,high,0xae9e87)
}

function apron(work:YardWork,f:Frame,x:number){
  const {body,trim}=work
  const p=f.pos
  rod(body.iron,lead,p(x,.193,.094),p(x,high-.103,.094),.058,9)
  rod(trim.iron,lead,p(x,.239,.094),p(x,.118,.287),.065,8)
  for(let y=.441;y<high;y+=1.744)trim.iron.box(ash,f,x,y,.067,.137,.053,.131)
}

function cap({body}:YardWork){
  // The gutter carries round the bay. Extend the hip over both
  // street fronts before returning along the short party walls.
  const path:P[]=[fiol.point(-.177,.301),
    ...arc.map((_,i)=>curved(turn*i/(arc.length-1)).point(0,.301)),
    rosen.point(quist.w+.112,.301),k,q,r,l]
  const top:V=[-444.154,17.209,-500.388]
  for(const [i,a] of path.entries()){
    const b=path[(i+1)%path.length],f=along(a,b),w=dist(a,b)
    const x=(top[0]-a[0])*f.dx+(top[2]-a[1])*f.dz
    const h=Math.hypot(top[1]-high,(top[0]-a[0])*f.dz-(top[2]-a[1])*f.dx)
    body.roof.tri(clay,f.pos(0,high,0),top,f.pos(w,high,0),[0,0],[x/2.09,h/1.94],[w/2.09,0])
    body.wood.box(0x6f5842,f,w*.5,high-.018,-.044,w+.015,.121,.137)
    if(i===0||i>arc.length)rod(body.wood,clay,f.pos(0,high,0),top,.073,7)
  }
  for(const h of [16.589,17.81])body.get('red').box(0x915844,fiol,6.214,h,-4.051,.863,h<17?2.379:.163,.743)
  body.stone.box(ash,fiol,6.214,17.937,-4.051,.987,.114,.85)
}

export function rounded(work:YardWork){
  const {body}=work
  face(work,fiol,quist.len,5,true)
  face(work,rosen,quist.w,4)
  mouldings(work,fiol,quist.len)
  mouldings(work,rosen,quist.w)
  const gap=Math.asin(.618/radius),middle=turn*.5
  const start=curved(middle-gap).point(0,0),end=curved(middle+gap).point(0,0)
  face(work,along(start,end),dist(start,end),1)
  for(const s of sides){
    let a=s===1?end:start
    for(let i=1;i<=6;i++){
      const b=curved(middle+s*(gap+(middle-gap)*i/6)).point(0,0)
      const f=s===1?along(a,b):along(b,a),w=dist(a,b)
      wall(body.get('render'),grey,f,0,w,-.091,band)
      wall(body.get('render'),pearl,f,0,w,band,high)
      a=b
    }
  }
  for(let i=1;i<arc.length;i++)mouldings(work,along(arc[i-1],arc[i]),dist(arc[i-1],arc[i]))
  for(const [a,b] of [[k,q],[q,r],[r,l]])wall(body.get('render'),0xb7ae97,along(a,b),0,dist(a,b),-.103,high,-.008)
  apron(work,fiol,quist.len-.117)
  apron(work,rosen,quist.w-.117)
  cap(work)
}

import type {Group} from 'three'
import {casement} from '../casement'
import {along,dist,type P} from '../geometry'
import {fieldCamera} from '../kongens/study/camera'
import {Work,shifted,sides} from '../mason'
import {course,rod} from '../moulding'
import {brass,chalk,ivory} from '../nyhavn/lodging/joinery'
import {polish} from '../nyhavn/lodging/polish'
import {Textiles} from '../nyhavn/lodging/textiles'
import {panelling} from '../openShop'
import {canalGlass,elevation} from '../silver/sites'
import type {YardWork} from '../wing'
import {salon} from './salon'
import {axis,cameraHeight,ceil,floor,lights,point,pos,room,sash} from './site'
import {boards,near,far,staircase} from './stairs'

const {left,right,front,back}=room
const {cos,sin,PI}=Math
const paint=0x789080,reed=0xc5c1a8,silk=0xd68170
const walnut=0x643823,pear=0x9b5938

function plasterwork(work:YardWork){
  const {body,trim}=work,plaster=body.get('whitewash')
  const x=(left+right)*.5,d=(front+back)*.5,y=(floor+ceil)*.5
  plaster.box(chalk,axis,x,floor-.087,-d,right-left,.161,back-front)
  plaster.box(ivory,axis,x,ceil+.097,-d,right-left,.194,back-front)
  boards(work,left,right,front,back,floor)
  plaster.box(paint,axis,left-.086,y,-d,.172,ceil-floor,back-front)
  plaster.box(paint,axis,x,y,-back-.086,right-left,ceil-floor,.172)
  for(const [a,b,base] of [[front,near,floor],[near,far,floor+2.628],[far,back,floor]]){
    plaster.box(paint,axis,right+.089,(base+ceil)*.5,-(a+b)*.5,.178,ceil-base,b-a)
  }
  const {low,top,width}=sash
  function section(a:number,b:number,lo:number,hi:number){
    plaster.box(paint,axis,(a+b)*.5,(lo+hi)*.5,-(front+.082)*.5,b-a,hi-lo,front-.082)
  }
  section(left,right,floor,low)
  section(left,right,top,ceil)
  let a=left
  for(const [i,u]of lights.entries()){
    section(a,u-width*.5,low,top)
    a=u+width*.5
    casement(work,axis,{x:u,w:width,h:top-low,y:low},front,i===1)
  }
  section(a,right,low,top)
  const walls=[point(left,front),point(left,back),point(right,back),point(right,front)]
  function dado(a:P,b:P){panelling(trim,a,b,floor,.696,reed,chalk)}
  for(const [i,a]of walls.entries()){
    const b=walls[(i+1)%4],f=along(a,b),w=dist(a,b)
    course(plaster,ivory,f,0,w,ceil,[
      [-.231,-.021],[-.231,.033],[-.204,.033],[-.19,.019],[-.133,.048],[-.102,.088],
      [-.083,.116],[-.066,.116],[-.041,.103],[-.023,.166],[.02,.166]
    ])
    trim.wood.box(0xd0a361,f,w*.5,ceil-.264,.008,w,.019,.016)
    if(i===2){
      dado(a,point(right,far+.138))
      dado(point(right,near-.138),b)
    }else dado(a,b)
    for(const k of [.131,w-.131])trim.wood.box(0xbdaa71,f,k,y+.228,.006,.015,ceil-floor-1.026,.018)
  }
}

// A fixed valance and a scalloped swag. Pull one side back into a
// ribbon, leaving the space below the fan of cloth open to the view.
function drapes({body,trim}:YardWork,cloth:Textiles,x:number,side:number){
  const y=ceil-.285,depth=front+.226
  const p=(u:number,h:number,n:number)=>pos(x+u*side,y-h,depth+n)
  rod(body.wood,walnut,p(-1.146,0,0),p(1.146,0,0),.026,9)
  for(const s of sides){
    rod(trim.iron,brass,p(s*1.042,0,0),p(s*1.041,.053,-.24),.029,8)
    rod(trim.iron,brass,p(s*1.141,0,0),p(s*1.192,0,0),.056,10)
  }
  cloth.patch(silk,68,7,[2.16,.437],(u,v)=>{
    const t=34*PI*u
    return p(2.16*(u-.5),.004+.421*v+.012*sin(t)*v,.056*cos(t))
  })
  cloth.patch(0xe59a84,46,16,[2.278,.719],(u,v)=>{
    const t=u*2-1,sag=1-t*t
    return p(1.069*t,.028+.061*v+sag*(.305+v*.56+.029*cos(v*PI*8)),.101+sag*(.013+.033*sin(v*PI*8)))
  },0,.248)
  for(let i=0;i<32;i++){
    const u=(i+.5)/16-1,z=1-u*u
    const a=p(u*1.069,.069+.889*z,.124)
    rod(trim.wood,0xcdab6d,a,p(u*1.069,.141+.888*z,.129),.008,5)
  }
  for(const s of sides){
    const long=s<0
    const length=long?3.793:1.074
    cloth.patch(silk,22,32,[.87,length],(u,v)=>{
      const pinch=Math.min(1,Math.abs(v-.704)*3.827)
      const width=long?.119+.341*pinch+.218*(1-v):.104+.219*(1-v)
      const wave=cos(9.71*PI*u+.73*v+.89*v*v)
      const t=long?.891-.196*(1-v)**3+.033*v:.91
      const w=long?.043*pinch+.021:.043
      return p(s*(t+(u-.5)*width),v*(length+.021*wave),-.043+w*wave+.031*sin(v*9))
    },0,long?.769:.104)
    if(long){
      const h=y-length*.704
      trim.iron.post(brass,point(x-side*.911,depth-.032),h-.059,h+.054,.121,.133,14)
      const a=p(-.861,length*.704,.074),b=p(-.798,length*.704+.26,.122)
      rod(trim.wood,0xc7994f,a,b,.012,6)
      trim.wood.post(0xb88743,[b[0],b[2]],b[1]-.111,b[1],.047,.018,8)
    }
  }
}

// The walnut case rests across the edge of the sill and a small table.
function windowCamera(work:YardWork){
  const g=shifted(canalGlass,0,-.144)
  fieldCamera(work,g,cameraHeight,elevation)
  const {body,trim}=work
  const x=10.445,d=.921,top=cameraHeight-.166
  body.wood.box(pear,axis,x,top-.026,-d,1.151,.053,.916)
  body.wood.box(walnut,axis,x,top-.078,-d,1.134,.054,.892)
  for(const s of sides){
    body.wood.box(walnut,axis,x+s*.494,top-.129,-d,.082,.141,.765)
    body.wood.box(pear,axis,x,top-.136,-d+s*.381,1.017,.124,.066)
    body.wood.box(walnut,g,s*.136,top+.011,-.205,.039,.025,.492)
    for(const t of sides){
      const u=x+s*.492,v=d+t*.377,o=point(u,v)
      body.wood.box(walnut,axis,u,top-.181,-v,.099,.206,.099)
      trim.wood.post(pear,o,top-.284,top-.209,.059,.047,10)
      body.wood.post(walnut,o,floor+.022,top-.28,.028,.044,10)
      trim.iron.post(brass,o,floor,floor+.041,.031,.028,8)
    }
  }
  trim.iron.box(brass,axis,x,top-.121,-d-.431,.092,.057,.018)
  rod(trim.iron,brass,pos(x,top-.12,d+.434),pos(x,top-.12,d+.474),.02,9)
}

export function interior(parent:Group){
  const work={body:new Work(),trim:new Work()}
  windowCamera(work)
  staircase(work)
  plasterwork(work)
  const cloth=new Textiles()
  for(const [i,x] of lights.entries())drapes(work,cloth,x,i===2?-1:1)
  salon(work,cloth)
  const at=point(14.866,3.988)
  work.body.finish(parent,'Hotel Royal',at,146)
  work.trim.finish(parent,'Salonen ved Stranden',at,54)
  cloth.finish(work.body.group)
  polish(work.body.group)
  polish(work.trim.group)
}

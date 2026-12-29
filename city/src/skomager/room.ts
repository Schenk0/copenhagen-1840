import type {Group} from 'three'
import {along,type Frame} from '../geometry'
import {casing,dado,panel} from '../joinery'
import {shifted,sides,Work} from '../mason'
import {polish} from '../nyhavn/lodging/polish'
import {course,raised,rod} from '../moulding'
import {room,storefront} from '../openShop'
import {beech,brass,oak,walnut} from '../sadel/leather'
import {skomager} from '../shopfront'
import {beam} from '../timbers'
import {bench,cutting,press,stock,worker} from './plan'

const {f,w,pt,ceiling,floor,depth,thickness:d,entry,bay}=skomager
export const back=shifted(f,0,-depth)
export const side=along(pt(d,0),pt(d,-depth))
export const rack=along(pt(w-d,-depth),pt(w-d,0))
export const blue=0x486570,pale=0x90a7a4,elm=0xd49d61
const slate=0x30474d,iron=0x3e3830

function door({wood,iron:metal}:Work,plane:Frame,x:number,y:number,width:number,h:number,field:number){
  wood.box(blue,plane,x,y+h/2,0,width,h,.083)
  for(const [a,d] of [[.205,.287],[.471,.113],[.747,.348]]){
    panel(wood,plane,x,y+a*h,.039,width-.165,d*h,blue,field)
  }
  for(const s of sides)metal.box(iron,plane,x-width/2+.033,y+h/2+s*h*.339,.058,.084,.093,.028)
  const u=x+width/2-.115,v=y+h*.471
  metal.box(iron,plane,u,v,.094,.069,.157,.021)
  rod(metal,brass,plane.pos(u,v,.091),plane.pos(u,v,.156),.018)
  rod(metal,brass,plane.pos(u+.016,v,.155),plane.pos(u-.116,v,.162),.015)
}

function shell(b:Work){
  const {wood}=b
  room(b,skomager,0xf5d9a8,0xd7ac7c,.055)
  const sill=storefront(b,skomager,0x68422b,0x93a69b,[])
  const front=along(pt(w-d,-.346),pt(d,-.346))
  // The middle work light opens just above the bench. Step down its
  // chair rail and shorten the board so it clears the back of the top.
  const {sill:light,bay:opening}=entry.workLight!,centre=w-d-(opening+.5)*bay
  dado(b,b,front,0,centre-.752,floor,.928,blue)
  dado(b,b,front,centre-.752,centre+.752,floor,light-floor-.12,blue)
  dado(b,b,front,centre+.752,w-d-entry.x-entry.half,floor,.928,blue)
  dado(b,b,side,.348,depth,floor,.873,blue)
  dado(b,b,rack,0,stock.l,floor,.873,blue)
  dado(b,b,back,d,2.966,floor,.873,blue)
  dado(b,b,back,4.355,press.l,floor,.873,blue,false)
  for(const s of sides){
    const x=entry.x+s*(entry.half+.038)
    wood.box(blue,f,x,(floor+entry.top)/2,-.372,.123,entry.top-floor,.077)
    wood.box(pale,f,x+s*.044,(floor+entry.top)/2,-.415,.028,entry.top-floor,.021)
    wood.box(walnut,f,w/2+s*(w/2-d),ceiling-.133,-(depth+.055)/2,.207,.241,depth-.055)
  }
  for(const i of [1,2,3]){
    const x=bay*(i+.5),h=i===opening?light:sill
    wood.box(pale,f,x,h-.022,i===opening?-.393:-.421,1.494,.052,i===opening?.177:.231)
    if(i!==2)course(wood,blue,front,w-d-x-.752,w-d-x+.752,h,[
      [-.121,.026],[-.094,.126],[-.066,.136],[-.058,.175],[-.043,.18],[-.033,.095]])
  }
  for(let i=0;i<7;i++){
    const n=-.741-1.189*i
    beam(wood,i%2?0x825132:0x70442d,f.pos(d,ceiling-.104,n),f.pos(w-d,ceiling-.104,n),.161,.217)
    for(const s of sides){
      const x=w/2+s*(w/2-d-.133)
      wood.box(walnut,f,x,ceiling-.24,n,.286,.091,.164)
      wood.box(oak,f,x-s*.043,ceiling-.209,n,.377,.036,.189)
    }
  }
  // The door in the back wall stays shut. Only the street opens into the shop.
  casing(b,b,back,3.664,floor,1.094,2.192,blue)
  door(b,back,3.664,floor,1.084,2.192,pale)
  return sill
}

function lowBench({wood}:Work){
  const x=4.645
  beam(wood,beech,side.pos(3.731,floor+.392,.332),side.pos(5.562,floor+.392,.332),.462,.061,.008)
  for(const s of sides){
    wood.box(oak,side,x+s*.733,floor+.185,.322,.081,.37,.398)
    wood.box(walnut,side,x,floor+.314,.328+s*.174,1.49,.117,.037)
  }
  // A low footrest for trying the fit of a boot.
  wood.box(walnut,side,x-.364,floor+.056,.754,.343,.112,.196)
  beam(wood,elm,side.pos(x-.554,floor+.098,.754),side.pos(x-.18,floor+.154,.754),.217,.035,.005)
}

function tables({wood,iron:metal}:Work){
  for(const t of [bench,cutting]){
    const {l,r,n,depth:span,top}=t
    const x=(l+r)/2,y=top-floor-.061
    const count=t===bench?3:4
    for(let i=0;i<count;i++){
      const z=n+span*((i+.5)/count-.5)
      beam(wood,[0xc08852,0xd4a56e,0xc99462,0xbb834d][i],
        f.pos(l,top-.031,z),f.pos(r,top-.031,z),span/count-.001,.062,.007)
      for(const s of sides)wood.post(walnut,pt(x+s*((r-l)/2-.161),z),top-.01,top+.001,.009,.009,6)
    }
    for(const s of sides){
      const u=x+s*((r-l)/2-.161),v=n+s*(span/2-.117)
      wood.box(oak,f,u,top-.131,n,.082,.149,span-.211)
      wood.box(oak,f,x,top-.131,v,r-l-.34,.15,.067)
      wood.box(walnut,f,u,floor+.124,n,.067,.096,span-.245)
      for(const k of sides){
        const z=n+k*(span/2-.117)
        wood.box(0x875536,f,u,floor+y/2,z,.111,y,.109)
        metal.box(iron,f,u,top-.138,z+k*.056,.015,.015,.006)
      }
    }
    if(t===cutting)wood.box(oak,f,x,floor+.149,n,r-l-.37,.105,.086)
    const face=t===bench?along(pt(r,n-span/2),pt(l,n-span/2)):shifted(f,l,n+span/2)
    for(const k of sides){
      const u=(r-l)/2+k*.463
      raised(wood,walnut,face,u,top-.133,-.088,.903,.147,.031,.012)
      raised(wood,t===bench?blue:beech,face,u,top-.133,-.059,.849,.105,.024,.011)
      metal.box(brass,face,u,top-.129,-.03,.076,.057,.013)
      rod(metal,iron,face.pos(u,top-.13,-.032),face.pos(u,top-.13,.014),.012)
      rod(metal,brass,face.pos(u-.061,top-.13,.016),face.pos(u+.061,top-.13,.016),.013,8)
    }
  }
  // Low three-legged stool. The seat height is shared with the seated pose.
  const {x,n,p,seat}=worker
  wood.post(oak,p,seat-.067,seat-.013,.147,.183,12)
  wood.post(elm,p,seat-.013,seat,.183,.174,12)
  for(let i=0;i<3;i++){
    const a=2*Math.PI*i/3+.26
    const foot=(r:number,h:number)=>f.pos(x+r*Math.sin(a),h,n+r*Math.cos(a))
    rod(wood,oak,foot(.181,floor),foot(.101,seat-.055),.026,7)
  }
}

function cupboards(b:Work){
  const {wood,iron:metal}=b
  const {l,r,depth:span}=press
  const top=floor+1.972,x=(l+r)/2,front=shifted(back,0,span-.115)
  wood.box(walnut,back,x,floor+.971,span/2-.055,r-l-.126,1.913,span-.09)
  for(const i of [-1,0,1])door(b,front,x+i*(r-l-.172)/3,floor+.128,(r-l-.181)/3,1.758,0x698384)
  wood.box(oak,back,x,floor+.074,span/2,r-l-.014,.149,span)
  wood.box(oak,back,x,top-.063,span/2,r-l,.126,span)
  course(wood,beech,back,l,r,top,[[-.117,.594],[-.103,.62],[-.079,.619],[-.026,.653],[0,.653],[0,.599]])

  // Open boot rack. A pale boarded back catches the cool light in the gaps.
  const width=stock.r-stock.l,u=stock.l+width/2
  wood.box(slate,rack,u,floor+.363,.206,width,.721,.407)
  for(let i=0;i<5;i++){
    const a=stock.l+width*(i+.5)/5
    raised(wood,blue,rack,a,floor+.395,.404,width/5-.019,.573,.029,.012)
    raised(wood,0x738b88,rack,a,floor+.392,.431,width/5-.121,.468,.024,.016)
    metal.box(brass,rack,a,floor+.564,.463,.047,.049,.021)
  }
  wood.box(walnut,rack,u,floor+.063,.227,width+.017,.126,.461)
  for(let i=0;i<12;i++)
    wood.box(i%3?pale:0x809896,rack,stock.l+width*(i+.5)/12,floor+1.621,.033,width/12-.003,1.82,.063)
  for(const h of [.755,1.287,1.719,2.551]){
    const z=h===.755||h===2.551?.447:.363
    wood.box(oak,rack,u,floor+h-.026,z/2,width+.041,.052,z)
    wood.box(elm,rack,u,floor+h-.024,z,width+.053,.031,.026)
  }
  for(const s of sides)
    wood.box(walnut,rack,u+s*(width/2-.033),floor+1.631,.202,.064,1.743,.392)
  wood.box(oak,rack,u,floor+2.319,.072,width-.114,.122,.073)
  course(wood,beech,rack,stock.l-.029,stock.r+.029,floor+2.554,[
    [-.117,.062],[-.099,.304],[-.081,.323],[-.065,.364],[-.037,.376],[-.023,.425]])
}

// Shared by the room-light bake and the live scene. Loose tools, stock,
// soft furnishings and the cobbler are added only after the bake.
export function shoemakerRoom(group:Group,trim?:Work){
  const b=new Work()
  const sill=shell(b)
  b.finish(group,'Løvstræde No. 120',skomager.centre,96)
  const furniture=trim??new Work()
  tables(furniture)
  lowBench(furniture)
  cupboards(furniture)
  if(!trim){
    furniture.finish(group,'Skomagerens Inventar',skomager.centre,29)
    polish(furniture.group)
  }
  return sill
}

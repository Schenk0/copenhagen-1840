import {type Work} from '../mason'
import {type Frame} from '../geometry'
import {course,raised,rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {type Tower,screen,sides,surround} from './masonry'
import {axis,face,watch} from './site'
import {cabin} from './stair'
import {glass} from './windows'
import {lamp} from './fire'

const [west,east,south,north]=cabin
const y=watch,x=(east+west)*.5,n=(north+south)*.5
const half=(east-west)*.5,len=(north-south)*.5
const apex=y+2.704
const pine=0x8e6e4a, coat=0x524837, oak=0x775436, pearl=0xcabda6, bronze=0x997445

function planks(b:Work,g:Frame,l:number,r:number,bottom:number,top:number){
  const count=Math.ceil((r-l)/.17)
  const width=(r-l)/count
  for(let i=0;i<count;i++){
    const u=l+width*(i+.5)
    b.wood.box(i%3?0x61513d:0x685343,g,u,(bottom+top)*.5,.008,width-.006,top-bottom,.044)
  }
  for(const h of [bottom+.093,top-.109])b.wood.box(coat,g,(l+r)*.5,h,.028,r-l,.135,.064)
}

function door(w:Tower){
  const g=face(west,n,west,n+1)
  const b=w.room,p=w.fittings
  for(const s of sides){
    const u=s*(len+.577)*.5
    b.wood.box(pearl,g,u,y+1.33,-.073,len-.577,2.66,.151)
    planks(b,g,u-(len-.577)*.5,u+(len-.577)*.5,y,apex)
    raised(b.wood,oak,g,s*.617,y+1.077,.032,.114,2.154,.083,.012)
  }
  b.wood.box(pine,g,0,y+2.441,-.041,1.152,.526,.142)
  raised(b.wood,oak,g,0,y+2.169,.012,1.381,.118,.112,.024)
  const f=face(west+.661,n-.618,west+1,n-.644)
  b.wood.box(0x556153,f,0,y+1.063,0,1.094,2.089,.061)
  for(const v of [.535,1.57]){
    raised(p.wood,0x646e60,f,0,y+v,.027,.91,.83,.043,.018)
    raised(p.wood,0x777e70,f,0,y+v,.067,.794,.739,.033,.012)
  }
  p.iron.box(bronze,f,.426,y+.965,.062,.105,.186,.035)
  sphere(p.iron,bronze,f,.43,y+.993,.123,.039)
}

function room(w:Tower){
  const b=w.room
  for(const [g,r] of [[face(x,north,east,north),half],[face(east,n,east,south),len]] as const){
    b.wood.box(pearl,g,0,y+1.352,-.071,r*2,2.704,.143)
    planks(b,g,-r,r,y,apex)
  }
  const g=face(x,south,west,south)
  const windows=[-.617,.179,.975].map(x=>({x,r:.299,y:y+.964,spring:y+1.947,rise:.468}))
  screen(w,g,-half,half,y,apex,.154,windows,0x64513c,0xcbbb9e,'wood')
  for(const h of windows){
    glass(w,g,h,-.052,3,0x473e31)
    surround(b.wood,pine,g,h,0,[[0,-.076],[0,.033],[.043,.05],[.069,.037],[.09,-.063]])
    b.wood.box(oak,g,h.x,h.y-.042,-.067,.77,.081,.345)
  }
  planks(b,g,-half,half,y,y+.885)
  for(const [l,r] of [[-half,-1.026],[1.369,half]])planks(b,g,l,r,y+.885,apex)
  course(b.wood,coat,g,-half-.061,half+.061,apex,[[-.162,-.042],[-.161,.014],[-.054,.035],[.012,.094],[.06,-.121]])
  for(const side of sides){
    for(const v of [south,north])b.wood.box(oak,axis,x+half*side,y+1.354,v,.108,2.708,.102)
  }
  b.wood.box(oak,axis,x,apex+.047,n,half*2+.17,.128,len*2+.187)
  b.get('whitewash').box(0xc5b79e,axis,x,apex-.026,n,half*2-.217,.057,len*2-.196)
  for(const u of [-1.77,-.316,1.354])b.wood.box(oak,axis,u,apex-.102,n,.128,.16,len*2-.213)
  door(w)
}

export function bench(b:Work,g:Frame,u:number,n:number,y:number,width:number,colour=pearl){
  b.wood.box(colour,g,u,y+.484,n,width,.059,.391)
  for(const s of sides){
    const x=u+s*(width*.5-.16)
    b.wood.box(colour,g,x,y+.226,n,.069,.454,.317)
    b.wood.box(colour,g,x,y+.029,n,.119,.052,.418)
  }
  b.wood.box(colour,g,u,y+.26,n,width-.138,.124,.049)
}

function furniture(w:Tower){
  const b=w.room,p=w.fittings
  const side=face(1.345,n,1.345,n+1)
  for(const [g,base] of [[axis,y],[side,y]] as const){
    const u=g===axis?-.921:0,z=g===axis?-.663:0
    b.wood.box(oak,g,u,base+.389,z,1.946,.22,.643)
    for(const s of sides){
      const x=u+s*.964
      b.wood.box(pine,g,x,base+.526,z,.071,.466,.654)
      for(const v of sides)b.wood.box(oak,g,x,base+.391,z+.312*v,.08,.766,.075)
    }
    raised(b.get('whitewash'),0xbbb2a1,g,u,base+.556,z-.312,1.853,.177,.624,.057)
    bedding(w,g,u,z,g===axis?-1:1)
  }
  const table=face(-.525,-1.999,-1,-1.999)
  for(const h of [0,.291])b.wood.box(oak,table,0,y+.804,h-.143,1.061,.066,.288)
  for(const s of sides)for(const d of sides)b.wood.box(pine,table,s*.427,y+.389,d*.212,.051,.77,.071)
  bench(b,table,0,-.383,y,1.076,pine)
  for(const h of [1.357,1.891]){
    p.wood.box(oak,axis,-1.158,y+h,-.411,1.96,.053,.281)
    p.wood.box(oak,axis,.11,y+h,-.396,.419,.056,.241)
  }
  for(let i=0;i<5;i++){
    const x=-1.922+.192*i
    p.wood.box(i%2?0x734634:0x533427,axis,x,y+1.516,-.417,.157,.278,.154)
    p.iron.box(bronze,axis,x,y+1.424,-.506,.155,.018,.012)
  }
  const z=-2.021
  turnings(p.iron,bronze,axis,-.986,z,[[y+.833,.09],[y+.897,.036],[y+.979,.028],[y+1.02,.054]],10)
  p.get('whitewash').post(0xffdbac,axis.point(-.986,z),y+1.011,y+1.146,.018)
  rod(p.iron,0x413121,axis.pos(-.986,y+1.146,z),axis.pos(-.994,y+1.168,z),.004)
  const mid=-.173
  lamp(w,axis,mid,n,y+1.746,.829)
  rod(b.iron,0x413121,axis.pos(mid,y+2.286,n),axis.pos(mid,apex,n),.008)
  const far=face(east-.157,n,east-.157,n+1)
  for(const [u,h,width] of [[.433,1.574,.511],[-.275,1.407,.423]]){
    raised(p.wood,oak,far,u,y+h,.014,width,.506,.052,.016)
    raised(p.wood,bronze,far,u,y+h,.067,width-.059,.449,.023,.009)
    p.get('whitewash').box(0xc8bc99,far,u,y+h,.089,width-.094,.413,.009)
    for(let i=0;i<13;i++){
      const z=i===0?.178:.13-i*.021
      p.get('whitewash').box(0x584b3e,far,u,y+h+z,.096,(width-.175)*(i?.92+.072*Math.sin(i):.538),i?.005:.012,.003)
    }
  }
  p.wood.box(0x8c5841,axis,-.462,y+.863,z,.368,.05,.255)
  for(const s of sides){
    p.get('whitewash').box(0xdac1a0,axis,-.462+.092*s,y+.896,z,.174,.02,.243)
    for(let j=0;j<11;j++)p.get('whitewash').box(0x746155,axis,-.462+.092*s,y+.907,z+j*.016-.08,.127,.002,.003)
  }
  bottle(w)
}

function bedding(w:Tower,g:Frame,x:number,z:number,side:number){
  const b=w.fittings.get('whitewash')
  const cloth=(u:number,v:number)=>{
    const edge=Math.max(Math.abs(v)-.31,0)
    const t=.019*Math.sin(u*19-v*11)+.017*Math.sin(u*8+v*6)
    const n=Math.sign(v)*(.328+.044*Math.sin(edge*8+u*5))
    return g.pos(x+u-.042*Math.sin(v*8),y+.698+t-edge,z+side*(edge?n:v))
  }
  for(let i=0;i<19;i++)for(let j=0;j<12;j++){
    const a=-.861+i*.067,bottom=-.307+j*.069
    const c=i>15?0xd9ccb1:i===3||i===13?0x9b8a76:side<0?0x774331:0x454947
    b.quad(c,cloth(a,bottom),cloth(a,bottom+.069),cloth(a+.067,bottom+.069),cloth(a+.067,bottom))
  }
  const pillow=(u:number,v:number)=>{
    const fill=(1-u*u)*(1-v*v)
    return g.pos(x+.665+u*.242+.022*v,y+.651+.161*Math.sqrt(Math.max(0,fill))+.038*v+.008*Math.cos(9*v+u),z+v*.283-u*.02)
  }
  for(let i=0;i<10;i++)for(let j=0;j<10;j++){
    const u=i*.2-1,v=j*.2-1
    b.quad(0xe4d8bc,pillow(u,v),pillow(u,v+.2),pillow(u+.2,v+.2),pillow(u+.2,v))
  }
}

function bottle(w:Tower){
  const f=w.fittings
  for(const [u,h] of [[-.689,.233],[-.491,.181],[.013,.248]]){
    const t=y+1.929
    turnings(f.iron,0x55482c,axis,u,-.437,[[t,.066],[t+.71*h,.066],[t+.823*h,.022],[t+h,.023]],8)
  }
}

export function station(w:Tower){
  room(w)
  furniture(w)
}

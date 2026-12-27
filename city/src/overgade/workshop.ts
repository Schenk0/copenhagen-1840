import {along,random,type Batch,type Frame} from '../geometry'
import {type Work,shifted,sides} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {lyre} from './cabinet'
import {axis,bench,entry,point,pos,room} from './plan'

const oak=0x87532e,honey=0xc68346,beech=0xe0ad6a,cherry=0x90472c
const iron=0x484035,soot=0x3c3024,brass=0xb68842
export const board={d:1.999,y:bench.h+.064}

export function shaving(b:Batch,f:Frame,x:number,y:number,n:number,r:number){
  const at=(i:number,s:number)=>{
    const a=i*.548,t=r*(.26+.041*i)
    return f.pos(x+t*Math.cos(a),y+t*Math.sin(a),n+r*(s*.59+.029*i))
  }
  for(let i=0;i<19;i++)b.quad(0xf6d598,at(i,-1),at(i,1),at(i+1,1),at(i+1,-1))
}

function benchTop(w:Work){
  const {x,h,d}=bench,b=w.wood
  for(const s of sides){
    const u=x+s*.863
    for(const a of [-.238,.238]){
      beam(b,oak,pos(u,.019,d+a),pos(u,h-.093,d+a),.128,.104,.007)
    }
    b.box(honey,axis,u,.136,-d,.169,.113,.691)
    b.box(oak,axis,x,.272,-d+s*.199,1.909,.167,.112)
    b.box(beech,axis,x,h-.064,-d+s*.201,2.328,.128,.281)
  }
  b.box(oak,axis,x,h-.092,-d,2.321,.052,.129)
  for(const u of [5.816,8.118])b.box(honey,axis,u,h-.076,-d,.147,.152,.693)
  for(let i=0;i<14;i++)b.box(soot,axis,5.989+i*.148,h+.001,-d-.318,.036,.004,.021)
  // Stop the board at the left dog. A wooden screw at the other end
  // sets the jaw. Keep the tool's entire stroke on the lighter stock.
  b.box(0xf0bd74,axis,6.937,h+.032,-board.d,1.836,.064,.209)
  for(const u of [5.991,7.882])w.iron.box(iron,axis,u,h-.012,-board.d,.055,.092,.058)
  b.box(oak,axis,8.012,h-.058,-2.14,.278,.176,.139)
  rod(b,soot,pos(7.843,h-.062,2.066),pos(8.288,h-.062,2.066),.041,9)
  rod(b,honey,pos(8.238,h-.255,2.119),pos(8.238,h+.104,2.047),.021,8)
  const r=random(1860)
  for(let j=0;j<24;j++){
    const u=5.822+r()*.603,z=2.044+r()*.682
    const radius=.017+r()*.029
    shaving(b,along(point(u,z),point(u+r()-.5,z+.152)),0,.023+radius,0,radius)
  }
  for(let i=0;i<7;i++)shaving(b,axis,5.956+.066*i,h+.029,-1.553-.081*r(),.022+r()*.016)
  const f=along(point(7.734,1.595),point(7.336,1.509))
  b.box(soot,f,.171,h+.013,0,.394,.026,.057)
  b.box(brass,f,.386,h+.017,.081,.04,.034,.225)
}

function frameSaw(w:Work,f:Frame,x:number,y:number){
  const p=f.pos
  for(const s of sides){
    const u=x+s*.493
    beam(w.wood,honey,p(u,y-.328,.088),p(u+s*.061,y+.361,.088),.071,.054,.009)
    rod(w.wood,oak,p(u,y-.247,.088),p(u+s*.162,y-.247,.088),.031,8)
    rod(w.iron,iron,p(u,y,.009),p(u,y,.174),.017,6)
  }
  w.wood.box(oak,f,x,y,.089,1.079,.054,.042)
  for(const n of [.079,.099])rod(w.wood,beech,p(x-.551,y+.304,n),p(x+.551,y+.304,n),.008,5)
  beam(w.wood,oak,p(x-.157,y+.028,.098),p(x+.048,y+.373,.086),.023,.022,.003)
  w.iron.box(0x918679,f,x,y-.249,.087,.997,.077,.009)
  for(let i=0;i<38;i++){
    const u=x-.478+i*.025
    w.iron.tri(iron,p(u,y-.284,.089),p(u+.021,y-.308,.089),p(u+.025,y-.284,.089))
  }
}

function tools(w:Work,f:Frame){
  w.wood.box(0x725031,f,1.188,1.454,.036,2.414,1.926,.069)
  for(let i=0;i<9;i++){
    const x=.243+i*.149,y=1.217+.043*Math.sin(i)
    const r=.023+i*.002
    turnings(w.wood,i%3?honey:cherry,f,x,.131,[[y,r*.61],[y+.103,r],[y+.163,r],[y+.198,r*.71],[y+.203,0]],8)
    w.iron.post(brass,f.point(x,.131),y-.016,y+.035,r*.87,r*.87,7)
    w.iron.box(0x858073,f,x,y-.108,.131,.019+i*.004,.195,.017)
  }
  w.wood.box(oak,f,1.192,1.127,.18,2.376,.057,.049)
  frameSaw(w,f,.797,1.884)
  w.wood.box(honey,f,1.991,1.747,.13,.087,1.024,.072)
  w.wood.box(oak,f,1.946,2.158,.156,.651,.133,.094)
  for(let i=0;i<11;i++)w.wood.box(soot,f,1.97,1.32+i*.073,.167,i%5?.033:.058,.007,.004)
  for(const s of sides)rod(w.iron,iron,f.pos(1.717,1.963,.128),f.pos(1.717+s*.167,1.51,.128),.014)
  w.wood.box(oak,f,1.189,.416,.284,2.351,.792,.524)
  w.wood.box(honey,f,1.189,.836,.283,2.416,.066,.578)
  dress(f)('saw',1.393,.871,.369,.113)
  dress(f)('bowl',.322,.871,.301,-.278,.976)
}

function stock(w:Work,f:Frame){
  const b=w.wood
  for(const s of sides){
    const x=1.324+s*1.094
    b.box(oak,f,x,.698,.161,.135,1.359,.167)
    for(const y of [.196,.685,1.176])b.box(oak,f,x,y,.344,.102,.107,.639)
  }
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){
    const y=.274+i*.49+j*.056,u=1.325+.06*Math.sin(1.46*i-5.31*j)
    b.box([beech,oak,honey,cherry][(i+j)%4],f,u,y,.461,2.52-.071*j,.053,.271+.023*Math.sin(j+1))
  }
}

export function workshop(w:Work){
  benchTop(w)
  const {left,right,back}=room
  const side=(x:number,start:number,dir:number)=>along(point(x,start),point(x,start+dir))
  tools(w,side(right,5.757,-1))
  stock(w,side(right,8.937,-1))
  const f=side(left,.907,1)
  stock(w,f)
  frameSaw(w,f,1.264,1.953)
  // Another lyre splat, still bare and without its upholstered seat.
  const table=shifted(axis,2.204,-1.492)
  dress(table)('table',0,.02,0,0,[1.189,.943,1])
  lyre(w,along(point(2.136,1.467),point(1.361,1.775)),.773,false)
  const rack=side(left,4.249,1)
  w.wood.box(oak,rack,.943,.871,.353,1.842,1.703,.699)
  for(let i=0;i<2;i++){
    const x=.496+i*.896
    raised(w.wood,cherry,rack,x,.858,.703,.884,1.611,.052,.014)
    raised(w.wood,honey,rack,x,.858,.754,.658,1.362,.039,.025)
    rod(w.iron,brass,rack.pos(.816+i*.253,.943,.769),rack.pos(.816+i*.253,.943,.852),.029,9)
  }
  const pile=side(left,7.448,1)
  for(let j=0;j<8;j++){
    const x=.114+j*.234
    beam(w.wood,[beech,cherry,honey][j%3],pile.pos(x,.021,.583),pile.pos(x+.097,1.784+.083*j,.159),.096,.22,.006)
  }
  const put=dress(axis)
  put('chest',2.021,.02,-8.697,1.423,.929)
  put('rugs',2.31,.452,-8.699,1.137)
  put('broom',1.87,.018,-9.455,.291,1.028,.116)
  put('pail',2.383,.018,-9.347,.13)
  put('table',6.859,.02,-9.323,0,[1.344,1,.846])
  put('ledger',6.571,.821,-9.307,-.139)
  put('inkstand',6.156,.821,-9.342,.17)
  put('pitcher',7.349,.821,-9.185,-.73)
  for(const z of [back-.04,.711])w.wood.box(oak,axis,entry.x,3.126,-z,2.729,.201,.163)
}

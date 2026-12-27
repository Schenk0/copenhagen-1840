import {along,type Batch,type Frame,type P,type V} from '../geometry'
import {sides,type Work} from '../mason'
import {raised,rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {beech,black,brass,chestnut,cordovan,oak,russet,steel,walnut} from './leather'
import {axis,bench,cutting,floor,point,pos} from './plan'
import {dresser,stock} from './room'

const {cos,sin,PI}=Math
const flax=0xefd39a,blond=0xe0aa67,oxblood=0x813c2c

// One edge of each hide turns outwards. A cord compresses the middle of
// the roll and the spiral of the flesh side shows at the open ends.
function roll(hide:Batch,c:number,f:Frame,u:number,h:number,n:number,w:number,r:number){
  const at=(x:number,t:number,k=1)=>f.pos(u+x*w,h+r+r*k*sin(t),n+r*k*cos(t))
  for(let i=0;i<12;i++){
    const a=PI*i/6,b=a+PI/6
    hide.quad(c,at(-.5,a),at(.5,a),at(.5,b),at(-.5,b))
    hide.quad(flax,at(-.065,a,1.016),at(-.047,a,1.016),at(-.047,b,1.016),at(-.065,b,1.016))
    for(const s of [-.5,.5]){
      hide.tri(c,at(s,a),at(s,b),at(s,0,0))
      const q=(t:number,k:number)=>at(s*1.004,t,k+t*.089)
      hide.quad(blond,q(a,.296),q(a,.424),q(b,.424),q(b,.296))
    }
  }
  hide.quad(c,at(-.485,.159,1.008),at(.49,.159,1.008),at(.489,-.427,1.206),at(-.47,-.297,1.154))
}

function linen(work:Work,f:Frame,u:number,y:number,n:number,r:number,c:number){
  const a=f.point(u,n)
  work.wood.post(beech,a,y,y+r*.24,r,r,10)
  work.wood.post(c,a,y+r*.236,y+r*2.347,r*.86,r*.879,10)
  work.wood.post(beech,a,y+r*2.344,y+r*2.627,r,r,10)
  work.wood.post(walnut,a,y+r*2.625,y+r*2.641,r*.23,r*.23,6)
}

function shelves(work:Work,hide:Batch){
  const palette=[chestnut,blond,cordovan,0xce8551,black,russet,oxblood]
  for(const [j,h] of [.205,.803,1.412].entries()){
    const y=floor+h
    roll(hide,palette[j+1],stock,8.086,y,.239,2.218-j*.12,.147)
    roll(hide,palette[j+3],stock,7.573,y,.48,1.268,.091)
    roll(hide,palette[j],stock,8.821,y,.464,1.019,.105)
    if(j!==1)roll(hide,palette[j+4],stock,8.323,y+.177,.442,1.754,.089)
  }
  const f=dresser
  function caseOfParts(x:number,y:number,w:number,h:number){
    work.wood.box(walnut,f,x,y+h*.5,.269,w,h,.349)
    raised(work.wood,oak,f,x,y+h*.5,.441,w+.012,h-.005,.024,.011)
    work.iron.box(brass,f,x,y+h*.5,.469,.074,.038,.019)
    work.iron.box(0x39251b,f,x,y+h*.5,.48,.034,.009,.005)
  }
  for(const [j,x] of [7.964,8.756,9.573].entries()){
    const y=floor+1.581
    for(const [k,h] of [y,y+.449].entries()){
      if(j===k){
        for(const s of sides)for(const e of [0,1])caseOfParts(x+s*.18,h+e*.171,.344,.171)
      }else if(j===1){
        for(let i=0;i<4;i++)linen(work,f,x+(i-1.5)*.147,h,.289,.065,i===2?chestnut:flax)
      }else{
        const r=j===2?.091:.081
        roll(hide,palette[2+j+k],f,x,h,.287,.644,r)
        roll(hide,palette[j+2*k],f,x-.022,h+2*r,.286,.587-k*.044,r*.947)
      }
    }
  }
  const y=floor+.971
  caseOfParts(9.509,y,.763,.196)
  for(const [i,c] of [flax,black,blond,russet].entries())linen(work,f,7.712+i*.152,y,.43+.086*(i%2),.064,c)
  for(const [i,c] of [cordovan,blond,black].entries())hide.box(c,f,8.731+.012*i,y+.024+i*.048,.37,.599,.048,.423)
}

// A crescent-edged round knife for cutting hide. The polished bevel is
// much wider than the spine and the tang runs into a pearwood handle.
function headKnife(work:Work,f:Frame,y:number){
  const p=(u:number,n:number,h=0)=>f.pos(u,y+.02+h,n)
  const edge=(t:number,r:number,h:number)=>p(sin(t)*r,cos(t)*r,h)
  for(let i=0;i<16;i++){
    const a=i*PI/16,b=a+PI/16
    work.iron.tri(steel,p(0,0),edge(a,.099,0),edge(b,.099,0))
    work.iron.quad(0xeee7d9,edge(a,.099,0),edge(b,.099,0),edge(b,.108,-.009),edge(a,.108,-.009))
  }
  work.iron.box(steel,f,-.023,y+.019,0,.082,.011,.036)
  rod(work.wood,oak,p(-.038,0),p(-.191,0),.021,10)
  rod(work.iron,brass,p(-.035,0),p(-.066,0),.022,10)
  rod(work.wood,walnut,p(-.174,0),p(-.196,0),.024,10)
  work.wood.box(walnut,f,-.195,y+.02,0,.005,.033,.031)
}

function tools(work:Work,hide:Batch){
  const y=floor+bench.h
  const p=(u:number,h:number,d:number)=>pos(u,y+h,d)
  headKnife(work,along(point(7.668,.893),point(8.264,.646)),y+.006)
  // Steel points in an oak block beside the window.
  work.wood.box(oak,axis,8.582,y+.036,-.721,.406,.072,.191)
  for(let i=0;i<5;i++){
    const x=8.584+.079*(i-2),d=.723+.033*(i%2),h=y+.141+.04*sin(i*2.234)
    work.iron.post(steel,point(x,d),y+.061,h,.004,.006,6)
    turnings(work.wood,i%2?beech:walnut,axis,x,-d,[[h-.01,.009],[h+.052,.024],[h+.078,.021],[h+.082,0]],8)
    work.iron.post(brass,point(x,d),h-.013,h+.01,.013,.013,7)
  }
  // Wooden maul, dividers, beeswax and linen.
  rod(work.wood,beech,p(8.788,.019,1.103),p(9.097,.063,.906),.017,8)
  const mallet=along(point(9.051,.835),point(9.147,.978))
  rod(work.wood,beech,mallet.pos(0,y+.063,0),mallet.pos(.172,y+.063,0),.063,12)
  for(const u of [0,.172]){
    const end=(t:number)=>mallet.pos(u,y+.063+.063*cos(t),.063*sin(t))
    for(let i=0;i<12;i++)work.wood.tri(oak,mallet.pos(u,y+.063,0),end(i*PI/6),end((i+1)*PI/6))
  }
  for(const s of sides)rod(work.iron,steel,p(7.129,.018,.791),p(7.289+s*.033,.011,.952-s*.041),.007)
  work.iron.post(brass,point(7.129,.791),y+.013,y+.031,.021,.021,8)
  work.wood.post(0xe4b241,point(8.315,1.041),y,y+.053,.061,.056,9)
  for(const [i,c] of [flax,black,blond].entries())linen(work,axis,9.401+.15*i,y,-.731-.143*(i%2),.061,c)
  const back=floor+cutting.h
  headKnife(work,along(point(5.156,10.433),point(4.508,10.793)),back+.005)
  roll(hide,russet,axis,4.987,back+.005,-10.97,1.496,.104)
}

function scraps(hide:Batch){
  const shape:P[]=[[-.5,-.106],[-.377,-.292],[-.244,-.273],[-.196,-.207],[.086,-.281],[.457,-.241],
    [.425,-.103],[.503,.07],[.376,.104],[.34,.249],[.152,.281],[.036,.205],[-.091,.262],[-.345,.216],[-.42,.253],[-.46,.133]]
  for(const [x,d,w,h,c] of [[7.542,.891,1.413,bench.h,russet],[5.075,10.739,1.731,cutting.h,oxblood]]){
    const y=floor+h+.004
    hide.surface(c,shape.map(([u,v])=>point(x+u*w,d+v)),()=>y)
    for(let i=0;i<4;i++){
      const n=-d+.035*i-.104,a=x+w*.266+.021*i
      hide.quad(i%2?black:cordovan,axis.pos(a-.108,y+.003,n+.018),axis.pos(a+.111,y+.003,n+.006),
        axis.pos(a+.116,y+.003,n-.01),axis.pos(a-.113,y+.003,n-.003))
    }
  }
  // A few curled trimmings lie at the foot of the bench and stool.
  for(const [x,d,w,t,c] of [[7.678,1.573,.216,.239,russet],[8.644,2.366,.192,1.21,black],
    [8.662,2.647,.163,.39,chestnut],[7.957,1.597,.098,2.026,cordovan],[4.686,9.947,.257,.518,russet]]){
    const f=along(point(x,d),point(x+cos(t),d+sin(t)))
    const at=(a:number,s:number):V=>f.pos(w*a,floor+.003+.081*a**7,.053*a*a+s*(.019-.011*a))
    for(let j=0;j<7;j++)hide.quad(c,at(j/7,-1),at(j/7,1),at((j+1)/7,1),at((j+1)/7,-1))
  }
}

export function supplies(work:Work,hide:Batch){
  shelves(work,hide)
  scraps(hide)
  tools(work,hide)
}

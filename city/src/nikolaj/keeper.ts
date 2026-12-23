import {along,dist} from '../geometry'
import type {Group} from 'three'
import {Work,wall,plankDoor,sash,shutters} from '../mason'
import {raised,rod} from '../moulding'
import {beam} from '../timbers'
import {dress} from '../models'
import {lodge,width,depth,truss,timber,barrows,farmstead,cooper} from './stockyard'
import {pt} from './site'
import {marketCart} from '../farm'
import {resident} from '../crowd'

// A small keeper's house among the stones. Its presence is recorded,
// but the arrangement of the rooms and timber framing are conjecture.
function cottage(b:Work){
  const half=width*.5
  const p=[lodge.point(-half,0),lodge.point(half,0),lodge.point(half,-depth),lodge.point(-half,-depth)]
  const oak=0x5d4531,plaster=0xc49b63,brick=0x93492b
  const high=2.579,peak=4.282
  const infill=b.get('render')
  for(let i=0;i<4;i++){
    const a=p[i],q=p[(i+1)%4]
    const g=along(a,q),w=dist(a,q)
    const {pos}=g
    const base=high*.093
    const front=i===0,side=!!(i%2)
    const span=side?w/3:w/4
    wall(b.stone,0x776a5d,g,0,w,-.021,base)
    const low=.815,head=2.154
    wall(infill,plaster,g,0,w,base,low)
    wall(infill,plaster,g,0,w,head,high+.11)
    b.wood.box(oak,g,w*.5,base,.004,w+.061,.122,.127)
    b.wood.box(oak,g,w*.5,high-.037,.032,w+.151,.176,.153)
    for(let k=0;k*span<w-.01;k++){
      const l=k*span,r=l+span,u=l+span*.5
      b.wood.box(oak,g,l,(base+high)*.5,.018,.137,high-base,.164)
      if(front&&k===1){
        wall(infill,plaster,g,l,r,low,head)
        plankDoor(b,g,u,1.007,.196,1.983,0x43615b)
        b.stone.box(0x958470,g,u,.096,.212,1.31,.197,.439)
        continue
      }
      if(front&&k===2||side&&k===1||i===2&&k===0){
        const half=.471
        wall(infill,plaster,g,l,u-half,low,head)
        wall(infill,plaster,g,u+half,r,low,head)
        sash(b,b,g,{x:u,width:half*2,y:low,h:head-low,id:1189+i,frame:0xe6d3ac,small:true})
        if(front||i===3)shutters(b,g,u,low,half*2,head-low,0x4e5e51)
        b.wood.box(oak,g,u,head+.062,.024,span,.112,.099)
      }else{
        wall(infill,plaster,g,l,r,low,head)
        b.wood.box(oak,g,u,1.041,.02,span,.112,.106)
        if(k===0||k===2+Number(!side)){
          const [a,d]=k?[r,l]:[l,r]
          beam(b.wood,oak,pos(a,1.066,.018),pos(d,high-.061,.018),.099,.123)
        }
      }
    }
    if(side){
      b.wood.tri(0x755137,pos(0,high,0),pos(w*.5,peak,.008),pos(w,high,0))
      for(let j=1;j<26;j++){
        const x=j*w/26,top=high+(peak-high)*(1-Math.abs(2*j/26-1))
        b.wood.box(0x583f30,g,x,(high+top)*.5,.017,.031,top-high,.042)
      }
      b.wood.box(oak,g,w*.5,3.126,.049,.815,.784,.074)
      raised(b.wood,0x635540,g,w*.5,3.126,.082,.716,.691,.047,.012)
      for(const d of [-1,1]){
        b.iron.box(0x463d33,g,w*.5-.216,3.126+d*.214,.146,.306,.045,.02)
        beam(b.wood,oak,pos(w*.5,peak,-.114),pos(w*.5+d*(w*.5+.227),high+.02,-.114),.138,.19)
      }
    }
  }
  // Old pantiles, a brick flue and an open rain barrel.
  const g=lodge,h=half+.184
  const tip=-depth/2
  for(const s of [-1,1]){
    const edge=tip+s*(depth/2+.198)
    b.roof.quad(brick,g.pos(-h,high+.049,edge),g.pos(-h,peak,tip),g.pos(h,peak,tip),g.pos(h,high+.049,edge),2*h/2.09,1.411)
    b.wood.box(oak,g,0,high,edge,.04+2*h,.139,.081)
    for(const t of [-1,1]){
      beam(b.wood,oak,g.pos(t*h,high,edge),g.pos(t*h,peak,tip),.117,.121)
      b.wood.box(oak,g,t*half,high-.123,edge-s*.134,.139,.14,.399)
    }
  }
  rod(b.wood,brick,g.pos(-h,peak+.03,tip),g.pos(h,peak+.03,tip),.091,9)
  const flue=b.get('red')
  flue.box(0x945c46,g,-1.653,peak+.082,tip,.538,1.596,.449)
  flue.box(0x974f38,g,-1.653,peak+.828,tip,.622,.128,.537)
  b.stone.box(0x97806c,g,-1.653,peak+.925,tip,.664,.091,.582)
  b.wood.box(0x312c29,g,-1.653,peak+.975,tip,.457,.011,.411)
  dress(g)('cask',-2.389,.023,.55,.68,1.167)
  dress(g)('waterPail',-1.6,.02,.43,.518)
  dress(g)('broom',2.352,.011,.462,-.211,.972,.331)
}

function carpentry(b:Work){
  for(const {g,name} of timber)dress(g)(name,0,.026,0)
  const g=truss
  const o=0x765034,buff=0x97663a,light=0xa77849
  const y=.774
  for(const u of [-2.471,-.989,1.318,2.597]){
    for(const s of [-1,1]){
      const n=s*.97
      for(const v of [-1,1])beam(b.wood,o,g.pos(u,.012,n+v*.345),g.pos(u,y-.055,n+v*.167),.104,.097)
      b.wood.box(o,g,u,.302,n,.123,.093,.615)
    }
    b.wood.box(o,g,u,y-.066,0,.126,.128,3.232)
  }
  for(const s of [-1,1]){
    const start=g.pos(s*3.085,y+.094,-1.37)
    beam(b.wood,buff,start,g.pos(0,y+.094,1.571),.17,.179)
    beam(b.wood,light,g.pos(s*2.016,y+.094,-1.36),g.pos(s*.82,y+.094,.694),.124,.126)
    b.wood.box(o,g,s*2.269,y+.019,1.303,.128,.039,.517)
    b.wood.box(light,g,s*2.269,y+.083,1.303,.083,.089,.323)
  }
  b.wood.box(0xa87243,g,0,y+.091,-1.469,6.248,.183,.182)
  b.wood.box(0x93643e,g,0,y+.112,.163,2.996,.149,.153)
  b.wood.box(light,g,0,y+.09,-.055,.159,.178,2.634)
  const place=dress(g)
  place('saw',-.577,y+.181,.144,-.061,.984)
  place('axe',1.117,y+.176,-1.461,.107)
  place('case',-2.002,.021,-.517,1.739)
  resident(g.point(-.197,-2.116),Math.atan2(g.dz,-g.dx)-.206,3,'browse')
}

function loads(){
  for(const [i,g] of barrows.entries()){
    const place=dress(g)
    place('barrow',0,.026,0)
    if(i){
      place('sack',.458,.736,.117,2.796,1.171)
      place('case',-.362,.739,-.111,.623)
      place('bundle',-.311,1.078,-.163,1.518,1.126)
      place('wicker',.255,.731,-.292,.312)
    }else{
      place('washTub',-.174,.741,-.024,-1.998)
      place('waterPail',.517,.738,.138,.42)
      place('pail',.588,.739,-.277,.521)
    }
  }
  marketCart([farmstead.x,farmstead.z],Math.atan2(farmstead.dz,farmstead.dx),1,'greens')
  marketCart([cooper.x,cooper.z],Math.atan2(cooper.dz,cooper.dx),2,'tubs')
}

export function store(parent:Group){
  const finish=new Work()
  cottage(finish)
  carpentry(finish)
  loads()
  finish.finish(parent,'Nicolai · opsynsmandens hus',pt(64,7),211)
}

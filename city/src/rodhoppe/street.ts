import {promenade} from '../company'
import {avenueWalk} from './road'
import type {Group} from 'three'
import {floor,iron,oak,pile,rail,Yard} from '../faelled/yard'
import {along,dist,random} from '../geometry'
import {legend,sides} from '../mason'
import {pitched} from '../pitched'
import {notice} from '../shop'
import {beam,ring} from '../timbers'
import {glass} from '../windows'
import {buildWing,type Exterior} from '../wing'
import {at,house,mare,plate,rows,stable,stalls,yard} from './site'

const pine=0x516150,cream=0xe6d6b3,tile=0x954d34,coal=0x393126

function stables(w:Yard){
  const front:Exterior={family:'straw',colour:0xb8a778,bays:5,door:[1,3],wood:0x793f2c,
    shutter:[2],rows:[[1.214,2.218]],sash:cream}
  w.raise(floor(stable),()=>buildWing(w,stalls,{front,back:{...front,door:[]},
    roof:{high:3.093,rise:2.331,tile:0x794334,hip:.088}},4373))
  const f=stable
  for(const s of sides){
    const x=4.324*s
    w.body.wood.box(oak,f,x,.933,.29,1.779,.123,.123)
    for(const i of sides){
      w.body.wood.box(oak,f,x+i*.773,.742,.29,.12,.87,.12)
      ring(w.trim.iron,iron,f,x+i*.428,.865,.397,.089,.012)
    }
  }
  pile(f,'pail',-4.156,.672,.492)
  pile(f,'tub',4.296,.945,-.2)
  rail(w,at(-9.24,21.13),at(-4.536,23.829),'boards')
  rail(w,at(-4.536,23.829),at(12.927,22.517),'boards')
  rail(w,at(12.927,22.517),at(12.93,9.731))
  pile(yard,'sack',-5.096,10.57,.548)
  pile(yard,'sack',-5.696,10.75,.271)
  pile(yard,'cask',-6.695,10.53,.129)
}

function address(w:Yard){
  const face:Exterior={family:'render',colour:0xd19c56,wood:pine,sash:cream,bays:12,
    cap:0xe9cea0,rows:[[.923,2.748]],door:[2,8],shutter:[0,1,7,9,10,11],surrounds:true}
  buildWing(w,house,{front:face,back:{...face,colour:0xd4b487,door:[2,9],shutter:[0,11],surrounds:false},
    end:{...face,bays:3,door:[],shutter:[]},otherEnd:{...face,bays:3,door:[],shutter:[]},
    entry:{spring:2.886,rise:.861,colour:pine},
    roof:{high:4.751,rise:3.571,tile,hip:.214,stacks:[.217,.62,.89],dormers:[3.658,12.28,23.031]}},7351)
  const f=along(house.p[0],house.p[1])
  legend(w.body,f,12.28,4.236,.106,1.679,.416,['Nº  73'])
  for(const [a,b] of [[0,9.844],[14.716,29.1]]){
    w.body.stone.box(cream,f,(a+b)*.5,3.519,.019,b-a,.141,.161)
    w.body.stone.box(0xcfb992,f,(a+b)*.5,3.429,.019,b-a,.057,.091)
  }
  rail(w,at(-14.59,2.503),at(-19.983,2.861),'boards')
  rail(w,at(-19.983,2.861),at(-20.061,15.123))
  rail(w,at(-20.061,15.123),at(-13.35,15.119),'boards')
}

// The old panorama ended beyond the first inns. Continue the street
// in both directions past No. 73, with light casements on the long runs.
function neighbours(w:Yard){
  const palette=[0xcead7c,0xcca27c,0xd7bc83,0xa76b52,0xcbb998,0xdbbc8f]
  for(const [i,{p}]of rows.entries()){
    const top=i%5===1||i%4===0
    const h=top?6.686:3.672+i%3*.269
    const f=along(p[0],p[1]),l=dist(p[0],p[1]),d=dist(p[1],p[2])
    const wall=palette[i%6],trim=i%3?cream:pine
    w.body.get('render').box(wall,f,l/2,h/2-.066,-d/2,l,h+.132,d)
    w.body.stone.box(0x88705d,f,l/2,.247,-d/2,l+.069,.56,d+.084)
    const stack=pitched(w.body,p,h,Math.min(4.102,d*.402),[tile,0x7d4835,0xa36751][i%3],i%4?.093:.46)
    for(const x of l>13?[.232,.778]:[.58])stack(x,0xc29b70,.818)
    for(let s=0;s<4;s++){
      const g=along(p[s],p[(s+1)%4]),q=g.pos,len=s%2?d:l,bays=Math.round(len/2.777)
      if(s%2&&i%3)continue
      w.body.wood.box(trim,g,len/2,h-.128,.057,len,.169,.217)
      for(let j=0;j<bays;j++){
        const x=len*(j+.5)/bays
        for(const y of top?[.946,3.805]:[.946]){
          if(j===1&&s%2===0&&y<1){
            w.body.wood.box(coal,g,x,1.351,.061,1.437,2.68,.112)
            for(const a of sides){
              w.body.wood.box(i%2?pine:0x684938,g,x+.337*a,1.358,.118,.63,2.527,.074)
              for(const k of [.822,2.076])w.trim.wood.box(0x473e31,g,x+.337*a,k,.152,.551,.062,.047)
            }
            continue
          }
          glass(w.body.panes,cream,5150+i*317+j,q(x-.539,y,.047),q(x-.539,y+1.764,.047),
            q(x+.539,y+1.764,.047),q(x+.539,y,.047),-1,true)
          for(const a of [-1,0,1]){
            w.trim.wood.box(trim,g,x+.551*a,y+.877,.062,.062,1.843,.094)
            w.trim.wood.box(trim,g,x,y+(a===0?1.113:a>0?1.759:.013),.061,1.164,.061,.092)
          }
          w.body.stone.box(cream,g,x,y,.048,1.237,.116,.243)
        }
      }
    }
  }
}

function horseRail(w:Yard){
  const f=plate
  beam(w.body.wood,oak,f.pos(0,-.071,0),f.pos(0,2.037,0),.216,.212,.019,f)
  for(const y of [.191,1.982])w.trim.iron.box(iron,f,0,y,0,.233,.071,.226)
  w.body.wood.post(0x776047,f.point(0,0),2.026,2.181,.144,.021,4)
  notice(w.body.group,'Vesterbro:73',w.body.wood,w.body.iron)
  ring(w.trim.iron,iron,f,0,.873,.143,.091,.012)
  w.trim.iron.box(iron,f,0,.956,.121,.054,.091,.087)
  rail(w,f.point(0,0),at(-5.864,-1.022))
  pile(yard,'sack',-5.018,-1.656,.783)
  pile(yard,'pail',-4.316,-1.531,.476)
  const rng=random(731)
  for(let i=0;i<196;i++){
    const x=rng()*6.447-1.304,n=rng()*2.236-1.188
    const y=floor(mare,x,n)+.014*rng()
    const a=6.28*rng(),l=.09+.175*rng()
    const p=mare.pos(x,y,n),q=mare.pos(x+l*Math.cos(a),y+.008,n+l*Math.sin(a))
    w.trim.get('chips').tri(i%3?0xb39555:0xd6c17e,p,q,mare.pos(x+.019,y+.014,n))
  }
}

export function street(parent:Group){
  const w=new Yard()
  stables(w)
  address(w)
  neighbours(w)
  horseRail(w)
  promenade(avenueWalk,452,[
    {at:11,clothes:[3,17]},{at:49,clothes:[12]},{at:88,clothes:[21,4]},
    {at:139,clothes:[11]},{at:166,clothes:[7,15],pause:[141,5.81]},
    {at:214,clothes:[2]},{at:267,clothes:[6,19]},{at:328,clothes:[5]},
    {at:367,clothes:[9,11]},{at:410,clothes:[14]},{at:467,clothes:[1,8]}
  ])
  w.finish(parent,'Vesterbro · Nr. 73',yard,556,196)
}

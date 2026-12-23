import {type Group} from 'three'
import {along,dist,random} from '../geometry'
import {Work,sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {greenSpan,wallEdge as head,landingEdge as foot,centreLine as line,moat} from './water'
import {front,pt} from './site'
import {bronzeLions} from './lions'
import {statue} from './crest'
import type {Castle} from './lead'

const iron=0x34362f,green=0x445642,ash=0xb4a58c
function deck({body,detail}:Castle){
  const [x,z,u,v,width]=greenSpan
  const f=along([x,z],[u,v]),p=f.pos
  const length=foot-head+1.087,h=.109,count=128,step=length/count
  const r=random(1739)
  for(let i=0;i<count;i++){
    const at=(i+.5)*step
    const c=r()>.331?0x8c7c63:r()>.4?0x776451:0x9a8b75
    beam(body.wood,c,p(at,h-.042,-width/2),p(at,h-.042,width/2),step-.005,.084,.004)
    for(const s of sides)detail.iron.post(iron,f.point(at,1.056*s),.104,.112,.014,.017,6)
  }
  for(const n of [-1.12,-.36,.36,1.12])beam(body.wood,0x493d32,p(0,-.116,n),p(length,-.116,n),.219,.31)
  for(let i=1;i<=4;i++){
    const a=length*.2*i
    for(const s of sides){
      const v=a+.122*s
      beam(body.wood,green,p(v,-.351,-1.472),p(v,-.351,1.472),.231,.192)
      const n=s*1.123
      body.stone.post(0x797065,f.point(a,n),-1.482,-.511,.314,.204,8)
      body.stone.post(ash,f.point(a,n),-.693,-.457,.267,.267,8)
      beam(body.wood,0x514132,p(a,-.799,n),p(a+s*1.123,-.218,n),.177,.172)
    }
  }
  for(const s of sides){
    const n=s*1.204
    for(let i=0;i<=12;i++){
      const x=length*i/12
      body.wood.box(green,f,x,.528,n,.088,1.296,.096)
      detail.iron.box(iron,f,x,1.168,n,.111,.032,.119)
      if(!i)continue
      const k=x-length/12
      for(const y of [.377,.849,1.027])rod(body.iron,iron,p(x,y,n),p(k,y,n),.022,7)
      for(let j=1;j<=6;j++){
        const d=x-(x-k)*j/7
        rod(detail.iron,iron,p(d,.327,n),p(d,1.054,n),.013)
      }
    }
    beam(body.wood,green,p(0,1.123,n),p(length,1.123,n),.109,.087)
  }
}

function edge({body}:Castle){
  const base=body.stone
  for(let i=0;i<moat.length;i++){
    const a=moat[i],b=moat[(i+1)%moat.length]
    const f=along(a,b),w=dist(a,b)
    if(i===moat.length-1){
      body.get('red').box(0xb28972,f,w/2,-.762,0,w+.862,1.57,.553)
      base.box(0x71624e,f,w/2,-1.24,0,w+.881,.375,.664)
    }else if(i===9){
      base.box(0x836d52,f,w/2,-.767,0,w+.961,1.619,.74)
    }else{
      const tier=Math.ceil(w/1.82)
      for(let j=0;j<tier;j++){
        const at=w*(j+.5)/tier
        base.box(0x766857,f,at,-.859,.074,w/tier+.116,1.476,.641)
        base.box(0xa19277,f,at,-.106,0,w/tier-.008,.257,.761)
        base.box(0x534e39,f,at,-1.151,.066,w/tier+.113,.137,.762)
      }
    }
  }
}

function portals(w:Castle){
  const {body,detail}=w
  const f=front(head,line,90),c=0xb49278
  for(const s of sides){
    const end=s>0?14.087:16.157
    const x=(end+1.441)*.5*s
    body.get('red').box(c,f,x,1.02,-.168,end-1.441,2.088,.533)
    for(const [h,y,n]of [[.193,.251,.627],[1.984,.131,.593],[2.127,.183,.684]]){
      body.stone.box(h>2?0x706657:0x9e8e75,f,x,h,-.168,end-1.421,y,n)
    }
    const a=s*1.697
    body.get('red').box(0xad806d,f,a,1.694,-.146,.971,3.407,.963)
    body.stone.box(ash,f,a,3.414,-.146,1.077,.187,1.135)
    body.iron.box(0x615448,f,a,3.538,-.146,1.136,.064,1.183)
    statue(w,f,a,3.567,-.146,1.233)
    // The leaves are folded along the walk to admit visitors.
    const gate=front(foot+.731,line,90)
    const b=1.207*s
    body.iron.box(iron,gate,b,.723,0,.101,1.26,.105)
    turnings(detail.iron,0x746442,gate,b,0,[[1.31,.074],[1.372,.033],[1.411,.071],[1.503,.028],[1.537,.012]],9)
    for(let i=0;i<11;i++){
      const t=i*.111
      const top=1.286-.176*t
      detail.iron.box(iron,gate,b,top*.5+.113,t,.029,top-.182,.023)
      if(i<10)rod(body.iron,iron,gate.pos(b,top,t),gate.pos(b,top-.0195,t+.111),.023)
    }
    for(const y of [.264,1.021])body.iron.box(iron,gate,b,y,.554,.044,.042,1.158)
    for(let k=1;k<=8;k++){
      const a=k*.157
      const l=.257+.601*(1.-Math.cos(a))
      rod(detail.iron,iron,gate.pos(1.238*s,.94,.037),gate.pos((1.194+l)*s,.777+.89*Math.cos(a),.037),.023)
    }
  }
}

export function greenBridge(parent:Group){
  const w={body:new Work(),detail:new Work(),relief:new Work()}
  deck(w)
  edge(w)
  portals(w)
  bronzeLions(w.body,w.detail)
  const anchor=pt((head+foot)*.5,line)
  w.body.finish(parent,'Grønne Bro',anchor,352)
  w.detail.finish(parent,'Kobberløverne',anchor,76)
}

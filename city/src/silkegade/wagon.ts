import type {V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {shoe,strake,wheel} from '../parkvej/rim'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {wagon as f} from './plan'

export const green=0x264f4a,oak=0x805031,iron=0x403a33,brass=0xc39858,cherry=0x843d29
export const seatX=.241,hang=1.336,drop=.285
const p=f.pos

function runningGear({body,trim}:YardWork){
  for(const s of sides){
    const x=s>0?1.044:-.968,r=s>0?.613:.476
    const ratio=r/shoe
    rod(body.iron,iron,p(x,r,-.867),p(x,r,.867),.045,9)
    body.wood.box(cherry,f,x,r+.063,0,.197,.134,1.321)
    body.wood.box(oak,f,x,(r+.859)*.5,0,.112,.669-r,.794)
    for(const z of sides){
      const xy=(u:number,v:number,t:number):V=>p(x+ratio*u,r+.004+ratio*v,z*(.738+ratio*t))
      wheel(body.wood,trim.iron,xy)
      for(const a of [0,Math.PI])strake(trim.iron,xy,a)
      rod(trim.iron,brass,xy(0,0,.125),xy(0,0,.153),.043,9)
      beam(body.wood,cherry,p(0,.554,z*.096),p(x,r+.041,z*.574),.072,.081)
    }
  }
  beam(body.wood,oak,p(-.992,.501,0),p(1.122,.657,0),.128,.134)
  body.iron.post(iron,f.point(-.968,0),.644,.699,.361,.361,21)
  body.wood.post(cherry,f.point(-.968,0),.693,.734,.381,.381,21)
  for(const s of sides)body.wood.box(green,f,0,.756,s*.331,2.833,.102,.107)
}

// The two shafts pivot on the front bolster and rest on the ground while
// the horse is out. Keep the two tips turned up, clear of the stones.
function shafts({body,trim}:YardWork){
  for(const s of sides){
    const q=(t:number)=>p(-.907-t*2.503,.07+.487*(1-t)**2+.057*Math.sin(t*5.822)+.207*t**12,s*(.528-.17*t+.046*t**5))
    for(let i=0;i<17;i++){
      const u=i/17,r=.091-.037*u
      beam(body.wood,i>14?0x66412c:0xa56c3b,q(u),q(u+1/17),r-.008,r,.016)
    }
    for(const t of [.011,.082,.625,.821,.931])rod(trim.iron,iron,q(t),q(t+.015),.052-t*.014,9)
    const nose=q(.948)
    rod(trim.iron,brass,nose,q(.96),.046,9)
  }
  beam(body.wood,oak,p(-1.431,.437,-.499),p(-1.431,.437,.499),.081,.059)
}

export function wagonBody(work:YardWork){
  const {body,trim}=work
  runningGear(work)
  shafts(work)
  for(let i=0;i<6;i++)body.wood.box(i%2?0xa16844:0x98603c,f,.034,.834,(i-2.5)*.146,2.716,.059,.144)
  for(const s of sides){
    const low=s*.431,high=s*.553
    for(let j=0;j<3;j++){
      const n=low+(high-low)*(j+.5)/3,y=.923+j*.152
      body.wood.box(j===1?0x35605a:green,f,.031,y,n,2.679,.148,.054)
    }
    for(const x of [-1.262,-.579,.644,1.321]){
      beam(body.wood,oak,p(x,.798,low),p(x,1.34,high),.068,.068)
      for(const h of [.914,1.228]){
        const v=low+s*(h-.798)*.227
        rod(trim.iron,iron,p(x,h,v),p(x,h,v+s*.051),.015,7)
      }
    }
    for(const y of [.949,1.242])trim.wood.box(0xd5ad69,f,.035,y,s*(.492+(y-.949)*.125),2.653,.009,.012)
    beam(body.wood,0xa06e43,p(-1.343,1.31,high),p(1.388,1.31,high),.073,.052,.009)
    body.wood.box(green,f,.031+s*1.315,1.078,0,.055,.449,.975)
    for(const x of [seatX-.189,seatX+.189]){
      beam(trim.iron,iron,p(x,1.169,s*.553),p(x,1.365,s*.594),.014,.042)
      beam(trim.iron,iron,p(x,1.361,s*.596),p(x,hang,s*.462),.036,.025)
      rod(trim.iron,brass,p(x,hang,s*.418),p(x,hang,s*.481),.023,8)
    }
    if(s<0)continue
    for(const x of [-.361,.038]){
      beam(body.iron,iron,p(x,.812,low),p(x,.509,s*.624),.029,.041,.004)
      beam(body.iron,iron,p(x,.509,s*.624),p(x,.504,s*.861),.029,.041,.004)
    }
    body.wood.box(oak,f,-.164,.544,s*.789,.529,.047,.212)
    for(let i=0;i<5;i++)trim.iron.box(iron,f,-.164,.569,s*(.706+i*.04),.493,.006,.008)
  }
  body.wood.box(0xad7040,f,-.994,1.35,0,.353,.054,1.137)
  for(const s of sides)trim.iron.box(iron,f,-.994,1.378,s*.501,.321,.009,.043)
}

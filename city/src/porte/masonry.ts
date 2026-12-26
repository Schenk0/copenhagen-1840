import type {Frame} from '../geometry'
import {along,dist} from '../geometry'
import {deck} from '../defence/topography'
import {vault} from '../gates/passage'
import {arch,archFace,bead,sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {archTop,pointed} from '../trinity/carving'
import type {YardWork} from '../wing'
import {back,front,type Gate,westGate} from './approaches'

export const shell=0xc4ad8b,weather=0x9d8c76,stone=0xb6a188,light=0xd7bd9b,iron=0x433c33
const tar=0x5d3527

// The two pairs of leaves are folded flat against the barrel vault.
// The eye follows the lines of the iron straps through the gloom.
function leaves({body,trim}:YardWork,g:Gate,f:Frame){
  const h=g.spring+.027
  for(const s of sides){
    const u=s*(g.opening-.136),n=-1.396
    const width=g.opening-.073
    body.wood.box(tar,f,u,h*.5,n,.095,h,width)
    for(let i=0;i<12;i++)
      trim.wood.box(i%3===0?0x774231:0x673328,f,u-.057*s,h*.5,n+width*(i/12-.458),
        .034,h-.051,width/12-.004)
    for(const y of [.23,h*.469,h-.261]){
      body.wood.box(0x653d2e,f,u-.09*s,y,n,.07,.174,width)
      trim.iron.box(iron,f,u-.127*s,y,n,.026,.087,width-.023)
      for(let j=0;j<7;j++){
        const station=n+width*(j-3)/7
        rod(trim.iron,0x64554a,f.pos(u-.141*s,y,station),f.pos(u-.166*s,y,station),.023)
      }
    }
    for(const v of sides)body.wood.box(tar,f,u-.082*s,h*.5,n+v*(width/2-.053),.073,h,.108)
    trim.iron.post(iron,f.point(u-.121*s,n+width*.414),.074,h-.069,.043)
  }
}

function abutment({body}:YardWork,g:Gate,s:number){
  const a=g.f.point(s*g.half,g.front),b=g.f.point(s*g.half,g.back)
  const f=s===1?along(b,a):along(a,b)
  const length=dist(a,b)
  wall(body.get('red'),0x9c745a,f,0,length,-.041,deck-.034)
  body.stone.box(weather,f,length/2,deck-.157,.007,length,.256,.215)
  // Low coping and iron fence at the edges of the upper walk.
  const cross=s===1?g.cross-g.back:g.front-g.cross
  for(const [l,r] of [[.5,cross-3.41],[cross+3.41,length-.5]]){
    const span=r-l
    body.stone.box(stone,f,(l+r)/2,deck+.102,-.065,span,.226,.345)
    for(const y of [.57,1.14])body.iron.box(iron,f,(l+r)/2,deck+y,-.135,span,.056,.059)
    const count=Math.ceil(span/1.82)
    for(let j=0;j<=count;j++)body.iron.box(iron,f,l+span*j/count,deck+.674,-.136,.056,1.034,.055)
  }
}

export function through(w:YardWork,g:Gate){
  const a=front(g),b=back(g)
  const {body,trim}=w,{half,opening,spring,rise}=g
  const depth=g.front-g.back,west=g===westGate
  vault(w,a,depth,.016,opening,spring,rise,west?9:10)
  const floor=body.get('graniteSetts')
  floor.quad(0x948978,a.pos(-opening,.014,0),a.pos(-opening,.014,-depth),
    a.pos(opening,.014,-depth),a.pos(opening,.014,0),opening*.681,depth*.34)
  for(const s of sides){
    abutment(w,g,s)
    const u=s*(opening-.38)
    body.stone.box(weather,a,u,.041,-depth/2,.287,.083,depth)
    trim.stone.box(0x7d695b,a,u,.086,-depth/2,.091,.012,depth)
  }
  body.stone.box(stone,a,0,deck-.128,-depth/2,2*half,.22,depth)
  floor.quad(0xb7a692,a.pos(-half,deck,0),a.pos(-half,deck,-depth),
    a.pos(half,deck,-depth),a.pos(half,deck,0),half*.65,depth*.33)
  for(const f of [a,b]){
    const plain=f===b
    const tone=plain&&!west?0xc57944:plain?0xad9479:shell
    const stonework=plain&&west?body.get('straw'):body.get('render')
    const loop=pointed(f,0,spring,opening,rise)
    const arc=archFace(f,0,spring,opening,rise)
    archTop(stonework,tone,loop,0,deck,29)
    for(const s of sides){
      const x=(opening+half)*.5*s
      wall(stonework,tone,f,x-(half-opening)/2,x+(half-opening)/2,-.038,deck)
      body.stone.box(weather,f,x,.324,.033,half-opening,.689,.143)
      if(!plain&&west)continue
      body.stone.box(stone,f,s*(opening+.111),spring*.5,.076,.222,spring,.165)
      body.stone.box(light,f,s*(opening+.113),spring-.106,.113,.356,.173,.322)
      trim.stone.box(weather,f,s*(opening+.113),spring-.229,.108,.294,.083,.237)
    }
    if(plain||!west){
      arch(body.stone,stone,arc,.002,.221,-.018,.154,17)
      bead(trim.stone,light,arc,.052,.152,.04)
      bead(trim.stone,light,arc,.181,.147,.036)
    }
    leaves(w,g,f)
    if(plain){
      const bracket=f.pos(0,deck-.237,1.38)
      rod(body.iron,iron,f.pos(0,deck-.237,.02),bracket,.046)
      rod(trim.iron,iron,f.pos(0,deck+.24,0),bracket,.029)
      dress(f)('lantern',0,3.994,1.361,.788,1.37)
      rod(trim.iron,iron,bracket,f.pos(0,4.413,1.38),.017)
    }
  }
}

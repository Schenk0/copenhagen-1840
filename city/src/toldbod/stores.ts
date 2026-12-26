import {random,type Frame} from '../geometry'
import {iron,shadow} from '../holmen/stonework'
import {ash,clay,mansard,plank,tar} from '../holmen/yard/exterior'
import {face,type House} from '../holmen/yard/plan'
import {cornice,sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pierced,recess} from '../palace/masonry'
import {dormer} from '../pitched'
import {beam,ring} from '../timbers'
import {glass,warehouse} from '../windows'
import type {YardWork} from '../wing'
import {blue,red,tower,yellow} from './site'

const buff=0xccb794,oak=0x6a4830,hemp=0x907756

function tackle({body,trim}:YardWork,f:Frame,x:number,top:number,load:boolean){
  const p=f.pos
  body.wood.box(tar,f,x,top-.533,.99,.274,.251,2.38)
  beam(body.wood,oak,p(x,top-1.383,.05),p(x,top-.56,1.43),.173,.184)
  for(const s of sides)trim.iron.box(iron,f,x,top-.533,1.851+s*.111,.294,.31,.069)
  rod(body.wood,hemp,p(x,top-.633,1.867),p(x,top-1.251,1.91),.05)
  body.wood.box(oak,f,x,top-1.043,1.915,.227,.345,.251)
  const h=load?3.9:top-2.128
  for(const s of sides)rod(body.wood,hemp,p(x+s*.07,top-1.135,1.922),p(x+s*.07,h,1.922),.025)
  ring(trim.iron,iron,f,x,h,1.922,.097,.022)
  if(!load)return
  for(const s of sides){
    rod(body.wood,hemp,p(x,h,1.922),p(x+.473*s,h-1.011,1.922),.024)
    ring(trim.wood,hemp,f,x+.471*s,h-1.15,1.922,.342,.032)
  }
  rod(body.wood,tar,p(x-.67,h-1.15,1.922),p(x+.67,h-1.15,1.922),.047)
  dress(f)('cask',x+.453,h-1.149,1.922,0,1.043,0,Math.PI*.5)
}

// Five working faces share the same structural logic. Every loading
// stack has a fall from the eaves and deep timber shutters on two leaves.
export function storehouse(work:YardWork,h:House){
  const {body,trim}=work
  const west=h===red,front=h===tower
  const amber=h===yellow,slate=h===blue
  const count=west?15:front?5:amber?21:slate?15:13
  const floors=front?7:amber?4:5
  const levels=west||front?3.429:amber?3.01:slate?3.13:2.875
  const eave=levels*floors+.25
  const paint=west||front?0xb57254:amber?0xd4ae71:slate?0xad785e:0xd9bf92
  const shutter=slate?0x314654:west||front?0x4c3a2f:amber?0x5c4936:0x624f36
  const tile=slate?0x514f4d:west?0x8c4334:clay
  const brick=body.get(west||front||slate?'red':'straw')
  for(let i=0;i<4;i++){
    if(front&&i===0)continue
    const {w,f}=face(h,i)
    const rng=random(Math.round(f.x*13.4))
    const n=i%2?Math.floor(w/3.15):count
    const hoists=i%2?[]:front?[2]:amber?[2,10,18]:[2,count-3]
    const holes=[]
    for(let j=0;j<n;j++){
      const x=w*(j+.5)/n
      if(west&&i===2&&x>15.22&&x<31.78)continue
      const lift=hoists.includes(j)
      if(lift)tackle(work,f,x,eave,i===2&&j===2&&h!==tower)
      for(let k=0;k<floors;k++){
        if(lift&&k===floors-1)continue
        const large=front&&k===5
        const open=lift&&k===0&&rng()<.34
        const y=k*levels+(lift?.144:large?.531:.873)
        const height=lift?levels-.529:large?2.176:1.291
        const width=lift?2.063:large?1.38:1.041
        const v={x,y,w:width,h:height}
        holes.push(v)
        const left=x-width*.5,right=x+width*.5
        const top=y+height,depth=open?1.133:.284
        recess(body.stone,f,v,shadow,depth)
        body.stone.box(ash,f,x,y-.057,.012,width+.186,.136,.303)
        if(lift){
          if(open){
            wall(body.wood,0x211c16,f,left,right,y,top,-depth)
            dress(f)('cask',x+.37,y,-.55)
            dress(f)('case',x-.39,y,-.41,.054)
            for(const s of sides)body.wood.box(shutter,f,x+s*1.534,y+height*.5,.087,.96,height,.177)
          }else if(!k)plank(work,f,{...v,tone:shutter},-.128)
          else{
            body.wood.box(shutter,f,x,y+height*.5,-.106,width,height,.264)
            for(const t of [.18,.82])trim.iron.box(iron,f,x,y+t*height,.028,width,.077,.037)
            trim.wood.box(tar,f,x,y+height*.5,.047,.084,height,.067)
          }
          body.stone.box(buff,f,x,top+.129,.04,width+.388,.233,.251)
        }else if(!large&&rng()<.426){
          body.wood.box(shutter,f,x,y+height*.5,-.079,width,height,.11)
          for(const t of [.169,.831])trim.iron.box(iron,f,x,y+t*height,-.021,width*.819,.051,.041)
        }else{
          const z=-depth+.005
          glass(body.panes,shutter,j+k*17,f.pos(left,y,z),f.pos(left,top,z),f.pos(right,top,z),f.pos(right,y,z),warehouse,true)
          if(!large&&rng()<.42){
            const side=j%2?1:-1
            body.wood.box(shutter,f,x+side*width,y+height*.5,.073,width-.05,height,.093)
            for(const t of [.169,.831])trim.wood.box(tar,f,x+side*width,y+t*height,.114,width-.11,.083,.061)
          }
        }
      }
    }
    pierced(brick,f,w,paint,eave,holes)
    body.stone.box(0x877666,f,w*.5,.211,.009,w,.46,.197)
    for(const x of [.356,w-.356]){
      for(let j=0;j<eave-.33;j+=.568)body.stone.box(buff,f,x,j+.278,.022,j%1.136>.1?.77:.92,.539,.186)
    }
    cornice(body,f,w,eave-.066,buff)
    if(front){
      body.stone.box(buff,f,w*.5,eave+.576,0,w+.226,.169,.299)
      for(let j=0;j<2*n;j++)body.stone.box(buff,f,w*j/(2*n),eave+.21,.039,.127,.676,.202)
    }else{
      for(let j=2;j<n-1;j+=3)dormer(body,f,w*(j+.5)/n,eave+.66,-.156,j,true,tile)
    }
  }
  if(front)body.wood.box(tar,h.f,h.w*.5,eave-.084,-h.depth*.5,h.w,.286,h.depth)
  else mansard(work,h,eave,3.54,8.514,tile,1.994)
}

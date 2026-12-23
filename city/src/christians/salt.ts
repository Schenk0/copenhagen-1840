import {type Group} from 'three'
import {barrow} from '../carts'
import {resident} from '../crowd'
import {type Frame,random} from '../geometry'
import {Chapel,pier} from '../latin/craft'
import {cornice,shifted,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pitched} from '../pitched'
import {stand} from '../placement'
import {beam} from '../timbers'
import {runoff} from '../traffic'
import {granite,lead as ash} from './lights'
import {longStore} from './saltPlan'
import {axis,pt,side} from './site'
import {boards,cargoWindow,doorHead,pulley} from './stores'

const {x0,x1,n0,n1}=longStore
const width=n1-n0,len=x1-x0,middle=(n0+n1)*.5
const eaves=4.267,tile=0x824b36,ochre=0xc4b18a,pine=0x6a4832,tar=0x4c3b2b,red=0x794133

function stack(w:Chapel,f:Frame){
  const {body,trim}=w
  const put=dress(f)
  body.wood.box(0x392c1f,f,0,1.993,-4.821,9.382,4.211,.314)
  body.wood.box(0x523e2d,f,0,3.713,-2.263,9.436,.132,4.381)
  for(const s of sides){
    body.wood.box(0x453222,f,s*3.149,1.981,-2.32,.219,4.133,4.726)
    body.wood.box(tar,f,s*1.531,1.737,-2.847,.169,3.415,.189)
    trim.wood.box(tar,f,0,3.399,-2.847,6.439,.236,.19)
    beam(trim.wood,tar,f.pos(s*1.53,2.573,-2.846),f.pos(s*.82,3.364,-2.846),.123,.133)
    for(let i=0;i<4;i++){
      const n=-3.724+i*.823
      put(i===0?'sack':'cask',s*.963,.301,n,.087+.991*i,1.053)
      if(i<3)put('sack',s*1.285,.301,n+.357,i,1.133)
    }
  }
  for(let i=0;i<6;i++)put('case',(i%2-.5)*.711,.301+.351*Math.floor(i/2),-4.063,i*.042)
}

function shutterBay(w:Chapel,f:Frame,x:number,r:number,tone:number,open=false){
  const leaf=r-.071
  for(const s of sides){
    const u=x+s*(open?r+leaf*.5:leaf*.5)
    boards(w,f,u,open?.092:-.117,.283,leaf*.497,2.606,tone,open?-s:s)
    w.body.stone.box(granite,f,x+s*(r+.196),.224,.043,.322,.448,.238)
  }
  w.body.stone.box(granite,f,x,.138,.074,2*r+.297,.278,.638)
}

function front(w:Chapel,f:Frame,len:number,garden:boolean,short=false){
  const {body,trim}=w,brick=body.get('straw')
  const count=short?4:32,step=len/count,rng=random(garden?1794:365)
  const fill=(a:number,b:number,y=.334,h=eaves)=>pier(brick,ochre,f,a,b,y,h,-.153,.306)
  let a=0
  for(let i=0;i<count;i++){
    const gate=!garden&&(short?i===1:[5,16,26].includes(i))
    const x=(i+.5)*step+(short&&i===1?step*.494:0)
    if(short&&i===2)continue
    const r=gate?1.244:short?.613:.479
    const b=x-r,low=.944,h=1.746
    fill(a,b)
    pier(body.stone,granite,f,a,b,0,.387,-.164,.448)
    if(gate){
      doorHead(w,f,x,r,2.992,eaves,ochre)
      const open=!short&&i===5
      shutterBay(w,f,x,r,red,open)
      if(open){
        const g=shifted(f,x,0)
        stack(w,g)
        pulley(w,g,0,3.873,1.332,2.245)
        const set=stand(g)
        set('sack',1.936,1.016,.031,1.12)
        set('cask',2.749,1.347,.191,.987)
        set('case',-2.161,.873,.027)
        set('case',-2.159,1.321,.037)
        dress(g)('case',-2.191,.352,1.164,.186)
        dress(g)('bundle',-2.228,.704,1.171,.241,1.021)
      }
    }else{
      pier(body.stone,granite,f,b,x+r,0,.387,-.164,.448)
      fill(b,x+r,.334,low)
      fill(b,x+r,low+h)
      const closed=garden?rng()<.701:rng()<.32
      cargoWindow(w,f,x,low,r,h,251+i,rng()<.632?red:pine,false,!closed)
      if(!closed&&!garden&&!short&&i!==4&&i!==6){
        const s=i%2?1:-1
        boards(w,f,x+s*(r*2+.036),.104,low,r,h,red,-s)
      }
      if(i%2!==0){
        trim.iron.box(ash,f,x+r+.839,3.59,.042,.044,.476,.053)
        rod(trim.iron,ash,f.pos(x+r+.7,3.66,.047),f.pos(x+r+1.009,3.508,.047),.02)
      }
    }
    a=x+r
  }
  fill(a,len)
  pier(body.stone,granite,f,a,len,0,.387,-.164,.448)
  cornice(body,f,len,eaves,ochre)
  for(let j=0;j<=count;j++)if(j%4===0){
    const x=j===0?.178:j===count?len-.178:j*step
    brick.box(0xb69b75,f,x,2.159,.062,.386,3.589,.158)
    trim.stone.box(0xb6a788,f,x,3.89,.097,.509,.139,.219)
    body.stone.box(granite,f,x,.251,.051,.511,.5,.299)
  }
}

// Haas shows a single, low storey of close-set openings behind the church.
// The lane on the other side led from Lille Kongensgade towards the water.
export function longWarehouse(group:Group){
  const w=new Chapel()
  pitched(w.body,[pt(x0,n1),pt(x1,n1),pt(x1,n0),pt(x0,n0)],eaves,4.571,tile,.49)
  front(w,side(x0,n1,1,0),len,true)
  front(w,side(x1,n0,-1,0),len,false)
  front(w,side(x1,n1,0,-1),width,false,true)
  front(w,side(x0,n0,0,1),width,false,true)
  w.body.wood.box(tar,axis,(x0+x1)*.5,.137,middle,len-.257,.322,width-.206)
  barrow(pt(46.662,-33.925),Math.atan2(axis.dz,axis.dx)+.115,'cargo')
  const buyer=pt(50.358,-34.019),seller=pt(51.42,-33.68)
  resident(buyer,Math.atan2(seller[0]-buyer[0],seller[1]-buyer[1])+.026,4,'watch')
  resident(seller,Math.atan2(buyer[0]-seller[0],buyer[1]-seller[1])-.183,3,'talk')
  runoff([pt(68.064,-32.199),pt(66.815,-32.498),pt(62.534,-33.013),pt(56.622,-32.703)])
  const centre=pt((x0+x1)*.5,middle)
  w.body.finish(group,'Det lange Pakhus',centre,276)
  w.trim.finish(group,'Saltværkets magasin · luger',centre,136)
  w.fine.finish(group,'Saltværkets magasin · jern',centre,89)
}

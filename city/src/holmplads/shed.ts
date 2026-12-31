import {hull} from '../gammelholm/boatyard'
import {type Frame,random} from '../geometry'
import {line,iron,oak,pine,tar,hemp} from '../fladen/kit'
import {plank} from '../holmen/yard/exterior'
import {type House} from '../holmen/yard/plan'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at,fod} from '../orlog/site'
import {casement,recess} from '../palace/masonry'
import {pitched} from '../pitched'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {bay,landing,passage,pitch} from './site'

const eave=10*fod,rise=3.884,half=pitch*.5
const brow=0x5c3626,brick=0x9a4e32,ochre=0xc58a4c
const open=(i:number)=>Math.abs(i-passage)<=1||Math.abs(i-landing)<=1

// Seaward double gates take up the width of a boat. Bauer records
// seventeen doors and one window on the land side, in masonry and timber.
function doors(work:YardWork,f:Frame,sea:boolean){
  const {body,trim}=work
  const r=random(sea?1754:1769)
  for(let i=0;i<18;i++){
    const x=bay(i)
    const index=sea?i:17-i
    const gate=sea||open(index)
    const width=gate?pitch-.232:1.518
    const high=gate?eave-.313:2.332
    const window=!sea&&i===0
    if(!gate){
      const infill=body.get('red')
      for(const s of sides){
        const u=x+s*(pitch+width)*.25
        infill.box(brick,f,u,eave/2,-.088,(pitch-width)/2,eave,.19)
        body.wood.box(tar,f,x+s*(width+.127)/2,high/2,0,.127,high,.209)
      }
      infill.box(brick,f,x,(high+eave)/2,-.088,width,eave-high,.19)
      body.wood.box(tar,f,x,high+.035,.027,pitch,.168,.192)
      if(window){
        infill.box(brick,f,x,.499,-.088,width,.998,.19)
        casement(work,f,{x,y:.998,w:width,h:high-.998},1760,'attic',0xbbb194)
      }
    }
    if(!window&&!open(index)){
      const tone=[0x72422e,0x6a4836,0x70422b,0x82533a,0x764531][Math.floor(r()*5)]
      const o={x,y:.035,w:width,h:high-.035,tone}
      if(!sea)recess(body.stone,f,o,0x604735,.151)
      plank(work,f,o,sea?.038:-.084)
    }
    for(const s of sides){
      const post=x+s*half
      if(s>0||i===0){
        body.wood.box(tar,f,post,eave*.5,0,.235,eave,.254)
        body.stone.box(0x847465,f,post,.151,.014,.327,.352,.343)
      }
      if(!open(index))continue
      beam(body.wood,oak,f.pos(post,eave-.944,.025),f.pos(post-.749*s,eave-.182,.025),.131,.129)
      if(index!==passage&&index!==landing)continue
      const g=at(f,post-.164*s,-.033,Math.PI*.5)
      const dir=sea?1:-1
      body.wood.box(brow,g,width/4,high/2,0,width/2,high,.086)
      for(const y of [.413,high-.412])trim.iron.box(iron,g,.636,y,.062*s*dir,1.284,.093,.051)
    }
  }
  for(const [h,c] of [[eave-.224,tar],[eave-.045,brow]])body.wood.box(c,f,9*pitch,h,.032,pitch*18+.219,.199,.348)
}

export function launchHouse(w:YardWork,h:House){
  const {body}=w,{f,depth:d,w:length}=h
  pitched(body,h.p,eave,rise,0x833e28,.287)
  doors(w,f,true)
  const back=at(f,length,-d,Math.PI)
  for(const x of [0,length]){
    const face=at(f,x,0,Math.PI*.5)
    body.get('red').box(brick,face,d/2,eave*.5,0,d,eave,.148)
    for(let i=0;i<=7;i++)body.wood.box(tar,face,d*i/7,eave*.5,0,.189,eave,.252)
    for(const y of [.26,1.856,eave-.131])body.wood.box(0x493729,face,d/2,y,0,d,.173,.284)
    for(const s of sides)beam(body.wood,oak,face.pos(d*.5,.249,0),face.pos(d*(.5+s*.478),eave-.165,0),.166,.218)
  }
  // Numbering reverses at the rear so the two openings align.
  doors(w,back,false)
  for(const i of [landing,passage])aisle(w,h,i)
}

function aisle({body,trim}:YardWork,h:House,index:number){
  const {f,depth:d}=h,p=f.pos,x=bay(index)
  for(const s of sides){
    const n=s>0?0:-d
    if(index!==landing||s>0)body.wood.box(tar,f,x+1.5*pitch*s,eave/2,-d*.5,.188,eave,d)
    body.wood.quad(0x443425,p(x-1.5*pitch,eave,n),p(x+1.5*pitch,eave,n),
      p(x+1.5*pitch,eave+rise-.163,-d*.5),p(x-1.5*pitch,eave+rise-.163,-d*.5),4.8,3.37)
  }
  const deck=body.get('floorboards')
  deck.box(0x73563c,f,x,-.036,-d/2,3*pitch,.116,d)
  for(let i=-1;i<=1;i++){
    const u=x+pitch*i
    for(const s of sides){
      const post=u+s*half
      if(s===1||i===-1){
        body.wood.box(oak,f,post,eave-.193,-d/2,.247,.257,d)
        for(const k of sides){
          const n=k>0?-.041:-d+.041
          beam(body.wood,pine,p(post,eave,n),p(post,eave+rise-.176,-d/2),.192,.214)
          beam(trim.wood,oak,p(post,eave-1.222,n),p(post,eave-.251,n-1.071*k),.158,.156)
          body.wood.box(oak,f,post,eave/2,-d/2+k*2.311,.189,eave,.186)
        }
        body.wood.box(tar,f,post,eave+rise/2-.186,-d/2,.197,rise,.18)
      }
      if(i){
        body.wood.box(oak,f,u+s*.713,.132,-d*.5,.184,.236,d-.149)
        rod(trim.iron,iron,p(u+s*.713,.241,-d+.211),p(u+s*.713,.241,-.074),.036)
      }
    }
    if(i){
      const axis=at(f,u,-d*.5,Math.PI/2)
      hull({body:trim,trim},{f:axis,x:0,n:0,l:10.472,b:2.387,framed:false})
      line(trim.wood,hemp,p(u,1.987,-11.453),p(u+1.215*i,2.615,-d),.021,.17)
      dress(f)('hawser',u,1.376,-5.483,.271,.967)
      for(const j of [-1,0,1]){
        const v=u+.492*i+.126*j
        rod(trim.wood,ochre,p(v,1.421,-10.312),p(v,1.437,-2.776),.036,7)
        trim.wood.box(pine,f,v,1.438,-2.919,.108,.042,.876)
      }
    }else if(index===passage){
      for(const s of sides)body.wood.box(tar,f,x+s*(half-.27),.602,-.613,.122,1.195,.132)
      body.wood.box(0x785840,f,x,1.08,-.613,pitch-.182,.097,.129)
      line(trim.wood,hemp,p(x-half+.27,.782,-.601),p(x+half-.27,.782,-.61),.021,.181)
    }
  }
}

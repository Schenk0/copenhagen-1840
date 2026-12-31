import {hull} from '../gammelholm/boatyard'
import {type Frame,random} from '../geometry'
import {line,iron,oak,pine,tar,hemp} from '../fladen/kit'
import {type House} from '../holmen/yard/plan'
import {sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {pitched} from '../pitched'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {bay,passage,pitch} from './site'

const eave=3.928,rise=3.564,half=pitch*.5
const brow=0x5c3626,brick=0x9a4e32,ochre=0xc58a4c
const open=(i:number)=>Math.abs(i-passage)<=1

// The doors facing Trangraven take up the full width of a boat.
// Ashore, only the working bays stand open to the morning light.
function doors({body,trim}:YardWork,f:Frame,sea:boolean){
  const r=random(sea?1754:1769)
  for(let i=0;i<18;i++){
    const x=bay(i)
    for(const s of sides){
      const post=x+s*half
      if(s>0||i===0){
        body.wood.box(tar,f,post,eave*.5,0,.235,eave,.254)
        body.stone.box(0x847465,f,post,.151,.014,.327,.352,.343)
      }
      if(open(sea?i:17-i)){
        beam(body.wood,oak,f.pos(post,2.844,.025),f.pos(post-.784*s,eave-.192,.025),.131,.129)
        if((sea?i:17-i)!==passage)continue
        const g=at(f,post-.164*s,-.033,Math.PI*.5)
        const dir=sea?1:-1
        body.wood.box(brow,g,.694,1.596,0,1.412,3.124,.086)
        for(const y of [.413,2.71])trim.iron.box(iron,g,.636,y,.062*s*dir,1.284,.093,.051)
        continue
      }
      const col=[0x72422e,0x6a4836,0x70422b,0x82533a,0x764531][Math.floor(r()*5)]
      body.wood.box(col,f,x+s*half*.5,1.894,-.038,half-.015,3.779,.121)
      const width=(half-.131)/6
      for(let j=0;j<6;j++){
        const u=x+s*((j+.5)*width+.014)
        wall(trim.wood,j%3?col:0x7d5039,f,u-width*.483,u+width*.483,.106,3.637,.036+.017*r())
      }
      if(sea||i%4===2){
        for(const h of [.426,2.85]){
          trim.iron.box(iron,f,x+s*.953,h,.088,.972,.103,.057)
          trim.iron.box(0x392c26,f,x+s*1.382,h,.119,.133,.212,.064)
        }
        trim.wood.box(tar,f,x+.046*s,1.886,.059,.067,3.563,.101)
      }else if(s<0){
        body.wood.box(0x46362a,f,x,.568,.091,pitch,.121,.137)
        trim.wood.box(0x312c22,f,x,2.628,.068,.937,.562,.078)
        for(const j of [-2,-1,0,1,2])trim.wood.box(oak,f,x+j*.186,2.628,.138,.059,.611,.063)
        trim.wood.box(tar,f,x,2.317,.136,1.087,.093,.211)
      }
    }
  }
  for(const [h,c] of [[3.65,tar],[3.893,brow]])body.wood.box(c,f,9*pitch,h,.032,pitch*18+.219,.224,.348)
}

export function launchHouse(w:YardWork,h:House){
  const {body,trim}=w,{f,depth:d,w:length}=h,p=f.pos
  pitched(body,h.p,eave,rise,0x833e28,.287)
  doors(w,f,true)
  const back=at(f,length,-d,Math.PI)
  for(const x of [0,length]){
    const face=at(f,x,0,Math.PI*.5)
    body.wood.box(brow,face,d/2,eave*.5,0,d,eave,.148)
    for(let i=0;i<=7;i++)body.wood.box(tar,face,d*i/7,eave*.5,0,.189,eave,.252)
    for(const y of [.26,2.289,3.799])body.wood.box(0x493729,face,d/2,y,0,d,.173,.284)
    for(const s of sides)beam(body.wood,oak,face.pos(d*.5,.249,0),face.pos(d*(.5+s*.478),3.765,0),.166,.218)
  }
  // Numbering reverses at the rear so the two openings align.
  doors(w,back,false)
  for(const s of sides){
    const n=s>0?0:-d
    body.wood.box(tar,f,bay(passage)+1.5*pitch*s,eave/2,-d*.5,.188,eave,d)
    body.wood.quad(0x443425,p(bay(passage)-1.5*pitch,eave,n),p(bay(passage)+1.5*pitch,eave,n),
      p(bay(passage)+1.5*pitch,eave+rise-.163,-d*.5),p(bay(passage)-1.5*pitch,eave+rise-.163,-d*.5),4.8,3.37)
  }
  const deck=body.get('floorboards')
  const x=bay(passage)
  deck.box(0x73563c,f,x,-.036,-d/2,3*pitch,.116,d)
  for(let i=-1;i<=1;i++){
    const u=x+pitch*i
    for(const s of sides){
      const post=u+s*half
      if(s===1||i===-1){
        body.wood.box(oak,f,post,3.618,-d/2,.247,.257,d)
        for(const k of sides){
          const n=k>0?-.041:-d+.041
          beam(body.wood,pine,p(post,eave,n),p(post,eave+rise-.176,-d/2),.192,.214)
          beam(trim.wood,oak,p(post,2.401,n),p(post,3.518,n-1.071*k),.158,.156)
          body.wood.box(oak,f,post,1.864,-d/2+k*2.311,.189,3.74,.186)
        }
        body.wood.box(tar,f,post,5.48,-d/2,.197,3.774,.18)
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
    }else{
      for(const s of sides)body.wood.box(tar,f,x+s*1.293,.602,-.613,.122,1.195,.132)
      body.wood.box(0x785840,f,x,1.08,-.613,pitch-.182,.097,.129)
      line(trim.wood,hemp,p(x-1.307,.782,-.601),p(x+1.307,.782,-.61),.021,.181)
    }
  }
}

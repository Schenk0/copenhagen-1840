import {type Frame} from '../geometry'
import {rod} from '../moulding'
import {anchor} from '../holmen/yard/forge'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {Textiles} from '../nyhavn/lodging/textiles'
import {beam,ring} from '../timbers'
import {overheadGate} from '../world'
import type {YardWork} from '../wing'
import {anchors,anvil,awning,bars,barrels,box,hurdles,irons,signs,span,width} from './layout'
import {contact,iron,oak,pine,tar} from './timber'

export function metalwork(w:YardWork){
  const {body,trim}=w
  const b=body.wood
  for(const {f,w:length} of hurdles){
    const count=Math.ceil(length/.219)
    for(let i=0;i<count;i++){
      const high=1.784+.083*Math.sin(i*12.761)
      b.box(i%3?0x705543:0x73513a,f,(i+.5)*length/count,high*.5,0,length/count-.017,high,.091)
    }
    for(const y of [.387,1.296])b.box(tar,f,length*.5,y,.074,length,.123,.119)
    const posts=Math.ceil(length/2.184)
    for(let i=0;i<=posts;i++)b.box(0x573f2e,f,length*i/posts,.92,.032,.196,1.976,.219)
    contact(f,length*.5,0,length,.842)
  }
  for(const x of anchors){
    anchor(w,irons,x,0)
    contact(irons,x,0,2.411,1.711)
  }
  // Square stock supported clear of the damp earth.
  for(const x of [1.01,5.683,10.474]){
    b.box(oak,bars,x,.188,0,.473,.411,2.179)
    for(const s of signs)b.box(tar,bars,x,.826,s*.969,.162,1.744,.176)
  }
  for(let i=0;i<6;i++)for(let j=0;j<10;j++)
    body.iron.box(i%2?0x544736:iron,bars,5.717+.172*Math.sin(j*1.488),.484+.17*i,(j-4.5)*.167,
      10.926-.237*Math.sin(i*1.855),.149,.152)
  contact(bars,5.693,0,11.377,2.609)
  const f=anvil,block=f.point(0,0)
  b.post(0x734e33,block,0,.553,.291,.253,11)
  for(const y of [.097,.414])trim.iron.post(iron,block,y,y+.061,.304-y*.071,.304-y*.071,11)
  body.iron.box(iron,f,0,.569,0,.39,.093,.454)
  body.iron.box(0x463c32,f,0,.674,0,.153,.211,.297)
  body.iron.box(0x645648,f,0,.762,0,.221,.106,.481)
  rod(trim.iron,iron,f.pos(0,.761,.238),f.pos(0,.761,.423),.044)
  onDuty(f.point(.651,0),block,1,'forge')
  contact(f,0,0,.728,.927)
}

function tub(w:YardWork,f:Frame,x:number,v:number,h:number,unfinished:boolean){
  const b=w.body.wood,n=30
  const r=h*.398
  const p=(j:number,t:number)=>{
    const a=2*Math.PI*j/n
    const radius=r*(.866+.141*Math.sin(t*Math.PI)+.146*t*t*Number(unfinished))
    return f.pos(x+radius*Math.cos(a),t*h+.135,v+radius*Math.sin(a))
  }
  for(let i=0;i<(unfinished?n-5:n);i++){
    const length=unfinished?.947+.09*Math.sin(i*.892):1
    for(let k=0;k<6;k++){
      const a=length*k/6,z=length*(k+1)/6
      b.quad([0xb38852,0xa36d41,0x96693d,0xbf934e][i%4],p(i,a),p(i,z),p(i+.962,z),p(i+.962,a))
    }
    if(!unfinished)b.tri(0x8c5c39,f.pos(x,h+.135,v),p(i,1),p(i+1,1))
  }
  for(const t of unfinished?[.064,.193,.431]:[.056,.197,.476,.794,.949]){
    const radius=r*(.879+.142*Math.sin(t*Math.PI)+.146*t*t*Number(unfinished))
    w.body.iron.post(iron,f.point(x,v),h*t+.086,h*t+.181,radius,radius,24)
  }
  for(const s of signs)b.box(tar,f,x+s*r*.57,.074,v,.22,.154,r*2.351)
  contact(f,x,v,r*2.33,r*2.33)
}

export function cooperage(w:YardWork){
  const {body,trim}=w
  const f=awning,p=f.pos,b=body.wood
  const cloth=new Textiles()
  const eaves=3.92,rise=1.563
  for(const s of signs){
    const edge=s*span
    b.box(tar,f,width/2,eaves,edge,width+.719,.223,.181)
    for(let j=0;j<6;j++){
      const u=j*width/5
      b.box(0x715235,f,u,eaves/2,edge,.24,eaves+.31,.241)
      b.box(oak,f,u,.268,edge,.331,.546,.349)
      beam(b,tar,p(u,eaves-.722,edge),p(u,eaves-.171,edge*.655),.128,.134)
      beam(b,pine,p(u,eaves,edge*1.076),p(u,eaves+rise,0),.146,.146)
      if(s>0)b.box(oak,f,u,eaves-.109,0,.191,.242,2*span+.3)
      if(j===5)continue
      cloth.patch(j%3?0xd4bb92:0xe6d5aa,16,7,[5.01,4.29],(a,v)=>
        p(u+width*a/5,eaves+rise*(1-v)+.116-.297*Math.sin(a*Math.PI)+.027*Math.sin(30*a),edge*v*1.108),0,.473)
      cloth.patch(j%3?0xba9d76:0xc2b190,16,3,[4.984,.232],(a,v)=>
        p(u+width*a/5,eaves+.116-v*.299-.297*Math.sin(a*Math.PI)+.027*Math.sin(30*a),edge*1.108),0,1.141)
    }
  }
  b.box(oak,f,width/2,eaves+rise,0,width+.44,.178,.199)
  cloth.finish(body.group)
  overheadGate(box(f,width/2,0,width,2*span),eaves-.258)
  for(const [i,x] of barrels.entries()){
    if(i===1){
      tub(w,f,x+.672,.128,2.176,true)
      for(let j=0;j<4;j++)ring(trim.iron,iron,f,x-1.144,.581,-.6+j*.193,.571,.034,.159*j,18)
    }else{
      tub(w,f,x-.828,.194,i===0?1.612:1.961,false)
      tub(w,f,x+.555,-.327,1.33,i===2)
      dress(f)('cask',x+.556,.005,.811,.328,.934)
    }
  }
}

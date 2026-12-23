import {clamp,type Batch,type Frame,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import type {Works} from '../rasphus/building'
import {beam,ring} from '../timbers'
import {iron,oak,soot,putty} from './joinery'
import {keel,stocks} from './site'

const pitch=0x302a27,ochre=0xc5934a,lime=0xd4c4a0
const plank=[0x9b6942,0xa36e43,0x90623d,0x8c5838,0x955c37,0x955e41]
const wale=[0x35312b,0x332d26,0x42362b,0x392f2a,0x342c28]
const {sin,PI}=Math

function fair(offset:number[],s:number){
  const u=clamp(s,0,1)*(offset.length-1)
  const k=Math.trunc(u),t=u-k
  const p=offset[Math.max(0,k-1)],q=offset[k]
  const r=offset[Math.min(k+1,offset.length-1)],v=offset[Math.min(k+2,offset.length-1)]
  return q+t*.5*((r-p)+t*(2*p-5*q+4*r-v+t*(3*q-p-3*r+v)))
}

// t measures from the sternpost to the foot of the stem. h follows a
// frame from the keel to the cap rail. The stern is over the launch cut.
function lines(f:Frame,stern:number,length:number,beam:number,rise:number,finished:boolean){
  const deck=(u:number)=>.239+.0334*(u-stern)
  const shear=(t:number)=>.791*(1-t)**4+.617*t**5
  const beamPlan=finished?
    [.626,.751,.829,.912,.965,.995,1,.995,.974,.931,.851,.719,.522,.282,0]:
    [.54,.724,.857,.94,.982,1,.998,.982,.951,.888,.79,.671,.499,.287,0]
  const turn=[0,.384,.673,.833,.909,.953,.978,.996,1,.997,.986,.964,.932]
  const sample=(t:number,h:number)=>{
    const tail=(1-t)**4,fore=t**4,under=clamp(1-h*1.387,0,1)
    const u=stern+length*t+2.181*fore*h**1.583-tail*(.877*h+1.153*h**3.5)
    const stretch=1-.881*tail*under-.542*fore*under
    const n=beam*.5*fair(beamPlan,t)*fair(turn,h)*stretch
    const y=deck(u)+.507+rise*(.337*tail+(1-.337*tail)*h**1.254)+shear(t)*h
    return {u,n,y}
  }
  const at=(t:number,h:number,s:number,out=0,high=0):V=>{
    const {u,y,n}=sample(t,h)
    const vertical=clamp(h*4.74,0,1)
    return f.pos(u,y+high-out*(1-vertical),s*(n+out*vertical))
  }
  return {f,stern,length,beam,rise,finished,deck,at,sample}
}

export const merchant=lines(keel,-10.536,26.633,8.403,5.613,true)
export const ribs=lines(stocks,-9.097,21.843,6.574,4.421,false)
export type Vessel=typeof merchant

function skeleton(w:Works,wood:Batch,v:Vessel){
  const {f,at,stern,length,deck}=v
  const count=26
  for(let i=1;i<count;i++){
    const t=i/count,d=.136/length
    const high=i<3?.799:i===23?.91:i<8?.957:1
    for(const s of sides){
      const cross=(h:number)=>[
        at(t-d,h,s,.017),at(t+d,h,s,.017),
        at(t+d,h,s,-.254,.105),at(t-d,h,s,-.254,.105)
      ]
      let a=cross(0)
      for(let j=1;j<=16;j++){
        const c=plank[(i*3+Math.floor(j/5)+(s>0?1:0))%plank.length]
        const b=cross(high*j/16)
        for(let l=0;l<4;l++){
          if(l===1&&j<3)continue
          const k=(l+1)%4
          wood.quad(c,a[l],b[l],b[k],a[k],.096,.163)
        }
        if(j===5||j===11){
          rod(w.trim.iron,iron,at(t,high*j/16,s,-.018),at(t,high*j/16,s,.057),.033,7)
        }
        a=b
      }
      wood.quad(0xb1885d,a[0],a[1],a[2],a[3],.127,.191)
    }
    const u=stern+t*length
    if(i>2&&i<count-1){
      beam(wood,oak,f.pos(u,deck(u)+.57,-.083),f.pos(u,deck(u)+.57,.083),.359,.244)
    }
    if(i%4===0){
      const h=i<10?.629:.739
      beam(wood,0x8a603e,at(t,h,-1,-.123),at(t,h,1,-.123),.217,.193)
    }
  }
  for(const s of sides){
    for(const h of [.347,.684])for(let i=0;i<32;i++)
      beam(wood,h<.4?0x644733:0xb28554,at(i/32,h,s,.094),at((i+1)/32,h,s,.094),.088,.177,0)
    // Shores against the stem hold it true until the bow frames are fast.
    beam(wood,0x725335,at(1,.953,0),f.pos(stern+length-.411,deck(stern+length),3.972*s),.203,.199)
  }
}

function strakes(w:Works,wood:Batch,v:Vessel){
  const {finished,at,length}=v
  const steps=finished?50:34,count=finished?30:21
  for(const s of sides){
    for(let i=0;i<steps;i++){
      const a=i/steps,b=(i+1)/steps
      for(let j=0;j<count;j++){
        const first=j/count,last=(j+1)/count
        if(!finished&&j>=(s>0?4:6))break
        const stripe=j===20||j===21
        const thick=j===19||j===22||j===28
        const dark=finished&&j>=16
        const index=Math.trunc(i/11+.317*j)+j
        const colour=dark?(stripe?lime:wale[index%wale.length]):plank[index%plank.length]
        const offset=thick?.136:.078
        const lo=at(a,first,s,offset),hi=at(a,last,s,offset)
        const end=at(b,first,s,offset),tip=at(b,last,s,offset)
        const u=(j%5+.5)*.2,k=(j*31%13)*.148
        const p=k+length*a*.373,q=k+length*b*.373
        wood.tri(colour,lo,hi,tip,[u-.046,p],[u+.046,p],[u+.046,q])
        wood.tri(colour,lo,tip,end,[u-.046,p],[u+.046,q],[u-.046,q])
        if(thick||!j){
          w.main.wood.quad(pitch,lo,end,at(b,first,s,.062),at(a,first,s,.062))
          w.main.wood.quad(pitch,hi,tip,at(b,last,s,.062),at(a,last,s,.062))
        }else if(j>2){
          const c=dark?0x241d19:0x493326
          w.joinery.wood.quad(c,at(a,first,s,offset+.006),at(a,first+.0016,s,offset+.006),
            at(b,first+.0016,s,offset+.006),at(b,first,s,offset+.006))
        }
        if((i+3*j)%7===0&&j>=7){
          const t=a+.047/length
          rod(w.trim.iron,iron,at(t,first+.015,s,.063),at(t,first+.015,s,offset+.013),.018,5)
        }
      }
      if(!finished)continue
      // Raised wales and the top rail are the only bright paint above
      // the pale strake. Keep the plank seams visible between them.
      for(const h of [.744,1]){
        beam(wood,h===1?pitch:ochre,at(a,h,s,.094),at(b,h,s,.094),h===1?.258:.154,h===1?.153:.072,0)
      }
      const c=0x7d5035
      w.main.wood.quad(c,at(a,1,s,-.057),at(b,1,s,-.057),at(b,.817,s,-.057),at(a,.817,s,-.057))
      if(i%2===0)beam(wood,pitch,at(a,1,s,-.154),at(a,.817,s,-.137),.102,.141)
    }
  }
}

function ends(w:Works,wood:Batch,v:Vessel){
  const {at,finished,stern,length,deck,f}=v
  const p=f.pos
  const first=stern-.108,last=stern+length+.31
  beam(wood,0x553826,p(first,deck(first)+.412,0),p(last,deck(last)+.412,0),.439,.452)
  for(const t of [0,1]){
    let start=p(stern+t*length,deck(stern+t*length)+.358,0)
    const fill=t===0&&finished
    for(let j=1;j<=13;j++){
      const lower=(j-1)/13,h=j/13,end=at(t,h,0)
      beam(wood,t?oak:soot,start,end,.334,.376,.012,f)
      if(!t){
        for(const s of sides){
          if(fill)w.main.wood.quad(j>8?pitch:0x754931,start,end,at(t,h,s,.094),at(t,lower,s,.094))
          beam(wood,soot,at(t,lower,s),at(t,h,s),.183,.173,.012,f)
        }
      }
      start=end
    }
    if(!t){
      for(const h of finished?[.611,.717,.94,1]:[.614,.796,.983]){
        const width=finished?1.088:1
        beam(wood,finished?ochre:oak,at(0,h,-width,0,.071),at(0,h,width,0,.071),.268,h===1?.211:.124)
      }
    }
  }
  if(!finished)return
  // The cutwater leans out beneath the future bowsprit.
  const stem=at(1,1,0),knee=last+3.089
  beam(wood,pitch,stem,p(knee,stem[1]+.239,0),.367,.392)
  for(const s of sides){
    for(const h of [.759,.873,.948]){
      let a=at(.927,h,s,.094)
      const end=p(knee-.153,stem[1]-.65+.713*h,s*.147)
      for(let j=1;j<=10;j++){
        const b=j/10
        const t=.927+.073*b
        const q=at(t,h,s,.114)
        const d:V=[q[0]*(1-b)+end[0]*b,q[1]*(1-b)+end[1]*b-.28*sin(b*PI),
          q[2]*(1-b)+end[2]*b]
        rod(w.main.wood,h===.873?pitch:ochre,a,d,.076,7)
        a=d
      }
    }
    beam(wood,pitch,at(.881,.944,s,-.139),at(.909,.997,s,1.311),.271,.279)
    const {u,n,y}=v.sample(.762,.89)
    ring(w.joinery.iron,iron,f,u,y,s*(n+.169),.193,.046)
  }
  // The gallery is raked with the upper transom. Three narrow lights
  // are partly obscured by the launch tackle when seen across the canal.
  const glass=w.main.wood
  const rail=(h:number,a:number)=>{
    const {u,y,n}=v.sample(0,h)
    return p(u-.143,y,n*a)
  }
  for(let i=-1;i<=1;i++){
    const a=i*.511,b=a-.198,c=a+.198
    glass.quad(0x263031,rail(.756,b),rail(.914,b),rail(.914,c),rail(.756,c))
    for(const n of [b,a,c])beam(w.joinery.wood,putty,rail(.744,n),rail(.927,n),.066,.057)
    beam(w.joinery.wood,putty,rail(.831,b),rail(.831,c),.059,.061)
  }
}

function plankedDeck(w:Works,wood:Batch,v:Vessel){
  const {f,at,sample}=v
  const level=.827
  for(let i=0;i<44;i++){
    const a=i/44,b=(i+1)/44
    const col=i%3?0xab8357:0x9c7656
    w.main.wood.quad(col,at(a,level,-1),at(a,level,1),at(b,level,1),at(b,level,-1))
  }
  for(const t of [.079,.189,.418,.732]){
    const {u,y}=sample(t,level)
    const length=t===.418?3.149:1.591
    w.main.wood.box(soot,f,u,y+.241,0,length,.561,1.973)
    for(let i=0;i<9;i++){
      w.joinery.wood.box(0x896147,f,u+length*(i-4)/9,y+.532,0,length*.107,.093,1.913)
    }
    for(const s of sides){
      beam(wood,oak,f.pos(u-length*.5,y+.557,s*.977),f.pos(u+length*.5,y+.557,s*.977),.139,.145)
    }
  }
  for(const t of [.288,.648]){
    const {u,y}=sample(t,level)
    w.main.wood.post(soot,f.point(u,0),y-.051,y+.177,.496,.471,14)
    w.main.wood.post(0x271f1a,f.point(u,0),y+.173,y+.182,.336,.336,14)
  }
}

export function hull(w:Works,wood:Batch,v:Vessel){
  if(v.finished)plankedDeck(w,wood,v)
  else skeleton(w,wood,v)
  strakes(w,wood,v)
  ends(w,wood,v)
}

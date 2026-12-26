import {type Frame} from '../geometry'
import {type House,face} from '../holmen/yard/plan'
import {arch,archFace,cornice,plankDoor,sash,type Wall} from '../mason'
import {mansard} from '../mansard'
import {dress} from '../models'
import {rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {glass} from '../windows'
import type {YardWork} from '../wing'
import {signs} from './site'

export const pale=0xdbcbac,oak=0x5a3f2d,iron=0x413b32,tile=0xa44930,red=0x884a37

type Design={
  bays:number; rows:[number,number][]; colour:number; paint?:number; wall?:Wall; cap?:number
  blind?:number[]; doors?:number[]; quoins?:boolean; bars?:boolean; opening?:Hole
  positions?:number[]
}

export function lights(w:YardWork,h:House,j:number,height:number,d:Design){
  const {body,trim}=w
  const {f,w:span}=face(h,j),p=f.pos
  const {bays,rows,colour,paint=0xeee1c8,cap=pale,opening}=d
  const cut:Hole[]=opening?[opening]:[]
  const places=d.positions??Array.from({length:bays},(_,i)=>(i+.5)*span/bays)
  const width=Math.min(1.337,span/bays*.49)
  const seed=Math.floor(Math.abs(131*f.x+f.z*371))
  for(const [i,x] of places.entries()){
    if(d.blind?.includes(i))continue
    for(const [k,[y,h]] of rows.entries()){
      if(opening&&y<opening.y+opening.h&&Math.abs(opening.x-x)<(opening.w+width)/2+.39)continue
      const isDoor=k===0&&d.doors?.includes(i)
      if(isDoor){
        const high=Math.min(y+h,3.567)
        plankDoor(trim,f,x,1.688,.213,high-.213,oak)
        body.wood.box(0x57392c,f,x,high/2,.017,1.668,high,.053)
        body.stone.box(cap,f,x,high+.172,.122,2.214,.196,.471)
        dress(f)('lantern',x+1.204,2.039,.228,.176,.818)
        continue
      }
      const hole={x,y,w:width,h}
      cut.push(hole)
      const id=seed+i*3+17*k
      if(k===0&&h>1.3)sash(body,trim,f,{x,y,width,h,id,frame:paint,small:true})
      else{
        recess(body.stone,f,hole,0xb6a28d,.149)
        const l=x-width/2,r=x+width/2
        glass(body.panes,paint,id,p(l,y,-.132),p(l,y+h,-.132),p(r,y+h,-.132),p(r,y,-.132),-1,true)
        body.stone.box(0xaa987f,f,x,y-.042,-.018,width+.16,.094,.283)
        trim.wood.box(paint,f,x,y+h*.5,-.09,.064,h,.061)
        trim.wood.box(paint,f,x,y+h*.651,-.089,width,.061,.041)
      }
      if(d.bars){
        for(let l=-2;l<=2;l++)body.iron.box(iron,f,x+l*width*.188,y+h*.5,-.048,.039,h,.053)
        for(const s of signs)trim.iron.box(iron,f,x,y+h*(.5+s*.317),-.032,width+.017,.046,.039)
      }
    }
  }
  pierced(body.get(d.wall??'straw'),f,span,colour,height,cut)
  const base=Math.min(.761,rows[0][0]*.811)
  for(const [a,b] of opening?[[0,opening.x-opening.w/2],[opening.x+opening.w/2,span]]:[[0,span]])
    body.stone.box(0x8c7d6a,f,(a+b)/2,base*.448,.018,b-a,base*1.107,.145)
  cornice(body,f,span,height-.026,cap)
  if(d.quoins)for(const s of signs){
    const l=s<0?0:span
    const n=Math.round((height-base-.243)/.339),step=(height-base-.243)/n
    for(let i=0;i<n;i++){
      const end=i%2?.726:1.021
      trim.get('straw').box(i%2?0xa38d6b:0xae956f,f,l-s*end*.5,base+step*(i+.5),.033,end+.049,step-.021,.157)
    }
  }
  if(span>16)for(const x of [1.124,span-1.124]){
    rod(trim.iron,0x6b5948,p(x,.331,.164),p(x,height-.416,.164),.071,8)
    rod(trim.iron,0x6b5948,p(x,.343,.164),p(x,.193,.496),.066,8)
    rod(trim.iron,0x6b5948,p(x,height-.411,.164),p(x,height,.37),.064,8)
    for(let y=.518;y<height-.4;y+=3.198)trim.iron.box(iron,f,x,y,.113,.177,.067,.201)
  }
}

export function attics({body,trim}:YardWork,h:House,high:number,rise:number,spacing:number,
  chimney:number,ends=true,colour=tile,clear:number[]=[]){
  const [a,b,c,d]=h.p
  const n=Math.max(2,Math.round(h.w/spacing)),m=Math.max(1,Math.round(h.depth/4.712))
  const roof=Array.from({length:n},(_,i)=>(i+.5)*h.w/n)
  const short=ends?Array.from({length:m},(_,i)=>(i+.5)*h.depth/m):[]
  const chimneyLine=Array.from({length:chimney},(_,i)=>chimney===1?.5:(i+.187)/(chimney-.626))
  mansard(body,trim,[b,c,d,a],high,rise,colour,[short,roof.filter(x=>clear.every(g=>Math.abs(h.w-x-g)>4.39)),short,roof.filter(x=>clear.every(g=>Math.abs(x-g)>4.39))],chimneyLine,false)
}

export function seal(w:YardWork,f:Frame,x:number,y:number,n:number,k=1){
  const rim=archFace(f,x,y,.655*k,.685*k)
  const colour=0xc6ad7e
  const p=(u:number,h:number)=>f.pos(x+u*k,y+h*k,n+.053)
  for(let i=0;i<32;i++){
    const a=2*Math.PI*i/32,b=2*Math.PI*(i+1)/32
    w.body.stone.tri(0x81725e,f.pos(x,y,n),rim(a,0,n),rim(b,0,n))
    rod(w.body.stone,pale,rim(a,0,n),rim(b,0,n),.057*k,5)
    if(i>2&&i<28)rod(w.trim.iron,colour,rim(a,-.187*k,n+.063),rim(b,-.187*k,n+.063),.041*k,6)
  }
  rod(w.trim.iron,colour,p(-.192,.287),p(.312,.287),.043*k)
  rod(w.trim.iron,colour,p(.312,.287),p(-.099,-.289),.042*k)
  dress(f)('giltCrown',x,y+.546*k,n,0,.771*k)
}

export function blindArch(w:YardWork,f:Frame,x:number,spring:number,r:number,colour:number){
  const a=archFace(f,x,spring,r,.911)
  arch(w.body.stone,pale,a,0,.318,0,.297,13)
  for(const s of signs)w.body.stone.box(pale,f,x+s*(r+.166),spring/2,.137,.336,spring,.281)
  for(let j=0;j<20;j++){
    const u=j*Math.PI/20,v=(j+1)*Math.PI/20
    w.body.wood.tri(colour,f.pos(x,spring,.133),a(u,0,.133),a(v,0,.133))
    w.trim.wood.box(colour,f,x+r*(j-9.5)*.1,spring*.5,.151,r*.1-.009,spring,.097)
  }
  for(const y of [.336,spring*.5,spring-.223])w.trim.iron.box(iron,f,x,y,.213,2*r,.114,.066)
}

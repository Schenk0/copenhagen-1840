import type {Front} from '../designs'
import {lights,windowWidth} from '../facade'
import {type Batch,type Frame,random} from '../geometry'
import {course,raised} from '../moulding'

const pale=0xdecbaa,shade=0xab9474

function pilaster(b:Batch,face:Frame,x:number,bottom:number,top:number){
  const l=x-.163,r=x+.163,{pos}=face
  course(b,pale,face,l-.04,r+.04,bottom,[
    [-.054,.191],[.064,.213],[.086,.164],[.143,.161],[.178,.128],[.235,.123]
  ])
  // Alternate the flat arrises with actual hollows in the shaft.
  for(let i=0;i<4;i++){
    const a=l+i*.0815
    const strip=(u:number,n:number,t:number,d:number)=>{
      b.quad(pale,pos(a+u,bottom+.225,n),pos(a+u,top-.267,n),
        pos(a+t,top-.267,d),pos(a+t,bottom+.225,d))
    }
    strip(0,.123,.021,.123)
    strip(.021,.123,.051,.097)
    strip(.051,.097,.0815,.123)
  }
  for(const u of [l,r])b.quad(shade,pos(u,bottom+.179,0),pos(u,top,0),pos(u,top,.123),pos(u,bottom+.179,.123))
  course(b,pale,face,l-.054,r+.054,top,[
    [-.291,.124],[-.244,.169],[-.195,.132],[-.117,.18],[-.084,.247],[.018,.247],[.027,-.014]
  ])
}

// The shadows in the photograph read as a continuous strip above the
// three middle bays. Its individual stucco ornaments are a reconstruction.
export function middleBays(b:Batch,{face,bw,base,y,h,w}:Front){
  for(const x of [bw,w-bw])pilaster(b,face,x,base+y+.103,h-.389)
  // Keep the frieze just clear of the central pediment and the sills.
  const l=bw+.177,r=w-l,mid=base+2*y+.451
  raised(b,shade,face,w*.5,mid,.008,r-l,.351,.048,.014)
  course(b,pale,face,l,r,mid,[[.152,.024],[.168,.153],[.218,.171],[.235,-.011]])
  course(b,pale,face,l,r,mid,[[-.216,.021],[-.191,.132],[-.157,.132],[-.146,.043]])
  // Shallow garlands in the recessed field. The bottom lip turns away
  // from the sun, leaving a separate shadow on the backing.
  for(let i=0;i<3;i++){
    const x=l+(r-l)*(i+.5)/3
    const at=(j:number,t:number,n:number)=>{
      const u=j/10,dip=4*u*(1-u)
      return face.pos(x+(u-.5)*bw*.81,mid+.096-.161*dip+t*(.045+.028*dip),n)
    }
    for(let j=0;j<10;j++){
      b.quad(pale,at(j,1,.057),at(j,0,.161),at(j+1,0,.161),at(j+1,1,.057))
      b.quad(0xbda381,at(j,0,.161),at(j,-1,.057),at(j+1,-1,.057),at(j+1,0,.161))
    }
    for(const s of [-1,1])raised(b,pale,face,x+s*bw*.405,mid+.066,.054,.119,.148,.117,.037)
  }
}

// Hallander's lost flutes and rosettes at No. 46. Let the flowers stand
// proud of the shadowed plaster immediately below the first-floor sills.
export function hallander(b:Batch,{face,bw,bays,base,y,h,floors}:Front){
  for(let i=1;i<bays;i++)pilaster(b,face,i*bw,base+y+.103,h-.389)
  const {pos}=face,half=windowWidth(bw)
  const mid=lights(base,(h-base)/floors,1,floors).y-.437
  for(let i=0;i<bays;i++){
    const x=(i+.5)*bw,l=x-half,r=x+half
    course(b,0x92816d,face,l,r,mid,[[-.267,.013],[.267,.013]])
    course(b,pale,face,l,r,mid,[[-.296,0],[-.268,.096],[-.223,.012]])
    course(b,0x665549,face,l,r,mid,[[.215,.012],[.269,.116],[.302,0]])
    for(const u of [l,r]){
      const end=x+(u-x)*.91
      b.quad(0xbaa98c,pos(u,mid-.271,.095),pos(u,mid+.269,.111),pos(end,mid+.214,.012),pos(end,mid-.225,.012))
    }
    const petal=(j:number,r:number,n:number)=>pos(x+r*Math.cos(j*Math.PI/3),mid+r*Math.sin(j*Math.PI/3),n)
    const heart=pos(x,mid,.126)
    for(let j=0;j<6;j++){
      const left=petal(j-.5,.058,.099),right=petal(j+.5,.058,.099)
      const a=petal(j-.5,.091,.028),d=petal(j+.5,.091,.028)
      const u=petal(j-.338,.177,.024),v=petal(j+.338,.177,.024)
      const tip=petal(j,.213,.024),fold=petal(j,.141,.073)
      b.tri(0xefe1c9,heart,left,right)
      b.quad(shade,left,a,d,right)
      b.tri(pale,fold,d,a)
      b.tri(pale,fold,a,u)
      b.tri(pale,fold,u,tip)
      b.tri(pale,fold,tip,v)
      b.tri(pale,fold,v,d)
    }
  }
}

// At Strand 7 the lower storeys are dressed in horizontal courses. Carry
// their joints through the piers and stop at the coach gate's impost.
export function rustication(b:Batch,{face,bw,base,y,h,floors,entry,seed}:Front){
  if(!entry)return
  const half=windowWidth(bw)
  const {y:sill,head}=lights(base,(h-base)/floors,0,floors)
  const end=entry.x-entry.width-.051
  const {pos}=face,r=random(seed)
  const block=(l:number,right:number,low:number,top:number)=>{
    const n=.058+.014*r(),e=.022
    const c=[0x81796a,0x897e70,0x847b71,0x786f63,0x8c8172][Math.floor(r()*5)]
    const a=pos(l+e,low+e,n),d=pos(l+e,top-e,n)
    const u=pos(right-e,top-e,n),v=pos(right-e,low+e,n)
    b.quad(c,a,d,u,v)
    b.quad(c,a,pos(l,low,0),pos(l,top,0),d)
    b.quad(c,d,pos(l,top,0),pos(right,top,0),u)
    b.quad(c,u,pos(right,top,0),pos(right,low,0),v)
    b.quad(0x5b544c,v,pos(right,low,0),pos(l,low,0),a)
  }
  const low=base+.047,bed=sill-.094
  for(let row=0;row<2;row++){
    const mid=(low+bed)*.5
    for(let i=0;i<6;i++)block(i*bw,i===5?end:(i+1)*bw,row?mid:low,row?bed:mid)
  }
  for(let i=0;i<=6;i++){
    const l=i?bw*(i-.5)+half:0,right=i===6?end:bw*(i+.5)-half
    for(let j=0;j<6;j++)block(l,right,bed+(head-bed)*j/6,bed+(head-bed)*(j+1)/6)
    for(let j=0;j<3;j++)block(l,right,.028+(base-.093)*j/3,.028+(base-.093)*(j+1)/3)
  }
  for(let i=0;i<6;i++){
    const u=(i+.5)*bw
    block(i*bw,i===5?end:(i+1)*bw,head,base+y-.132)
    const edge=(s:number,hi:boolean,n:number)=>pos(u+s*(hi?.175:.112),hi?base+y-.085:head-.021,n)
    b.quad(0xbca88b,edge(-1,false,.134),edge(-1,true,.151),edge(1,true,.151),edge(1,false,.134))
    for(const s of [-1,1])b.quad(0x706456,edge(s,false,0),edge(s,true,0),edge(s,true,.151),edge(s,false,.134))
  }
}

// A shallow fan in the narrow space over the middle window at Strand 6.
export function fan(b:Batch,{face,bw,base,h,floors}:Front){
  const {pos}=face
  const x=bw*1.5,y=lights(base,(h-base)/floors,1,floors).head+.171
  const point=(i:number,r:number,n:number)=>{
    const t=i*Math.PI/16
    return pos(x+r*.75*Math.cos(t),y+r*.461*Math.sin(t),n)
  }
  for(let i=0;i<16;i++){
    const a=point(i,.812,.082),d=point(i+1,.812,.082)
    const u=point(i,.911,.211),v=point(i+1,.911,.211)
    b.tri(i%2?0x9a866a:0xbfaa89,pos(x,y,.132),a,d)
    b.quad(0x877557,a,u,v,d)
    b.quad(0xe4d5ba,u,point(i,1,.135),point(i+1,1,.135),v)
    b.quad(0xafa08b,point(i,1,.135),point(i,1,0),point(i+1,1,0),point(i+1,1,.135))
  }
}

// The damp foot of the wall takes the knocks. Vary the length, exposed
// face and chipped edge of each stone, stopping at the actual steps.
export function footing(b:Batch,{face,w,base,entry,seed}:Front){
  if(!entry)return
  const l=entry.x<w*.5?entry.x+entry.width+.032:.018
  const r=entry.x>w*.5?entry.x-entry.width-.032:w-.018
  const {pos}=face,rand=random(seed*13)
  const high=base*(.162+.076*rand())
  let x=l
  while(x<r){
    let end=x+.74+rand()*.852
    if(end>r-.471)end=r
    const depth=.093+rand()*.038
    const c=[0x6d6153,0x776a5d,0x756558,0x675e55][Math.floor(rand()*4)]
    const a=x+.009,d=end-.009
    const left=pos(a,high-.036,depth),right=pos(d,high-.036,depth)
    const chip=pos(a+(d-a)*(.147+.73*rand()),high-.039-.036*rand(),depth)
    b.quad(c,pos(a,.001,depth),left,chip,pos(d,.001,depth))
    b.tri(c,chip,right,pos(d,.001,depth))
    b.quad(0x938270,left,pos(a,high,-.008),pos(d,high,-.008),chip)
    b.tri(0x998873,chip,pos(d,high,-.008),right)
    for(const u of [a,d])b.quad(0x4f4539,pos(u,.001,-.008),pos(u,high,-.008),pos(u,high-.036,depth),pos(u,.001,depth))
    x=end
  }
}

// Soldier bricks over the exposed upper windows. Let the individual
// voussoirs splay out from the opening without adding another stone hood.
export function brickHead(b:Batch,{pos}:Frame,x:number,head:number,half:number){
  const at=(i:number,top:boolean,n:number)=>pos(x+(i/7-.5)*(2*half+(top?.341:.15)),head+(top?.262:-.005),n)
  const tones=[0x814333,0x904933,0x874732,0x743c2e]
  for(let i=0;i<7;i++){
    b.quad(tones[i%4],at(i,false,.139),at(i,true,.042),at(i+1,true,.042),at(i+1,false,.139))
  }
  for(const i of [0,7])b.quad(0x613326,at(i,false,0),at(i,true,0),at(i,true,.042),at(i,false,.139))
  b.quad(0x673c30,at(0,false,0),at(0,false,.139),at(7,false,.139),at(7,false,0))
  b.quad(0x91553d,at(0,true,0),at(0,true,.042),at(7,true,.042),at(7,true,0))
}

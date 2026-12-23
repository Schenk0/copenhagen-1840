import {along,type P} from '../geometry'
import {type Chapel,cutArch,ivory} from '../latin/craft'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {mould,pointed} from '../trinity/carving'
import {back,balcony,floor,pt,side} from './site'
import {cloud,dove,line,marble} from './gallery'
import {gilt} from './lights'

const brocade=0x822f28,damask=0x9e4439
export const royal=side(0,balcony,-1,0)
const radius=3.517
const bow=(x:number)=>.638+Math.sqrt(radius*radius-x*x)-radius
export function boxFront(w:Chapel){
  const {body,trim,fine}=w,g=royal,p=g.pos
  const head=floor+2.641,r=1.332,n=bow(0)
  const arch=pointed(g,0,head,r,r)
  for(const s of sides){
    body.wood.box(dove,g,s*1.381,floor+1.303,.143,.117,2.629,.34)
    trim.stone.box(marble,g,s*1.438,floor+1.303,.379,.146,2.616,.352)
    const door=side(-s*1.256,balcony+.792,0,s)
    body.get('whitewash').box(dove,door,0,floor+.572,-.038,1.311,1.144,.103)
    body.get('whitewash').box(dove,door,0,floor+2.547,-.036,1.311,.121,.113)
    for(const t of sides){
      trim.stone.box(cloud,door,t*.604,floor+1.314,-.039,.109,2.593,.141)
      trim.stone.box(cloud,door,0,floor+.598,t*.073-.046,1.068,.644,.081)
    }
    const a=door.pos
    body.get('crownGlass').quad(0xcfd4d6,a(-.571,floor+1.145,-.038),a(-.571,floor+2.516,-.038),
      a(.571,floor+2.516,-.038),a(.571,floor+1.145,-.038),3,4)
    for(let i=1;i<=3;i++)trim.stone.box(ivory,door,0,floor+1.144+i*.334,-.032,1.18,.025,.063)
    for(const u of [-.189,.189])trim.stone.box(ivory,door,u,floor+1.827,-.032,.024,1.341,.069)
    trim.iron.box(0x9e763d,door,-s*.452,floor+1.178,.037,.109,.074,.061)
  }
  body.stone.box(marble,g,0,head-.036,n-.101,2.901,.196,.274)
  mould(body.stone,marble,arch,[[0,n-.203],[0,n+.055],[.082,n+.114],[.164,n+.083],[.224,n]],24)
  mould(trim.stone,line,arch,[[.022,n+.058],[.056,n+.149],[.083,n+.117]],24)
  for(let i=0;i<24;i++){
    const a=arch(i/12-1,0,n-.053),b=arch((i+1)/12-1,0,n-.053)
    body.get('crownGlass').tri(0xd0d5da,p(0,head,n-.053),a,b)
    if(i%4===0)rod(trim.stone,dove,p(0,head,n-.04),a,.015)
  }
  mould(trim.stone,dove,arch,[[-r+.219,n-.062],[-r+.261,n-.028]],10)
  const deck=floor+5.254,loft=floor+8.417
  body.wood.box(brocade,g,0,deck-.105,-1.838,3.519,.286,back-balcony-.142)
  cutArch(body.get('whitewash'),dove,g,0,floor+2.553,r,head,deck-.204,.093,-3.728)
  body.wood.box(damask,g,0,deck+1.511,-3.641,3.517,2.994,.239)
  body.stone.box(cloud,g,0,loft-.151,-1.775,3.711,.311,3.84)
  for(const s of sides){
    body.wood.box(brocade,g,s*1.776,deck+1.544,-1.827,.112,3.192,3.673)
    for(let j=0;j<13;j++)trim.wood.box(0x9d4432,g,s*(.037+j*.131),deck+1.561,-3.486,.022,2.971,.042)
  }
  for(const a of [-1.646,-.561,.561]){
    const b=a<-.6?-.561:a>0?1.646:.561
    const f=along(g.point(a,bow(a)),g.point(b,bow(b)))
    const width=Math.hypot(b-a,bow(b)-bow(a)),c=width*.5
    const hAt=(x:number)=>head+Math.sqrt(Math.max(0,r*r-x*x))
    for(let i=0;i<12;i++){
      const left=i*width/12,right=(i+1)*width/12
      const panel=(u:number,y:number)=>f.pos(u,y,.031)
      body.stone.quad(cloud,panel(left,hAt(a+(b-a)*i/12)),panel(left,deck+.352),
        panel(right,deck+.352),panel(right,hAt(a+(b-a)*(i+1)/12)))
    }
    body.stone.box(dove,f,c,deck+.353,-.347,width,.104,.837)
    body.stone.box(marble,f,c,loft+.066,-.264,width,1.073,.654)
    const h=floor+7.396
    for(const s of sides){
      trim.iron.box(gilt,f,c+s*(c-.036),h-.929,.063,.071,1.934,.073)
      trim.stone.box(dove,f,c+s*(c-.059),h-.916,-.036,.123,1.906,.184)
    }
    const sash=pointed(f,c,h,c,c)
    for(let j=0;j<10;j++){
      const left=sash(j/5-1,0,.03),right=sash((j+1)/5-1,0,.03)
      body.get('crownGlass').tri(0xd7d8d5,f.pos(c,h,.03),left,right)
      body.stone.quad(dove,left,[left[0],h+.672,left[2]],[right[0],h+.672,right[2]],right)
    }
    mould(trim.iron,gilt,sash,[[0,.03],[0,.089],[.05,.091],[.082,.04]])
    trim.iron.box(gilt,f,c,h-.519,.026,width,.041,.092)
    trim.iron.box(gilt,f,c,h-.031,.026,width,.031,.083)
    trim.iron.box(gilt,f,c,h,.02,.026,1.043,.065)
    for(const s of sides)rod(fine.iron,gilt,f.pos(c,h,.057),sash(s*.489,0,.057),.013,5)
    body.get('crownGlass').quad(0xe2ead8,f.pos(0,h-.523,.006),f.pos(0,h,.006),f.pos(width,h,.006),f.pos(width,h-.523,.006),2,1)
    const lines:P[]=[[-.091,-.064],[-.099,.071],[-.053,.091],[-.006,.124],[.043,.124],[.047,.042],[.083,-.018]]
    for(const y of [deck+.363,loft+.609])course(trim.iron,gilt,f,0,width,y,lines)
    course(trim.stone,marble,f,-.067,width+.067,loft,[[-.468,-.091],[-.437,.131],[-.376,.204],
      [-.274,.222],[-.214,.196],[-.092,.235],[-.063,.31],[.091,.311],[.119,.038]])
  }
  for(const x of [-1.611,1.611]){
    const a=pt(-x,balcony-.137)
    trim.stone.post(marble,a,floor+3.174,floor+7.933,.123,.093,12)
  }
}

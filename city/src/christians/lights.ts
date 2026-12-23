import {type Batch,type Frame,type P} from '../geometry'
import {type Chapel,cream,grey,pier,plaster} from '../latin/craft'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {archTop,fold,mould,pointed} from '../trinity/carving'
import {eave,lightR,sill,spring} from './site'

export const sandstone=0xc9b99d,face=0xd6c6a9,ochre=0xb6a484
export const base=0xab9987,granite=0x8c817b,drip=0xb3a38f
export const lead=0x413b32,olive=0x4a503d,gilt=0xe6b554,patina=0x5a786b
export const pale=0xece7dd

// The outer brickwork stops at a deep limewashed splay. Keep the
// glass physically open to the renderer and emit only for the bake.
export function infill(w:Chapel,f:Frame,a:number,b:number,y:number,top:number,d:number,ashlar=false){
  if(b<=a||y>=top)return
  const p=f.pos
  pier(ashlar?w.body.stone:w.body.get('straw'),ashlar?sandstone:ochre,f,a,b,y,top,-d*.5,d)
  w.body.get('whitewash').quad(plaster,p(a,y,-d-.008),p(a,top,-d-.008),p(b,top,-d-.008),p(b,y,-d-.008))
}

export type Window={u:number;depth:number;r?:number;low?:number;head?:number;high?:number;stone?:boolean;dark?:boolean}
export function panes(w:Chapel,f:Frame,x:number,low:number,r:number,y:number,n:number,dark=false,interior=false){
  const {body,trim,fine}=w,p=f.pos,at=pointed(f,x,y,r,r)
  const glass=dark?body.panes:body.get('crownGlass')
  const rows=Math.max(2,Math.round((y-low)/1.454)),cols=r>1.08?8:6
  for(const b of dark||interior?[glass]:[w.windows,glass]){
    const c=b===glass?(dark?0x535650:0xd9e1df):0xffffff
    b.quad(c,p(x-r,low,n),p(x-r,y,n),p(x+r,y,n),p(x+r,low,n),cols,rows*4)
    for(let i=0;i<18;i++){
      const left=at(i/9-1,0,n),right=at((i+1)/9-1,0,n)
      b.tri(c,p(x,y,n),left,right,[3,0],[3-3*Math.cos(i*Math.PI/18),(left[1]-y)*3],
        [3-3*Math.cos((i+1)*Math.PI/18),(right[1]-y)*3])
    }
  }
  for(let i=0;i<=cols;i++){
    const u=i/cols,rib=i%2===0,h=rib?.05:.017,b=rib?trim:fine
    b.iron.box(lead,f,x+r*(2*u-1),.5*(low+y),n+.013,h,y-low,h*1.52)
  }
  for(let i=0;i<=rows*4;i++){
    const post=i%4===0,h=post?.049:.016,b=post?trim:fine
    b.iron.box(lead,f,x,low+(y-low)*i/(rows*4),n+.017,2*r,h,h*1.431)
  }
  const arc=(b:Batch,s:number,h:number)=>mould(b,lead,at,[[s-r-h,n+.018],[s-r+h,n+.018],[s-r+h,n-.028]],16)
  arc(trim.iron,r,.039)
  arc(trim.iron,r*.355,.026)
  arc(fine.iron,r*.687,.011)
  for(let k=1;k<6;k++){
    const u=k/3-1
    rod(k%2===0?trim.iron:fine.iron,lead,at(u,-.645*r,n+.012),at(u,0,n+.012),k%2===0?.025:.011,5)
  }
}

export function light(w:Chapel,f:Frame,a:number,b:number,q:Window,start=0){
  const {u,depth:d,r=lightR,low=sill,head:y=spring,high=eave,stone,dark}=q
  const {body,trim}=w,z=-.273,frame=.247
  const wall=stone?body.stone:body.get('straw'),color=stone?sandstone:ochre
  const arch=pointed(f,u,y,r,r),outer=pointed(f,u,y,r+frame,r+frame)
  infill(w,f,a,u-r-frame,start,high,d,stone)
  infill(w,f,u+r+frame,b,start,high,d,stone)
  infill(w,f,u-r-frame,u+r+frame,start,low,d,stone)
  archTop(wall,color,outer,0,high,18)
  archTop(body.get('whitewash'),plaster,outer,-d-.008,high,18)
  const out:P[]=[[frame+.061,-.008],[frame+.059,.042],[frame+.021,.119],[frame-.019,.112],
    [frame-.039,.062],[.074,.042],[.021,-.021],[0,z]]
  const rebate:P[]=[[0,z],[.017,z-.053],[frame-.033,-d+.137],[frame,-d-.009],[frame+.026,-d-.009]]
  for(const [m,c,line] of [[body.stone,face,out],[body.get('whitewash'),plaster,rebate]] as const){
    mould(m,c,arch,line,18)
    for(const s of sides)fold(m,c,f,u+s*r,low,y,line.map(([k,n])=>[k*s,n]))
  }
  const edge=r+frame+.089
  body.stone.box(face,f,u,low-.083,-d*.459,2*edge,.168,d+.286)
  course(trim.stone,cream,f,u-edge-.041,u+edge+.041,low,[[-.273,0],[-.182,.118],[-.141,.249],[-.074,.251],[-.058,.169],[0,.148]])
  panes(w,f,u,low,r,y,z,dark)
}

export function plinth(w:Chapel,f:Frame,a:number,b:number,y=3.417){
  w.body.stone.box(granite,f,(a+b)*.5,.233,-.082,b-a,.608,.373)
  w.trim.stone.box(base,f,(a+b)*.5,.546,.034,b-a,.087,.139)
  course(w.body.stone,face,f,a,b,y,[[-.245,-.058],[-.244,.087],[-.194,.127],[.244,.128],[.289,.085],[.324,-.047]])
  course(w.trim.stone,grey,f,a,b,y,[[-.257,.024],[-.244,.106],[-.204,.151],[-.171,.147],[-.167,.121]])
}

export function cornice(w:Chapel,f:Frame,a:number,b:number,y=eave){
  const l=a-.285,r=b+.285
  course(w.body.stone,sandstone,f,l,r,y,[[-1.714,-.083],[-1.713,.111],[-1.614,.121],[-1.552,.176],
    [-1.479,.174],[-1.432,.087],[-.746,.092],[-.662,.185],[-.569,.19],[-.431,.337],[-.373,.368],[-.274,.497],
    [-.229,.681],[-.128,.679],[-.124,.739],[-.013,.807],[.014,-.362]])
  course(w.trim.stone,drip,f,l,r,y,[[-1.496,.136],[-1.447,.214],[-1.381,.211],[-1.328,.115],[-1.316,.099]])
  course(w.trim.stone,face,f,l,r,y,[[-.787,.077],[-.756,.203],[-.695,.204],[-.661,.177]])
  w.body.iron.box(lead,f,(l+r)*.5,y+.026,.374,r-l+.086,.067,.948)
}

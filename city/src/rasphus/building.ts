import type {Group} from 'three'
import {Batch, type Frame} from '../geometry'
import {Work,wall,sides,shifted,cornice,type Wall} from '../mason'
import {course,rod} from '../moulding'
import {glass,mezzanine,warehouse} from '../windows'
import {pt} from './site'

export const chalk=0xded1b4, bone=0xb9a68b, red=0x9d543e, iron=0x443b32,
  sill=0x897262, coal=0x3e3530, ochre=0xc89155, timber=0x795237

export class Works{
  main=new Work()
  joinery=new Work()
  trim=new Work()
  shell=new Batch()
  finish(parent:Group,name:string,x:number,n:number){
    const p=pt(x,n)
    this.main.finish(parent,name,p,546)
    this.joinery.finish(parent,name+' · karme',p,183)
    this.trim.finish(parent,name+' · smedejern',p,139)
  }
}

export function grille(w:Works,g:Frame,x:number,y:number,width:number,h:number,n=-.076){
  const b=w.joinery.iron,metal=w.trim.iron
  const count=Math.floor(width/.167)
  for(let i=1;i<=count;i++){
    const u=x+width*(i/(count+1)-.5)
    b.box(iron,g,u,y+h*.5,n,.032,h+.05,.031)
  }
  for(const a of h>1.3?[.28,.738]:[.533]){
    const v=y+h*a
    b.box(iron,g,x,v,n+.023,width+.047,.037,.036)
    for(const s of sides){
      const u=x+s*(width*.5-.028)
      metal.box(iron,g,u,v,n+.036,.076,.084,.037)
      rod(metal,0x76513a,g.pos(u,v,n+.051),g.pos(u,v,n+.071),.015,6)
    }
  }
}

export type Light={
  x:number
  y:number
  h:number
  width:number
  grille?:boolean
  colour?:number
  room?:number
  open?:boolean
}
export function window(w:Works,g:Frame,a:Light,id:number){
  const {x,y,h,width,colour=0x79614b,room=h<1.26?mezzanine:warehouse}=a
  const p=g.pos,l=x-width*.5,r=x+width*.5,t=y+h
  const main=w.main.stone,b=w.joinery.wood
  const n=a.grille?-.263:-.152
  for(const u of [l,r])main.quad(0xa69a81,p(u,y,0),p(u,t,0),p(u,t,n),p(u,y,n))
  main.quad(0x887563,p(l,t,0),p(r,t,0),p(r,t,n),p(l,t,n))
  main.box(sill,g,x,y-.054,(n+.091)*.5,width+.113,.114,-n+.182)
  if(a.open){
    w.main.wood.box(0x261d17,g,x,1.574,-2.047,width+1.972,3.519,.121)
    for(const s of sides)w.main.stone.box(0x786754,g,x+s*(width*.5+.369),1.52,-1.035,.119,3.246,2.025)
    w.main.wood.box(0x352821,g,x,2.93,-1.042,width+1.118,.143,2.025)
    grille(w,g,x,y,width,h,-.127)
    return
  }
  glass(w.main.panes,colour,id,p(l,y,n),p(l,t,n),p(r,t,n),p(r,y,n),room,true)
  for(const u of [l+.031,r-.031,x])b.box(colour,g,u,y+h*.5,n+.02,.057,h,.073)
  for(const v of [y+.031,t-.031])b.box(colour,g,x,v,n+.023,width,.062,.066)
  if(h>1.25)b.box(colour,g,x,y+h*(room===warehouse?.5:.659),n+.023,width,.057,.063)
  if(a.grille)grille(w,g,x,y,width,h)
}

export function base(w:Works,g:Frame,l:number,r:number,c=0x776a5e,h=.545){
  course(w.main.stone,c,g,l,r,h,[[-h-.11,-.167],[-h-.11,.068],[-.103,.068],
    [-.091,.089],[-.053,.089],[.012,.013],[.012,-.067]])
}

type Row={bottom:number; height:number; width:number; bars?:boolean; palette?:number; room?:number;open?:number}
type Front={eave:number;tone:number;kind?:Wall;rows:Row[];start?:number;foot?:number;
  id?:number;omit?:(row:number,bay:number)=>boolean;classical?:boolean;plinth?:boolean;trim?:number}

export function elevation(w:Works,g:Frame,length:number,bays:number|number[],opts:Front){
  const {eave,tone,kind='render',rows,start=0,foot=-.087,
    id=71,omit,classical=false,plinth=true,trim=chalk}=opts
  const at=typeof bays==='number'?Array.from({length:bays},(_,i)=>(i+.5)*length/bays):bays
  const f=shifted(g,start,0)
  const b=w.main.get(kind)
  let bottom=foot
  for(const [j,{bottom:y,height:h,width,bars,palette,room,open}] of rows.entries()){
    wall(b,tone,f,0,length,bottom,y)
    let l=0
    for(const [i,x] of at.entries()){
      if(omit?.(j,i))continue
      wall(b,tone,f,l,x-width*.5,y,y+h)
      window(w,f,{x,y,h,width,grille:bars,colour:palette,room,open:i===open},id+i+57*j)
      l=x+width*.5
    }
    wall(b,tone,f,l,length,y,y+h)
    bottom=y+h
  }
  wall(b,tone,f,0,length,bottom,eave+.09)
  if(plinth)base(w,f,0,length,0x827063,Math.min(.577,(rows[0]?.bottom??.941)-.186))
  if(trim)cornice(w.main,f,length,eave,trim,classical)
}

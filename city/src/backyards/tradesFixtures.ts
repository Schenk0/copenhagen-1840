import {Group,type Material,type Mesh,type Object3D} from 'three'
import {Batch,frame,type Frame,type P,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import type {Work} from '../mason'
import {solid} from '../materials'
import {dress} from '../models'
import type {Activity} from '../people'
import {rectangle,stand} from '../placement'
import {groundContact} from '../traffic'
import {prop} from '../world'

export const oak=0x875a36,umber=0x503425,iron=0x423e35,brass=0xc5934a,bone=0xeeddb6
export const unit=frame([0,0],1,0)
const timberPaint=[0x455b52,0x76513a,0x63372a,0x47483d,0x485763,0x8e5736]

// The work surface and the stock shelf exchange sides between yards.
export function setting(work:Work,f:Frame,seed:number){
  const rnd=random(Math.imul(151541,seed+7849))
  const s=rnd()<.5?1:-1
  const shift=.843+rnd()*.074
  const x=2.547-.494*s,side=2.547+s*(2.547-shift)
  const n=-1.482-rnd()*.266
  const put=dress(f)
  function occupy(u:number,v:number,width:number,depth:number,contact=.618){
    prop(rectangle(f,u,v,width,depth))
    groundContact(f.point(u,v),Math.atan2(f.dz,f.dx),width,depth,contact)
  }
  function table(u:number,v:number,width:number,height=.914,depth=.752){
    put('table',u,0,v,0,[width/1.1344,height/.7995,depth/.706])
    occupy(u,v,width*.946,depth*.962,.389)
    return height
  }
  function actor(u:number,v:number,look:number,toward:number,id:number,action:Activity){
    onDuty(f.point(u,v),f.point(look,toward),id,action)
  }
  return {work,f,s,x,side,n,rnd,put,set:stand(f),occupy,table,actor,
    paint:timberPaint[Math.floor(rnd()*timberPaint.length)],phase:rnd()*11.3}
}
export type Shop=ReturnType<typeof setting>

// A shelf can carry different articles on every tier without multiplying
// the number of submitted objects. The articles use the city's stock.
export function shelves({work,f,paint,occupy}:Shop,x:number,n:number,width:number,levels:number[],depth=.449){
  const high=levels[levels.length-1]+.183
  for(const s of [-1,1]){
    const u=x+s*(width*.5-.062)
    work.wood.box(paint,f,u,high*.5,n-.147,.096,high,.102)
    work.wood.box(umber,f,u,.091,n,.136,.18,depth+.092)
    work.wood.box(oak,f,u,.453,n+.162,.083,.786,.077)
  }
  for(const y of levels){
    work.wood.box(paint,f,x,y-.044,n,width,.087,depth)
    work.wood.box(umber,f,x,y+.079,n-depth*.48,width,.143,.044)
  }
  occupy(x,n,width,depth+.032)
}

type Tick=(time:number,dt:number,distance2:number)=>void
type Part={root:Group;at:P;update:Tick}
const parts:Part[]=[]

// Build a moving part once and share its geometry across the neighbourhoods.
export function component(make:(b:Batch)=>void,material:Material=solid){
  let master:Mesh|undefined
  return (parent:Object3D,x=0,h=0,n=0)=>{
    if(!master){
      const b=new Batch()
      make(b)
      master=b.mesh(new Group(),material)!
    }
    const m=master.clone()
    m.position.set(x,h,-n)
    parent.add(m)
    return m
  }
}

export function animate({work,f}:Shop,x:number,h:number,n:number,build:(parent:Group,at:P)=>Tick){
  const root=new Group()
  const at=f.point(x,n)
  root.position.set(at[0],h,at[1])
  root.rotation.y=-Math.atan2(f.dz,f.dx)
  root.visible=false
  work.group.add(root)
  parts.push({root,at,update:build(root,at)})
}

export function updateTrades(pos:P,time:number,dt:number){
  for(const {root,at,update}of parts){
    const dx=pos[0]-at[0],dz=pos[1]-at[1]
    const d2=dx*dx+dz*dz
    root.visible=d2<43*43
    if(root.visible)update(time,dt,d2)
  }
}

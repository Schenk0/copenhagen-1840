import {crownGlass,floorboards,whitewash} from './interiorMaterials'
import {sheet} from './sheet'
import * as T from 'three'
import { Batch, type Frame, type P, type V, frame } from './geometry'
import { metal, stone, honed, graniteSetts, timber, redBrick, yellowBrick, masonry } from './siding'
import { tiles } from './facade'
import { glass, glazing } from './windows'
import { course, raised, rod } from './moulding'
import { channel,gutter } from './gutter'
import { solid,paint } from './materials'
import { dress,loadModel } from './models'
import { playing,read } from './delivery'
import towers from '../assets/skyline/towers.glb'

const materials={red:redBrick,straw:yellowBrick,render:masonry,wood:timber,stone,honed,graniteSetts,iron:metal,roof:tiles,sheet,
  crownGlass,floorboards,whitewash,windows:glazing,water:channel,chips:solid}
export type Wall='red'|'straw'|'render'|'stone'
type Craft=keyof typeof materials
export const sides=[-1,1]
const projects:{at:P;far:number;group:T.Group}[]=[]

// The skyline uses the same world coordinates as the street masonry.
// Hand each exterior over at its own sight distance, including in the water.
export function skyline(parent:T.Group,opening=false){
  const distant=new T.Group()
  const pairs:{near:T.Group;far:T.Mesh}[]=[]
  const clay=new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide,userData:{outdoors:true}})
  parent.add(distant)
  const data=opening?read(towers,'high'):playing.then(()=>read(towers,'low'))
  const ready=data.then(bytes=>loadModel(bytes)).then(kit=>{
    for(const shape of [...kit.children]){
      if(!(shape instanceof T.Mesh))continue
      const project=projects.find(p=>p.group.name===shape.userData.name)
      if(!project)throw new Error('Unmatched roof '+shape.name)
      shape.material=clay
      shape.userData.fixedWorld=true
      shape.visible=false
      pairs.push({near:project.group,far:shape})
      distant.add(shape)
    }
  }).catch(error=>console.warn('Missing distant landmarks',error))
  function show(reach:number){
    distant.visible=reach>0
    if(distant.visible)for(const {near,far} of pairs)far.visible=!near.visible
  }
  return {show,ready:opening?ready:Promise.resolve()}
}

export function updateCraft([x,z]:P){
  for(const {at,far,group} of projects)group.visible=(at[0]-x)**2+(at[1]-z)**2<far*far
}

// Keep one set of buffers per material and building group. Lightweight
// walls, windows and roofs remain at distance. Joinery is only seen close.
export class Work {
  constructor(private readonly masonry:'stone'|'honed'='stone'){}
  private batches=new Map<Craft,Batch>()
  group=new T.Group()
  get(key:Craft){
    let b=this.batches.get(key)
    if(!b){b=new Batch();this.batches.set(key,b)}
    return b
  }
  finish(parent:T.Group,name:string,at:P,far=430){
    for(const [key,b] of this.batches){
      const mesh=b.mesh(this.group,materials[key],key!=='crownGlass'&&key!=='windows'&&key!=='water'&&key!=='chips')
      if(mesh)mesh.name=name+' '+key
    }
    this.group.userData.fixedWorld=true
    this.group.name=name
    this.group.matrixAutoUpdate=false
    projects.push({at,far,group:this.group})
    parent.add(this.group)
  }
  get wood(){return this.get('wood')}
  get stone(){return this.get(this.masonry)}
  get iron(){return this.get('iron')}
  get roof(){return this.get('roof')}
  get panes(){return this.get('windows')}
  drain(f:Frame,width:number,door:number,seed:number){
    gutter(this.wood,this.stone,this.get('water'),this.get('chips'),f,width,door,seed)
  }
}

export const shifted=(f:Frame,u:number,n:number)=>frame(f.point(u,n),f.dx,f.dz)

export function wall(b:Batch,c:number,{pos}:Frame,l:number,r:number,base:number,top:number,n=0){
  if(r<=l||top<=base)return
  const a=pos(l,base,n),d=pos(l,top,n),e=pos(r,top,n),g=pos(r,base,n)
  // The unmarked UV range at 20 selects continuous limewash. The
  // hand-modelled walls have their own reveals and window placements.
  const lo=20.1+base*.276,hi=20.1+top*.276
  b.tri(c,a,d,e,[l*.37,lo],[l*.37,hi],[r*.37,hi])
  b.tri(c,a,e,g,[l*.37,lo],[r*.37,hi],[r*.37,lo])
}

export function legend(b:Work,f:Frame,x:number,h:number,n:number,w:number,y:number,lines:string[],dark=false){
  const map=paint(1024,256,g=>{
    g.fillStyle=dark?'#3c392d':'#242b27'
    g.fillRect(0,0,1024,256)
    const col=g.createLinearGradient(0,24,0,229)
    col.addColorStop(0,'#deb575')
    col.addColorStop(.4,'#ffe8b6')
    col.addColorStop(1,'#b98540')
    g.fillStyle=g.strokeStyle=col
    g.lineWidth=7
    g.strokeRect(12,11,1000,234)
    g.lineWidth=2
    g.strokeRect(22,21,980,214)
    g.textBaseline='middle'
    g.textAlign='center'
    g.font='bold '+(lines.length>1?94:153)+'px Georgia, serif'
    lines.forEach((s,i)=>g.fillText(s,512,132+(i-(lines.length-1)*.5)*103,937))
  },14)
  const v=new Batch()
  const at=(u:number,z:number)=>f.pos(x-u*w,h+z*y,n+.006)
  v.quad(0xffffff,at(-.5,-.5),at(-.5,.5),at(.5,.5),at(.5,-.5))
  v.mesh(b.group,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.637}),false)
  b.wood.box(0x392c21,f,x,h,n-.045,w+.061,y+.049,.095)
}

export function archFace(f:Frame,x:number,spring:number,rx:number,ry:number){
  return (angle:number,extra:number,n:number)=>f.pos(x+Math.cos(angle)*(rx+extra),spring+Math.sin(angle)*(ry+extra),n)
}

// Bedded voussoirs follow a true opening. The keystone is proud of the ring.
export function arch(b:Batch,c:number,at:ReturnType<typeof archFace>,offset:number,w:number,n:number,d:number,blocks=15,level=0){
  const count=blocks*3
  const rise=level===0?.049:0
  for(let i=0;i<count;i++){
    const block=Math.floor(i/3)
    const key=block===(blocks-1)/2 && !level
    const a=i*Math.PI/count+(i%3===0?.0021:0),e=(i+1)*Math.PI/count-(i%3===2?.0021:0)
    const cut=key?offset-rise:offset
    const r=offset+w+(key?.087:0)
    const face=n+d+(key?.064:0)
    const l=at(a,cut,n),m=at(e,cut,n),p=at(a,cut,face),q=at(e,cut,face)
    const u=at(a,r,face),v=at(e,r,face)
    b.quad(c,l,m,q,p)
    b.quad(c,p,q,v,u)
    b.quad(c,u,v,at(e,r,n),at(a,r,n))
    if(i%3===0)b.quad(c,l,p,u,at(a,r,n))
    if(i%3===2)b.quad(c,m,q,v,at(e,r,n))
  }
}

export function bead(b:Batch,c:number,at:ReturnType<typeof archFace>,extra:number,n:number,diameter:number,steps=24){
  for(let i=0;i<steps;i++){
    const a=Math.PI*i/steps,e=Math.PI*(i+1)/steps
    b.quad(c,at(a,extra,n),at(e,extra,n),at(e,extra,n+diameter),at(a,extra,n+diameter))
    b.quad(c,at(a,extra,n+diameter),at(e,extra,n+diameter),at(e,extra+diameter,n+diameter),at(a,extra+diameter,n+diameter))
    b.quad(c,at(a,extra+diameter,n+diameter),at(e,extra+diameter,n+diameter),at(e,extra+diameter,n),at(a,extra+diameter,n))
  }
}

export type Opening={x:number;w:number}
type Casement={x:number;width:number;y:number;h:number;id:number;frame:number;room?:number;small?:boolean;arch?:boolean;trim?:number}

export function sash(main:Work,fine:Work,f:Frame,light:Casement){
  const {x,width,y,h,id,frame:colour,room=-1,small=true,arch:curve,trim}=light
  const {pos}=f
  const low=y,top=y+h,mid=y+h*.5
  const l=x-width/2,r=x+width/2
  // Individual reveals behind the front arris and a weathered projecting sill.
  const recess=-.157
  for(const u of [l,r]){
    main.stone.quad(0xb9a797,pos(u,low,0),pos(u,top,0),pos(u,top,recess),pos(u,low,recess))
  }
  main.stone.quad(0xa09888,pos(l,top,0),pos(r,top,0),pos(r,top,recess),pos(l,top,recess))
  main.stone.box(0xb8a894,f,x,low-.061,-.013,width+.201,.127,.319)
  const n=recess+.015
  glass(main.panes,colour,id,pos(l,low,n),pos(l,top,n),pos(r,top,n),pos(r,low,n),room,small)
  const bar=low+h*.659
  const wood=fine.wood
  for(const s of sides){
    const u=x+s*(width*.5-.031)
    wood.box(colour,f,u,mid,n+.01,.058,h,.067)
    wood.box(colour,f,u-s*.049,mid,n+.03,.019,h,.036)
    if(h>1.91){
      for(const level of [.144,.542,.901])fine.iron.box(0x474239,f,u,low+h*level,n+.048,.022,.118,.028)
    }
  }
  for(const v of [low+.042,bar,top-.036])wood.box(colour,f,x,v,n+.024,width,.066,.059)
  wood.box(colour,f,x,mid,n+.024,.053,h,.073)
  wood.box(colour,f,x,mid,n+.061,.024,h,.016)
  fine.stone.box(0x867969,f,x,low-.134,.041,width+.14,.023,.174)
  if(trim){
    for(const s of sides){
      const u=x+s*(width*.5+.073)
      raised(fine.stone,trim,f,u,mid,.015,.15,h+.078,.095,.024)
      fine.stone.box(trim,f,u+s*.051,mid,.118,.032,h+.032,.048)
    }
    main.stone.box(trim,f,x,top+.068,.047,width+.336,.157,.115)
    main.stone.box(trim,f,x,low-.103,.079,width+.412,.127,.199)
    if(curve){
      const at=archFace(f,x,top,width*.455,.371)
      for(let j=0;j<20;j++){
        const a=j*Math.PI/20,d=(j+1)*Math.PI/20
        fine.stone.tri(trim,pos(x,top,.131),at(a,0,.131),at(d,0,.131))
      }
      arch(fine.stone,trim,at,0,.111,0,.171,9,1)
      bead(fine.stone,trim,at,.072,.149,.054,22)
      bead(fine.stone,0x94826b,at,-.069,.133,.029,22)
      raised(fine.stone,0xbca687,f,x,top+.179,.139,.161,.218,.048,.026)
      for(const s of sides){
        const u=x+s*(width*.5+.023)
        fine.stone.box(trim,f,u,top+.093,.078,.439,.158,.18)
        fine.stone.box(trim,f,u,top+.175,.111,.48,.048,.225)
      }
    }
  }
}

export function shutters(b:Work,f:Frame,x:number,y:number,width:number,h:number,colour:number){
  for(const s of sides){
    const u=x+s*width*.762
    for(let i=-1;i<=1;i++)b.wood.box(colour,f,u+i*width*.163,y+h*.5,.087,width*.156,h,.078)
    for(const dy of [.156,.862]){
      const v=y+dy*h
      b.wood.box(colour,f,u,v,.13,width*.491,.114,.044)
      b.iron.box(0x413932,f,u-s*.081,v,.167,width*.383,.037,.026)
      b.iron.box(0x413932,f,u-s*width*.231,v,.151,.041,.203,.053)
    }
  }
}

export function plankDoor(b:Work,f:Frame,x:number,w:number,bottom:number,h:number,tone:number){
  const top=bottom+h,n=.061
  const count=Math.max(5,Math.round(w/.148))
  b.wood.box(0x28221c,f,x,top-h/2,.017,w,h,.064)
  for(let i=0;i<count;i++)b.wood.box(tone,f,x+w*((i+.5)/count-.5),top-h/2,n,w/count-.004,h,.074)
  for(const s of sides){
    b.wood.box(0x59412c,f,x+s*(w/2+.033),top-h/2,n+.041,.135,h+.065,.142)
    for(const y of [bottom+.241,top-.257]){
      b.iron.box(0x423629,f,x+s*w*.363,y,n+.064,w*.317,.053,.035)
      b.iron.box(0x443b32,f,x+s*w*.509,y,n+.089,.053,.164,.073)
      for(const d of [.249,.386,.455])rod(b.iron,0x524032,f.pos(x+s*w*d,y,.139),f.pos(x+s*w*d,y,.161),.013,5)
    }
  }
  b.wood.box(0x57412a,f,x,top+.078,n+.026,w+.248,.149,.168)
  b.wood.box(0x51321e,f,x,top-h*.5,n+.051,.058,h,.037)
  if(bottom>.21){
    for(let i=0;i<3;i++){
      const step=bottom*(1-i/3)
      b.stone.box(0x938873,f,x,step/2,.212+i*.212,w+.406,step,.324)
    }
  }
  dress(f)('latch',x-.09,bottom+.928,.136)
}

export function cornice(b:Work,f:Frame,w:number,y:number,c:number,formal=false){
  const p:P[]=formal?[
    [-.59,-.068],[-.59,.094],[-.512,.108],[-.493,.158],[-.44,.162],
    [-.39,.108],[-.214,.108],[-.211,.236],[-.138,.254],[-.067,.389],
    [-.015,.412],[.042,.415],[.108,.469],[.121,-.068]
  ]:[[-.311,-.057],[-.311,.088],[-.265,.088],[-.237,.136],[-.159,.162],[-.065,.283],[.024,.304],[.024,-.062]]
  course(b.stone,c,f,-.039,w+.036,y,p)
  if(formal){
    const count=Math.round(w/.286)
    for(let i=0;i<count;i++)b.stone.box(c,f,(i+.5)*w/count,y-.284,.173,.139,.142,.135)
  }
}

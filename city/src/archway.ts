import { along,dist,frame,type Frame,type V } from './geometry'
import {type Wing} from './courts'
import { type Work,arch,archFace,bead,sides,wall } from './mason'
import {course,raised,rod} from './moulding'
import { dress } from './models'
import { prop, overheadGate } from './world'

const iron=0x493d31
const soot=0x907c62
const ochre=0xcbb699
const sand=0xd4c19e
const ash=0x59412c

export function leaf(b:Work,side:Frame,w:number,y:number,colour:number,s:number){
  const u=w/2
  const {pos}=side
  const count=Math.round(w/.151)
  for(let i=0;i<count;i++){
    const x=(i+.5)*w/count
    b.wood.box(colour,side,x,(y+.055)/2,0,w/count-.004,y-.055,.069)
    b.wood.box(0x291e17,side,x+.5*w/count,(y+.055)/2,0,.013,y-.055,.034)
  }
  for(const z of [-.053,.053]){
    const face=z>0?1:-1
    for(const x of [.083,w-.084])b.wood.box(colour,side,x,y/2+.033,z,.133,y-.089,.068)
    for(const h of [.181,.89,y-.122])b.wood.box(colour,side,u,h,z,w-.25,.156,.064)
    if(face===s){
      for(const [mid,length] of [[.527,.468],[.5*y+.393,y-1.339]]){
        raised(b.wood,colour,side,u,mid,z*face-.014,w-.456,length,.04,.019)
      }
    }
    for(const h of [.322,y-.245]){
      b.iron.box(iron,side,w*.373,h,face*.094,w*.864,.056,.031)
      const q=w*.832
      b.iron.quad(iron,pos(q-.094,h-.042,face*.115),pos(q-.023,h-.067,face*.115),
        pos(q+.024,h,face*.115),pos(q-.023,h+.068,face*.115))
      for(let j=0;j<4;j++){
        const x=(.07+.208*j)*w
        rod(b.iron,iron,pos(x,h,face*.11),pos(x,h,face*.124),.014)
      }
      rod(b.iron,iron,pos(.005,h-.095,.0),pos(.005,h+.095,.0),.044,9)
    }
    b.iron.box(iron,side,w-.197,1.219,z*1.78,.197,.281,.036)
    b.iron.box(iron,side,w-.18,1.228,z*2.35,.043,.072,.077)
    for(let i=0;i<16;i++){
      const ring=(j:number)=>pos(w-.18+.068*Math.cos(Math.PI*j/8),1.16+.078*Math.sin(Math.PI*j/8),z*2.96)
      rod(b.iron,0x80613c,ring(i),ring(i+1),.012,5)
    }
  }
  const {point}=side
  prop([point(.022,-.093),point(w,-.093),point(w,.093),point(.022,.093)])
}

/** Hang the leaves from the two jambs. Positive swing opens into the yard. */
export function hang(b:Work,f:Frame,x:number,span:number,h:number,depth:number,angle:number,colour:number){
  for(const s of sides){
    const from=f.point(x+s*(span*.5-.093),-depth)
    const dir=-s*Math.cos(angle+.039*s),inside=Math.sin(angle+.039*s)
    const side=frame(from,f.dx*dir-f.dz*inside,f.dz*dir+f.dx*inside)
    leaf(b,side,span*.5-.066,h,colour,s)
  }
}

function facing(main:Work,fine:Work,f:Frame,x:number,w:number,h:number,rise:number,grand:boolean,paint:number){
  const {pos}=f
  const outer=grand?.51:.269
  const lip=grand?.224:.149
  const at=archFace(f,x,h,w*.5,rise)
  // The head is a half ellipse built into the surrounding wall.
  for(let i=0;i<36;i++){
    const a=at(Math.PI*i/36,0,-.006),c=at(Math.PI*(i+1)/36,0,-.006)
    const y=h+rise+.006
    main.stone.quad(paint,a,c,[c[0],y,c[2]],[a[0],y,a[2]])
  }
  arch(main.stone,paint,at,.0,outer,-.018,lip,grand?19:13)
  bead(fine.stone,soot,at,.063,lip-.026,.019)
  bead(fine.stone,paint,at,outer-.066,lip-.029,.068)
  for(const s of sides){
    const u=x+s*(w+outer)*.5
    main.stone.box(paint,f,u,h/2,.056,outer,h,.163)
    const stones=grand?9:7
    for(let i=0;i<stones;i++){
      const cy=h/stones*(i+.5)
      raised(main.stone,i<2?0xa38f75:paint,f,u,cy,.021,outer,h/stones-.008,lip-.024,.009)
      fine.stone.box(grand?ochre:0x9c8b74,f,u+s*(outer*.5-.054),cy,lip,.076,h/stones-.01,.036)
    }
    const l=u-outer*.5-.087,v=u+outer*.5+.087
    course(main.stone,paint,f,l,v,h,[[-.146,0],[-.146,lip],[-.093,lip+.071],[-.024,lip+.093],[.057,lip+.092],[.068,-.01]])
    course(fine.stone,sand,f,l-.042,v+.042,h,[[.048,.013],[.048,lip+.077],[.072,lip+.115],[.094,lip+.116],[.103,.01]])
    main.stone.box(0x92806c,f,u,.279,.124,outer+.079,.558,.291)
    // Sloping wheel guards prevent iron tyres cutting into the jambs.
    main.stone.post(0x807467,f.point(u-s*outer*.466,.22),-.025,.525,.201,.106,11)
    main.stone.post(0x998e7c,f.point(u-s*outer*.466,.22),.524,.608,.106,.019,11)
  }
  if(grand){
    for(const s of sides){
      const u=x+s*(w*.5+outer+.149)
      raised(main.stone,paint,f,u,h*.51,0,.315,h+.102,.248,.041)
      fine.stone.box(paint,f,u,h+.036,.173,.536,.192,.348)
      for(let j=-1;j<2;j++)fine.stone.box(0xbeac92,f,u+j*.066,h*.55,.248,.028,h*.794,.024)
      main.stone.box(0xad9b7f,f,u,.293,.128,.446,.576,.383)
    }
  }
  // Nail heads and the end grain on an oak transom.
  main.wood.box(0x59402a,f,x,h-.039,-.227,w,.121,.189)
  for(let i=0;i<9;i++){
    const u=x+w*((i+.5)/9-.5)
    rod(fine.iron,0x4e3b2b,pos(u,h-.037,-.146),pos(u,h-.037,-.113),.018)
  }
}

export function through(main:Work,fine:Work,wing:Wing,spring:number,rise:number,grand=false,colour=0x474739,openSide?:1|-1){
  const [a,b,c,d]=wing.p
  if(!wing.gate)return
  const [x,t,w]=wing.gate
  const front=along(a,b),rear=along(d,c)
  overheadGate([front.point(x-w/2,.27),front.point(x+w/2,.27),rear.point(t+w/2,-.25),rear.point(t-w/2,-.25)],spring-.108)
  facing(main,fine,front,x,w,spring,rise,grand,0xcab69a)
  facing(main,fine,along(c,d),dist(c,d)-t,w,spring,rise,false,0xc3b498)
  const near=archFace(front,x,spring,w*.5,rise)
  const far=archFace(rear,t,spring,w*.5,rise)
  const at=(theta:number,q:number,thick=0):V=>{
    const a=near(theta,thick,0),b=far(theta,thick,0)
    return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q]
  }
  for(let j=0;j<32;j++){
    const l=Math.PI*j/32,r=Math.PI*(j+1)/32
    main.stone.quad(0xb9ac94,at(l,0),at(r,0),at(r,1),at(l,1))
    for(const section of [.184,.488,.796]){
      main.stone.quad(ochre,at(l,section,-.053),at(r,section,-.053),at(r,section+.024,-.053),at(l,section+.024,-.053))
      for(const h of [section,section+.024])main.stone.quad(ochre,at(l,h,-.053),at(r,h,-.053),at(r,h),at(l,h))
    }
  }
  for(const s of sides){
    if(s===openSide)continue
    const A=front.point(x+s*w/2,0),B=rear.point(t+s*w/2,0)
    const f=s===-1?along(A,B):along(B,A),length=dist(A,B)
    wall(main.stone,0xb3a282,f,0,length,.0,spring)
    main.stone.box(0x7d7466,f,length/2,.237,.021,length,.456,.082)
    main.wood.box(ash,f,length/2,spring-.092,.031,length,.136,.096)
    for(const q of [.184,.488,.796]){
      const u=s===-1?(q+.012)*length:(1-q-.012)*length
      main.stone.box(0xbba888,f,u,spring*.5,.033,.024*length,spring,.079)
      for(const cap of [.337,spring-.216])main.stone.box(0x9d8b72,f,u,cap,.05,.024*length+.092,.125,.11)
    }
    // A solid recessed wicket at the side of the covered way.
    const u=length*(s>0?.339:.664)
    const bottom=.232
    main.stone.box(0x8e8477,f,u,.104,.138,1.384,.22,.355)
    main.wood.box(0x382a23,f,u,1.343,.02,1.266,2.252,.068)
    main.wood.box(colour,f,u,1.338,.065,1.147,2.145,.052)
    for(const t of sides){
      for(const v of [.661,1.591,2.178]){
        const h=v<1?.474:v>2?.262:.695
        raised(fine.wood,0x2d221d,f,u+t*.25,v,.083,.446,h,.013,.004)
        raised(fine.wood,colour,f,u+t*.25,v,.092,.424,h-.026,.029,.012)
      }
      fine.wood.box(ash,f,u+t*.591,1.332,.079,.095,2.261,.136)
    }
    fine.wood.box(ash,f,u,2.491,.082,1.33,.115,.149)
    dress(f)('latch',u+.318,bottom+.941,.101)
    const lamp=f.pos(length*(s>0?.707:.277),2.651,.131)
    const anchor=f.pos(length*(s>0?.707:.277),2.651,0)
    rod(fine.iron,iron,anchor,lamp,.017)
    dress(f)('lantern',length*(s>0?.707:.277),2.216,.143,.431,.854)
  }
  hang(fine,front,x,w,spring-.103,.26,Math.PI*.512,colour)
}

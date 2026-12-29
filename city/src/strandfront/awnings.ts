import type {Front} from '../designs'
import {lights,windowWidth} from '../facade'
import type {Batch} from '../geometry'
import type {MarketCloth,ClothPoint} from '../marketCloth'
import {rod} from '../moulding'
import {shade} from '../shop'

// The single-window screens and the wider shop awnings share one cloth mesh.
// A pin at each jamb carries the outer rail, so the loose hem can move
// independently of the triangle between wall and rail.
function screen(iron:Batch,cloth:MarketCloth,front:Front,i:number,j:number,drop:number){
  const {face,bw,seed,h,base,floors}=front
  const {pos}=face
  const x=bw*(i+.5),w=2*windowWidth(bw)+.286
  const top=lights(base,(h-base)/floors,j,floors).head+.157
  const reach=drop<1?.934:drop*.736,rear=.183
  const span=Math.hypot(reach,drop)
  const k=seed+3*i+j
  const colour={
    field:[0xe6d9c0,0xeee4d0,0xe3cfaa,0xe4d7ba][k%4],
    trim:[0x71503d,0x505c52,0x875d49][k%3],
    braid:k%2,
  }
  for(const s of [-1,1]){
    const u=x+s*w*.5
    const tip=pos(u,top-drop,rear+reach)
    rod(iron,0x4a4132,pos(u,top-drop-.175,.04),tip,.021)
    rod(iron,0x826447,pos(u,top,rear),tip,.011)
    iron.box(0x65523a,face,u,top+.015,.092,.063,.078,.204)
  }
  for(const v of [0,1]){
    const at=(s:number)=>pos(x+s*(w*.5+.053),top-drop*v+.008,rear+reach*v)
    rod(iron,0x816347,at(-1),at(1),.033)
  }
  const point=(u:number,v:number,t=0):ClothPoint=>{
    const a=Math.sin(u*Math.PI),loose=Math.sin(v*Math.PI)*a
    const fold=Math.sin(u*29+k)*.009+Math.cos(u*47-2*v)*.014
    const sag=(.099+fold)*loose+.13*t
    const y=top-drop*v-sag+.017+fold*a*t
    const n=rear+reach*v+(.039+.013*Math.cos(21*u))*t
    return {p:pos(x+w*(u-.5),y,n),grain:[u*w,span*v+.13*t],slack:.215*loose+t*(.24+.19*a),hem:(1-v)*span+.13*(1-t)}
  }
  cloth.patch(14,6,w,colour,point)
  cloth.patch(14,2,w,colour,(u,t)=>point(u,1,t))
}

export function awnings(iron:Batch,cloth:MarketCloth,front:Front){
  if(front.door>=0)shade(front,cloth,iron)
  const pull=(i:number,j:number,drop:number)=>screen(iron,cloth,front,i,j,drop)
  switch(front.key){
    case 'Strand:4':
      pull(4,3,.89)
      pull(3,0,1.38)
      pull(4,0,1.021)
      break
    case 'Strand:7':pull(4,2,.61);pull(2,0,1.194);break
    case 'Strand:9':pull(1,1,1.51);pull(1,2,1.63);break
    case 'Strand:11':
      for(let i=0;i<2;i++){
        pull(i,2,1.54-i*.136)
        pull(i,3,1.39+i*.089)
      }
      break
    case 'Strand:12':pull(0,1,1.346);pull(1,1,1.571);break
    case 'Strand:14':pull(4,0,1.51);pull(5,0,1.285);break
  }
}

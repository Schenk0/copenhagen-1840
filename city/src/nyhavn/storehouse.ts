import type {Frame} from '../geometry'
import {sides,wall} from '../mason'
import {rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {glass,warehouse} from '../windows'
import {iron,shadow} from '../holmen/stonework'
import {pine,plank,tar} from '../holmen/yard/exterior'
import {face,type House} from '../holmen/yard/plan'

const oak=0x5a402f

export function casement({body,trim}:YardWork,f:Frame,o:Hole,id:number,colour:number){
  const {x,y,w,h}=o,p=f.pos
  const l=x-w*.5,r=x+w*.5
  recess(body.stone,f,o,shadow,.181)
  glass(body.panes,colour,id,p(l,y,-.177),p(l,y+h,-.177),p(r,y+h,-.177),p(r,y,-.177),warehouse,true)
  body.wood.box(0x584735,f,x,y-.042,-.058,w+.188,.108,.392)
  for(const a of [l+.024,x,r-.024])trim.wood.box(colour,f,a,y+h*.5,-.129,.052,h,.111)
  for(const z of [y+.031,y+h*.613,y+h-.026])trim.wood.box(colour,f,x,z,-.107,w,.055,.128)
}

export function shutter({body,trim}:YardWork,f:Frame,o:Hole,c:number){
  const {x,y,w,h}=o
  recess(body.stone,f,o,0x6a5139,.614)
  wall(body.wood,0x211c13,f,x-w*.5,x+w*.5,y,y+h,-.601)
  for(const s of sides){
    const u=x+s*(w*.743+.024)
    for(let i=0;i<5;i++)body.wood.box(c,f,u+(i-2)*w*.096,y+h*.5,.091,w*.095,h-.015,.079)
    for(const z of [y+.261,y+h-.221]){
      trim.wood.box(c,f,u,z,.139,w*.481,.123,.051)
      trim.iron.box(iron,f,u-.065*s,z,.17,w*.406,.046,.023)
    }
    beam(trim.wood,c,f.pos(u-w*.202*s,y+.228,.138),f.pos(u+w*.192*s,y+h-.211,.138),.054,.129)
  }
  body.wood.box(tar,f,x,y-.036,.131,w+.318,.104,.468)
}

export type Hoist={f:Frame;x:number;y:number;n:number;land:number}

export function winch({body,trim}:YardWork,f:Frame,x:number,h:number,n:number){
  const p=f.pos
  beam(body.wood,oak,p(x,h,-.108),p(x,h,n+.362),.214,.228,.029)
  beam(body.wood,pine,p(x,h+.636,-.107),p(x,h+.023,n-.137),.139,.165)
  for(const s of sides){
    beam(trim.wood,tar,p(x+s*.587,h,-.061),p(x+s*.064,h,n*.681),.093,.138)
    trim.iron.box(iron,f,x+s*.112,h-.129,n,.048,.436,.148)
  }
  rod(trim.iron,iron,p(x-.187,h-.252,n),p(x+.187,h-.252,n),.034)
  rod(body.wood,0x835b35,p(x-.093,h-.252,n),p(x+.093,h-.252,n),.154,14)
  for(const z of [.163,n+.204])trim.iron.box(iron,f,x,h,z,.249,.261,.071)
}

type Features={
  floors:number; bays:number; eave:number; rise:number; colour:number
  tile:number; hatch:number; door:number; upperBrick?:boolean
}

// Mortised cross frames follow the floors. The roof breaks to wrap
// the loading door and its little hood, clear of the main gutter.
export function loft(work:YardWork,h:House,d:Features):Hoist{
  const {body,trim}=work
  const {bays,eave,rise,colour,tile,hatch,door,floors}=d
  const base=.202,step=(eave-base)/floors
  const bay=h.w/bays,x=(hatch+.5)*bay
  const post=0x704433
  const y=eave+1.501
  for(let side=0;side<4;side++){
    const {w,f}=face(h,side),p=f.pos
    const front=!side,n=side%2?Math.max(1,Math.round(w/2.63)):bays
    const quarter=w/n
    const holes:Hole[]=[]
    for(let j=0;j<floors;j++){
      const line=base+step*j
      body.wood.box(post,f,w*.5,line,.045,w,.189,.148)
      for(let i=0;i<n;i++){
        const a=quarter*(i+.5)
        if(front&&i===hatch){
          const aperture={x:a,y:line+.076,w:Math.min(1.742,quarter*.716),h:step-.482}
          holes.push(aperture)
          if(j===floors-1)shutter(work,f,aperture,door)
          else {
            recess(body.wood,f,aperture,oak,.067)
            plank(work,f,{...aperture,tone:door},-.015)
          }
        }else if(front||side%2||j){
          const window={x:a,y:line+step*.281,w:Math.min(1.196,quarter*.573),h:step*.507}
          holes.push(window)
          casement(work,f,window,Math.round(f.x+j*39+i),j===0?0xbbab8b:0xc9bb9d)
        }
        if(!d.upperBrick||j>0){
          body.wood.box(post,f,i*quarter,line+step*.5,.049,.123,step,.143)
          if(!i||i===n-1){
            const u=!i?0:w,sign=i?-1:1
            beam(body.wood,post,p(u,line+.061,.067),p(u+sign*.459,line+step-.057,.067),.129,.119)
          }
        }
      }
    }
    pierced(body.get(d.upperBrick?'straw':'render'),f,w,colour,eave,holes)
    body.stone.box(0x877566,f,w*.5,.086,.053,w,.252,.199)
    body.wood.box(tar,f,w*.5,eave-.066,.071,w,.213,.198)
    if(side%2){
      const r=w*.5,mid=eave+.673*rise
      body.get('render').quad(colour,p(0,eave,0),p(.19*w,mid,0),p(.81*w,mid,0),p(w,eave,0))
      body.get('render').tri(colour,p(.19*w,mid,0),p(r,eave+rise,0),p(.81*w,mid,0))
      body.wood.box(post,f,w*.5,mid,.037,w*.62,.155,.14)
      for(const s of sides){
        beam(body.wood,post,p(r+r*s,eave,.037),p(r+.62*r*s,mid,.037),.131,.144)
        beam(body.wood,post,p(r+.62*r*s,mid,.037),p(r,eave+rise,.037),.131,.144)
      }
    }
  }
  const {f,depth,w}=h,p=f.pos
  for(const s of sides){
    const q=(v:number,z:number,high:number)=>p(v,eave+rise*high,-depth*.5+z*depth*.5*s)
    const edge=(u:number)=>q(u,1+.5/depth,0)
    const seam=(u:number)=>q(u,.62,.673)
    const ridge=(u:number)=>q(u,0,1)
    body.roof.quad(tile,edge(-.091),seam(-.091),seam(w+.091),edge(w+.091),w*.48,rise*.397)
    body.roof.quad(tile,seam(-.091),ridge(-.091),ridge(w+.091),seam(w+.091),w*.48,depth*.194)
    rod(body.wood,tar,seam(0),seam(w),.084)
  }
  const hh=Math.min(1.522,bay*.491),top=eave+2.012
  body.wood.box(door,f,x,eave+.983,.056,hh*2,2.156,.116)
  body.get('render').tri(colour,p(x-hh,top,.131),p(x,top+1.28,.131),p(x+hh,top,.131))
  for(const s of sides){
    const a=x+s*hh
    body.wood.box(0xc69e67,f,a,eave+.94,.093,.173,2.187,.191)
    body.wood.quad(post,p(a,eave,0),p(a,top,.058),p(a,top,-depth*.33),p(a,eave,-depth*.33))
    body.roof.quad(tile,p(a,top,.409),p(x,top+1.28,.409),p(x,top+1.28,-depth*.496),p(a,top,-depth*.496),.958,1.393)
    beam(body.wood,tar,p(a,top,.411),p(x,top+1.28,.411),.123,.162)
  }
  const n=1.575
  winch(work,f,x,y,n)
  return {x,f,y:y-.26,n,land:base+.076+step*(floors-1)}
}

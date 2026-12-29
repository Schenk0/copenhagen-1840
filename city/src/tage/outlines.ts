import {hasPots,roofline} from '../attics'
import type {Front} from '../designs'
import type {Batch,P,V} from '../geometry'
import type {RoofForm} from '../roofs'

// At the end of each street block's detailed roof, keep a filled outline
// at the same hip, ridge and stack positions. Each UV carries the block
// centre so all the fittings change over with their building.
export function roofOutlines(b:Batch,front:Front,form:RoofForm,centre:P){
  const {face:{pos},seed,high,h,rise,tile,color}=front
  const {stacks,windows}=roofline(front,form)
  const tri=(c:number,a:V,d:V,e:V)=>b.tri(c,a,d,e,centre,centre,centre)
  const quad=(c:number,a:V,d:V,e:V,f:V)=>{
    tri(c,a,d,e)
    tri(c,a,e,f)
  }
  for(const [i,{x,height,size}] of stacks.entries()){
    const {u,foot}=form.chimney(x)
    const top=foot+height+(hasPots(front,i)?.238:.116)
    const shade=seed%4===0?color:seed%3===0?0xc1ac91:seed%5===1?0x99624c:0x987760
    const l=u-size*.5-.05,r=u+size*.5+.05,back=-high-.403,n=-high+.403
    const a=pos(l,top,n),d=pos(r,top,n),e=pos(r,top,back),f=pos(l,top,back)
    const low=foot-1.124
    const g=pos(l,low,n),k=pos(r,low,n),m=pos(r,low,back),p=pos(l,low,back)
    quad(shade,g,a,d,k)
    quad(shade,k,d,e,m)
    quad(shade,m,e,f,p)
    quad(shade,p,f,a,g)
    quad(0x584539,a,d,e,f)
  }
  for(const {x,half,n,base,eave,peak,wall,cap} of windows){
    const l=x-half,r=x+half
    const a=pos(l,base,n),d=pos(r,base,n),e=pos(l,eave,n),f=pos(r,eave,n)
    const tip=pos(x,peak,n)
    const inset=-(eave-h)*high/rise
    const ridge=pos(x,peak,-(peak-h)*high/rise)
    const left=pos(l,eave,inset),right=pos(r,eave,inset)
    const panel=wall?color:cap==='hoist'?0x655349:0x47474a
    quad(panel,a,e,f,d)
    tri(panel,e,tip,f)
    tri(0x63544a,a,e,left)
    tri(0x63544a,d,f,right)
    quad(tile,e,left,ridge,tip)
    quad(tile,f,right,ridge,tip)
  }
}

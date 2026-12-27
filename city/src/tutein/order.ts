import type {Frame} from '../geometry'
import {cornice,sides} from '../mason'
import {course,raised} from '../moulding'
import {dress} from '../models'
import {type Hole} from '../palace/masonry'
import type {YardWork} from '../wing'

export const eave=14.75,ledge=3.539
export const chalk=0xe0d4b8,plaster=0xdccbaf,base=0xc9b996,ash=0x897e6b
const neck=13.373,shaft=ledge+.46

// The Ionic order is interrupted at the three bays around the shop.
// Stop each channel below the projecting capital with a rounded end.
function pilaster({body,trim}:YardWork,f:Frame,x:number){
  const b=body.stone,stone=trim.stone
  b.box(chalk,f,x,ledge+.089,.111,1.121,.185,.338)
  b.box(chalk,f,x,(neck+shaft)*.5,.04,.814,neck-shaft,.182)
  b.box(chalk,f,x,neck+.456,.169,1.152,.152,.43)
  dress(f)('ionic',x,neck,.033,0,[.914,.799,.682])
  course(b,chalk,f,x-.522,x+.522,ledge,[
    [.136,.052],[.165,.304],[.223,.341],[.277,.301],[.291,.229],
    [.335,.226],[.355,.274],[.414,.271],[.448,.216],[.48,.2],[.493,.001]])
  course(b,chalk,f,x-.456,x+.456,neck,[
    [-.124,.083],[-.124,.227],[-.079,.238],[-.045,.22],[.025,.244],[.168,.254],[.181,-.053]])
  for(const s of sides)b.box(chalk,f,x+s*.384,(neck+shaft)/2,.132,.066,neck-shaft,.17)
  for(let i=-2;i<=2;i++){
    const u=x+i*.142
    const at=(k:number,t:number)=>{
      const h=Math.sin(k*Math.PI/6)
      const y=t>0?neck-.25+.073*h:shaft+.141-.066*h
      return f.pos(u+(k-3)*.0206,y,.209-h*.049)
    }
    for(let k=0;k<6;k++){
      const left=at(k,-1),right=at(k+1,-1),a=at(k,1),b=at(k+1,1)
      stone.quad(chalk,left,a,b,right)
      for(const s of sides){
        const y=s===1?neck-.081:shaft
        stone.quad(chalk,at(k,s),at(k+1,s),f.pos(u+(k-2)*.0206,y,.209),f.pos(u+(k-3)*.0206,y,.209))
      }
    }
    stone.box(chalk,f,u+.071,(neck+shaft)/2,.15,.02,neck-shaft,.118)
  }
}

// Recess horizontal joints in the base, stopping at each reveal.
export function rustication({trim}:YardWork,f:Frame,w:number,holes:Hole[]){
  const stock=trim.get('render')
  for(let i=1;i<=9;i++){
    const y=.229+i*.34
    let l=0
    for(const o of holes){
      if(y<o.y||y>o.y+o.h)continue
      const r=o.x-o.w*.5
      if(r>l)course(stock,base,f,l,r,y,[[-.032,.003],[0,.029],[.03,.004]])
      l=o.x+o.w*.5
    }
    if(l<w)course(stock,base,f,l,w,y,[[-.032,.003],[0,.029],[.03,.004]])
  }
}

export function portico(work:YardWork,f:Frame,w:number,count:number){
  const {body,trim}=work
  for(let j=0;j<=count;j++)pilaster(work,f,.568+(w-1.136)*j/count)
  course(body.stone,chalk,f,0,w,eave,[[-.977,-.09],[-.977,.23],[-.8,.22],[-.777,.263],[-.704,.26],[-.684,.036],[-.537,.036],[-.532,-.072]])
  cornice(body,f,w,eave,chalk,true)
  const n=Math.round((w-.18)/.498)
  for(let j=0;j<n;j++)
    raised(trim.stone,plaster,f,(j+.5)*w/n,eave-.645,.037,.309,.139,.174,.017)
}

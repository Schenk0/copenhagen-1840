import type {Frame} from '../geometry'
import type {Hole} from '../palace/masonry'
import type {YardWork} from '../wing'
import {signs} from './site'

export const ivory=0xe0d5b9,brass=0xb88e55,green=0x5d6a5a,soot=0x433e38,wood=0x674331

// Keep the panel divisions in the glass coordinates too. Its reflection
// varies from one sheet of crown glass to the next.
export function panes({body,trim}:YardWork,f:Frame,{x,y,w,h}:Hole,n:number,c:number,cols:number,rows:number){
  const a=x-w/2,b=x+w/2,p=f.pos
  body.get('crownGlass').quad(0xc9d2cd,p(a,y,n),p(a,y+h,n),p(b,y+h,n),p(b,y,n),cols,rows)
  for(const s of signs){
    body.wood.box(c,f,x+s*w/2,y+h/2,n,.116,h+.089,.158)
    body.wood.box(c,f,x,y+h*(s+1)*.5,n,w+.131,.109,.158)
  }
  for(let i=1;i<cols;i++){
    const mid=i===cols/2
    trim.wood.box(c,f,a+i*w/cols,y+h/2,n,mid?.062:.033,h,mid?.102:.063)
  }
  for(let i=1;i<rows;i++){
    const heavy=i===Math.ceil(.61*rows)
    trim.wood.box(c,f,x,y+h*i/rows,n,w,heavy?.073:.032,heavy?.109:.061)
  }
}

export function pier({body}:YardWork,f:Frame,x:number,h:number,n:number){
  body.get('whitewash').box(ivory,f,x,h/2,n,.429,h,.341)
  for(const [w,y,d] of [[.619,.193,.428],[.534,.438,.081],[.518,h-.516,.112],[.623,h-.231,.325]])
    body.stone.box(0xc8b89b,f,x,y,n,w,d,.469)
}

import data from '../../assets/raeve77/toerresnor.bin'
import {along,dist,type Frame,type P,random} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {Work} from '../mason'
import {rod} from '../moulding'
import {box,type Row} from '../nyboder/site'
import {prop} from '../world'

// Each garment consists of rectangular cuts joined at their seams in
// Blender. The shoulders, cuffs and waist follow the same cord as the pegs.
if(typeof data==='string')throw new Error('Missing cloth cuts')
const cut=new Int16Array(data.buffer,data.byteOffset,data.byteLength/2)
let cursor=0
function garment(){
  const count=cut[cursor++],n=cut[cursor++]
  const pegs=cut.subarray(cursor,cursor+n)
  cursor+=n
  const parts=Array.from({length:count},()=>{
    const cols=cut[cursor++],rows=cut[cursor++],first=cursor
    cursor+=3*(cols+1)*(rows+1)
    return {cols,rows,first}
  })
  return {pegs,parts}
}
const sheet=garment(),shirt=garment(),trousers=garment()
const chalk=0xefe9d9,bone=0xd6c2a2,blue=0x44576a,red=0x893e31,grey=0x778387
type Piece=[shape:ReturnType<typeof garment>,field:number,width:number,drop:number,trim?:number]

function span(w:Work,cloth:MarketCloth,a:P,b:P,start:number,end:number,sag:number,pieces:Piece[]){
  const f=along(a,b),length=dist(a,b)
  const height=(x:number)=>start+(end-start)*x/length-4*sag*x/length*(1-x/length)
  const knot=(x:number)=>f.pos(x,height(x),0)
  for(let i=0;i<10;i++)rod(w.wood,0x927c58,knot(length*i/10),knot(length*(i+1)/10),.011,4)
  // The washing hangs below head height along the kerb, clear of the cartway.
  prop(box(f,-.052,length+.052,-.066,.066))
  const gap=(length-pieces.reduce((sum,[,,width])=>sum+width,0))/(pieces.length+1)
  let left=gap
  for(const [{pegs,parts},field,width,drop,trim=field] of pieces){
    const scale=width/(pegs[pegs.length-1]-pegs[0])
    const at=(u:number)=>left+width*.5+scale*u
    for(const peg of pegs){
      const x=at(peg)
      w.wood.box(0xb59061,f,x,height(x)+.012,0,.027,.093,.027)
    }
    for(const {cols,rows,first} of parts){
      cloth.patch(cols,rows,cols*.05,{field,trim,braid:0},(u,v)=>{
        const k=first+3*(Math.round(u*cols)*(rows+1)+Math.round(v*rows))
        const x=at(cut[k]),d=-cut[k+2]*.001*drop
        return {p:f.pos(x,height(x)-d,.001*cut[k+1]),grain:[x,d],
          slack:Math.max(0,d)*.92,hem:.05*rows*Math.min(v,1-v)}
      })
    }
    left+=gap+width
  }
}

// The short diagonal returns expose a full sheet to the low sun along
// the street. Let the loose ends rise and fall with the other city linen.
export function drying(work:Work,cloth:MarketCloth,row:Row,centre:number,id:number){
  const {f,tall}=row,r=random(18919+117*id)
  const reach=2.723+.302*r(),half=1.177+.237*r(),rail=tall?3.108:2.208
  function end(s:number){
    const x=centre+s*half,h=2.376+.418*r(),n=1.774+.26*r()
    const foot=x-s*.131
    rod(work.wood,0x836043,f.pos(foot,-.02,n-.12),f.pos(x,h+.08,n),.043,7)
    rod(work.wood,0x684d34,f.pos(x-s*.091,h-.196,n-.058),f.pos(x+s*.066,h+.097,n),.022,5)
    for(const y of [-.038,-.012,.013])
      work.wood.post(0x58412b,f.point(x,n),h+y-.009,h+y+.009,.064,.064,6)
    const hook=centre+s*reach
    rod(work.iron,0x4e3b2e,f.pos(hook,rail,-.026),f.pos(hook,rail,.262),.021,5)
    rod(work.iron,0x4e3b2e,f.pos(hook,rail-.163,.006),f.pos(hook,rail,.227),.016,4)
    const panel:Piece[]=s<0
      ?id%3===0?[[shirt,chalk,1.304,1.03],[trousers,blue,.46,.99]]:[[sheet,chalk,1.65,1.13,id%3===1?red:chalk]]
      :id%2?[[shirt,bone,1.262,.951],[trousers,grey,.45,.82]]:[[sheet,bone,1.463,.99,blue]]
    const p=f.point(x,n)
    span(work,cloth,f.point(hook,.248),p,rail,h,.094+.063*r(),panel)
    return {p,h}
  }
  const a=end(-1),b=end(1)
  const washing:Piece[]=id%3===1
    ?[[trousers,blue,.46,.92],[shirt,chalk,1.28,1],[sheet,bone,.379,.488]]
    :[[sheet,id%3===0?chalk:grey,1.521,.97,id%2?red:bone],[trousers,id%2?blue:bone,.496,1.02]]
  span(work,cloth,a.p,b.p,a.h,b.h,.174+.046*r(),washing)
}

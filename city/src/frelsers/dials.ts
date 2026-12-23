import {type Frame,type P} from '../geometry'
import {rod} from '../moulding'
import {outline,sphere,tongue} from '../trinity/carving'
import {gold,ochre,type Frelsers} from './fabric'
import {tau} from './site'

const numerals=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']
const glyphs:Record<string,P[][]>={
  I:[[[0,-.139],[0,.139]],[[-.047,.139],[.047,.139]],[[-.047,-.139],[.047,-.139]]],
  V:[[[-.072,.139],[0,-.139],[.072,.139]]],
  X:[[[-.067,.139],[.065,-.139]],[[.067,.139],[-.065,-.139]]],
}

// Mercki's clock drove only the west and north faces. The minute hand
// would not appear until 1882. Both hour hands show a quarter to nine.
export function dial(w:Frelsers,g:Frame,y:number){
  const b=w.bright,t=w.filigree,n=.486
  const p=(a:number,r:number,z=n)=>g.pos(-r*Math.sin(a),y+r*Math.cos(a),z)
  w.steeple.iron.box(0x302b26,g,0,y,n-.21,2.581,2.584,.319)
  for(const [r,s] of [[.644,.034],[1.058,.026],[1.189,.028],[1.237,.016]])outline(b,gold,g,0,y,n,r,r,s,40)
  for(let i=0;i<60;i++){
    const a=i*tau/60
    rod(t,gold,p(a,1.079),p(a,1.196),i%5?.011:.031,4)
  }
  for(const [i,num] of numerals.entries()){
    const a=i*tau/12
    const at=([u,h]:P)=>p(a+u/.864,.847+h,n+.012)
    const widths=Array.from(num,c=>c==='I'?.084:.165)
    let x=-widths.reduce((sum,v)=>sum+v,0)/2
    for(const [j,glyph] of [...num].entries()){
      const offset=x+widths[j]/2
      for(const path of glyphs[glyph])for(let k=1;k<path.length;k++){
        const point=([u,h]:P)=>at([u+offset,h])
        rod(t,gold,point(path[k-1]),point(path[k]),.014,5)
      }
      x+=widths[j]
    }
    const mid=a+tau/24
    sphere(t,ochre,g,-.856*Math.sin(mid),y+.856*Math.cos(mid),n,.028,5)
    if(i%3===0)rod(b,gold,p(a,.118,n-.016),p(a,.646,n-.016),.021,5)
  }
  for(const s of [-1,1])for(const v of [-1,1]){
    for(const flip of [true,false]){
      const points:P[]=[[1.249,.724],[1.213,.974],[1.056,1.053],[.944,.981],[.997,.895],[1.054,.924]]
      tongue(t,gold,g,0,y,n,points.map(([u,h])=>[s*(flip?h:u),v*(flip?u:h)]),.024)
    }
    rod(t,gold,g.pos(.953*s,y+.942*v,n),g.pos(1.233*s,y+1.238*v,n),.036,5)
    sphere(t,gold,g,1.158*s,y+1.158*v,n,.074,6)
  }
  const a=8.75*tau/12
  const tip=(r:number,u=0)=>g.pos(-r*Math.sin(a)+u*Math.cos(a),y+r*Math.cos(a)+u*Math.sin(a),n+.068)
  rod(b,gold,tip(-.521),tip(1.059),.038)
  for(const s of [-1,1]){
    b.tri(gold,tip(.938,s*.092),tip(1.143),tip(.29))
    rod(t,gold,tip(-.381,s*.09),tip(-.522),.027)
    rod(t,gold,tip(-.381,s*.09),tip(-.246),.027)
  }
  sphere(b,gold,g,0,y,n+.068,.103,9)
}

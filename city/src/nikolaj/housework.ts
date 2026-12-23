import {DoubleSide,type Group, MeshStandardMaterial} from 'three'
import {along,Batch,type Frame} from '../geometry'
import {Work} from '../mason'
import {MarketCloth} from '../marketCloth'
import {glass} from '../windows'
import {pt} from './site'

export const iron=0x413b30,sand=0xcfbfa1,cream=0xe8dbc0,gilt=0xe3b25d
const meet=pt(108.4,-37.4)
const brass=new MeshStandardMaterial({side:DoubleSide,vertexColors:true,metalness:.43,roughness:.431})
brass.userData.outdoors=true

export class Houses{
  body=new Work()
  joinery=new Work()
  goods=new Work()
  metal=new Batch()
  cloth=new MarketCloth()

  finish(parent:Group){
    this.metal.mesh(this.goods.group,brass)
    this.cloth.mesh(this.goods.group)
    this.body.finish(parent,'Viingaardstræde · hjørner',meet,398)
    this.joinery.finish(parent,'Viingaardstræde · træværk',meet,141)
    this.goods.finish(parent,'Viingaardstræde · butikker',meet,89)
  }
}

export function reveal(w:Houses,g:Frame,x:number,start:number,top:number,width:number,n:number){
  const stone=w.body.stone
  const l=x-width/2,r=x+width/2
  const p=g.pos
  for(const u of [l,r])stone.quad(0xad977a,p(u,start,0),p(u,start,n),p(u,top,n),p(u,top,0))
  stone.quad(0xa48f76,p(l,top,0),p(l,top,n),p(r,top,n),p(r,top,0))
  stone.box(0xb9a78d,g,x,start-.052,(n+.085)/2,width+.122,.109,-n+.128)
}

// The street panes are real glass. Behind them the light catches the
// shelves and the trade goods as the eye moves past each opening.
export function showroom(w:Houses,g:Frame,x:number,low:number,top:number,width:number,rows:number,cols:number,paint:number,n=-.083){
  const p=g.pos,b=w.joinery.wood
  const l=x-width*.5,r=x+width*.5
  w.body.get('crownGlass').quad(0xc8d3c7,p(l,low,n),p(l,top,n),p(r,top,n),p(r,low,n),cols,rows)
  for(let i=0;i<=cols;i++){
    const u=l+width*i/cols
    const size=i===0||i===cols?.065:i*2===cols?.061:.021
    b.box(paint,g,u,(low+top)*.5,n+.022,size,top-low,.061)
    if(i===0||i===cols)for(const y of [low+.139,top-.187]){
      w.goods.iron.box(iron,g,u,y,n+.068,.019,.081,.017)
    }
  }
  for(let i=0;i<=rows;i++){
    const y=low+(top-low)*i/rows
    const size=i===0||i===rows||i*3===2*rows?.051:.021
    b.box(paint,g,x,y,n+.016,width,size,.064)
  }
}

// Pivot a real lower leaf on its outer stile and leave room for a
// linen curtain to billow out slightly above the sill.
export function aired(w:Houses,g:Frame,x:number,low:number,top:number,width:number,paint:number,id:number,turn:number){
  const left=x-width*.5,right=x+width*.5,h=top-low
  const p=(u:number,y:number)=>g.pos(u,y,-.169)
  const bar=low+h*.659
  const sign=Math.sign(turn)
  reveal(w,g,x,low,top,width,-.184)
  glass(w.body.panes,paint,id,p(left,low),p(left,top),p(right,top),p(right,low),-1,false,sign)
  for(const u of [left+.027,x,right-.027]){
    w.joinery.wood.box(paint,g,u,low+h*.5,-.129,.061,h,.084)
  }
  for(const y of [low+.037,bar,top-.037])w.joinery.wood.box(paint,g,x,y,-.122,width,.065,.082)
  const hinge=x-sign*(width*.5-.062),sill=low+.079
  const f=along(g.point(hinge,-.088),g.point(hinge+sign*Math.cos(turn),Math.abs(Math.sin(turn))-.088))
  const a=width*.5-.094
  showroom(w,f,a*.5,sill,bar-.048,a,2,1,paint,0)
  for(const y of [sill+.09,bar-.212]){
    w.goods.iron.post(iron,f.point(.012,.029),y,y+.123,.015)
  }
  if(id%3===0)return
  const fall=bar-low-.116
  w.cloth.patch(24,16,a*.704,{field:0xe9e1cb,trim:0xbcaa8e,braid:4},(u,v)=>{
    const hem=Math.sin(6*Math.PI*u+v*.419+id)+.289*Math.sin(13*Math.PI*u+v*1.584)
    const drop=v*(fall+.029*hem)
    const side=u*.749*(1-.361*Math.sin(2.77*v))
    const n=-.134+.032*hem+v*v*(.166+.044*Math.cos(5.89*u))
    return {p:g.pos(hinge+sign*a*side,bar-.023-drop,n),grain:[u*a,v*fall],slack:.325*v*v,hem:fall-drop}
  })
}

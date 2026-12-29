import poster from '../../assets/kongens/juni.webp'
import {along,Batch,type Frame} from '../geometry'
import {print,printMesh} from '../prints'
import {MarketCloth,type ClothPoint} from '../marketCloth'
import {type Work,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import type {Elevation} from '../palazzi'
import {fanlight,glass} from '../windows'

// A few cellar lights behind the grilles, interspersed with dark
// openings. Keep the recessed backing, frame and iron bars of the house.
export function cellars(body:Work,f:Frame,w:number,bays:number,gate:number,top:number,width=1.256){
  for(let i=0;i<bays;i++){
    if(i===gate||i%4===2)continue
    const x=(i+.5)*w/bays
    const p=(s:number,t:number)=>f.pos(x+s*(width*.5-.041),top-.812+t*.764,.056)
    glass(body.panes,i%2?0xa9a48a:0xbba889,771+i,p(-1,0),p(-1,1),p(1,1),p(1,0),fanlight)
  }
}

export function bills({trim}:Elevation,square:Frame,canal:Frame){
  // Use the walk's June 10 theatre bill on both sides of the corner.
  const sheet=new Batch()
  print(sheet,square,.387,2.284,.034,.336,.504,undefined,.739,0xffe8ba)
  print(sheet,canal,6.407,2.097,.034,.404,.606,undefined,.62,0xecdcb2)
  printMesh(trim,sheet,poster)
}

// The alternating sunlit fillets and deep grooves are the strongest
// verticals along the near edge of Henriques' view of the market.
export function hallander({body,trim,linen}:Elevation,f:Frame,w:number,bays:number){
  const c=0xf0cd91
  for(let i=0;i<=bays;i++){
    const x=.483+i*(w-.966)/bays
    for(const s of sides)body.stone.box(c,f,x+s*.292,9.12,.208,.053,8.562,.083)
    for(let j=-3;j<=3;j++){
      const u=x+j*.074
      body.stone.quad(0x966742,f.pos(u-.014,4.914,.207),f.pos(u-.014,13.314,.207),
        f.pos(u+.014,13.314,.207),f.pos(u+.014,4.914,.207))
    }
    raised(body.stone,c,f,x,13.405,.154,.734,.111,.227,.026)
    raised(body.stone,c,f,x,14.137,.108,.976,.174,.37,.036)
  }
  for(const a of [4.486,11.43]){
    course(body.stone,c,f,0,w,a,[[-.117,-.01],[-.103,.066],[.093,.071],[.114,-.01]])
    course(body.stone,0x956741,f,0,w,a,[[-.151,.002],[-.12,.064],[-.101,.065]])
  }
  // Two independently hinged casements below a fixed transom. Leave
  // a glimpse of a shaded room, with the blind down one window over.
  const x=w*(bays===6?.5:4.5)/bays
  const p=f.pos,paint=0xfff0d7
  for(const s of sides){
    const hinge=x+s*.634
    const f2=along(f.point(hinge,-.045),f.point(hinge-s*(s>0?.59:-.31),.572))
    const q=(u:number,y:number)=>f2.pos(u,y,0)
    body.wood.quad(0x3c3930,p(x,8.797,-.122),p(x,10.18,-.122),p(hinge,10.18,-.122),p(hinge,8.797,-.122))
    glass(body.panes,paint,326+s,q(0,8.803),q(0,10.18),q(.596,10.18),q(.596,8.803),fanlight)
    for(const u of [0,.596])body.wood.box(paint,f2,u,9.494,0,.052,1.426,.056)
    for(const v of [8.803,9.49,10.18])body.wood.box(paint,f2,.298,v,0,.596,.044,.058)
    rod(trim.iron,0x464536,p(x+s*.487,8.774,.023),q(.445,8.807),.013)
    const u=x+s*.334+(bays===6?1:-1)*w/bays
    linen.quad(0x568577,p(u-.297,9.424,-.121),p(u-.297,10.94,-.121),
      p(u+.297,10.94,-.121),p(u+.297,9.424,-.121))
    trim.wood.box(paint,f,u,9.432,-.098,.592,.038,.029)
  }
}

// Pilaster strips over the rusticated gate. The hotel room looks
// through the three centre windows, so the stonework stays on the piers.
export function royalOrder({body,trim}:Elevation,f:Frame,w:number){
  const bay=w/9,c=0xefe1bd
  cellars(body,f,w,9,7,1.024)
  for(let j=2;j<=7;j++){
    const u=bay*j
    body.stone.box(c,f,u,8.821,.071,.588,7.683,.188)
    for(const s of sides)body.stone.box(0xd0b78c,f,u+s*.299,8.821,.158,.061,7.683,.08)
    for(const y of [5.046,12.473]){
      raised(body.stone,c,f,u,y,.081,.773,.287,.213,.049)
      trim.stone.box(0xb69c73,f,u,y-.163,.115,.723,.062,.243)
    }
  }
  for(const j of [0,1,7,8]){
    const x=(j+.5)*bay
    course(body.stone,c,f,x-1.071,x+1.071,7.766,[[-.108,-.011],[-.073,.161],[.068,.357],[.128,.351],[.129,-.01]])
    for(const s of sides)raised(trim.stone,c,f,x+s*.746,7.594,.072,.191,.247,.167,.031)
  }
  course(body.stone,c,f,0,w,4.88,[[-.121,-.011],[-.071,.232],[-.003,.266],[.054,-.02]])
  for(const j of [0,2,3,4,5,6,8]){
    const x=(j+.5)*bay
    body.stone.box(0x786952,f,x,4.506,.038,1.774,.544,.092)
    for(const s of sides)body.stone.box(c,f,x+s*.868,4.503,.111,.13,.544,.237)
    for(let i=-3;i<=3;i++){
      const at=f.point(x+i*.226,.163)
      body.stone.post(c,at,4.239,4.403,.077,.089,6)
      body.stone.post(c,at,4.399,4.669,.089,.036,6)
      body.stone.post(c,at,4.665,4.807,.043,.084,6)
    }
  }
}

// Tall, pale, individually stayed screens at Gustmeyer's Gård. Different
// draw lengths and a loose hanging hem break up the strip beneath the loggia.
export function sunshades({body}:Elevation,f:Frame,w:number){
  const cloth=new MarketCloth()
  function screen(i:number,top:number,drop:number,reach:number){
    const x=w*(i+.5)/7,width=2.044,span=Math.hypot(reach,drop)
    const spec={field:i%2?0xfff3d9:0xf0e3c9,trim:i%2?0x9f7753:0x5e715c,braid:1}
    const at=(u:number,v:number,t=0):ClothPoint=>{
      const a=Math.sin(u*Math.PI),loose=a*Math.sin(v*Math.PI)
      const crease=.019*Math.sin(u*29+i+v)+.007*Math.sin(52*u-2*v)
      const fall=v*drop+loose*(.112+crease)+t*(.172+a*crease)
      const n=.196+reach*v+t*(.057+crease)
      return {p:f.pos(x+width*(u-.5),top-fall,n),grain:[u*width,v*span+t*.172],
        slack:.243*loose+t*(.188+.364*a),hem:(1-v)*span+.172*(1-t)}
    }
    cloth.patch(18,6,width,spec,at)
    cloth.patch(18,2,width,spec,(u,t)=>at(u,1,t))
    for(const u of [0,1]){
      const arm=x+width*(u-.5)
      rod(body.iron,0x64503b,f.pos(arm,top-.96,.038),at(u,1).p,.025)
      rod(body.iron,0x9c7951,at(u,0).p,at(u,1).p,.014)
      body.iron.box(0x443832,f,arm,top,.078,.115,.137,.297)
    }
    for(const v of [0,1])rod(body.wood,0x826348,at(0,v).p,at(1,v).p,.034)
  }
  for(const [i,d,r] of [[1,1.93,1.808],[2,1.74,2.104],[3,1.871,1.932],[5,1.946,1.834]])screen(i,4.743,d,r)
  screen(0,8.678,1.687,1.54)
  screen(1,8.678,1.85,1.411)
  cloth.mesh(body.group)
}

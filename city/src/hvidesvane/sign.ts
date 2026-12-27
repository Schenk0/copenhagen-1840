import {Shape,ShapeUtils} from 'three'
import {along} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {front,listing} from './plan'

// An inn sign readable from either approach along Studiestræde.
export function swanSign(work:Work){
  const f=along(front.point(listing.x,0),front.point(listing.x,1))
  const {pos}=f,b=work.get('chips'),gold=0xd6aa55,iron=0x342f28
  const centre=1.109,h=3.111
  work.iron.box(iron,front,listing.x,4.212,.065,.114,1.087,.13)
  rod(work.iron,iron,pos(.063,3.994,0),pos(2.038,3.994,0),.033,8)
  rod(work.iron,iron,pos(.072,4.712,0),pos(1.534,4.001,0),.022,8)
  for(const [x,y,r] of [[.391,4.243,.244],[.918,4.146,.146],[1.84,4.162,.166]]){
    const scroll=(i:number)=>pos(x+r*Math.sin(i*Math.PI/12),y-r*Math.cos(i*Math.PI/12),0)
    for(let i=0;i<24;i++)rod(work.iron,iron,scroll(i),scroll(i+1),.012,5)
  }
  for(const x of [.783,1.435]){
    rod(work.iron,iron,pos(x,3.567,0),pos(x,4.041,0),.013)
    work.iron.box(gold,f,x,3.621,0,.057,.086,.099)
    work.iron.box(gold,f,x,3.991,0,.055,.107,.099)
  }
  const rim=(i:number,r:number,n:number)=>pos(centre+.754*r*Math.cos(i*Math.PI/24),h+.555*r*Math.sin(i*Math.PI/24),n)
  for(let i=0;i<48;i++){
    b.quad(0x51341c,rim(i,1,-.043),rim(i,1,.043),rim(i+1,1,.043),rim(i+1,1,-.043))
    for(const s of sides){
      const j=i-s
      b.tri(0x143838,pos(centre,h,.054*s),rim(i,.91,.054*s),rim(j,.91,.054*s))
      b.quad(0x956132,rim(i,.91,.054*s),rim(i,.945,.083*s),rim(j,.945,.083*s),rim(j,.91,.054*s))
      b.quad(gold,rim(i,.945,.083*s),rim(i,.98,.083*s),rim(j,.98,.083*s),rim(j,.945,.083*s))
      b.quad(0xa67234,rim(i,.98,.083*s),rim(i,1,.043*s),rim(j,1,.043*s),rim(j,.98,.083*s))
    }
  }

  function carving(path:Shape,c:number,depth:number){
    const p=path.getPoints(8)
    const faces=ShapeUtils.triangulateShape(p,[])
    for(const s of sides){
      const at=(i:number,d=depth)=>pos(centre+p[i].x*s,h+p[i].y,d*s)
      for(const [i,j,k] of faces)b.tri(c,at(i),at(k),at(j))
      for(let i=0;i<p.length;i++){
        const j=(i+1)%p.length
        b.quad(0xb59060,at(i,.055),at(i),at(j),at(j,.055))
      }
    }
  }
  const bird=new Shape()
  bird.moveTo(-.534,.04)
  bird.bezierCurveTo(-.252,-.112,-.229,.09,-.073,.052)
  bird.bezierCurveTo(.032,.023,.09,-.066,.165,-.062)
  bird.bezierCurveTo(.252,-.003,.022,.172,.158,.318)
  bird.bezierCurveTo(.218,.395,.344,.369,.366,.302)
  bird.lineTo(.314,.244)
  bird.bezierCurveTo(.223,.247,.174,.26,.282,.112)
  bird.bezierCurveTo(.565,-.278,.206,-.295,-.201,-.232)
  bird.quadraticCurveTo(-.387,-.206,-.534,.04)
  carving(bird,0xfffae7,.083)
  const bill=new Shape()
  bill.moveTo(.348,.311);bill.quadraticCurveTo(.417,.27,.469,.191)
  bill.quadraticCurveTo(.368,.192,.301,.252)
  carving(bill,0xe68c37,.087)
  const eye=new Shape()
  eye.absellipse(.296,.308,.018,.019,0,Math.PI*2,false,0)
  carving(eye,0x231e14,.092)
  const wing=new Shape()
  wing.moveTo(-.444,.152)
  wing.bezierCurveTo(-.212,.031,-.052,.161,.059,-.023)
  wing.bezierCurveTo(.217,-.236,-.322,-.213,-.444,.152)
  carving(wing,0xd3cabb,.103)
  for(let i=0;i<3;i++){
    const feather=new Shape(),x=-.447+i*.113,y=.155-i*.026
    feather.moveTo(x,y)
    feather.quadraticCurveTo(x+.099,y-.054,x+.235,y-.071)
    feather.quadraticCurveTo(x+.223,y-.25,x,y)
    carving(feather,0xfffaed,.112+.01*i)
  }
  for(let i=0;i<2;i++){
    const w=i?.229:.417,y=i?-.377:-.313
    const wake=new Shape()
    wake.moveTo(-w,y);wake.quadraticCurveTo(.096,y+.024,w,y)
    wake.quadraticCurveTo(-.071,y-.042,-w,y)
    carving(wake,gold,.069)
  }
}

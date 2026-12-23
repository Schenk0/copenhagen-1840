import {along,type Frame} from '../geometry'
import {raised,rod} from '../moulding'
import {sphere} from '../trinity/carving'
import {type Tower,type Opening,sill,sides,surround,wrought} from './masonry'
import {axis,balcony,clockDepth,clockWidth,end,ledge,half,porch,rail} from './site'

const pine=0x5b5945,oak=0x574032, brass=0xb48b47

// The leaves fold back inside the deep masonry reveal. The transom
// above the outer door is glazed in the same frame as the next light.
export function openLeaf(w:Tower,g:Frame,h:Opening,thickness:number,pair=false){
  const b=w.room.wood,m=w.fittings.iron
  const {x,r,y}=h
  const ht=pair?2.206:2.178
  const p=-.157
  if(pair)surround(b,oak,g,h,p,[[0,-.061],[0,.044],[-.045,.044],[-.054,.031],[-.054,-.068]])
  for(const s of sides)b.box(oak,g,x+s*(r-.023),y+ht*.5,p,.046,ht,.109)
  b.box(oak,g,x,y+ht,p,2*r,.114,.144)
  w.body.stone.box(sill,g,x,y-.029,-thickness*.5,r*2+.046,.088,thickness+.085)
  for(const s of pair?sides:[1]){
    const width=pair?r-.077:2*r-.088
    const u=x+s*(r-.068)
    const f=along(g.point(u,p-.025-width*.5),g.point(u,p-.025-width*.5+s))
    b.box(pine,f,0,y+ht*.5,0,width,ht-.084,.056)
    const count=Math.ceil(width/.159)
    for(let i=0;i<count;i++){
      const size=width/count
      w.fittings.wood.box(i%2?0x626350:0x5e614e,f,(i+.5)*size-width*.5,y+ht*.5,.027,size-.005,ht-.091,.016)
    }
    const edge=-s*(width*.5-.088)
    for(const z of [.365,1.64]){
      b.box(oak,f,0,y+z,.062,width-.018,.153,.064)
      raised(m,wrought,f,s*.083,y+z,.087,width-.136,.047,.024,.004)
      for(const q of sides)sphere(m,wrought,f,q*(width*.5-.161),y+z,.116,.018,6)
    }
    m.box(wrought,f,edge,y+.956,.043,.115,.173,.027)
    rod(m,brass,f.pos(edge,y+.972,.059),f.pos(edge,y+.972,.128),.013)
    sphere(m,brass,f,edge,y+.972,.128,.029)
  }
}

export function roofs(w:Tower){
  // Raised transverse seams on the copper over the vestibule.
  const length=porch-end
  const sheet=w.dress.get('sheet')
  for(let i=0;i<=11;i++){
    const u=end+length*i/11
    sheet.box(0x5e6459,axis,u,ledge+.007,0,.02,.018,2*half+.16)
    if(i===11)continue
    for(let j=0;j<5;j++){
      const n=-half+(j+.53+.45*(i%2))*2.212
      sheet.box(0x525949,axis,u+length/22,ledge+.003,n,length/11,.007,.021)
    }
  }
  for(const s of sides){
    const l=clockWidth+rail,k=clockDepth+rail
    const x=(clockWidth+rail*.5)*s,z=(clockDepth+rail*.5)*s
    w.body.get('sheet').box(0x7b7265,axis,x,balcony+.007,0,rail+.014,.013,2*k)
    w.body.get('sheet').box(0x81796a,axis,0,balcony+.007,z,2*clockWidth,.013,rail+.014)
    for(let j=-9;j<=9;j++){
      sheet.box(0x766c62,axis,x,balcony+.023,j*k/10,l-clockWidth,.022,.021)
      sheet.box(0x766c62,axis,j*clockWidth/10,balcony+.023,z,.021,.022,rail)
    }
  }
}

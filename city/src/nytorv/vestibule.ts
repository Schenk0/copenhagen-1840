import {DoubleSide,type Group,MeshBasicMaterial} from 'three'
import {random} from '../geometry'
import {Chapel} from '../latin/craft'
import {entablature} from './entablature'
import {fittings} from './furnish'
import {hallWalls} from './hallwall'
import {axis,doorway,hall,pt,top} from './site'

function floor(w:Chapel){
  const {body}=w
  const rnd=random(54271)
  const {front,end,half}=hall
  const length=front-end
  const b=body.get('honed')
  const palette=[0xc9bba5,0xcabda9,0xc5b6a4,0xbda993,0xb7af9f,0xbfb099,0xcbbca8,0xc3b4a1]
  body.stone.box(0x80715f,axis,0,top-.168,(front+end)*.5,2*half,.313,length)
  body.stone.box(0xae9e87,axis,0,top-.123,(front+doorway)*.5,2*.928,.247,doorway-front)
  const cols=18,rows=30
  for(let i=0;i<rows;i++){
    const n=end+length*(i+.5)/rows
    for(let j=0;j<cols;j++){
      const x=-half+2*half*(j+.5)/cols
      b.box(palette[Math.floor(rnd()*palette.length)],axis,x,top-.027+rnd()*.006,n,
        2*half/cols-.009,.052,length/rows-.009)
    }
  }
}

function sources(w:Chapel){
  const m=new MeshBasicMaterial({side:DoubleSide,vertexColors:true})
  const n=doorway-.376,r=hall.entry,h=5.056,p=axis.pos
  w.skylight.quad(0xffffff,p(-r,top,n),p(r,top,n),p(r,h,n),p(-r,h,n))
  for(const [b,name] of [[w.windows,'Domhuset window'],[w.skylight,'Domhuset door']] as const){
    const o=b.mesh(w.body.group,m,false)
    if(!o)continue
    o.name=name
    o.visible=false
  }
}

export function vestibule(parent:Group){
  const w=new Chapel()
  const origin=pt(0,-14.017)
  floor(w)
  hallWalls(w)
  entablature(w)
  fittings(w)
  sources(w)
  w.body.finish(parent,'Domhuset · hovedvestibule',origin,102)
  w.trim.finish(parent,'Domhuset · søjlegange',origin,69)
  w.fine.finish(parent,'Domhuset · stuk',origin,52)
}

import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {Batch,frame,type Frame,type P,random,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {axis,court} from '../kastellet/banks'
import {project} from '../kastellet/buildings'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {texture} from '../surfaces'
import type {YardWork} from '../wing'
import {prop} from '../world'
import thatch from '../../assets/defence/thatch.webp'
import {crossing} from './site'

const hay=new MeshStandardMaterial({
  map:texture(thatch,true),roughness:.976,side:DoubleSide,vertexColors:true
})
const {sin,cos,PI}=Math
const flax=0x9c7d46,wood=0x795b3b
function cuttings(w:YardWork,mound:Batch,x:number,n:number,k:number,index:number){
  const r=random(index*3894+1691)
  const pos=(u:number,y:number,v:number)=>axis.pos(x+k*u,.021+k*y,n+k*v)
  const profile:P[]=[[1.331,.012],[1.121,.412],[.931,.911],[.642,1.228],[.227,1.443],[0,1.448]]
  let last:V[]=[]
  for(const [j,[radius,h]]of profile.entries()){
    const ring:V[]=[]
    for(let i=0;i<14;i++){
      const a=i*PI/7,d=radius*(.9+.187*r())
      ring.push(pos(d*cos(a)+h*.072,h*(.929+.105*r()),d*sin(a)*.94))
    }
    for(let i=0;j&&i<14;i++){
      const next=(i+1)%14
      const c=j<2?0xc0ad67:0xe9c87a
      mound.quad(c,last[i],ring[i],ring[next],last[next],.511,.494)
      for(let m=0;m<2;m++){
        const a=(i+r())*PI/7,d=radius*(.889+.191*r()),v=h-.117*r()
        const toe=d+.097+.208*r(),skew=.127*r()-.063
        const top=pos(d*cos(a)+h*.072,v,d*sin(a)*.951)
        const foot=pos(toe*cos(a+skew)+h*.071,v-.126-.151*r(),toe*sin(a+skew))
        const b=pos(d*cos(a)+h*.072+.011,v,d*sin(a)*.951+.012)
        w.trim.wood.tri(m?0x937244:0xb1915a,top,b,foot)
      }
    }
    last=ring
  }
  w.body.wood.post(wood,court(x,n),.03,k*1.671,.053,.041,6)
  prop(rectangle(axis,x,n,k*1.779,k*1.662))
}

function rake(w:YardWork,f:Frame){
  const p=f.pos
  rod(w.body.wood,wood,p(0,.154,0),p(.351,1.648,-.809),.039,6)
  rod(w.body.wood,flax,p(-.318,.134,0),p(.316,.134,0),.043)
  for(let i=-5;i<=5;i++)w.trim.wood.box(wood,f,i*.056,.093,0,.027,.169,.028)
}

function crop(w:YardWork){
  const grass=new Batch()
  const stacks=[
    [-51.341,148.729,1.171],[-49.107,147.551,.812],[-46.865,150.887,1.393],
    [-65.831,166.155,1.358],[-72.467,160.781,1.112],[-59.832,178.32,1.028],
    [-40.414,159.414,.887],[-36.872,148.541,.54],[-33.83,155.588,.783],
  ]
  for(const [j,[x,n,k]] of stacks.entries())cuttings(w,grass,x,n,k,j)
  grass.mesh(w.body.group,hay)
  const r=random(54787)
  for(const [j,x]of [-57,-55,-52,-48].entries()){
    for(let i=0;i<157;i++){
      const n=154+r()*16
      const a=x+.384*sin(.728*n+j*.483)+.422*r()
      const y=.054+r()*.141
      w.trim.wood.tri(i%3?flax:0xc2a674,axis.pos(a-.168,.028,n),axis.pos(a+.112,y,n+.167),axis.pos(a+.286,.027,n+.298))
    }
  }
  const f=frame(court(-51.947,156.71),axis.dx,axis.dz)
  rake(w,f)
  onDuty(f.point(.417,-.653),f.point(.116,.347),3,'tend')
  onDuty(court(-46.71,152.51),court(-46.814,151.289),8,'stoop')
  onDuty(court(-43.681,154.338),court(-46.647,152.518),11,'watch')
  barrow(court(-42.088,151.185),Math.atan2(axis.dz,axis.dx),'empty')
  for(let j=0;j<4;j++){
    const x=-42.699+j*.298
    rod(w.body.wood,wood,axis.pos(x,1.042,150.671),axis.pos(x+.829,.958,151.776),.036)
  }
  const set=stand(axis)
  set('pail',-42.587,149.788,.126)
  set('sack',-41.692,149.788,.623)
  set('basket',-41.937,149.283,.928)
  onDuty(court(-61.771,165.177),court(-65.012,166.482),12,'watch')
  onDuty(court(-62.886,165.41),court(-61.672,165.178),13,'talk')
}

export function forage(parent:Group){
  project(parent,'Høslæt i Prinsens Bastion',court(-52,152),crop,232)
  promenade(crossing([-58.614,108.928],[-57.218,127.51],[-60.168,140.768],[-63.278,157.814],
    [-60.748,171.264],[-50.234,172.581],[-44.326,161.682],[-44.077,145.732],[-46.131,130.383],
    [-48.116,116.253]),116,[{at:4,clothes:[3]},{at:62,clothes:[12]}])
}

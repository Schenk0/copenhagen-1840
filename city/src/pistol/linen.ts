import {along,dist,type P,type V} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {axis,deck,rise} from './plan'

const {sin,cos,PI}=Math
const flax=0xefe3c9,bone=0xf5edda,blue=0x92a6ab,red=0xa06555
type Piece=[centre:number,width:number,drop:number,colour:number,pattern?:number,shirt?:boolean]

// Each piece follows the rope at its head. Small gathers begin at the
// two pins and spread towards the loose hem. Only the free ends catch wind.
function span(work:Work,cloth:Textiles,a:P,b:P,high:number,low:number,sag:number,pieces:Piece[]){
  const f=along(a,b),w=dist(a,b)
  function y(x:number){
    const t=x/w
    return high+(low-high)*t-4*sag*t*(1-t)
  }
  for(const s of sides){
    const x=s>0?w:0,h=y(x)
    work.iron.box(0x41392f,f,x,h,0,.079,.253,.103)
    rod(work.iron,0x423e37,f.pos(x,h-.087,0),f.pos(x-.177*s,h,0),.021,5)
    rod(work.iron,0x423e37,f.pos(x,h+.092,0),f.pos(x-.181*s,h-.017,0),.017,5)
  }
  const at=(x:number)=>f.pos(x,y(x),0)
  for(let i=0;i<13;i++)rod(work.wood,0x9b805b,at(i*w/13),at((i+1)*w/13),.011,4)
  for(const [x,width,h,c,pattern=0,shirt] of pieces){
    const phase=x*11.41+low
    const n=Math.max(12,Math.ceil(width*16))
    const fold=(u:number,v:number):V=>{
      const k=sin(PI*u)
      const wave=sin(19*u+phase+.62*v)+.36*cos(33*u+3.1*v)
      const loose=.052*wave+.193*sin(2.2*v+.47*cos(6.7*u+phase))
      const q=x+(u-.5)*width
      const slack=shirt?-.092*Math.exp(-123*(u-.5)**2):-.065*k
      return f.pos(q+(v*wave*.015)+v*v*((u-.5)*.084-.041),
        y(q)+slack*(1-v)-v*h+.027*v*wave,.012+v*loose)
    }
    cloth.patch(c,n,9,[width,h],fold,pattern,1.63)
    for(const j of [0,1]){
      const s=j*2-1,q=x+s*width*.5
      work.wood.box(0xab8256,f,q,y(q)+.012,.013,.028,.125,.043)
      if(!shirt)continue
      // Sleeves fall from the shoulder with the open cuffs drawn in.
      cloth.patch(c,4,8,[.217,.655],(u,v)=>{
        const [px,py,pz]=fold(j,.26*u)
        const out=s*v*(.325-.12*u-.058*v)
        const wind=.131*v+.028*sin(PI*u)*v
        return [px+f.dx*out+f.dz*wind,py-v*(.612-.073*u),pz+f.dz*out-f.dx*wind]
      },pattern,1.21)
    }
  }
}

export function lines(work:Work){
  const cloth=new Textiles()
  // The anchors lie on masonry between the windows of 304/300, 307/295
  // and on the two return walls inside the mouth of Pistolstræde.
  span(work,cloth,[263.7,-347.76],[265.95,-350.3],5.92,5.48,.251,[
    [.704,.715,.882,blue,2],[2.034,1.537,1.391,bone]
  ])
  span(work,cloth,[252.66,-372.22],[256.95,-373.25],6.621,6.204,.374,[
    [1.019,.667,.954,flax,0,true],[2.278,.976,1.235,red],[3.541,.837,.688,bone,1]
  ])
  span(work,cloth,[244.92,-377.9],[245.85,-374.65],5.724,6.271,.367,[
    [1.102,1.296,1.571,bone],[2.486,.917,.823,flax,2]
  ])
  cloth.finish(work.group)
}

export function airing(work:Work,cloth:Textiles){
  span(work,cloth,[233.007,-371.342],[233.7,-368.3],6.142,6.471,.236,[
    [.852,.887,1.219,blue],[2.069,.643,.877,bone,0,true]
  ])
  // Across the blind end, beyond the tub, clear of the view down from 287.
  span(work,cloth,[225.617,-358.633],[228.533,-360.1],5.913,5.432,.293,[
    [.722,.761,1.207,flax,1],[1.621,.683,.749,blue],[2.427,.746,.812,bone]
  ])
  // A towel folded across the rail at the first door.
  for(const s of sides){
    cloth.patch(flax,12,10,[.681,.724],(u,v)=>{
      const ripple=sin(u*18+v*1.14)*v
      return axis.pos(4.516+.681*u+.018*ripple,
        rise+1.013-(s>0?.846:.453)*v-.013*ripple,
        deck.end-.068+s*(.082*Math.min(1,10*v)+v*(.059+.039*ripple)))
    },2,.574)
  }
}

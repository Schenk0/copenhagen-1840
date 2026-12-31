import {box} from '../faelled/site'
import {floor,type Yard} from '../faelled/yard'
import {random,type Batch,type Frame} from '../geometry'
import {waterline} from '../landing'
import {groundContact,runoff} from '../traffic'
import {prop} from '../world'
import {pump,r,road} from './site'

// The low coping, the lighter walk and the worn edge of the carriage
// road converge just beyond the pump in Købke's morning view.
export function embankment({body,trim}:Yard){
  const rng=random(1091836)
  const stone=body.stone
  const paving=body.get('graniteSetts')
  const ashlar=[0xb39e89,0xb7a087,0xa08c7a,0xb2a08d,0xc0ad98,0xb19c85]
  const granite=[0xa69b8a,0x897f73,0x9b9186,0x938776,0x978e7e,0x8d8278]
  const pick=(colours:number[])=>colours[Math.floor(rng()*colours.length)]

  // Two arrises catch the light independently. The uneven top never
  // exposes a hole through to the water below the wall.
  function course(b:Batch,left:number,right:number,n:number,width:number,
    h:number,depth:number,stones:number[],size:number,bevel:number){
    const at=road.pos
    for(let x=left;x<right;){
      let end=Math.min(right,x+size*(.723+.684*rng()))
      if(right-end<size*.41)end=right
      const a=x+.004,c=end-.004
      const head=floor(road,(a+c)/2,n)+h+.012*(rng()-.5)
      const low=head-depth,rim=head-bevel
      const u=n-width/2+.011*(rng()-.5),v=n+width/2+.011*(rng()-.5)
      const tone=pick(stones)
      const cross=[[u,low],[u,rim],[u+bevel,head],[v-bevel,head],[v,rim],[v,low]]
      for(let i=1;i<cross.length;i++){
        const [m,y]=cross[i-1],[k,z]=cross[i]
        b.quad(tone,at(a,y,m),at(c,y,m),at(c,z,k),at(a,z,k))
      }
      b.quad(tone,at(a,low,v),at(a,low,u),at(a,rim,u),at(a,rim,v))
      b.quad(tone,at(c,low,u),at(c,low,v),at(c,rim,v),at(c,rim,u))
      x=end
    }
  }
  const start=-183.42,end=16.48,n=12.19
  const centre=(start+end)/2
  const base=waterline-.18,height=.37-base
  stone.box(0x796a55,road,centre,base+height/2,n,end-start,height,.411)
  stone.box(0x514f3d,road,centre,waterline+.117,n+.09,end-start,.627,.296)
  course(stone,start,end,n,.487,.427,.183,ashlar,1.151,.019)
  course(stone,start,end,n,.44,.239,.317,ashlar,.764,.013)
  prop(box(road,centre,n,end-start,.475))
  course(stone,start,47,7.236,.356,.049,.097,granite,.83,.012)
  course(stone,-103,57,-6.228,.312,.045,.089,granite,.724,.015)

  function setts(f:Frame,x0:number,x1:number,v:number,w:number,y:number){
    const top=(x:number,t:number)=>f.pos(x,floor(f,x,t)+y,t)
    const a=v-w/2,b=v+w/2
    paving.quad(0xd0c3b4,top(x0,a),top(x1,a),top(x1,b),top(x0,b),(x1-x0)*.558,w*.558)
  }
  // Granite under the cart wheels by the houses. The sandy pavement
  // on the lake side has only a kerb, with grass in the drainage strip.
  setts(road,-102,58,-6.461,1.884,.008)
  setts(road,-10.39,-6.86,-3.992,3.126,.009)
  setts(road,-10.39,-6.86,-8.847,2.88,.01)
  setts(pump,-1.27,1.271,0,1.84,.009)
  for(const s of [-1,1]){
    trim.stone.box(pick(granite),pump,1.28*s,.023,0,.148,.096,2.028)
    trim.stone.box(pick(granite),pump,0,.023,s*.955,2.415,.094,.116)
  }
  groundContact(pump.point(0,0),0,.81,.76,.76)
  runoff([pump.point(0,.35),pump.point(.14,.964),r(-8.97,6.897)])
}

import type {Batch,Frame} from '../geometry'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beech,black,chestnut,cordovan,oak,russet,strap,walnut} from '../sadel/leather'
import {skomager} from '../shopfront'
import {back,elm,rack,side} from './room'

const {floor}=skomager
const {cos,sin,PI}=Math
const flax=0xefd6a4

export function roll(wood:Batch,c:number,f:Frame,u:number,y:number,n:number,w:number,r:number){
  const at=(x:number,t:number,k=1)=>f.pos(u+x*w,y+r+r*k*sin(t),n+r*k*cos(t))
  for(let i=0;i<12;i++){
    const a=PI*i/6,b=a+PI/6
    wood.quad(c,at(-.5,a),at(.5,a),at(.5,b),at(-.5,b))
    for(const x of [-.249,.217])
      wood.quad(flax,at(x,a,1.021),at(x+.012,a,1.021),at(x+.012,b,1.021),at(x,b,1.021))
    for(const s of [-.5,.5]){
      wood.tri(chestnut,at(s,a,0),at(s,a),at(s,b))
      const q=(t:number,d:number)=>at(s*1.004,t,.184+.099*t+d)
      wood.quad(elm,q(a,0),q(a,.089),q(b,.089),q(b,0))
    }
  }
}

function shelf({wood}:Work){
  const y=floor+1.312
  for(const s of sides){
    const x=2.258+s*1.102
    wood.box(walnut,rack,x,y+.224,.034,.098,1.208,.067)
    for(const h of [y,y+.619]){
      wood.box(oak,rack,x,h-.074,.192,.086,.073,.358)
      rod(wood,oak,rack.pos(x,h-.331,.05),rack.pos(x,h-.083,.304),.028,5)
    }
  }
  for(const h of [y,y+.619]){
    wood.box(oak,rack,2.258,h-.021,.182,2.832,.042,.364)
    wood.box(beech,rack,2.258,h-.019,.363,2.852,.034,.016)
  }
  roll(wood,chestnut,rack,1.592,y,.216,1.334,.119)
  roll(wood,black,rack,2.886,y,.203,1.114,.105)
  roll(wood,0xc17b48,rack,1.684,y+.619,.206,1.451,.128)
  roll(wood,cordovan,rack,1.708,y+.875,.204,1.204,.093)
  dress(rack)('wicker',3.014,y+.619,.184,-.117,.826)
}

// A tanned skin hangs from two pins behind the open door. Let the narrower
// waist draw in between the shoulders and the two uneven haunches.
function hangingSkin({wood}:Work){
  const x=1.893,y=floor+2.406
  wood.box(walnut,back,x,y-.048,.048,1.717,.137,.095)
  for(const s of sides)rod(wood,oak,back.pos(x+s*.18,y-.013,.082),back.pos(x+s*.18,y+.017,.242),.017,7)
  const rows=[[0,.209,.191],[.172,.383,.442],[.246,.587,.517],[.309,.671,.691],
    [.46,.714,.603],[.578,.443,.401],[.82,.429,.484],[1.016,.498,.446],
    [1.207,.63,.604],[1.31,.655,.673],[1.461,.509,.532]]
  const fold=(i:number,j:number)=>{
    const [drop,l,r]=rows[j],t=i/12
    const u=x-l+(l+r)*t
    const z=.181+.038*sin(14*t+.81*drop)+.021*cos(32*t-.67*drop)
    const h=y-drop-.051*sin(t*PI)*Math.exp(-drop)-.069*drop*sin(t*9.41+.38)
    return back.pos(u,h,z)
  }
  for(let j=1;j<rows.length;j++)for(let i=1;i<=12;i++)
    wood.quad(russet,fold(i-1,j-1),fold(i,j-1),fold(i,j),fold(i-1,j))
  const put=dress(back)
  for(const s of sides)put('case',x+.387*s,floor,.259,.004*s,.919)
  roll(wood,cordovan,back,x-.063,floor+.321,.233,1.229,.115)
}

function apron(b:Work){
  const h=floor+1.946
  b.wood.box(walnut,side,4.593,h,.045,2.007,.122,.089)
  for(const x of [3.827,4.192,4.562,4.91,5.324])
    rod(b.wood,oak,side.pos(x,h-.015,.085),side.pos(x,h+.033,.212),.017)
  const x=4.192
  strap(b.wood,cordovan,side,[[x-.122,h-.339,.156],[x-.038,h+.012,.147],[x,h+.047,.16],
    [x+.033,h+.021,.17],[x+.148,h-.339,.158]],.029)
  const at=(i:number,j:number)=>{
    const t=i/10-.5,w=[.292,.31,.649,.692,.652][j],drop=[.29,.523,.611,.801,1.186][j]
    return side.pos(x+t*w,h-drop+t*.034*sin(j+.34),.164+.031*cos(18*t+j*.38))
  }
  for(let j=1;j<5;j++)for(let i=1;i<=10;i++)b.wood.quad(0x773f24,at(i-1,j-1),at(i,j-1),at(i,j),at(i-1,j))
  dress(side)('shawl',5.324,h-.742,.161,-.047,1,0,0,0x93abbc)
}

export function hides(b:Work){
  shelf(b)
  hangingSkin(b)
  apron(b)
}

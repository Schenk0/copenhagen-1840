import type {Frame,V} from '../geometry'
import type {Work} from '../mason'

type Kind='last'|'boot'|'shoe'|'slipper'|'unfinished'
type Options={scale?:number,turn?:number,side?:1|-1,colour?:number,tilt?:number}
const {sin,cos,PI}=Math
const colours={last:0xd19c60,boot:0x49332b,shoe:0x4c3025,slipper:0xe6d4ad,unfinished:0x975032}

// Half outlines in millimetres, from the heel round to the square toe.
// Pairs share a straight last. The tied ends and creases vary by side.
const sole:V[]=[
  [0,13,-137.5],[26,13,-131],[36,13,-107],[36,13,-66],[32,14,-24],
  [45,2,25],[48,0,66],[39,5,124],[28,9,137.5],
]
const shoulder:V[]=[
  [0,53,-134],[27,54,-124],[37,52,-99],[36,48,-65],[34,48,-22],
  [42,38,28],[44,34,65],[36,31,120],[25,30,133],
]
const quarter:V[]=[
  [0,87,-128],[21,81,-117],[30,75,-96],[31,72,-64],[28,77,-31],
  [20,80,2],[24,53,40],[29,43,89],[20,39,119],
]
const low:V[]=[
  [0,55,-128],[21,51,-117],[30,44,-96],[30,37,-64],[29,33,-29],
  [35,31,21],[32,33,61],[28,34,94],[23,32,118],
]

/** At zero turn the toe points along +n. Positive tilt raises it. */
export function shoe(work:Work,f:Frame,x:number,y:number,n:number,kind:Kind,
  {scale=1,turn=0,side=1,colour=colours[kind],tilt=0}:Options={}){
  const wood=work.wood
  const k=.001*scale,c=cos(turn),s=sin(turn),up=sin(tilt),flat=cos(tilt)
  const at=(u:number,h:number,z:number)=>{
    const d=z*flat-h*up
    return f.pos(x+k*(u*c+d*s),y+k*(h*flat+z*up),n+k*(d*c-u*s))
  }
  const point=([u,h,z]:V,sign=1)=>at(sign*u,h,z)
  function around(row:V[],fold=0){
    const edge=([u,h,z]:V,a:number)=>at(a*u,h+u*fold*side*a,z)
    return [...row.map(p=>edge(p,1)),...row.slice(1).reverse().map(p=>edge(p,-1))]
  }
  function join(dye:number,a:V[],b:V[]){
    for(let i=0;i<a.length;i++){
      const j=(i+1)%a.length
      wood.quad(dye,a[i],a[j],b[j],b[i])
    }
  }
  function cover(dye:number,row:V[],start=0){
    for(let i=start;i+1<row.length;i++){
      const a=row[i],b=row[i+1]
      if(a[0])wood.quad(dye,point(a),point(b),point(b,-1),point(a,-1))
      else wood.tri(dye,point(a),point(b),point(b,-1))
    }
  }
  const boot=kind==='boot',silk=kind==='slipper',bare=kind==='last',lasting=kind==='unfinished'
  const leather=boot?0x2d2623:colour
  const bottom=sole.map(([w,h,z],i):V=>[w,silk?h*.19:bare||lasting?(i===4?6:i>6?h:0):h,z])
  const welt=bottom.map(([w,h,z]):V=>[w*.96,h+(silk?5:bare?9:lasting?7:11),z*.986])
  if(lasting){
    // The upper has been pulled over the insole. Leave the folded margin
    // and the heads of the lasting tacks exposed to the cobbler.
    const inner=bottom.map(([w,h,z],i):V=>[w*(.69+.043*sin(i*7)),h+2,z*.894])
    cover(0xd6ac74,inner)
    join(0x653724,around(bottom),around(inner))
    const iron=work.iron
    for(const dir of [-1,1])for(let i=1;i<bottom.length;i++){
      const [w,h,z]=bottom[i]
      const u=dir*w*.855
      const head=(j:number)=>at(u+2.7*cos(j*PI/3),h+1.17,z*.958+2.7*sin(j*PI/3))
      for(let j=0;j<6;j++)iron.tri(0x737371,head(j),head(j+1),at(u,h,z*.958))
      const [a,t,d]=bottom[i-1],[b,q,e]=inner[i-1],[r,l,m]=inner[i]
      const fold=(s:number,colour:number)=>{
        const p=at(dir*(a+s*(w-a)),t+s*(h-t),d+s*(z-d))
        const edge=(g:number)=>at(dir*(b+g*(r-b)),q+g*(l-q)-.8,e+g*(m-e))
        wood.tri(colour,p,edge(s-.074),edge(s+.047))
      }
      fold(.43+.12*sin(7*i+dir*side),0x381f19)
      fold(.727,0x95623e)
      if(i<3||i>6)fold(.194,0x412619)
    }
  }else if(silk||bare)cover(bare?colour:0x755137,bottom)
  else{
    const heel=bottom.slice(0,4).map(([w,,z]):V=>[w*.95,0,z+1])
    cover(0x301f19,heel)
    cover(0x503225,bottom,3)
    join(0x39271f,around(heel),around(bottom.slice(0,4)))
  }
  if(bare||lasting)join(leather,around(bottom),around(welt))
  else{
    const edge=bottom.map(([w,h,z]):V=>[w,h+(silk?3:8),z])
    join(0x39261e,around(bottom),around(edge))
    join(silk?0xb58751:0x865337,around(edge),around(welt))
  }
  const waist=shoulder.map(([w,h,z]):V=>[w,silk?h*.59:h,z])
  const rim=silk?low:quarter
  join(leather,around(welt),around(waist))
  join(leather,around(waist),around(rim))
  const front=silk?6:5
  if(boot)cover(leather,rim,front)
  else{
    const crown=(i:number)=>at(0,rim[i][1]+(i===7?4:0),rim[i][2])
    for(let i=front;i+1<rim.length;i++)for(const dir of [-1,1]){
      wood.quad(leather,point(rim[i],dir),point(rim[i+1],dir),crown(i+1),crown(i))
    }
  }
  const opening=rim.slice(0,front+1)
  let lip=around(opening)
  if(bare||lasting){
    const beech=bare?colour:0xdbac71
    const neck:V[]=[[0,93,-119],[16,94,-112],[21,95,-94],[21,98,-65],[17,93,-35],[11,85,-9]]
    join(beech,lip,around(neck))
    cover(beech,neck)
    // Recess at the heel and a fine saw cut across the removable instep.
    const bore=(i:number,r:number)=>at(r*cos(i*PI/5),97.2+sin(i*PI/5)*r*.103,-79+r*sin(i*PI/5))
    for(let i=0;i<10;i++){
      wood.quad(0x96643b,bore(i,8),bore(i+1,8),bore(i+1,5),bore(i,5))
      wood.tri(0x472911,at(0,97.2,-79),bore(i,5),bore(i+1,5))
    }
    wood.quad(0x78502d,at(-21,98.4,-66),at(21,98.4,-66),at(21,98.4,-64),at(-21,98.4,-64))
    for(const dir of [-1,1]){
      wood.quad(0x78502d,at(21*dir,98.4,-66),at(21*dir,98.4,-64),
        at(31.5*dir,72,-63),at(31.5*dir,72,-65))
    }
  }else if(boot){
    // A pinched ankle, soft diagonal folds, then the swell of the calf.
    let seam:V[]=[]
    function shaft(h:number,w:number,d:number,fold:number,dye:number,finish=false){
      const row=[0,.58,1.09,PI/2,2.18,2.83].map((t):V=>
        [w*sin(t),h+fold*cos(t),-76-d*cos(t)])
      const next=around(row,fold*.44/w)
      join(dye,lip,next)
      lip=next
      if(finish)return
      const line=(i:number)=>at((i<2?-1:1)*(w+.7),h+(i<2?-1:1)*side*fold*.44,i%2?-75:-77)
      const ends=[line(0),line(1),line(2),line(3)]
      if(seam.length)for(const i of [0,2])wood.quad(0x281e19,seam[i],seam[i+1],ends[i+1],ends[i])
      seam=ends
    }
    shaft(101,39,57,4,0x33231e)
    shaft(121,46,61,-8,colour)
    shaft(144,39,54,6,colour)
    shaft(253,53,60,8,colour)
    shaft(343,52,60,0,colour)
    shaft(342,48,56,0,0x94613c,true)
    for(let j=0;j<lip.length;j++)wood.tri(0x271b15,lip[j],lip[(j+1)%lip.length],at(0,245,-76))
    for(const dir of [-1,1]){
      // Both braid loops can take the same peg across the top of the boot.
      const tab=(h:number,z:number,u:number)=>at((52+u*4)*dir,h+u*(h-335)/10,-76+z*(1+.14*u))
      const corners=[[336,-14],[360,-14],[365,-6],[365,6],[360,14],[336,14]]
      for(let j=1;j<corners.length;j++){
        const [h,u]=corners[j-1],[t,v]=corners[j]
        wood.quad(0xa17b4d,tab(h,u,-1),tab(h,u,1),tab(t,v,1),tab(t,v,-1))
      }
    }
  }else{
    const binding=opening.map(([w,h,z],i):V=>{
      const [a,,d]=waist[i]
      return [w+(a-w)*.17+(w?.6:0),h-4,z+(d-z)*.17]
    })
    const lining=opening.map(([w,h,z]):V=>[w*.914,h-2,z-(z+54)*.054])
    const floor=opening.map(([w,,z]):V=>[w*.858,silk?7:24,z-(z+54)*.082])
    join(silk?0xc19463:0x382519,around(binding),lip)
    join(silk?0xb38253:0x916345,lip,around(lining))
    join(silk?0xb99a72:0x4a2d21,around(lining),around(floor))
    cover(silk?0xdbc69e:0x896344,floor)
    if(!silk){
      // Three pairs of punched holes on the falling plane of the vamp.
      const tongue=(u:number,z:number,rise:number)=>at(u,80-.711*(z-2)+rise,z)
      wood.quad(0x281a14,tongue(-2,2,1),tongue(2,2,1),tongue(1,37,1),tongue(-1,37,1))
      for(const dir of [-1,1]){
        const u=dir*13
        wood.tri(0x291e18,tongue(dir*19,2,1),tongue(dir*17,2,1),tongue(dir*20,39,1))
        for(const z of [6,19,32]){
          wood.quad(0x1e1814,tongue(u-3,z,1),tongue(u,z+3,1),tongue(u+3,z,1),tongue(u,z-3,1))
          if(z===32)continue
          const raised=(a:number,r:number)=>tongue(u*(1-2*a),z+13*a+r,a===.5?4+dir:1.6)
          for(const a of [0,.5])wood.quad(0x9a7349,raised(a,-1),raised(a,1),raised(a+.5,1),raised(a+.5,-1))
        }
      }
    }
    // Soft ribbon on a square-toed slipper, narrower tied ends on the shoe.
    const knot=silk?0xad7850:0x64472f
    const bow=(u:number,h:number,z:number)=>at(u*side,(silk?34:79-.69*z)+h,(silk?69:5)+z)
    for(const dir of [-1,1]){
      const loop=silk?[[2,6,0,4],[19,12,1,10],[34,17,-2,13],[37,11,-4,12],[25,3,1,10],[3,4,0,4]]:
        [[1,3,0,1.8],[15,9,-4,2],[24,8,-2,2],[21,6,4,2],[12,4,6,2],[1,2,0,1.8]]
      const fold=(i:number,z:number)=>{
        const [u,h,v,r]=loop[i]
        return bow(dir*u,h+(dir<0?2:0)+(silk&&z===0?2:0),v+r*z)
      }
      for(let j=1;j<loop.length;j++){
        const face=silk?(j===4?0x966139:0xc79563):0x8c633e
        if(silk)wood.quad(j===4?0x95643d:0xdfb27d,fold(j-1,-1),fold(j-1,0),fold(j,0),fold(j,-1))
        wood.quad(face,fold(j-1,silk?0:-1),fold(j-1,1),fold(j,1),fold(j,silk?0:-1))
      }
      const r=silk?5:2,a=dir*(silk?25:17),d=silk?19:14
      wood.quad(knot,bow(-r,6,1),bow(r,6,1),bow(a+r,3,d),bow(a-r,3,d))
      wood.tri(knot,bow(a+r,3,d),bow(a-r,3,d),bow(a-r,1,d+6))
    }
    wood.quad(knot,bow(-5,10,-4),bow(5,10,-4),bow(5,10,5),bow(-5,10,5))
    for(const dir of [-1,1]){
      const z=dir>0?5:-4
      wood.quad(knot,bow(-5,10,z),bow(5,10,z),bow(5,-2,z),bow(-5,-2,z))
    }
  }
}

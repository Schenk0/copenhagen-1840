import {frame,type Frame,type P} from '../geometry'
import {shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {head,line,panel,screen,surround,type Opening} from '../nikolaj/masonry'
import {turnings} from '../trinity/carving'
import {ash,blue,brick,returnCourse,sand,type Frelsers} from './fabric'
import {bells,core,drumSide,eaves,low,stoneTop} from './site'
import {dial} from './dials'

function balusters(w:Frelsers,g:Frame,h:Opening){
  const b=w.steeple.stone
  for(const y of [h.y+.041,h.y+.882]){
    b.box(sand,g,0,y,-.211,h.r*2+.024,.106,.363)
    b.box(ash,g,0,y-.078,-.211,h.r*2+.046,.058,.282)
  }
  for(const s of sides)for(let i=0;i<4;i++){
    const u=s*(.267+(h.r-.439)*i/3)
    const shape:P[]=[[.085,.106],[.152,.107],[.19,.079],[.298,.121],[.423,.104],[.653,.049],
      [.688,.066],[.761,.067],[.814,.111]]
    turnings(w.high.stone,sand,g,u,-.212,shape.map(([v,r])=>[v+h.y,r]),7)
    b.box(ash,g,u,h.y+.761,-.211,.191,.116,.19)
  }
}

function louvre(w:Frelsers,g:Frame,h:Opening,y:number,opening:boolean){
  const b=w.steeple.stone
  const {spring,r}=h
  const h0=h.y+.857
  b.box(ash,g,0,.5*(y+spring),-.267,.233,spring-y,.427)
  b.box(ash,g,0,spring+r*.5,-.285,.269,r+.096,.419)
  b.box(sand,g,0,spring,-.248,2*r,.239,.478)
  raised(w.high.stone,sand,g,0,spring+r+.113,-.038,.311,.449,.272,.024)
  head(w.high.stone,0x875540,g,h,0,.398,-.02,.049,39)
  for(const s of sides){
    const lower=h0,top=spring-.124
    const x=s*(r+.099)*.5
    const gap=r-.089
    const wood=w.steeple.wood
    // Fold the pairs into the deep reveals to keep the shutter leaves
    // clear of bell ropes and of the passage at the wall.
    let f=shifted(g,s*r,opening?-.148:-.38)
    for(const direction of [1,-1]){
      const a=opening?s*direction*(direction===1?1.141:1.021):0
      const d=.25*gap
      const leaf=shifted(f,-s*d*Math.cos(a),-s*d*Math.sin(a))
      const dx=f.dx*Math.cos(a)+f.dz*Math.sin(a),dz=f.dz*Math.cos(a)-f.dx*Math.sin(a)
      const fp=frame([leaf.x,leaf.z],dx,dz)
      wood.box(0x803e2c,fp,0,(lower+top)*.5,0,gap*.5-.006,top-lower,.092)
      for(const v of [.199,.784]){
        const z=lower+(top-lower)*v
        for(const q of sides)wood.box(0x582e20,fp,0,z,q*.048,gap*.5-.005,.124,.086)
        w.high.iron.box(blue,fp,0,z,.109,gap*.5-.064,.041,.016)
      }
      f=shifted(f,-s*2*d*Math.cos(a),-s*2*d*Math.sin(a))
    }
    b.box(sand,g,s*r*.5,h.y+.048,-.381,r,.14,.839)
    if(!opening){
      // The large shutter beside the stair blocks the direct view in.
      w.high.wood.box(0x613321,g,x,(lower+top)*.5,-.519,gap,top-lower,.045)
    }
  }
  const p=line(h).slice(1,-1)
  panel(w.steeple.get('crownGlass'),0xb7b9af,g,p,-.44)
  panel(w.windows,0xffffff,g,p,-.437)
  if(opening){
    for(const s of sides){
      panel(w.windows,0xffffff,g,[[.13*s,h.y],[r*s,h.y],[r*s,spring-.109],[.13*s,spring-.109]],-.271)
    }
  }
  for(let j=1;j<8;j++){
    const a=Math.PI*j/8
    rod(w.high.iron,blue,g.pos(0,spring,-.399),g.pos(Math.cos(a)*r,spring+Math.sin(a)*r,-.399),.031)
  }
  balusters(w,g,h)
}

function bellStage(w:Frelsers,g:Frame,i:number){
  for(const s of sides)for(const u of [2.992,4.489]){
    const x=u*s
    const top=stoneTop-2.227
    w.steeple.get('red').box(brick,g,x,(bells+top)*.5,.104,.847,top-bells,.249)
    returnCourse(w.steeple.stone,sand,g,x,1.067,bells,[[-.229,.028],[-.218,.286],[-.097,.324],[0,.29],
      [.076,.234],[.152,.307],[.196,.293],[.286,.211]])
    returnCourse(w.steeple.stone,sand,g,x,1.052,top,[[-.552,.218],[-.513,.289],[-.407,.262],[-.198,.248],[-.146,.328],[-.058,.423],[.021,.415],[.043,.16]])
  }
  const r=core
  const b=w.steeple.stone
  course(b,sand,g,-r-.147,r+.147,bells-.043,[[-.182,0],[-.097,.093],[-.023,.128],[.041,.124],[.085,-.024]])
  course(b,sand,g,-r-.328,r+.328,stoneTop-2.237,[[0,-.011],[0,.122],[.168,.147],[.219,.24],[.364,.247],
    [.394,.325],[.49,.332],[.579,.144],[1.238,.154],[1.264,.268],[1.359,.338],[1.363,-.01]])
  course(b,0x7d7868,g,-r-.704,r+.704,stoneTop,[[-.821,-.025],[-.778,.32],[-.676,.469],[-.568,.536],
    [-.394,.551],[-.356,.701],[-.169,.724],[-.154,.799],[-.011,.805],[.049,-.041]])
  if(i===2 || i===4)dial(w,g,stoneTop-1.837)
}

export function belfry(w:Frelsers){
  const thickness=.868
  for(const i of [0,2,4,6]){
    const g=drumSide(i,core)
    const upper={x:0,r:1.393,y:bells+.033,spring:39.969}
    const lower={x:0,r:1.789,y:low+.021,spring:30.38}
    const pair=sides.map(s=>({x:s*1.189,r:.689,y:20.697,spring:22.553}))
    const holes=i===0?[upper]:i===4?[...pair,lower,upper]:[lower,upper]
    screen(w,g,-core,core,eaves-.063,stoneTop,thickness,holes,brick,0xa18b76)
    if(i===4)for(const h of pair){
      const p=line(h)
      panel(w.windows,0xffffff,g,p,-.391)
      panel(w.steeple.get('crownGlass'),0xc3bca7,g,p,-.417)
      surround(w.high.wood,0x423629,g,h,-.416,[[0,-.01],[-.051,-.01],[-.051,.071],[.012,.071]])
      head(w.high.stone,0x854d38,g,h,0,.242,-.018,.046,21)
      for(const s of sides)w.high.iron.box(blue,g,h.x+.246*s,21.911,-.399,.047,2.344,.068)
    }
    if(i!==0)louvre(w,g,lower,low,i===4||i===6)
    louvre(w,g,upper,bells,i!==0)
    course(w.steeple.stone,sand,g,-core-.142,core+.142,low,[[-.138,0],[-.091,.131],[.061,.144],[.086,.034],[.122,0]])
    course(w.steeple.stone,sand,g,-core-.426,core+.426,bells-1.212,[
      [-1.627,0],[-1.556,.168],[-1.48,.21],[-1.279,.207],[-1.25,.285],
      [-1.188,.286],[-1.107,.097],[-.618,.099],[-.566,.232],[-.471,.257],
      [-.409,.34],[-.331,.355],[-.315,.438],[-.099,.437],[-.06,.512],[.069,-.01]
    ])
    bellStage(w,g,i)
  }
}

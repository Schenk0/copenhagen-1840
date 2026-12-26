import * as T from 'three'
import {breezeShader,windTime} from '../breeze'
import {box,turn} from '../faelled/site'
import {canopy,flax,floor,iron,madder,oak,pennon,pile,rail,split,stand,tar,Yard} from '../faelled/yard'
import {random,type Frame} from '../geometry'
import {sides} from '../mason'
import {paint} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import {prop} from '../world'
import {a,grass,l,landing,m,ridge,shelter} from './site'

const {sin,cos,PI}=Math
const brass=0xcb9b56

// A survey signal visible from the edge of the glacis. The legs can
// stand on different ground while the sight line must be level.
function tripod(w:Yard,q:Frame,h:number,r:number){
  const y=floor(q)+h
  for(let i=0;i<3;i++){
    const u=r*sin(i*2*PI/3),n=r*cos(i*2*PI/3)
    const p=q.pos(u,floor(q,u,n)-.051,n)
    beam(w.body.wood,oak,p,q.pos(u*.124,y,n*.124),.076*h**.47,.081*h**.47)
    prop(box(q,u*.809,n*.809,.216*r+.11,.214*r+.11))
  }
  w.body.wood.post(oak,q.point(0,0),y-.107,y+.02,.243,.243)
  return y+.02
}

export function survey(parent:T.Group){
  const w=new Yard(),f=grass
  const flag=turn(f,12.432,2.1)
  const top=tripod(w,flag,4.716,1.817)
  for(const s of sides)w.body.wood.box(madder,flag,s*.381,top+.147,.061,.649,.273,.136)
  pennon(w,m(12.432,2.1),8.712,madder,3.737)
  for(const [x,n] of [[-29,-.113],[-4,.68],[31,3.632],[62,6.51],[106,10.82]]){
    const y=floor(f,x,n)
    for(let i=0;i<9;i++)w.body.wood.post(i%2?flax:madder,m(x,n),y+.412*i-.012,y+.412*(i+1),.064)
    prop(box(f,x,n,.141,.142))
  }
  const plumb=turn(f,-.652,1.102,.064)
  const h=tripod(w,plumb,1.233,.443),p=plumb.point(0,0)
  w.body.iron.post(brass,p,h,h+.079,.16,.152,16)
  w.trim.iron.post(iron,p,h+.078,h+.097,.139,.159,16)
  w.trim.iron.post(brass,p,h+.096,h+.117,.151,.113,16)
  for(const s of sides)w.trim.iron.box(brass,plumb,0,h+.197,s*.076,.049,.248,.037)
  const axis=(x:number)=>plumb.pos(x,h+.311+x*.033,0)
  rod(w.body.iron,brass,axis(-.312),axis(.47),.061,12)
  for(const x of [-.307,-.16,.206,.453])rod(w.trim.iron,iron,axis(x-.016),axis(x+.026),.071,12)
  rod(w.body.iron,0x243b44,axis(.479),axis(.483),.059,12)
  stand(plumb,-.787,.284,.013,.046,24,'tend')
  stand(f,.956,2.017,-1,1.067,5,'talk')
  const table=turn(f,3.612,4.117,-.342)
  const y=tripod(w,table,.933,.421)
  w.body.wood.box(split,table,0,y+.031,0,1.137,.069,.842)
  w.trim.wood.box(0xebe0cb,table,0,y+.068,0,.98,.009,.752)
  for(let i=0;i<5;i++){
    const c=i%2?0x627b75:0x9b6343
    rod(w.trim.wood,c,table.pos(-.426,y+.076,.211-i*.092),table.pos(.411,y+.076,.137-i*.051),.006,4)
  }
  dress(table)('ink',.35,y+.082,-.259)
  stand(table,.017,-.919,0,0,13,'write')
  pile(f,'chest',2.716,3.288)
  pile(f,'bundle',3.331,2.574,.457)
  pile(f,'case',4.65,4.537,.021)
  // Lay the measuring chain on the turf, rising over each small hump.
  const link=(i:number)=>{
    const x=12.4-i*.38,n=2.103-.033*i+.04*sin(i*.735)
    return f.pos(x,floor(f,x,n)+.032,n)
  }
  for(let i=0;i<43;i++){
    const [x,y,z]=link(i)
    rod(w.trim.iron,iron,link(i),link(i+1),.011,4)
    if(i%4===0)w.trim.iron.post(brass,[x,z],y-.021,y+.014,.049,.023,7)
  }
  stand(f,10.331,1.448,11.593,2.151,12,'stoop')
  stand(f,-3.711,-.044,-3.542,1.082,24,'stoop')
  stand(f,31.346,4.137,-.75,1,13)
  stand(f,62.433,5.896,2,1.35,12,'greet')
  stand(f,105.294,10.678,62,6,24)
  w.finish(parent,'Opmåling paa Glaciset',f,396,158)
}

function coffee(w:Yard,q:Frame,fruit:boolean){
  const y=pile(q,'table',0,0,0,1.15)+.921
  const put=dress(q)
  put(fruit?'oranges':'biscuits',-.286,y,-.169,.184,.871)
  put('pitcher',.449,y,-.207,-1.311,.923)
  put('coffeeCup',.261,y,.198,.794)
  put('coffeeCup',-.451,y,.199,.321)
  put('posy',-.661,y,-.184,.169,.633)
}

export function inn(parent:T.Group){
  const w=new Yard(),f=shelter
  canopy(w,f,4.67,3.48,true)
  pennon(w,a(-5.123,3.913),7.334,madder)
  pennon(w,a(5.123,3.913),6.53,0x425968)
  const host=turn(f,.492,-1.901)
  coffee(w,host,false)
  pile(host,'stool',.47,-.921)
  stand(host,.47,-.921,-.093,.2,16,'sell')
  stand(host,.371,.954,-.168,0,3,'talk')
  stand(host,-.98,1.327,.44,0,8,'watch')
  pile(f,'cask',-2.417,-2.523,.073)
  pile(f,'basket',-1.833,-2.013)
  pile(f,'hamper',-2.711,-1.623)
  stand(f,-3.131,-2.479,-2.223,-1.844,7,'stoop')
  pile(f,'nested',3.296,-2.244)
  pile(f,'waterPail',3.441,-1.597)
  for(const side of sides){
    const guest=turn(f,side*7.946,side<0?4.256:7.418,-.569*side)
    coffee(w,guest,true)
    stand(guest,1.47,.773,0,-.921,11,'talk')
    stand(guest,1.183,-.726,-1.218,.348,side<0?17:6,'watch')
    stand(guest,-1.502,.317,1.531,.33,side<0?3:1,'talk')
    pile(guest,'case',-1,-1.019,.389)
    rail(w,a(12*side,-8),a(21*side,-9))
  }
  // The course beside the water was barred to passing carriages.
  const barrier=turn(f,26.288,6.742,-.231)
  for(const side of sides){
    const u=side*3.721,n=side*2.613
    for(const i of [n,n+side*2.568]){
      const x=u+(i-n)*.141
      const h=floor(barrier,x,i)
      w.body.wood.post(0x524832,barrier.point(x,i),h-.05,h+1.317,.147,.117,6)
      w.trim.iron.post(iron,barrier.point(x,i),h+1.094,h+1.168,.147,.13)
      prop(box(barrier,x,i,.29,.29))
    }
    const p=(j:number)=>barrier.pos(u+.231,floor(barrier,u,n)+1.049,n+side*(4.161-.811*j))
    for(let i=0;i<7;i++)beam(w.body.wood,i%2?flax:madder,p(i),p(i+1),.139,.17)
    prop(box(barrier,u+.237,n+side*1.321,.209,5.66))
  }
  stand(barrier,-5.3,-4.325,2.942,.302,4)
  stand(barrier,-7.11,-3.742,-5.441,-2.018,19)
  stand(f,-32.651,18.181,-29,41,3)
  stand(f,-33.145,19.617,-33,17.955,8,'talk')
  w.finish(parent,'Strandpromenaden',f)
  familyWalk(parent)
}

// Shady detour off the exposed shore road. Two outward-facing seats
// frame the earthworks across the water, one party stopping to sketch.
function familyWalk(parent:T.Group){
  const w=new Yard()
  for(const u of [17,47,83,115]){
    const f=turn(ridge,u,8.678,Math.PI+.184*Math.sin(u))
    const y=floor(f)
    for(const side of sides){
      const x=side*1.367
      for(const n of [-.261,.261])w.body.wood.box(oak,f,x,y+.221,n,.103,.524,.116)
      beam(w.body.wood,oak,f.pos(x,y+.315,-.209),f.pos(x,y+1.084,-.429),.091,.082)
    }
    for(const side of sides)w.body.wood.box(split,f,0,y+.447,side*.138,3.407,.081,.26)
    for(const h of [.72,.911])w.body.wood.box(0x435948,f,0,y+h,-.314,3.409,.163,.059)
    prop(box(f,0,-.076,3.396,.736))
    if(u===47){
      stand(f,-.649,.073,-2,15,2,'draw')
      pile(f,'hamper',2.24,.099)
      stand(f,-1.936,1.423,-.511,.022,6,'talk')
      stand(f,-2.312,.752,-1.2,.044,19,'greet')
    }else if(u===115){
      stand(f,-2.21,.889,-1.643,21.104,3)
      stand(f,-3.43,.418,-2.173,.715,11,'talk')
    }
  }
  w.finish(parent,'Udsigt over Citadellet',ridge,268,129)
}

function nets(w:Yard){
  const mesh=new T.BufferGeometry()
  const v:number[]=[],uv:number[]=[],idx:number[]=[]
  const colour=paint(96,96,g=>{
    g.clearRect(0,0,96,96)
    g.lineWidth=7
    g.strokeStyle='#483528'
    g.beginPath()
    g.moveTo(0,0);g.lineTo(96,96)
    g.moveTo(0,96);g.lineTo(96,0)
    g.stroke()
    g.fillStyle='#77553b'
    g.fillRect(42,41,13,14)
  })
  const mat=new T.MeshStandardMaterial({map:colour,alphaTest:.191,side:T.DoubleSide,roughness:.914})
  mat.userData.outdoors=true
  mat.onBeforeCompile=shader=>{
    shader.uniforms.windTime=windTime
    shader.vertexShader=breezeShader+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float swell=windAt(position)*sin(2.8*windTime+position.z*7.8+position.x*6.4);
      transformed+=swell*.033*uv.y*vec3(.69,.06,-.31);
    `)
  }
  for(const [x,n,a,width] of [[-7.64,4.87,.252,7.843],[4.973,9.133,.239,9.932],[16.65,6.47,-.487,7.217]]){
    const f=turn(landing,x,n,a),top=floor(f)+3.6
    const base=v.length/3,cols=24,rows=7
    for(const side of sides){
      const u=side*width*.5
      w.body.wood.post(oak,f.point(u,0),floor(f,u)-.214,top+.361,.112,.069,8)
      beam(w.body.wood,tar,f.pos(u,top-1.046,0),f.pos(u,floor(f,u,1.411),1.411),.13,.155)
      prop(box(f,u,.747,.169,1.397))
    }
    prop(box(f,0,0,width,.181))
    const pt=(i:number,j:number)=>{
      const u=i/cols,d=j/rows
      const x=(u-.5)*width
      const high=top-.755*sin(PI*u)-d*(1.714+.511*cos(PI*u*2)+.133*sin(31*u))
      return f.pos(x,high,d*.091*sin(u*39)-sin(d*PI)*.179)
    }
    for(let i=0;i<=cols;i++){
      if(i){
        rod(w.body.wood,tar,pt(i-1,0),pt(i,0),.026)
        rod(w.trim.wood,oak,pt(i-1,rows),pt(i,rows),.013,5)
      }
      if(i%2===0){
        const [u,h,z]=pt(i,0)
        w.trim.wood.post(split,[u,z],h-.095,h+.088,.066,.059,6)
      }
      for(let j=0;j<=rows;j++){
        const vi=base+i*(rows+1)+j
        v.push(...pt(i,j))
        uv.push(i*width*4.8/cols,j*6.9/rows)
        if(i&&j)idx.push(vi,vi-1,vi-rows-2,vi,vi-rows-2,vi-rows-1)
      }
    }
  }
  mesh.setAttribute('position',new T.Float32BufferAttribute(v,3))
  mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  mesh.setIndex(idx)
  mesh.computeVertexNormals()
  const drapes=new T.Mesh(mesh,mat)
  drapes.receiveShadow=true
  w.body.group.add(drapes)
}

export function foreshore(parent:T.Group){
  const f=landing,w=new Yard()
  nets(w)
  const rnd=random(1840)
  // The maritime surface is below the turf here. Timber baulks and
  // rough stones make the transition down to the three moored boats.
  for(let i=-66;i<53;i++){
    const x=i*.831
    const n=18.236+rnd()*.691
    const height=1.621+rnd()*.591
    w.body.wood.post(i%3?oak:tar,l(x,n),-2.034,height-1.701,.414,.359,7)
    for(let j=0;j<2;j++)sphere(w.body.stone,[0x71675d,0x819086,0x8c8275][(i+j+99)%3],
      f,x+.386*j,-.723-.332*rnd(),n+.462+j*.231,.487+rnd()*.433,6,.558)
  }
  const repair=turn(f,-.563,5.84,.186)
  pile(repair,'stool',0,0)
  stand(repair,0,0,-1.451,-1.759,14,'net')
  pile(repair,'hawser',.462,.831)
  pile(repair,'basket',-1.086,.242,.538)
  stand(repair,1.29,-1.193,.116,-.036,4,'talk')
  const q=turn(f,7.437,5.011,.137)
  const y=pile(q,'table',0,0)+.791
  const put=dress(q)
  for(let i=0;i<=4;i++)put(i%2?'plaice':'cod',(i-2)*.24,y,.083*(i%2),1.661-.186*i)
  stand(q,.291,.936,0,-.783,9,'tend')
  stand(q,-.713,-1.122,0,.88,2,'watch')
  pile(q,'tub',1.541,0)
  pile(q,'washTub',2.404,-.114,.251)
  pile(q,'waterPail',1.917,1.271)
  stand(q,2.111,.639,2.388,-.116,7,'stoop')
  stand(f,-8.417,7.463,-7.737,5.461,5,'tend')
  pile(f,'bundle',-7.313,7.741)
  pile(f,'chest',-9.831,7.786)
  pile(f,'nested',-8.642,8.936)
  pile(f,'hawser',-2.634,14.622,.761)
  stand(f,1.356,16.474,4.14,21.743,3,'watch')
  stand(f,-19.221,11.313,-17,16,6,'talk')
  stand(f,-18.477,12.676,-19,11,11)
  stand(f,21.691,1.341,18,8,19,'greet')
  w.finish(parent,'Fiskerne ved Sundet',f,358,146)
}

import {type Frame,along,dist,random} from '../geometry'
import {beam,ring} from '../timbers'
import {sides} from '../mason'
import {rod} from '../moulding'
import type {YardWork} from '../wing'
import {at,depth,dock as f,half,jaw,mouth,point as p,rim} from './site'
import {width} from './profile'

const wet=0x493a2e,dry=0x836043,iron=0x423e34
const tar=0x362d26

// Five lines of rubbing strakes cross the oak sheathing. The top rail
// also covers the small chord error in the curve at the head of the pit.
function revetment({body,trim}:YardWork,g:Frame,span:number,rand:()=>number){
  const pine=body.wood,at=g.pos
  pine.box(0x44392f,g,span*.5,-depth/2,-.18,span+.052,depth+.045,.362)
  const sections=Math.ceil(span/6.317)
  for(let i=0;i<sections;i++){
    const a=span*i/sections,b=span*(i+1)/sections
    pine.box(dry,g,(a+b)*.5,.047,0,b-a-.009,.164,.526)
    pine.box(wet,g,(a+b)*.5,-.121,-.226,b-a-.003,.277,.279)
    for(let j=0;j<5;j++){
      const y=-.614-j*1.426
      pine.box(j===0?0x73543c:wet,g,(a+b)*.5,y,.117,b-a+.022,.27,.249)
    }
    for(let j=0;j<25;j++){
      const dye=j<4?0x795b43:rand()>.5?0x554536:0x493a30
      trim.wood.box(dye,g,(a+b)/2,-.166-j*.304,.026,b-a-.012,.299,.052)
    }
  }
  const bolts=Math.ceil(span/1.704)
  for(let i=0;i<bolts;i++){
    const x=span*(i+.321)/bolts
    pine.box(wet,g,x,-depth/2,.095,.181,depth,.149)
    for(const y of [-.614,-2.04,-3.466,-4.892,-6.318])
      rod(trim.iron,iron,at(x,y,.149),at(x,y,.273),.046,6)
    if(i%4===0){
      body.iron.box(iron,g,x,.139,-.04,.201,.026,.29)
      ring(trim.iron,iron,g,x,.224,.015,.114,.021,.366,14)
    }
  }
}

function shores({body,trim}:YardWork){
  const wood=body.wood,rng=random(1824)
  // Small opposing wedges under each keel block and diagonal shores at
  // the bilges. The foot of each shore bears against a wale on the wall.
  for(let i=0;i<36;i++){
    const n=(i-17.5)*1.409
    wood.box(0x534031,f,0,-7.327,n,2.447,.376,.713)
    wood.box(0x84644b,f,0,-7.079,n,1.799,.174,.602)
  }
  for(const s of sides){
    for(let i=0;i<18;i++){
      const n=-23.914+i*2.821
      for(const [x,y,t]of [[4.621,-4.948,-7.224],[0,-2.753,-6.169],[0,-.294,-3.276]]){
        const edge=n+.264*rng()
        const side=s*(half(edge)-.231-x)
        const u=(width(n,y)-.059)*s
        const base=p(side,t,edge),top=p(u,y,n)
        const dye=rng()>.57?0x7d6044:0x72583e
        beam(wood,dye,base,top,.252,.252,.013)
        if(x>0)wood.box(wet,f,side,t-.088,edge,.569,.441,.491)
        wood.box(0x79583b,f,u,y,n,.263,.421,.523)
        beam(trim.iron,iron,base,p(side+(u-side)*.032,t+(y-t)*.032,edge),.271,.279,.017)
      }
    }
  }
}

function sluices({body,trim}:YardWork){
  const wood=body.wood
  for(const n of [mouth-6.563,mouth-3.116]){
    wood.box(tar,f,0,-3.728,n,jaw*2,7.636,.397)
    for(const s of sides){
      const x=s*(jaw-.242)
      wood.box(dry,f,x,-2.521,n,.415,10.06,.598)
      for(const y of [.387,.779,2.15])body.iron.box(iron,f,x,y,n,.454,.136,.628)
      for(let i=0;i<4;i++){
        const a=s*(.159+jaw*i/4),b=s*(-.142+jaw*(i+1)/4)
        beam(wood,wet,p(a,-6.977,n-.281),p(b,-.261,n-.281),.249,.351)
        wood.box(0x69543e,f,a,-3.722,n-.26,.271,7.68,.243)
      }
      wood.box(dry,f,x*.586,-.79,n-.312,2.104,1.448,.362)
      const hinge=trim.iron
      for(const t of sides){
        hinge.box(iron,f,x*.586+.752*t,-.8,n-.503,.091,1.333,.073)
        ring(hinge,iron,f,x*.586+.752*t,-.741,n-.572,.136,.024)
      }
    }
    wood.box(dry,f,0,.079,n,jaw*2.04,.233,.692)
  }
  const n=mouth-.022
  wood.box(tar,f,0,-3.751,n,jaw*2.032,7.635,.584)
  for(const s of sides){
    const u=s*(jaw-.476)
    wood.box(0x705038,f,u,1.351,n,.432,4.386,.437)
    wood.box(0x4d3929,f,u,3.519,n,.549,.158,.582)
    for(const h of [.181,2.533,3.295])body.iron.box(iron,f,u,h,n,.482,.149,.493)
    for(const v of [-1,1])wood.box(0x6a4832,f,s*jaw*.51,.372+v*.345,n,jaw,.191,.277)
    beam(wood,wet,p(s*.07,.45,n),p(u,-6.371,n),.243,.411)
  }
}

export function basin(w:YardWork){
  const rng=random(261842)
  for(let i=1;i<rim.length;i++){
    const a=at(...rim[i-1]),b=at(...rim[i])
    revetment(w,along(a,b),dist(a,b),rng)
  }
  w.body.wood.box(0x352c23,f,0,-depth-.075,5.352,28,.148,91.46)
  for(let j=0;j<136;j++){
    const n=-37.131+j*.65
    w.trim.wood.box(j%3?0x544131:0x483a2d,f,0,-depth,n,27.553,.093,.642)
  }
  shores(w)
  sluices(w)
}

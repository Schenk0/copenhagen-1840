import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,random,type Frame} from '../geometry'
import {shifted,sides,type Work} from '../mason'
import {rod} from '../moulding'
import {pictureFrame,print} from '../prints'
import {sphere} from '../trinity/carving'
import {gilding,sky,stage} from './frame'
import {axis,bay,shopWindows} from './plan'
import {paintPlates,plate} from './plates'
import {atlasStand,cases,chart,cherry,lining,oxblood,table,tiers,walnut} from './room'
import {brass,green,ink,ivory} from './street'
import {drum,top} from './toys'

const colours=[0xb59561,oxblood,green,0x325464,0xbf7245,lining,0xd9c298]
const pick=(i:number)=>colours[i%colours.length]

function carton(b:Batch,sheets:Batch,f:Frame,x:number,h:number,n:number,w:number,y:number,c:number){
  b.box(c,f,x,h+y*.5,n,w,y,.277)
  const width=Math.min(w*.674,y*2.013)
  print(sheets,f,x,h+y*.429,n+.141,width,width*.182,plate.bundles[c%plate.bundles.length])
  b.box(c,f,x,h+y-.012,n,w+.014,.024,.293)
}

function shelves(work:Work,sheets:Batch){
  const b=work.wood,r=random(184068)
  for(const [k,{f,w,count}] of cases.entries()){
    const step=w/count
    for(const [j,h] of tiers.entries())for(let i=0;i<count;i++){
      const m=(i+.5)*step,seed=i+5*k+j*3
      if(k===0&&i>=2||k===2&&j===0){
        const q=step/(10+Math.floor(r()*5))
        for(let l=q;l<step-q;l+=q){
          const x=m+l-step*.5+q*.5,y=.234+r()*.207,n=-.034-r()*.064
          b.box(pick(seed+Math.floor(l*10)),f,x,h+y*.5,n-.124,q-.003,y,.249)
          for(const t of [.165,.789])b.box(gilding,f,x,h+t*y,n,q-.011,.009,.006)
        }
      }else if(j===1&&i===1||j===0&&k===1&&i===3){
        const image=k===0?plate.sound:k===1?plate.faces:plate.balloon
        const n=pictureFrame(work,f,m,h+.255,-.383,.421,.424,.028)
        print(sheets,f,m,h+.255,n,.421,.424,image)
        for(const s of sides)carton(b,sheets,f,m+.338*s,h,-.153,.203,.22+r()*.158,pick(i+k))
      }else if(k===1&&i===2||k===2&&j===2&&i===3){
        const f0=shifted(f,m,-.205)
        drum(b,f0,0,h,pick(seed))
        for(const s of sides)top(b,f0,.319*s,h,pick(seed+s))
      }else{
        const piles=2+Number(seed%4===0),span=(step-.116)/piles
        for(let l=0;l<piles;l++){
          const x=m+span*(l+.5-piles*.5),high=1+Math.floor(r()*3)
          const height=(.263+r()*.163)/high
          for(let t=0;t<high;t++){
            carton(b,sheets,f,x,h+t*height,-.184-r()*.067,span-.038-.024*t,height,pick(seed*3+l+t))
          }
        }
      }
    }
  }
}

function maps({wood:b,iron}:Work){
  const f=atlasStand
  // Bound charts lying beside a pair of open brass dividers.
  for(const [x,n,w,h] of [[.643,-.121,1.128,.045],[.629,-.217,1.052,.045],[.531,-.168,.929,.123]]){
    const y=table+h
    rod(b,ivory,f.pos(x-w/2,y,n),f.pos(x+w/2,y,n),.046,11)
    for(const s of sides){
      const u=x+w*.293*s,l=x+w*s*.5
      rod(b,oxblood,f.pos(u,y,n),f.pos(u+.026*s,y,n),.047,11)
      rod(b,0xc79556,f.pos(l,y,n),f.pos(l+.008*s,y,n),.041,11)
      rod(b,0x705238,f.pos(l+.004*s,y,n),f.pos(l+.009*s,y,n),.024,9)
    }
  }
  for(const [i,c] of [lining,0xe3c892,0xf0dcac].entries()){
    b.box(c,f,1.647,table+.008+i*.014,-.211,.686-i*.013,.014,.353)
  }
  const u=1.461,y=table+.053
  for(const s of sides){
    const at=(d:number)=>f.pos(u+d,y,-.211+s*d*.291)
    rod(iron,brass,at(0),at(.234),.009,6)
    rod(iron,ink,at(.234),at(.303),.005,5)
  }
  sphere(iron,gilding,f,u,y,-.211,.022,8,.014)
  b.box(cherry,f,2.38,table+.164,-.376,.482,.328,.318)
  for(let i=0;i<8;i++){
    const c=f.point(2.212+.114*(i%4),i<4?-.449:-.303),v=table+.46+.39*Math.abs(Math.sin(i*3.68))
    b.post(i%3?ivory:0xddc395,c,table+.328,v,.051,.051,9)
    b.post(walnut,c,v,v+.001,.036,.035,9)
    b.post(oxblood,c,v-.129,v-.111,.053,.053,9)
  }
}

function wares(work:Work,sheets:Batch){
  const b=work.wood
  const desk=shifted(axis,0,-4.062)
  drum(b,desk,7.452,table,lining)
  for(const s of sides){
    rod(b,cherry,desk.pos(7.154,table+.224,.059*s),desk.pos(7.581,table+.229,-.051*s),.009,6)
    sphere(b,walnut,desk,7.158,table+.224,.059*s,.017,7)
  }
  for(let j=0;j<3;j++){
    for(let i=0;i<4-j;i++){
      carton(b,sheets,desk,7.899+i*.216+j*.108,table+j*.098,.078,.199,.098,pick(i+j+3))
    }
  }
  const n=pictureFrame(work,desk,8.982,table+.287,-.046,.48,.449,.039)
  print(sheets,desk,8.982,table+.287,n,.48,.449,plate.faces)
  for(const s of sides){
    const u=8.982+.157*s
    rod(b,walnut,desk.pos(u,table+.394,-.055),desk.pos(u,table,-.195),.016)
    rod(b,brass,desk.pos(u,table+.044,-.026),desk.pos(u,table,.016),.021)
  }
  const left=shifted(desk,3.951,.086)
  b.box(lining,left,0,table+.043,0,.427,.086,.293)
  for(const s of sides)top(b,left,s*.105,table+.086,s>0?oxblood:green)
}

export function printShop(work:Work){
  const sheets=new Batch()
  print(sheets,axis,2*bay+.066,3.524,.251,4*bay-.059,.412,plate.fascia)
  const plaque=3*bay
  work.iron.box(brass,axis,plaque,2.332,.189,.452,.238,.049)
  print(sheets,axis,plaque,2.332,.217,.439,.226,plate.number)
  print(sheets,stage,0,sky.y,sky.n,sky.w,sky.h,plate.backdrop)
  print(sheets,chart.f,0,chart.y,.001,chart.w,chart.h,plate.sound,.289)
  for(const i of [0,2]){
    const x=shopWindows[i].x,w=.648,h=i?.661:.574,y=2.183
    const n=pictureFrame(work,axis,x,y,-.067,w,h,.027)
    print(sheets,axis,x,y,n,w,h,i?plate.balloon:plate.faces)
    for(const s of sides){
      const u=x+w*.38*s
      rod(work.iron,brass,axis.pos(u,y+h/2,-.051),axis.pos(u,2.634,-.051),.006,5)
      rod(work.iron,brass,axis.pos(u,2.634,-.051),axis.pos(u,2.634,.224),.009,6)
    }
  }
  maps(work)
  wares(work,sheets)
  shelves(work,sheets)
  const material=new MeshStandardMaterial({map:paintPlates(),vertexColors:true,side:DoubleSide,roughness:.736})
  sheets.mesh(work.group,material,false)
}

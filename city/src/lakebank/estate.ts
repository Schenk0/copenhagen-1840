import type {Group} from 'three'
import {finishDomestic,leafy,rose} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {turn} from '../faelled/site'
import {cottage as dwelling} from '../faelled/village'
import {Yard,canopy,dray,floor,rail,stand,tether} from '../faelled/yard'
import {random,type Frame} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {Fowl} from '../nytorv/fowl'
import {ash,block,cargo,oak,seat,tar} from '../stadsgrav/kit'
import {beam} from '../timbers'
import {sprig} from './flowers'
import {allotment,avenue,brewery,cottage,garden,inn,nursery,outskirts,shop} from './site'

const {sin,cos}=Math
const dyes=[0xe8caa2,0xecdee3,0xbb4e42,0xf6cc64,0xd78f77]
function innYard(w:Yard){
  const f=shop,put=dress(f)
  dwelling(w,inn,0)
  dwelling(w,brewery,9)
  const h=floor(f)+2.878,green=0x304438
  w.body.wood.box(green,f,0,h,4.223,4.14,.499,.118)
  lettering(w.trim.iron,0xddc28d,f,0,h-.134,4.293,'GJÆSTGIVERIE',.226,3.813)
  for(const s of sides){
    const u=7.389*s,n=s<0?5.491:6.858
    const a=turn(f,u,n)
    canopy(w,a,3.191,1.377,s>0)
    for(const t of sides)for(const d of sides)block(a,t*3.191,d*1.377,.168,.168)
    const v=n+.42
    for(const t of sides){
      const x=u+.748*t
      const top=cargo(f,'table',x,v,0,1.27)
      if(s>0){
        put(t<0?'greens':'roseTray',x-.275,top,v)
        put(t>0?'eggs':'roots',x+.317,top,v+.071)
      }else{
        put(t>0?'cheese':'rye',x-.286,top,v+.138,.261)
        put('pitcher',x+.331,top,v-.043)
        put('flagon',x+.321,top,v+.29,.373)
      }
    }
    cargo(f,'barrelBasket',u-2.122,v,.241,1.18)
    cargo(f,'chest',u+2.172,v,-.189)
    stand(f,u,v-.934,u-.244,v+.364,s>0?7:3,'sell')
    stand(f,u+.129,v+.987,u-.43,v,s>0?11:5,'browse')
  }
  dray(w,turn(f,-13.471,11.337,-1.774),'pails')
  tether(w.body.group,f,-11.65,7.648,-1.481,3)
  stand(f,-12.678,7.619,-11.65,8.231,3,'tend')
  cargo(f,'cask',11.288,5.121)
  cargo(f,'sack',12.018,5.346,.162)
  const t=seat(w,f,-15.217,-2.678)
  put('basket',-15.091,t,-2.681)
  cargo(f,'case',-13.467,-2.641)
  rail(w,f.point(-17.15,-7.983),f.point(12.991,-7.983))
  rail(w,f.point(12.99,-7.983),f.point(12.99,2.77))
  promenade([f.point(-14,14.861),f.point(-8.98,12.473),f.point(3,10.227),f.point(10.494,10.087),
    f.point(14.619,10.871),f.point(10.147,13.946),f.point(1.34,13.859),f.point(-11.241,16.913)],62,
    [{at:13,clothes:[2,7],pause:[19,6]},{at:47,clothes:[11]}])
}

function roses(w:Yard,f:Frame,x:number,n:number,l:number,seed:number){
  const r=random(seed)
  const end=x+l,a=floor(f,x,n)+1.62,b=floor(f,end,n)+1.683
  const p=(u:number,t:number)=>f.pos(x+l*u,a+(b-a)*u+t,n)
  for(const t of [0,.5,1]){
    const u=x+l*t,y=floor(f,u,n)
    w.body.wood.post(oak,f.point(u,n),y-.063,y+1.79,.047,.044,6)
  }
  for(const t of [0,-.498,-.971])rod(w.body.wood,ash,p(0,t),p(1,t),.033)
  const count=Math.floor(l/.31)
  for(let i=0;i<count;i++){
    const u=x+l*i/count,v=n+.158*sin(i),y=floor(f,u,v)
    const h=1.068+.781*r()
    leafy(w.body,f,u,v,y,.539,h*.832,0xafbd79)
    for(let j=0;j<5;j++)sprig(w,f,u+.363*r()-.185,v+.44*r()-.21,y,h*(.457+.528*r()),.049+.04*r(),dyes[(seed+j%2)%5])
  }
  block(f,x+l/2,n,l,.538)
}

function summerPlot(w:Yard){
  const f=garden,r=random(1840)
  const put=dress(f)
  dwelling(w,cottage,7)
  dwelling(w,allotment,3)
  dwelling(w,nursery,11)
  for(const s of sides){
    const edge=s*18.538
    rail(w,f.point(edge,-23),f.point(edge,11.67),'hurdle')
    rail(w,f.point(edge,-23),f.point(0,-23))
    rail(w,f.point(edge,11.67),f.point(edge*.857,11.67))
    const gardenEdge=s<0?-13.72:2.461
    roses(w,f,gardenEdge,8.913,11.32,s<0?77:244)
    for(const n of [10.428,15.731]){
      for(let j=0;j<14;j++){
        const x=s*(2.457+j*.846),h=floor(f,x,n)
        leafy(w.body,f,x,n,h,.89,.596+r()*.385)
        for(let i=0;i<5;i++){
          const u=x+.533*r()-.255,v=n+.521*r()-.238
          sprig(w,f,u,v,h,.292+.304*r(),.044+.042*r(),dyes[(j+i)%5])
        }
      }
      block(f,7.984*s,n,11.68,.64)
    }
    // A wide, open garden walk frames the entrance to the cottage.
    for(const n of [9.774,15.664]){
      const x=1.577*s,h=floor(f,x,n)
      w.body.wood.box(0x567053,f,x,h+1.17,n,.161,2.476,.171)
      block(f,x,n,.169,.177)
      for(let j=0;j<6;j++){
        const u=x+.116*cos(j*2.091),v=n+.151*sin(j*2.091),y=h+.417*j
        leafy(w.body,f,u,v,y,.617,.772)
        sprig(w,f,u,v+.193,y,.371,.097,dyes[(j+1)%5])
      }
    }
  }
  for(let i=0;i<8;i++){
    const n=9.541+i*.916,h=floor(f,0,n)
    w.body.wood.box(0x43583d,f,0,h+2.401,n,3.849,.14,.133)
    for(let j=-2;j<=2;j++){
      const x=.743*j
      leafy(w.body,f,x,n,h+2.315,1.116,.596+r()*.285)
      if(i%3)rose(w.trim,f,x+.052,n+.297,h+2.447,.127,dyes[(j+2)%5])
    }
  }
  for(const s of sides)beam(w.body.wood,oak,f.pos(s*1.577,floor(f,s*1.577,9.34)+2.308,9.34),
    f.pos(s*1.577,floor(f,s*1.577,16.212)+2.308,16.212),.123,.12)
  const g=turn(f,-10.433,1.69,.041)
  const t=cargo(g,'table',0,0,.063,1.27)
  for(const s of sides)put(s>0?'roseTray':'daisies',-10.43+s*.283,t,1.721,.178*s,.841)
  cargo(g,'plantpot',1.224,.134,0,1.62)
  cargo(g,'waterPail',-1.383,.016)
  stand(g,-.126,.922,0,0,5,'flowers')
  stand(g,-1.812,1.214,-.366,.624,10,'talk')
  const s=seat(w,f,4.412,3.97)
  put('pail',3.617,s,3.941)
  put('basket',4.172,s,3.942)
  stand(f,11.817,6.413,11.736,4.171,8,'stoop')
  const poultry=new Fowl()
  for(let i=0;i<9;i++){
    const x=9.432+4.372*r(),n=1.821+3.683*r()
    poultry.place('hen',f,x,floor(f,x,n),n,r()*6.28,1.027,i%3?0xb0784b:0xf6e2b2)
  }
  poultry.mesh(w.trim.group)
  const a=allotment.f
  roses(w,a,-5.22,7.44,7.412,619)
  cargo(a,'barrelBasket',-2.416,3.971)
  cargo(a,'chest',4.073,3.691)
  stand(a,-1.614,3.917,-2.243,3.717,7,'tend')
  const b=nursery.f
  dray(w,turn(b,4.387,6.936,-.329),'field')
  stand(b,3.287,5.813,4.343,6.771,3,'watch')
  stand(b,1.43,5.757,3.061,5.716,9,'talk')
  finishDomestic(w.body)
  promenade([avenue.point(250,-.615),avenue.point(281,-.53),avenue.point(331,-.66),
    avenue.point(362,-.61),avenue.point(368,0),avenue.point(359,.91),avenue.point(306,1.016),
    avenue.point(257,1.071),avenue.point(247,.084)],210,
    [{at:61,clothes:[5,10],pause:[73,6]},{at:151,clothes:[7]},{at:201,clothes:[8,3]}])
}

export function homesteads(parent:Group){
  const lodgings=new Yard()
  innYard(lodgings)
  for(const [i,h] of outskirts.slice(0,2).entries())dwelling(lodgings,h,i?7:3)
  lodgings.finish(parent,'Blaagaardsveien · Gjæstgiverie',shop,327)
  const gardens=new Yard()
  summerPlot(gardens)
  gardens.finish(parent,'Haverne ved Blaagaard',garden,325)
  const far=new Yard()
  for(const [i,h] of outskirts.slice(2).entries())dwelling(far,h,8+i)
  far.finish(parent,'Blaagaard · Udsigten',avenue,516,139)
}

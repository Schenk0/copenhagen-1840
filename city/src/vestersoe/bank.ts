import {finishDomestic,leafy,rose} from '../backyards/domesticPlants'
import {box} from '../faelled/site'
import {floor,rail,type Yard} from '../faelled/yard'
import {along,dist,random,type P} from '../geometry'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {prop} from '../world'
import {house,mare,rails} from './site'

const boards=[0x99774e,0x896445,0xa37e56,0x836141,0x846346,0x9a6f47]
const oak=0x775538

// Six horizontal planks, with a narrow strip pitched over the end
// grain. The top rail steps down with the land at each post.
function paling({body,trim}:Yard,a:P,b:P){
  const f=along(a,b),l=dist(a,b),bays=Math.ceil(l/2.597),width=l/bays
  const p=f.pos
  prop(box(f,l/2,0,l+.118,.175))
  for(let i=0;i<bays;i++){
    const u=i*width,v=u+width
    const h=floor(f,u),z=floor(f,v)
    for(let j=0;j<6;j++){
      const k=.168+.208*j
      const c=boards[(j+3*i)%6]
      beam(body.wood,c,p(u,h+k,.031),p(v,z+k,.031),.038,.202,.003)
      trim.iron.post(0x513f2e,f.point(v-.069,.053),z+k,z+k+.012,.009,.009,5)
    }
    beam(body.wood,0xaa895b,p(u-.029,h+1.336,0),p(v+.039,z+1.336,0),.211,.056,.008)
    body.wood.box(oak,f,u,h+.621,0,.117,1.493,.158)
    if(i===bays-1)body.wood.box(oak,f,v,z+.611,0,.138,1.484,.167)
  }
}

export function lakeside(w:Yard){
  const r=random(18361852),{trim}=w
  for(const [j,way]of rails.entries())for(let i=1;i<way.length;i++){
    if(!j)paling(w,way[i-1],way[i])
    else rail(w,way[i-1],way[i])
  }

  // Warm little clusters above the lane echo the light flowers on the
  // fence in Kyhn's painting. Keep the centre of the water view clear.
  for(let i=0;i<5;i++){
    const x=28.991+.81*i,n=17.454+.062*i
    const h=floor(house,x,n)
    let prev=house.pos(x,h-.041,n)
    for(let j=0;j<6;j++){
      const u=x+.142*j*Math.cos(i*2.39),v=n-j*.142+.097*r()
      const y=h+.481+j*.287+.051*r()+.12*Math.sin(2.111*i)
      const tip=house.pos(u,y,v)
      rod(trim.wood,oak,prev,tip,.031-j*.004,4)
      leafy(trim,house,u,v,y-.192,.873,.716,0xb0c37a)
      if(j>=3)for(let k=0;k<8;k++){
        rose(trim,house,u+.376*(r()-.5),v-.193-.264*r(),y+.242*r(),.038+r()*.027,
          (k+i)%3?0xffefbf:0xe9b470)
      }
      prev=tip
    }
  }
  for(let i=0;i<48;i++){
    const x=27.372+r()*6.479,n=11.199+r()*1.516
    const h=floor(house,x,n)
    leafy(trim,house,x,n,h,.477+r()*.375,.345+r()*.471,0x95a763)
    if(i%3===0)rose(trim,house,x,n,h+.463+r()*.21,.034,0xe3c25f)
  }
  for(let i=0;i<26;i++){
    const x=.864+r()*.912,n=r()*.944-.472
    leafy(trim,mare,x,n,floor(mare,x,n),.254,.13+r()*.122,0xbabd77)
  }
  for(let i=0;i<48;i++){
    const x=34.55+r()*1.162,n=14.665+r()*4.982
    const h=floor(house,x,n)
    leafy(trim,house,x,n,h,.883+r()*.465,.968+r()*.775,0x93a86e)
  }
  finishDomestic(trim)
}

import {leafy,rose} from '../backyards/domesticPlants'
import {barrow} from '../carts'
import {frame,random,type P} from '../geometry'
import type {MarketCloth} from '../marketCloth'
import type {Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'

// A handcart standing behind the baskets, after the illustration of
// the market by Lille Kirkestræde. Pots fit between its flared sides.
export function flowerCart(w:Work,cloth:MarketCloth,p:P,a:number){
  barrow(p,a,'empty')
  const f=frame(p,Math.cos(a),Math.sin(a))
  const clay=w.get('whitewash'),r=random(18400610)
  const red=[0xa53639,0xde8e72,0xda5047],white=[0xf1d3b2,0xf6ebd0,0xfffcf0]
  for(const s of [-1,1]){
    for(let i=0;i<4;i++){
      const u=(i-1.5)*.49,n=s*(.247+r()*.027),pt=f.point(u,n)
      const radius=.172+r()*.049,base=.717,soil=base+radius*1.72
      const terracotta=[0xb86c43,0xc28361,0x9e573d][(i+1+s)%3]
      clay.post(terracotta,pt,base,soil,radius*.691,radius,12)
      clay.post(terracotta,pt,soil-.063,soil+.011,radius+.015,radius+.016,12)
      clay.post(0x513624,pt,soil,soil+.014,radius-.019,radius-.019,12)
      const h=soil+.494+r()*.511+.181*s
      const top=f.pos(u+.026,h+.137,n+.025*s)
      rod(w.wood,0x8e7444,f.pos(u,soil,n),top,.012,6)
      leafy(w,f,u,n,soil,.565,h-soil+.199,0xb6ce96)
      const petals=(i+s+2)%3===1?white:red
      for(let j=0;j<4;j++){
        const angle=j*2.39+u*1.6,x=u+.175*Math.sin(angle),z=n+.168*Math.cos(angle)
        const y=h-.21*r()
        rod(w.wood,0x697246,f.pos(u,soil,n),f.pos(x,y,z),.008,5)
        leafy(w,f,x,z,y-.219,.279,.317,0xc5dca2)
        for(let l=0;l<5;l++){
          const phase=l*2.399
          rose(w,f,x+.06*Math.sin(phase),z+.061*Math.cos(phase),y+r()*.073,.04+r()*.018,petals[l%3])
        }
      }
    }
  }
  cloth.throw(f,-.322,1.191,.352,.697,.42,3)
}

// A loaded cart beside the two willow flats. Packing cases
// under the baskets bring the goods up to the lip of the cart.
export function greensCart(cloth:MarketCloth){
  const p:P=[60.122,-88.639],a=1.344
  barrow(p,a,'empty')
  const f=frame(p,Math.cos(a),Math.sin(a)),put=dress(f)
  for(const s of [-1,1]){
    put('case',s*.441,.717,-.244,.018*s)
    put('case',s*.437,.717,.226,-.025*s)
  }
  put('greens',-.482,1.063,-.012,-.289,1.129)
  put('pilekurv',.417,1.064,.226,.083,1.11)
  put('asparagus',.411,1.063,-.251,.032)
  cloth.throw(f,-.269,1.19,.368,.947,.391,2)
}

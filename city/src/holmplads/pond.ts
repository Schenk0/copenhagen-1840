import {block,hands,hemp,iron,oak,pine,tar} from '../fladen/kit'
import {along,dist,random} from '../geometry'
import {waterline} from '../landing'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {booms,point} from './site'

// An estacade, not a walkable quay. Keep the water visible through
// the piles under the two outer rails. No dredging sheds or plank fence.
export function mastPond({body,trim}:YardWork){
  const r=random(1745)
  for(const [j,[a,b]] of booms.entries()){
    const f=along(a,b),length=dist(a,b),n=Math.round(length/2.278)
    for(let i=0;i<=n;i++){
      const u=i*length/n,q=f.point(u,r()*.117-.056)
      if(i||!j){
        const h=waterline+1.128+r()*.319
        body.wood.post(i%4?tar:oak,q,waterline-.57,h,.21,.177,9)
        body.wood.post(0x28251b,q,waterline-.09,waterline+.209+r()*.115,.219,.209,9)
        trim.iron.post(iron,q,h-.173,h-.113,.199,.199,9)
        trim.wood.post(0x8c7661,q,h-.011,h+.011,.153,.151,9)
      }
      if(i%4===0){
        const v=Math.min(length,u+4*length/n)
        if(v>u)for(const d of sides){
          const y=waterline+(d>0?.806:.389)
          beam(body.wood,d>0?oak:tar,f.pos(u,y,d*.223),f.pos(v,y,d*.223),.17,.216)
        }
      }
      if(i<n&&i%5===1)beam(body.wood,tar,f.pos(u,waterline+.886,.054),
        f.pos(u+length/n,waterline-.128,.049),.156,.169)
    }
  }
}

// Bauer records a well near the middle of the island, of little use
// for drinking. The coping, winding frame and work here are inferred.
export function well({body,trim}:YardWork){
  const f=point(64.912,57.719,.21),p=f.pos
  turnings(body.stone,0x928878,f,0,0,[[-.018,.967],[.145,.945],[.194,.88],
    [.767,.84],[.797,.927],[.942,.926],[.973,.879],[.973,.611],[.041,.611]],14)
  body.iron.post(0x23211b,f.point(0,0),.043,.056,.674,.674,14)
  block(f,0,0,2.184,1.719)
  for(const s of sides){
    body.wood.box(oak,f,s*.968,.992,0,.162,2.011,.168)
    trim.iron.box(iron,f,s*.968,1.898,0,.194,.082,.201)
    beam(body.wood,tar,p(.947*s,1.384,0),p(.947*s,.038,-.877),.1,.132)
  }
  rod(body.wood,pine,p(-1.108,1.714,0),p(1.295,1.714,0),.138,10)
  for(let j=0;j<13;j++)rod(trim.wood,hemp,p(-.31+j*.042,1.714,0),p(-.273+j*.042,1.714,0),.178,10)
  rod(trim.iron,iron,p(1.314,1.714,0),p(1.314,1.384,.281),.047)
  rod(trim.wood,oak,p(1.279,1.384,.281),p(1.623,1.384,.281),.068)
  rod(body.wood,hemp,p(.205,1.713,.166),p(.205,.09,.166),.021)
  const {man,set}=hands(f)
  set('waterPail',-1.11,1.075)
  set('tub',-1.842,.628)
  man(1.726,.73,1.309,.212,3,'tend')
  man(-1.844,1.682,-1.617,.699,4,'stoop')
}

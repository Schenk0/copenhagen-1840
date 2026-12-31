import {barrow} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {stand} from '../placement'
import {bay,home,hospital,inside,path,rows,school,stores} from './site'

export function neighbours(){
  const rng=random(82729)
  const cast=[4,3,7,5,19,3,8,7,2,11,6,3,8]
  const outfit=()=>cast[Math.floor(rng()*cast.length)]
  for(const r of rows){
    const {f,width,count,seed}=r
    const put=dress(f),set=stand(f),at=f.point
    const angle=Math.atan2(f.dz,f.dx)
    if(seed%2||seed===0||seed===4||seed===16||seed===38||seed===40||seed===50){
      const a=3+rng()*8,b=width-2-rng()*6
      const n=3.63+rng()*.453
      const people=Array.from({length:Math.ceil(width/44)},outfit)
      if(seed%7===1)people[0]=3
      errands([at(a,n),at(a+1.6,n-.73),at((a+b)*.5,n-.52),at(b-1,n-.83),
        at(b,n),at(b-1,n+.691),at(.5*(a+b),n+1.12),at(a+1.495,n+.826)],
        people,.91+rng()*.351,seed%7===1?[0]:[])
    }
    const u=bay(r,Math.floor(count*(.254+rng()*.48)))
    if(seed%8===1&&r!==home.r){
      barrow(at(u,1.563),angle,seed%3===0?'cloth':seed%3===1?'cargo':'food')
      onDuty(at(u,.488),at(u,2),3,'talk')
      onDuty(at(u+.315,2.77),at(u,.488),outfit(),'browse')
    }else if(seed%5===3){
      onDuty(at(u,.724),at(u+.818,1.616),outfit(),'talk')
      onDuty(at(u+.818,1.616),at(u,.724),outfit(),'wait')
      set('wicker',u-.793,.562,.265)
    }
    for(let i=1;i<count;i+=3+Math.floor(rng()*4)){
      if(r===home.l&&Math.abs(i-10)<2||r===home.r&&Math.abs(i-8)<2)continue
      const x=bay(r,i)
      if(Math.abs(x-u)<4)continue
      switch(Math.floor(rng()*5)){
        case 0:
          set('tub',x,.557)
          set('pail',x+.557,.532,.124)
          break
        case 1:
          put('broom',x,.016,.149,0,1,0,.167)
          set('stool',x-.588,.521,.408)
          break
        case 2:
          set('case',x,.511,.047)
          put('bundle',x,.352,.506,.19)
          break
        case 3:
          set('wicker',x,.522,-.179)
          break
        default:
          set('daisies',x,.522,2*rng(),.857)
      }
    }
  }

  const l=inside(home.l),r=inside(home.r)
  marketCart(l.point(-19.453,2.128),Math.atan2(l.dz,l.dx),2,'greens')
  onDuty(l.point(-19.308,.885),l.point(-18.05,2),3,'talk')
  onDuty(l.point(-17.913,3.349),l.point(-19.31,1),8,'browse')
  barrow(r.point(12.021,1.38),Math.atan2(r.dz,r.dx),'cloth')
  onDuty(r.point(11.651,2.676),r.point(13,1.4),7,'watch')
  onDuty(r.point(12.739,.411),r.point(11.651,2.676),4,'talk')
  const s=school[0],x=s.width*.5
  onDuty(s.f.point(x-1.236,1.935),s.f.point(x+1.87,1.736),2,'talk')
  onDuty(s.f.point(x+1.872,1.816),s.f.point(x-.741,1.318),19,'watch')
  const gate=hospital.f.point
  onDuty(gate(1.184,.824),gate(-1.25,1.731),25,'sentry')
  onDuty(gate(-1.25,1.731),gate(1.184,.824),7,'talk')
  onDuty(gate(-1.87,2.553),gate(.385,.371),19,'watch')
  for(const {f,width} of stores){
    const u=width*.459
    const set=stand(f)
    set('chest',u,1.218,1.65)
    set('case',u+1.267,1.04,-.141)
    onDuty(f.point(u+.416,2.14),f.point(u,1.212),3,'stoop')
  }
  errands(path([156,576],[184,569],[322,516],[461,457],[642,386],[772,341],[808,341],
    [813,338],[783,334],[760,337],[627,384],[452,453],[322,508],[182,562]),
    [7,3,8,5,13,3,19,6,2,7,4,11,3,6,5],1.28,[1,5,12])
}

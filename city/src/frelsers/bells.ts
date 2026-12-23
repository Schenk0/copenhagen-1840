import {type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {outline,sphere,turnings} from '../trinity/carving'
import {type Frelsers} from './fabric'
import {bells,low} from './site'
import {clockFloor,shaft,timberTop} from './landings'
import {beam} from '../timbers'

const oak=0x875838,heartwood=0x714931,aged=0x59402c,iron=0x493d32,black=0x2d2926,bronze=0x967144,lip=0x9d804d

// The year is 1840. Keep the five old bells, including Gyldenløve's
// gift and the pair by Tessin. The carillon came almost a century later.
function bell(w:Frelsers,x:number,n:number,axle:number,r:number,c:number,reach:number){
  const b=w.room.iron,small=w.fittings.iron
  const body=axle-2.285*r
  const section:P[]=[
    [1.71,.002],[1.692,.319],[1.614,.476],[1.558,.525],[1.491,.557],[1.448,.553],
    [1.383,.544],[1.312,.541],[1.227,.549],[.882,.611],[.601,.694],[.463,.745],
    [.336,.832],[.287,.872],[.267,.925],[.221,.957],[.124,.962],[.052,1.004],
    [0,1.001],[-.016,.944],[.079,.777],[.171,.744],[.328,.697],[.574,.598],
    [.884,.519],[1.274,.452],[1.369,.427],[1.455,.341],[1.481,.001],
  ]
  turnings(b,c,shaft,x,n,section.map(([h,u])=>[body+h*r,u*r]),32)
  for(const [h,u] of [[.031,1.007],[.114,.962],[.292,.882],[1.198,.561],[1.252,.558],[1.466,.555],[1.504,.552]]){
    const y=body+h*r
    turnings(small,lip,shaft,x,n,[[y-.018*r,(u-.015)*r],[y,(u+.014)*r],[y+.021*r,(u-.014)*r]],28)
  }
  for(const sign of sides){
    const a=body+1.691*r
    const u=x+sign*.146*r
    outline(b,c,shaft,u,a+.116*r,n,.142*r,.171*r,.043*r,10)
    const v=n+.553*r*sign
    outline(small,lip,shaft,x,a-.86*r,v,.189*r,.234*r,.029*r)
    rod(small,bronze,shaft.pos(x,a-.969*r,v),shaft.pos(x,a-.546*r,v),.02*r,5)
    rod(small,bronze,shaft.pos(x-.097*r,a-.772*r,v),shaft.pos(x+.097*r,a-.772*r,v),.023*r,5)
  }
  // The headstock swings on transverse iron trunnions. Bent iron
  // hangers hold the crown, with the clapper free below the soundbow.
  rod(b,black,shaft.pos(x,body+1.561*r,n),shaft.pos(x,body-.262*r,n),.047*r)
  turnings(b,iron,shaft,x,n,[[body+.491*r,.041*r],[body+.031*r,.111*r],[body-.32*r,.064*r]],10)
  sphere(b,black,shaft,x,body+.063*r,n,.166*r,12)
  w.room.wood.box(oak,shaft,x,axle,n,reach-.103,.55*r,.407*r)
  w.room.wood.box(aged,shaft,x,axle+.324*r,n,reach*.835,.172*r,.307*r)
  rod(b,iron,shaft.pos(x-reach*.53,axle,n),shaft.pos(x+reach*.53,axle,n),.066)
  for(const s of sides)for(const d of [.186*r,.343*r,reach*.381]){
    const u=x+d*s
    const lo=axle-(d>r*.42?.272:.489)*r
    b.box(iron,shaft,u,lo,n,.069,.042,.426*r)
    for(const k of sides){
      const p=shaft.point(u,n+.213*r*k)
      b.post(iron,p,lo,axle+.44*r,.015,.015,6)
      b.post(iron,p,axle+.393*r,axle+.449*r,.033,.031,6)
    }
  }
}

function cage(w:Frelsers){
  const b=w.room.wood,t=w.fittings.iron
  const rear=3.116,front=.623
  const divisions=[-2.677,-1.101,.56,2.637]
  const y=bells+3.478,h=timberTop-.337
  for(const n of [rear,front]){
    for(const v of [bells+.194,y-.164,h-.261]){
      b.box(aged,shaft,0,v,n,5.576,.294,.237)
    }
    for(const u of divisions){
      b.box(oak,shaft,u,(bells+h)*.5,n,.232,h-bells,.226)
      for(const v of [bells+.413,y-.354,y+.144,h-.548]){
        t.box(iron,shaft,u,v,n,.249,.116,.237)
        for(const z of [n-.142,n+.142]){
          rod(t,black,shaft.pos(u,v,z),shaft.pos(u,v,n),.037)
        }
      }
    }
    for(const s of sides){
      beam(b,oak,shaft.pos(2.678*s,bells+.316,n),shaft.pos(s*1.904,y-.248,n),.147,.169)
      beam(b,aged,shaft.pos(.15*s,y+.047,n),shaft.pos(s*2.519,h-.221,n),.155,.187)
    }
  }
  for(const x of divisions){
    for(const v of [bells+.154,y-.148,h-.246]){
      b.box(oak,shaft,x,v,1.864,.218,.268,3.033)
    }
    for(const z of [rear,front]){
      beam(b,aged,shaft.pos(x,bells+.406,z),shaft.pos(x,y-.171,3.739-z),.149,.161)
    }
  }
  for(const [i,r] of [.538,.624,.817].entries()){
    const x=(divisions[i]+divisions[i+1])*.5
    bell(w,x,1.873,y,r,i===2?0x9a753f:i===0?0x76664e:0x807056,divisions[i+1]-divisions[i])
    const u=x+.327
    beam(b,heartwood,shaft.pos(u,y,1.871),shaft.pos(u,y-.185,.517),.069,.069)
    const end=shaft.point(u,.525)
    w.room.wood.post(0xba9c77,end,bells-.041,y-.161,.022,.022,6)
    for(const v of [bells+.894,bells+1.467]){
      t.post(iron,end,v-.051,v+.061,.034,.034,6)
    }
  }
  // The smaller pair hangs above, leaving the western way up clear.
  for(const [x,r] of [[-1.83,.426],[1.541,.392]]){
    const v=timberTop-1.461
    const a=x<0?-2.677:.56,z=x<0?-1.101:2.637
    for(const u of [a,z])b.box(oak,shaft,u,v-.131,1.842,.176,.247,2.863)
    bell(w,(a+z)*.5,1.444,v,r,0x927046,z-a)
  }
}

function ropes(w:Frelsers){
  const b=w.room.wood
  // The ringers stand in the open storey under the clock. Guides
  // keep their ropes away from moving weights and timber braces.
  for(const [i,x] of [-1.57,.055,1.927].entries()){
    const p=shaft.point(x,.525)
    b.post(0xb9a382,p,low+.774,bells,.021,.021,7)
    for(const y of [low+.777,low+1.409]){
      turnings(b,0x7d6146,shaft,x,.525,[
        [y-.062,.016],[y-.047,.049],[y+.039,.05],[y+.059,.024]
      ],7)
    }
    b.post(i===1?0x7a4032:0xb48461,p,low+.8,low+1.385,.041,.039,9)
    outline(b,0x805632,shaft,x,low+.532,.525,.148,.247,.023,12)
    w.room.iron.post(iron,p,clockFloor-.189,clockFloor+.139,.077,.068,8)
  }
}

export function peal(w:Frelsers){
  cage(w)
  ropes(w)
}

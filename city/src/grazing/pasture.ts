import {type P,clamp,dist,random} from '../geometry'
import {ease} from '../hoof'
import {type drove,giveWay,verge} from '../strandvej/drove'
import {strideLength,type Species} from './rig'

const {sin,cos,hypot,atan2,exp,PI}=Math
const turn=(v:number)=>atan2(sin(v),cos(v))
const direction=(p:P,q:P)=>atan2(p[1]-q[1],q[0]-p[0])

// Start in little families facing in related directions. Their offset from
// the parent and preferred patch persist across a walk out of the field.
const family=[
  [0,0,.12],[2.43,-1.69,1.08],[-2.81,-2.14,-.94],[4.12,-4.47,.38],
  [-5.62,1.68,-2.36],[5.38,1.88,-1.32],[-4.7,-6.27,2.1],[-1.42,-6.19,-1.49],
]
const cowFields=[1,4,7,9,11,12,13,15,16]
const counts=[8,4,6,7,5,6,8,4,7,5,7,5,4,4,7,4,3]
export function makeHerd(index:number,field:number[]|typeof drove){
  const roadside=!Array.isArray(field)
  const [x,z,r]=roadside?field.bounds:field
  const centre:P=[x,z]
  const cattle=roadside||cowFields.includes(index)
  const rand=random(719+index*2359)
  const offset=index?rand()*PI*2:.27
  const spread=cattle?1.556:1.074
  function animal(species:Species,home:P,yaw:number,colour:number,mother=-1){
    const scale=species==='cow'?1.599+rand()*.206:species==='lamb'?.537+rand()*.167:.901+rand()*.133
    const p:P=[...home]
    return {p,yaw,scale,home,colour,species,mother,heading:yaw,
      age:rand()*31.29,phase:rand(),look:0,walk:0,pace:0,alert:0,
      trot:0,graze:rand()<.724?1:0,hold:rand()*8.69+.61,go:0,prick:0,flight:0}
  }
  const herd:ReturnType<typeof animal>[]=[]
  if(roadside){
    for(const {home,yaw,colour} of field.stock){
      const cow=animal('cow',home,yaw,colour)
      cow.graze=0
      herd.push(cow)
    }
  }else for(let i=0;i<counts[index];i++){
    const [u,v,a]=family[i]
    const home:P=[x+spread*(u*cos(offset)+v*sin(offset)),z+spread*(v*cos(offset)-u*sin(offset))]
    const colour=cattle?(index+i)%7:[0,1,3,2,6,4,5,2][i]
    herd.push(animal(cattle?'cow':'ewe',home,a+offset,colour))
  }
  if(!cattle){
    for(const i of [0,1,3,5].slice(0,counts[index]-4)){
      const ewe=herd[i]
      const a=ewe.yaw+PI*.5
      const spot:P=[ewe.p[0]+1.49*cos(a),ewe.p[1]-1.49*sin(a)]
      herd.push(animal('lamb',spot,ewe.yaw-.561+rand(),ewe.colour,i))
    }
  }

  const last:P=[x,z]
  function tick(dt:number,visitor:P){
    const smooth=1-exp(-dt*5.7)
    for(const f of herd){
      const {p,scale,yaw,home}=f
      const baby=f.mother!==-1
      const base=baby?herd[f.mother].p:home
      f.age+=dt*(1+.061*sin(f.age*.077))
      f.hold-=dt
      f.go-=dt
      f.prick-=dt
      f.flight-=dt
      const range=dist(p,visitor)
      const target=direction(p,visitor)
      const gaze=turn(target-yaw)
      const alarm=1.647+.62*scale
      const alert=ease(range,7.36,alarm+.68)
      f.alert+=(alert-f.alert)*smooth
      if(!roadside&&range<alarm&&f.flight<.53){
        f.flight=(baby?1.94:2.33)+rand()*1.361
        f.go=f.flight
        f.hold=3.481+rand()*2.38
        f.heading=target+PI+(rand()-.5)*.81
      }
      const lost=dist(p,base)
      if(f.flight<=0){
        if(f.hold<0&&f.go<0){
          f.heading=lost>2.42?direction(p,base)+(rand()-.5)*.671:yaw+(rand()-.5)*2.34
          f.go=1.239+rand()*3.63
          f.hold=f.go+3.611+rand()*9.547
          f.prick=f.go+rand()*1.899
        }
        if(baby&&lost>3.618){
          f.go=1.451
          f.heading=direction(p,base)
        }
      }
      const origin=roadside?home:centre
      const margin=roadside?verge(home,p):dist(p,centre)/r
      const returnTo=direction(p,origin)
      let chosen=f.heading
      if(roadside)chosen+=turn(returnTo-chosen)*ease(margin,.31,.726)
      else if(margin>.68)chosen+=turn(returnTo-chosen)*ease(margin,.68,.886)
      if(range<1.46)chosen=target+PI+(margin>.71?.926:0)
      let desired=f.go<0?0:(cattle?.664:baby?.654:.529)
      if(f.flight>0)desired=(cattle?1.874:baby?1.57:1.64)*ease(f.flight,.0,.76)
      else if(baby&&lost>2.96)desired=1.231
      if(roadside){
        const refuge=range<7?giveWay(home,visitor,last):undefined
        if(refuge){
          chosen=direction(p,refuge)
          desired=1.71*ease(dist(p,refuge),.15,1.31)
          // Finish the turn if the body is clear but the head is still
          // across the track.
          if(desired<.91&&range<3.9&&Math.abs(gaze)<1.65){
            chosen=target+PI
            desired=.91
          }
          f.flight=.59
        }else if(margin>.99){
          desired=.83
          chosen=returnTo
        }
      }
      let avoid=0
      for(const other of herd){
        if(other===f)continue
        const reach=(other.scale+scale)*.569
        const ahead=turn(direction(p,other.p)-chosen)
        const between=dist(p,other.p)
        if(between>reach+1.482||Math.abs(ahead)>1.65)continue
        const yieldTo=ease(between,reach+1.44,reach)*ease(Math.abs(ahead),1.648,.12)
        avoid+=(ahead<0?1:-1)*yieldTo*1.392
        if(between<reach+.192&&Math.abs(ahead)<.901)desired*=.24
      }
      const angle=turn(chosen+clamp(avoid,-1.419,1.419)-yaw)
      const turning=1-.86*ease(Math.abs(angle),.391,1.99)
      desired*=turning
      f.pace+=clamp(desired-f.pace,-dt*2.381,dt*1.549)
      const rate=f.flight>0?2.798:cattle?1.048:1.745
      const rotation=clamp(angle*smooth,-dt*rate,dt*rate)*ease(f.pace,.02,.157)
      f.yaw+=rotation
      p[0]+=cos(f.yaw)*f.pace*dt
      p[1]-=sin(f.yaw)*f.pace*dt
      // Make room for a neighbour or a visitor arriving faster than the
      // animal can turn. Avoid a sudden reversal at the field margin.
      function space(q:P,minimum:number){
        const dx=p[0]-q[0],dz=p[1]-q[1],d=hypot(dx,dz)
        if(d>minimum||d<1e-5)return
        const k=(minimum-d)*Math.min(1,dt*10)/d
        p[0]+=dx*k
        p[1]+=dz*k
      }
      for(const other of herd)if(other!==f)space(other.p,(scale+other.scale)*.474)
      space(visitor,.41+scale*(.327+.42*cos(gaze)**2))
      const outside=roadside?verge(home,p,true):dist(p,centre)
      const limit=roadside?1:r-2
      if(outside>limit){
        p[0]=origin[0]+(p[0]-origin[0])*limit/outside
        p[1]=origin[1]+(p[1]-origin[1])*limit/outside
      }
      const speed=(f.pace+.169*Math.abs(rotation)/Math.max(dt,.0001))/scale
      f.walk+=(ease(speed,.034,.36)-f.walk)*smooth
      f.trot+=(ease(speed,.916,1.617)-f.trot)*smooth
      f.phase=(f.phase+speed*dt/strideLength(f.trot))%1
      const watch=alert*ease(Math.abs(gaze),2.533,1.032)
      const glance=clamp(gaze,-.871,.871)*watch
      const interest=glance+sin(1.165*f.age)*.162+sin(f.age*.331)*.236+angle*.313*f.walk
      f.look+=(clamp(interest,-.951,.951)*(1-.636*f.graze)-f.look)*smooth
      const pause=sin(.616*f.age+f.colour)>.862
      const chew=pause||f.prick>0||f.flight>0?0:.974+.026*sin(f.age*.77)
      const down=chew*(1-f.alert)*(1-.451*f.walk)*(roadside?.29:1)
      f.graze+=(down-f.graze)*(1-exp(-dt*(f.flight>0?8.21:alert>.52?5.27:2.697)))
    }
    last[0]=visitor[0]
    last[1]=visitor[1]
  }
  return {herd,centre,r,tick,cattle}
}

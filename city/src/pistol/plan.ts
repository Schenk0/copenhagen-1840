import type {Plan} from '../courts'
import type {District} from '../district'
import {look} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'

// The generated fronts normally have one gutter each, 1.39 m out.
// These houses share one instead. Preserve the returns on Grønnegade
// and Østergade, and the other house also numbered 288.
const shared=new Set(Array.from({length:22},(_,i)=>'Købmager:'+(292+i)))
export function laneDrain({key,seed}:{key:string;seed:number}){
  return shared.has(key)||key==='Købmager:70'&&seed===1946||
    key==='Købmager:283'&&seed===2027||key==='Købmager:284'&&seed===1120||
    key==='Købmager:288'&&seed===1959
}

// The Pistolstræde house and the existing Grønnegade house share 287.
// Its east party wall leans away from 311. Leave the street house in place.
export const plot:Plan=[[225.488,-371.644],[221.2,-369.5],[219.098,-373.704],[223.105,-375.707]]
export const axis=along(plot[0],plot[1]),pt=axis.point
export const width=dist(plot[0],plot[1]),depth=4.7
export const gate={l:3.26,r:4.584,head:2.536}
export const stair={head:1.506,foot:4.294,back:-7.449,front:-6.138,count:16}
export const deck={l:.373,r:5.437,edge:-5.854,side:4.305,end:1.194,balcony:3.033}
export const rise=3.028,plate=8.919
export const court=pt(2.4,-2.36)

// The notch of 285 reaches the lane between 312 and 311. Follow their
// party walls, ending the wing short of the house on Grønnegade.
export const workshop:Plan=[[235.56,-372.793],[231.73,-370.617],[228.139,-376.44],[231.925,-378.574]]
export const washEnd=12.68
export const washEdge=[pt(2.865,washEnd),pt(5.609,washEnd)] satisfies [P,P]
const {head,foot,back,front,count}=stair
const {l,r,edge,side,end,balcony}=deck
export const run=foot-head

function rect(x:number,u:number,n:number,v:number){
  return [pt(x,n),pt(u,n),pt(u,v),pt(x,v)]
}
const footprints=[
  [plot[0],pt(gate.l,0),pt(gate.l,-depth),plot[3]],
  [pt(gate.r,0),plot[1],plot[2],pt(gate.r,-depth)],
  // Enclose the three sides of the stair, and keep the street graph at
  // ground level. The player's height selects the turns above this plan.
  rect(width,r,-depth,0),rect(l-.067,l,back,-depth),rect(r,r+.099,back,-depth),
  rect(l-.067,r+.099,back-.126,back),rect(l,foot,back,front),
  rect(2.865,5.609,washEnd,washEnd+.118),workshop
]

function local([x,z]:P):P|undefined{
  const a=x-axis.x,b=z-axis.z
  if(Math.abs(a)>9.2||Math.abs(b)>9.2)return
  const u=a*axis.dx+b*axis.dz,n=a*axis.dz-b*axis.dx
  if(u>l-.18&&u<r+.18&&n>back-.22&&n<end+.22)return [u,n]
}
const slope=(x:number)=>rise*clamp((foot-x)/run,0,1)

function level(p:P,y=0){
  const q=local(p)
  if(!q)return
  const [x,n]=q
  if(n<=front&&n>=back&&x>=head&&x<=foot){
    const h=slope(x)
    return y>h+rise*.5?h+rise:h
  }
  if(y>rise*.5)return y>rise*1.5?rise*2:rise
}

function flight(p:P,y:number){
  const q=local(p)
  if(!q)return
  const [x,n]=q
  if(n<back||n>front||x<head-.602||x>foot+.602)return
  const h=slope(x),i=y>h+rise*.5?1:0
  if(Math.abs(y-h-i*rise)>.31)return
  return {station:x-head,dx:axis.dx,dz:axis.dz,run,count,top:(i+1)*rise,drop:rise,first:.5}
}

// The two flights run in the same direction. At each landing the open
// gallery returns past the well, then goes round the side of the house.
function limit(p:P,y:number,pad:number){
  const q=local(p)
  if(!q)return
  const [x,n]=q
  if(y<.001&&(n>front+.53||n<back||x<foot-.2||x>r))return
  let best=Infinity,u=x,v=n
  function candidate(t:number,s:number){
    const gap=(t-x)**2+(s-n)**2
    if(gap<best){best=gap;u=t;v=s}
  }
  function span(a:number,b:number,c:number,d:number){
    candidate(clamp(x,a+pad,b-pad),clamp(n,c+pad,d-pad))
  }
  // Following the radius around an inside corner avoids jumping sideways
  // as the nearest point switches from one run of boards to another.
  function corner(a:number,b:number,dx:number,dn:number){
    const t=x-a,s=n-b
    if(t*dx<=0||s*dn<=0||t*dx>=pad||s*dn>=pad)return
    const k=Math.max(1,pad/Math.hypot(t,s))
    candidate(a+t*k,b+s*k)
  }
  if(y<.34){
    span(foot,r,back,-depth)
    span(l,r,front,-depth)
    corner(foot,front,1,1)
  }
  const floor=Math.round(y/rise)
  if(floor>0&&Math.abs(y-floor*rise)<.34){
    span(l,head,back,-depth)
    span(l,r,edge,-depth)
    span(side,r,edge,end)
    span(balcony,r,0,end)
    span(foot,r,back,-depth)
    corner(head,edge,-1,1)
    corner(foot,edge,1,1)
    corner(side,-depth,1,-1)
    corner(side,0,1,1)
  }
  const h=slope(x)
  if(Math.abs(y-h)<.34||Math.abs(y-h-rise)<.34){
    span(head-.94,foot+.94,back,front)
    corner(head,front,-1,-1)
    corner(foot,front,1,-1)
  }
  if(best<Infinity)return pt(u,v)
}

// A camera ray may pass over a handrail, through the low gate, or over
// the court. The ground footprints alone would close off the upper walk.
function blocked(p:P,y:number){
  const q=local(p)
  if(!q)return
  const [x,n]=q
  const upper=y>rise-.36
  const floor=y>rise*1.5?2*rise:rise
  const above=y-floor
  if(n>=-depth-.169&&n<.141){
    if(!upper)return x<gate.l+.156||x>gate.r-.181||y>gate.head-.213
    return x<side+.193||x>r-.157||Math.abs(above)<.366||y>plate-.574
  }
  if(n<-depth){
    if(n<back+.158||x<l+.151||x>r-.155||y>plate-.517)return true
    const centre=x>head-.156&&x<foot+.156
    if(centre&&n<front+.103){
      const d=y-slope(x)
      if(d<.31||Math.abs(d-rise)<.429)return true
      if(x>foot-.16&&y>2*rise-.427)return true
      const rail=n>front-.206||n<back+.209
      return rail&&(d<1.179||d>rise-.31&&d<rise+1.201)
    }
    if(centre&&n<edge+.216&&upper&&above<1.142)return true
    return Math.abs(above)<.438
  }
  if(upper&&x>balcony-.127&&n<end+.193){
    if(Math.abs(above)<.356||y>plate-.745)return true
    const sidePost=x<balcony+.204||x>r-.206
    const rail=n>end-.204
    return sidePost&&rail||(sidePost||rail)&&above<1.128
  }
}

const fork:P=[250.75,-379.15],turn:P=[224.31,-365.98],entry:P=[258.1,-365.8]
// Through the 1.10004 m gap between 70 and 302. Stay parallel to the
// long step of 302 until its corner, then turn past the sill of 301.
const lane:P[]=[[270.96,-332.23],[268.326647,-339.897993],[267.590806,-341.901115],
  [266.699392,-344.272312],[263.11,-353.76],entry,fork,
  [244.12,-391.2],[241.88,-396.48],[236.56,-404.2]]
// Opposing stoops on 308 and 312 leave just 1.17 m between them.
const branch:P[]=[fork,[246,-376.9],[240.374,-373.848],[238.592,-372.828],[233.998,-370.566],
  [231.168,-368.357],[227.693,-366.474],[226.074,-365.039],[226.2,-363.9],turn]
const middle=(gate.l+gate.r)/2
const x=(foot+r)/2,landing=(l+head)/2,z=(front+back)/2
const passage=[turn,pt(middle,1.93),pt(middle,-5.27),pt(x,-5.27)]
const floor=[pt(x,z),pt(landing,z),pt(landing,-5.27),pt(x,-5.27)]
const view=pt(3.75,.589)
// A route to each balcony also lets the guide lead a visitor back down
// from midway along either gallery. Only ground paths go in passages.
const outlook=[pt(x,.589),view]
const first=[...branch,...passage.slice(1),...floor,...outlook]
export const galleryPath=[...first,pt(x,.589),pt(x,-5.27),...floor,...outlook]

export const pistol:District={
  sites:[{name:'Pistolstræde',x:court[0],z:court[1],omit:[],footprints}],
  visits:[
    look('Peder Madsens Gang',entry,fork,2.87,
      'The drain runs down the middle. Follow it towards Grønnegade and look for the narrow opening on the left. Pistolstræde ends in a little court.'),
    look('Pistolstræde',turn,pt(2.79,0),3.409,
      'The house with three bays shared plot 287 with a house on Grønnegade. Step through the low passage and climb the timber stair. The galleries are recorded, but their layout here is a reconstruction.'),
    look('Paa Svalen',view,pt(4.302,9.861),1.344,
      'The upper rooms shared a wooden stair between two houses. Look down at the washing in the little court, then follow the gallery back to the stairs.',rise*2)
  ],
  passages:[lane,branch,passage],
  level,flight,limit,blocked
}

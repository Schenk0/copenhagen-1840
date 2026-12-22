import {bank,watchPlan} from './bankPlan'
import { along,dist,frame,type P } from './geometry'

// Four corners run round each wing from the street edge. Openings are
// distances from the same end at front and back, followed by clear width.
export type Plan=[P,P,P,P]
export type Opening=[at:number,back:number,width:number]
export type Wing={p:Plan;gate?:Opening}
export function foundations({p:[a,b,c,d],gate}:Wing):Plan[]{
  if(!gate)return [[a,b,c,d]]
  const [outside,inside,span]=gate
  const front=along(a,b),rear=along(d,c)
  return [
    [a,front.point(outside-span*.5,0),rear.point(inside-span*.5,0),d],
    [front.point(outside+span*.5,0),b,c,rear.point(inside+span*.5,0)]
  ]
}

// Scale the common outline of the 1731 and 1844 drawings to the street
// lines in the 1806 layer. Retain the old alley between numbers 53 and
// 125. The post office only acquired 125 and 126 in 1843.
export const mailAngle=.635
const datum=frame([-68.12,-331.36],Math.cos(mailAngle),Math.sin(mailAngle))
export const court=(u:number,d:number)=>datum.point(u,-d)
const row=(u:number)=>27.286-.063*(u+2.044)
const side=(d:number)=>d<22.295?row(d):25.88-.0136*(d-22.295)
const outer=(d:number)=>court(side(d),d)
export const post={
  house:{p:[[-68.12,-331.36],[-44.94,-316.82],outer(8.52),court(-.04,8.52)],gate:[13.682,13.07,3.454]},
  office:{p:[court(7.21,8.52),court(7.21,32.28),court(-.114,32.28),court(-.04,8.52)]},
  wing:{p:[outer(8.52),outer(32.28),court(18.86,32.28),court(18.86,8.52)]},
  vestibule:{p:[court(7.21,8.52),court(11.04,8.52),court(11.04,13.36),court(7.21,13.36)]},
  clock:{p:[court(-.114,32.28),outer(32.28),outer(38.76),court(-.23,38.76)],gate:[13.18,13.3,3.064]},
  stalls:{p:[outer(38.76),outer(64.42),court(18.72,64.42),court(18.72,38.76)]},
  barn:{p:[court(.49,64.42),outer(64.42),outer(71.59),court(.22,71.47)]},
  wall:{p:[court(1.56,44.55),court(.85,64.42),court(.31,64.42),court(1.22,44.55)]},
  alley:{p:[[-93.59,-294.68],[-105.98,-304.03],[-105.53,-304.38],court(1.55,44.27)]},
} satisfies Record<string,Wing>

// Five bays and a carriage entry, with brewing and malt work in the
// long narrow plot. The arrangement behind the front is approximate.
export const brew=along([-118.5,-320.2],[-126.2,-310.5])
export const yard=(u:number,d:number)=>brew.point(u,-d)
export const brewery={
  house:{p:[[-118.5,-320.2],[-126.2,-310.5],[-136.1,-317.5],[-128.5,-327]],gate:[10.35,10.05,2.822]},
  workshop:{p:[yard(4.66,12.04),yard(5.34,29.52),yard(1.75,29.54),[-128.5,-327]]},
  malting:{p:[yard(1.75,29.54),yard(13.71,29.55),[-155.15,-332.09],[-147.65,-340.79]]},
  wall:{p:[yard(12.81,12.03),yard(13.7,29.6),yard(13.24,29.55),yard(12.47,12.04)]}
} satisfies Record<string,Wing>

function precinct(name:string,id:string,p:P,plan:Record<string,Wing>){
  return {name,x:p[0],z:p[1],omit:[id],footprints:Object.values(plan).flatMap(foundations)}
}
export const precincts=[
  precinct('Den Kongelige Postgaard','Frimands:55',court(13.03,25),post),
  precinct('Slotsholmsvagten','Strand:72',watchPlan.block.p[0],watchPlan),
  precinct('Nationalbanken i Kjøbenhavn','Strand:71',bank.house.p[1],bank),
  precinct('Bryggergaarden','Frimands:123',yard(8,18),brewery)
]
export const custom=new Set(precincts.flatMap(p=>p.omit))
export function archway(wing:Wing,back:boolean){
  if(!wing.gate)return
  const [,y,w]=wing.gate
  return {x:back?dist(wing.p[2],wing.p[3])-y:wing.gate[0],w}
}


// Waypoints across the usable apron and through the barrel-vaulted
// passages. The cross yard turns towards the older exit in Løvstræde.
export const passages:P[][]=[
  [court(13.7,-5.24),court(13.617,-.564),court(13.03,8.53),court(13.056,23.08),court(13.079,41.56),court(4.022,41.227),court(-25.08,40.819),court(-29.83,40.828),[-119,-314]],
  [[-119,-314],yard(10.24,-3.171),yard(10.36,.137),yard(10.94,12.434),yard(9.551,17.258),yard(9.06,22.26),yard(8.783,26.857)]
]

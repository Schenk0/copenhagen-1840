import {type P,clamp} from '../geometry'
import {face} from '../frelsers/site'
import {range} from '../christianshavn/site'

// The sill opens onto the harbour. The rounded end reaches back to the
// guardhouse on Strandgade. Local +n runs aft along the centre of the keel.
export const dock=face(66.734,359,76.732,359.233)
export const at=dock.point,point=dock.pos
export const path=(...p:P[])=>p.map(a=>at(...a))
export const depth=7.538, radius=13.748,round=-23.798
export const jaw=9.904, mouth=51.008, neck=12.831, throat=34.412
export const half=(n:number)=>n<round?
  Math.sqrt(Math.max(0,radius**2-(n-round)**2)):radius-(radius-jaw)*clamp((n-neck)/(throat-neck),0,1)

export const rim:P[]=[
  [-jaw,mouth],[-jaw,throat],[-radius,neck],
  ...Array.from({length:25},(_,i):P=>{
    const a=i*Math.PI/24
    return [-radius*Math.cos(a),round-radius*Math.sin(a)]
  }),
  [radius,neck],[jaw,throat],[jaw,mouth]
]

// The dock is dry. Keep it separate from the tidal field so the high
// water plane and boats cannot occupy the space below the quay.
export const excavation=`
  bool dryDock(vec2 world) {
    vec2 shift=world-vec2(${dock.x},${dock.z});
    if(max(abs(shift.x),abs(shift.y))>56.)return false;
    vec2 a=vec2(${dock.dx},${dock.dz});
    vec2 q=vec2(dot(shift,a),dot(shift,vec2(a.y,-a.x)));
    float w=mix(${radius},${jaw},clamp((q.y-${neck})/${throat-neck},0.,1.));
    float arc=min(q.y+ ${-round},0.);
    return q.y<${mouth} && q.x*q.x+arc*arc<w*w;
  }`

export const stable=range(46.293,297.198,33.502,296.938,7.303)
export const tarShed=range(76.524,297.844,62.654,297.545,7.201)
export const guard=range(82.598,306.881,87.237,306.958,4.236)
export const officers=range(125.764,298.903,98.816,298.381,9.777)
export const mechanic=range(140.291,299.365,130.493,299.031,9.133)
export const workshop=range(114.912,323.311,123.816,372.354,11.419)
export const loft=range(112.744,344.732,116.327,364.459,5.691)
export const office=range(102.379,393.906,134.963,383.135,9.641)
export const pavilion=range(91.666,397.448,102.363,393.906,11.327)
export const shed=range(63.613,315.436,73.317,315.619,7.01)
export const engine=range(37.991,367.421,51.871,367.735,15.072)
export const horse=range(32.94,362.917,38.125,363.054,10.407)
export const buildings=[stable,tarShed,guard,officers,mechanic,workshop,loft,office,pavilion,shed,engine,horse]

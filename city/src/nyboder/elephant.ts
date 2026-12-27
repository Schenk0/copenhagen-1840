import {look,position} from '../gates/site'
import {along,clamp,type P} from '../geometry'
import {box,elephant,inside} from './site'

// Each plan faces its own street. The two doors are staggered across
// the yard. Keep the two original row axes for the walls and the steps.
export const axis=inside(elephant.l),opposite=inside(elephant.r)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const [exitX,exitN]=position(axis,opposite.point(0,0))
export const depth=elephant.l.deep,wall=.296,ceiling=2.607,floor=.206
export const opening=.607,clear=opening-.055,head=2.286,steps={run:.536,end:.04,count:2}
const span=elephant.l.width/elephant.l.count
export const left=-.192*span+.184,right=left+span-.368
export const hall=.974,partition=.946
export const spinner={x:3.481,d:1.393}
export const seat=along(point(spinner.x,spinner.d),point(spinner.x+.283,spinner.d+.959))
export const basin={x:-1.705,d:10.966,r:.514,y:.528}
const boy=point(basin.x-.764,basin.d-.088)
export const child=along(boy,point(basin.x-.676,basin.d-.852))
export const gate={x:exitX,d:-exitN*.5,half:1.027}

// Continuous walls and the furniture seen over a shoulder use the same
// bounds. Height is absolute so the low beds don't stop the camera.
type Solid=[l:number,r:number,a:number,b:number,h:number]
const leaf:Solid[]=[[-.61,-.501,wall,1.444,head],[-.61,-.501,depth-1.444,depth-wall,head]]
const furniture:Solid[]=[
  ...leaf,
  [left,-.674,1.535,6.665,ceiling],
  [.861,1.031,wall,1.027,ceiling],[.861,1.031,2.833,5.347,ceiling],[.861,1.031,7.153,depth-wall,ceiling],
  [.676,2.604,3.187,4.993,ceiling],[2.603,right,4.02,4.16,ceiling],
  [2.615,3.312,3.267,4.025,2.184],
  [2.389,3.82,.782,1.977,1.917],
  [1.694,2.297,wall,.828,.896],
  [4.163,4.266,wall,1.314,ceiling],[4.163,4.266,2.845,4.023,ceiling],
  [4.808,right,1.782,3.953,2.367],
  [4.798,6.018,wall,.827,1.019],
  [right-.644,right,4.34,6.602,1.915],
  [2.997,4.375,6.907,depth-wall,1.458],[3.461,3.921,6.424,6.914,.698],
  [1.247,2.547,7.308,depth-wall,1.441]
]
export const rooms=[
  {row:elephant.l,f:axis,l:left,r:right,blocks:furniture},
  {row:elephant.r,f:opposite,l:-hall,r:hall,blocks:leaf}
]

export const solids=rooms.flatMap(({f,blocks})=>blocks.map(([l,r,a,b])=>box(f,l,r,-a,-b)))

function local(p:P){
  if(Math.abs(p[0]-axis.x)>19||Math.abs(p[1]-axis.z)>28)return
  for(const room of rooms){
    const [x,n]=position(room.f,p)
    if(x>room.l-.24&&x<room.r+.24&&n<1.225&&n> -depth-1.225){
      const front=-n<depth*.5
      return {room,x,d:-n,front,inset:front?-n:depth+n}
    }
  }
}

export function level(p:P){
  const q=local(p)
  if(!q)return
  const {room,x,inset}=q
  if(inset>=wall&&x>=room.l&&x<=room.r)return floor
  if(Math.abs(x)<opening&&inset>=steps.end-steps.run)
    return floor*clamp(1+(inset-steps.end)/steps.run,0,1)
}

export function flight(p:P){
  const q=local(p)
  if(!q||Math.abs(q.x)>opening||q.inset>steps.end+.683)return
  const {f}=q.room,s=q.front?1:-1
  return {station:steps.end-q.inset,dx:s*f.dz,dz:-s*f.dx,top:floor,run:steps.run,drop:floor,count:steps.count,first:0}
}

export function blocked(p:P,y:number){
  const q=local(p)
  if(!q||q.inset<-.105)return
  const {x,d,room,inset}=q,pad=.151
  if(inset<wall+pad)return Math.abs(x)>clear-pad||y>head-pad
  if(y>ceiling-.273||y<floor+.117||x<room.l+pad||x>room.r-pad)return true
  if(room.f===axis&&y>head-pad&&(Math.abs(x-partition)<.22||d<4.02&&Math.abs(x-4.215)<.22))return true
  for(const [l,r,a,b,h] of room.blocks){
    if(x>l-pad&&x<r+pad&&d>a-pad&&d<b+pad&&y<h+pad)return true
  }
  return false
}

const street=point(-4.307,-4.854),chair=point(1.603,2.338),yard=point(.507,9.854)
const road=opposite.point(4.576,4.319)
export const household=[
  look('Elephantgade No. 29',street,point(1.418,0),1.82,
    'The house numbers turn back along the other side of Elephantgade. Look for an open door and a wheel turning behind the small panes. The Navy commissioned these two-storey rows in 1757.'),
  look('Hampespindersken',chair,point(3.043,1.466),floor+.957,
    'A foot on the treadle leaves both hands free to draw out the fibres. Women and children in Nyboder earned money spinning yarn for the sailcloth works. The spinner here is imagined.',floor),
  look('Et Skib i Gaarden',yard,point(basin.x-.228,basin.d),.854,
    'Behind the naval houses, families grew herbs and flowers in little plots. Here a boy has made a harbour of the washtub. Go through the open gate and follow the passage to Elsdyrgade.'),
  look('Elsdyrgade',road,opposite.point(-2.272,.183),2.174,
    'Two families on each floor shared a cooking fire. Look back through the narrow passage. The houses stand back to back across two strips of garden. The open shortcut is imagined.')
]
const entry=[point(0,-2.116),point(0,1.937)]
const cross=[point(2.327,10.48),point(exitX,11.115),point(exitX,14.418),
  opposite.point(0,-depth-1.074),opposite.point(0,2.047)]
export const toWheel=[...entry,chair]
export const toYard=[...entry,point(0,9.331),yard]
export const spindleWalk=[street,...toWheel,entry[1],...toYard.slice(2),...cross,road]

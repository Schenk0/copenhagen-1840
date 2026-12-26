import {timberPath} from '../enghave/site'
import {type P,along,dist} from '../geometry'
import {errands} from '../errands'
import {drives,paths} from './site'

// An outbound and return leg on each side of the crown. Carry the local
// direction through bends so wheels stay in the ruts on a long straight.
function journey(path:P[],width:number){
  const first:P[]=[],last:P[]=[]
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i]
    const f=along(a,b),length=dist(a,b)
    const begin=i===1?0:Math.min(length*.24,width*1.41)
    const end=i===path.length-1?length:length-Math.min(length*.24,width*1.41)
    const steps=Math.ceil((end-begin)/8)
    for(let j=0;j<=steps;j++){
      const s=begin+(end-begin)*j/steps
      first.push(f.point(s,width))
      last.push(f.point(s,-width))
    }
    if(i===1||i===path.length-1){
      for(const sign of [-1,1]){
        if(sign===-1&&i!==1||sign===1&&i!==path.length-1)continue
        const base=sign<0?0:length
        for(let j=1;j<=4;j++){
          const a=Math.PI*j/5
          const p=f.point(base+sign*width*1.59*Math.sin(a),width*sign*Math.cos(a))
          if(sign<0)last.unshift(p)
          else first.push(p)
        }
      }
    }
  }
  return first.concat(last.reverse())
}

const roads:P[][]=[
  [[-569,-718],...drives[1].slice(1,5),[-1182,-1019]],
  [[452,-1671],...drives[2].slice(1,4),[129,-1959]],
  [[1129,795],...drives[3].slice(1,3),[1305,985]],
  [[1182,829],...drives[4].slice(1,4),[2072,530]]
]
export const fieldRoads=roads.map((points,i)=>journey(points,i===3?1.626:1.961))

export function countryWalks(){
  const visitors=[2,8,7,5,11,9,10,3,7,2,6,9,8,11,17,5,4,9,11]
  function walk(points:P[],width:number,i:number,count:number){
    const costumes=Array.from({length:count},(_,j)=>visitors[(j*3+i*5)%visitors.length])
    errands(journey(points,width),costumes,1.083+(i%7)*.035,i%3===0?[0,5,9]:[])
  }
  roads.forEach((road,i)=>walk(road,i===3?2.978:3.458,i,[26,16,13,16][i]))
  // The original field trail predates the board stacks along the bank.
  const pastSheds=[paths[29][0],...timberPath.slice(2),...paths[29].slice(3)]
  for(const [i,points] of ([paths[3].slice(1),paths[4],paths[12],paths[17],paths[18],paths[19],
    paths[21],paths[24],paths[25],pastSheds,paths[30],paths[31].slice(0,3),
    paths[32].slice(2),paths[33].slice(0,4),paths[34].slice(0,4),drives[5].slice(2,5),
    drives[5].slice(7),[[-877,130],[-932,159],[-1090,215]]] as P[][]).entries()){
    const n=points.slice(1).reduce((s,p,j)=>s+dist(p,points[j]),0)
    walk(points,i>=15?1.576:.596,17+i,Math.ceil(n/81))
  }
}

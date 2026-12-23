import {along,dist,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'

export function yardWalls(corners:P[]){
  return corners.slice(1).map((b,i)=>{
    const a=corners[i],f=along(a,b),w=dist(a,b)
    return {f,w,p:rectangle(f,.109,w-.109,-.111,.111)}
  })
}

export const trunks=(trees:P[])=>trees.map(([x,z]):P[]=>[
  [x-.192,z],[x,z-.192],[x+.192,z],[x,z+.192]
])

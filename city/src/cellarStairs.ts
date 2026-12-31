import type {Frame} from './geometry'

export type Stair={f:Frame,x:number,half:number,run:number,drop:number}

export function stair({f,x,half,run}:Stair){
  const left=x-half-.134,right=x+half+.134,n=run+.055
  return [f.point(left,n),f.point(right,n),f.point(right,0),f.point(left,0)]
}

// Keep the edge of each cut under the stone cheeks and the closed door.
export const stairShader=(stairs:Stair[])=>`
  bool cornerStairs(vec2 p) {
    ${stairs.map(({f,x,half,run},i)=>{
      const [u,n]=f.point(x,0)
      return `vec2 axis${i}=vec2(${f.dx},${f.dz}),delta${i}=p-vec2(${u},${n});
        float depth${i}=dot(delta${i},vec2(axis${i}.y,-axis${i}.x));
        if(depth${i}>-.309 && depth${i}<${run+.025} && abs(dot(delta${i},axis${i}))<${half+.047})return true;`
    }).join('\n')}
    return false;
  }`

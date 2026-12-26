import {type P,along,dist} from '../geometry'
import {foundations,type Wing} from '../courts'
import {axis,pt,route,rectangle} from '../amalienborg/site'
export {axis,pt,route,rectangle}

export const colours={chalk:0xd9ccb1,stone:0xc2b39f,lead:0x4e5053,wood:0x504433}
export const signs=[-1,1]

// Faces run from left to right with the court on the inside.
export function house(x:number,n:number,u:number,v:number,depth:number,door?:number):Wing{
  const a=pt(x,n),b=pt(u,v),f=along(a,b),w=dist(a,b)
  return {p:[a,b,f.point(w,-depth),f.point(0,-depth)],gate:door?[w/2,w/2,door]:undefined}
}
export const face=(wing:Wing)=>along(wing.p[0],wing.p[1])
export const span=(wing:Wing)=>dist(wing.p[0],wing.p[1])

export function lot(name:string,x:number,n:number,numbers:number[],buildings:Wing[],extra:P[][]=[]){
  const [u,v]=pt(x,n)
  return {name,x:u,z:v,omit:numbers.map(i=>'Sankt Annæ Øster:'+i),
    footprints:[...buildings.flatMap(foundations),...extra]}
}

export function sidesOf(p:P[]){
  return p.map((a,i)=>{
    const b=p[(i+1)%p.length]
    return {f:along(a,b),w:dist(a,b)}
  })
}

// Trees live in the scene's common instanced collection. Keep the two
// long paths of the Grønnegård and the principal vista free of branches.
export const hospitalX=247.317,hospitalN=92.279
export const lawn=(x:number,n:number)=>pt(hospitalX+x,hospitalN+n)
export const grove:P[]=signs.flatMap(s=>[-31,-21,-10,0,10,21,31].map(n=>lawn(s*20.524,n)))
export const ash:P[]=route([-28.6,208],[-35.9,201.3],[-15.765,199.63],
  [13.31,198.85],[23.614,205.621],[32.35,210.541],[43.481,228.485],[45.537,239.251],
  [67.966,235.441],[65.239,248.547],[42.19,266.4],[36.12,277.41],[25.4,289.13],
  [-21.61,292.119],[-32.363,287.471])
export const lindens:P[]=route([43,119.71],[58,119.84],[72.58,119.63],[81.39,115.34],
  [84.73,131.442],[83.197,143.63],[42.417,140.55],[58.482,140.446],[73.525,140.183],
  [-61.21,116.122],[-59.91,125.44],[-52.42,129.416],[-65.77,149.239])
export const fredTrees=[...grove,...ash,...lindens].map((at,i)=>({at,
  scale:.777+.093*(i%4),height:.959+.097*((i*3)%5)}))

import {foundations,type Wing} from '../courts'
import {along,dist,frame,type Frame,type P} from '../geometry'

// Amaliegade runs along x. Positive n looks from the quay up to the
// unfinished church. The four clipped parcels share the same street lines.
const a=22.1*Math.PI/180
export const axis=frame([871.5,-763.5],Math.sin(a),-Math.cos(a))
export const pt=axis.point
export const route=(...p:P[])=>p.map(v=>pt(...v))

export const width=46.43,half=width*.5,depth=19.768
export const edge=61.36,road=10.569,elbow=edge-width/Math.SQRT2
export const pavilion=7.629,span=elbow-road-pavilion,gate=elbow-span/2

function block(a:P,b:P,d:number,entry=false):Wing{
  const face=along(a,b),w=dist(a,b)
  return {p:[a,b,face.point(w,-d),face.point(0,-d)],gate:entry?[w/2,w/2,3.291]:undefined}
}

function house(s:number,t:number,number:number,name:string){
  const at=(x:number,n:number)=>pt(x*s,n*t)
  const corners=[at(edge,elbow),at(elbow,edge)]
  if(s*t<0)corners.reverse()
  const main=block(corners[0],corners[1],depth)
  const f=along(main.p[0],main.p[1])
  const balcony=block(f.point(half-7.851,.93),f.point(half+7.851,.93),1)
  const back=t>0?102.67:92.035
  const side=(x:number,n:number,u:number,v:number,flip:boolean,d:number,entry=false)=>
    flip?block(at(u,v),at(x,n),d,entry):block(at(x,n),at(u,v),d,entry)
  const fronts=[false,true].map(cross=>{
    // On either side of the corps de logis: three bays over a through
    // carriage gate, then a two-bay pavilion with its own hipped roof.
    const flip=cross?s*t>0:s*t<0
    const front=(start:number,end:number,d:number,entry=false)=>cross?
      side(start,edge,end,edge,flip,d,entry):side(edge,start,edge,end,flip,d,entry)
    const port=front(road+pavilion,elbow,9.43,true)
    const cap=front(road,road+pavilion,11.86)
    const end=cross?back:102.63
    const stable=cross?side(road,73.22,road,end,!flip,8.17):side(73.22,road,end,road,!flip,8.17)
    const heads=along(port.p[0],port.p[1])
    return {port,cap,stable,heads,cross}
  })
  // The coach house returns at right angles to the street range.
  const west=side(94.48,18.739,94.48,42.92,s*t<0,8.15)
  const east=side(18.739,back-7.49,40.31,back-7.49,s*t>0,7.49)
  const walls=[
    [at(102.394,42.92),at(102.394,back-.166)],
    [at(102.394,back-.166),at(40.28,back-.166)],
  ]
  const trees:P[]=[[50,back-7.8],[58,back-8.3],[68,back-7.7],[79,back-7.21],
    [93.6,back-8.413],[94.8,back-17.24],[94.251,back-26.311],[94.38,53.42]]
  const garden:P[]=[[42.619,82.917],[81.827,42.832],[102.38,42.832],
    [102.38,back-.16],[42.619,back-.16]]
  const service=[west,east]
  const ranges=[main,balcony,...fronts.flatMap(q=>[q.port,q.cap,q.stable]),...service]
  const footprints:P[][]=[...ranges.flatMap(foundations),...walls]
  const middle=at(48,48)
  const site={name,x:middle[0],z:middle[1],omit:['Sankt Annæ Øster:'+number],footprints}
  return {s,t,number,at,site,main,f,back,fronts,service,walls,trees,garden}
}

export type Palace=ReturnType<typeof house>
export const moltke=house(-1,1,150,'Moltkes Palæ')
export const levetzau=house(1,1,148,'Kongens Palæ')
export const schack=house(-1,-1,124,'Schacks Palæ')
export const brockdorff=house(1,-1,125,'Brockdorffs Palæ')
export const palaces=[moltke,levetzau,schack,brockdorff]
export const royalLimes=palaces.flatMap(h=>h.trees.map(([x,n],i)=>({
  at:h.at(x,n),scale:.936+.103*((i+h.number)%4),height:1.021+.153*((h.number+i*3)%4)
})))

export const railX=8.893,railN=10.269
export const colonnade=along(pt(-edge,-road),pt(-edge,road))
export const pillars=[-8.108,-2.776,2.776,8.108]
export const lines=[61.909,65.883,69.862]
export const berlin=along(pt(-58.637,-18.561),pt(-58.259,-11.879))

export function rectangle(f:Frame,x:number,n:number,w:number,d:number){
  return [f.point(x-w/2,n-d/2),f.point(x+w/2,n-d/2),f.point(x+w/2,n+d/2),f.point(x-w/2,n+d/2)]
}

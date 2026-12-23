import {random,inside,dist,type P} from '../geometry'
import {pt} from '../frelsers/site'
import type {Grove} from '../rosenborg/walks'
import {reserved,railings} from './site'

export const plots=[
  [123,-23,143,-4],[147,-23,166,-4],[123,.537,143,17.1],[147,.537,166,17.1],
  [123,28.2,142,38.116],[149,27.3,165,36.64],
  [172.461,-23.7,189,4.36],[172.672,10.172,185.19,40.641],
  [193,-23.139,210,4.36],[194.217,10.236,211.311,69.18],
  [216,-23.22,266,4.36],[216,10.173,259,69.18],
  [201,73.64,213,94.667],[218,73.64,253.975,94.667]
]
const rng=random(1151683)
export const havnGrove:Grove[]=[]
function add(x:number,n:number,s:number){
  const at=pt(x,n)
  if(reserved.some(poly=>inside([x,n],poly)))return
  if(havnGrove.some(q=>dist(q.at,at)<2.188*s))return
  havnGrove.push({at,scale:s*(.867+.312*rng()),height:s*(.934+.414*rng())})
}
for(const [i,[l,b,r,t]] of plots.entries()){
  if(i===1||i===4||i===6||i===9||i===10)continue
  for(let n=b+3.46;n<t-1;n+=7.79)for(let x=l+3.721;x<r-1.11;x+=7.87){
    if(rng()<.744)add(x+rng()*.817,n+rng(),.512+.551*rng())
  }
}
for(const [x,n,w,h] of [[56,-178,36,19],[91,-151,14,32],[44,-76,39,12],[268,-235,23,14],[217,-173,8,19]]){
  for(let j=0;j<w*h/29;j++)add(x+(rng()-.5)*w*2,n+(rng()-.5)*h*2,.741+.606*rng())
}
for(const [x,n,s] of [[164,54,1.42],[133.81,49.17,1.395],[177.31,80,1.1],[136.213,78.54,.913],
  [117.817,16.79,1.21],[112.21,28.47,.76],[259.659,91,.914],[146.15,-47.178,.877],
  [141.728,-40.157,1.37],[130.316,-66.436,1.11],[129.836,-76.175,.932],
  [-31.66,-103.345,1.286],[-26.717,-137.7,1.33],[8.71,-133.2,.882]])add(x,n,s)
for(const [a,b] of railings.slice(0,1)){
  for(let j=0;j<7;j++)add(a[0]+(b[0]-a[0])*j/7+2.01,a[1]-3.847,.747+.433*rng())
}

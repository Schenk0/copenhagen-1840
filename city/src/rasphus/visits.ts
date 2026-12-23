import {barrow} from '../carts'
import {promenade} from '../company'
import {frame,random,type P} from '../geometry'
import {straw} from '../gutter'
import {onDuty} from '../holmen/yard/exterior'
import {stand} from '../placement'
import {post} from '../waterwork'
import {path,prison,pt} from './site'
import type {Works} from './building'

const direction=Math.atan2(prison.dz,prison.dx)
const carts:[p:P,angle:number,cargo:'cloth'|'food'|'cargo'|'empty'][]=[
  [pt(-15.664,48.707),direction+1.118,'cloth'],
  [pt(15.127,63.282),direction+.069,'empty'],
  [pt(-30.944,10.447),direction-.43,'food'],
]

function traffic(){
  promenade(path(
    [-10.341,77.618],[-13.654,65.156],[-9.437,52.531],[-7.993,40.234],
    [-8.782,24.681],[-5.644,4.354],[-4.836,-13.699],[-4.993,-40.217],
    [-6.644,-53.384],[-8.887,-37.855],[-9.508,-13.716],[-10.911,7.595],[-16.721,22.435],
    [-22.368,45.485],[-20.718,57.512],[-14.746,65.175],[-13.981,77.528],[-14.773,93.613],
    [-12.535,98.882],[-10.467,91.446]
  ),250,[{at:13.231,clothes:[2,5]},{at:41.171,clothes:[10]},{at:77.695,clothes:[4]},
    {at:137.749,clothes:[3]},{at:184.513,clothes:[11,19]},{at:223.061,clothes:[7]},{at:275.671,clothes:[1]}])

  promenade(path(
    [-38.194,62.872],[-16.561,62.561],[-4.067,65.768],[12.417,66.433],[25.127,66.417],
    [47.928,66.172],[73.374,66.216],[107.933,65.802],[120.127,63.114],[121.713,46.552],
    [121.743,18.061],[121.7,.221],[116.692,-4.233],[96.729,-4.29],[71.671,-4.386],[55.288,-4.217],
    [31.871,-4.177],[1.624,-4.486],[-11.384,.426],[-20.094,25.798],[-29.885,46.733],[-37.833,53.174],
    [-42.283,58.951]
  ),345,[{at:42.857,clothes:[4]},{at:76.281,clothes:[1]},{at:105.143,clothes:[11,10]},
    {at:159.658,clothes:[7]},{at:185.672,clothes:[5]},{at:210.915,clothes:[3]},{at:239.185,clothes:[2,10]},
    {at:317.805,clothes:[8]},{at:365.432,clothes:[5]}])
}

export function business(w:Works){
  const put=stand(prison),rng=random(7924)
  for(const [p,a,cargo] of carts){
    barrow(p,a,cargo)
    const f=frame(p,Math.cos(a),Math.sin(a))
    for(let i=0;i<5;i++)straw(w.trim.get('chips'),f,rng()*2,rng()*1.752-.876,1.389,rng)
  }
  const cloth=frame(carts[0][0],Math.cos(carts[0][1]),Math.sin(carts[0][1]))
  onDuty(cloth.point(-.173,-1.479),cloth.point(-.311,-.061),1,'browse')
  onDuty(cloth.point(.15,1.507),cloth.point(.019,-.996),11,'talk')
  onDuty(pt(-33.118,10.921),pt(-32.68,9.752),8,'talk')
  onDuty(pt(-32.68,9.752),pt(-33.118,10.921),2,'watch')
  onDuty(pt(-4.768,27.857),pt(-3.687,28.131),5,'talk')
  onDuty(pt(-3.687,28.131),pt(-4.768,27.857),7,'watch')
  onDuty(pt(22.173,60.317),pt(25.345,63.874),12,'sentry')
  onDuty(pt(23.945,61.177),pt(22.173,60.317),2,'talk')
  onDuty(pt(16.188,64.813),pt(16.125,63.64),4,'wait')
  onDuty(pt(51.96,-1.91),pt(51.48,.65),1,'talk')
  onDuty(pt(87.611,70.998),pt(88.215,74.131),4,'watch')
  onDuty(pt(114.458,-2.518),pt(115.721,-1.833),10,'talk')
  onDuty(pt(115.721,-1.833),pt(114.458,-2.518),19,'watch')
  put('cask',88.543,71.378,.172)
  put('case',87.932,71.317,.169)
  put('hawser',91.007,71.7,.381)
  put('sack',16.986,60.177,-.529)
  put('case',17.84,60.033,.048)
  put('case',18.784,60.019,-.049)
  put('lumber',-5.839,61.272,-.738)
  post(pt(-2.127,53.347),direction+.024)
  post(pt(-2.343,8.893),direction-.036)
  post(pt(28.991,60.269),direction+1.557)
  post(pt(58.647,-1.093),direction-1.6)
  traffic()
}

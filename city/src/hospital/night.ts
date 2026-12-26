import {promenade} from '../company'
import {resident} from '../crowd'
import type {Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {dress,dimensions,type Model} from '../models'
import {rectangle} from '../placement'
import {prop} from '../world'
import {desk} from './supplies'
import {ward} from './site'

function store(f:Frame){
  const place=dress(f)
  return (key:Model,x:number,n:number,a=0,k=1)=>{
    const [w,,d]=dimensions[key]
    place(key,x,.041,n,a,k)
    prop(rectangle(f,x,n,w*k*.928,d*k*.928,a))
  }
}

export function duty(){
  const p=ward.point
  const f=dress(desk)
  f('ledger',-.198,1.008,-.347,0,1.114)
  f('inkstand',.275,1.008,-.428,Math.PI)
  f('books',-.772,1.008,-.264,.169)
  f('ink',.876,1.008,-.203,.381)
  const [x,z]=desk.point(-.198,-.862),[a,b]=desk.point(-.198,.001)
  resident([x,z],Math.atan2(a-x,b-z),5,'write',.041)
  onDuty(p(4.102,3.621),[x,z],8,'talk')
  onDuty(p(-4.042,-3.809),p(-4.749,-3.749),6,'browse')
  const set=store(ward)
  const put=dress(ward)
  set('standur',-4.654,4.264,-Math.PI/2)
  set('pail',-4.757,3.686)
  set('stool',-11.903,4.083,.113)
  set('stool',11.854,-4.622,-.337)
  onDuty(p(12.263,3.962),p(13.517,5.21),5,'browse')
  onDuty(p(11.401,3.734),p(12.266,4.261),10,'watch')
  onDuty(p(-8.476,-4.52),p(-10.238,-4.868),9,'stoop')
  onDuty(p(21.929,-4.412),p(20.632,-4.878),8,'tend')
  onDuty(p(-25.581,4.522),p(-24.013,5.301),10,'watch')
  set('washTub',-40.759,4.279)
  set('pail',-40.134,4.075,.637)
  set('case',-39.211,4.153,.024)
  set('table',-40.278,5.559)
  put('bowl',-40.456,.841,5.432)
  put('pitcher',-40.698,.841,5.655)
  put('ladle',-39.982,.841,5.473)
  onDuty(p(-39.917,5.01),p(-40.406,5.636),9,'stoop')
  set('chest',41.777,4.927,.018)
  set('table',40.208,4.27,-.036)
  set('stool',40.181,3.489,.232)
  put('rye',40.119,.841,4.242,.871,.763)
  put('pitcher',40.517,.841,4.473)
  put('knife',40.317,.841,4.182,.271)
  put('bowl',39.882,.841,4.268)
  set('bundle',37.139,4.917)
  set('wicker',37.463,4.266)
  onDuty(p(39.368,4.233),p(39.882,4.268),10,'browse')
  promenade([p(-37.426,.341),p(-33,.414),p(0,.473),p(35,.414),p(39.112,.292),
    p(39.722,-.156),p(37.412,-.476),p(0,-.312),p(-36.411,-.354),p(-38.502,-.029)],176,[
      {at:18,clothes:[9],pause:[42.34,8.52]},{at:79,clothes:[2],pause:[106.24,10.26]},
      {at:122,clothes:[6],pause:[142.73,4.086]}
  ])
}

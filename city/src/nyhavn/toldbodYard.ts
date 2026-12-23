import {barrow} from '../carts'
import {dress} from '../models'
import {stand} from '../placement'
import type {YardWork} from '../wing'
import {onDuty} from '../holmen/yard/exterior'
import {office,timberHall,warehouse} from '../holmen/yard/houses'
import {north,quay as g} from './fronts'
import {enclosure} from './merchant'
import {coach,gallery,longStore,precinct,sailLoft,stables,westStore} from './toldbod'
import {yardWalls} from './yardPlan'

export function court(work:YardWork){
  const {body}=work
  enclosure(work,precinct.flatMap(yardWalls))
  office(work,gallery,{bays:5,eave:7.446,rise:2.271,paint:0xc8814c,door:2,chimney:[.193,.774]})
  warehouse(work,westStore,{bays:7,eave:7.333,rise:2.572,paint:0xd9a059,upper:true,hatches:[2,5],frame:0x5a4034})
  warehouse(work,longStore,{bays:7,eave:9.748,rise:2.481,paint:0xe1aa67,upper:true,hatches:[2,4],frame:0x70412f})
  for(const h of [westStore,longStore]){
    const {w,f}=h
    const top=h===westStore?7.163:9.558
    for(let i=0;i<=7;i++)body.wood.box(0x894731,f,i*w/7,top*.5,.087,.16,top,.157)
    for(const y of [.394,top*.508,top-.109])body.wood.box(0x8c4c32,f,w*.5,y,.074,w,.207,.178)
  }
  office(work,stables,{bays:5,eave:4.418,rise:2.22,paint:0xc87a49,one:true,door:3})
  timberHall(work,coach,5,4.163,2.079,0x7d5039)
  warehouse(work,sailLoft,{bays:3,eave:4.394,rise:1.817,paint:0xf0cd91,hatches:[1],frame:0x4c4334})

  const lay=stand(north),put=dress(north)
  lay('case',199.848,24.836,-.187,1.121)
  put('case',199.872,.391,24.894,.157,.968)
  lay('cask',200.91,24.957,.924)
  onDuty(g(200.77,25.812),g(200.9,24.989),3,'browse')
  lay('nested',199.676,31.414,.227)
  lay('sack',199.55,32.335,-.377,1.224)
  onDuty(g(203.363,29.266),g(202.12,29.915),4,'talk')
  onDuty(g(202.141,29.975),g(203.363,29.266),2,'wait')
  barrow(g(201.686,54.964),1.724,'cargo')
  lay('roundwood',195.374,48.362,1.548,.931)
  lay('cask',195.418,50.977,.714)
  lay('cask',195.916,51.708,.13,.86)
  lay('deals',196.776,62.871,.149)
  put('hawser',197.623,.756,62.971,.156)
}

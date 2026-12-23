import {along} from '../../geometry'
import {onDuty,pine} from '../../holmen/yard/exterior'
import {rectangle,stand} from '../../placement'
import type {YardWork} from '../../wing'
import {prop} from '../../world'
import {tally} from '../merchant'
import {specimen} from './glasshouse'
import {at,cuttings} from './plan'

// In summer the less tender plants were taken out of the cold houses.
export function summer(work:YardWork){
  const {f}=cuttings
  const {body}=work
  function plant(x:number,n:number,s:number,id:number){
    specimen(work,f,x,.021,n,s,id)
    prop(rectangle(f,x,n,.444*s,.444*s))
  }
  for(const [x,n,s,id] of [[.805,.842,1.774,244],[1.622,1.622,.913,211],[.514,1.866,1.142,213],
    [7.615,1.153,1.163,227],[8.572,.819,1.316,212],[9.914,.728,.972,225],
    [11.052,.842,1.252,228],[11.731,1.473,.827,233],[13.124,.731,.931,243],
    [13.931,.741,.735,245],[15.133,.714,1.035,248],[15.932,.687,.741,253],
    [16.842,1.032,1.531,256],[16.111,1.683,1.032,251]])plant(x,n,s,id)
  const u=4.478,n=1.169
  for(const a of [-1.987,.068,1.949]){
    for(const z of [.931,1.428])body.wood.box(0x5b4839,f,u+a,.303,z,.104,.627,.106)
    body.wood.box(0x58402f,f,u+a,.529,n,.103,.119,.767)
  }
  for(let i=0;i<4;i++)body.wood.box(i%2?pine:0x9b7d5a,f,u,.627,n+(i-1.5)*.212,4.675,.075,.196)
  prop(rectangle(f,u,n,4.675,.781))
  for(let i=0;i<9;i++){
    const scale=[.914,.678,.711,.516,.528,.72,.783,.471,.627][i]
    specimen(work,f,u+(i-4)*.509,.665,n+.116*Math.sin(i*2.114),scale,181+i)
  }
  stand(f)('waterPail',3.688,2.214,.387)
  onDuty(f.point(4.431,1.997),f.point(4.511,1.32),3,'browse')
  onDuty(f.point(5.516,2.434),f.point(4.518,1.42),5,'watch')
  // An imagined admission desk just inside the lodge.
  tally(along(at(98.483,50.673),at(98.811,52.749)))
}

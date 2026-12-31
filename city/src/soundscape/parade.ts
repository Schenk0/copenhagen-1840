import {drummer,sections} from '../exercits/signals'
import {guardDrum,guardRanks} from '../rosenborg/signals'
import {random,type P} from '../geometry'
import type {Sample} from './recordings'
import type {Hit} from './work'

export function hearDrill(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number,
  boot:(surface:'dirt'|'stone')=>Sample|undefined){
  const contacts=[drummer,...sections,guardDrum,...guardRanks]
  const last=contacts.map(c=>c.at)
  const rand=random(808)
  return (time:number)=>{
    for(const [i,c] of contacts.entries()){
      const {p,at}=c
      if(at===last[i]||at<0)continue
      last[i]=at
      if(time-at>.216)continue
      if(c===drummer||c===guardDrum){
        hit('drum',(c===guardDrum?.408:.563)*near(p,87),bearing(p),.975+.056*rand(),0,p)
        continue
      }
      const strength=near(p,48)
      if(!strength)continue
      const surface=guardRanks.includes(c)?'dirt':'stone'
      for(let j=0;j<3;j++){
        const pan=bearing(p)+(rand()-.5)*.24
        hit(boot(surface)??'heel2',strength*(.061+.041*rand()),pan,.815+.148*rand(),j*.019*rand(),p)
      }
      if(rand()<.41)hit('buckle',strength*.043,bearing(p),.91+.25*rand(),.048,p)
    }
  }
}

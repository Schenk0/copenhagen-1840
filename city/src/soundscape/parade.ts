import {drummer,sections} from '../exercits/signals'
import {random,type P} from '../geometry'
import type {Hit} from './work'

export function hearDrill(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  const contacts=[drummer,...sections]
  const last=contacts.map(c=>c.at)
  const rand=random(808)
  return (time:number)=>{
    for(let i=0;i<contacts.length;i++){
      const {p,at}=contacts[i]
      if(at===last[i]||at<0)continue
      last[i]=at
      if(time-at>.216)continue
      if(i===0){
        hit('drum',.616*near(p,87),bearing(p),.975+.056*rand(),0,p)
        continue
      }
      const strength=near(p,48)
      if(!strength)continue
      for(let j=0;j<3;j++){
        const pan=bearing(p)+(rand()-.5)*.24
        hit(rand()<.5?'heel2':'heel1',strength*(.061+.041*rand()),pan,.674+.182*rand(),j*.019*rand(),p)
      }
      if(rand()<.41)hit('buckle',strength*.072,bearing(p),.91+.25*rand(),.048,p)
    }
  }
}

import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {box} from '../faelled/site'
import {stand,Yard} from '../faelled/yard'
import {dist,type P} from '../geometry'
import {prop} from '../world'
import {couple} from './dance'
import {meadow} from './meadow'
import {danceAt} from './rhythm'
import {boy,common,friends,rug,trunk} from './site'
import {clapping,greeting} from './watch'

function space([x,z]:P,r:number){
  prop(Array.from({length:10},(_,i):P=>[x+r*Math.cos(i*Math.PI/5),z+r*Math.sin(i*Math.PI/5)]))
}

export function buildBlegedam(parent:Group){
  const yard=new Yard()
  meadow(yard)
  yard.finish(parent,'Madkurven paa Fælleden',common,129,61)
  stand(common,5.592,1.495,.372,0,8,'watch')
  stand(common,-7.101,.831,-4.351,1.421,7,'watch')
  prop(box(rug,0,0,2.472,1.566))
  prop(box(common,trunk[0]-common.x-.328,common.z-trunk[1]-.468,.426,.464))
  space(danceAt,1.071)
  space(friends,1.033)
  space(boy,.278)

  const root=new Activity('En Svingom i det Grønne')
  parent.add(root)
  const turn=couple(root,danceAt,true),returnTurn=couple(root,friends,false)
  const clap=clapping(root),wave=greeting(root)
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(eye,danceAt)
    root.visible=d<96
    if(!root.visible){last=-1;return}
    if(d>27&&last>=0&&time-last<(d>58?.105:.05))return
    last=time
    turn(time,eye)
    returnTurn(time,eye)
    clap(time,eye)
    wave(time,eye)
  }
}

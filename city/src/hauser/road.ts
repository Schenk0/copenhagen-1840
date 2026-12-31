import type {Group} from 'three'
import {position} from '../gates/site'
import {frame,type P} from '../geometry'
import {street} from '../groennelade/road'
import {centre,tracks} from './site'

// An 1833 complaint describes paved margins. The May 1840 report still
// speaks of the finished paving in the future tense. Keep the centre dry
// and rutted, with the older stone showing through around the edges.
export function hauserRoad(parent:Group){
  const axis=frame(centre,1,0)
  const local=(p:P)=>position(axis,p)
  const edge:P[]=[[-253,-577],[-235,-531],[-196,-551],[-201,-582],[-206,-604],[-250,-585]]
  const road=street(parent,axis,edge.map(local),18400519)
  road.patch(-3,3,18.3,21.5,.294,'#cf3027')
  road.patch(6,-8,13.2,15.6,.172,'#cd402f')
  road.patch(5,-25,10,3.8,.46,'#db1e39')
  for(const path of tracks.slice(1))road.road(3.12,...path.map(local))
  road.road(3.74,[-27,6],[-20,1],[-13,-8],[-8,-14],[4,-16],[18,-13],[27,-5])
  return road.finish('Hauser Plads · den løse grund')
}

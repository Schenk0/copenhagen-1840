import {type Work,sides} from '../mason'
import {resident} from '../crowd'
import {errands} from '../errands'
import {promenade} from '../company'
import {type P} from '../geometry'
import {sentryBox} from '../sentry'
import {front,point} from './plan'
import {hall,mid,palace} from './castlePlan'

const places=(...v:P[])=>v.map(q=>point(...q))

export function courtiers(work:Work){
  const out=Math.atan2(front.dz,-front.dx)
  for(const s of sides){
    const u=mid+s*(2*palace.nichePitch)
    sentryBox(work,point(u,3.407),out)
    resident(point(u-.937*s,4.102),out+.188*s,s<0?12:13,'sentry')
  }

  // At the foot of the stairs, leave a clear line for the carriages.
  resident(point(mid+5.73,hall.centre+2.012),out+2.75,2,'talk')
  resident(point(mid+5.296,hall.centre+.866),out-.11,5,'watch')
  resident(point(mid-7.768,hall.centre-2.36),out-1.024,18,'wait')
  resident(point(mid-6.896,hall.centre-2.362),out+1.418,19,'talk')
  resident(point(28.352,-34.137),out+1.8,12,'sentry')
  resident(point(79.188,-76.31),out-3.1,2,'wait')
  resident(point(79.267,-77.812),out+.22,5,'talk')

  // Servants use the passage in both directions. The arms of this
  // circuit stay on opposite sides of the carriageway through the piers.
  errands(places(
    [56.396,-4],[56.412,-11],[56.479,-20],[56.44,-27],[55.19,-32],
    [47.835,-37.72],[34.215,-47.178],[28.116,-59.132],[29.682,-75.184],
    [40.78,-80.661],[62.941,-79.391],[76.26,-72.486],[83.618,-54.119],
    [77.249,-44.607],[61.762,-34.472],[57.976,-28.516],[57.819,-22],
    [57.812,-13],[57.821,-5],[57.851,.93],[59.534,6.593],[64.259,11.947],
    [77.46,18.271],[80.086,23.109],[62.093,23.711],[46.179,16.726],
    [50.253,12.58],[55.521,6.946],[56.432,1.888]
  ),[3,5,6,2,11,5,9,18,4,10,5,19,3,6,2],1.134,[8])

  // Family groups cross the square between the chapel and the offices.
  promenade(places(
    [-71.296,10.741],[-61.177,9.118],[-47.876,9.737],[-21.191,5.71],[-4.873,3.337],
    [13.017,4.477],[37.273,6.812],[54.34,8.398],[73.836,7.919],[93.891,4.799],
    [113.597,6.772],[126.2,12.366],[133.778,19.877],[122.54,26.301],[110.093,29.784],
    [97.518,34.193],[80.763,36.132],[65.287,39.562],[47.621,37.324],[28.665,31.238],
    [7.481,27.426],[-16.586,27.927],[-41.17,25.862],[-61.181,21.866],[-73.571,17.713]
  ),365,[
    {at:11.2,clothes:[2,6],pause:[16,7.9]}, {at:33.9,clothes:[5]}, {at:49.4,clothes:[7,19]},
    {at:79.4,clothes:[8]}, {at:105.2,clothes:[10,5],pause:[119,6.11]},
    {at:145.3,clothes:[3]}, {at:163.4,clothes:[18,11]}, {at:198.187,clothes:[2]},
    {at:226.1,clothes:[6]}, {at:246.1,clothes:[5,9]}, {at:299.6,clothes:[10,2]},
    {at:315.1,clothes:[19]}, {at:332.1,clothes:[9,7]}, {at:364.3,clothes:[6,5]},
    {at:401.9,clothes:[3,4]}, {at:420.12,clothes:[8]}
  ])
}

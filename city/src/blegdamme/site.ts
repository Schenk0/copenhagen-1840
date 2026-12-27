import {box,turn} from '../faelled/site'
import {along,type P} from '../geometry'
import {lake} from '../glacis/lots'

// The space between two of the existing lengths of linen. Positive n
// leads up the bleaching ground, away from Sortedams Sø.
export const field=turn(lake,-260.92,67.676)
export const at=field.point
export const width=4.046,depth=5.741
export const pool=turn(field,7.218,1.884)
export const bank=box(pool,0,0,width+.225,depth+.225)
export const stand=2.533
export const boardN=-.117,workerX=4.491
export const board=turn(field,workerX+.715,boardN)
export const strikeX=workerX+.886,strikeN=boardN-.203
export const table=.711

const path=along([-978.2,-1055.6],[-952.6,-1081.2])
export const approach=path.point(9.272,0)
export const drying=path.point(16.824,0)
export const rinsing=at(3.127,-2.337)
export const lookBack=at(5.212,6.116)
export const through:P[]=[
  [-1006.4,-1017.6],[-978.2,-1055.6],approach,drying,rinsing,
  at(3.55,-.148),at(3.712,2.638),at(4.121,5.362),lookBack,
  at(8.842,6.203),at(9.938,5.922),at(10.039,4.114),at(9.987,-1.318),
  at(9.837,-5.509),path.point(26.067,0),[-952.6,-1081.2],[-934.4,-1112.8]
]

import {turn} from '../faelled/site'
import {look} from '../gates/site'
import {along} from '../geometry'

// The first axis follows the bend on The yellow houses. The second runs
// into the triangular street opening between Leopardlængen and the ropewalk.
export const stores=along([333.7,-1396.3],[334.7,-1397.3])
export const corner=along([624,-1215],[611.248,-1230.408])
export const basin=turn(corner,27.42,3.83,-.324)

export const groenneViews=[
  look('Grønlands Gade',stores.point(0,0),stores.point(16.74,.117),1.946,
    'Once the garrison drilled here. By 1785 the new naval housing had displaced the old exercise ground. The two long stores ahead held guns. The cart and wheel work imagine a delivery.'),
  look('Ved Leopardlængen',corner.point(0,0),corner.point(14.381,-.518),1.826,
    'Walk towards the gables across Ny Østergade. Women in Nyboder supplemented the household income by selling fish and vegetables. This little gathering by the water post is imagined.'),
  look('En Balje ved Posten',corner.point(28.67,5.411),basin.point(3.841,2.273),1.136,
    'Listen for the water as she lifts the linen. A single water post might serve a whole row of homes. The washing here is an imagined scene.')
]

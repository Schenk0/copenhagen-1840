import type {Group} from 'three'
import {promenade} from '../company'
import {route} from './site'
import {ridingSchool} from './exercise'
import {marbleStables} from './stalls'
import {ranks} from './ranks'
import {circuit} from './bendPlan'
import {bends} from './bends'
import {sandCourse} from './sand'
import {galleries} from './galleries'
import {pavilions} from './pavilions'

export function buildRidebane(parent:Group){
  pavilions(parent)
  galleries(parent)
  sandCourse(parent)
  ranks(parent)
  ridingSchool(parent)
  marbleStables(parent)
  bends(parent)
  promenade(circuit(-1),282,[
    {at:51,clothes:[3,7]},{at:108,clothes:[5],pause:[193.61,8.5]},
    {at:163,clothes:[14]},{at:237,clothes:[9,17]},{at:316,clothes:[18]}
  ])
  promenade(circuit(1).reverse(),289,[
    {at:12.4,clothes:[9]},{at:73,clothes:[2,6]},
    {at:206,clothes:[8]},{at:263.414,clothes:[11,10],pause:[41.42,14]}
  ])

  // Each pair keeps to the marble walk, following its turn into
  // the shelter of a pavilion before rejoining the palace approach.
  promenade(route(
    [-5.922,304.291],[-5.976,294.436],[-6.028,286.253],[-6.461,283.375],
    [-8.222,281.189],[-8.754,279.224],[-8.781,275.108],[-8.628,272.053],
    [-7.539,267.46],[-4.74,263.012],[1.876,261.991],[6.414,264.057],
    [8.244,268.124],[8.741,273.929],[8.688,279.056],[8.297,281.084],
    [6.464,283.997],[5.889,288.937],[5.782,297.951],[5.769,306.595],
    [5.972,313.967],[4.167,317.614],[-1.714,319.142],[-5.892,315.16]
  ),106,[
    {at:11.2,clothes:[3,7]},{at:37.5,clothes:[11]},
    {at:64,clothes:[18]},{at:93.9,clothes:[5,9]}
  ])
}

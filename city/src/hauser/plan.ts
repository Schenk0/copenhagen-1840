import {foundations} from '../courts'
import type {District} from '../district'
import {look} from '../gates/site'
import {approach} from '../nytorv/parcel'
import {centre,former,fronts,lassen,street,woodHouse} from './site'

export const hauser:District={
  sites:[{name:'Hauser Plads',x:centre[0],z:centre[1],omit:former,footprints:fronts.flatMap(foundations)}],
  passages:[street,approach(woodHouse,5,3),[[-251,-588],[-254.5,-596],[-257,-602],[-261,-604]],
    [[-236,-531],[-225,-555],centre,[-230,-594]]],
  visits:[
    look('Hauser Plads',[-217.1,-556.08],[-241,-586],4.7,
      'The city workhouse burned here in 1807. Last month the council approved paving the square with stones lifted at Kongens Nytorv. We imagine the work under way. Look for the arch at the firewood dealer’s house. He offers split beech from last winter, delivery included.'),
    look('Bøndervogne på Hauser Plads',[-242.6,-581.33],[-236.2,-574.7],1.42,
      'Farmers wait with their wagons while they trade round the corner on Kultorvet. Someone in the corner house on Hausergade is looking for a servant. This morning’s paper asks for someone who can wait at table, write and reckon.'),
    look('Hos Smedemester Lassen',lassen.point(11.57,6.91),lassen.point(7.964,1.821),1.684,
      'Master smith Lassen offers carriages here. This month’s notices also list a used carriage frame and a harness for a single horse. We imagine the smith at work outside and a buyer inspecting a light carriage.')
  ]
}

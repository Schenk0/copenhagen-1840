import type {Plan} from '../courts'
import {block,approach,frontage,lot,steps} from './parcel'
import {pt,route} from './site'

// Street corners from the 1806 layer, interior divisions adjusted to
// match the frontages in the 1829 print and Berggreen's later plate 50.
// Nos. 1 and 23 remain separate plots on Sterm’s 1840 map.
export const cornerHouse=block([-140.737,27.727],[-139.768,16.319],[-149.931,16.119],[-150.189,27.917])
export const cornerStores=block([-154.469,27.996],[-150.189,27.917],[-150.061,21.746],[-154.448,21.739])
export const ironmonger=block([-139.768,16.319],[-138.806,6.148],[-148.579,5.641],[-149.931,16.119],
  [8.294,8.491,2.166])
export const smithy=block([-152.497,15.618],[-152.016,5.462],[-156.353,5.153],[-154.373,15.325])
export const grocer=block([-138.806,6.148],[-138.371,1.956],[-152.102,1.191],[-152.016,5.462])
export const still=block([-156.353,5.153],[-156.214,1.155],[-163.445,1.033],[-160.845,11.159])

export const holm=block([-138.371,1.956],[-137.065,-11.63],[-150.782,-11.876],[-151.137,1.193],
  [11.791,11.234,2.489])
export const holmEast=block([-151.137,-4.29],[-166.687,-4.066],[-166.613,1.188],[-151.137,1.193])
export const holmRear=block([-166.687,-4.066],[-181.95,-4.525],[-182.265,1.64],[-166.613,1.188])
export const holmShed=block([-180.286,-4.39],[-180.397,-11.236],[-182.056,-9.598],[-182.1,-4.529])
export const holmWall=block([-158.991,-11.523],[-181.015,-11.014],[-181.213,-11.378],[-158.957,-11.879])
export const tavern=block([-137.065,-11.63],[-136.096,-19.289],[-146.492,-20.004],[-147.177,-11.873])
export const tavernEast=block([-146.914,-16.568],[-158.902,-16.691],[-158.98,-12.036],[-147.177,-11.873])
export const tavernRear=block([-154.718,-16.632],[-154.519,-20.618],[-158.202,-20.85],[-158.902,-16.691])

export const bachmann=block([-136.096,-19.289],[-134.813,-36.993],[-147.242,-37.548],[-148.226,-20.141],
  [15.307,15.113,2.821])
export const bachmannEast=block([-147.863,-27.146],[-168.784,-27.037],[-168.928,-20.276],[-148.226,-20.141])
export const chamfer:Plan=[pt(-147.738,-30.463),pt(-149.004,-29.184),pt(-150.906,-27.104),pt(-147.832,-26.994)]
export const bachmannRear=block([-172.336,-20.611],[-172.534,-37.931],[-181.307,-38.256],[-181.761,-18.264])
export const storeRoom=block([-168.731,-21.441],[-168.846,-15.718],[-179.16,-16.491],[-179.07,-23.694])
export const bachmannWall=block([-147.244,-37.478],[-172.551,-37.731],[-172.586,-38.153],[-147.224,-37.902])
const courts=[...approach(holm,8,2.486),pt(-157.077,-8.233),pt(-166.584,-7.612),pt(-177.697,-7.973)]
const passage=[...approach(bachmann,7,3.913),pt(-157.213,-32.047),pt(-166.412,-31.125),pt(-170.749,-29.193)]
export const northernSites=[
  lot('Gammel Torv og Nørregade','Nørre:1',pt(-145.551,22.764),[cornerHouse,cornerStores],[
    steps(cornerHouse,frontage(cornerHouse).l-.989,1.623,1.008),
  ]),
  lot('Schoulunds Isenkramhandel','Nørre:2',pt(-144.147,11.372),[ironmonger,smithy]),
  lot('Høkeren paa Gammel Torv','Nørre:3',pt(-146.333,3.864),[grocer,still],[steps(grocer,3.471,1.137,.932)]),
  lot('Den Holmske Gaard','Nørre:4',pt(-147.249,-4.161),[holm,holmEast,holmRear,holmWall,holmShed]),
  lot('Schlegels Gaard','Nørre:5',pt(-142.524,-15.413),[tavern,tavernEast,tavernRear]),
  lot('Assessor Bachmanns Gaard','Nørre:6',pt(-150.144,-32.419),
    [bachmann,bachmannEast,bachmannRear,storeRoom,bachmannWall],[chamfer]),
]
export const northernWays=[
  courts,passage,approach(ironmonger,5,1.194),
  route([-130.871,-39.861],[-132.95,-20.447],[-134.373,-7.119],[-136.181,9.943],[-137.827,30.819]),
]

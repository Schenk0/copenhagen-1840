import type {Plan} from '../courts'
import type {District} from '../district'
import {propertyLines} from '../properties'

const lot='Christianshavns Kvarter:1'
const parcel=propertyLines.find(([key])=>key===lot)
if(!parcel||parcel[1].length!==4)throw Error('Missing double gable at Knippelsbro')
const [a,b,c,d]=parcel[1]
export const plot:Plan=[a,b,c,d]

// The carriage doors are shut. Both ranges stand on the old parcel line.
export const brogade:District={
  sites:[{name:'Brogade 1',x:615,z:269,omit:[lot],footprints:[plot]}],
  visits:[],passages:[]
}

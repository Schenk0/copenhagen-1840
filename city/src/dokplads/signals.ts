import {line} from '../gammelholm/layout'

// Aligned to the existing quay, with a working lane to the lime yard
// and room to pass on both sides of the hauled boat.
export const launch=line(49.414,-34.383,59.545,-31.762)
export const caulkingAt=launch.point(.042,-1.276)
export const caulkingCycle=9.237
export const caulkingHits=[1.178,1.688,2.139,2.892,4.471,4.976,5.424,5.969] as const

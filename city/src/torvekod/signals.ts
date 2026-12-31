import {pitch} from '../nytorv/fair'

// Horses and boards stand clear of the diagonal way from Caritas to
// the court steps. Angles here are relative to the courthouse front.
export const weighing=pitch(-38.413,35.726,3.406)
export const flitches=pitch(-19.324,16.827,-.631)
export const carriers=pitch(-48.667,15.284,.365)
export const salting=pitch(-19.617,43.142,3.304)
export const south=pitch(8.017,32.229,2.021)

export const scaleAt=weighing.point(.091,-.116)
export const marketVoices=[
  weighing.point(.32,.23),flitches.point(.41,-.04),carriers.point(.19,.012),
  salting.point(-.27,.116),south.point(.21,-.076)
]

// A weight lands in the pan and later returns to its wooden tray.
export const weighPeriod=10.82
export const weightHits=[2.215,7.674] as const

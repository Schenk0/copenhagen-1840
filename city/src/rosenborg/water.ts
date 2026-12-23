import type {P} from '../geometry'
import {pt} from './site'

export const wallEdge=36.431,landingEdge=59.382,centreLine=1.992
export const lionLine=landingEdge+1.423
export const canal:P[]=[
  [wallEdge,-13.688],[46.261,-15.689],[48.175,-22.881],[49.513,-30.779],
  [51.812,-32.621],[55.161,-31.637],[58.479,-26.581],[59.274,-21.617],
  [59.887,-14.873],[59.658,-8.163],[landingEdge,-1.786],[landingEdge,7.281],
  [59.141,13.486],[56.869,21.926],[53.873,30.791],[51.346,32.561],[47.998,32.962],
  [44.426,32.182],[42.605,30.648],[43.615,26.741],[44.911,23.679],
  [43.327,20.511],[40.084,15.148],[wallEdge,13.729]
]
// The end moat remained at Grønne Bro. The missing long arms were
// reinstated at different dates, well after the walk.
export const moat=canal.map(p=>pt(...p))
export const greenSpan:[number,number,number,number,number]=[
  ...pt(wallEdge-.598,centreLine),...pt(landingEdge+.489,centreLine),2.643
]

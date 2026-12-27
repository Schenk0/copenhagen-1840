import {box,line,turn} from '../faelled/site'
import {frame,type P} from '../geometry'

// South-facing lights, back wall to the north. Positive x looks west
// from the door in the end wall, across the beds to the lake.
export const house=frame([-1213,-191.75],-1,0)
export const at=house.point
export const aisle=1.414
export const gardener=turn(house,-4.909,4.267,Math.PI)
export const mare=turn(house,40.743,10.204,-1.426)
export const rails=[
  line(house,[24.259,16.975],[27.766,16.938],[32.481,17.386],[32.419,18.963]),
  line(house,[46.304,24.411],[40.343,23.281],[36.223,22.047]),
  line(house,[35.297,19.354],[35.217,15.864],[34.722,14.265]),
  line(house,[45.14,-7.39],[38.166,-6.461],[36.767,-4.557],[35.006,6.531]),
  line(house,[-12.744,-7.031],[-13.065,-.411],[-12.713,11.935],[-6.063,13.178])
]

export const pots=box(gardener,0,-1.033,4.346,.601)
export const browse=at(3.877,-.162)
export const water=at(-1.672,6.83)
export const front=at(8.077,14.214)
export const garden=at(25.611,14.465)
export const approach:P[]=[[-1255.6,-241.4],[-1240.961,-206.898],
  ...line(house,[23.608,-8.891],[19.108,-4.121],[14.493,-.891],[10.601,0],[8.64,0]),browse]
export const through=[browse,...line(house,[.743,0],[0,.67],[0,4.394],[-.231,5.377]),water]
export const returnWay:P[]=[water,...line(house,[-.159,7.746],[3.331,10.856]),front,
  ...line(house,[14.532,13.787],[19.699,14.218]),garden]
export const south:P[]=[garden,...line(house,[28.493,14.644],[31.174,14.531],[33.817,13.145],
  [36.493,13.282],[38.579,17.682],[37.107,20.411],[34.069,21.344],
  [30.187,25.126],[26.563,31.686]),[-1257.4,-92.4]]

import {roadPoint,outerEnd} from './crossing'
import type {P} from '../geometry'

// The team turns around on dry ground, beyond the planks at each end.
// Follow the bend through the Bomhus yard in both directions.
const inside:P[]=[
  [-.604,-10],[-.598,-26],[-.608,-39],[-1.393,-46.92],[-3.187,-54.113],
  [-6.261,-57.382],[-8.026,-55.879],[-7.853,-52.728],[-5.218,-50.637],
  [-.546,-46.168],[.438,-39.374],[.609,-32.426],[.597,-17],[.609,0]
]
const outside:P[]=[
  [1.046,2],[1.163,7],[1.642,12],[2.253,17],[2.091,21],[.231,24.341],[-4.474,26.092],
  [-8.673,24.865],[-10.311,21.418],[-9.119,17.021],[-5.601,13.266],[-2.469,9.045],
  [-1.215,4.622],[-1.048,1.18]
]
const crossing=[13,30,44,58,66,72,78,84,89,101,119,135]
export const cartway=[
  ...inside.map(p=>roadPoint(...p)),...crossing.map(d=>roadPoint(1.047,d)),
  ...outside.map(([u,d])=>roadPoint(u,outerEnd+d)),
  ...crossing.slice().reverse().map(d=>roadPoint(-1.047,d)),roadPoint(-.684,3.76)
]

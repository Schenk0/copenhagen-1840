import {house} from '../holmen/yard/plan'
import {quay,row,type Front} from './fronts'

// 1806 property numbers. The staff accommodation in Lille Strandstræde
// was part of no. 11 despite standing behind no. 10.
export const lille=row(10,[
  [87.14,11.50,89.74,23.93],
  [95.33,11.32,95.46,22.17],
  [105.09,11.39,106.691,22.31],
  [113.68,11.43,115.34,22.23],
  [121.41,11.49,122.59,19.58],
  [133.94,11.61,134.56,22.68],
  [140.364,11.679,141.093,22.801],
  [148.61,11.76,149.169,22.822]
],{10:{side:1},16:{portal:{x:1.602,w:2.616,spring:3.103,rise:.522}}})

const g=quay
export const lodging:Front={lot:11,p:[g(89.74,23.93),g(91.23,30.219),g(101.38,26.996),g(100.39,22.254)]}

// The two wings open into a much wider yard behind the frontage.
export const sideHouse=house(g(145.394,34.822),g(144.866,22.83),3.723)
export const backHouse=house(g(145.747,42.84),g(145.394,34.822),3.723)

// A narrow neck opens out across the backs of five other parcels.
export const shed=house(g(165.61,41.395),g(152.388,43.415),3.51)
export const store=house(g(140.112,46.14),g(140.059,34.715),4.214)
export const orchard=[g(127.931,40.923),g(156.713,34.795)]
export const boundary=[
  g(149.239,22.926),g(149.672,28.391),g(166.635,24.51),g(167.93,45.014),g(126.86,51.016),
  g(125.471,43.069),g(120.957,43.903),g(119.241,35.131),g(141.041,30.553)
]

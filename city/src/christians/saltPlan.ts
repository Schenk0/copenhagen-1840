import type {District} from '../district'
import {pt,route} from './site'

export const longStore={x0:-26.986,x1:69.419,n0:-31.691,n1:-19.237}
const {x0,x1,n0,n1}=longStore
const [x,z]=pt((x0+x1)*.5,(n0+n1)*.5)
export const salt:District={
  sites:[{
    name:'Det lange Pakhus',x,z,omit:['Christianshavns Kvarter:59'],
    footprints:[route([x0,n0],[x1,n0],[x1,n1],[x0,n1])],
  }],
  visits:[],
  passages:[route([74.138,-11.324],[74.157,-30.513],[70.783,-35.882],[58.337,-36.435],
    [40.265,-36.812],[11.52,-36.673],[-12.028,-36.429],[-28.743,-36.746])],
}

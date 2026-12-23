import {resident} from '../crowd'
import type {P} from '../geometry'
import type {Activity} from '../people'
import {point} from './plan'

export function parishioners(){
  function at(here:P,facing:P,costume:number,action:Activity='wait'){
    const [x,z]=point(...here),[u,v]=point(...facing)
    resident([x,z],Math.atan2(u-x,v-z),costume,action)
  }
  at([-25.37,2.46],[-24.62,1.38],4,'talk')
  at([-24.56,1.47],[-25.55,2.28],2)
  at([-19.57,23.36],[-20.54,24.09],6)
  at([-20.66,23.97],[-19.38,23.52],5,'talk')
  at([17.82,21.08],[14.67,16.76],10,'watch')
  at([35.96,-5.51],[36.74,-6.73],4,'talk')
  at([36.68,-6.65],[35.74,-5.61],6)
  at([49.54,18.86],[60,24.51],19,'watch')
  at([48.92,19.96],[49.83,19.72],3,'talk')
}

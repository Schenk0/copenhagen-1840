import {resident} from '../crowd'
import type {Frame} from '../geometry'
import {dress} from '../models'
import {rectangle,stand} from '../placement'
import {runoff} from '../traffic'
import {prop} from '../world'

// The five wooden pumps named in Politivennen had no horse troughs.
// Here the rod hangs on the upper stop, ready to draw the next bucket.
export function woodenPump(f:Frame,id:number){
  const angle=.488,axle=3.554,s=Math.sin(angle),c=Math.cos(angle)
  const put=dress(f),set=stand(f)
  put('pump',0,0,0)
  put('leverBeam',0,axle,-.17,0,1,angle)
  put('pumpRod',0,axle-.047*c-.438*s,-.17+.047*s-.438*c)
  put('piston',0,axle+.026*c+.17*s,-.17+.17*c-.026*s)
  prop(rectangle(f,0,-.196,.361,.835))
  runoff([f.point(-.31,-.02),f.point(-.829,.019),f.point(-1.156,.267),f.point(-1.842,.184)])
  const yaw=Math.atan2(f.dz,-f.dx)
  if(id%2===0){
    set('waterPail',-.534,.016,.32)
    set('pail',.53,.624,-.419)
    resident(f.point(-.37,.924),yaw+3.312,id?3:14,'watch')
    resident(f.point(.637,-.823),yaw-.712,id?16:8,'talk')
  }else if(id===1){
    set('pail',-.747,-.365,.731)
    resident(f.point(-.266,-1.167),yaw-.061,17,'wait')
  }
}

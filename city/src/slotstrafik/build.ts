import type {Group} from 'three'
import {promenade} from '../company'
import {marketCart} from '../farm'
import {along,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {waiting} from '../kongens/theatre/carriage'
import {dimensions,dress} from '../models'
import {stand} from '../placement'
import {outing} from './dog'
import {painting} from './study'

function gallery(){
  const cart=marketCart([39.841,92.414],-.496,0,'tubs')
  const p=cart.point
  onDuty(p(-.29,1.317),p(-.313,.417),4,'tend')
  onDuty(p(.51,1.85),p(-.29,1.317),9,'talk')
  onDuty(p(4.104,-.932),p(4.138,.118),3,'tend')
  stand(cart)('case',-2.179,.663,.143)
  dress(cart)('rugs',-2.177,dimensions.case[1],.683,.429,.923)
  onDuty([57.863,82.526],[58.896,82.404],11,'talk')
  onDuty([58.896,82.404],[57.863,82.526],2,'watch')
  // Porters and footmen cross between the carriage yard and the
  // palace wing. Keep the two lines either side of the main haul.
  promenade([
    [70.3,87.64],[65,91.264],[57.221,94.828],[47.83,99.231],[38.993,104.51],
    [28.13,110.34],[22.75,111.32],[18.79,110.24],[17.71,111.93],[21.815,114.02],
    [31.63,111.976],[44.835,105.564],[58.225,99.365],[69.312,93.511],
    [78.957,87.391],[82.002,82.233],[80.17,80.137],[76.434,82.42]
  ],115,[
    {at:3.458,clothes:[23,5]},{at:19.465,clothes:[4]},{at:42.831,clothes:[2,8]},
    {at:69.08,clothes:[3]},{at:84.87,clothes:[5,19]},{at:103.064,clothes:[11]}
  ])
}

function landing(parent:Group){
  const coach=along([191.716,80.34],[184.3,78.18]),p=coach.point
  const stop=waiting(parent,{coach,paint:0x314a42,folded:false,coat:1,driver:5})
  onDuty(p(.234,1.269),p(.927,.011),10,'talk')
  onDuty(p(-.752,1.711),p(.238,1.273),2,'watch')
  onDuty(p(3.887,1.251),p(4.028,.116),4,'tend')
  stand(coach)('chest',-2.423,1.026,.251)
  dress(coach)('bundle',-2.415,dimensions.chest[1],1.064,.472,.814)
  onDuty(p(-2.659,.101),p(-2.413,1.062),3,'stoop')
  return stop
}

// The passers-by stay near the parapet where Holm leaves room for
// riders in the open ground. A pair stops to watch a boat pass.
function shore(){
  onDuty([182.812,78.987],[183.48,79.68],2,'talk')
  onDuty([183.48,79.68],[182.812,78.987],11,'watch')
  onDuty([181.93,79.462],[182.812,78.987],19,'watch')
  promenade([
    [124.23,35.63],[132.18,42.71],[146.69,53.42],[157.28,62.12],[169.96,70.35],
    [181.13,75.61],[191.36,76.47],[201.221,83.77],[206.31,87.19],[208.47,87.33],
    [207.56,85.38],[198.42,79.32],[183.44,70.78],[166.23,60.15],[147.08,48.91],
    [130.64,38.72],[124.43,33.75],[123.29,34.38]
  ],174,[
    {at:4.71,clothes:[2,7]},{at:19.347,clothes:[5]},{at:43.32,clothes:[7,19]},
    {at:70.92,clothes:[3]},{at:88.46,clothes:[4,8]},{at:106.78,clothes:[11]},
    {at:126.69,clothes:[10,5]},{at:146.34,clothes:[2,5]},{at:164.22,clothes:[3]},
    {at:181.87,clothes:[19,11]}
  ])
}

export function slotsTraffic(parent:Group){
  painting(parent)
  gallery()
  shore()
  const visit=landing(parent),dog=outing(parent)
  return (time:number,pos:P,dt:number)=>{
    visit(time,pos)
    return dog(time,pos,dt)
  }
}

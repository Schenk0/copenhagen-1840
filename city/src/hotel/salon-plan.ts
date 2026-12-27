import {floor,ceil,type Bound} from './site'

export const settee={x:6.492,d:2.813,half:1.324}
export const reader={x:6.879,d:2.117,angle:.166}
export const breakfast={x:8.311,d:2.898,r:.763,h:.789}
export const baggage={x:11.955,d:5.927,w:1.158,depth:.616}
export const lamp={x:10.821,d:3.375}
const {x,d,r}=breakfast

export const salonBounds:Bound[]=[
  [6.369,7.292,settee.d-settee.half,settee.d+settee.half,floor,floor+1.131],
  [6.671,7.609,1.778,2.589,floor,floor+1.436],
  [x-r,x+r,d-r*.701,d+r*.701,floor,floor+1.17],
  [x-r*.716,x+r*.716,d-r,d+r,floor,floor+1.17],
  [8.395,9.087,3.682,4.382,floor,floor+.934],
  [6.421,7.27,5.451,6.324,floor,ceil],
  [8.137,10.477,5.726,6.405,floor,floor+1.361],
  [baggage.x-baggage.w*.5,baggage.x+baggage.w*.5,baggage.d-baggage.depth*.5,6.354,floor,floor+1.174],
  [13.425,14.116,5.628,6.292,floor,floor+.935],
  [14.702,15.302,.993,2.797,floor,floor+1.514],
  [lamp.x-.601,lamp.x+.601,lamp.d-.601,lamp.d+.601,floor+2.669,ceil]
]

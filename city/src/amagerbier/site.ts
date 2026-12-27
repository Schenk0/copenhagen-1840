import {frame,type P} from '../geometry'
import {elevation,grade} from '../glacis/site'

// East along the walking line on Amager. Leave the existing hedge
// and the crossing of the diagonal path to its north-east undisturbed.
export const orchard=frame([1488.407,883.537],1,0)
export const at=orchard.point
export const level=grade+elevation(orchard.x,orchard.z)
export const rise=(x:number,n:number)=>grade+elevation(...at(x,n))-level

export const road=orchard.z-889.6
export const call=at(-6.421,road),wide=at(-2.583,road),close=at(.485,-2.786)
export const through:P[]=[
  at(-27.811,road),call,wide,close,at(3.887,-3.879),at(7.494,road),at(19.379,road)
]
export const trunk=at(-2.629,.196)
export const tub=at(.592,-.207)
export const step=.462+rise(.592,-.207)
export const pan=at(-4.313,-1.509)

import {clamp} from '../geometry'
import {axis,gallery,tau,tower,vase} from './site'

export const treadCount=150
export const rise=(vase-gallery)/treadCount
export const rail=4.172
export const entrance=Math.PI*.5, mouth=.197
export const start=-Math.PI/3
export const turns=4
export const angleAt=(t:number)=>start+turns*tau*t

// Shorter turns near the top have fewer steps. A quadratic eases this
// change so stride, handrail and copper apron follow the same spiral.
const bend=.556
export const stepAt=(t:number)=>t*(1+bend-bend*t)*treadCount
export const atStep=(i:number)=>(1+bend-Math.sqrt((1+bend)**2-4*bend*clamp(i/treadCount,0,1)))/(2*bend)
export const heightAt=(t:number)=>gallery+rise*stepAt(t)
export const innerAt=(y:number)=>3.019-2.37*clamp((y-gallery)/(vase-gallery),0,1)
export const widthAt=(t:number)=>.998-.354*t*t
export const edgeAt=(t:number)=>innerAt(heightAt(t))+widthAt(t)
export const middleAt=(t:number)=>edgeAt(t)-widthAt(t)*.5
export const around=(a:number,y:number,r:number)=>axis.pos(tower+Math.cos(a)*r,y,Math.sin(a)*r)
export const onSpiral=(t:number,h=0,n=0)=>around(angleAt(t),heightAt(t)+h,edgeAt(t)+n)
export function radius(a:number){
  return rail/Math.cos(a-Math.round(a/(tau/8))*tau/8)
}

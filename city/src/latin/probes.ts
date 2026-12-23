import type {Volume} from '../lightSurvey'
import {
  axis,altarBay,apseHeight,barrel,centre,eastAisle,eave,gallery,half,
  nave,plinth,portWidth,rear,sideDoor,spring,stair,tower,
} from './site'

export const vorFrue:Volume={
  frame:axis,origin:[-.5,-16.5],size:[170,67,53],
  contains:(x,n,y)=>{
    const a=Math.abs(n)
    if(y<plinth-.245||x<-.045)return false
    if(x<stair){
      if(a>half-.387)return false
      if(a>tower)return y<eave-.85
      if(y>gallery+.685)return false
      if(Math.abs(x-stair*.5)<3.935||a<portWidth)return true
      return false
    }
    if(x<nave)return a<half-.344&&y<eave-.192
    if(x<rear){
      if(a>half-.328){
        return x<altarBay&&a<half+.13&&y<4.2&&Math.abs(x-centre)<sideDoor
      }
      if(y<eave-.239)return true
      const height=x<altarBay?spring:spring-.522
      return a*a+(y-height)**2<(barrel+.389)**2
    }
    const r=(x-rear)**2+a*a
    if(r>14.064**2)return false
    if(y<=11.741)return true
    if(y<apseHeight)return r<(eastAisle+.372)**2
    return r+(y-apseHeight)**2<(eastAisle+.383)**2
  }
}

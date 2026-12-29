import {along,dist} from '../geometry'
import {numberedHouses} from '../properties'

const lot=numberedHouses.find(([k])=>k==='Frimands:110')!
export const [,plot,seed]=lot
export const f=along(plot[0],plot[1]),pt=f.point,w=dist(plot[0],plot[1]),bay=w/4
export const depth=6.83,floor=-1.24,ceiling=1.006,thickness=.204
export const centre=pt(w/2,-depth/2)
export const entry={x:bay/2,half:.562,throat:.365,head:.926}
export const sill=.136,head=.904
export const counter={l:3.296,r:3.931,a:-5.02,b:-.984,top:floor+.867}
export const keeper={u:4.306,n:-2.34,angle:Math.atan2(-f.dx,-f.dz)}
export const shelves={l:w-thickness-.457,r:w-thickness,a:-5.687,b:-.971,boards:[.2,.727,1.205,1.729]}

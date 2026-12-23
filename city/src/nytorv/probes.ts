import type {Volume} from '../lightSurvey'
import {axis,doorway,hall,top} from './site'

export const domhusVolume:Volume={
  frame:axis,origin:[-6.5,-25.5],size:[27,43,24],
  contains:(x,n,y)=>{
    if(y<top-.34||y>hall.ceiling+.483||Math.abs(x)>hall.wall-.061||n<hall.end-.469)return false
    if(n>hall.front+.182)return n<doorway+.231&&Math.abs(x)<hall.entry+.196&&y<5.254
    return y<hall.arch+.364||(n>hall.far-.407&&n<hall.near+.391)
  },
}

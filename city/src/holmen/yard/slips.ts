import {along,type Frame} from '../../geometry'

function slip(f:Frame,corvette:boolean,bow:number,water:number,length:number,breadth:number,rise:number){
  const half=breadth*.5,edge=half+2.331
  const shore=water-(corvette?7.041:3.913)
  const reach=corvette?.879:-2.113
  const bounds=[
    f.point(-1.137,-2.131),f.point(-1.137,2.131),f.point(2.231,2.131),
    f.point(2.231,edge),f.point(shore,edge),f.point(shore,reach+2.807),
    f.point(water-.823,reach+2.807),f.point(water-.823,reach-2.807),
    f.point(shore,reach-2.807),f.point(shore,-edge),f.point(2.231,-edge),f.point(2.231,-2.131)
  ]
  const bed=(u:number)=>(water-u)*.0334+.177
  return {f,corvette,bow,water,length,half,rise,bounds,edge,shore,reach,bed}
}
export const repair=slip(along([522.3,112.51],[541.5,148.83]),false,10.43,45.81,20.78,6.544,2.877)
export const stocks=slip(along([728.3,-17.2],[751.4,16.76]),true,4.87,42.76,28.66,8.269,6.183)
export type Slip=typeof stocks

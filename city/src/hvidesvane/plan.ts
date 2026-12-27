import {foundations,type Plan,type Wing} from '../courts'
import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,dist} from '../geometry'
import {propertyLines} from '../properties'

const key='Nørre:62'
const parcel=propertyLines.find(([name])=>name===key)
if(!parcel||parcel[1].length!==4)throw Error('Missing house at Studiestræde 62')
const [a,b,c,d]=parcel[1]
export const front=along(a,b),mid=dist(a,b)/2
export const point=(u:number,depth:number)=>front.point(u,-depth)
export const listing={face:front,x:5.23,n:0,y:0}

// Carry the middle arch straight into the yard despite the slant of the side walls.
export const inn:Wing={p:[a,b,c,d],gate:[mid,mid+.894,2.528]}
export const stable:Plan=[point(12.24,19.82),point(16.36,19.82),point(16.36,23.41),point(12.24,23.41)]
export const standing=along(point(11.62,18.75),point(9.86,17.92))
const centre=point(mid,5.1),yard=point(10.16,14.831)
export const hvidesvane:District={
  sites:[{name:'Hvide Svane',x:centre[0],z:centre[1],omit:[key],footprints:[...foundations(inn),stable]}],
  visits:[
    look('Hvide Svane',point(3.14,-4.95),point(7.02,0),2.79,
      'The White Swan took guests on Studiestræde. The old inn had nine bays and a carriage arch in the middle. Follow the notice beside the gate into the yard.'),
    look('Hesten i Studiestrædet',yard,point(11.901,18.68),1.19,
      'A horse for sale, trained to the saddle and good in harness too. Today’s advertisement gives the height as ten and a half kvarter. The dappled coat and the stable fittings are imagined.'),
    look('Opslaget ved Svanen',front.point(listing.x+.94,1.96),front.point(listing.x+.751,0),1.535,
      'Read the notice beneath the swan. The horse is at the inn today. Go through the arch and look for the stable doors in the sunshine.')
  ],
  passages:[[point(mid,-4.7),point(mid,0),point(mid,10.7),yard]],
  blocked(p,y){
    if(y<2.87||Math.abs(p[0]-centre[0])>7||Math.abs(p[1]-centre[1])>7)return
    const [x,n]=position(front,p)
    if(Math.abs(x-mid)<1.415&&n<.34&&n> -10.6)return true
  }
}

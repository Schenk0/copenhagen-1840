import {bridgeTraffic} from './bro75/walks'
import tracks from '../data/rounds.json'
import {promenade} from './company'
import {dist,random,type P} from './geometry'

// Each closed line follows opposite verges of the same street. Coordinates
// are decimetres in world space. Only the wider tracks allow companions.
export function rounds(){
  return tracks.map(([wide,...line])=>{
    const points:P[]=[]
    for(let i=0;i<line.length;i+=2)points.push([line[i]/10,line[i+1]/10])
    return {points,wide}
  })
}

export function streetRounds(){
  for(const [index,{points,wide}] of rounds().entries()){
    let length=0
    for(const [i,p] of points.entries())length+=dist(p,points[(i+1)%points.length])
    const [x,z]=points[0]
    const quay=x>455&&z>-440||z>145
    const centre=x>-460&&x<503&&z<105&&z> -628
    const company=quay?[4,3,7,5,11,3,4,8,7,2]:centre?[8,2,7,6,9,3,10,5,1,11,7]:[3,7,4,11,8,9,2,6,5]
    const r=random(72403+index*127)
    const outfit=()=>company[Math.floor(r()*company.length)]
    const interval=(centre?35:quay?43:48)*(.76+r()*.65)
    const count=Math.max(1,Math.round(length/interval))
    const pace=(centre?1.235:1.13)+r()*.315
    const phase=r()
    const parties:Parameters<typeof promenade>[2]=[]
    for(let j=0;j<count;j++){
      const at=(j+phase+(r()-.5)*.51+count)%count*length/count
      const first=outfit()
      const other=r()<.17?19:outfit()
      const pair=wide&&r()<.21
      parties.push({
        at,clothes:pair?[first,other]:[first],
        pause:r()<.36?[length*(j%2?.498:.995),2.1+r()*5.38]:undefined
      })
    }
    promenade(points,length/pace,parties)
  }
  bridgeTraffic()
}

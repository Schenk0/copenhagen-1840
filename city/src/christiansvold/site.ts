import {redans} from './redan'
import land from '../../data/waters.json'
import {dist,clamp,type P} from '../geometry'
import {local} from '../frelsers/site'
import {bridgeHead} from '../gates/site'
import {profiles,promenade,mix,type Profile,deck,topography} from '../defence/topography'

export const amager=bridgeHead('amager')
export const road=(x:number,n:number)=>local(amager.point(x,n))
export const depth=34.42,half=5.316,cross=-21.093,crown=6.136
export const rise=land.ridges[5] as P[]
const wall=rise.map(local)
export const margin=land.green[40] as P[]
// Leave a level landing at the Bomhus. The bank previously came down
// to the water, cutting across the last boards and the road off Langebro.
const heel=margin.slice()
heel[58]=[191.44,732.674]
heel[59]=[187.2,740.659]
const meadow=heel.map(local)
// The gate cuts all the way through the bank. Stop the flat verges at
// the backs of the piers so the street continues through the tunnel.
export const lawns=[
  [...margin.slice(0,32),amager.point(-half,-depth),amager.point(-half,0),...margin.slice(86)],
  [...heel.slice(32,84),amager.point(half,0),amager.point(half,-depth)]
]

// The ditch follows the outside of each bastion. The foot of the inside
// slope crosses its neck. Project the promenade across the same two heels.
const turns=[0,1,5,6,7,8,12,13,14,15,19,20,24,25,29,30,34,35,39,40,44,45,49,50,54,55,59,60,64,65,66]
function verge(i:number){
  return meadow[i===0?55:i<=56?56-i:i<59?220-i:219-i]
}
const sections=profiles(wall,turns,verge,i=>meadow[i<25?58+i:i<63?62+i:i+82])

// Keep the crest clear of the old roadside plots at Langebrogade.
// At the far end it opens onto the arsenal rather than doubling back
// along the very narrow spit of land beyond Quintus.
for(const [i,x,n,u,v] of [
  [1,-735,413,-712,408],[2,-722,390,-703,397],[3,-718,374,-699,382],[4,-715,357,-695,363],
  [8,-654,209,-631,213],[9,-642,181,-628,188],[10,-633,158,-614,168],[11,-616,137,-602,151],
  [16,-499,-19,-486,-7],[17,-480,-36,-468,-23],[18,-453,-41,-444,-25],
  [60,1712,361,1691,375],[61,1727,385,1709,399],[62,1734,400,1714,410],[63,1747,427,1727,438]
]){
  const a=sections[i]
  a.walk=[x,n]
  a.street=[u,v]
  a.rail=mix(a.walk,a.street,.311)
}

function junction(s:number):Profile{
  const x=s*half
  return {lip:road(x,-14.554),bank:road(x,-.366),walk:road(x,cross),rail:road(x,cross-4.064),street:road(x,-depth)}
}
export const towardsTown=[junction(1),...sections.slice(0,25).reverse()]
export const towardsHolmen=[junction(-1),...sections.slice(25,64)]
export const west=promenade(towardsTown,-1)
export const east=promenade(towardsHolmen,1)
export const southernMills:P[]=[[-30.18,-214.079],[-281.624,-171.271],[-669.13,146.224]]
export const powder:P[]=[[-646.861,122.528],[-510.217,-60.352],[901.733,-381.456],[1156.962,-279.44],[1410.172,-78.258],[1604.476,132.09]]

const above=road(0,cross)
// The vaulted stores sit down inside the hollow bastions. Keep their
// yards flat before lifting the grass to the surrounding parapet.
export const yardLevel=1.417
const stores:P[]=[[-762.113,375.317],[298.827,-365.973],[589.083,-405.27],[-14.229,-193.172]]
function hill(p:P){
  for(const a of powder){
    const t=clamp((dist(a,p)-17.928)/12.012,0,1)
    if(t<1)return (yardLevel-deck)*(1-t*t*(3-2*t))
  }
  if(southernMills.some(a=>dist(a,p)<14)||stores.some(a=>dist(a,p)<23.11))return 0
  const [u,n]=p
  return .164+.183*Math.cos(n*.216+u*.047)*Math.cos(u*.213)+.166*Math.sin(n*.159-u*.128)+
    .103*Math.cos(u*.386)*Math.sin(n*.557)
}
const {trace,surface,faces,triangle}=topography(hill,p=>(crown-deck)*clamp(1.34-dist(p,above)/24.611,0,1))
trace(towardsTown)
trace(towardsHolmen)
redans(amager,triangle)
export {surface,faces}
export function bankLevel(p:P){
  if(p[0]<121||p[0]>2093||p[1]<-1280||p[1]>966)return
  return surface(...local(p))
}

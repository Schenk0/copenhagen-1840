import type {Frame} from '../geometry'
import {north,south} from './fronts'

type Rig='skiff'|'tender'|'sailing'|'dipping'|'lighter'|'laid'|'coaster'|'sloop'|'ketch'|'brig'|'drying'
type Row=[u:number,rig:Rig,length:number,ink:number,angle?:number]
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number})=>void

// Protect the view along Lille Strandstræde and leave working space
// for the ferry boats at the closed head of the canal.
const town:Row[]=[
  [12.841,'tender',7.46,1],[27.818,'coaster',14.323,6,.019],
  [47.811,'ketch',17.887,7],[64.312,'laid',9.341,2,.021],
  [84.414,'lighter',15.948,1],[103.491,'skiff',6.372,3,-.081],
  [121.328,'coaster',14.824,5],[141.287,'dipping',8.316,4],
  [159.641,'ketch',16.045,0,.032],[181.896,'drying',8.738,3,.061],
  [202.712,'sloop',16.751,1],[229.607,'lighter',19.201,7,-.018],
  [250.918,'sailing',8.371,0,.056],[267.428,'ketch',17.131,6],
  [289.212,'brig',19.733,3],[313.593,'coaster',16.958,1],
  [338.671,'laid',14.591,6],[359.241,'sloop',18.181,2,-.038],
  [391.21,'brig',23.093,5]
]
const palace:Row[]=[
  [29.118,'ketch',17.263,1],[61.322,'tender',7.22,0,-.076],
  [85.114,'sloop',17.33,3],[109.717,'lighter',14.133,6],
  [153.611,'coaster',17.013,1,.021],[179.214,'skiff',6.323,4],
  [207.241,'ketch',17.579,7],[239.314,'tender',8.133,4],
  [275.518,'laid',14.867,2,.03],[340.479,'ketch',17.124,3],
  [366.719,'lighter',14.111,1],[389.357,'skiff',6.295,7,.074]
]

export function nyhavnBerths(tie:Tie){
  for(const [f,list] of [[north,town],[south,palace]] as const){
    for(const [j,[u,rig,length,ink,angle]] of list.entries()){
      tie(f,u,rig,length,ink,{reverse:j%3===1||j%5===4,angle})
    }
  }
}

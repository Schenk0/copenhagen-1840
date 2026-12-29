import {along,type Frame} from '../geometry'

type Tie=(quay:Frame,u:number,rig:'skiff'|'lighter',length:number,ink:number,
  settings?:{reverse?:boolean,angle?:number,gap?:number,outfit?:'nets'})=>void

export const oven=along([806.54,520.15],[598,765])
export const neden=along([581,750],[787,500])
export const canalEnd=along([598,765],[581,750])

// Requests for opening bridges were refused in this period. Keep the
// stretch past Børnehusbroen and Snorrebroen free of standing masts.
export function rasphusBerths(tie:Tie){
  const upper=along([875.99,436.79],[806.54,520.15])
  const lower=along([790.37,502.35],[865.76,415.92])
  tie(upper,15.28,'skiff',6.429,0,{reverse:true,angle:.034})
  tie(upper,40.86,'lighter',10.561,1,{angle:.022})
  tie(upper,75.442,'skiff',5.988,5,{angle:-.024})
  tie(upper,84.749,'skiff',5.341,3,{reverse:true,angle:-.051})
  tie(lower,22.641,'lighter',11.973,6,{reverse:true})
  tie(lower,66.728,'skiff',5.627,4,{angle:.041})

  const lowerHospital=along([990.46,264.9],[1053.53,176.96])
  tie(lowerHospital,29.492,'skiff',6.917,3,{reverse:true,angle:.183,gap:3.331})
  const hospital=along([1022.63,264.9],[905.8,402.46])
  tie(hospital,12.784,'skiff',6.251,7,{angle:-.043})
  tie(hospital,38.687,'lighter',12.834,1,{angle:.019})
  tie(hospital,85.331,'skiff',6.734,4,{reverse:true,angle:-.02})
  tie(hospital,134.253,'lighter',11.018,3,{angle:.028})
}

// From Torvegade to the blind end at Langebrogade. Leave the mouth of
// the bridge open, with the longer loads near the trades on Sophiegaden.
export function southCanalBerths(tie:Tie){
  tie(oven,20.09,'skiff',6.34,6,{angle:.073,reverse:true,outfit:'nets'})
  tie(oven,31.935,'lighter',11.77,3,{angle:-.029})
  tie(oven,56.675,'skiff',5.56,0,{angle:.053})
  tie(oven,104.91,'skiff',6.51,5,{angle:-.035,reverse:true})
  tie(oven,121.72,'lighter',13.49,1,{angle:.019,reverse:true})
  tie(oven,140.62,'lighter',10.98,7,{angle:-.031})
  tie(oven,179.77,'skiff',5.72,4,{angle:.092,reverse:true})
  tie(oven,242.755,'skiff',6.14,3,{angle:-.014,outfit:'nets'})
  tie(oven,299.77,'skiff',5.59,1,{angle:.061})

  tie(neden,11.47,'skiff',6.36,5,{reverse:true,angle:.034})
  tie(neden,29.39,'lighter',11.07,0,{angle:-.014})
  tie(neden,89.41,'skiff',5.783,1,{reverse:true,angle:-.083})
  tie(neden,159.11,'skiff',6.17,7,{angle:.061})
  tie(neden,168.705,'skiff',5.744,0,{reverse:true,angle:.039})
  tie(neden,241.505,'lighter',12.23,4,{reverse:true,angle:.023})
  tie(neden,258.76,'skiff',6.53,3,{angle:-.033})
  tie(neden,301.53,'skiff',6.314,1,{angle:-.071,reverse:true})
}

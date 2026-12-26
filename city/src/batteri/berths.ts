import {along,type Frame} from '../geometry'
type Rig='skiff'|'tender'|'dipping'|'lighter'|'laid'|'ketch'|'coaster'|'sloop'|'brig'|'bark'|'timber'
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number,gap?:number})=>void
export function batteriBerths(tie:Tie){
  // Keep the passage between the Arsenal and Knippelsbro clear.
  const west=along([239.74,436],[324.24,397.95])
  tie(west,48.871,'tender',7.336,6)
  tie(west,65.853,'coaster',16.861,3,{reverse:true})
  tie(west,81.272,'lighter',10.885,2)
  tie(along([324.24,397.95],[354.92,383.52]),16.076,'ketch',19.219,4)
  const east=along([354.92,383.52],[478.08,327.04])
  tie(east,8.163,'dipping',7.761,5)
  tie(east,25.79,'timber',19.861,4)
  tie(east,36.16,'timber',20.341,3)
  tie(east,57.013,'brig',25.223,0,{reverse:true})
  tie(east,75.769,'skiff',6.452,2)
  tie(east,111.316,'sloop',18.379,6)
  tie(east,129.174,'tender',7.163,4,{reverse:true})
  tie(along([478.08,327.04],[494.04,299.94]),17.67,'laid',16.711,3)
  const canal=along([442.47,292.25],[341,251])
  tie(canal,18.447,'tender',7.338,3)
  tie(canal,41.798,'skiff',6.791,0)
  tie(canal,65.93,'dipping',8.036,4,{reverse:true})
  tie(canal,73.64,'skiff',5.942,6)
  tie(canal,96.531,'tender',7.397,5)
}

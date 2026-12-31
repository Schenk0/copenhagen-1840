import {along,type Frame} from '../geometry'
type Rig='skiff'|'tender'|'dipping'|'lighter'|'laid'|'ketch'|'coaster'|'sloop'|'brig'|'bark'|'timber'
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number,gap?:number})=>void

export const timberQuay=along([1636,-936],[1586,-807])

export function orlogBerths(tie:Tie){
  // The crossing to Gammelholm ran by water. Keep clear of the two
  // masting cranes, the slips at Nyholm and the entrance to the pontoon.
  const quay=along([1329.82,-284.68],[1200.01,-334.07])
  tie(quay,16.528,'tender',7.1,2)
  tie(quay,88.192,'ketch',17.231,1)
  tie(quay,105.442,'laid',12.912,3,{reverse:true})
  tie(quay,119.918,'skiff',6.316,1)
  const barges=along([1191.99,-156.91],[1257.07,-124.29])
  tie(barges,17.521,'lighter',11.396,1)
  tie(barges,39.56,'tender',7.36,5)
  const arsenal=along([1365.61,-271.31],[1294.7,-104.51])
  tie(arsenal,13.418,'tender',7.26,1)
  tie(arsenal,125.16,'lighter',12.343,7,{reverse:true})
  tie(arsenal,151.66,'skiff',6.895,4)
  tie(arsenal,168.84,'laid',12.336,6)
  const tackle=along([1567.74,-770.98],[1371.25,-296.14])
  tie(tackle,31.12,'brig',24.135,5)
  tie(tackle,67.721,'skiff',6.318,1)
  tie(tackle,143.116,'dipping',7.27,5)
  tie(tackle,177.929,'lighter',12.389,6)
  tie(tackle,202.29,'tender',7.13,0)
  tie(tackle,243.442,'bark',26.424,5)
  tie(tackle,307.619,'ketch',17.59,2,{reverse:true})
  tie(tackle,351.91,'lighter',12.96,5)
  tie(tackle,387.614,'brig',23.825,5,{reverse:true})
  tie(tackle,467.103,'skiff',6.36,0)
  tie(tackle,491.335,'timber',25.761,5)
  const anchor=along([1463.36,-698.86],[1415.11,-584.68])
  tie(anchor,25.374,'sloop',18.22,7)
  tie(anchor,52.177,'ketch',14.39,3)
  tie(anchor,96.849,'brig',24.1,1,{reverse:true})
  tie(timberQuay,31.53,'timber',27.66,6)
  tie(timberQuay,51.57,'timber',24.928,7)
  tie(timberQuay,95.67,'lighter',12.914,3)
  tie(timberQuay,117.91,'tender',7.65,5)
  const jetty=along([1632,-1324],[1638,-1202])
  tie(jetty,12.732,'tender',7.367,6)
  tie(jetty,27.114,'dipping',6.739,1)
  tie(jetty,41.519,'laid',13.177,3)
  tie(along([1652,-1007],[1653,-978]),18,'skiff',6.619,5)
}

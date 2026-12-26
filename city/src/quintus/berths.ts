import {along,type Frame} from '../geometry'
type Rig='skiff'|'tender'|'dipping'|'lighter'|'laid'|'ketch'|'coaster'|'sloop'|'brig'|'bark'|'timber'
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number,gap?:number})=>void

export function quintusBerths(tie:Tie){
  // Harbour craft only. No deep draught traffic in the narrow cut
  // on the back of Nyholm, or beyond the dam at Quinti.
  const canal=along([1786.34,-104.78],[1467.83,-234.14])
  tie(canal,36.443,'tender',7.31,7)
  tie(canal,77.42,'sloop',14.231,2,{reverse:true})
  tie(canal,116.62,'lighter',12.357,5)
  tie(canal,133.7,'skiff',6.73,3)
  tie(canal,245.82,'lighter',11.851,1)
  const tip=along([1480.87,222.43],[1589.58,219.17])
  tie(tip,31.38,'skiff',6.427,0)
  tie(tip,66.43,'ketch',16.12,3)
  tie(tip,83.17,'lighter',11.348,4,{reverse:true})
  const cut=along([1879,-818],[1794,-1120])
  tie(cut,24.123,'lighter',11.452,3,{reverse:true})
  tie(cut,44.82,'tender',7.217,4)
  tie(cut,114.56,'skiff',6.39,7)
  tie(cut,198.293,'laid',11.519,6)
  tie(cut,259.324,'tender',7.023,1,{reverse:true})
  const end=along([1672,-791],[1879,-818])
  tie(end,161.187,'lighter',12.167,5)
  tie(end,181.6,'tender',7.126,6)
}

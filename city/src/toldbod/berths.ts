import {along,type Frame} from '../geometry'
type Rig='skiff'|'tender'|'dipping'|'lighter'|'laid'|'ketch'|'coaster'|'sloop'|'brig'|'bark'|'timber'
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number,gap?:number})=>void

export function toldbodBerths(tie:Tie){
  // Reinforce the existing five coastal vessels. Big traders berth
  // end-on leaving the fairway clear, lighters turn a broadside to shore.
  const grain=along([911.94,-450.56],[963.47,-578.26])
  tie(grain,57,'lighter',12.46,6)
  tie(grain,107,'bark',23.45,0)
  tie(grain,128,'tender',7.9,5)
  const trees=along([985.54,-633.84],[1001.93,-675.11])
  tie(trees,7.65,'timber',25.3,1)
  tie(trees,20.7,'timber',23.4,6)
  tie(trees,36.8,'skiff',6.55,7)
  const slip=along([1001.93,-675.11],[1060.81,-651.33])
  tie(slip,22,'lighter',13.79,4,{reverse:true})
  tie(slip,39.82,'dipping',7.26,1)
  tie(along([1067.44,-673.74],[1006.38,-697.91]),22.14,'sloop',15.11,4)
  const mast=along([1016.35,-714.83],[1094.91,-908.68])
  tie(mast,15.65,'laid',12.26,2)
  tie(mast,74.55,'tender',7.19,7)
  tie(mast,91,'timber',26.94,1)
  tie(mast,166.5,'ketch',17.2,6)
  tie(mast,193.9,'lighter',12.4,4)
  const company=along([1094.91,-908.68],[1176.16,-1111.01])
  tie(company,13.04,'lighter',14.15,3,{reverse:true})
  tie(company,32,'bark',26.6,2)
  tie(company,46.94,'bark',24.52,0)
  tie(company,76.4,'skiff',6.27,6)
  tie(company,108.7,'brig',26.24,5)
  tie(company,144.6,'laid',11.52,6)
  tie(company,161.7,'bark',22.94,2)
  tie(company,181.6,'coaster',14.14,3)
  const landing=along([1176.16,-1111.01],[1234.77,-1259.52])
  tie(landing,21.8,'ketch',18.18,7,{reverse:true})
  tie(landing,40.44,'skiff',6.17,0)
  tie(landing,55.7,'lighter',12.02,6)
  tie(landing,75.2,'tender',7.49,3)
  tie(landing,86.1,'dipping',7.02,1)
  tie(landing,100.8,'skiff',6.69,5)
  tie(landing,131.83,'brig',23.74,2)
}

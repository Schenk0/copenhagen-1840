import {along,type Frame} from '../geometry'
type Rig='skiff'|'tender'|'dipping'|'lighter'|'laid'|'ketch'|'timber'
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number,gap?:number})=>void
export function krudtBerths(tie:Tie){
  const launch=along([1824.79,-541.41],[1811.82,-633.84])
  tie(launch,69.51,'lighter',12.46,4)
  tie(launch,80.847,'skiff',6.847,3,{reverse:true})
  const pier=along([1811.26,-450.56],[1824.79,-541.41])
  tie(pier,21.44,'tender',7.464,0)
  tie(pier,61.885,'dipping',7.293,2,{reverse:true})
  tie(along([1789.45,-298.86],[1811.26,-450.56]),125.562,'lighter',12.781,6)
  const opposite=along([1910,-823],[1943,-538])
  tie(opposite,193.199,'tender',6.189,1)
  tie(opposite,201.758,'lighter',11.314,5,{reverse:true})
  tie(along([1905,-246],[1819,3]),72.311,'skiff',6.822,4)
  tie(along([1517.84,-237.68],[1675.73,-174.71]),152.517,'lighter',10.221,7)
  tie(along([1517.84,-237.68],[1675.73,-174.71]),138.074,'skiff',7.332,3)
  tie(along([1371.25,-296.14],[1517.84,-237.68]),122.101,'tender',7.271,0)
  tie(along([1786.34,-104.78],[1467.83,-234.14]),256.257,'lighter',14.384,5)
  tie(along([1589.58,219.17],[1738.51,24.59]),138.46,'laid',15.11,4)
  tie(along([1738.51,24.59],[1786.34,-104.78]),88.371,'lighter',13.141,6)
  tie(along([1624.83,-698.18],[1646.58,-750.14]),23.519,'skiff',7.442,5)
  tie(along([1671.65,-678.25],[1624.83,-698.18]),25.175,'lighter',12.821,1)
  tie(along([1696.42,-736.55],[1671.65,-678.25]),19.224,'skiff',6.861,7)
}

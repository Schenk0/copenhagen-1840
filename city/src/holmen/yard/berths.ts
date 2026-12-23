import {along,type Frame} from '../../geometry'
import {ferry as frossenborg,timberQuay} from './basin'

type Rig='skiff'|'tender'|'dipping'|'lighter'|'laid'|'ketch'
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number})=>void

// The old dock was by now a basin for small craft. Preserve the clear
// water between opposite banks and leave the slips free of moored boats.
export function navalBerths(tie:Tie){
  const weigh=along([392.03,73.44],[381.41,149.16])
  tie(weigh,14.18,'lighter',11.34,6,{reverse:true,angle:.034})
  tie(weigh,34.67,'skiff',6.03,3)
  tie(weigh,58.4,'tender',6.81,1,{reverse:true})
  const yard=along([381.41,149.16],[459,153.08])
  tie(yard,12.41,'skiff',5.51,1,{angle:.062})
  tie(yard,26.61,'laid',12.23,3,{reverse:true})
  tie(yard,63.84,'lighter',11.83,6)
  const stores=along([550.15,162.33],[642.64,100.01])
  tie(stores,38.88,'ketch',13.79,1,{angle:-.032})
  tie(stores,63.14,'lighter',12.61,6,{reverse:true})
  tie(stores,80.68,'dipping',7.31,2)
  const west=along([606.75,45.6],[583.45,-10.58])
  tie(west,15.46,'skiff',6.61,1)
  tie(west,24.78,'tender',6.794,3,{reverse:true,angle:.069})
  tie(west,47.41,'skiff',7.11,4)
  const east=along([615.61,-23.83],[637.29,31.52])
  tie(east,21.94,'lighter',10.526,7)
  tie(east,33.66,'skiff',6.395,1,{reverse:true})
  const ferry=along([661.95,86.8],[703,69])
  tie(ferry,12.415,'tender',7.171,2)
  tie(ferry,21.601,'skiff',6.32,6,{reverse:true})
  const boats=along([591.33,-193.69],[646.29,-66.56])
  tie(boats,41.76,'skiff',6.227,6)
  tie(boats,51.42,'tender',6.84,3,{reverse:true})
  tie(boats,91.776,'skiff',7.166,2,{angle:-.044})
  tie(timberQuay,8.981,'skiff',5.721,7)
  tie(frossenborg,26.431,'tender',7.162,5)
  tie(frossenborg,44.536,'tender',7.728,2,{reverse:true,angle:.041})
}

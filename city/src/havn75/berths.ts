import {frame,type Frame,type P} from '../geometry'

type Rig='merchant'|'brig'|'ketch'|'headsail'|'brailed'|'skiff'|'lighter'
type Tie<Ship>=(f:Frame,u:number,rig:Rig,length:number,ink:number,
  settings:{anchored:true}|{gap:number,rafts:Ship})=>Ship

// The 1839 city plan and 1841 Ny Holm plate both mark the division
// from Christiansholm to Toldboden. Keep the merchantmen outside
// Flaadens Leie. The individual moorings are interpretive.
export function innerBerths<Ship>(tie:Tie<Ship>){
  function lie(p:P,angle:number){
    return frame(p,Math.cos(angle),Math.sin(angle))
  }

  // At the mouth of Nyhavn, leave the crane and the watermen's turn
  // open between the coastal trader and the larger ship.
  const west=lie([1036,-272],-1.947)
  const coaster=tie(west,0,'headsail',16.72,4,{anchored:true})
  tie(west,-1.62,'skiff',6.192,2,{gap:4.29,rafts:coaster})
  tie(lie([1092,-202],-1.361),0,'merchant',28,3,{anchored:true})
  tie(lie([1143,-253],-1.82),0,'ketch',13.49,0,{anchored:true})

  // Off the naval stores, a work boat and her tender lie close in.
  // Leave the long run from the crane to the Arsenal clear.
  const east=lie([1348,-425],-1.786)
  const cutter=tie(east,0,'brailed',18.63,2,{anchored:true})
  tie(east,-1.353,'skiff',6.684,5,{gap:4.741,rafts:cutter})
  tie(lie([1283,-504],-1.103),0,'brig',22.91,5,{anchored:true})
  tie(lie([1276,-463],-1.922),0,'lighter',13.872,6,{anchored:true})
}

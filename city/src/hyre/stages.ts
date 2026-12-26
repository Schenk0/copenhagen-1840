import {ferry} from '../holmen/yard/basin'
import {dist,frame,type P} from '../geometry'
import type {District} from '../district'

function stage(place:string,x:number,z:number,dx:number,dz:number,way:1|-1,detail:string,existing=false){
  const f=frame([x,z],dx,dz),at=f.point(0,0)
  const reach=existing?5.958:2.74
  const berth=f.point(0,-reach-4.1)
  const pos=existing?f.point(-1.374,3.892):f.point(-3.038,2.744)
  const angle=Math.atan2(berth[0]-pos[0],pos[1]-berth[1])
  return {place,f,at,berth,pos,existing,reach,heading:Math.atan2(dx*way,-dz*way),angle,detail}
}

// The steps open towards negative n. Choose an outward course with enough
// water to turn the boat, even when the wind has swung a ship on its lines.
export const stages=[
  stage('Børsgraven',508.1378,235.4814,-.996938,-.078191,-1,
    'The canal runs behind the Exchange. Leave the sugar works and follow the line of ships towards the timber bridge.'),
  stage('Holmen',464,153.08,1,0,1,
    'The old naval workshops backed directly onto the harbour. The sound of ironwork could carry across the water to the Exchange.'),
  stage('Gammelholm',...ferry.point(35.828,0),ferry.dx,ferry.dz,1,
    'From the mast yard a boat could make a short passage across to Christiansholm. Watch the small craft turning in the basin.',true),
  stage('Nyhavn',949.6027,-244.166,.376104,-.926577,1,
    'The canal opens into the shipping channel here. Turn west into the forest of masts or row north to see the palaces from the Sound.'),
  stage('Christiansholm',1189.6457,-314.9805,-.417148,.908839,1,
    'The low island is a naval store yard. The old yard at Gammelholm lies across the channel beyond its southern point.'),
  stage('Wilders Plads',871.6968,55.8549,-.780645,.624974,1,
    'Timber, rope and rigging move between the ships and the yards. Look north for the masts beyond the warehouses.'),
  stage('Asiatisk Plads',689.1975,196.1688,-.628216,.778039,-1,
    'From here the long storehouses on the opposite bank form an almost unbroken wall above the ships.'),
  stage('Kornpakhusene',946.7412,-536.8031,.374206,-.927346,1,
    'One ship can hide a whole house behind its sails. The waterfront bends here, between the warehouses and the royal quarter.'),
  stage('Amalienborg',1055.787,-812.1425,.375591,-.926786,-1,
    'Row away from the quays to see the roofs of the four palaces and the unfinished walls of the Marble Church.'),
  stage('Toldboden',1172.7934,-1102.6263,.372648,-.927973,-1,
    'Customs officers kept watch over the entrance to Copenhagen. Across the channel, ships of the line lie off Nyholm.'),
  stage('Nyholm',1651.1586,-1021.0942,.059595,.998223,1,
    'The naval basin is deep enough for the largest ships in Danish service. Their tall black sides dwarf a rowing boat.'),
  stage('Frederiksholm',1427.8941,-433.0042,-.382413,.923991,-1,
    'The boat sheds close up into a single yellow line when seen from the channel. To the north stand the masting cranes.'),
  stage('Langelinie',1247.2468,-1263.1711,.95975,-.280855,1,
    'Beyond the customs barrier the harbour widens. Stand by the point to look out towards the waiting ships.'),
  stage('Arsenaløen',1371.0036,-269.2455,-.933923,-.357473,1,
    'Follow the narrow channels between the naval store yards and the islands, or turn back into the open harbour.')
]
export type Stage=typeof stages[number]

export const hyre:District={
  sites:[], passages:[],
  visits:stages.map(({place,pos,angle,detail})=>({
    name:place+' · Færgebaad',pos,angle,pitch:.122,
    detail:detail+' Press E at the landing to hire a boat. The service and the positions of these steps are imagined.'
  }))
}

export function pierAt(p:P){
  return stages.find(s=>dist(p,s.at)<5.36)
}

export function comeAlongside(p:P){
  return stages.find(s=>dist(p,s.berth)<9.1&&dist(p,s.at)<13.7)
}

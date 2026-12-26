import {foundations,type Wing} from '../courts'
import type {District,Site} from '../district'
import {pt} from '../frelsers/site'
import {look} from '../gates/site'
import {type P} from '../geometry'
import {armoury,bay,biscuit,borre,canalside,eastWall,gate,guard,hoarding,house,irgens,ironGate,machine,mess,
  messWing,forgeWalls,officers,passages,posts,rawert,returnRange,sacks,south,stables,store,sundries,sunning,
  warehouse,waterGate,works} from './site'

function yard(name:string,x:number,n:number,plots:number[],ranges:Wing[],extra:P[][]=[]):Site{
  const [u,v]=pt(x,n)
  return {name,x:u,z:v,omit:plots.map(k=>'Christianshavns Kvarter:'+k),
    footprints:[...ranges.flatMap(foundations),...extra]}
}

export const strandgade:District={
  sites:[
    yard('Irgens Gaard',64,276,[36],[irgens,guard,armoury,south,stables,mess]),
    yard('Bjørns Gaard',104,277,[35],[house,bay,returnRange,canalside,ironGate]),
    yard('Ankersmedien',112,195,[79],[works,machine,eastWall,waterGate],forgeWalls),
    yard('Infantericasernen',15,201,[82,83,151,152],[rawert,messWing,officers,warehouse,gate]),
    yard('Borre og Fengers Pakhuse',66,157,[150,149,80,81],[borre,sundries,store]),
    yard('Langs Tømmerpladsen',261,162,[],[],posts(hoarding,17.42,5.334,3)),
    yard('Ved Rismøllen',315,14,[],[],[...posts(sacks,13.43,5.274,3),...posts(biscuit,12.41,4.384,3),
      ...posts(sunning,18.922,6.113,4)])
  ],
  visits:[
    look('Andreas Bjørns Gaard',pt(86.05,295.07),pt(109.138,279.646),6.719,
      'The shipbuilder Andreas Bjørn lived in the red house by the bridge. Walk under the shell over the gate. An anchor smith moved his works here in 1807.'),
    look('Artillericasernen',pt(64.739,248.782),pt(53.953,269.285),3.837,
      'A merchant’s mansion became a barracks. Across Bådsmandsstræde the smiths fabricated fittings for ships and machinery for the new steam age.'),
    look('Jernstøberiet',pt(108.344,174.932),pt(103.514,171.893),1.348,
      'Hans Caspersen added an iron foundry in 1834. He and his sons made anchors, chains and steam engines. The open workshop and its machinery are imagined.'),
    look('Ved Wilders Canal',pt(126.211,198.132),pt(135.221,247.31),4.302,
      'The old shipyard lies across this cut. An iron stock anchor was found by Wilders Bro. It is uncertain who forged it.'),
    look('Infantericasernen',pt(9.411,174.113),pt(13.137,199.628),6.894,
      'Twenty bays face Store Kongensgade. The 2nd Jutland Infantry Regiment practised in the yard. A former warehouse across the square gave them more space.'),
    look('Overgaden neden Vandet',pt(30.615,139.345),pt(62.23,153.62),6.615,
      'Under the two lifting gables goods could still be raised from the canal. Borre and Fenger’s warehouses would become part of the barracks only in 1847.'),
    look('Søkvæsthusets Bolværk',pt(211.22,107.145),pt(246.824,114.239),2.238,
      'A long garden wall follows the water. Beside it the families and pensioners of the old naval hospital meet the boatmen of the canal.'),
    look('Ved Savbukkene',pt(286.181,157.836),pt(260.286,162.853),2.216,
      'The sawyers and carpenters work beneath stacks of air-drying boards. The area between the sheds and the water is kept clear for handcarts.'),
    look('Oven for Kanalen',pt(305.21,155.226),pt(284.229,83.081),4.739,
      'Smoke over the low roofs marks the steam rice mill. A drawing from around 1840 shows its yard stacked with timber, and casks laid on their sides.'),
    look('I Møllens Gaard',pt(323.67,9.441),pt(292.234,61.898),5.725,
      'Bags of unhusked rice came by water. The mills supplied rice and feed for Hambro’s large herd of pigs. Their pens are beyond the narrow bridge.'),
    look('Ved Vandporten',pt(342.743,-27.845),pt(358.039,-12.63),2.951,
      'Behind the mills the enclosed water opens towards the fortifications. Follow the bank to the north to cross the bridge between the yards.'),
    look('Skibsbrødet',pt(332.624,-18.092),pt(310.384,-14.873),2.719,
      'Hambro also supplied bread for ships. This yard imagines a batch of dry biscuits being packed for the next voyage.'),
    look('Mellem Pladserne',pt(398.242,46.963),pt(352.032,39.027),3.145,
      'A bridge and a narrow opening in the quay linked three sections of the business. The small buildings and loading gear illustrate possible uses.'),
    look('Øst for Møllen',pt(438.325,-24.934),pt(450.624,-5.629),2.579,
      'The shallows beyond the wharves were sheltered by the earthworks. The families, work and cargoes on this shore are an interpretation.'),
    look('Hos Ankersmeden',pt(109.327,178.322),pt(103.195,182.284),1.812,
      'Caspersen had begun building steam engines here by 1840. This moving model imagines a machine on trial in his yard.'),
  ],
  passages
}

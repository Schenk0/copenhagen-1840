import land from '../../data/waters.json'
import type {P} from '../geometry'
import {face,path,rect} from '../frelsers/site'
import {range,site} from '../christianshavn/site'

// These two strips span the loading quays and approach to Wilders Bro.
// Both are reclaimed land in the shoreline data, not planted gardens.
export function wildersBank(p:P[]){
  return p===land.green[35]||p===land.green[59]
}

// West end of the island. From the harbour the counting house and
// clock house close the prospect between the two shipbuilding slips.
export const countingHouse=range(174.51,284.91,198.41,284.94,11.284)
export const bellHouse=range(200.586,282.289,222.491,278.707,12.88)
export const sailmaker=range(165.332,232.531,177.436,232.613,9.583)
export const sailYard=[
  range(149.66,161.69,158.691,222.271,8.52),
  range(180.163,152.817,148.01,150.022,9.314),
  range(180.582,162.188,190.539,226.631,10.433),
  range(191.654,233.883,197.113,269.148,9.627),
  range(163.86,236.532,168.787,268.091,8.844),
]
export const westHouse=range(220.262,265.99,216.651,243.269,11.38)

// A launch runs stern first. Station zero is the water's edge.
// The cradles are narrower than the reclaimed shoreline in the map.
export const keel=face(198.697,348.104,192.377,309.136)
export const stocks=face(230.645,337.736,224.341,298.017)
export const ways=[
  rect(keel,-14.442,21.834,-6.728,6.608),
  rect(stocks,-13.21,17.96,-6.196,6.478),
]
export const wilder=range(321.672,265.413,331.685,327.379,14.693)
export const stores=[
  range(343.28,261.991,353.31,324.083,9.168),
  range(312.211,250.671,341.192,246.015,10.611),
  range(355.855,259.425,352.99,241.727,10.313),
]

// Between the two ports the hatched lengths on Sterm's plan include
// the low timber stores. Leave gaps where hands carry bales in and out.
export const kroyer=range(348.493,170.232,357.781,232.293,15.284)
export const canalStores=[
  range(396.144,172.713,366.394,170.363,10.18),
  range(427.351,175.188,396.164,172.719,9.332),
  range(456.047,177.419,434.764,175.742,11.114),
]
export const conradi=range(476.733,215.16,484.43,302.7,13.114)
export const skins=range(488.411,184.785,487.056,203.978,12.296)
export const broad=range(500.863,185.779,499.524,204.916,13.663)
export const office=range(484.774,184.533,476.917,183.9,11.168)
export const arcticStores=[
  range(476.89,183.901,456.381,182.294,17.993),
  range(541.113,188.893,516.238,186.906,19.562),
  range(573.384,191.486,544.859,189.194,9.483),
]
export const sites=[
  site('Wilders Plads',[32],[countingHouse,bellHouse,sailmaker,westHouse,...sailYard,wilder,...stores],ways),
  site('Krøyers Plads',[33],[kroyer,...canalStores]),
  site('Den Kongelige Grønlandske Handel',[34],[conradi,skins,broad,office,...arcticStores]),
]

// Cart approaches to the ways and the stores. Keep the two wheel tracks
// off the loading stages, including on the tight turn at the bridge.
export const wildersTracks=[
  path([142,295.4],[169,291.7],[194,291.2],[222,286.1],[244,281.6],[274,270.2],
    [296,262.5],[310,264.9],[313.4,286.7],[317.2,309.5],[323.7,337.5],[346,334.7]),
  path([166,290.8],[168.86,273.5],[179.91,269.7],[185.84,252.91],[183.2,228.63],
    [176.92,214.4],[168.34,179],[170.16,166.4],[176.73,174.8]),
  path([195,292.45],[208.2,300.55],[210.4,311.92],[213.47,333.04],[215.67,358.18]),
  path([258.61,273.5],[241.31,272],[233.74,288.81],[242.94,310.76],[247.73,340.43]),
  path([222.76,286.3],[231.26,277.4],[233.93,259.43],[252.19,213.72],[274.62,180.07],[274.2,165.48]),
  path([298.31,263.1],[302.43,247.31],[296.1,224.39],[300.45,204.81],[316.26,193.3],[343.91,190.24]),
  path([292.3,247.8],[310.35,237.1],[316.43,232.83],[346.32,232.96],[359.81,237.74],
    [377.54,227.87],[426.37,216.27],[465.33,208.03],[536.83,214.07],[563.23,209.76],[578.7,184.04]),
  path([376.36,220.66],[379.82,242.12],[385.72,286.61],[389.24,322.65],[364.51,330.49]),
  path([449.38,209.05],[465.29,213.38],[473.29,229.38],[480.58,287.62],[484.39,309.92]),
]

export const kettle=face(204.574,311.821,209.981,317.94)
export const wildersFires=[
  {start:kettle.pos(0,.944,0),size:.347,power:1.524,phase:.633,length:8.331,height:4.617,heading:-.286},
  {start:sailmaker.face.pos(2.633,15.106,-sailmaker.depth*.5),size:.164,power:.583,phase:.112,length:13.12,height:5.72,heading:-.329},
]

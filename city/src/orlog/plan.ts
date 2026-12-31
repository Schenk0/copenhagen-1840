import {north,tender,wharves} from '../trangraven/canal'
import type {District,Site} from '../district'
import type {P} from '../geometry'
import {aisleWalk,bridgeRoad,holmViews,limits,onBoards,yardWalk} from '../holmplads/site'
import {schoolWalls,shopViews,workshopRoof} from '../holmplads/workrooms'
import {look} from '../gates/site'
import {bedLimits,courtLimits,courtPaths,courtViews,crossing,underGallery,wings} from '../kuglegaard/site'
import {rectangle,type House} from '../holmen/yard/plan'
import {timberQuay} from './berths'
import {brow,height,ship,shipCamera,shipLevel,shipLimit} from './gangway'
import {blocked,deck,flight,footprint,level,limit} from './ascent'
import {arch,arsenal,behindBrow,brad,bridgeMouth,cradles,crane,frigate,high,keel,launches,
  masts,mastSlots,mat,nyholm,parade,passages,quay,ribs,s,school,small,smallHalf,stacks,stocks} from './site'

function yard(name:string,[x,z]:P,houses:House[],extra:P[][]=[],omit:string[]=[]):Site{
  return {name,x,z,omit,footprints:[...houses.map(h=>h.p),...extra]}
}
const mastRoom=masts[0].f
const launch=launches[2]
const boat=launch.f
const u=launch.w*1.5/passages[2]
const bridge:P=[1392.45,-257.29]
const end:P=[1403.99,-286.85]
const quayRoad=[end,s(656,654),s(655,585),s(815,585),s(1143,585),s(1392,585),s(1636,585),s(1782,585)]
const last:P=[1600.16,-758.79]
const way:P[]=[last,[1614.02,-801.67],[1612,-818],[1608,-832],[1615,-856],[1630,-890],[1644,-920],[1658,-938],
  [1671,-991],[1680,-1054],[1719,-1062],[1725,-1102],[1725,-1164],[1691,-1183],[1650,-1185],brad.point(11,-9)]
const tower=[brad.point(11,-9),crane.point(-10,-1),crane.point(-4,-1),crane.point(9,-1),brad.point(60,-4),
  ...behindBrow,brad.point(101,-4),brad.point(121,-4),brad.point(142,-29)]
const cutter=frigate.point(26,13.7)

export const orlog:District={
  flight,
  level:(p,y)=>level(p,y)??shipLevel(p,y)??tender.level(p),
  limit:(p,y,d)=>limit(p,y,d)??shipLimit(p,y,d)??tender.limit(p,y,d),
  blocked:(p,y)=>blocked(p,y)??shipCamera(p,y)??workshopRoof(p,y)??(y>2.66&&onBoards(p)||y>3.1&&underGallery(p)?true:undefined),
  sites:[
    yard('Christiansholm',quay(93,84),[mat],[rectangle(small,-smallHalf,smallHalf,-smallHalf,smallHalf),...schoolWalls,...limits],['Holmen']),
    yard('Arsenalet',arch,[...arsenal,...wings],courtLimits),
    yard('Kuglegaarden',parade(0,34),[],bedLimits),
    yard('Frederiksholm',s(1193,760),stacks.filter(h=>h!==school),mastSlots),
    yard('Kanonchalupskurene',s(1450,1253),[],cradles),
    yard('Ankerøen',school.p[0],[school]),
    yard('Nyholm',[1690,-996],nyholm,[rectangle(ribs,2,43,-7.773,7.773),rectangle(frigate,2,42,-7.764,7.764),stocks.bounds]),
    yard('Bradbænken',[1656,-1217],high),
    yard('Store Mastekran',[crane.x,crane.z],[],footprint)
  ],
  visits:[
    ...wharves,
    ...holmViews,
    ...shopViews,
    ...courtViews,
    look('Søndre Takkelagehuus',s(824,585),s(957,604),5.752,
      'Coils of heavy line lie on raised racks. Follow the loading doors past the gun carriage and block makers to the beer stall under the gallery between the two rigging stores.'),
    look('Ankerøen',[1460,-655],s(1493,603),5.183,
      'The fleet’s anchors lie along the east quay. Look for a rigging lesson behind the school. A naval apprentice remembered learning with frigate models. The outdoor lesson and lifting crew are imagined.'),
    look('Kanonchalupskurene',boat.point(u,16),boat.point(u,-6),3.181,
      'The Navy built shelters for the rowing gunboats developed after the loss of the fleet in 1807. Take the empty way between the boats to the timber basin.'),
    look('Nyholm',way[2],[1633,-877],3.614,
      'Over Nyholms Bro the stacks of long oak and pine begin. Walk up the harbour side of the sheds to reach the shipbuilders.'),
    look('Egetræ fra Libau',way[5],timberQuay.point(41.55,3.71),1.534,
      'Today’s Adresseavisen lists a galliot from Libau with oak timber for Nyholm among yesterday’s arrivals. The landing place and the work of unloading are imagined.'),
    look('Værftspladsen',[1665,-1044],ribs.point(22,0),4.392,
      'In 1844 the young labourer Sophus Rasmussen helped raise frames and step masts here. A big lift could bring more than a hundred men to the crane. The open frame illustrates their work.'),
    look('Kutteren Neptun',cutter,frigate.point(22,0),3.207,
      'In twelve days the Crown Prince’s cutter will slide into the harbour. Her six little guns will sit on the rails. Look for the unbroken dark sides. Her size and position here are estimates.'),
    look('Beddingerne',[1716,-1131],keel.point(25,0),6.854,
      'Just last week the papers reported that men at Holmen feared losing their jobs. A new frigate was promised. The large covered hull illustrates shipbuilding on these ways.'),
    look('Store Mastekran',brad.point(1,-5.22),crane.point(0,5.742),10.379,
      'Walk through the side door and take the timber stairs up to the open deck. The walls shelter an independent wooden structure that carries the load of the crane.'),
    look('Over Flaadens Leie',crane.point(-3.651,3.717),crane.point(-53.473,21.132),10.137,
      'Look down from the mast crane towards the naval anchorage. The open stair and access to this deck are interpretations. The crane head was lashed with rope.',deck),
    look('Orlogsskibene ved Nyholm',[1615,-1083],[1560,-1077.74],12.522,
      'Follow the gunports along the hull. The ships lie at different stages of fitting out. Eckersberg’s views of the navy inform their colours and rigging. The individual vessels and their berths are conjectural.'),
    look('Landgangen',brow.point(-2.436,-.727),ship.point(43,-4),4.576,
      'Take the gangway aboard. The ship of the line Christian VIII was launched on 22 May. The berth, the work in progress and the invitation to walk the deck are imagined.'),
    look('Christian VIII',ship.point(49,2.619),ship.point(19,0),height+3.33,
      'The ship is alongside for fitting out. Look towards the open harbour, or turn towards the ropes of the great crane above the mainmast.',height),
    look('Hovedvagten',brad.point(82.782,-3.124),brad.point(102,-16),5.428,
      'The large crown over the guardhouse tells an arriving ship whose harbour this is. Continue past the sentry to look back from the northern tip of the yard.')
  ],
  passages:[
    [north,...yardWalk],aisleWalk,
    [...bridgeRoad,arch,crossing],...courtPaths,
    [[1332.2,-189.88],parade(0,-8),parade(80,-7),parade(81,8),bridge,end],
    quayRoad,
    [s(817,585),mastRoom.point(masts[0].w*3.5/8,5),mastRoom.point(masts[0].w*3.5/8,-34),s(945,710),s(1244,699),s(1631,684),s(1804,695),last],
    // Turn onto the bridge axis before the first post of the railing.
    [s(1530,585),bridgeMouth,[1519.8,-645.92],[1487.03,-659.69],[1460,-655]],
    [s(1192,585),s(1205,771),s(1214,1117),boat.point(u,16),boat.point(u,-launch.depth-1.42)],
    way,[way[11],cutter],tower
  ]
}

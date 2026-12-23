import {barrow} from '../carts'
import {marketCart} from '../farm'
import {along} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {dress} from '../models'
import {stand} from '../placement'
import {onDuty} from '../holmen/yard/exterior'
import {north,quay as g} from './fronts'
import {billets} from './landing'
import type {YardWork} from '../wing'
import {office} from '../holmen/yard/houses'
import {anne32,both,court32,side35,store32,wall32,wing32} from './mouth'
import {enclosure,tally} from './merchant'
import {warehouse} from './pakhus'
import {buildHouse} from './street'
import {yardWalls} from './yardPlan'

export function quayside(work:YardWork){
  const red=0xad7056
  enclosure(work,wall32.flatMap(yardWalls))
  buildHouse(work,wing32,{floors:3,bays:5,eave:10.327,rise:3.333,paint:red,roof:0x9d503b,
    family:'red',door:1,join:0x493a2d,sash:0xe9dabc,stacks:[.386,.7]})
  buildHouse(work,court32,{floors:3,bays:6,eave:10.417,rise:3.466,paint:red,roof:0x8e4a31,
    family:'red',join:0x463222,sash:0xd9ccb1,stacks:[.268,.818],
    coach:{x:7.381,w:2.965,spring:2.856,rise:.779}})
  office(work,anne32,{bays:5,eave:7.76,rise:3.418,paint:0xc38f44,door:2,backdoor:1,wood:true})
  office(work,side35,{bays:3,eave:8.331,rise:3.211,paint:0xcb9b57,door:1})
  warehouse(work,store32)
  warehouse(work,both)
  deliveries(work)
}

function deliveries(work:YardWork){
  const turn=Math.atan2(north.dz,north.dx)
  const set=stand(north),put=dress(north)
  const cloth=new MarketCloth()
  // Keep the carts clear of the two consecutive carriageways. The
  // clerk can see the door and the ship from the little table by the quay.
  barrow(g(308.997,32.207),turn-1.534,'cloth')
  set('basket',309.785,27.168)
  set('case',310.162,26.438,.107)
  put('bolts',310.217,.354,26.454,.168)
  onDuty(g(309.524,26.648),g(310.131,26.417),3,'stoop')
  onDuty(g(308.6,26.637),g(309.438,26.819),4,'watch')
  set('deals',294.871,33.453,-.018)
  set('roundwood',295.712,31.814,.111)
  barrow(g(314.712,48.621),turn+2.863,'empty')
  set('hawser',314.578,53.647,.035)
  set('chest',313.627,53.314,.389,1.147)
  set('case',309.544,54.013,.023)
  set('cask',309.2,53.177,.522,1.061)
  set('cask',308.423,53.681,.922,.931)
  set('cask',308.443,54.504,.417,1.082)
  set('cask',307.682,53.608,.212,.893)
  set('sack',310.34,54.044,.265)
  onDuty(g(310.124,53.177),g(309.771,53.981),3,'stoop')
  onDuty(g(311.106,53.272),g(310.124,53.177),2,'talk')
  billets(work,north,295.261,47.077,7,17,cloth)

  set('case',305.157,1.751,.128)
  put('case',305.173,.347,1.738,-.017)
  put('bundle',305.201,.694,1.774,.053,.972)
  set('cask',306.039,2.081,.451,1.187)
  set('sack',306.471,1.113,.387)
  onDuty(g(305.301,2.573),g(305.113,1.771),3,'browse')
  barrow(g(313.275,2.161),turn+.027,'cargo')
  onDuty(g(314.436,3.575),g(313.462,3.442),5,'talk')
  onDuty(g(313.418,3.351),g(314.431,3.581),10,'watch')
  set('hawser',318.871,1.355,.016)
  billets(work,north,327.617,1.622,8,15,cloth)
  billets(work,north,330.49,1.586,6,12)
  set('lumber',336.348,1.917,.044)
  put('saw',335.729,.967,1.846,.676)
  onDuty(g(337.874,2.764),g(337.372,2.036),3,'browse')
  set('cask',350.842,10.384,.119)
  put('flagon',350.842,.872,10.402,.625)
  onDuty(g(351.505,10.339),g(350.274,10.845),5,'talk')
  onDuty(g(350.371,10.962),g(351.48,10.237),4,'watch')
  onDuty(g(342.18,10.244),g(343.254,10.387),10,'talk')
  onDuty(g(343.178,10.458),g(342.18,10.244),19,'watch')
  set('nested',354.213,1.787,.137)
  set('hawser',355.531,1.934,-.246)
  set('sack',356.591,1.315,.338)
  barrow(g(358.677,12.748),turn-1.586,'food')

  tally(along(g(365.04,2.511),g(364.224,2.44)))
  set('cask',367.094,1.44,.736)
  set('cask',367.127,2.371,.615,1.129)
  set('cask',368.037,1.796,.572)
  set('case',369.122,1.824,-.123)
  put('case',369.166,.35,1.781,.017)
  set('sack',370.344,1.825,-.112,1.176)
  onDuty(g(369.165,2.52),g(369.114,1.894),3,'stoop')
  set('deals',375.947,1.771,.061)
  put('hawser',375.322,.751,1.755,.191)
  set('cask',373.548,10.754,.937,1.219)
  set('cask',374.183,11.594,.349)
  set('cask',372.627,11.059,.827,1.114)
  onDuty(g(374.871,10.065),g(376.214,10.326),3,'watch')
  onDuty(g(377.61,10.384),g(374.871,10.065),2,'talk')
  set('case',378.985,10.532,.196)
  set('case',379.122,11.024,.129)
  put('case',379.011,.353,10.81,1.619)
  barrow(g(383.367,1.857),turn+.082,'cargo')
  set('hawser',388.838,1.741,.223)
  set('sack',389.786,2.018,.441)
  set('chest',390.169,1.378,.172)
  set('cask',391.278,1.461,.225,1.123)
  set('cask',392.091,1.148,.069,.936)
  onDuty(g(391.779,2.873),g(390.707,2.604),4,'talk')
  onDuty(g(390.598,2.635),g(391.751,2.874),2,'wait')
  marketCart(g(395.196,10.683),turn-.044,1,'tubs')
  onDuty(g(398.853,9.552),g(398.371,10.532),3,'tend')
  set('deals',401.293,15.731,1.662)
  set('lumber',402.784,16.638,1.568)
  cloth.mesh(work.body.group)
}

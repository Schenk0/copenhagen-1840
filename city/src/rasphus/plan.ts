import {school,schoolPaths,schoolVisits,schoolCeiling,schoolLevel} from './school/site'
import type {District} from '../district'
import {look} from '../gates/site'
import {depth,path,prisonPlan,pt,width} from './site'
import {oven} from './berths'

const middle=pt(width*.5,depth*.5)
export const rasphus:District={
  blocked:schoolCeiling,level:schoolLevel,
  sites:[
    school,
    {name:'Tugt-, Rasp- og Forbedringshuset',x:middle[0],z:middle[1],
      omit:['Christianshavns Kvarter:183'],footprints:prisonPlan},
  ],
  visits:[
    look('Børnehuus Torv',pt(-18.472,56.757),pt(-.479,30.859),5.113,
      'In June 1817 prisoners rose against the conditions here and set fire to the wing facing the square. A drawing from around 1840 still shows a broken wall by the canal.'),
    look('Overgaden oven Vandet',pt(10.543,71.941),pt(36.211,63.472),5.819,
      'The prison still operates behind these walls. In the rasp house, prisoners file dyewood to make pigment. The dust stains their skin and damages their lungs.'),
    ...schoolVisits,
    look('Christianshavns Canal',[794.345,523.954],oven.point(66,-12),-1.6,
      'Look south from the bridge towards Langebrogade. Skiffs and timber lighters could pass under the fixed spans. The boats and their loads are imagined. Follow the left bank to find master joiner Ihle at the corner of Sophiegaden.'),
  ],
  passages:[
    ...schoolPaths,
    path([-27.116,-6.638],[-26.548,51.271],[-18.472,56.757],[-19.428,66.052],[-3.724,68.145],[10.543,71.941],[34.582,66.317],[82.214,65.978],[122.347,66.147]),
    path([122.347,66.147],[122.182,26.914],[122.673,-6.265],[32.122,-6.156],[-27.116,-6.638]),
  ],
}

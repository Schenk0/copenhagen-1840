import type {District} from '../district'
import {look} from '../gates/site'
import {pt as r} from '../ridebane/site'
import {pt,route} from '../toejhus/site'
import {courtRoute,gunsites,hoistFeet,ring,scenery,workbenches,yardCoach,yardCentre} from './site'

export const exercits:District={
  sites:[
    {name:'Exercits ved Provianthuset',x:yardCentre[0],z:yardCentre[1],omit:[],footprints:[]},
    {name:'Søbatteriet',x:pt(-47,135)[0],z:pt(-47,135)[1],omit:[],footprints:[...gunsites,...hoistFeet]},
    {name:'Hjulmagernes Gaard',x:pt(-110,34)[0],z:pt(-110,34)[1],omit:[],footprints:workbenches},
    {name:'Den Kongelige Stald-Etat',x:ring[0],z:ring[1],omit:[],footprints:[...yardCoach,...scenery]}
  ],
  visits:[
    look('Exercits ved Provianthuset',pt(68.352,155.121),pt(54.64,148.187),1.387,
      'Follow the drummer round the open yard. The men take a shorter step on the inside of the turn and halt together for inspection. The drill is an imagined use of the open ground by the arsenal.'),
    look('Søbatteriet',pt(-49.088,128.435),pt(-44.037,137.294),2.472,
      'Sterm calls this ground the Sea Battery. The name recalls earlier tests of cannon here. These pieces are laid out for the armourers. The lifting frame is a reconstruction.'),
    look('Hjulmagernes Gaard',pt(-104.671,29.232),pt(-110.587,33.753),1.351,
      'A broken wheel can keep an entire wagon in the yard. The wood, iron tyres and repairs here suggest the work hidden behind the arsenal walls.'),
    look('Longen',r(-17.374,140.783),r(-28.26,133.18),1.442,
      'At the palace end of the riding ground a groom takes a horse round on a long line. The exercise and the company watching are imagined.'),
    look('Gallakareten',r(31.947,122.97),r(27.434,131.899),1.616,
      'Look for the leather straps suspending the body from curved springs. This older style of court coach takes its decoration from Queen Dowager Juliane Marie’s carriage of 1778.'),
    look('Hoftheatrets Kulisser',r(39.028,174.113),r(48.464,171.765),2.023,
      'The court theatre lay above the stables. The painted scenery being touched up below is an invention. Compare the illusion of depth on the flats with the converging arches along the court.'),
    look('Baaden ved Provianthuset',pt(53.671,176.986),pt(44.634,169.473),1.868,
      'Work on the underside of a small boat opens a view back over the courtyard. Look for the overlapped planks and the loose oars on the shore. The repair is a reconstruction.')
  ],
  passages:[
    route([61.237,103.12],[61.322,124.219],[68.352,155.121],[52.943,160.824],[33.012,158.343],[29.682,132.327],[37.632,125.273],[61.322,124.219]),
    route([52.943,160.824],[54.946,168.432],[53.671,176.986],[34.791,173.66],[31.638,164.474],[33.012,158.343]),
    route([-10.683,109.261],[-10.819,133.619],[-20.434,141.947],[-25.345,131.387],[-49.088,128.435],
      [-79.15,128.894],[-89.926,113.451],[-97.706,109.411],[-102.496,112.445]),
    route([-109.032,12.623],[-108.116,22.298],[-104.671,29.232],[-95.243,45.643],[-111.832,62.749]),
    courtRoute([0,111.843],[0,132.641],[-17.374,140.783],[-40.314,141.195],[-43.134,164.886]),
    courtRoute([0,132.641],[14.342,125.993],[31.947,122.97],[37.843,127.624],[39.96,151.47],[39.028,174.113],[39.845,198.881])
  ]
}

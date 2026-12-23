import {promenade} from '../company'
import {resident} from '../crowd'
import type {P} from '../geometry'
import {shaft,stand,timberTop} from './landings'
import {path,pt} from './site'

function face(p:P,at:P,costume:number,action:'talk'|'watch'|'stoop'|'wait'='talk'){
  const a=pt(...p),q=pt(...at)
  resident(a,Math.atan2(q[0]-a[0],q[1]-a[1]),costume,action)
}

export function parish(){
  const place=shaft.point(-3.048,.052),eye=shaft.point(-3.866,.008)
  resident(place,Math.atan2(eye[0]-place[0],eye[1]-place[1]),23,'watch',timberTop+stand)

  face([-28.193,-2.613],[-28.812,-3.865],23)
  face([-28.812,-3.865],[-28.193,-2.613],10)
  face([-27.271,3.511],[-27.32,4.91],8,'stoop')
  face([2.848,-30.118],[4.148,-30.487],11)
  face([4.148,-30.487],[2.848,-30.118],2)
  face([48.593,1.836],[49.773,3.378],7,'wait')
  face([49.571,1.736],[50.111,3.786],19,'watch')

  // Through the west entrance to the north walk. Return along
  // Dronningensgade in the long morning shadow of the frontages.
  promenade(path(
    [-45.387,-6.811],[-41.024,-1.527],[-37.021,-.492],[-33.603,-.114],[-31.16,1.081],
    [-30.41,4.116],[-30.101,12.524],[-29.436,20.407],[-28.311,24.359],[-24.682,25.476],
    [-13.154,25.96],[-3.436,26.148],[-1.643,26.205],[-.377,26.815],[-.086,28.723],[.013,31.921],
    [-2.722,34.587],[-16.557,35.224],[-32.741,35.272],[-41.366,32.863],[-45.287,23.882],
    [-46.109,6.383],[-46.722,-8.163],[-46.217,-10.141]
  ),124,[{at:4.29,clothes:[2]},{at:19.756,clothes:[5]},{at:37.41,clothes:[7]},{at:91.5,clothes:[4]}])

  // Families visiting the quieter eastern fields.
  promenade(path(
    [37.34,1.162],[40.483,.34],[51.166,.152],[63.37,.166],[73.82,.149],[76.39,1.183],
    [76.869,7.931],[76.902,15.137],[74.443,17.886],[68.158,18.126],[55.288,18.482],
    [46.557,18.889],[39.311,18.208],[37.431,16.449],[36.868,9.858],[36.873,3.961]
  ),114,[{at:14.913,clothes:[5,10],pause:[37.757,5.485]},{at:59.821,clothes:[11]}])

  // Passers-by on Sankt Annægade and around the southern corner.
  promenade(path(
    [-42.219,-110.686],[-40.164,-96.665],[-39.724,-77.11],[-40.55,-63.481],
    [-39.611,-50.11],[-39.443,-40.823],[-36.907,-37.819],[-28.284,-36.694],
    [-13.143,-36.326],[1.846,-36.24],[16.642,-37.274],[21.221,-40.163],
    [18.084,-43.154],[3.451,-43.192],[-13.286,-43.634],[-29.876,-43.112],
    [-41.564,-44.355],[-45.538,-55.131],[-45.063,-72.182],[-45.377,-91.667],
    [-45.059,-107.683]
  ),222,[
    {at:11.581,clothes:[10,19]},{at:46.317,clothes:[4]},{at:64.319,clothes:[7]},
    {at:89.328,clothes:[3]},{at:127.433,clothes:[5,2]},{at:171.923,clothes:[11]},
    {at:217.516,clothes:[6]},{at:241.403,clothes:[8,2]},
  ])
}

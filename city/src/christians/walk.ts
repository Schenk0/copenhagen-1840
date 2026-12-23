import {resident} from '../crowd'
import {promenade} from '../company'
import type {P} from '../geometry'
import {dais,floor,pt,route} from './site'

function face([x,z]:P,[u,v]:P){return Math.atan2(u-x,v-z)}
export function churchgoers(){
  const sexton=pt(-5.472,-5.24),visitor=pt(-4.174,-4.794)
  resident(sexton,face(sexton,visitor)+.287,23,'watch',floor+dais.height)
  resident(visitor,face(visitor,sexton)-.103,10,'talk',floor+dais.height)

  const keeper=pt(6.833,40.641),neighbour=pt(5.537,40.289)
  resident(keeper,face(keeper,neighbour)+.226,2,'talk')
  resident(neighbour,face(neighbour,keeper)-.227,8,'watch')
  const mourner=pt(58.074,-8.139)
  resident(mourner,face(mourner,pt(55.8,-9.21))-.036,10,'wait')
  const teacher=pt(48.45,39.363),scholar=pt(49.821,38.916)
  resident(teacher,face(teacher,scholar)+.127,2,'watch')
  resident(scholar,face(scholar,teacher)-.176,24,'talk')
  const pupil=pt(71.37,36.911),porter=pt(70.678,36.231)
  resident(pupil,face(pupil,porter)+.087,19,'greet')
  resident(porter,face(porter,pupil)-.044,3,'talk')

  promenade(route(
    [-3.34,115.998],[-3.849,105.419],[-3.754,94.161],[-3.443,82.312],[-4.159,69.483],[-3.181,57.154],
    [-1.193,50.273],[-.377,46.703],[-.529,40.166],[-.671,32.175],[-1.384,28.187],[-1.021,25.79],
    [.181,25.29],[1.128,26.674],[.988,31.257],[1.311,40.695],[1.131,46.631],[1.821,50.304],
    [3.651,55.926],[3.954,61.217],[4.339,74.619],[4.21,96.861],[4.175,111.739],[3.173,120.525],
    [.245,123.418],[-2.799,122.392],
  ),172,[
    {at:11.241,clothes:[3]},
    {at:39.503,clothes:[5]},
    {at:76.214,clothes:[9],pause:[94.336,6.17]},
    {at:101.842,clothes:[2]},
    {at:132.765,clothes:[8]},
    {at:169.237,clothes:[4]},
    {at:192.591,clothes:[11]},
  ])

  promenade(route(
    [72.896,62.052],[72.528,52.019],[73.146,44.218],[73.288,35.193],[73.054,17.245],
    [72.966,6.287],[72.337,-5.921],[72.219,-13.483],[72.952,-17.461],[75.021,-18.799],
    [77.033,-17.816],[77.99,-14.392],[78.29,-4.129],[77.738,9.117],[77.952,22.422],
    [77.719,37.125],[77.868,54.998],[77.125,65.409],[75.451,67.223],[73.644,66.483],
  ),150,[
    {at:5.223,clothes:[9]},
    {at:38.332,clothes:[5,10]},
    {at:76.947,clothes:[3]},
    {at:114.911,clothes:[2]},
    {at:141.013,clothes:[19]},
  ])

  promenade(route(
    [42.211,54.127],[50.551,54.119],[52.042,55.271],[52.105,60.172],[52.122,64.16],
    [50.632,65.271],[42.083,65.398],[40.759,64.307],[40.716,58.727],[40.858,55.617],
  ),49,[{at:9.236,clothes:[10],pause:[21.22,5.08]}])

  // One of the porters cuts from the street through the warehouse
  // and returns under the green gate of the house.
  promenade(route(
    [4.946,61.217],[6.346,60.029],[8.752,59.789],[12.443,59.868],[14.749,60.272],
    [15.752,62.334],[15.81,65.619],[15.352,68.308],[16.881,69.772],[19.741,69.811],
    [22.482,69.817],[25.193,70.537],[25.842,72.359],[25.13,74.446],[23.224,75.702],
    [20.416,76.117],[17.654,76.222],[11.711,76.277],[8.028,76.318],[5.06,75.761],
    [3.69,73.64],[3.307,69.728],[3.459,65.584],
  ),63,[{at:4.381,clothes:[3],pause:[7.69,6.42]},{at:37.228,clothes:[4]}])

  promenade(route(
    [37.217,-.824],[37.231,5.886],[38.133,10.629],[42.371,12.371],[50.193,12.229],
    [56.351,11.774],[58.999,9.771],[58.823,5.013],[58.279,-.061],[56.171,-1.255],
    [48.754,-1.771],[41.986,-1.841],[38.152,-1.631],
  ),72,[{at:4.381,clothes:[2],pause:[32.41,7.144]}])
}

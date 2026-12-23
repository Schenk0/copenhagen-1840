import {promenade} from '../company'
import {resident} from '../crowd'
import type {P} from '../geometry'
import {pt,route,stage} from './site'

const bridges=route(
  [31.772,-45.772],[32.292,-42.517],[32.222,-36.741],[31.613,-29.686],[31.37,-21.719],
  [31.976,-11.214],[32.17,-2.631],[31.625,1.375],[31.97,4.627],[33.722,5.62],
  [35.824,4.691],[35.173,1.178],[34.869,-2.094],[35.764,-10.841],[36.636,-17.213],
  [36.574,-24.619],[35.671,-32.166],[35.228,-38.183],[34.871,-42.24],[34.371,-46.017],
  [33.613,-49.783],[31.804,-50.483],[30.621,-48.691],
)
const square=route(
  [-20.722,5.124],[-15.72,6.408],[-11.845,9.418],[-3.296,10.718],[5.917,10.989],
  [13.71,9.44],[20.513,6.61],[24.977,5.641],[28.116,7.912],[28.524,10.976],
  [25.352,13.421],[16.117,14.028],[8.415,14.36],[.134,14.452],[-10.133,13.618],
  [-21.319,12.407],[-28.764,10.421],[-32.547,8.231],[-33.146,5.123],[-31.82,3.239],
  [-27.319,4.134],
)

export function morning(){
  const direction=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
  // Witnesses cluster just beyond the arch in Rørbye's view.
  const mother=pt(29.433,-45.461),boy=pt(30.168,-44.782)
  resident(mother,direction(mother,boy)-.16,9,'talk')
  resident(boy,direction(boy,pt(34.802,-42.826)),19,'greet')
  const writer=pt(38.769,-25.614),clerk=pt(38.133,-26.637)
  resident(writer,direction(writer,clerk)+.15,2,'watch')
  resident(clerk,direction(clerk,writer)+.24,5,'talk')
  const client=pt(-7.329,2.799),advocate=pt(-8.631,3.053)
  resident(client,direction(client,advocate)-.19,10,'talk',stage.rise)
  resident(advocate,direction(advocate,client)+.471,2,'wait',stage.rise)
  const woman=pt(17.338,3.575)
  resident(woman,direction(woman,pt(19.516,1.731)),8,'watch')
  promenade(bridges,102,[
    {at:103.63,clothes:[2]},
    {at:15.423,clothes:[4]},
    {at:36.859,clothes:[3]},
    {at:54.661,clothes:[5,10],pause:[76.513,5.117]},
    {at:78.147,clothes:[7]},
    {at:94.598,clothes:[11]},
  ])
  promenade(square,118,[
    {at:4.664,clothes:[5]},
    {at:22.732,clothes:[8]},
    {at:48.341,clothes:[9,7],pause:[58.69,5.27]},
    {at:65.631,clothes:[3]},
    {at:85.272,clothes:[2]},
    {at:107.58,clothes:[10]},
    {at:122.913,clothes:[4]},
  ])
}

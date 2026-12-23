import {promenade} from '../company'
import {resident} from '../crowd'
import type {P} from '../geometry'
import {pt,route,stage} from './site'
import {centre} from './well'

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

const well=route(
  [-109.228,7.521],[-105.271,4.939],[-101.946,4.26],[-97.771,4.354],[-94.241,6.35],
  [-91.03,9.367],[-90.581,13.914],[-91.478,17.822],[-94.819,21.341],[-99.847,22.435],
  [-103.476,22.219],[-107.832,21.039],[-111.423,17.551],[-111.764,12.328],
)
const hens=route(
  [-120.364,23.135],[-113.62,25.35],[-107.945,28.69],[-100.554,29.469],[-93.229,28.696],
  [-87.77,27.974],[-79.636,26.358],[-76.445,25.035],[-76.519,21.402],[-80.139,19.784],
  [-84.211,20.441],[-86.344,24.393],[-90.251,29.717],[-97.18,30.526],[-105.022,31.049],
  [-111.082,28.93],[-115.184,26.898],[-120.561,25.961],[-124.623,24.781],[-124.126,22.291],
)

const shoppers=route(
  [-132.137,26.714],[-136.009,24.247],[-136.863,18.733],[-135.662,11.427],[-134.449,3.181],
  [-133.656,-4.222],[-132.593,-11.276],[-131.684,-19.057],[-131.512,-26.883],[-130.964,-34.439],
  [-130.656,-38.677],[-129.026,-40.541],[-126.893,-37.452],[-126.826,-32.361],[-126.293,-22.466],
  [-125.761,-13.682],[-127.046,-5.384],[-128.119,2.638],[-128.641,11.128],[-128.577,19.812],
  [-129.431,24.481],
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
  const family=pt(-94.322,8.981),child=pt(-94.946,8.387)
  resident(family,direction(family,centre)-.153,10,'watch')
  resident(child,direction(child,centre)+.137,19,'greet')
  const buyer=pt(-111.356,22.466),trader=pt(-112.238,23.339)
  resident(buyer,direction(buyer,trader)+.429,2,'talk')
  resident(trader,direction(trader,buyer)-.281,6,'watch')
  const carter=pt(-106.851,-3.762),witness=pt(-105.983,-4.372)
  resident(carter,direction(carter,witness),3,'talk')
  resident(witness,direction(witness,carter)+.387,18,'wait')
  const clerk2=pt(-135.214,-12.631),apprentice=pt(-134.831,-13.711)
  resident(clerk2,direction(clerk2,apprentice)+.202,2,'watch')
  resident(apprentice,direction(apprentice,clerk2)-.086,5,'talk')
  const matron=pt(-136.862,.401),son=pt(-136.303,1.064)
  resident(matron,direction(matron,son)-.244,10,'talk')
  resident(son,direction(son,matron)-.162,19,'greet')
  const smith=pt(-137.471,11.337)
  resident(smith,direction(smith,pt(-139.438,12.037)),3,'watch')
  promenade(shoppers,132,[
    {at:3.573,clothes:[11]},
    {at:20.222,clothes:[8,7],pause:[37.011,3.39]},
    {at:37.541,clothes:[9]},
    {at:51.283,clothes:[24]},
    {at:77.545,clothes:[2,5]},
    {at:97.856,clothes:[3]},
    {at:118.333,clothes:[10]},
    {at:133.489,clothes:[7]},
  ])
  promenade(well,54,[
    {at:1.817,clothes:[9]},
    {at:10.331,clothes:[3]},
    {at:21.561,clothes:[5,7],pause:[30.162,4.23]},
    {at:34.692,clothes:[6]},
    {at:49.413,clothes:[11]},
  ])
  promenade(hens,94,[
    {at:7.91,clothes:[8]},
    {at:17.916,clothes:[2,10],pause:[22.638,4.49]},
    {at:31.992,clothes:[5]},
    {at:54.854,clothes:[9]},
    {at:70.759,clothes:[4]},
    {at:84.17,clothes:[6,11]},
    {at:102.231,clothes:[7]},
  ])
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

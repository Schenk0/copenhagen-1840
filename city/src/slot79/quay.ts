import {barrow} from '../carts'
import {promenade} from '../company'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {along,dist} from '../geometry'
import {approachBank} from '../havenPlan'
import {great} from '../holmen/plan'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {stand} from '../placement'
import {stand as trader} from '../produce'
import {bridges} from '../world'

// In Holm's views baskets and small groups sit low against the long
// ramp. Leave a broad gap between them and the traffic to Knippelsbro.
function atTheRamp(){
  const cart=marketCart([249.69,167.84],-2.896,1,'greens').point
  onDuty(cart(.282,-1.333),cart(-.249,-.377),4,'tend')
  onDuty(cart(4.151,1.083),cart(4.117,.21),3,'watch')
  const flowers=trader([244.19,170.43],-2.951)
  flowers.sit(16,true)
  flowers.display('roseTray',-.098,1.104,-.219,1.04,true)
  flowers.display('daisies',.751,.724,.144)
  flowers.display('wicker',-.818,.678,-.099,.943)
  flowers.person(-.688,1.903,7,2.788)
  const greens=trader([241.711,169.493],2.152)
  greens.sit(14)
  greens.display('roots',.013,.938,.314,1.072)
  greens.display('eggs',.752,.64,-.182)
  greens.display('asparagus',-.618,.73,-1.081)
  greens.item('radishes',.826,.117,.274,.913)
  greens.person(.451,2.114,11,3.257)
  barrow([229.634,165.86],.749,'food')
  onDuty([228.432,166.73],[229.87,165.91],3,'stoop')
  // Visitors skirt the stalls between Kancelliet and the ramp, away
  // from the return lane of the carts and the boarding point for riders.
  promenade([
    [199.82,156.524],[211.48,161.617],[224.56,166.332],[229.79,170.561],
    [235.46,171.062],[240.43,172.47],[247.73,173.962],[251.142,175.039],
    [250.02,177.012],[240.763,178.221],[232.88,181.041],[221.17,183.663],
    [212.59,181.293],[200.337,173.651],[192.664,165.881],[193.013,158.741]
  ],112,[
    {at:3.58,clothes:[3]},{at:19.47,clothes:[9,11]},{at:34.78,clothes:[2,19]},
    {at:51.046,clothes:[5]},{at:69.837,clothes:[7]},{at:85.713,clothes:[6,2]},
    {at:106.28,clothes:[4]},{at:120.014,clothes:[8,10]}
  ])
}

// The sailboats tie up alongside this stretch. Stacks stay at the
// bulwark, leaving two lanes behind them for men carrying deals.
function atTheBoats(){
  const f=approachBank,p=f.point,load=stand(f),put=dress(f)
  const yaw=Math.atan2(f.dz,f.dx)
  load('deals',13.841,1.212,-.031,1.118)
  load('lumber',14.39,2.814,.042)
  put('hawser',13.647,.951,2.847,-.233)
  load('roundwood',34.641,1.258,.027)
  // Hansen advertised for freight and passengers here on 10 June.
  // No berth number is given. The waiting family is an interpretation.
  load('chest',31.218,1.698,-1.45,.923)
  put('bundle',31.394,.427,1.686,.026,.851)
  load('wicker',32.012,1.487,.753,1.082)
  load('case',29.712,1.221,.132)
  load('case',29.759,1.668,-.071)
  put('case',29.681,.353,1.461,-.034)
  onDuty(p(28.906,1.903),p(29.672,1.479),4,'stoop')
  onDuty(p(30.716,2.489),p(31.846,2.455),2,'talk')
  onDuty(p(31.959,2.608),p(30.622,2.374),6,'talk')
  onDuty(p(32.757,1.715),p(34.637,-2.845),19,'watch')
  load('deals',34.337,2.852,-.083,1.021)
  load('lumber',50.12,1.388,.016,.927)
  load('cask',51.671,2.685,.881)
  load('cask',50.829,2.827,1.51,.946)
  load('case',49.813,2.783,-.107)
  put('case',49.78,.349,2.739,.025)
  load('roundwood',66.18,1.608,-.046)
  load('lumber',76.388,1.377,.036)
  put('saw',76.119,.934,1.407,.078)
  onDuty(p(75.947,2.63),p(76.119,1.407),4,'stoop')
  barrow(p(44.411,2.348),yaw+.073,'cargo')
  onDuty(p(45.189,.925),p(44.62,2.232),3,'tend')
  const lower=marketCart(p(13.187,10.96),yaw+.158,4,'bundles').point
  onDuty(lower(-.271,-1.38),lower(-.144,-.26),4,'stoop')
  onDuty(lower(4.218,1.023),lower(4.136,.032),5,'watch')
  const upper=marketCart(p(60.761,15.557),yaw-.274,0,'tubs').point
  onDuty(upper(-.252,1.294),upper(.387,2.546),3,'tend')
  onDuty(upper(.387,2.546),upper(-.252,1.294),8,'talk')
  errands([
    p(9.4,6.8),p(12.814,5.263),p(19.45,5.119),p(26.65,5.631),p(33.717,4.9),
    p(41.211,4.796),p(49.173,4.962),p(55.76,4.65),p(63.66,4.489),
    p(73.887,4.149),p(78.71,4.56),p(79.13,7.672),p(72.758,7.218),
    p(60.933,9.066),p(52.542,9.975),p(43.056,8.464),p(30.923,9.662),
    p(23.717,9.39),p(17.612,7.88),p(12.65,8.073)
  ],[3,5,4,8,2,3,4,11,3,5,4,2],1.085,[0,5,10])
}

function atTheChurch(){
  const cart=marketCart([255.145,83.074],-.239,3,'wicker').point
  onDuty(cart(.016,1.368),cart(.872,2.672),4,'tend')
  onDuty(cart(.872,2.672),cart(.016,1.368),7,'talk')
  barrow([272.034,81.036],-1.066,'cloth')
  onDuty([270.912,80.39],[272.034,81.036],5,'browse')
  const p=great.f.point
  onDuty(p(12.753,1.907),p(13.91,2.479),10,'talk')
  onDuty(p(13.91,2.479),p(12.753,1.907),2,'watch')
  onDuty(p(27.231,2.852),p(27.77,1.398),9,'talk')
  onDuty(p(27.77,1.398),p(27.231,2.852),6,'wait')
}

// Keep opposite directions on opposite sides of the timber bridge.
// Keep both pavements free through the curve past the church gates.
function acrossHolmensBro(){
  const [x,z,u,v]=bridges[1],b=along([x,z],[u,v]).point,l=dist([x,z],[u,v])
  const gate=great.f.point
  promenade([
    b(0,-2.324),b(l*.5,-2.324),b(l,-2.324),[248.32,75.59],[258.17,74.18],
    [270.53,72.292],[279.45,70.89],[290.57,66.251],gate(2.03,5.213),
    gate(13.3,5.12),gate(20.699,4.02),gate(24.39,5.942),gate(21.508,8.874),
    gate(9.48,9.401),[292.52,57.51],[279.6,63.279],[265.44,67.37],
    [253.71,69.156],[244.27,70.349],b(l,2.427),b(l*.5,2.427),b(0,2.427),
    [218.31,102.858],[215.791,111.963],[218.61,119.791],[225.03,129.466],
    [234.881,138.211],[243.34,144.012],[251.313,146.189],[256.33,144.63],
    [257.42,139.695],[254.19,134.84],[243.841,131.045],[230.19,119.727],
    [223.854,109.431],[224.12,102.915]
  ],305,[
    {at:3.34,clothes:[2,6]},{at:19.1,clothes:[3]},{at:36.4,clothes:[11,19]},
    {at:54.76,clothes:[4]},{at:71.34,clothes:[5,9]},{at:94.11,clothes:[7]},
    {at:112.74,clothes:[8,10]},{at:129.76,clothes:[2]},{at:152.77,clothes:[3,4]},
    {at:172.419,clothes:[5]},{at:189.9,clothes:[9,11]},{at:207.17,clothes:[2]},
    {at:222.62,clothes:[3,10]},{at:241.971,clothes:[7]},{at:255.43,clothes:[5,6]},
    {at:271.22,clothes:[19,8]},{at:287.127,clothes:[2,11]},{at:303.12,clothes:[4]},
    {at:322.58,clothes:[8,9]},{at:339.12,clothes:[3]}
  ])
}

export function exchangeQuay(){
  atTheRamp()
  atTheBoats()
  atTheChurch()
  acrossHolmensBro()
}

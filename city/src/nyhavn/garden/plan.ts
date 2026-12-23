import type {District} from '../../district'
import {inside,type P} from '../../geometry'
import {house,stop} from '../../holmen/yard/plan'
import {north,quay} from '../fronts'
import {trunks,yardWalls} from '../yardPlan'

// Walk east along Nyhavn, then into plot Øster 272. Depth is measured
// from the opposite quay and increases towards the ropewalk.
export const at=(u:number,d:number)=>quay(u,-d)
export function local([x,z]:P):P{
  x-=north.x
  z-=north.z
  return [x*north.dx+z*north.dz,z*north.dx-x*north.dz]
}

// Before the 1843 extension. Allow room for the mint's approach road
// and the alley between the two navy storehouses to the south.
export const ground=[
  at(20.221,45.41),at(111.383,45.41),at(111.323,88.194),at(214.818,88.233),
  at(218.905,95.824),at(219.421,109.245),at(227.224,109.418),at(227.679,146.112),
  at(227.502,162.347),at(133.262,161.766),at(96.828,131.711),at(69.213,158.871),
  at(11.411,102.585),at(20.221,102.585)
]
export const botanicalPlot=(p:P)=>p[0]>527&&p[0]<841&&p[1]>-415&&p[1]<-86&&inside(p,ground)

export const orangery=house(at(34.062,45.439),at(96.353,45.439),9.798)
export const lodge=house(at(105.626,45.503),at(111.429,45.503),5.341)
export const museum=house(at(111.342,62.552),at(111.342,74.242),7.262)
// The tropical house existed by 1803 and a low three-part range opened
// in 1838. The palm and orchid houses belong to the following decade.
export const stove=house(at(94.44,127.313),at(104.219,108.028),9.506)
export const cuttings=house(at(64.583,87.177),at(46.443,87.177),5.782)
export const basin=at(69.35,100.673)
export const gate=101.012
export const rail=house(at(20.544,45.482),at(34.063,45.482),.546)
export const piers=[house(at(96.354,45.482),at(gate-1.773,45.482),.546),
  house(at(gate+1.773,45.482),at(105.624,45.482),.546)]

export const walls=[
  ...yardWalls([at(111.315,56.21),at(111.315,62.552)]),
  ...yardWalls([at(111.315,74.242),...ground.slice(2,5)]),
  ...yardWalls([at(227.431,146.271),...ground.slice(8,13)])
]
export const laburnum=at(100.812,67.511),lilac=at(42.721,64.003)
export const botanicalTrees=[
  [31.235,68.932,.974,1.972],[31.901,77.518,1.258,1.481],[39.846,73.967,1.341,1.677],
  [48.523,68.891,.657,.726],[56.273,64.685,.851,.979],[77.263,71.911,.95,1.034],
  [83.599,64.355,.829,.931],[90.558,70.612,.964,1.111],[91.243,77.271,.612,.612],
  [29.632,93.562,1.262,1.745],[36.184,99.062,1.343,1.928],[46.144,95.38,.872,1.025],
  [52.862,102.645,.874,.941],[47.763,115.952,1.228,1.521],[39.334,109.315,.916,1.118],
  [39.911,117.651,.736,1.224],[56.856,111.639,.826,.931],[61.69,130.023,1.094,1.473],
  [75.788,114.356,.732,.826],[83.573,99.522,.961,1.371],[91.183,94.678,.816,.883],
  [102.837,81.272,1.116,1.555],[117.981,92.072,.794,1.113],
  [139.234,92.718,.858,1.053],[172.294,92.673,.808,.939],[187.748,92.036,.594,.831],
  [201.441,93.725,.844,.987],[206.555,101.382,.769,.953],[209.989,124.31,1.823,1.913],
  [212.18,139.202,.932,1.384],[192.434,142.05,.812,1.267],[199.549,153.169,.721,.982],
  [177.305,154.101,.865,1.353],[153.992,155.202,.659,1.264],[140.927,154.868,.741,.981],
  [117.683,139.169,.946,.956],[64.292,151.388,.841,1.631],[70.824,149.269,.823,1.436],
  [77.995,108.632,1.438,1.464],[81.476,85.94,1.207,1.596],[70.347,86.377,.88,.916]
].map(([u,d,scale,height])=>({at:at(u,d),scale,height}))

const pool:P[]=Array.from({length:16},(_,i)=>at(69.35+1.812*Math.sin(Math.PI*i/8),100.673+1.812*Math.cos(Math.PI*i/8)))
export const botanical:District={
  sites:[{name:'Botanisk Have',x:611,z:-230,omit:['Øster:272'],
    footprints:[orangery.p,lodge.p,museum.p,stove.p,cuttings.p,pool,rail.p,...piers.map(p=>p.p),...walls.map(e=>e.p),...trunks([laburnum,lilac])]}],
  visits:[
    stop('Botanisk Have',at(69.719,105.75),at(71.418,101.461),1.114,
      'The university garden occupied the ground between Charlottenborg and the naval yard. Students could enter with a card bearing their name. Other visitors came once a week. This walk imagines permission to enter.')
  ],
  passages:[
    [at(101.34,31.844),at(gate,39.198),at(gate,49.29),at(100.317,59.219),
      at(49.379,59.294),at(25.369,59.441),at(24.976,91.713),at(66.177,91.715)],
    [at(100.317,59.219),at(96.838,80.734),at(99.84,89.41),at(106.762,91.037),
      at(114.341,112.149),at(155.041,112.467),at(155.022,137.187)],
    [at(66.177,91.715),at(72.511,96.861),at(65.177,97.644),at(65.451,129.836)],
    [at(69.719,105.75),at(65.631,102.421)]
  ]
}

import type {District} from '../district'
import type {P} from '../geometry'
import {along} from '../geometry'
import {point,visit} from '../palace/plan'

// The four original long walls sit inside the 1806 plot of Strand 89.
// Measure from Hansen's west portal towards the gap beside the chapel.
export const centre=-58.32,west=-125.603
export const edge=18.628,alley=7.599,gate=2.432
export const court=10.461,span=4.812,end=court+9*span
export const pt=(x:number,d:number)=>point(centre+x,west+d)
export const frame=(x:number,d:number,u:number,t:number)=>along(pt(x,d),pt(u,t))
export const trail=(...path:P[])=>path.map(p=>pt(...p))
const square=(a:number,b:number,l:number,r:number)=>trail([a,l],[a,r],[b,r],[b,l])
const sides=[-1,1]
const mouth=pt(0,0)
// A clear way runs between the stored timber, under the portal and out
// between the two stripped ranges at the church end.
const bounds=sides.flatMap(s=>[
  square(gate*s,edge*s,0,court),square(alley*s,edge*s,court,end),
  square(7.46*s,17.92*s,end,end+3.965),
  square(4.488*s,edge*s,-4.32,.08)
])
export const stock=[
  [-16.866,-10.645,-10.054,-6.711],[-16.82,-11.234,-13.968,-12.139],
  [4.768,8.981,-8.664,-6.359],[10.272,17.68,-13.888,-6.503],
  [-7.553,-4.947,19.852,28.79],[-5.384,-3.182,20.698,21.736],[4.323,7.539,38.409,49.137],[3.163,4.703,47.082,48.371],
  [3.58,7.534,13.4,16.75],[-7.54,-3.523,36.681,40.46]
] as const
export const vogngaard:District={
  sites:[{
    name:'Den Kongelige Vogngaard',omit:['Strand:89'],x:mouth[0],z:mouth[1],
    footprints:[...bounds,...stock.map(([a,b,l,r])=>square(a,b,l,r))]
  }],
  visits:[
    visit('Vogngaarden',[centre-10.644,west-20.71],[centre+.19,west-1.34],4.464,
      'The king gave the carriage house for Thorvaldsen’s museum. In 1840 the builders took down the roofs and argued about how much old masonry could be kept. The front wall and portal are shown before their removal.'),
    visit('Thorvaldsens byggeplads',[centre-2.773,west+15.752],[centre+2.123,west+46.66],4.707,
      'Look through the openings on either side. The long walls of the old carriage house survive in the future museum. Bindesbøll was still revising his designs. The hoists, crews and progress of demolition here are inferred.')
  ],
  passages:[
    trail([2.35,-25.377],[.08,-7.968],[0,2.1],[0,13.1],[-.26,41.502],[.553,57.014],[.55,61.958]),
    trail([-30,-16.083],[-.703,-16.006],[23.43,-16.214],[23.43,18.384],[23.763,62.52])
  ]
}

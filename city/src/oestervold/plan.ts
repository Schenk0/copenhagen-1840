import type {District} from '../district'
import type {P} from '../geometry'
import {look} from '../gates/site'
import {bankLevel,shore,verge} from './bank'
import {pt,route,ropePlot,carriages,front,back,tack,droghus,loft,stallPlot,piers,gateV,
  local,depth,aisle,gates,span,oestervoldTrees} from './site'

const [x,z]=pt(365,24)
const [a,b]=pt(128,aisle)
const green=route([53,33],[93,45],[117,42],[157,41],[187,57],[206,55],[254,53],[281,57],[317,60.9])
const high=(u:number)=>pt(u,shore(u)-13.59)
export const oestervold:District={
  level:bankLevel,
  blocked(p,y){
    if(y<3.07||p[0]<537||p[0]>688||p[1]< -1526||p[1]> -1125)return
    const [u,v]=local(p)
    if(u>=0&&u<=span&&v>=0&&v<=depth&&y<6.985)return true
  },
  sites:[
    {name:'Husarkasernen',x,z,omit:['Sankt Annæ Vester:311'],footprints:[
      front.p,back.p,tack.p,loft.p,...stallPlot,...piers,
      ...oestervoldTrees.map<P[]>(([u,n])=>[[u-.207,n],[u,n-.207],[u+.207,n],[u,n+.207]])]},
    {name:'Reberbanen',x:a,z:b,omit:[],footprints:[...ropePlot,droghus.p,...carriages.map(g=>g.p)]}
  ],
  visits:[
    look('Ny Østergade',pt(21.316,-15.193),pt(51.333,-.743),3.14,
      'Look down the low roof opposite Nyboder. The Greenland Company finished this ropewalk in 1783. By 1785 it had passed to the army.'),
    look('Reberbanen',pt(5.777,aisle-.464),pt(64,aisle+.4),1.898,
      'The aisle runs the length of the 413 metre building. Once there were gates only at the two ends. Getting a carriage out of the middle meant moving all the others.'),
    look('Affutagemagasinet',pt(gates[2]+3.591,16.2),pt(gates[2]-.16,6.712),2.167,
      'In 1793 the artillery requested extra gates on the yard side. Step between the open leaves and follow the shaft of light across the floor.'),
    look('Husarkasernen',pt(424.615,20.251),pt(407.176,13.314),3.861,
      'The entrance from Toldbodvejen faces a long yard. Officers and their families lived in the plastered range to the right.'),
    look('Husargaarden',pt(338.851,17.114),pt(296.445,25.342),4.231,
      'The stable wings and barracks formed a great E. In the distance the raised north block overlooks the lines of horses.'),
    look('Husarstalden',pt(331.265,29.223),pt(316,42.698),2.167,
      'The two long stables linked the transverse ranges. Under the eaves hay and oats were stored over the horses.'),
    look('Græsvænget',pt(310.207,89.77),pt(254.88,57.82),2.964,
      'Look past the horses across the green. The more elaborate riding house of the later barracks was still to come.'),
    look('Kastelsgraven',high(221.348),pt(114.617,220.019),4.71,
      'The open ground gave a field of fire across the moat. Follow the bank to see the points of the citadel unfold.',verge(221.348,13.59)),
    look('Ved Østerport',high(81.67),pt(-5.323,15.811),3.336,
      'A walk along the line of the defences, with Nyboder and the roofs of the ropewalk below.',verge(81.67,13.59))
  ],
  passages:[
    route([-6,aisle],[0,aisle],[172,aisle],[325,aisle],[419,aisle]),
    ...gates.map((u,i)=>route([u,i===0||i===3?-6:aisle],[u,16])),
    route([423,gateV],[401,gateV],[384,18],[379.366,38],[379.366,67]),
    route([316,14],[319.4,29],[319.4,62]),
    green,
    [41,76,100.48,137.64,160.36,178.15,199.36,278,382.88,399.7].map(high)
  ]
}

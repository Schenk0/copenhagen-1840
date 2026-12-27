import type {District} from '../district'
import {look} from '../gates/site'
import {faber} from '../shopfront'

const {pt,rect,floor,entry,level,blocked,flight}=faber
export const counter={l:3.26,r:8.83,n:-3.24,depth:.756,top:floor+.937}
export const partition=-4.986
export const rack={l:3.412,r:8.619,front:partition+.534}
export const hearth={x:1.923,n:-7.325,y:floor+.909}
export const windowShelf=[1.5,2.5].map(i=>i*faber.bay)
const {l,r,n,depth}=counter
const start=pt(entry.x,-1.67),hall=pt(1.885,-3.36)

export const bakery:District={
  sites:[],level,flight,blocked,
  visits:[
    look('J. D. Fabers Brødbageri',pt(2.916,-1.86),pt(5.278,n-.695),2.073,
      'The 1840 directory lists J. D. Faber, bread baker, at Løvstræde 124. Look back through the projecting windows at the people in the lane. The shop, its staff and its stock are imagined.',floor),
    look('Ved Bagerovnen',hall,pt(hearth.x,hearth.n),hearth.y+.418,
      'Look through the arch at the masonry oven. The long wooden peels hang beside it. A baker raked the fire out before loading the loaves. This bakehouse is an interpretation.',floor)
  ],
  passages:[
    [pt(entry.x,1.98),start,pt(4.09,-1.716),pt(7.518,-1.716)],
    [start,hall,pt(1.884,-5.806)]
  ]
}

// The street plan already accounts for the party walls and the three
// windows. Only the fittings that reach the floor need a second footprint.
faber.walls.push(
  rect(l,r,n-depth/2,n+depth/2),rect(rack.l,rack.r,partition,rack.front),
  rect(.2,.751,partition-.152,partition+.152),rect(3.127,9,partition-.152,partition+.152),
  rect(.215,3.713,-8.2,hearth.n+.31),rect(3.728,8.973,-8.19,-7.14),
  rect(8.04,8.958,-7.52,-5.152),rect(.215,.651,-4.25,-1.808),
  rect(8.451,8.958,-2.879,-.324),rect(2.51,6.608,-.546,-.33)
)

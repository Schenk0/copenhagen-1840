import type {District} from '../district'
import {look} from '../gates/site'
import {vaertshuus} from '../shopfront'

const {pt,rect,floor,entry,level,blocked,flight}=vaertshuus
export const bar={l:2.81,r:5.991,n:-6.215,depth:.75,top:floor+.965}
export const table={x:2.224,n:-1.836,width:2.568,depth:.862,top:floor+.789,seat:.892}
export const hearth={x:5.33,width:2.14,depth:.97}
const door=pt(5.11,-1.906),hall=pt(4.291,-3.885),accounts=pt(3.161,-4.567)

export const tavern:District={
  sites:[],level,flight,blocked,
  visits:[
    look('P. R. Kochs Værtshuus',accounts,pt(4.71,-6.59),floor+1.43,
      'The 1840 directory puts the publican P. R. Koch at Løvstræde 121. Come in under the awning. A man at the counter is keeping the accounts. The room and its company are imagined.',floor),
    look('En Pibe ved Vinduet',hall,pt(1.874,-1.782),floor+1.102,
      'Look for the checkered tankard and the long pipe by the window. A jug like this one sits on the table in a painting of a conjurer at an inn by Julius Friedlænder, made in 1834.',floor)
  ],
  passages:[
    [pt(entry.x,1.98),pt(entry.x,-1.169),door,hall,accounts],
    [accounts,pt(2.057,-5.187),pt(2.078,-7.172)]
  ]
}

const {x,n,width,seat}=table
vaertshuus.walls.push(
  rect(x-width/2,x+width/2,n-seat-.187,n+seat+.187),
  rect(.252,.26+hearth.depth,-hearth.x-hearth.width/2,-hearth.x+hearth.width/2),
  rect(5.612,6.03,-3.479,-2.86),
  rect(bar.l,bar.r,bar.n-bar.depth/2,bar.n+bar.depth/2),
  rect(2.848,5.973,-8.622,-7.932),
  rect(.241,1.112,-8.583,-6.576)
)

import type {District} from '../district'
import {look} from '../gates/site'
import {skomager} from '../shopfront'

const {f,pt,rect,floor,entry,level,blocked,flight,w,depth,thickness}=skomager

// The cobbler sits across the bench, facing the door with the work on his knee.
const x=4.97,n=-1.94
export const worker={x,n,p:pt(x,n),seat:floor+.422,angle:Math.atan2(f.dz,-f.dx)+1.08}
export const bench={l:3.58,r:6.13,n:-.899,depth:.782,top:floor+.692}
export const cutting={l:3.37,r:5.991,n:-5.418,depth:1.168,top:floor+.898}
export const stock={l:depth-4.128,r:depth-.922,depth:.445}
export const press={l:4.683,r:w-thickness-.176,depth:.611}

const window=pt(2.091,-2.789),table=pt(3.502,-3.681)
export const cobbler:District={
  sites:[],level,flight,blocked,
  visits:[
    look('Hos Skomageren',window,pt(4.692,-1.718),floor+1.051,
      'The 1840 directory lists a master shoemaker at Løvstræde 120. The workshop, the man in the window and his tools are imagined.',floor),
    look('Tilskæringen',table,pt(4.679,-5.173),floor+1.018,
      'A last gives the shoe its shape. Look for the wooden foot on the cutting table beside the leather soles. Across the room, boots hang by their pull loops.',floor)
  ],
  passages:[
    [pt(entry.x,1.98),pt(entry.x,-1.437),window,table],
    [table,pt(2.303,-4.162),pt(2.319,-6.931),pt(6.558,-6.931)],
    [table,pt(6.54,-3.587),pt(6.558,-6.931)]
  ]
}

skomager.walls.push(
  ...[bench,cutting].map(t=>rect(t.l,t.r,t.n-t.depth/2,t.n+t.depth/2)),
  rect(entry.x-entry.half,entry.x-entry.half+.127,-1.248,-.944),
  rect(x-.709,x+.341,n-.391,-1.29),
  rect(w-thickness-stock.depth,w-thickness,stock.l-depth,stock.r-depth),
  rect(w-thickness-.367,w-thickness,-7.593,-4.767),
  rect(press.l,press.r,-depth,press.depth-depth),
  rect(.25,.843,-5.562,-3.731),
  rect(.82,1.121,-4.491,-4.073),
  rect(.25,.927,-8.316,-6.526),
  rect(1.054,2.737,-depth,.428-depth)
)

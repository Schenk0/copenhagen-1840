import {along,frame,type P} from '../geometry'
import {line,turn} from '../faelled/site'

// The promenade and the cottage follow different axes. Positive n in
// the picture plane runs out across the pasture towards the observer.
export const game=along([835,-1968.65],[878,-1961.65])
export const span=3.12
export const meadow=frame([882,-2077],.6,-.8)
export const at=meadow.point
export const sundstiPasture=[...at(8.63,17.55),10.48]

export const gate=turn(meadow,5.126,0,-1.914)
export const shed=turn(meadow,10.956,-1.213)
export const rafters=(x:number)=>3.529-.316*x
export const cottage=turn(meadow,-.6,-3.39)
export const churn=turn(meadow,2.154,1.647,2.632)

export const rings=game.point(-.184,-6.396)
export const picture=at(0,43.46)
export const doorstep=at(6.521,-11.957)
export const farm=at(6.614,4.873)

export const lane:P[]=[rings,[841.7,-1965.9],[844.6,-1975.3],[846.9,-1989],[854,-2006],[861,-2028],
  ...line(meadow,[-22,-5],[-14,-9.6],[-8,-12],[-3,-12.47]),doorstep]
export const led:P[]=[doorstep,at(6.578,-5.3),at(6.616,-1.7),at(6.611,1.762),farm]
export const verge:P[]=[farm,at(1.562,7.77),at(-2.87,14.18),at(-3.2,24.3),at(-1.3,36.63),picture]
export const back:P[]=[doorstep,...line(meadow,[11.3,-13.6],[15,-18.54],[13.2,-28.5]),
  [913,-2035],[919,-2009],[922,-1985],[920,-1967],[916.3,-1955],[915.9,-1938.15]]

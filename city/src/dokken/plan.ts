import {enclosure} from './pumpPlan'
import {type P} from '../geometry'
import type {District} from '../district'
import {look,position} from '../gates/site'
import {site,line} from '../christianshavn/site'
import {rect} from '../frelsers/site'
import {dock,at,path,rim,radius,buildings,round,half,mouth} from './site'
import {deckEdge,deck,camber,stair,landing,run,rise,finish,stepCount,start} from './profile'

export const hatches=[[-19.632,2.573,2.873],[-7.846,3.407,4.994],[5.819,3.864,3.756],[19.743,2.53,2.966]]
export const partners=[-14.583,-1.52,13.418]
export const windlass=10.677
export const brow=1.008
const port=landing-brow,aft=landing+brow
export const stops=[-25.333,25.765]
const sheerLine=Array.from({length:26},(_v,i)=>stops[0]+(stops[1]-stops[0])*i/25)
const board=(n:number,s=1):P=>[deckEdge(n)*s,n]

// The unwalkable space is a U-shaped pit. Leave an unbroken path up
// the timber brow, along the deck and back down without a scene change.
const cradle=path(...rim.slice(0,-3),[radius,port],[start,port],[start,port+.083],
  board(port+.083),...sheerLine.filter(n=>n<port).reverse().map(n=>board(n)),
  ...sheerLine.map(n=>board(n,-1)),...sheerLine.filter(n=>n>aft).reverse().map(n=>board(n)),
  board(aft-.083),[start,aft-.083],[start,aft],[radius,aft],...rim.slice(-3))
// The ship has its own walk surface. The camera can look back over the
// breast rail from the stern or over the brow towards the storehouses.
function near([x,z]:P){return Math.abs(x-dock.x)<51&&Math.abs(z-dock.z)<51}
function level(p:P){
  if(!near(p))return
  const [x,n]=position(dock,p)
  if(x>=finish&&x<start&&Math.abs(n-landing)<brow+.06)return stair(x)
  if(n>stops[0]-.23&&n<stops[1]+.23&&Math.abs(x)<deckEdge(n)+.371)return camber(x,n)
}
function blocked(p:P,y:number){
  if(!near(p))return
  const [x,n]=position(dock,p)
  if(n>mouth||n<round-radius||Math.abs(x)>Math.max(half(n),start))return
  if(x>finish&&x<start&&Math.abs(n-landing)<brow+.143)return y<stair(x)+.159
  if(Math.abs(x)>half(n))return
  if(n>26.77&&n<29.36&&Math.abs(x)<4.819)return y<7.36
  if(n< -28.35||n>28.35||Math.abs(x)>deckEdge(n)+.561)return false
  if(y<deck(n)+.09)return true
  const h=deck(n)+(n>13?1.57:1.336)
  return y<h&&(Math.abs(x)>deckEdge(n)-.05||n>26.41||n< -26.69)&&
    (x<0||Math.abs(n-landing)>brow)
}
const walls=[
  ...line([[46.293,297.198],[62.654,297.545]],.216),
  ...line([[76.524,297.844],[89.36,298.121]],.23),
  ...line([[93.874,298.209],[98.816,298.381]],.23),
  ...line([[125.764,298.903],[130.493,299.031]],.21),
  ...line([[89.36,297.972],[89.66,300.908]],.408),
  ...line([[93.874,298.141],[93.48,301.007]],.408),
]
export const bitts=[-23.147,24.357].flatMap(n=>[-2.675,2.675].map(x=>({x,n})))
const horns=bitts.map(({x,n})=>rect(dock,x-.886,x+.886,n-.137,n+.137))
const masts=partners.map(n=>rect(dock,-.59,.59,n-.59,n+.59))
const covers=hatches.map(([n,w,d])=>rect(dock,-w*.5,w*.5,n-d*.5,n+d*.5))

export const dokken:District={
  sites:[site('Dokken',[30,31],buildings,[cradle,enclosure,...walls,...horns,...masts,...covers,rect(dock,-.716,.716,windlass-.704,windlass+.704)])],
  visits:[
    look('Dokken',at(24.417,-38.436),at(-2.614,-14.62),2.185,
      'The navy can drain this oak-lined basin with teams of horses. Look below the black and ochre hull to see the cradle. The stepped gangway on this side leads aboard.'),
    look('Den lille Hestegang',at(24.67,12.784),at(33.621,9.837),1.843,
      'Two horses walk the sweep above the smaller reservoir. Their pumps keep up with leaks at the gates. The daily work and both sets of pumps are documented. The shelter and machinery are an interpretation.'),
    look('Agterspeilet',at(-11.477,44.859),at(.722,25.831),2.581,
      'Even when no repairs were under way a stripped warship could stand in the dock as ballast against the water pressing up from below. This stern is a reconstruction.'),
    look('Ombord paa Linieskibet',at(-3.151,17.146),at(-.556,-24.99),5.383,
      'From the deck you can see the full shape of the dock. The hull is based on a Danish two-decker of the 1820s. The ship here on 10 June is unknown.',
      camber(-3.151,17.146)),
  ],
  passages:[
    path([22,-68],[23,-52],[24.417,-38.436],[21.21,-33.114],[20.41,-15],[20.333,landing],[8,landing],[3.525,landing],
      [3.527,19.935],[2.616,22.996],[-3.161,23.041],[-3.151,17.146],[-3.263,9.716],[-3.71,-11.776],[-2.61,-22.293]),
    path([21.185,landing],[21.24,21],[14.07,36],[10.873,52.216],[-12.621,52.767],[-15.713,34.861],[-17.77,15.804]),
  ],
  level,blocked,
  flight(p){
    if(!near(p))return
    const [x,n]=position(dock,p)
    if(Math.abs(n-landing)<brow+.062&&x>finish-1&&x<start+1)
      return {dx:dock.dx,dz:dock.dz,station:x-finish,top:rise,drop:rise,run,count:stepCount,first:.5}
  }
}

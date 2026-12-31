import {box,line,turn} from '../faelled/site'
import {along} from '../geometry'
import {drives} from '../glacis/site'

// From the lake bend towards Østerport. Sterm puts the buildings on
// 105 on the army cemetery side and 98 on the navy side. The two
// trades and the extent of the forecourts are staging choices.
const lane=along(drives[2][3],drives[2][2])
function house(name:string,u:number,n:number,w:number,d:number){
  const f=turn(lane,u,n,n>0?Math.PI:0)
  return {name,f,w,d,p:box(f,0,0,w,d)}
}
export const waysideHomes=[
  house('Høgaarden ved Alleen',16.48,12,13.7,6.9),
  house('Hjulboden ved Østerbro',71,-12,13.2,6.75)
]
export const waysideYards=[
  {f:turn(waysideHomes[0].f,-13.38,-.371),w:8.218,d:5.466},
  {f:turn(waysideHomes[1].f,-12.33,.012),w:6.562,d:6.094}
]
export const waysideSites=waysideHomes.map(({name,f,p})=>({name,x:f.x,z:f.z,omit:[],footprints:[p]}))
export const waysideTracks=[
  line(lane,[12,6.9],[21,7],[27,8.5],[32,9],[36,5]),
  line(lane,[54,-5],[57,-8],[62,-8.7],[68,-7],[77,-6.8])
]

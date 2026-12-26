import type {District,Site} from '../district'
import {look} from '../gates/site'
import {clamp,type P} from '../geometry'
import type {House} from '../holmen/yard/plan'
import {local} from '../orlog/site'
import {artillery,bleach,cottage,count,depot,forge,gatehouse,goods,hall,high,huts,hutsArmy,l,lodge,
  loft,northWall,oil,oilEnd,q,refinery,residential,room,rows,run,sand,skids,soap,still,streets,toll,tower,
  warehouse,workshop,yardStore} from './site'

function yard(name:string,[x,z]:P,plots:number[],ranges:House[],extra:P[][]=[]):Site{
  return {name,x,z,omit:plots.map(i=>'Christianshavns Kvarter:'+i),footprints:[...ranges.map(h=>h.p),...extra]}
}

const near=([x,z]:P)=>Math.abs(x-tower.x)<29&&Math.abs(z-tower.z)<28
const within=(u:number,n:number)=>n<=0&&n>=-9&&u>=0&&u<=17
function level(p:P){
  if(!near(p))return
  const [u,n]=local(tower,p)
  if(within(u,n))return high
  if(n<=-2.597&&n>=-6.264&&u>17&&u<17+run)return high*(1-(u-17)/run)
}
function flight(p:P){
  if(!near(p))return
  const [u,n]=local(tower,p)
  if(n>=-6.26&&n<=-2.597&&u>16.442&&u<17+run+.49)
    return {station:u-17,dx:tower.dx,dz:tower.dz,top:high,drop:high,run,count,first:0}
}
function blocked(p:P,y:number){
  if(!near(p))return
  const [u,n]=local(tower,p)
  if(within(u,n))return y<high+.212||y>high+3.516
  if(u>17&&u<=17+run&&n>=-6.264&&n<=-2.597)return y<high*clamp(1-(u-17)/run,0,1)+.116
}

export const kalvebod:District={
  sites:[
    yard('Bomhuset',[201,727],[],[toll]),
    yard('Holms Huse',l(148,4),[202],[...rows.slice(1),bleach,...goods,still,workshop],residential),
    yard('Jensens Plads',hall(8.5,-4.5),[58],[sand,gatehouse,yardStore,forge,...huts],[...room,skids[0]]),
    yard('Holms Plads',q(75,-59),[22],[oil,oilEnd,soap,warehouse],[skids[1]]),
    yard('Ved Knippelsbro',q(148,-85),[133],[loft,refinery,northWall,lodge]),
    yard('Laboratoriet',q(-67,14),[173,174],[artillery,...depot,...hutsArmy])
  ],
  visits:[
    look('Bomhuset ved Langebro',[184.615,734.79],[199,729],2.467,
      'At the bridgehead a small toll house guards the road into Christianshavn. Continue past the houses to the opening into the shipyard.'),
    look('Holms Huse',l(104,-5),l(133,.885),2.13,
      'The yellow brick houses trace a former ropewalk. In the 1830s Jacob Holm turned it into homes for working families. A shared door opens between two little flats.'),
    look('Nummer 42',cottage.point(.013,3.826),cottage.point(-.14,-4.081),1.238,
      'Step inside the shared hall. Each small household takes one side. This imagined pair of rooms gives a sense of the space a family had.'),
    look('Bag Reberbanen',l(158.9,12.491),l(124.336,23.848),2.241,
      'The gaps lead from the road to the gardens. Shipwrights, carpenters and bridge watchmen lived in these houses.'),
    look('Engelskmandens Plads',q(-178,-53),q(-201,-82),3.42,
      'Peter Appleby once supplied ropes to the fleet. His old ground and the yards to the east now have a single owner, Jacob Holm.'),
    look('Til Ophalerbedingen',q(-57.447,-101.39),hall(8,-4),4.314,
      'Take the outside stairs. The great capstan stood over the winding machine, facing timber ways that ran into the harbour.'),
    look('Gangspillet',hall(11.234,-1.202),q(-86.28,-146.77),4.38,
      'The ship railway on Jensens Plads measured seventy-five Danish alen on land, about forty-seven metres. The rails continue under water.',high),
    look('Jensens Plads',q(-112,-154),q(-81,-127),6.561,
      'Here on the old Van Osten yard Holm built his hauling slip. The vessel under repair is imagined. Turn inland for the anchor forge.'),
    look('Laboratoriet',q(-89,1.81),q(-47,28),3.11,
      'The army makes ammunition in this fenced compound between the western end of the canal and the shipyards. Follow the little lane back towards the church.'),
    look('Oliemøllen',q(-46,-155),q(-18,-127),6.87,
      'The small engine for the oil mill was built here in the anchor forge. It went to work in 1828. The saws, winches and hammers below are still driven by hand.'),
    look('Holms Plads',q(103.2,-123.151),q(120,-87),7.183,
      'In a view painted about 1840 a ship sits on the stocks below the spire of the German church. The owner lived nearby on Strandgade.')
  ],
  passages:streets,level,flight,blocked
}

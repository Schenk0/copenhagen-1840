import {foundations} from '../courts'
import {site} from '../christianshavn/site'
import type {District} from '../district'
import {type P} from '../geometry'
import {look,position} from '../gates/site'
import {pt,path} from '../frelsers/site'
import {at,office,frontStore,sideStore,gate,gatekeeper,houseWest,sideWall,pavilion,watch,eigtved,depth,spring,rise,gateSpan,outline,line} from './site'

const portal=line(0,.18,-1,.18)
function blocked(p:P,y:number){
  const [x,n]=position(portal,p)
  if(n>.246||n< -depth-.223||Math.abs(x)>gateSpan+.242)return
  const t=x/(gateSpan-.131)
  return y>spring-.114+rise*Math.sqrt(Math.max(0,1-t*t))
}
export const asiatic:District={
  sites:[
    site('Asiatisk Compagni',[27],[office,frontStore,sideStore,gatekeeper,houseWest,sideWall,pavilion,watch],foundations(gate)),
    site('Eigtveds Pakhus',[],[eigtved])
  ],
  visits:[
    look('Asiatisk Compagni',at(26.121,-11.11),at(-9.41,1.41),5.175,
      'The church tower closes the long view down Strandgade. At the gate of the Asiatic Company two similar fronts conceal a meeting house and a store.'),
    look('Udsigten mod Slotsholmen',pt(-2.086,388.725),pt(-59.921,470.085),8.059,
      'Eckersberg painted this view in 1832. Find Børsen at the left, Christiansborg beyond it and Holmens Kirke across the water. His precise position and the details of the timber boom are estimates. At eye level, scroll in for a closer view.'),
    look('Asiatisk Plads',at(-.84,20.569),at(-.32,.19),5.214,
      'Look back through the arch towards Sankt Annægade. Along the quay behind you, the company once unloaded textiles from India and tea and porcelain from China.'),
    look('Eigtveds Pakhus',pt(-56.921,391.531),pt(15.332,357.291),7.915,
      'White stone brought across the Sound from Saltholm. Behind the five middle arches the company showed its goods to buyers before the auctions.')
  ],
  passages:[
    outline([0,-24],[0,6],[0,18.469],[24.763,18.52],[45.137,18.642],[45.175,56],[45.321,87]),
    path([4.32,382.876],[4.12,388.91],[-2.086,388.725]),
    path([-38.994,312],[-66.325,312.597],[-64.76,347],[-62.41,376],[-60.379,390],[-56.921,391.531],[-62.175,403.173],[-61.827,415.631],[-58.224,418.029],[-31.984,415.361])
  ],
  blocked
}

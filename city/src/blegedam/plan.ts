import type {District} from '../district'
import {look} from '../gates/site'
import type {P} from '../geometry'
import {elevation} from '../glacis/site'
import {approach,at,close,company,lunch,onward,reply,track} from './site'

function view(name:string,from:P,to:P,height:number,detail:string){
  return look(name,from,to,height+elevation(...to)-elevation(...from),detail)
}

export const blegedam:District={
  sites:[],
  visits:[
    view('Madkurven paa Fælleden',lunch,at(-10.145,-.384),.668,
      'After drill the families arrive with food and drink. Look for a musket set aside in the shade. Otto Wroblewski remembered the grassy commons of his childhood in the 1830s. We have imagined one little party here.'),
    view('En Svingom i det Grønne',track,at(-1.047,.221),1.186,
      'A turn on the grass before the bugle calls the men back into line. Wroblewski recalled such dances after exercises by the city’s civic corps. The couples, steps and timing on this June morning are imagined.'),
    view('Borgerens røde Kjole',close,at(-.651,-.842),1.091,
      'Watch for the pale blue cuffs and collar as the man turns. A red coat much like this survives in the National Museum. It probably belonged to a member of Copenhagen’s civic infantry in the 1840s.'),
    view('Klap i Takt',reply,at(4.309,.793),1.138,
      'A boy joins in from the edge of the dance. On the way home, Wroblewski recalled, the men would sometimes let their families carry the kit. Ahead the track leads out to the practice riders.')
  ],
  passages:[[...approach,...company.slice(1),...onward.slice(1)]]
}

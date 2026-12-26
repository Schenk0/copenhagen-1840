import type {District} from '../district'
import {look} from '../gates/site'
import {rectangle} from '../holmen/yard/plan'
import {parade} from '../orlog/site'
import {back,bridge,cannon,causeway,crest,gate,ground,ridge,road,rounds,spit,stable,timberRoad,tipRoad,walls,watch} from './site'

export const quintus:District={
  sites:[
    {name:'Christiani Quinti Lynette',x:gate.x,z:gate.z,omit:[],footprints:[watch.p,stable.p,...walls]},
    {name:'Christiani Quinti Bastion',x:1889,z:-1138,omit:[],
      footprints:cannon.map(f=>rectangle(f,-1.7,1.928,-1.443,1.443))}
  ],
  visits:[
    look('Broen til Quintus',[1791.352,-1120.62],bridge.point(17,0),1.649,
      'At the very end of the tackle stores a narrow passage leads out onto the rampart. Turn south for the long walk back to Amagerport.'),
    look('Christiani Quinti Bastion',ridge.point(-4.64,-3.85),ridge.point(19,1.372),6.803,
      'A low bank protects the end of the naval yard. The guns here are a reconstruction. Follow the line of piles below to find a way out to the water gate.',ground(ridge.point(-4.64,-3.85))),
    look('Paa Dæmningen',[1993,-1158.85],gate.point(2,0),2.235,
      'Walk between two waters. On one side is the open Sound, on the other the long moat of Christianshavn.'),
    look('Christiani Quinti Lynette',[2040,-1162.766],gate.point(1.339,0),1.937,
      'Beyond the wooden gate of this little outwork are a guard and powder house and a stable. Its rough stone wall went up in the 1780s.'),
    look('Lynettens Vagt',[2090,-1160.897],watch.f.point(10,0),2.411,
      'The garrison watches the only strip of dry ground between the inner bastion and the outer bank. In the distance the masts stand over Nyholm.'),
    look('Ved Krudtløbet',crest(2002),crest(2047,1),ground(crest(2047,1))+1.68,
      'The raised walk leads past the powder stores towards the northernmost bastion. Look across the narrow channel to the backs of the naval sheds.',ground(crest(2002))),
    look('Nyholms Tømmerplads',[1834,-843],[1852,-841],2.96,
      'On the quiet side of the slips, long timbers arrive by water. The roof across the channel belongs to a powder magazine.'),
    look('Bag Arsenalet',parade(78,281),parade(76,314),2.157,
      'The wide open ground behind the arsenal reaches as far as the entrance to the moat. This temporary working yard is imagined.'),
    look('Arsenaløens Pynt',spit.point(23,8),spit.point(63,5),3.037,
      'Past the last piles of timber the island narrows. Across the water the soft green outline of the rampart separates the city from Amager.')
  ],
  passages:[road,rounds,back,tipRoad,timberRoad,[...causeway,[2081,-1164],[2092,-1163],[2093,-1156]],
    [road[7],crest(2252),crest(2228)],[[1857,-1134],[1874,-1158],[1862,-1183],[1853,-1198]]]
}

import {foundations} from '../courts'
import type {District,Site} from '../district'
import {look} from '../gates/site'
import type {P} from '../geometry'
import {assembly,bake,brewery,cabinet,cabins,civil,courtHouse,dependencies,eastCabinet,eastGate,foreman,
  gardens,greenhouses,groom,guardA,guardB,hall,hay,hayLoft,kalleTracks,links,malt,meetingHouses,natural,palace,palaceEnd,pt,
  q,type Range,screen,sheds,sisters,society,stable,store,timber,turn,westCabinet,widow,wings,workshop} from './site'

function yard(name:string,[x,z]:P,ids:number[],houses:Range[],extra:P[][]=[]):Site{
  return {name,x,z,omit:ids.map(i=>'Vester:'+i),footprints:[...houses.flatMap(foundations),...extra]}
}

export const kalleboder:District={
  sites:[
    yard('Det Harboeske Fruekloster',pt(34,-23),[189],[widow,sisters,...greenhouses]),
    yard('Det Kongelige Naturhistoriske Museum',pt(91,-24),[187],[cabinet,eastCabinet,westCabinet,natural,...dependencies]),
    yard('Brødremenighedens Sal',pt(50,27),[197],[assembly,...meetingHouses],society),
    yard('Prindsens Palais',pt(137,43),[240],[palace,screen,courtHouse,palaceEnd,stable,...wings]),
    yard('Gardens Caserne',q(91,56),[244],[...gardens,groom,guardA,guardB,...links,eastGate,hay]),
    yard('Civil-Etatens Materialgaard',q(127,96),[245],[civil,workshop,hayLoft,...cabins]),
    yard('Fæstningens Materialgaard',q(99,160),[246],[foreman,timber,store,...sheds]),
    yard('Kongens Bryghuus',q(113,222),[259],[malt,brewery,bake,turn])
  ],
  visits:[
    look('Prindsens Palais',pt(188.156,24.817),pt(170.24,44.346),4.862,
      'The gallery screens the palace courtyard from the canal. Walk beneath the high gate. In 1840 the palace still housed court officials, officers, artists and pensioners. The museum collections came later.'),
    look('Palaisgaarden',pt(171.268,45.46),pt(142.78,39.46),6.765,
      'Beyond the main house and its coach passage are the working courts behind the palace. One way leads south to Ny Vestergade. The other winds west to a quiet meeting house.'),
    look('Stormgade',pt(80.636,-6.18),pt(103.431,-16.2),5.17,
      'The Royal Museum of Natural History occupied the Holstein family’s former palace. The two entrances to the west belong to a house for widows and a congregation of Moravian Brethren across the street.'),
    look('Det Harboeske Fruekloster',pt(30.622,-53.783),pt(35.85,-23.271),4.636,
      'Christine Fuiren’s foundation housed widows of men who held high rank. The long house and its paired pavilions follow the recorded frontage. The kitchen garden and walk behind are imagined.'),
    look('Brødremenighedens Sal',hall.point(.749,-.782),hall.point(-1.672,-10.78),2.865,
      'Behind Stormgade the Brethren had their own hall from 1783. Their gallery dates to 1816. The white benches, curtained windows and reading desk follow a later photograph.'),
    look('Hestgardecasernen',q(39.478,57.91),q(56.223,54.679),2.772,
      'The yellow barracks went up in 1798 after a fire. Three linked courts lead through them to the rampart. The Horse Guards also had a riding ground in the hollow of Holcks Bastion.'),
    look('Materialgaarden',q(115.36,99.114),q(111.716,105.588),2.244,
      'One storeyard became an unlikely home to sculptors. Both Hermann Ernst Freund and Herman Wilhelm Bissen worked here. The clay and plaster studies are imagined workshop pieces inspired by Freund’s unfinished commission for a statue of Odin.'),
    look('Fæstningens Materialgaard',q(103.117,166.296),q(75.009,169.604),2.963,
      'The fortress engineers kept timber and building supplies here. The stores step round a tapering yard between the canal and the ramparts. Walk through the long warehouse to Bryghusgade.'),
    look('Kongens Bryghuus',q(110.988,213.119),q(120.472,209.892),2.419,
      'After the 1767 fire across the canal the royal brewery moved to this narrow site by Langebro. The trial of Bavarian-style beer had begun here by the 1830s. The working yard is a reconstruction.'),
    look('Museets Gaard',pt(94.866,-43.719),pt(90.186,-49.287),1.978,
      'Copenhagen naturalists studied whales from northern waters. The specimen being assembled behind the museum is an imagined scene. The iron rods let a student trace the curve of the spine and the small joints hidden inside a flipper.'),
    look('Gennem Staldportene',q(67.551,55.291),q(112.116,57.854),2.725,
      'The stable passages align across the long barracks. From here one can see past the sentries to the last arch by the canal.'),
    look('Bryggernes Bolværk',brewery.f.point(25.419,-4.891),brewery.f.point(25.774,37.889),4.741,
      'A low arch leads from the brewhouse to the waterfront. The imagined landing leaves room for rolling casks along the canal.')
  ],
  passages:kalleTracks
}

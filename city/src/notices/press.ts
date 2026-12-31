import cabs from '../../sources/cabs.webp'
import progress from '../../sources/progress.webp'
import stable from '../../sources/stable.webp'
import paving from '../../sources/paving.webp'
import servant from '../../sources/servant.webp'
import flour from '../../sources/flour.webp'
import dawn from '../../sources/dawn.webp'
import arrivals from '../../sources/arrivals.webp'
import wednesday from '../../sources/wednesday.webp'
import sixth from '../../sources/sixth.webp'
import first from '../../sources/first.webp'
import plaice from '../../sources/plaice.webp'
import oak from '../../sources/oak.webp'
import glasses from '../../assets/papers/briller.webp'

const stones='Stones for Hauser Plads'
const catchWalk='The live catch'

// These are the player's research notes. Keep later reports separate from
// the six pages someone could have read in Østergade that morning.
export const reports=[
  {src:cabs,date:'14 January 1839',page:2,walk:stones,
    places:['Ved Nyhavns Sandkiste','Kongens Nytorv','Kongens Nytorv · Ridehest'],
    title:'Two cab stands',
    text:'The drivers’ chairman Chr. Holst tells his customers where to find a cab. Half the rank moves across Kongens Nytorv, in front of the freight carts at Nyhavns Sandkiste. He gives the proportion. We estimate the number waiting.'},
  {src:stable,paper:'Berlingske Tidende',date:'10 June 1840',page:3,walk:stones,
    places:['Ved Hôtel d’Angleterre'],
    title:'Stabling for the races',
    text:'Look beside the little horse. Members of the horse breeding society can stable their horses at the hotel to offer them for sale. The first date is 16 June, six days after our walk.'},
  {src:progress,paper:'Dannevirke',date:'27 June 1840',page:306,walk:stones,
    places:['Hesten','Schæfferhøj'],
    title:'A square under repair',
    text:'A report from Copenhagen dated 23 June says work on Kongens Nytorv is going quickly. They hope to finish in late August. The lines about asphalt below refer to Bredgade. The position of our paving gang on 10 June is an estimate.'},
  {src:paving,date:'19 May 1840',page:2,walk:stones,
    places:['Hauser Plads','Kultorvet','Hos Smedemester Lassen'],
    title:'A second life for old stones',
    text:'The city agreed to reuse stones lifted from Kongens Nytorv. The representatives wanted the better ones for Hauser Plads. They expected heavier traffic once it was paved. We show a strip going in, though we have no start date.'},
  {src:servant,date:'10 June 1840',page:6,walk:stones,
    places:['Bøndervogne på Hauser Plads'],
    title:'Work in the corner house',
    text:'Can you wait at table, do sums and write? A servant can start at once on the first floor of Hausergade 204 G3. The next property is the smith’s.'},
  {src:glasses,date:'10 June 1840',page:2,walk:'A pair of spectacles',
    places:['Sankt Annæ Plads','Store Strandstræde','Vandkunsten','Vandkunsten 180'],
    title:'A pair of spectacles',
    text:'The loss occurred between Garnisonspladsen and Kongens Nytorv. The owner wrote only Strandstræde. We take Store Strandstræde. The finder can claim a reward at Vandkunsten 180, two floors up.'},
  {src:flour,date:'10 June 1840',page:6,walk:catchWalk,
    places:['Højbro Plads','Højbro Plads · Blomstervognen','Amagerkonerne ved Lygterne'],
    title:'Ask at the flour shop',
    text:'Someone looking for a little room with a kitchen asks readers to call at the flour shop on the corner of Østergade and Højbro Plads. The shop is a contact address. The notice gives no count of stalls outside.'},
  {src:dawn,date:'21 May 1840',page:6,walk:catchWalk,
    places:['Gammel Strand','Fiskegangen'],
    title:'Fresh from the night’s fishing',
    text:'Two fishermen advertise live saltwater eels and cod every day from seven in the morning at the fish market by Gammel Strand. That gives us a selling hour here, three weeks before our walk.'},
  {src:arrivals,date:'10 June 1840',page:3,walk:catchWalk,
    places:['Galeaserne ved Højbro','Højbro','Paa Slotspladsen','Ved Børsrampen','Børsen'],
    title:'The day before our walk',
    text:'The 9 June customs list puts herring and salmon at Højbro, bricks, wheat, caraway and butter at Slotspladsen and six loads of live plaice at Knippelsbro. Dito repeats the entry above. Some vessels may have moved on by morning.'},
  {src:wednesday,date:'11 June 1840',page:3,walk:catchWalk,
    places:['Fiskekvaserne','Knippelsbro','Børsgraven · Færgebaad','Bag Børsen'],
    title:'Four more on Wednesday',
    text:'The next issue lists four loads of live plaice at Knippelsbro on 10 June. N. P. Elling brings barley and oysters as well. The newspaper gives no hour. The six boats you see are one possible arrangement at 08.45.'},
  {src:sixth,date:'25 April 1840',page:4,walk:catchWalk,places:[],
    title:'Sixth on the right',
    text:'The second notice offers live Swedish cod from the sixth vessel on your right as you walk from the city. That puts a line of boats along the bridge in April.'},
  {src:first,date:'27 April 1840',page:7,walk:catchWalk,places:[],
    title:'First on the left',
    text:'Two days later a notice directs customers to the first vessel on the left for cod. Both sides saw trade. How the crews divided the berths on 10 June is unknown.'},
  {src:plaice,date:'26 June 1840',page:4,walk:catchWalk,places:[],
    title:'A price by the pound',
    text:'The third and fourth boats on the right offer live plaice from Frederikshavn. A pound costs six skilling for the larger fish and four or five for the smaller. These are asking prices later that month.'},
  {src:oak,date:'10 June 1840',page:3,walk:'A cutter for the Crown Prince',
    places:['Egetræ fra Libau','Kutteren Neptun','Nyholm','Værftspladsen','Beddingerne','Store Mastekran'],
    title:'Oak from Libau',
    text:'The foreign arrivals for 9 June name the Copenhagen galliot Sehestedt with a cargo of oak for Nyholm. We show it on the timber quay. No entry tells us which ship would use it.'}
]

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
import wagons from '../../sources/wagons.webp'
import saltwater from '../../sources/saltwater.webp'
import tubs from '../../sources/tubs.webp'
import duus from '../../sources/duus.webp'
import lund from '../../sources/lund.webp'
import faaborg from '../../sources/faaborg.webp'
import baskets from '../../sources/baskets.webp'
import exchange from '../../sources/exchange.webp'
import brewers from '../../sources/brewers.webp'
import sentries from '../../sources/sentries.webp'
import casks from '../../sources/casks.webp'
import lamps from '../../sources/lamps.webp'
import outrider from '../../sources/outrider.webp'
import watch from '../../sources/watch.webp'
import parole from '../../sources/parole.webp'
import lyngby from '../../sources/lyngby.webp'
import jessen from '../../sources/jessen.webp'
import honours from '../../sources/honours.webp'
import corners from '../../sources/corners.webp'
import gutter from '../../sources/gutter.webp'
import grille from '../../sources/grille.webp'
import chains from '../../sources/chains.webp'
import nygaard from '../../sources/nygaard.webp'
import brass from '../../sources/brass.webp'
import kanneworff from '../../sources/kanneworff.webp'
import keys from '../../sources/keys.webp'
import topazes from '../../sources/topazes.webp'
import eegholm from '../../sources/eegholm.webp'
import schade from '../../sources/schade.webp'

const stones='Stones for Hauser Plads'
export const catchWalk='The live catch'
export const wagonWalk='The fish wagons'
const wells='Back from the wells'
const passage='A squeeze at the colonnade'
const chain='A watch on a gold chain'
const gunsmith='The naval gunsmith'
const porters='Waiting for work'
const outfit='An outfit for 28 rigsbankdaler'
const bracelet='Three topazes'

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
  {src:flour,date:'10 June 1840',page:6,walk:bracelet,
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
    text:'The foreign arrivals for 9 June name the Copenhagen galliot Sehestedt with a cargo of oak for Nyholm. We show it on the timber quay. No entry tells us which ship would use it.'},
  {src:wagons,date:'10 June 1840',page:5,walk:wagonWalk,
    places:['Ferskvandsvognen','Makrel fra Fyen','Helleflynder ved Nr. 4'],
    title:'Two wagons this Wednesday',
    text:'One wagon brings perch, pike and bream. Another brings freshly smoked mackerel from Funen. Below them, fresh halibut are on sale outside No. 4. The fish house at No. 4 has its own notice. Both wagons are due today. Neither notice gives an hour.'},
  {src:saltwater,date:'10 June 1840',page:5,walk:wells,
    places:['Fiskerhuset Nr. 3','Første fartøj til højre'],
    title:'The first vessel on your right',
    text:'Read down the column from the new shop behind Børsen to the fish house at Gammel Strand 3. Then come directions to live plaice and cod at Knippelsbro. Start from the city end. The first vessel on the right is selling both.'},
  {src:lund,date:'28 April 1840',page:3,walk:wagonWalk,
    places:['Lunds Fiskeudsalg'],
    title:'Lund opens for business',
    text:'On Tuesday 28 April, Lund opens a shop for saltwater fish at No. 75 by the Salt Company behind the exchange. Six weeks later, the same address offers large live plaice from Frederikshavn and turbot.'},
  {src:tubs,date:'20 January 1840',page:4,walk:wagonWalk,
    places:['Det grønne Kar'],
    title:'Look for the green tub',
    text:'Two sellers advertise cod from Snekkersten. H. Clausen stays outside No. 4 until seven in the evening. Find M. Mortensen opposite No. 5 by the green tub. The colour comes from January, the placement in June is our guess.'},
  {src:duus,date:'24 June 1841',page:6,walk:wagonWalk,places:[],
    title:'A signature a year later',
    text:'The census puts Henrich Duus at Gammel Strand 4 in February 1840. Here H. Duus signs a notice for that fish house. We still have no name for the seller offering halibut outside on 10 June 1840.'},
  {src:faaborg,date:'10 June 1840',page:3,walk:wells,
    places:['Med Skipper Hansen'],
    title:'Passage to Faaborg',
    text:'P. Hansen will take freight and passengers from Slotspladsen to Faaborg. The skipper gives the end of the week for departure. His notice leaves us to imagine the vessel, the berth and who might be waiting.'},
  {src:exchange,paper:'Politivennen',date:'27 December 1834',page:895,walk:wells,
    places:['Forbi Børsboderne'],
    title:'After the bridge goes up',
    text:'Residents of Christianshavn have a complaint. Summer and winter, traffic past Børsen is heavy. People pile up when the bridge is open. Turn the page for a description of a morning on the pavement.'},
  {src:baskets,paper:'Politivennen',date:'27 December 1834',page:896,walk:wells,
    places:['Fiskerkonerne ved Børsen'],
    title:'Two or three baskets apiece',
    text:'On their way back from the fish wells in the morning, women carrying several baskets have trouble getting through. There is only one pavement. The writer proposes sending bulky goods such as sugar and coffee casks to the back of the exchange.'},
  {src:brewers,paper:'Politivennen',date:'27 March 1841',page:201,walk:passage,
    places:['Amalienborg','Bryggervognene','Amaliegade 123'],
    title:'Brewers on the royal square',
    text:'A reader objects to brewers’ wagons and other unsightly carts crossing Amalienborg. The writer concedes that such traffic is still allowed. This is testimony from the following spring. We have estimated how often a cart comes by.'},
  {src:sentries,paper:'Politivennen',date:'27 March 1841',page:202,walk:passage,
    places:['Soldater ved Kolonnaden','Ved Enkedronningens Palæ'],
    title:'A squeeze at the colonnade',
    text:'The writer has to get past sentries, other soldiers standing about talking, sometimes a coach waiting outside the queen dowager’s palace, and then the carts. The letter asks that working traffic go round by the side streets.'},
  {src:casks,paper:'Politivennen',date:'27 March 1841',page:203,walk:passage,
    places:[],
    title:'Straw beneath the casks?',
    text:'Why do freight carts and brewers’ wagons make such a noise? The reader suggests lighter carts and straw underneath the casks. Whether the brewers took the advice is unknown.'},
  {src:lamps,paper:'Politivennen',date:'4 November 1837',page:693,walk:passage,
    places:['Harsdorffs Kolonnade'],
    title:'Eight dim lights',
    text:'On the night of the court ball, 30 October, and the next evening, the eight lights on both sides of the colonnade burned poorly. A shortage of train oil? The writer wonders. We placed four lamps on each face and designed the brackets.'},
  {src:outrider,date:'11 June 1840',page:8,walk:passage,
    places:['Staldgaarden'],
    title:'Ask for the outrider',
    text:'Can reckon, write and look after horses. A young man from Jutland is looking for a position from 1 July. His contact is Mads Christensen, outrider at the queen dowager’s stables. The notice appeared the day after our walk.'},
  {src:watch,date:'24 November 1840',page:2,walk:chain,
    places:['Garnisons Kirke','Larsens Plads','Frederik den Femte','Esplanaden'],
    title:'A watch on a gold chain',
    text:'An enamel watch, chain and key went missing on a walk from Norgesgade via Garnisonsplads, Larsens Plads, Amalienborg and Amaliegade to the roundel in Grønningen. Try the same streets in June. Our starting point and the exact turns on the promenade are estimates.'},
  {src:parole,paper:'Berlingske Tidende',date:'4 May 1840',page:1,walk:chain,
    places:['Bag Moltkes Palæ'],
    title:'The last Monday of the month',
    text:'Even after the king moves to Sorgenfri, the military watchword will be issued here at nine on the last Monday of each month. Our visit falls on a Wednesday. The order tells us nothing about a guard parade this morning.'},
  {src:lyngby,paper:'Berlingske Tidende',date:'7 May 1840',page:1,walk:chain,
    places:['Kongens Palæ'],
    title:'Summer at Sorgenfri',
    text:'The king and queen reached their summer residence in Lyngby at half past six the previous afternoon. This dates their move. It cannot tell us where they were at a quarter to nine on 10 June.'},
  {src:honours,paper:'Aarhuus Stiftstidende',date:'3 July 1840',page:3,walk:gunsmith,
    places:['Østgavlen paa Christiansholm','Vagten paa Christiansholm','Skurekammeret','Bøssemagernes Smedie'],
    title:'Find the gunsmith',
    text:'Look halfway down the column under Dannebrogsmænd. Bøssemager Jessen appears on the line just above Lund and Jensen. The state calendar gives his full name, Niels Staal Jessen, and confirms that he worked for the Navy.'},
  {src:jessen,paper:'Kjøbenhavnsposten',date:'21 October 1841',page:1156,walk:gunsmith,
    places:['Bøssemagerværkstedet','Bøssemagerens Contoir'],
    title:'At home in Haregade',
    text:'The last line gives the name, trade and home address of the man receiving notices for the Industrial Association. In the 1840 census the gunsmith at Haregade 46 lives with his family, two journeymen, two apprentices and two servants.'},
  {src:corners,paper:'Politivennen',date:'11 April 1835',page:237,walk:porters,
    places:['Sjouerne','Ved Kjeldertrappen'],
    title:'In the way of the customers',
    text:'Men wait for hire on both corners of Store Kongensgade. The writer says they block the cellar stairs, lean against the signs and stand in front of goods in the windows. The last lines describe the clothes of two men. This is a complaint from five years earlier.'},
  {src:gutter,paper:'Politivennen',date:'11 April 1835',page:238,walk:porters,
    places:[],
    title:'Room on the other side of the gutter',
    text:'Even a former drummer gets a mention. The writer wants the labourers off the pavement and across the gutter where there is ample space on the square. We have no evidence the men agreed or were moved.'},
  {src:nygaard,paper:'Kjøbenhavns Veiviser',date:'1840',page:424,walk:porters,
    places:['Hos Nygaard'],
    title:'The grocer on the corner',
    text:'S. Nygaard brewed vinegar and kept a grocery at the corner of Kongens Nytorv and Store Kongensgade, No. 215. The directory supplies the address. The February census puts the family, a journeyman, an apprentice and a servant in the cellar.'},
  {src:brass,paper:'Industriudstillingen',date:'1840',page:13,walk:porters,
    places:['Blikkenslageren'],
    title:'Brass for tea and coffee',
    text:'Jørgensen of No. 214 exhibited a brass tea urn, his masterwork, and a steam coffee pot. The catalogue gives their prices. The exhibition was later in the summer. The shapes and this window display are imagined.'},
  {src:grille,paper:'Politivennen',date:'18 April 1835',page:250,walk:porters,
    places:['Ved Jernkæderne'],
    title:'A playground at Hesten',
    text:'The writer remembers a crowd of boys on the monument during a funeral. Further down the page is a more ordinary scene. By day and in the evening, boys often played between the iron grille and the stone posts.'},
  {src:chains,paper:'Politivennen',date:'18 April 1835',page:251,walk:porters,
    places:[],
    title:'A loose chain',
    text:'Swinging on the chains was wearing the stone and shaking the staples loose. One fastening on the north side had already come out. The letter tells us what children did here. It cannot say which fittings still needed repair in June 1840.'},
  {src:kanneworff,paper:'Kjøbenhavns Veiviser',date:'1840',page:289,walk:outfit,
    places:['Kanneworffs Gaard','Hos Kanneworff'],
    title:'Cloth at the fork',
    text:'The directory gives the trade and spelling of a name the naval apprentice Eduard Jensen remembered as Kannevorf. L. J. Kanneworff sold woollens and linen at No. 204. Jensen ordered his clothes here in June 1839.'},
  {src:keys,date:'10 June 1840',page:2,walk:outfit,
    places:['Norgesgade 202'],
    title:'Eight keys and a handkerchief',
    text:'A brown leather bag was lost on the road from Lyngby between seven and eight on Whit Monday. Today’s notice asks the finder to return it to Norgesgade, also called Bredgade, No. 202. This is the return address. The bag was lost elsewhere.'},
  {src:topazes,date:'10 June 1840',page:2,walk:bracelet,
    places:['Østergade 37'],
    title:'Third floor on the left',
    text:'Three gilded chains and a gold clasp set with three topazes. The bracelet went missing between Nørreport and Frederiksberg via Vesterport. The address for the reward tells us how high the house at the market corner stood.'},
  {src:eegholm,paper:'Kjøbenhavns Veiviser',date:'1840',page:128,walk:bracelet,
    places:['Hjørnet af Østergade'],
    title:'Hardware on the corner',
    text:'P. Eegholm was a hardware dealer at Østergade 37. His sign is visible over the corner door in a later picture of the house. The goods in his windows are imagined.'},
  {src:schade,date:'2 December 1840',page:6,walk:bracelet,
    places:['Schades Meelbod'],
    title:'Peas for the voyage',
    text:'Joh. S. Schade signs this later advertisement for peas from Lolland, split peas and yellow peas for ships’ provisions. It ties the flour shop in the June notice to No. 37. We do not know which sacks were open that morning.'}
]

import {turn} from '../faelled/site'
import {facade,white} from '../batteri/site'
import {look} from '../gates/site'
import {along} from '../geometry'
import {approachBank,woodQuay} from '../havenPlan'
import {strand} from '../landing'
import {numberedHouses} from '../properties'

// Only the destination is printed. The carts face each other inside
// the foot circuit, between the sunken market and the carriageway.
export const lakes=turn(strand,14.61,8.886,.082)
export const funen=turn(strand,31.12,8.517,Math.PI-.086)
function address(plot:number){
  const [a,b]=numberedHouses.find(([k])=>k==='Strand:'+plot)![1]
  return along(a,b)
}
export const three=address(3),four=address(4)
export const lund=facade(white)
const q=strand.point
export const fishStops=[
  look('Ferskvandsvognen',q(9.242,5.164),q(13.933,8.793),1.28,
    'Perch, pike and bream. One line in this morning’s paper promises a wagon of all three at the fish market today. The notice gives no arrival time. We imagine the seller unloading here.'),
  look('Makrel fra Fyen',q(36.476,10.899),q(31.345,8.493),1.42,
    'Look above the planks of the second wagon. The seller announces freshly smoked mackerel from Funen for Wednesday 10 June 1840. We chose the position and put both wagons here at once.'),
  look('Helleflynder ved Nr. 4',four.point(7.622,6.71),four.point(4.603,1.211),2.341,
    'Fresh halibut for sale outside No. 4. A separate notice for the fish house offers live pike, Furesø bream and crayfish from Sorø. Nobody signs the halibut notice.'),
  look('Fiskerhuset Nr. 3',three.point(.148,7.175),three.point(2.537,.451),2.39,
    'The February census puts fishmonger Ludvig Johan Duus upstairs and a watchmaker on the ground floor. Today’s notice expects pike from Furesø at 12 skilling a pound and bream at 8. We know the address. The sign and counter are imagined.'),
  look('Lunds Fiskeudsalg',lund.point(24.64,4.709),lund.point(16.55,.574),2.641,
    'Lund announced his new saltwater fish shop by the Salt Company on 28 April. Today he offers live plaice from Frederikshavn and turbot. No. 75 is certain. We have placed his business beside the arch.'),
  look('Første fartøj til højre',[527.32,259.495],[523.315,261.079],.213,
    'From the city, count the vessels on your right. The first is selling live plaice from Frederikshavn at 7 to 8 skilling a pound and live cod at 5 to 6. The notice identifies this berth. We supplied the rig, crew and hour.'),
  look('Det grønne Kar',q(47.945,5.024),q(50.509,2.131),.886,
    'How do you find one seller among so many? In January M. Mortensen told buyers to look for the green tub opposite No. 5. We have kept it here into June. That is a guess.'),
  look('Fiskerkonerne ved Børsen',woodQuay.point(36.4,11.016),woodQuay.point(20.653,12.363),1.739,
    'In 1834 a reader complained of the squeeze on the single pavement. In the morning the fishwives came back from the live wells with two or three baskets on their arms. The route and number of walkers here are imagined.'),
  look('Med Skipper Hansen',approachBank.point(27.213,6.736),approachBank.point(33.44,1.178),1.545,
    'Skipper P. Hansen is taking passengers and freight for Faaborg. His notice gives Slotspladsen as the berth and the beginning of the week for departure. Look for a family by the water. We chose the boat and imagined the passengers.'),
  look('Forbi Børsboderne',woodQuay.point(85.483,10.614),woodQuay.point(115.431,12.865),1.889,
    'A complaint from December 1834 lists coffee and sugar casks, iron, tar, hemp and salt taking up space at Børsen. The writer suggests moving large deliveries round the back. A raised bridge could send a crowd this way all at once.')
]

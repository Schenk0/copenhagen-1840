import {listing as inn} from '../hvidesvane/plan'
import {listing as wagon} from '../silkegade/plan'
import {listing as mare} from '../rodhoppe/plan'
import {reader} from '../ostergade/plan'
import {axis as saddler,key as workshop} from '../sadel/plan'
import {axis as corner,key as house} from '../sypose/plan'
import {brew} from '../courts'
import type {District,Visit} from '../district'
import {look} from '../gates/site'
import {fishStops} from '../fisk/site'
import {along,dist,type Frame,type P} from '../geometry'
import {numberedHouses} from '../properties'
import {picture} from '../ulfeldt'
import {wahl} from '../shopfront'

// The readers use the position of the board itself. Positive n
// faces out, so the prompt cannot reach through the wall into the shop.
function board(id:'auction'|'brewery'|'shoes'|'sypose'|'sadel'|'briller'|'vogn'|'hoppe'|'svane',key:string,face:Frame,x:number,n=0,y=0){
  return {id,key,face,x,n,y,centre:face.point(x,n)}
}
export type Board=ReturnType<typeof board>
const [a,b]=numberedHouses.find(([k])=>k==='Strand:16')![1]
const auction=board('auction','Strand:16',along(a,b),dist(a,b)/14+1.186)
const brewery=board('brewery','Frimands:123',brew,8.461)
const shoes=board('shoes',wahl.key,wahl.f,wahl.entry.x+wahl.w/8,.32,-.178)
const sypose=board('sypose',house,corner,7.375)
const sadel=board('sadel',workshop,saddler,4.21)
const [west,east]=numberedHouses.find(([k])=>k==='Vester:180')![1]
const glasses=board('briller','Vester:180',along(west,east),dist(west,east)/4)
const boards=[
  auction,brewery,shoes,sypose,sadel,glasses,
  board('svane','Nørre:62',inn.face,inn.x,inn.n,inn.y),
  board('vogn','Købmager:42',wagon.face,wagon.x,wagon.n,wagon.y),
  board('hoppe','Vesterbro:73',mare.face,mare.x,mare.n,mare.y),
]
export const postings=new Map(boards.map(b=>[b.key,b]))

export function noticeAt([x,z]:P):Board['id']|'issue'|'picture'|undefined{
  const dx=x-picture.x,dz=z-picture.z
  if(dx*dx+dz*dz<=2.89**2&&dx*picture.dz-dz*picture.dx>.17)return 'picture'
  const a=x-reader.centre[0],b=z-reader.centre[1]
  if(a*a+b*b<=3.14**2&&a*reader.face.dz-b*reader.face.dx>.02)return 'issue'
  for(const {centre,face,id} of boards){
    const u=x-centre[0],v=z-centre[1]
    if(u*u+v*v<=3.14**2&&u*face.dz-v*face.dx>.02)return id
  }
}

function read(at:Board,name:string,detail:string){
  // Leave the sheet clear of the player's left shoulder in the street camera.
  return look(name,at.face.point(at.x+.94,at.n+1.96),at.face.point(at.x+.751,at.n),1.52+at.y,detail)
}

export const pictureStop=look('Hos Marskandiseren',picture.point(.817,2.133),picture.point(.01,0),1.284,
  'The dealer has an old view of this square. Press E to examine it and C to compare it with a photograph from the summer of 1840. The sale is imagined.')

export const readingSpots:Visit[]=[
    read(auction,'Klædeauktionen','At nine this morning the auction begins at Gammel Strand 16. The silk and cloth merchant’s stock includes watch ribbons, cravats and little woollen boots. Read the June 5 notice beside the door.'),
    read(brewery,'Bryggerauktionen','The buildings on this plot are up for auction next Wednesday. Yesterday’s paper takes pains to explain why you can still smell the brew.'),
    read(shoes,'Adresseavisen','Read five notices at the bookseller’s window. A lost parasol leads just across the square. A boy’s cap takes you to Hyskenstræde. Follow two missing shoes all the way to Christianshavn.'),
    read(glasses,'Vandkunsten 180','The finder of a pair of spectacles is promised a reward two floors up. Read the notice from this morning’s paper. The sheet pinned up outside is imagined.')
]

export const notices:District={
  sites:[], passages:[],
  visits:[
    ...readingSpots,
    look('Fortunstræde',[140,-51.8],[127,-42],2.42,
      'The notice begins here on Saturday evening, 6 June. Someone on the road to Christianshavn lost two women’s shoes, one large and one smaller. It never says who was carrying them.'),
    look('Højbro',[63,-8],[-44,17],1.53,
      'Look back along Gammel Strand. The notice gives us the waterfront, then the palace square on the other side of the water. It leaves the precise crossing to us.'),
    look('Knippelsbro',[593.91,282.04],[559.34,267.73],2.62,
      'Look back through the two timber frames towards Slotsholmen. The footways end at the lifting span. Turn round for Brogade in Christianshavn and continue into Torvegaden, the next street named in the notice.'),
    look('Fiskekvaserne',[532.365,255.068],[530.483,250.976],.137,
      'Yesterday’s customs list puts six loads of live plaice at Knippelsbro. Four more appear in the returns for today, one with oysters. Buyers counted the vessels from the city end. The number here at this hour is an estimate.'),
    look('Lille Torvegade',[755,479],[797,520],4.7,
      'The canal splits Torvegade in two. Cross the little bridge ahead and turn right into Sophiegaden. Look for number 337 and take the stairs to the second floor.'),
    pictureStop,...fishStops
  ]
}

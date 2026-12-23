import {approach,block,frontage,lot,steps} from './parcel'
import {box,pt,route} from './site'

export const innName='Gjæstgivergaarden Sjælland'
export const hostel=block([-134.813,-36.993],[-134.18,-56.05],[-147.11,-55.928],[-147.319,-37.548],
  [16.861,16.137,3.019])
export const rooms=block([-147.113,-43.955],[-165.732,-44.275],[-165.911,-37.934],[-147.319,-37.548])
export const hotel=block([-165.732,-44.275],[-165.589,-55.921],[-182.093,-55.833],[-180.841,-43.581],
  [9.426,9.277,3.04])
export const brewery=block([-165.732,-44.275],[-180.841,-43.581],[-181.308,-38.256],[-165.911,-37.934])
export const screen=block([-147.11,-55.928],[-165.589,-55.921],[-165.549,-55.684],[-147.139,-55.606])
export const stable=block([-180.841,-43.581],[-192.068,-43.785],[-191.963,-37.717],[-181.308,-38.256])
export const harness=block([-192.068,-43.785],[-192.388,-59.969],[-198.628,-59.212],[-198.289,-37.65])
export const store=block([-182.577,-60.561],[-182.093,-55.833],[-177.686,-55.927],[-177.864,-60.855])
export const sheds=block([-192.388,-59.969],[-177.864,-60.855],[-178.213,-69.258],[-198.632,-68.049])
const gallery=frontage(rooms)
export const posts=Array.from({length:7},(_,i)=>(i+.137)*gallery.l/6.274)

const west:[number,number]=[-124.32,-48.52],elbow:[number,number]=[-124.15,-38.63]
const east:[number,number]=[-118.93,-32.62],well:[number,number]=[-115.85,-44.54]
export const grocerWest=block(west,elbow,well,[-115.983,-49.133])
export const grocerEast=block(elbow,east,[-113.611,-37.193],well)
export const grocerReturn=block([-109.25,-46.32],well,[-113.611,-37.193],[-106.24,-43.32])
export const grocerStores=block([-106.24,-43.32],[-102.81,-50.07],[-109.716,-49.61],[-109.25,-46.32])

export const innSites=[
  lot(innName,'Nørre:7',pt(-153.314,-41.808),
    [hostel,rooms,hotel,brewery,screen,stable,harness,store,sheds],[
      ...posts.map(x=>[gallery.f.point(x-.113,1.711),gallery.f.point(x+.113,1.711),
        gallery.f.point(x+.113,1.941),gallery.f.point(x-.113,1.941)]),
      steps(hotel,3.377,1.867,1.007),
      box(-198.632,-192.364,-68.047,-59.141),
    ]),
  lot('Holms Urtekrambod','Vester:39',pt(-118.701,-41.16),
    [grocerWest,grocerEast,grocerReturn,grocerStores],[steps(grocerWest,1.037,1.673,1.027)]),
]
export const innWalks=[
  [...approach(hostel,5.674,.839),pt(-149.291,-52.228),pt(-153.13,-51.941),
    pt(-157.67,-51.714),pt(-162.013,-52.329),...approach(hotel,1.308,3.806),pt(-188.033,-52.627)],
  route([-129.314,-36.885],[-129.064,-46.697],[-129.401,-61.03]),
  route([-151.813,-52.101],[-154.532,-50.791],[-159.174,-48.023],[-163.83,-47.689],[-161.73,-51.121],[-157.317,-51.664]),
]

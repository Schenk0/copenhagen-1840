import type {District} from '../district'
import {look} from '../gates/site'
import {along,dist,type Frame,type P} from '../geometry'
import {box} from '../kastellet/plan'
import {arch,ditch,gable,gates,ground,guard,inlet,keeper,laundry,memorial,net,redoubt,sound,timber,toll} from './site'

function yard(name:string,f:Frame,footprints:P[][]){
  return {name,x:f.x,z:f.z,omit:[],footprints}
}
function glance(name:string,f:Frame,from:P,to:P,height:number,detail:string){
  const p=f.point(...from),q=f.point(...to)
  return look(name,p,q,ground(q)+height,detail,ground(p))
}
const hill=Array.from({length:16},(_,i)=>{
  const a=i*Math.PI/8
  return memorial.point(8.35*Math.cos(a),Math.min(1.37,8.76*Math.sin(a)-5.6))
})
export const stadsgrav:District={
  sites:[
    yard('Huset ved Farimagsveien',keeper,[box(keeper,0,0,11.38,6.12)]),
    yard('Skuret ved Sortedamssøen',gable,[box(gable,0,0,8.13,4.52)]),
    yard('Søe-Etatens Kirkegaard',memorial,[
      hill,box(memorial,0,.2,3.8,2.4),
      ...gates.flatMap(line=>line.slice(1).map((b,i)=>{
        const f=along(line[i],b),d=dist(line[i],b)
        return box(f,d/2,0,d,.173)
      }))
    ]),
  ],
  visits:[
    glance('Ved Vesterports Glacis',guard,[-8,-5],[2,1.1],1.714,
      'The city appears across the broad ditch. A sentry can watch the open banks as well as the road. Follow the worn path along the water to the timber works.'),
    glance('Huset ved Farimagsveien',keeper,[-7.66,13.71],[.25,2.82],2.08,
      'The road follows the edge of the defences, well outside the walls. A little timber house and a line of straw hives imagine how a keeper could use this narrow strip of land.'),
    glance('Garnene ved Peblingesøen',net,[-8,-5],[1,1.2],1.298,
      'The stakes hold a heavy net clear of the damp ground. Along the edge of the lake, low boats and pale sails were familiar subjects to the painters who walked these paths.'),
    glance('Pæleværket ved Stadsgraven',ditch,[-11.41,-6.78],[1.51,.7],2.362,
      'Watch the timber ram rise between the uprights. Driving short piles together makes a firm edge in a soft bank. The machine and the gang here are imagined.'),
    glance('Skandsekurvene',redoubt,[-9.14,-4.32],[.4,1.2],1.52,
      'Cut willow, poles and earth could be turned into a field defence on the spot. The empty baskets show the first stage of a repair. Beyond the men, follow the bank towards the bridge.'),
    glance('Før Nørrebroen',toll,[-3.23,-8.143],[-.644,1.117],1.45,
      'The bridge ahead was a point of collection for the city consumption tax. Here a farmer waits with his load, while a second cart brings in greens for the market.'),
    glance('Vandrørene ved Sortedamssøen',timber,[-8.75,-8.83],[.33,-.1],1.271,
      'Water ran into the city through hollowed logs. Look for an iron borer laid in line with a trunk. The men and the boring bench illustrate this work beside the lake.'),
    glance('Løvgangen ved Volden',arch,[-9.8,-2.61],[1.2,-2.6],1.416,
      'A turn off the road brings a walker into a green tunnel. Gaps in the living screen frame the high bank opposite. The willow shelter is an imagined stopping place.'),
    glance('Vandmesterens Oplag',gable,[-4.32,14.7],[.3,1.418],1.98,
      'A wooden conduit requires a ready supply of replacement lengths. A stack of pipe ends and a timber store mark the line of a watercourse on the old plan. Their forms are conjectural.'),
    glance('Blegpladsen ved Østervold',laundry,[-7.11,7.13],[1.87,1],1.34,
      'Pale sheets are spread on the grass where sun and air can reach them. This small laundry is imagined in the open ground between the lake and the long arm of the moat.'),
    glance('Søe-Etatens Kirkegaard',memorial,[.161,-91.13],[0,-72],2.04,
      'The navy had its own burial ground beyond the defences. Pass between the gateposts, walk along the avenue, then turn around the mound at the far end to find its inscription.'),
    glance('Mindehøjen paa Holmens Kirkegaard',memorial,[3.38,14.18],[0,.42],3.24,
      'Behind this stone lie defenders killed in the battle off Copenhagen on 2 April 1801. A grey obelisk rises above a niche of rough granite. Trees were planted around the common grave.'),
    glance('Under Sejl paa Sortedamssøen',inlet,[164.47,-5.2],[167.1,26],.28,
      'Look for a cream sail moving across the reflections. Christen Købke painted this stretch of water from the other bank. His views show how a few figures and a boat could give the lake its scale.'),
    glance('Fortøjningen ved Østerbro',sound,[149,-1.36],[136.81,4.76],-.28,
      'The skiff rocks between two stakes. Reeds and low boats break the long line of the bank in Købke’s views of the lake. The mooring and the pair on shore are imagined here.'),
    look('Kvæget ved Sankt Jørgens Sø',[-1217,157],[-1223,137],ground([-1223,137])+1.13,
      'Swifts turn over the meadow where a boy keeps an eye on four cows. This little herd is imagined. Walk west for a view of Sankt Jørgens Sø or north towards the riders.',ground([-1217,157])),
  ],
  passages:[
    [[106,-1657],[132,-1657],[162,-1657],[188,-1657],[188,-1642],[216,-1642],[216,-1657],[209.92,-1657]],
    [[216,-1657],[216,-1671],[178,-1671],[178,-1609],[162,-1609],[162,-1591]],
    [[-995,-312],keeper.point(-4,14),keeper.point(-1,7),keeper.point(10,6)],
    [arch.point(-14,-3),arch.point(13,-3)],
  ]
}

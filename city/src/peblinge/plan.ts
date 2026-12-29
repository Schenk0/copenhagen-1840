import type {District} from '../district'
import {box} from '../faelled/site'
import {look,position} from '../gates/site'
import {back,deck,entry,face,fence,fenceLength,gate,grille,leaves,lodge,passage,shed,through,underCover,atWater,willow,shore} from './site'

const panel=(l:number,r:number,n:number)=>box(shed,(l+r)/2,n,r-l,.159)

export const peblinge:District={
  sites:[
    {name:'Stenhuggerhuset',x:face.x,z:face.z,omit:[],footprints:[
      lodge,box(face,2.648,.222,1.529,.468),box(fence,fenceLength/2,0,fenceLength,.113),
      box(face,-5.872,-.26,1.31,1.376)
    ]},
    {name:'Druknehuset',x:shed.x,z:shed.z,omit:[],footprints:[
      panel(-3,-entry,-.069),panel(entry,3,-.069),
      panel(-3,back[0],-3.729),panel(back[1],3,-3.729),
      box(shed,-2.914,-1.9,.172,3.8),box(shed,2.914,-1.9,.172,3.8),
      box(shed,-2.493,-2.026,.717,2.176),box(shed,2.551,-2.048,.63,2.674),
      ...leaves.map(f=>box(f,.78,0,1.573,.109))
    ]},
    {name:'Laagen ved Peblinge Sø',x:gate.x,z:gate.z,omit:[],footprints:[
      box(gate,-1.799,0,1.136,.16),box(gate,1.891,0,1.32,.16),box(grille,1.219,0,2.439,.104),
      box(willow,0,.073,.545,.579)
    ]}
  ],
  visits:[
    look('Stenhuggerhuset',passage[3],face.point(1.937,.621),1.467,
      'The first house on the left after Peblingebroen. A neighbour remembered a roof so large it seemed to be pressing the little house into the ground. Its keepers held the keys to the paths beside the lakes.'),
    look('Druknehuset',underCover,shed.point(-1.776,-2.685),1.413,
      'Ladders and ropes stood ready at the bridge. The lifesaving society kept its equipment in a wooden shed beside the house. The arrangement here and the work this morning are imagined.',deck),
    look('Laagen ved Peblinge Sø',atWater,[-678,-585],4.947,
      'Look across the reeds to Copenhagen. The paths on this bank were normally locked. Otto Wroblewski recalled his childhood pride that his father had a key to the path towards Østerbro.'),
    look('Pilene ved Peblinge Sø',shore.point(42.15,-1.088),[-1028.263,-846.402],3.794,
      'Follow the line of willows back to the little house at the bridge. Otto Wroblewski remembered the trees leaning over reeds on this bank. Their positions and the cutting of the branches are imagined.')
  ],
  passages:[passage,through],
  blocked(p,y){
    if(y<2.1||Math.abs(p[0]-shed.x)>6||Math.abs(p[1]-shed.z)>6)return
    const [x,n]=position(shed,p)
    if(Math.abs(x)<3.22&&n> -4&&n<.2)return true
  },
  level(p){
    if(Math.abs(p[0]-shed.x)>6||Math.abs(p[1]-shed.z)>6)return
    const [x,n]=position(shed,p)
    if(Math.abs(x)<3&&n> -3.878&&n<.078)return deck
  }
}

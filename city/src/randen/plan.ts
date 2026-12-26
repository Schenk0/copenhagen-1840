import type {District} from '../district'
import {look} from '../gates/site'
import {box} from '../gammelholm/layout'
import type {Frame,P} from '../geometry'
import {arsenalPaths,bank,blocked,cheeks,entry,field,flight,ground,heaps,high,level,loads,mill,oil,
  parade,path,platform,randenPaths,rig,sea,smith,study,top} from './site'

function vista(name:string,f:Frame,from:P,to:P,height:number,note:string){
  const pos=f.point(...from),aim=f.point(...to)
  return look(name,pos,aim,ground(aim)+height,note,ground(pos))
}

export const randen:District={
  level,flight,blocked,
  sites:[
    {name:'Rambukken',x:rig.x,z:rig.z,omit:[],footprints:[
      box(rig,0,1.377,3.713,2.854),...cheeks
    ]},
    {name:'Opmudringspladsen',x:heaps.x,z:heaps.z,omit:[],footprints:[
      box(heaps,0,0,11.447,5.711),box(heaps,9.731,-2.712,5.631,3.417)
    ]}
  ],
  visits:[
    vista('Smedien ved Kalvebod',smith,[-5.653,8.955],[.713,-.845],1.825,
      'A military store stands at the end of Langebrogade. A small guardhouse here became a smithy. Its conversion date is uncertain. This open-air forge and the repair work are imagined.'),
    vista('Udkig over Kalvebod Strand',sea,[-13.303,6.761],[.646,-.352],3.437,
      'At the last bastion turn towards the open water. The landing beyond Langebro is a long walk from Amagerport, even on a fine day.'),
    vista('Møllevognen',mill,[9.386,11.413],[.278,-4.133],3.461,
      'A miller loading sacks stands between a powder store and the huge turning sails. Look down at the difference in height between the mill yard and the magazine.'),
    vista('Vagten ved Krudthuset',entry,[6.68,1.839],[-1.126,-2.743],1.715,
      'The hollow in Panterens Bastion shelters the magazine from the town. The guard, account book and empty transport cases are an interpretation.'),
    vista('Mellem Møllerne',study,[4.347,8.963],[-.142,-2.131],3.09,
      'A painter studies Breslaus Mølle in the morning light. The mills and their tree-lined walks drew artists to the ramparts. This artist and the unfinished study are imagined.'),
    vista('Ved Ulriks Bastion',parade,[9.572,8.217],[-1.674,-4.45],3.027,
      'Follow the track from Bådsmandsstræde to the barracks. A gun crew waits for inspection. This is a staged morning at the artillery post.'),
    vista('Fletværk paa Volden',field,[-.771,-8.214],[2.43,.993],1.574,
      'Look between the rods for the pattern of the weave. Engineers set these open-ended baskets along the works and filled them with earth to build a protective wall.'),
    vista('Olieboden',oil,[6.235,8.591],[-1.661,-2.871],1.872,
      'An oil mill once occupied Sofie Hedevigs Bastion. Its story falls between the old powder mill and a later army laboratory. The oil press and work here are conjectural.'),
    vista('Rambukken',rig,[-18.11,7.18],[0,.717],5.117,
      'The eastern shore of Arsenaløen grew in stages. The navy recorded new lengths of timber quay in 1836 and 1838, with more still to come in 1843 and 1845.'),
    look('Over Bolværket',platform.point(-4.241,.161),rig.point(1.217,.711),4.121,
      'Climb the timber staging to see the men on the ropes. The pile driver and the platform are imagined. A second flight continues towards the carts.',high),
    vista('Opmudringspladsen',loads,[5.923,7.236],[-2.187,-2.841],1.198,
      'Material dredged from the harbour brought new ground into use. Follow the track inland past the spoil heaps and the surveyor’s table.')
  ],
  passages:[
    ...randenPaths,...arsenalPaths,
    path(platform,[-top-2,0],[0,0],[top+2,0]),
    path(rig,[-22,4],[-14,6.771],[-3,6.771],[6,6.771],[17,6.771]),
    path(bank,[-5,-2],[3,-4],[7,2])
  ]
}

import type {District} from '../district'
import {rect} from '../frelsers/site'
import {look} from '../gates/site'
import {pt} from '../rosenborg/site'
import {annex,avenue,bath,cabin,granary,guard,lucie,mill,promenadeSpurs,saddlery,slopes,
  spa,steam,voldLevel,walkAt,wash,waterHouse} from './site'

export const vestervold:District={
  sites:[
    {name:lucie.name,x:mill.x,z:mill.z,omit:[],footprints:[
      granary,rect(mill,-1.192,.228,-10.844,-3.541),
      cabin.p,waterHouse.p
    ]},
    {name:'Gardens Ridebane',x:guard.x,z:guard.z,omit:[],footprints:[saddlery.p]},
    {name:'Rysensteen Badeanstalt',x:bath.x,z:bath.z,omit:[],footprints:[spa.p,wash.p]},
    {name:'Langebroes Dampmølle',x:40.31,z:637.77,omit:['Vester:261'],footprints:[steam.p,annex.p]}
  ],
  visits:[
    look('Vestervold',[-761.91,173.425],[-778.75,186.21],1.265,
      'Cross above the western gate or take the lime walk towards the harbour. The moat is still here. The pleasure gardens of Tivoli will open on its far bank in 1843.'),
    look(lucie.name,[-583.46,297.89],[mill.x,mill.z],7.997,
      'The little sixteen-sided shed keeps the grain dry. When the wind shifts the miller must turn the whole mill on its post. Copenhagen’s next town hall will stand on this ground.'),
    look('Gyldenløves Bastion',[-523.1,317.29],[-559,274],6.16,
      'The cart track leads back up to Lucie Mølle. On the other side of the trees, look down the avenue for the horse guards practising in the hollow of the next bastion.'),
    look('Gardens Ridebane',walkAt(649,1.82),guard.point(-3,-8),-3.69,
      'Watch for the horse on the oval track below. The Horse Guards obtained this riding ground in Holcks Bastion in 1797. The exact circuit and this morning’s lesson are imagined.'),
    look('Rysensteen Badeanstalt',[2.15,678.55],bath.point(-1,5.51),4.566,
      'There are hot baths and a little restaurant just off the road to Langebro. In 1828 one customer complained about spoiled Margaux and a cup of chocolate he could never get.'),
    look('Rysensteen · Søbadene',[1.952,710.817],[-16,724],1.713,
      'Look south to the wooden bathing huts. A painting in the Museum of Copenhagen shows cubicles at the water’s edge, with the Danish flag flying above them.'),
    look('Langebroes Dampmølle',[14.11,664.58],[36.3,638.5],10.428,
      'In 1832 the horse mill burned down. The new steam mill here at the bridge uses an engine from Frederiksværk. Walk back along the rampart to find a windmill still at work.')
  ],
  passages:[
    avenue.map(p=>pt(...p)),...slopes,...promenadeSpurs,
    [[-309,451],[-298,447],guard.point(-9,20),guard.point(-9,26),[-256,424]],
    [[-57,611],[-46,632],[-44.43,641.6],[-41.841,645.9],[-38,647],[-43,652],[-48,662],[-40,674],[-34,683],[-23,696],[-6,695],[15,685],[33,668],[44.44,666.66]],
    [[-182,481.497],[-158,500.76],[-124,527.47],[-59,580.77],[-30,610],[-7,632],[7,647],[24,656],[44.44,666.66]]
  ],
  level:voldLevel
}

import type {District} from '../district'
import {complexes,prospects,shortcuts} from './courts'
import {look} from '../gates/site'
import {lot} from '../frederiksstad/site'
import {bunks,cuts,returns,ward,walls} from './site'

const p=ward.point
export const hospital:District={
  sites:[...complexes,lot('Sygestuen',281.955,92.279,[],[],[...walls,...returns,...bunks])],
  visits:[...prospects,
    look('Sygestuen',p(8.129,-1.614),p(14.979,4.582),1.36,
      'Daylight falls on rows of beds. Ward size varied, some holding as many as thirteen people. These four rooms stand for the hospital’s shared wards.'),
    look('Stuekonens Kammer',p(37.618,-1.327),p(40.763,4.313),1.192,
      'The woman who kept the ward had to live here, often in a little corner of the room. A night watcher took over after dark.'),
  ],
  passages:[...shortcuts,
    [p(-40,0),p(40,0)],[p(0,-12),p(0,12)],
    ...cuts.filter(x=>x!==0).map(x=>[p(x,0),p(x,10.776)])
  ]
}

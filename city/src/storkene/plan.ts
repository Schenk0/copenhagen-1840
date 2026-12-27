import type {District} from '../district'
import {look} from '../gates/site'
import type {P} from '../geometry'
import {elevation} from '../glacis/site'

export const feeding:[P,P][]=[
  [[1865.38,970.75],[1828.16,969.15]],
  [[1861.002,964.04],[1823.67,971.83]],
  [[1875.88,964.02],[1825.73,963.06]]
]
const first:P=[1869.868,972.571],last:P=[1831.258,972.872]
const call=(name:string,eye:P,target:P,detail:string)=>
  look(name,eye,target,.824+elevation(...target)-elevation(...eye),detail)

export const storkene:District={
  sites:[],
  visits:[
    call('Storkene paa Amager',first,[1864.95,969.686],
      'Stand still a moment and watch the grass. When you come closer, the storks rise from the meadow. Denmark had thousands of nesting pairs in the first half of the 1800s. These particular birds are imagined.'),
    call('Over Engen',last,[1827.673,969.032],
      'When the birds take wing, look for the line from bill to outstretched legs. In Copenhagen the previous autumn, readers had met a family of these birds in Hans Christian Andersen’s new tale Storkene.')
  ],
  passages:[
    [[1884,978],first],
    [first,feeding[0][0],feeding[1][0],[1848.722,970.345],last],
    [last,[1824,978]]
  ]
}

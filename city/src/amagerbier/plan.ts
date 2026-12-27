import type {District} from '../district'
import {look} from '../gates/site'
import {elevation} from '../glacis/site'
import {at,call,close,level,through,wide} from './site'

const height=(x:number,z:number)=>level-elevation(x,z)

export const amagerbier:District={
  sites:[],
  visits:[
    look('Efter Bisværmen',call,at(-4.471,-1.161),1.348+height(...call),
      'A wooden spoon against an iron lid. A Danish custom gave the noise a purpose. It announced that these bees were being followed and someone could claim them.'),
    look('Under Æbletræet',wide,at(-2.452,-.432),1.862+height(...wide),
      'Look for the dark cluster under the branch. Summer swarms were precious to the keepers of straw hives. This little orchard and the people following the bees are imagined.'),
    look('Den omvendte Bikube',close,at(-.785,.102),2.746+height(...close),
      'Watch the fork lift the straw hive and the teeth of the rake catch the branch. The method is inspired by a later Norwegian illustration. Accounts of shaking swarms from apple trees predate our walk.')
  ],
  passages:[through]
}

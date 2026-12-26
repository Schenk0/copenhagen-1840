import type {Frame} from '../geometry'
import type {Work} from '../mason'
import {birdSeller} from './tradesBirds'
import {setting} from './tradesFixtures'
import {dyer,potter} from './tradesMud'
import {bookbinder,clockmaker} from './tradesShops'
import {violinMaker} from './tradesStrings'
import {smith,turner} from './tradesTools'
export {updateTrades} from './tradesFixtures'

const workshops=[birdSeller,turner,potter,bookbinder,dyer,violinMaker,smith,clockmaker]

// The long edge faces the visitor. Keep tables, equipment and workers
// within 0 ≤ u ≤ 5.094 and -3.729 ≤ n ≤ 0, including the moving parts.
export function trade(work:Work,f:Frame,kind:number,seed:number){
  workshops[kind](setting(work,f,seed))
}

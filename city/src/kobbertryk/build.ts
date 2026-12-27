import type {Group} from 'three'
import {sphere,turnings} from '../trinity/carving'
import type {P} from '../geometry'
import {Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {colourSheets,paintBox} from './colour'
import {colourPlates,lettering} from './editions'
import {house,inkWall,inkingHeight} from './house'
import {heart,iron} from './machine'
import {axis,bench,centre,floor,pos} from './plan'
import {printCycle} from './turner'

function tools(work:Work){
  const put=dress(axis),table=bench.y
  put('bowl',7.08,floor+.862,-10.286,-.421,1.289)
  put('pitcher',7.037,floor+.862,-10.857,.471,1.155)
  put('ledger',3.507,floor+.825,-.859,.126,1.187)
  put('inkstand',3.942,floor+.825,-.756,-.122)
  put('quill',3.947,floor+.913,-.748,.197,.974,0,-.331)
  put('bell',4.456,floor+.825,-.783,.957)
  put('books',5.04,floor+.825,-.806,-.077,1.213)
  put('ewer',2.621,floor+.825,-.87,-.387)
  put('posy',2.621,floor+.894,-.87,-.173,1.081)
  put('coffeeCup',4.085,table,-9.173,.39)
  put('books',6.192,table,-9.274,.027,1.107)
  put('inkstand',4.766,table,-8.682,.291)
  put('broom',.631,floor,-10.963,-.045,.887,.111)
  const bank=dress(inkWall),h=inkingHeight
  bank('rugs',5.216,h,.368,.227,.916)
  bank('hamper',5.577,h,.314,.319,.882)
  bank('bowl',3.37,h,.412,.086,.881)
  bank('coffeeCup',4.842,h,.413,-.193)
  // Two leather dabbers, one loaded and one waiting beside the plate.
  for(const [x,n] of [[4.034,.414],[4.481,.321]]){
    const y=h+(x===4.034?.038:.026)
    sphere(work.wood,iron,inkWall,x,y+.026,n,.068,10,.032)
    turnings(work.wood,heart,inkWall,x,n,[[y+.036,.076],[y+.062,.076],[y+.073,.027],
      [y+.142,.021],[y+.174,.036],[y+.181,0]],10)
  }
  // Brushes and rolls of packing paper under the casement.
  for(const [x,y] of [[5.438,.863],[5.519,.863],[5.478,.933]]){
    rod(work.get('whitewash'),0xe7d2ab,pos(x,floor+y,.529),pos(x,floor+y,1.111),.038,10)
    rod(work.wood,0x714730,pos(x,floor+y,.837),pos(x,floor+y,.86),.039,10)
  }
}

export function buildKobbertryk(parent:Group){
  house(parent)
  const work=new Work()
  colourPlates(work)
  paintBox(work)
  tools(work)
  work.finish(parent,'Flora Danica',centre,32)
  const board=new Work()
  lettering(board)
  board.finish(parent,'Baagøes Kobbertrykkerie',centre,56)
  const roll=printCycle(parent),colour=colourSheets(parent)
  return (time:number,eye:P)=>{
    roll(time,eye)
    colour(time,eye)
  }
}

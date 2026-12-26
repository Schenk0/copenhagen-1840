import type {Group} from 'three'
import {promenade} from '../company'
import {pt} from '../frelsers/site'
import {Work} from '../mason'
import {encampment} from './camp'
import {millYard} from './hambro'
import {gardens} from './husbandry'
import {runners} from './site'

export function buildExercise(parent:Group){
  const lawn={body:new Work(),trim:new Work()}
  encampment(lawn,parent)
  gardens(lawn)
  lawn.body.finish(parent,'Eksercerpladsen',pt(206,-103),658)
  lawn.trim.finish(parent,'Telte og haver',pt(206,-103),316)

  const yard={body:new Work(),trim:new Work()}
  millYard(yard)
  yard.body.finish(parent,'Hambros østre plads',pt(488,51),742)
  yard.trim.finish(parent,'Losning og fodring',pt(488,51),246)
  const parties=[[12,3,13,24,5],[13,1,24,12,4],[12,24,3,5],[4,24,2,7,11],[4,3,1,5,2]]
  for(const [i,line] of runners.entries()){
    const seconds=[184,249,221,202,236][i]
    promenade(line,seconds,parties[i].map((id,j)=>({
      at:18+j*seconds*1.166/parties[i].length,clothes:[id],pause:[7+31*j,5.16]
    })))
  }
}

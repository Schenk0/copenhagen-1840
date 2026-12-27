import type {Group} from 'three'
import {stand,Yard} from '../faelled/yard'
import type {P} from '../geometry'
import {house} from './cottage'
import {butter} from './dairy'
import {buttercups,windrows} from './meadow'
import {paling} from './paling'
import {ringspil} from './rings'
import {shelter} from './shed'
import {game,meadow} from './site'

export function buildSundsti(parent:Group){
  const yard=new Yard()
  house(yard)
  shelter(yard)
  paling(yard)
  windrows(yard)
  buttercups(yard)
  const churn=butter(parent,yard)
  yard.finish(parent,'Classens Vænge',meadow,316,161)
  const play=ringspil(parent)
  stand(game,.756,2.331,.154,0,10,'watch')
  stand(game,.061,1.965,.893,0,19,'watch')
  stand(meadow,19.41,-5.918,27,-4,9,'watch')
  stand(meadow,19.17,-4.973,25,-6,3,'talk')
  return (time:number,eye:P)=>{
    play(time,eye)
    churn(time,eye)
  }
}

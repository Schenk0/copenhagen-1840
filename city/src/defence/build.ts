import {strollers} from './outings'
import {millers} from './houses'
import {railing} from './rail'
import {postMill} from './post'
import type {Group} from 'three'
import {Work} from '../mason'
import {pt} from '../rosenborg/site'
import {mills} from './avenue'
import {blades} from './sails'
import {smock} from './smock'

export function buildDefence(parent:Group){
  strollers()
  railing(parent)
  millers(parent)
  const turn=mills.map((mill,id)=>{
    const work={body:new Work(),trim:new Work()}
    if(mill.post)postMill(work,mill,id)
    else smock(work,mill,id)
    work.body.finish(parent,mill.name,pt(...mill.at),1640)
    work.trim.finish(parent,mill.name+' · beslag',pt(...mill.at),152)
    return blades(parent,mill,id)
  })
  return (time:number)=>{for(const spin of turn)spin(time)}
}

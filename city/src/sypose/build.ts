import type {Group} from 'three'
import type {P} from '../geometry'
import {Work} from '../mason'
import {notice} from '../shop'
import {house} from './house'
import {household} from './household'
import {windowGarden} from './window'
import {sampler} from './sampler'
import {centre,key} from './plan'
import {stitching} from './stitch'

export function buildSypose(parent:Group){
  house(parent)
  const trim=new Work()
  notice(trim.group,key,trim.wood,trim.iron)
  sampler(trim)
  household(trim)
  const bird=windowGarden(trim,parent)
  trim.finish(parent,'Efterlysning',centre,37)
  const sew=stitching(parent)
  return (time:number,eye:P)=>{
    bird(time,eye)
    sew(time,eye)
  }
}

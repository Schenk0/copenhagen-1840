import type {Group} from 'three'
import {Work} from '../mason'
import type {P} from '../geometry'
import {resident} from '../crowd'
import {centre,point,tree,ring,floor,college} from './site'
import {belfry,nave} from './church'
import {tower} from './tower'
import {spiral} from './spiral'
import {regensen} from './college'
import {factories} from './industrial'
import {graveyard} from './graveyard'
import {dressBrickwork,illuminate} from './finishes'

// The outer half of the library landing leaves the narrow inside line free.
function students(){
  const direction=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
  function pair(p:P,q:P,first:number,second:number,h?:number,k?:number){
    resident(p,direction(p,q)+.076,first,'talk',h)
    resident(q,direction(q,p)-.173,second,'watch',k)
  }
  pair(ring(4.68,5.08),ring(4.712,5.34),5,2,floor(4.68),floor(4.712))
  pair(college.south.point(20.37,-16.13),college.south.point(21.57,-16.942),5,4)
  const boarder=college.south.point(34.84,-11.418)
  resident(boarder,direction(boarder,tree)+.14,2,'watch')
  pair(point(-9.387,4.237),point(-9.266,5.692),2,5)
  pair(point(13.956,11.876),point(14.866,12.715),7,8)
  const visitor=point(64.465,-1.211)
  resident(visitor,direction(visitor,point(62.68,-.31)),10,'wait')
}

export function buildTrinity(parent:Group){
  const main=new Work(), middle=new Work(), fine=new Work(), indoors=new Work()
  tower(main,middle,fine,indoors)
  spiral(indoors)
  nave(main,middle,fine)
  belfry(main,middle)
  main.finish(parent,'Trinitatis',point(21,0),610)
  dressBrickwork(main)
  middle.finish(parent,'Rundetaarn · masonry',point(20,0),205)
  fine.finish(parent,'Trinitatis · joinery',point(17,0),106)
  indoors.finish(parent,'Sneglegangen',centre,98)
  illuminate(indoors)

  const college=new Work(),yard=new Work(), detail=new Work()
  students()
  regensen(college,detail)
  graveyard(yard,detail)
  college.finish(parent,'Regensen',tree,390)
  yard.finish(parent,'Kirkegaard',point(74,-8),300)
  detail.finish(parent,'Regensen and Kirkegaard · fittings',point(34,-5),147)

  const street=new Work(),shop=new Work()
  factories(street,shop)
  street.finish(parent,'Købmagergade · works',point(57,-76),455)
  shop.finish(parent,'Købmagergade · yard fronts',point(57,-76),141)
}

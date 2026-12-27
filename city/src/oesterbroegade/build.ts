import type {Group} from 'three'
import {Batch} from '../geometry'
import {broadside} from '../letterpress'
import {Work} from '../mason'
import {dress} from '../models'
import {studies,type Study} from '../nyhavn/academy/casts'
import {hall,local} from '../nyhavn/academy/room'
import {pictureFrame,print,printMesh} from '../prints'
import dahl from '../../assets/nyhavn/KMS3363.jpg'
import {house} from './house'
import {former} from './mould'
import {axis,bay,centre,inn,mill,point,floor,yard} from './plan'
import {foot,plinths,salon,shelf} from './showroom'
import {hanging,lettering} from './signs'

// Reuse the museum studies already loaded for Charlottenborg. Their
// builder accepts positions and rotations in the Academy's own frame.
function casts(work:Work){
  const figures=studies()
  const yaw=Math.atan2(hall.dz,hall.dx)-Math.atan2(axis.dz,axis.dx)
  function add(name:Study,x:number,d:number,y:number,angle:number,scale:number){
    const [u,v]=local(point(x,d))
    figures.add(name,u,y-.001,v,angle+yaw,scale)
  }
  const [[x,d,,,h],[u,v,,,k]]=plinths
  add('KAS35',x,d,h+floor,2.117,.932)
  add('KAS335',u,v,k+floor,2.446,.95)
  // Two scales of Thalia, one with her mask just above the counter.
  add('KAS35',1.359,.734,foot,2.933,.667)
  add('KAS1513',4.084,.769,foot,3.396,1.008)
  add('KAS275',.611,2.317,shelf,1.323,1.03)
  add('KAS199',.608,5.451,shelf,1.748,.681)
  add('KAS615',1.611,6.886,shelf,2.796,1.181)
  add('KAS2120',4.321,6.866,shelf,3.022,.816)
  add('KAS255',7.709,4.364,shelf,-1.276,.643)
  figures.finish(work.group)
  const f=salon.back
  broadside(work,f,2.894,2.266,.048,.654,.938,[
    [97,'Thorvaldsens'],[74,'Gips-Afſtøbninger'],[47,'til Indtægt for Muſeet.'],[29,''],
    [73,'Dagen og Natten'],[-58,'à 5 Rbd. 3 Mk.'],[67,'De 4 Aarſtider'],[-58,'à 3 Rbd. 1 Mk.'],
    [31,''],[67,'Antonettis Enke,'],[61,'Øſtergade Nr. 13.']
  ])
  const panel=new Batch()
  pictureFrame(work,f,6.361,3.682,.022,1.204,.596,.07)
  print(panel,f,6.361,3.682,.099,1.202,.594,[0,.199,1,.873])
  printMesh(work,panel,dahl)
  for(const [id,x] of [['justice',1.132],['health',2.894],['wisdom',4.649]] as const)
    dress(f)(id,x,3.266,.055,0,.534)
  dress(salon.left)('fortitude',3.786,2.76,.051,0,.682)
  dress(salon.right)('health',-6.055,2.919,.051,0,.647)
}

export function buildOesterbroegade(parent:Group){
  house(parent)
  const salon=new Work()
  casts(salon)
  salon.finish(parent,'Gipsaftryk',centre,27)
  const signs=new Work()
  hanging(signs)
  lettering(signs)
  signs.finish(parent,'Skilte mellem Gaderne',inn,87)
  dress(mill)('fortitude',bay,2.428,-yard.depth+.273,0,.357)
  dress(mill)('urn',3.987,1.952,-yard.depth+.412,0,.693)
  dress(mill)('urn',2.99,1.043,-yard.depth+.431,0,.745)
  dress(mill)('urn',1.885,1.044,-yard.depth+.414,0,.612)
  dress(mill)('pail',bay-.371,.039,-2.611,.12,.996)
  dress(mill)('ladle',3.726,1.019,-3.216,1.48,1.151)
  return former(parent)
}

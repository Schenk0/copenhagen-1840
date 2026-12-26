import {barrow} from '../carts'
import {resident} from '../crowd'
import {errands} from '../errands'
import type {Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {stand} from '../placement'
import {awning,dockside,flax,hoist,pt,route,scenery,shed,yard} from './layout'
import {bridge,drop} from './staging'

function sawing(f:Frame,x:number,v:number){
  const put=stand(f),at=dress(f)
  put('lumber',x,v,.022)
  at('saw',x+.533,.973,v+.136,.151)
  at('axe',x-.741,.989,v-.034,-.329)
  put('pail',x+3.173,v-.314)
  onDuty(f.point(x+.172,v+1.013),f.point(x+.381,v+.112),3,'tend')
}

function converse(f:Frame,x:number,n:number){
  const p=f.point(x,n),q=f.point(x+1.046,n+.762)
  onDuty(p,q,4,'talk')
  onDuty(q,p,11,'watch')
}

function plankWalk(){
  const put=stand(yard)
  const p=bridge.point(39.825,1.441)
  resident(p,Math.atan2(bridge.dz,-bridge.dx),3,'watch',drop)
  onDuty(hoist.point(.374,-2.36),hoist.point(0,-1.462),11,'tend')
  onDuty(hoist.point(-1.419,-2.388),hoist.point(-1.32,-1.466),3,'tend')
  put('hawser',16.688,55.087,-.28,1.366)
  put('case',16.381,56.538)
  put('cask',16.211,57.418)
  put('ladder',-7.62,39.12)
  sawing(yard,-9.246,48.453)
  sawing(yard,21.268,22.932)
  converse(yard,13.553,34.118)
  barrow(pt(-8.495,59.961),-.231,'empty')
  errands(route([-15,16.3],[-6,16],[2,17],[12,17],[21,17],[26,20],[30,31],
    [29,49],[25,53],[20,51],[10,50],[8,53],[3,54],[-5,53],[-16,54],[-18.993,46],
    [-18.541,36],[-18.658,26],[-18.208,21]),[3,4,3,7,5,11,3,10,5,3],1.118,[0,3,5,8])
  errands(route([-20,57],[-20,75],[-17,83],[-9,85],[1,91],[9,92],[19,90],[25,84],
    [27,64],[22,59],[14,60],[7,57],[1,56],[-12,56]),[11,7,5,3,4,3,11],1.078,[0,3])
  // A pair of hands bringing the flats back towards the theatre store.
  const at=dress(scenery)
  stand(scenery)('table',9.833,-2.113,.011,1.19)
  at('pail',9.603,.951,-2.177,.306,.836)
  at('bundle',10.312,.96,-2.247,.018,.59)
  stand(scenery)('ladder',2.709,-2.262,.311)
  onDuty(scenery.point(10.21,-3.123),scenery.point(10.091,-2.059),7,'tend')
  converse(scenery,3.636,-4.571)
  errands(route([-7,92],[-8,104],[-9,113],[-5,119],[-4,123],[0,125],[16,125],[17,118],[16,109],[19,98],
    [21,93],[18,92],[9,97],[2,99]),[7,4,5,3,11,3],1.011,[0,4])
}

function stores(){
  const put=stand(yard)
  stand(awning)('table',15.427,-.544,-.036)
  dress(awning)('saw',15.381,.823,-.57,.087)
  for(const [x,v] of [[2.187,-10.841],[6.167,-24.531],[17.314,-11.682],[25.113,-25.148]]){
    put('cask',x,v,.283,1.255)
    put('cask',x+1.064,v-.065,-.124)
    put('tub',x+.194,v-.911,.417)
  }
  onDuty(awning.point(15.427,-1.342),awning.point(15,-.544),3,'tend')
  onDuty(awning.point(10.227,-2.093),awning.point(10.156,.128),11,'stoop')
  onDuty(awning.point(16.764,.961),awning.point(18.731,0),5,'watch')
  converse(yard,25.371,-20.71)
  converse(yard,-23.112,-32.753)
  put('pail',-25.116,-32.087)
  put('tub',-26.394,-31.963)
  barrow(pt(10.46,-30.623),-.318,'cargo')
  barrow(pt(4.693,-47.891),.539,'empty')
  errands(route([-4,-32],[-3,-24],[-3,-19],[0,-16],[7,-15.71],[18,-15.68],[25,-15.74],
    [30,-16],[31,-11],[29,-10],[21,-9],[11,-9],[-2,-9],[-7,-10],[-8.567,-14],[-8.462,-23],
    [-7,-38],[-3,-45],[11,-44],[21,-40],[27,-32],[24,-28],[16,-28],[5,-29]),[4,11,7,5,3,5,3,10],1.089,[1,5,7])
}

function ropewalk(){
  const put=stand(flax)
  for(const x of [3.636,26.843,51.477,69.145]){
    put('hawser',x,-2.617,.273,1.28)
    put('sack',x-.188,-3.789,.311,1.19)
    put('bundle',x-1.446,-3.656,.72)
  }
  onDuty(flax.point(.926,1.759),flax.point(1,0),3,'tend')
  onDuty(flax.point(51.126,1.767),flax.point(51,0),11,'watch')
  onDuty(flax.point(49.425,-1.957),flax.point(51.212,-2.316),5,'stoop')
  converse(flax,24.126,-3.411)
  errands([[-3,0],[-1,3],[6,3],[29,3.431],[51,3.11],[69,3.842],[74,2.638],[75,-2.677],
    [65,-5.338],[44,-6.488],[21,-5.427],[4,-6.576],[-2,-4.921]].map(([x,v])=>flax.point(x,v)),
    [3,11,3,5,4,7,11,3,4],1.043,[2,6])
}

function builders(){
  const put=stand(shed)
  sawing(shed,6.466,-10.774)
  put('ladder',11.536,-6.765)
  put('hawser',28.316,.381)
  put('cask',28.817,-.637)
  put('tub',28.794,-1.471)
  onDuty(shed.point(18.73,-3.353),shed.point(18.846,-2.478),11,'tend')
  onDuty(shed.point(11.917,2.284),shed.point(12,1.615),3,'stoop')
  converse(shed,4.676,1.216)
  converse(shed,33.769,4.776)
  onDuty(dockside.point(9.747,2.122),dockside.point(10.421,4.115),3,'tend')
  stand(dockside)('hawser',15.685,1.493,.154)
  stand(dockside)('roundwood',23.163,11.519)
  errands([[-4.161,0],[0,2.638],[7,2.896],[19,2.926],[28,2.991],[34,1.13],
    [35,-6],[34,-8.712],[29,-9.213],[17,-9.55],[4,-8.173],[.892,-8.638],[.844,-6.167],[.72,-4.077],[.847,-2.774],[-2,-1.231]].map(([x,n])=>shed.point(x,n)),
    [11,5,3,4,7,3,11],1.18,[1,3])
}

export function workday(){
  plankWalk()
  stores()
  ropewalk()
  builders()
}

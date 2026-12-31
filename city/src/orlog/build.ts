import type {Group} from 'three'
import {balcony} from '../anker77/altan'
import {anchorIsland} from '../anker77/yard'
import type {P} from '../geometry'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {anchorage} from './anchorage'
import {fitOut} from './christian'
import {hoist} from './crane'
import {berth} from './gangway'
import {bank,brad,centre,lofts,parade,quay,s} from './site'
import {armada,mastHouses,shipbuilding} from './ways'
import {artillery,deals,guard,lumberYard,magazine,ordnance,timberStores} from './yards'
import {bustle} from './labour'

export function buildOrlog(parent:Group){
  function district(name:string,point:P,near:number,build:(w:YardWork)=>void,far=734){
    const w={body:new Work(),trim:new Work()}
    build(w)
    w.body.finish(parent,name,point,far)
    w.trim.finish(parent,name+' · inventar',point,near)
    return w
  }
  district('Christiansholm',quay(77,59),156,w=>{
    artillery(w)
    hoist(w,false)
  },1148)
  district('Kuglegaarden',parade(0,39),166,ordnance)
  for(const i of [0,1]){
    district((i?'Nordre':'Søndre')+' Takkelagehuus',centre(lofts[i]),256,w=>{
      magazine(w,i)
      mastHouses(w,i)
    },982)
  }
  district('Ankerøen',bank.point(344,43),146,anchorIsland,528)
  district('Altanen',bank.point(254,-19),132,balcony,521)
  district('Kanonbåde',s(851,1367),171,w=>{
    deals(w)
    for(let i=0;i<3;i++)armada(w,i)
  })
  district('Kanonchalupper',s(1538,1205),219,w=>{
    for(let i=3;i<8;i++)armada(w,i)
  })
  district('Tømmerpladsen',[1723,-871],206,lumberYard)
  district('Gamle Magasiner',[1776,-1033],203,timberStores)
  district('Beddingerne',[1674,-1114],162,shipbuilding)
  district('Bradbænken',brad.point(62,-59),209,guard,1011)
  district('Mastekranen',brad.point(38,-6),132,w=>hoist(w,true),1478)
  const ship=district('Christian VIII',berth,145,fitOut,1111)
  // On deck the hull, backing and planks can cover nearly the
  // whole frame. Resolve their depth before shading the harbour.
  for(const group of [ship.body.group,ship.trim.group])for(const mesh of group.children){
    mesh.userData.depthFirst=true
    mesh.renderOrder=-4
  }
  district('Flaadens Leie',[1461,-1044],381,anchorage,996)
  bustle(district)
}

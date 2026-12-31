import {peblingeWillows} from './pil/site'
import {gateCrowns,placeGateTree} from './porte/approaches'
import {reformertTrees} from './reformert/plan'
import {faelledTrees} from './faelled/site'
import {udenforTrees} from './udenfor/site'
import {fruitTrees} from './backyards/layout'
import {gardenTrees} from './garden/site'
import {nordTrees} from './nordervold/site'
import {shoreTrees} from './langelinie/site'
import {strandgadeTrees} from './strandgade/site'
import {garnisonTrees} from './garnison/site'
import {kalleTrees} from './kalleboder/site'
import {borgerTrees} from './borgergade/site'
import {willows} from './udkant78/flats'
import {limes as guleLimes} from './gulepalae/plan'
import {fortLimes} from './frederik77/planting'
import {watchTrees} from './patrouille/site'
import {hospitalTrees} from './hospital/site'
import {krudtTrees} from './krudtloeb/site'
import {yardField,yardSurface} from './krudtloeb/grounds'
import {bankPatches,watchGrass} from './patrouille/hills'
import {shoreField} from './langelinie/grounds'
import {nyholmField} from './fladen/ground'
import {batteriTrees} from './batteri/site'
import {kalvebodTrees} from './kalvebod/site'
import {esplanadeField} from './oestervold/bank'
import {oestervoldTrees} from './oestervold/site'
import {westBanks} from './vestervold/grounds'
import {voldLevel,voldTrees} from './vestervold/site'
import {quintusTrees} from './quintus/site'
import {soelvgadeTrees} from './soelvgade/site'
import {vestreTrees} from './vestre/site'
import {country} from './glacis/country'
import {countryTrees} from './glacis/site'
import {exerciseTrees} from './exercise/site'
import {gateLawns,portTrees} from './porte/approaches'
import {orlogTrees} from './orlog/site'
import {fredTrees} from './frederiksstad/site'
import {citadelLimes} from './kastellet/plan'
import {nyboderTrees} from './nyboder/site'
import {royalLimes} from './amalienborg/site'
import {companyTrees} from './asiatisk/site'
import {wildersBank} from './wilders/site'
import {onBallast} from './wilders/earth'
import {christiansTrees} from './christians/plan'
import {schoolTrees} from './rasphus/school/site'
import {banks,poplars} from './christiansvold/grounds'
import {margin,lawns,rise as southBank,bankLevel as southLevel} from './christiansvold/site'
import {rasphusTrees} from './rasphus/site'
import {beds} from './christianshavn/grounds'
import {havnGrove} from './christianshavn/arbours'
import {frelsersTrees} from './frelsers/plan'
import {botanicalPlot,botanicalTrees} from './nyhavn/garden/plan'
import {embankment,bankGrass} from './defence/grass'
import {ground as holmGround} from './holmplads/ground'
import {apron} from './kongens/apron'
import {forecourt} from './porte/forecourt'
import {gates} from './porte/approaches'
import {north} from './gates/site'
import {approachRoads} from './groennelade/road'
import {hauserRoad} from './hauser/road'
import {customsRoad} from './toldvejen/road'
import {bankLevel} from './defence/bank'
import {rows} from './defence/avenue'
import {curtain,rampart} from './defence/site'
import {spiritLimes} from './spirit/plan'
import {sward} from './rosenborg/sward'
import {thicket} from './rosenborg/thicket'
import {limes,local,parkPlot} from './rosenborg/walks'
import {design,copses,lawn} from './rosenborg/meadow'
import {nikolajTrees} from './nikolaj/plan'
import {bourseTrees} from './boursePlan'
import * as T from 'three'
import { type P, Batch, along, dist, random } from './geometry'
import {harbourWalls} from './bulwark'
import {crossings} from './bridges'
import { grass } from './materials'
import { createTrees } from './trees'
import {tree as regensenTree,limes as churchyardLimes} from './trinity/site'
import {nyhavnTrees} from './nyhavn/plan'
import {latinTrees} from './latin/plan'
import {holmenLimes} from './holmen/plan'
import { paving } from './paving'
import { barrier, bridge, green, inside, ridges, water } from './world'

export function terrain() {
  const g = new T.Group(),
    turf = new Batch()
  g.add(paving)
  const outside=country(g)
  const west=westBanks(g)
  const walks=design()
  copses(walks)
  lawn(g,walks)
  const {grass:onBank,surface:bankCover}=embankment(g)
  const roads=[approachRoads(g),hauserRoad(g),customsRoad(g),holmGround(g),apron(g),forecourt(g,north),...gates.map(({f})=>forecourt(g,f))]
  const kitchen=beds(g)
  const south=banks(g)
  const updateBanks=bankGrass(g,watchGrass,west.grass,onBank,south.grass)
  const haven=(u:number,n:number)=>south.grass(u,n)??kitchen.grass(u,n)
  const updateGrass=sward(g,walks,onBank,([x,z])=>{
    if(x>650&&x<1190&&z> -1880&&z< -1335)return watchGrass
    if(x>789&&x<1346&&z< -1140&&z> -1820)return shoreField
    if(x>1576&&x<1826&&z> -1437&&z< -1006)return nyholmField
    if(z> -773&&x>1295&&x<1832&&(z<0||x<1668&&z<226))return yardField
    const meadow=outside.field([x,z])
    if(meadow)return meadow
    if(x>510&&x<818&&z< -1126&&z> -1566)return esplanadeField
    if(x< -26&&x> -858&&z>86&&z<741)return west.grass
    if(x>783&&x<1540&&z>75&&z<689)return haven
    if(x>134&&x<2110&&z> -1290&&z<965&&(x>1368||z>411))return south.grass
  })
  const updateShrubs=thicket(g,walks,onBank,[...kitchen.plants,...south.plants,...outside.plants,...west.plants,...bankPatches()])
  // The wide areas outside the four city gates have their own material,
  // rolling ground and plantings. Keep the banks on their survey datum.
  const outskirts=new Set(green.slice(23,32))
  for(const p of green){
    if(outskirts.has(p))continue
    if(p===green[60]||p===green[51]||parkPlot(p[0])||botanicalPlot(p[0])||wildersBank(p))continue
    for(const lawn of p===margin?lawns:[p])turf.surface(0xa6afaa,gateLawns(lawn),()=>.012)
  }
  for (const line of ridges) {
    if(line===ridges[1]||line===ridges[2]||line===ridges[7]||line===ridges[8])continue
    if(line===southBank||line===rampart||curtain.includes(line))continue
    // Sloping grass faces of the earthen defences.
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1],
        b = line[i],
        f = along(a, b),
        l = dist(a, b)
      for (const s of [-1, 1]) {
        turf.quad(
          0xd0d5aa,
          f.pos(0, 0.01, 12 * s),
          f.pos(0, 4.3, 1 * s),
          f.pos(l, 4.3, 1 * s),
          f.pos(l, 0.01, 12 * s),
          l / 6,
          2
        )
      }
      turf.quad(0xe0deb4, f.pos(0, 4.3, 1), f.pos(0, 4.3, -1), f.pos(l, 4.3, -1), f.pos(l, 4.3, 1), l / 5, 1)
      if (!bridge(f.point(l / 2, 0))) barrier([a, b])
    }
  }
  turf.mesh(g, grass)
  harbourWalls(g)
  const rnd = random(1645)
  crossings(g)
  // Clumps of pollarded trees and park avenues
  const treePoints: P[] = []
  for (const p of green) {
    if(outskirts.has(p))continue
    if(wildersBank(p)||p===green[60]||p===green[51])continue
    const X = p.map((q) => q[0]),
      Z = p.map((q) => q[1])
    const spacing = Math.max(...X) - Math.min(...X) > 630 ? 65 : 20
    for (let x = Math.min(...X) + 8; x < Math.max(...X); x += spacing) {
      for (let z = Math.min(...Z) + 6; z < Math.max(...Z); z += spacing) {
        const q: P = [x + rnd() * 7, z + rnd() * 8]
        if (
          Math.abs(x - 400) > 1550 ||
          Math.abs(z + 460) > 1600 ||
          !inside(q, p) ||
          rnd() < 0.48 ||
          bankLevel(q)!==undefined || voldLevel(q)!==undefined || southLevel(q)!==undefined ||
          parkPlot(q) || botanicalPlot(q) ||
          bridge(q) ||
          water.some((poly) => inside(q, poly))
        )
          continue
        if(p===green[32])placeGateTree(q)
        treePoints.push(q)
        barrier([
          [q[0] - 0.18, q[1]],
          [q[0], q[1] - 0.18],
          [q[0] + 0.18, q[1]],
          [q[0], q[1] + 0.18],
        ])
      }
    }
  }
  for(const {point:[x,z]} of bourseTrees){
    barrier([[x-.193,z],[x,z-.193],[x+.193,z],[x,z+.193]])
  }
  const planted=[...limes,...spiritLimes,...rows,...botanicalTrees,...havnGrove.filter(({at})=>(southLevel(at)??0)<3.05),...rasphusTrees,...schoolTrees,...poplars,...companyTrees,...nyboderTrees,...citadelLimes,...fredTrees,...orlogTrees,...portTrees,...royalLimes,...exerciseTrees,...countryTrees,...vestreTrees,...kalvebodTrees,...voldTrees,...quintusTrees,...nordTrees,...batteriTrees,...gardenTrees,...shoreTrees,...strandgadeTrees,...garnisonTrees,...krudtTrees,...kalleTrees,...borgerTrees,...hospitalTrees,...watchTrees,...faelledTrees,...udenforTrees,
    ...fruitTrees.map(([i,[at,scale]])=>({at,scale,height:scale*(.818+.116*Math.cos(i*19))})),...reformertTrees,...peblingeWillows,...gateCrowns,...fortLimes,...guleLimes]
  for(const {at:[x,z],scale} of planted){
    const r=scale*.162
    barrier([[x-r,z],[x,z-r],[x+r,z],[x,z+r]])
  }
  const groves=[...treePoints,regensenTree,...churchyardLimes,...holmenLimes,...latinTrees,...nyhavnTrees,...nikolajTrees,...frelsersTrees,...christiansTrees,...soelvgadeTrees,...oestervoldTrees]
  // The southern groves stand beyond the walking limit. Leave them out
  // of the street collision and avenue indexes.
  const trees=createTrees(groves,[...planted,...willows])
  g.add(trees.group)
  // Use the same metre grid as the verge, paths and cart ruts. Solid red
  // is outside the country sheet, where the normal paving takes over.
  function surface(p:P):'grass'|'dirt'|undefined{
    if(onBallast(p))return 'dirt'
    const yard=yardSurface(p)
    if(yard)return yard
    if(parkPlot(p))return walks.grass(...local(p))?'grass':'dirt'
    for(const road of roads)if(road(p))return 'dirt'
    if(bankLevel(p)!==undefined)return bankCover(...local(p))
    const pressure=outside.wearAt(...p)
    if(pressure<255)return pressure<117?'grass':'dirt'
  }
  return {group:g,surface,horizon:trees.horizon,avenues:[...groves,...planted.map(t=>t.at),...bourseTrees.map(t=>t.point)],update(p:P){
    trees.update(p)
    updateGrass(p)
    updateBanks(p)
    updateShrubs(p)
    outside.update(p)
  }}
}

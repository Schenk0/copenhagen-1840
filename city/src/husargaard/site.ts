import {turn} from '../faelled/site'
import {look} from '../gates/site'
import {stores as road} from '../groennelade/site'

export const reel=turn(road,-36.961,10.837,1.837)
export const coach=turn(road,160.952,-35.217,.119)
export const axle={x:.166,y:1.145,z:.78}
export function windingAt(time:number){
  const phase=time*2*Math.PI/9.517
  return {phase,angle:4*(phase-Math.sin(phase))}
}

export const roadViews=[
  look('Garn til Søetaten',road.point(-30.47,12.62),reel.point(-.329,-.591),1.277,
    'An 1837 report counted some 400 people spinning for the Navy in Nyboder. Here we imagine the yarn brought back to the sailcloth works. Watch the crank as the skein takes shape.'),
  look('En Tur til Strandveien',road.point(157.178,-40.167),coach.point(1.263,-.166),1.591,
    'The road north led along the Sound towards summer houses and the woods. The family waving goodbye at the gate is imagined.')
]

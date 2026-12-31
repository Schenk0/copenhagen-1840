import type {Group} from 'three'
import {hens} from '../backyards/domesticMotion'
import {promenade} from '../company'
import {players} from '../garden/play'
import {dist} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import type {Work} from '../mason'
import {dress} from '../models'
import {home,inside,rows,type Row} from '../nyboder/site'
import {stand} from '../placement'
import {runoff} from '../traffic'
import {drying} from './drying'
import {rinse} from './rinse'

// The odd seams run between paired windows. The even seams have two
// doors, one on either side. Keep the wash off these approaches.
const laundry=[
  [2,7],[7,3],[11,7],[15,3],[18,3],[21,9],[23,5],
  [24,11],[25,3],[25,13],[26,11],[27,19],[30,11],
  [32,11],[33,7],[35,21],[35,11],[36,5],[42,7],[47,5],[52,7]
]

export function households(w:Work,block:Row[]){
  const cloth=new MarketCloth()
  for(const [id,[seed,joint]] of laundry.entries()){
    const row=rows[seed]
    if(!block.includes(row))continue
    const x=row.width*joint/row.count
    drying(w,cloth,row,x,id)
    if(id%3===0){
      const f=row.f
      stand(f)('wicker',x+.371,.65,.11,1.173)
      dress(f)('rugs',x+.378,.36,.65,.043,.982,0,0,0x89969a)
    }
  }
  cloth.mesh(w.group)
  for(const [index,u,n] of [[24,76.32,1.823],[26,87.7,1.89],[30,33.21,1.98],
    [33,42.736,1.79],[35,210.743,1.881],[18,56.699,1.932]]){
    const row=rows[index]
    if(block.includes(row))hens(w,row.f,u,n,index*.659)
  }
}

// The existing errands run along the opposite side. These pairs keep to
// the clear half of the cartway and slow to talk near the cottage doors.
function returning(row:Row,seconds:number,parties:Parameters<typeof promenade>[2]){
  const n=row===home.l?4.897:4.126
  const p=row.f.point,end=row.width-5
  promenade([p(4.713,n+.443),p(7,n-.14),p(end*.21,n+.184),p(end*.38,n-.313),
    p(end*.64,n-.404),p(end*.866,n-.318),p(end-2,n+.091),p(end,n+.504),
    p(end+.621,n+1.317),p(end-2,n+1.942),p(end*.666,n+1.693),
    p(end*.38,n+1.914),p(end*.18,n+1.531),p(7,n+1.741),p(4.621,n+1.417)],seconds,parties)
}

export function streetLife(parent:Group){
  const l=inside(home.l),r=inside(home.r)
  const wash=rinse(parent,r)
  runoff([r.point(3.62,2.184),r.point(3.013,1.843),r.point(2.712,1.241)])
  onDuty(l.point(2.713,1.533),l.point(4.652,1.661),7,'talk')
  onDuty(l.point(3.704,2.472),l.point(2.713,1.533),19,'watch')
  stand(l)('waterPail',2.021,.651,.194)
  onDuty(l.point(22.7,1.948),l.point(24,.718),3,'stoop')
  onDuty(l.point(23.103,.688),l.point(22.7,1.948),16,'talk')
  const d=rows[36].f
  onDuty(d.point(13.962,2.081),d.point(15.96,2.618),4,'talk')
  onDuty(d.point(15.122,2.407),d.point(13.962,2.081),7,'browse')
  stand(d)('wicker',13.891,.676,.104)

  returning(home.l,224,[
    {at:11.75,clothes:[11,5]},{at:47,clothes:[19]},{at:82.76,clothes:[3,7],pause:[94,7.77]},
    {at:109,clothes:[4]},{at:175,clothes:[8]},{at:212,clothes:[19,6]},{at:242,clothes:[5]}
  ])
  returning(rows[26],249,[
    {at:7.74,clothes:[3]},{at:44,clothes:[5,8]},{at:79.74,clothes:[19]},
    {at:115,clothes:[11,7],pause:[130,4.633]},{at:174,clothes:[4]},
    {at:208.3,clothes:[6]},{at:245.1,clothes:[19,3]},{at:276,clothes:[2]}
  ])
  returning(rows[36],357,[
    {at:2.74,clothes:[3,7]},{at:38,clothes:[19]},{at:57,clothes:[6,19]},{at:114,clothes:[3]},
    {at:168,clothes:[4,8]},{at:206,clothes:[5]},{at:249.4,clothes:[17]},
    {at:331,clothes:[19,11]},{at:381,clothes:[2,5]},{at:413.2,clothes:[19]}
  ])

  // Reuse the garden players' throw on the broad margin beyond the wash.
  const a=r.point(17.184,9.663),b=r.point(17.184+dist(players[0],players[1]),9.663)
  onDuty(a,b,8,'throw')
  onDuty(b,a,17,'catch')
  return {wash,players:[a,b]}
}

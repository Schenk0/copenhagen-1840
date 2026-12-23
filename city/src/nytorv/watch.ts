import {resident} from '../crowd'
import type {Chapel} from '../latin/craft'
import {sides} from '../mason'
import {sentryBox} from '../sentry'
import {rod} from '../moulding'
import {groundContact} from '../traffic'
import {gateHeading,gatehouse,pt,side} from './site'

export function watch(w:Chapel){
  // Rørbye places the box against the right hand pier as seen from
  // Hestemøllestræde, with a ladder leaning beside the sentry.
  sentryBox(w.body,gatehouse,gateHeading)
  resident(pt(37.128,-44.539),gateHeading-.661,25,'sentry')
  const f=side(39.451,-44.478,-1,0)
  const p=(u:number,t:number)=>f.pos(u+.231*t,1.911*t,.661-.612*t)
  for(const s of sides)rod(w.trim.wood,0x684730,p(.237*s,0),p(.237*s,1),.038,6)
  for(let j=1;j<=6;j++)rod(w.trim.wood,0x856548,p(-.26,.15*j),p(.26,.15*j),.024)
  groundContact(f.point(0,.633),gateHeading+.32,.729,.327,.687)
}

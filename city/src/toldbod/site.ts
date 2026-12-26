import {axis} from '../amalienborg/site'
import {along,type P} from '../geometry'
import {house,rectangle} from '../holmen/yard/plan'
import {stocks} from '../holmen/yard/slips'

// Sterm's plate of St Annæ Øster has the harbour at the bottom.
// Keep x along Amaliegade, with v increasing towards the roadstead.
export const q=(x:number,v:number)=>axis.point(x,-v)
export const road=(...path:P[])=>path.map(p=>q(...p))
const block=(a:number,b:number,y:number,d:number)=>house(q(a,y),q(b,y),d)
export const dock=along(q(0,0),q(1,0))
export const peymann=[block(-230,-188,112.3,21.58),block(-175,-132,112.3,21.58)]
export const shed=house(q(-257.5,110),q(-257.5,146),8.5)
export const weigh=block(-274,-268,132,11)
export const joiner=block(-84,-48,107,9)
export const tars=block(-119,-103,108,10)
export const store=block(73,24,119,11)
export const hulk=block(105,119,108,9)
export const way={...stocks,f:along(q(-21.7,151),q(-21.7,211))}
export const slip=rectangle(way.f,-.8,way.shore,way.edge,-way.edge)
export const blue=block(137,181,111,20.64)
export const yellow=block(188,249.6,117.5,16.75)
export const red=block(262.7,309.7,110.9,22.72)
export const tower=block(278,294.4,133.62,13.3)
export const bond=block(322.66,402.5,115.7,16.5)
export const officeRow=[block(335.79,356.3,10.96,12.7),block(356.3,383.8,10.96,11.67),
  block(390.3,434,10.96,14.2),block(455.5,493,10.96,10.36)]
export const cottage=house(q(457,54.2),q(457,33.2),10)
export const cellar=house(q(503.5,21.3),q(558.28,95.3),10.32)
export const covered=block(501.4,463.3,77,13)
export const smithy=block(347,314,63,12.2)
export const rails=[house(q(308.26,23.4),q(308.26,70.4),.46),house(q(308.26,80.8),q(308.26,102.9),.46),
  house(q(411.32,25.3),q(411.32,57),.32),house(q(411.32,66),q(411.32,100.8),.32),house(q(411.32,110.45),q(411.32,135.6),.32)]
export const customs=block(490.8,560.8,101.7,13.42)
export const head=block(512.3,539.3,115.12,1.31)
export const arcade=block(539.3,512.3,120.9,4.47)
export const piers=[0,5.4,10.8,16.2,21.6,27]
export const gate=house(q(563,73.64),q(551,57.57),7.12)
export const guard=house(q(573,99),q(566.5,79.8),5.87)
export const cranes=[[-155,152.1],[18.6,149.22],[237,148.72],[369,148.52],[508.45,147.44]] as const
export const scale=block(445.6,457.9,102.7,8)
export const columns=[0,6.15,12.3]

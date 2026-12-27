import {promenade} from '../../company'
import {point} from './site'

// Along the school frontage, then past the mouth of the canal.
// Two of the pairs stop to talk while traffic passes behind them.
export function crossing(){
  promenade([
    [25.39,-9.24],[34.712,-10.51],[46.39,-12.124],[54.883,-12.7],
    [58.473,-13.46],[59.131,-17.02],[57.358,-20.127],[50.91,-20.584],
    [38.273,-19.93],[27.591,-17.358],[19.65,-10.28],[18.243,-7.73],[20.16,-6.451]
  ].map(([x,z])=>point(x,z)),76,[
    {at:26.427,clothes:[4,8],pause:[26.83,10.64]},
    {at:41.73,clothes:[12]},
    {at:55.36,clothes:[6,19]},
    {at:72.258,clothes:[9]},
    {at:7.217,clothes:[5,3],pause:[45.31,7.88]}
  ])
}

import type {Group} from 'three'
import {street} from '../groennelade/road'
import {local} from '../orlog/site'
import {delivery,drain,front,stop} from './site'

export function customsRoad(parent:Group){
  const lane=street(parent,front,[[-56,10],[-45,3.8],[-34,-3],[-24,-2],[-16,4.2],
    [53,4.2],[77,2.4],[93,2.8],[92,15.2],[53,20.8],[35,34.4],[-14,31],[-49,29.8]],1736)
  // The gate narrows to a single file. Light carriages pull over to the
  // trees while provision carts turn across from the head of Amaliegade.
  lane.road(2.71,[-54,17.4],[-19,19.1],[9,20.873],[32,19.342],
    [52,15.162],[69,10.944],[88,8.739],[96,7.44])
  const along=(f:typeof front,x:number)=>local(front,f.point(x,0))
  lane.road(1.43,[-24,22.72],[-9,26.084],[1.31,28.96],along(stop,-2),along(stop,4.9),
    [27.64,23.06],[43.34,17.625])
  lane.road(1.898,[-32,-1],[-24,10.6],[-16,15.121],[-1.3,18.611],
    along(delivery,-2),along(delivery,4.6),[28,12.549],[48,13.55])
  lane.patch(26.357,drain+2.07,6.937,1.589,-.063,'#cb3e63')
  lane.patch(-3.18,26.691,6.821,2.317,.086,'#d33e55')
  return lane.finish('Toldbodvejen · hjulspor')
}

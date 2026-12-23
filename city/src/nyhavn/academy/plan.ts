import {foundations} from '../../courts'
import type {District} from '../../district'
import {stop} from '../../holmen/yard/plan'
import {at} from '../garden/plan'
import {arch,corridor,floor,point} from './room'
import {across,axis,canal,fence,front,gallery,recess,rooms,service,shed,stair} from './site'

function gateway(){
  const [south,north]=foundations(front)
  const {start,near,far}=corridor
  return [south,[...north,point(arch,far),point(start+.371,far),point(start+.371,near),point(arch,near)]]
}

export const academy:District={
  sites:[{name:'Charlottenborg',x:526,z:-316,omit:['Øster:271'],
    footprints:[...gateway(),...foundations(canal),...foundations(service),gallery.p,rooms.p,stair.p,shed.p,...fence.map(f=>f.p)]}],
  visits:[
    stop('Charlottenborg',at(-57.129,77.315),at(recess,axis),6.891,
      'The palace houses the Royal Danish Academy of Fine Arts. The stair on the left inside the arch leads up to the cast hall. Visitors also came to see Bertel Thorvaldsen’s sculptures under the copper cupola across the court.'),
    {...stop('Antiksalen',point(-1.36,7.436),point(6.332,4.14),2.441,
      'Here students learned to draw from plaster. In 1819 the Academy ordered a cast of a horse’s head from the Parthenon. This display imagines the room using casts from Statens Museum for Kunst. Step onto the balcony to see Kongens Nytorv.'), height:floor},
    stop('Maleren i baggården',at(-.923,99.084),at(-2.273,100.255),1.283,
      'Look past the easel at the pump, old tubs and sheets, then back at the panel. This scene imagines an Academy student copying Frederik Sødring’s 1828 study of a back yard here. The artist in the square studies a view by Albert Küchler.')
  ],
  passages:[
    [at(-57.129,77.315),at(-44.511,axis),at(-29.817,axis),at(across,axis),at(10.726,axis)],
    [at(-3.235,32.513),at(across,42.309),at(across,axis),at(across,99.643),at(-9.798,99.659)]
  ]
}

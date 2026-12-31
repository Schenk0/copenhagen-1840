import type {District} from '../district'
import {look} from '../gates/site'
import {frame} from '../geometry'
import {rectangle} from '../holmen/yard/plan'

export const anna=frame([731,-544],Math.cos(.39),Math.sin(.39))
export const vand=frame([-274.57,178.52],Math.cos(.601),-Math.sin(.601))
const a=anna.point,v=vand.point
export const booth=frame(a(47.86,-40.13),anna.dx,anna.dz)
// Rosenberg's long north wall faced the open ground behind the choir.
// The skew south side continues the party wall on parcel 107.
export const coachHouse=[a(-31.29,-76.955),a(-15.053,-82.736),a(-21.22,-90.68),a(-37.69,-82.91)]

export const smaahandel:District={
  sites:[
    {name:'Ligvognshuset',x:a(-26,-83)[0],z:a(-26,-83)[1],omit:[],footprints:[coachHouse]},
    {name:'Slagterboden',x:booth.x,z:booth.z,omit:[],footprints:[rectangle(booth,-2.011,2.011,-1.303,1.519)]},
  ],
  visits:[
    look('Sankt Annæ Plads',a(53.196,-33.179),a(47.459,-39.885),1.463,
      'The butcher’s widow kept her pitch opposite Amaliegade. A licence granted to Niels Svendsen in 1794 protected it for half a century. The hills of paving stone here earned the square a nickname, “Danish Switzerland”.'),
    look('Vandkunsten',v(16.572,.219),v(6.928,1.411),1.117,
      'Only the name of the old waterworks survives. Neighbours could buy fruit and vegetables on this little square. The baskets and handcarts here imagine a Wednesday morning between Gåsegade and Rådhusstræde.'),
    look('Store Strandstræde',[572.57,-407.803],[548.835,-392.105],3.08,
      'A pair of spectacles went missing on the way from Garnisonspladsen to Kongens Nytorv. The owner wrote only “Strandstræde”. We take the larger of the two streets with that name. Watch for the cabmen where it opens onto Nyhavn.')
  ],
  passages:[
    [v(-35,-4),v(-21,-3),v(-12,-1),v(12,-1),v(22,-1),v(35,-4)],
    [a(-126,-43),a(-36,-43),a(-31,-47),a(-2,-49),a(36,-49),a(53,-49),a(58,-36),a(129,-36)],
    [a(48,-6),a(48,-29),a(52,-36),a(53,-43),a(52,-50)],
  ],
}

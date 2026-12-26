import type {District,Site} from '../district'
import {foundations,type Wing} from '../courts'
import {look} from '../gates/site'
import {type P} from '../geometry'
import {pt,portal,corners,silver,silverReturn,west,wallReturn,shortArm,secondArm,route,school,drillHall,smiths,
  prison,gaol,chapel,gateWard,prisoners,infirmary,surgeons,officers,laundry,baths,depot,sheds,sailcloth,
  partitions,prisonWalls,soelvgadeTrees} from './site'

function site(name:string,[x,z]:P,id:number,wings:Wing[],extra:P[][]=[]):Site{
  return {name,x,z,omit:['Sankt Annæ Vester:'+id],footprints:[...wings.flatMap(foundations),...extra]}
}
const gate=portal.w/2
export const soelvgade:District={
  sites:[
    site('Sølvgades Kaserne',pt(56,24),421,[silver,silverReturn,west,wallReturn,shortArm,secondArm,portal,
      ...corners,school,drillHall,...smiths],partitions.map(h=>h.p)),
    site('Stokhuset',pt(113,225),487,[prison,gaol,chapel,gateWard,prisoners],prisonWalls.map(h=>h.p)),
    site('Garnisons-Hospitalet',pt(190,123),476,[infirmary,surgeons,officers,laundry,...baths],
      soelvgadeTrees.map(([x,z])=>[[x-.271,z],[x,z-.271],[x+.271,z],[x,z+.271]])),
    site('Det militære Varedepot',pt(206,184),477,[depot,...sheds]),
    site('Søetatens Seildugsfabrik',pt(189,283),478,sailcloth)
  ],
  visits:[
    look('Sølvgades Kaserne',portal.f.point(gate,23.529),portal.f.point(gate,-5),8.163,
      'The two barracks meet at a ceremonial gateway. Look for red dormered roofs and the royal cipher over the arch.'),
    look('Sølvfløjen',pt(72.809,39.176),pt(38,1),7.968,
      'The inward turns of the two long wings give the barracks the shape of two letters F. A diagonal lane cuts between them.'),
    look('Voldfløjen',pt(20.717,94.318),pt(12.725,35.422),7.162,
      'Look down Øster Voldgade between the rampart and the ranks of windows in the infantry barracks.'),
    look('Gymnastikhuset',pt(104.312,139.643),pt(56.239,141),3.161,
      'Exercise equipment under the rampart. The regiments shared this ground with a school for the children of non-commissioned officers.'),
    look('Stokhuset',prison.f.point(40.067,13.674),prison.f.point(26.234,0),3.941,
      'Men sentenced to forced labour were held here. A low street wing and high walls concealed crowded prison rooms behind.'),
    look('Stokhusgaarden',pt(126.31,216.14),pt(101.262,218.55),3.514,
      'The yard between the gatehouse, the prison block and the building that housed the chapel. Access to this enclosed ground was controlled.'),
    look('Rigensgade',pt(224.155,84.083),pt(211.62,119),4.638,
      'The old woollen manufactory became a military hospital in 1818. Pass through the second arch into its shaded court.'),
    look('Rekonvalescentpladsen',pt(193.877,119.216),pt(175.82,106.4),3.571,
      'Three lines of trees shaded the hospital yard. The surgery occupied a parallel range across the court.'),
    look('Varedepotet',pt(218.159,229.24),pt(211,194),4.841,
      'The army’s supply depot stands next to the hospital. Behind the street range a lane runs past the stores.'),
    look('Seildugsfabriken',pt(184.112,297.765),pt(192.262,282.511),2.882,
      'Across Stokhusgade the navy had a sailcloth works. Imagine the scale of the bolts of cloth needed to fit out a ship.')
  ],
  passages:[
    [portal.f.point(gate,17),portal.f.point(gate,-7),...route([26,10],[64,34],[88,52],[97,57],[108,82],[102,121],[93,161])],
    [prison.f.point(27.18,13),prison.f.point(27.18,-16)],
    [chapel.f.point(12.418,8),chapel.f.point(12.418,-14)],
    [infirmary.f.point(36.98,7),infirmary.f.point(36.98,-35),pt(182.232,94.621)],
    route([219,232.728],[199.421,232.728],[198.933,221.813],[195.916,173.661],[196,158.393]),
    route([220,276.612],[197,276.612],[174,270],[173,249]),
    route([103.791,255],[157.197,250],[220,251])
  ]
}

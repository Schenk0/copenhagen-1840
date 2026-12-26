import type {District} from '../district'
import {look} from '../gates/site'
import {beach,dairy,eels,factory,flats,hay,milk,mill,millBase,nursery,plots,reed,shelter,shore,well,works} from './site'

export const udenfor:District={
  sites:[
    {name:'Strandlodden',x:beach.x,z:beach.z,omit:[],footprints:shelter.walls},
    {name:'Store Mølle',x:mill.x,z:mill.z,omit:[],footprints:millBase},
    {name:'Limfabriken',x:works.x,z:works.z,omit:[],footprints:factory},
    {name:'Mælkeboden',x:dairy.x,z:dairy.z,omit:[],footprints:milk.walls}
  ],
  visits:[
    look('Amagerkålen',plots.point(-.114,-6.39),plots.point(-6.481,4.482),1.126,
      'Wednesday is market day in town. Between the rows a cart waits for the next baskets of greens. These beds and the garden workers are imagined.'),
    look('Strandlodden',beach.point(-4.029,-18.427),beach.point(0,-.214),1.924,
      'Follow the open bay through the thatch and out to the water. This imagined fishing shed marks the narrow strip between the fields and Kalvebod Strand.'),
    look('Aaleruserne',eels.point(15.332,.68),eels.point(-6.631,2.516),1.743,
      'The walk narrows to a grassy point. The nets, drying poles and fishing crew suggest small shore fisheries along the shallow coast.'),
    look('Store Mølle',mill.point(6.408,34.091),mill.point(0,0),9.672,
      'The whole timber house of a post mill can turn on its central post. This mill burned in 1844. The taller Dutch mill familiar from later views came afterwards.'),
    look('Limfabriken',works.point(-6.093,18.671),works.point(.044,-2.337),3.116,
      'Holmblad’s glue works stood outside Amagerport. Walk through the open drying house and inspect the amber sheets on the frames. The arrangement of the yard is imagined.'),
    look('Ved Stadsgraven',reed.point(.684,-11.262),reed.point(-2.127,3.682),1.567,
      'Reeds saved from the winter cutting are being sorted into bundles for thatchers. The low bank gives a long view back to the city defences.'),
    look('Gartnerens Lod',nursery.point(4.16,15.177),nursery.point(-6.635,.861),1.148,
      'A second kitchen garden opens into an orchard. The shelter for young plants, rows and fruit trees are an interpretation of the small cultivated plots on Amager.'),
    look('Enge ved Fælleden',hay.point(12.232,14.61),hay.point(-2.482,2.317),1.514,
      'The open ground supplied fodder as well as pasture. Follow the little road between the loads of cut grass. The timing of this early cut is an estimate.'),
    look('Rørskæret',shore.point(-3.941,7.439),shore.point(.316,15.407),1.124,
      'A boat lies at the margin of the old moat. Follow the bank to see how little land separates the track from the water. The landing is imagined.'),
    look('Vanding paa Fælleden',well.point(3.143,12.514),well.point(-.84,0),1.964,
      'The long beam acts as a counterweight, lifting a bucket from the well. This reconstructed watering place serves the animals on the common.'),
    look('Fladerne',flats.point(-7.176,8.941),flats.point(3.142,-.711),2.147,
      'The 1841 plate calls the wet low ground Fladerne. Flexible rods from pollarded trees made useful hurdles. The working shelter and its exact location are imagined.'),
    look('Mælkeboden',dairy.point(-3.628,13.221),milk.f.point(-.571,.311),1.911,
      'After the long walk across the common, step into the shade of the dairy. This small open shed and its summer milking scene are conjectural.')
  ],
  passages:[
    [[1157,827],[1157,851],plots.point(0,8),plots.point(0,-9),[1176,875]],
    [[1137,912],[1124,929],beach.point(0,-12),beach.point(0,10),[1083,960]],
    [[1083,960],[1083,989],[1081,995],[1052,1001],[1024,1006],[992,1007]],
    [[1282,811],[1290,829],[1305,840],[1309,856],[1311,871],[1329,882],[1348,872]],
    [[1292,936],works.point(0,12),works.point(0,-15),works.point(-14,-16),[1342,958]],
    [[1282,811],[1293,788],[1301,763],reed.point(-3,-8),reed.point(3,8)],
    [nursery.point(0,11),nursery.point(0,-11),[1504,802],[1523,817]],
    [[1472,934],[1510,949],[1546,963],[1579,970],hay.point(0,1),[1618,966],[1663,958]],
    [[1667,614],[1685,587],shore.point(-5,-1),shore.point(7,1),[1728,572]],
    [[1812,680],[1859,656],well.point(-7,-6),well.point(-7,3),well.point(-3,6),[1880,602]],
    [[1991,818],[2016,792],[2057,781],[2083,742],flats.point(0,-14),flats.point(0,-2),[2103,711]],
    [[2046,971],dairy.point(-14,9),dairy.point(-10.44,9),dairy.point(-8,3),milk.f.point(0,7),milk.f.point(0,-6),[2094,1005]]
  ]
}

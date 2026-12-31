import {along,frame,type Frame,type P} from '../geometry'
import {box,line,turn} from '../faelled/site'
import {waysideHomes,waysideTracks} from './waysidePlan'
import {cape,coast} from '../langelinie/site'
import {drives} from '../glacis/site'

const {PI}=Math
function plot(f:Frame,x:number,n:number,w:number,d:number,a=0){
  const front=turn(f,x,n,a)
  return {f:front,w,d,p:box(front,0,0,w,d)}
}

// The two control points either side of plot 109 come from the same
// lake edge as the terrain and carriage road in scripts/fields.py.
const strandvej=drives[2]
export const road=along(strandvej[5],strandvej[6])
export const r=road.point
export const strandvejPasture=[...r(-143,-32),9.46]
export const picture=turn(road,-41,9.443,1.391)
export const pump=turn(road,-8.65,5.94,.37)
export const rosendal=plot(road,9,-14.486,25.886,11.042)
export const arcade=turn(road,-8.562,-9.421)
export const others=[
  plot(road,-32.584,-12.941,16.33,7.194),plot(road,-50.322,-13.68,16.81,8.059),
  plot(road,-79.864,-12.14,18.023,6.884),plot(road,-95.244,-13.379,11.914,7.647),
  plot(road,-94.62,-28.217,16.4,6.651,PI*.49),plot(road,23.522,14.446,10.864,7.451,PI),
  plot(road,53.674,-17.628,20.232,8.486),plot(road,91.78,-15.936,20.106,9.081,.144),
  plot(road,40.602,14.273,16.127,8.18,PI+.031)
]
// The east bank, above the waterline, at the end of the morning walk.
export const bank=along([-27.243,-1959.64],[9,-2020])
export const b=bank.point
export const retreat=[plot(bank,-17.887,-26.48,15.326,8.01),plot(bank,-45.347,-27.25,18.954,7.126,.31),
  plot(bank,-112.74,-32.928,14.18,7.236),plot(bank,-126.694,-39.827,11.96,5.846,1.613)]

// Army graves on the other side of the road from the naval ground.
// Two open cross walks leave the old avenue and the lodge unobstructed.
export const burial=along([508,-1819.104],[555,-1834.771])
export const g=burial.point
export const keeper=plot(burial,-21.74,9.17,13.85,6.93,PI)
export const thicket=along([439,-1947],[510,-1954])
export const t=thicket.point

// The two wings meet at a protected corner. The old road passes to
// their east before turning north across the meadow to Classens Vænge.
export const school=frame([646,-1952],-.965925826,-.258819045)
export const s=school.point
export const wings=[plot(school,0,0,43.83,13.14),plot(school,15.345,19.86,26.58,13.14,PI/2)]
export const grass=along([581,-1699],[642,-1733])
export const m=grass.point
export const ridge=along([833,-1934],[964,-1903])
export const ridgePath=line(ridge,[-17,28],[-13,0],[12,-2],[42,2],[60,7],[87,7],[120,2],[145,3])
export const shelter=along([1036,-1931],[1076,-1911])
export const a=shelter.point
export const landing=along([1141,-1910],[1190,-1861])
export const l=landing.point

export const homes=[rosendal,...others,...retreat,keeper,...wings,...waysideHomes]
export const lakeside=line(bank,[-178,-8],[-142,-9],[-121,-7],[-87,-6],[-46,-9],[-22,-8],[0,-8],[18,-9],[29,-6])
export const cemetery=line(burial,[0,-11],[0,2],[0,27],[0,53],[0,78])
export const hedge:P[]=[g(0,78),[465,-1900],[460,-1922],t(13,-6),t(3,-4),t(-9,-7),[418,-1965],[386,-1974]]
export const promenade:P[]=[[769,-1978],[804,-1969],[847,-1962],[898,-1943],[957,-1927],[992,-1913],
  a(-21,-3),a(-9,-1),a(0,1.247),a(8,1.626),a(16,3),[1057,-1930],[1062.528,-1925.274],[1067.62,-1921.04],[1083,-1911],l(-36,-9),l(-17,-2),l(-4,1),l(13,1),l(25,-7),[1158,-1829]]
export const cut:P[]=[[456,-1789],[493,-1765],[527,-1739],m(-22,-7),m(-8,-4),m(8,-5),m(19,-8),
  [634,-1726],[681,-1764],[692,-1803],[684,-1831],[675,-1886]]
export const causeway=[b(29,-6),b(53,-6),b(64,-7),r(-181,8.56),r(-115,8.56),r(-69,8.56),r(-49,8.56)]
export const yardRoad:P[]=[r(-8.57,-5.911),r(-8.53,-10.77),r(-10.4,-15.31),r(-11.5,-18.54),
  r(-13.68,-22.62),r(-16.88,-26.91),r(-11.13,-38.12),r(-33,-39.55),r(-73,-41.8),r(-101,-46),
  r(-127,-51.33),r(-166,-52.44),[50,-2066],[90,-2030],[130,-2015],[172,-1988],[202,-1971],[241,-1957],[291,-1924]]
export const landingWay:P[]=[[1101,-1856],[1083,-1846],...cape,[1083,-1911]]
export const strandvejTracks:P[][]=[
  lakeside,cemetery,hedge,promenade,cut,
  [b(0,-8),b(-1,-18),b(7,-32),[19,-1943],[49,-1926],[90,-1918],[142,-1929],[151,-1940]],
  [b(-139,-9),b(-137,-29),b(-132,-46),[63,-1836],[98,-1845],[173,-1888],[185,-1914]],
  [[258,-1862],[245,-1859],[218,-1857],[183,-1812]],
  [[231,-1881],[237,-1896],[258,-1901],[291,-1924],[338,-1951],[386,-1974]],
  line(road,[-103,6],[-80,5.47],[-51,5.33],[-31,5.72],[-25,5.147],[-18,7.83],[-12,8.61],[-7,8.64],[3,7],[44,6],[76,4]),
  [r(-8.56,0),r(-8.56,-9),r(-9.24,-15),r(-17,-27),r(-9,-38),r(29,-38),r(41,-19),r(40,0)],
  line(burial,[-30,27],[-7,27],[11,27],[50,27],[59,27],[90,25]),
  [g(-30,27),[455,-1851],[431,-1898],[411,-1926],t(-9,-7)],
  [[402,-1858],[383,-1876],[352,-1917],[338,-1951]],
  [g(59,27),[584,-1889],s(0,32),s(0,14),s(0,9.3)],
  [[489,-1884],[518,-1895],[536,-1899],[549,-1894],[556,-1881],[584,-1889],[599,-1925],s(26,39),s(8,41),s(-7,42),s(-31,27),[698,-1924],[719,-1910]],
  [t(13,-6),[487,-1943],[509,-1966],[571,-1970],s(45,28),s(26,39)],
  [[715,-1882],[755,-1902],[776,-1944],[804,-1969]],
  [[551,-1821],[564,-1797],[579,-1764],m(10,8),m(8,-5)],
  [m(8,-5),[619,-1683],[641,-1669],[682,-1702],[728,-1741],[740,-1806],[720,-1845],[684,-1831]],
  [[991,-1915],a(-19,-18),a(-7,-16),a(24,-20),[1084,-1911]],
  causeway,yardRoad,
  [l(-4,1),l(-6,-18),[1107,-1875],...landingWay],
  [l(13,1),l(12,-18),[1132,-1858],[1101,-1856]],ridgePath,coast,...waysideTracks
]

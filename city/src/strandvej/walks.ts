import {promenade as outing} from '../company'
import {errands} from '../errands'
import {line} from '../faelled/site'
import {along,dist,type P} from '../geometry'
import {a,b,bank,burial,causeway,g,l,m,promenade,r,ridgePath,road,s,school,t} from './site'

function returnTrip(points:P[],radius:number){
  const one:P[]=[],other:P[]=[]
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],f=along(a,b),length=dist(a,b)
    const inset=Math.min(radius*1.6,length*.22)
    const start=i===1?0:inset,end=i===points.length-1?length:length-inset
    const steps=Math.ceil((end-start)/12)
    for(let k=0;k<=steps;k++){
      const u=start+(end-start)*k/steps
      one.push(f.point(u,radius))
      other.push(f.point(u,-radius))
    }
    for(const d of [-1,1]){
      if(d<0?i!==1:i!==points.length-1)continue
      for(let j=1;j<=4;j++){
        const a=j*Math.PI/5
        const p=f.point((d>0?length:0)+radius*d*1.64*Math.sin(a),radius*d*Math.cos(a))
        if(d>0)one.push(p)
        else other.unshift(p)
      }
    }
  }
  return one.concat(other.reverse())
}

export function countryWalk(){
  // Pass the easel on the lake side, returning across the verge. The wall along Sortedams Sø
  // closes the water side of the footway at 12 metres from the road.
  outing(line(road,[-46,9.48],[-43,10.68],[-39,10.68],[-25,10.42],[-15,10.58],[-1,10.74],[6,10.81],[14,9.67],
    [35,8.14],[51,7.56],[55,6.78],[50,5.63],[39,5.46],[19,5.31],[5,5.26],
    [-1,6.92],[-8,9.05],[-13,8.28],[-22,6.33],[-33,6.02],[-43,5.97],[-47.7,7.77]),189,[
    {at:37,clothes:[2,11],pause:[137,7.63]},
    {at:64,clothes:[8],pause:[34,5.561]},
    {at:107,clothes:[3,17],pause:[21,5.12]},
    {at:149,clothes:[5],pause:[3,3.8]}
  ])
  errands(returnTrip([r(-104,5.269),r(-62,4.81),r(-31,4.684),r(-16,5.114)],.399),[7,10,5,7,9,1,7],1.134)
  errands(returnTrip([[15,-1945],[49,-1926],[90,-1918],[142,-1929]],.663),[1,8,7,11,5,6],1.161)
  errands(returnTrip(causeway,.655),[6,11,8,7,4,10,19,3,14,2],1.152)
  errands(returnTrip([b(-123,-8),b(-84,-6),b(-47,-9),b(-24,-8),b(6,-8),b(18,-9)],.81),[4,11,1,10,9,7],1.131)
  errands(returnTrip([b(-132,-46),[63,-1836],[98,-1845],[173,-1888]],.753),[7,5,2,7,8,5],1.148,[0,3])
  errands(line(bank,[-66,-5.64],[-58,-8],[-48,-13],[-43,-18],[-29,-16],[-26,-14],[-29,-8],[-37,-6]),[8,19,3,14],1.081)
  outing(returnTrip(line(burial,[0,-6.84],[0,26.21],[0,58]),.954),134,[
    {at:3.71,clothes:[11,3],pause:[23.917,8.62]},
    {at:69.3,clothes:[24],pause:[58.16,6.61]}
  ])
  errands(returnTrip([g(-30,27),g(0,27),g(45,27),g(59,27),[584,-1889],s(0,34)],.568),[4,2,9,8,3],1.042)
  errands(returnTrip([g(0,59),[465,-1900],[460,-1922],t(13,-6),t(3,-4),t(-9,-7)],.588),[17,3,8,19],1.028)
  errands(returnTrip([[411,-1926],[431,-1898],[455,-1851],g(-39,26)],.572),[24,5,16],1.132)
  errands(returnTrip([[385,-1969],[338,-1951],[291,-1924],[258,-1901],[237,-1896]],.651),[5,9,3,11],1.148)
  errands(returnTrip([t(13,-6),[487,-1943],[509,-1966],[571,-1970],s(45,28),s(26,39)],.461),[3,7,5,2,8,6],1.133)
  errands(line(school,[.246,33],[.278,18],[-2.477,10],[-8,10.324],[-10,15],[-12.132,20.746],
    [-12.78,26.511],[-9.421,31],[0,37],[5.739,35],[6.812,30.612],[6.957,26.43],[3.17,30]),[19,1,19,6,3],1.131)
  errands(returnTrip([[456,-1789],[493,-1765],[527,-1739],m(-22,-7),m(-8,-4),m(8,-5),m(19,-8),
    [634,-1726],[681,-1764],[692,-1803]],.846),[24,13,3,7,10,8,1,2],1.165)
  errands(returnTrip([[551,-1821],[564,-1797],[579,-1764],m(10,8),m(8,-5)],.616),[3,12,24,5,11],1.142)
  outing(returnTrip([[715,-1882],[755,-1902],[776,-1944],...promenade.slice(1,6)],.894),634,[
    {at:14.19,clothes:[17,3]},{at:74.119,clothes:[1]},{at:193.199,clothes:[5,9],pause:[217,7.224]},
    {at:246,clothes:[6]},{at:300,clothes:[24]},{at:399,clothes:[8,2],pause:[304,6.277]},
    {at:576,clothes:[10,11]}
  ])
  errands(returnTrip([[937,-1933],[957,-1927],[992,-1913],a(-21,-3),a(-9,-1),a(0,1.52),a(8,1.626),
    ...promenade.slice(10,15),l(-36,-9),l(-17,-2),l(-4,1)],.498),[17,2,7,9,3,11,4,12,8,1,17,5,11],1.126)
  errands(returnTrip([l(14,1),l(25,-7),[1158,-1829]],.63),[4,3,7,11,5],1.137,[2])
  errands(returnTrip(ridgePath,.581),[3,5,11,8,2],1.158)
  errands([[1101,-1856],[1083,-1846],[1046,-1845],[1033,-1865],[1041,-1874],
    [1061,-1895],[1083,-1911],l(-36,-9),l(-6,-18),[1107,-1875]],[3,7,8,5,24,1],1.182)
}

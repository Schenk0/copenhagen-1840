import {errands} from '../errands'
import {along,dist,type P} from '../geometry'
import {at,avenue as f,barkShed,camp,line,lodge,racing as race} from './site'

function thereAndBack(points:P[],width:number,clothes:number[],pace=1.169,porters:number[]=[]){
  const out:P[]=[],back:P[]=[]
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],g=along(a,b),l=dist(a,b)
    const begin=i===1?0:Math.min(l*.23,width*1.897)
    const end=i===points.length-1?l:l-Math.min(l*.23,width*1.897)
    const steps=Math.ceil((end-begin)/17)
    for(let j=0;j<=steps;j++){
      const u=begin+(end-begin)*j/steps
      out.push(g.point(u,width))
      back.push(g.point(u,-width))
    }
    for(const s of [-1,1]){
      if(s<0?i!==1:i!==points.length-1)continue
      for(let j=1;j<=4;j++){
        const angle=Math.PI*j/5
        const p=g.point((s<0?0:l)+s*width*2.613*Math.sin(angle),width*s*Math.cos(angle))
        if(s<0)back.unshift(p)
        else out.push(p)
      }
    }
  }
  errands([...out,...back.reverse()],clothes,pace,porters)
}

export function countryWalks(){
  // Split the avenue into three journeys so walkers far beyond the
  // next bend never need a spline sample on this frame.
  thereAndBack([at(-9,0),at(219,0)],1.963,[2,7,3,11,8,4,10,1,7,4,4,11],1.213,[2,5])
  thereAndBack([at(190,0),at(498,0)],1.452,[11,2,7,5,4,10,9,3,8,5],1.18,[4])
  thereAndBack([at(473,0),at(769,0)],1.778,[12,3,24,7,13,5,8,24],1.275)
  thereAndBack(line(f,[-48,164],[-34,108],[-32.074,96],[-33.27,80],[-13,39],[-2,5]),.735,[5,7,9,3,2,7,8,4,5,11,10],1.238,[7])
  thereAndBack(line(f,[-93,20],[-68,1],[-28,-7],[-13,-4],[2,1.31],[8,3.8],[13,4.717]),.629,
    [9,3,11,2,8,5,7,6,9,7],1.159)
  thereAndBack(line(f,[-29,108],[51,101],[156,94],[185,91],[221,81]),.76,[5,4,7,11,6,2,4,8,23],1.107,[0,3,7])
  thereAndBack(line(f,[31,-.82],[47,-14],[56,-18],[61,-22],[61,-31.173],[65.1,-31.573]),.501,[8,7,11,9,5],1.158)
  thereAndBack(line(f,[286,93],[308,145],[310,185],[335,200],[356,196],[401,154],[455,113]),.58,
    [3,5,4,2,7,4],1.148,[0,2,5])
  thereAndBack(line(f,[266,30],[274,9],[299,4.24],[322,-5],[328,-31],[358,-63],[387,-87],[401,-134],[409,-222],[427,-288]),
    .577,[7,3,4,8,6,5,2,11],1.193)
  thereAndBack(line(f,[474,5],[487,66],[509,88],[544,103],[578,103],[624,102],[667,112]),.73,
    [24,5,4,7,11,12,8],1.251)
  thereAndBack(line(f,[463,-4],[473,-47],[481,-89],[479,-141],[459,-152],[460,-185],[458,-235],[458,-297]),.612,
    [8,4,2,7,3,10,6],1.236)
  thereAndBack(line(f,[579,-3],[586,-51],[601,-138],[613,-191],[644,-244],[652,-257]),.722,
    [13,5,11,8,1,6],1.287)
  thereAndBack(line(f,[692,-9],[717,-56],[732,-146],[760,-213],[763,-333],[753,-454]),.68,
    [3,5,2,8,10,1,7,6,8],1.119)
  thereAndBack(line(f,[736,-448],[701,-427],[682,-414],[636,-414],[574,-362],[542,-298],[501,-247]),
    .578,[9,8,5,11,2,3],1.167)
  errands(line(camp,[-18,2.911],[-17,2.126],[-5,2.189],[5,1.866],[14,2.311],[18,1.631],[21,2.324],[18,3.266],
    [12,3.217],[2,3.21],[-11,3.646],[-16,3.948]),[12,24,3,4,13],1.193)
  errands(line(lodge,[-7.16,2.811],[-5.48,1.336],[-3.349,1.115],[3.16,1.763],[7.412,2.614],[7.636,5.324],
    [4.451,7.535],[-2.612,7.089],[-7.527,5.172]),[3,7,1,4],1.129)
  thereAndBack(line(race,[-34.645,-37.882],[-23,-38.57],[-7,-36.41],[2,-35.89]),.668,[3,4,5],1.094,[0])
  errands(line(barkShed,[-4.73,2.032],[-2.137,1.136],[3.755,1.288],[5.763,2.707],[3.567,5.683],
    [-1.124,5.287],[-5.131,4.995]),[5,3],1.139)
}

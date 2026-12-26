import {occupy} from '../backyards/domesticPlants'
import {barrow} from '../carts'
import {errands} from '../errands'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {rod} from '../moulding'
import {easel} from '../nyhavn/academy/easel'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {path,pt,spot} from './site'
import {airing,angle,arbour,chat,garden,iron,leaf,oak,plank,put,seat,set,tea} from './yard'

const {PI,sin,cos}=Math
function clockPost(w:YardWork,x:number,v:number){
  const f=spot(x,v),p=f.pos
  turnings(w.trim.stone,0x998473,f,0,0,[[0,.437],[.18,.437],[.192,.352],[.267,.318],
    [.293,.216],[.906,.153],[.973,.337],[1.014,.343],[1.016,0]],12)
  w.trim.iron.post(0xb9965a,f.point(0,0),1.01,1.052,.32,.32,20)
  for(let i=0;i<20;i++){
    const t=-PI*.32+i*.203
    rod(w.trim.iron,iron,p(.273*cos(t),1.054,.273*sin(t)),p(.314*cos(t),1.054,.314*sin(t)),.006,4)
  }
  w.trim.iron.tri(0x75603c,p(0,1.053,-.138),p(0,1.053,.164),p(.134,1.325,-.162))
  occupy(f,0,0,.853,.853)
}

function arborSeat(w:YardWork,x:number,v:number){
  const f=spot(x,v)
  seat(w,x,v,PI,3.396)
  for(const a of sides){
    const u=a*1.854
    w.trim.wood.box(leaf,f,u,1.234,.29,.117,2.447,.122)
    occupy(f,u,.29,.15,.15)
    for(let i=0;i<3;i++){
      const n=.359*i-.371
      w.trim.wood.box(oak,f,u,.812,n,.072,1.631,.058)
    }
  }
  w.trim.wood.box(leaf,f,0,2.397,.292,3.984,.161,.148)
  for(let j=0;j<11;j++){
    const u=(j-5)*.371
    rod(w.trim.wood,leaf,f.pos(u,2.466,.563),f.pos(u,2.294,-.944),.061,4)
  }
  for(const d of sides){
    put('plantpot',x+d*1.536,0,-v-.443,.361,1.312)
    put('posy',x+d*1.536,.281,-v-.443,.514,1.118)
  }
}

export function stiftelsen(w:YardWork){
  const {bed,bloom,home,herb,finish}=garden(w,5429)
  // At the house itself only the little entry, tubs and the washing.
  // The paths west and south give access to neighbouring garden plots.
  home(258.562,11.148,2,PI/2)
  set('waterPail',258.755,-17.421)
  set('stand',258.847,-21.182)
  set('pump',258.896,-24.642,-1.543)
  set('washTub',258.015,-25.254,-.31)
  onDuty(pt(258.18,26.171),pt(257.96,25.301),9,'stoop')
  seat(w,253.68,22.621,-.046)
  chat(255.031,21.223,8,7,.561)
  set('basket',254.084,-20.897,.376)
  set('stool',251.686,-22.437)
  bed(246.431,12.126,252.576,16.737)
  bloom(247.498,15.801,252.077,15.821,.816)
  herb(247.546,12.288,252.256,15.082,6)
  home(245.922,16.05,0,PI)
  home(240.146,16.046,2,PI)
  set('cask',231.891,-13.384,.079,1.152)
  set('nested',232.797,-13.332)
  set('hamper',232.596,-14.359,.374)
  airing(w,spot(246.256,17.114,PI),15.603,11,3.286)
  seat(w,237.085,22.624)
  set('wicker',239.895,-21.944,.267)
  put('rugs',239.895,.224,-21.944,.18)
  put('rugs',239.895,.355,-21.944,.014)
  onDuty(pt(238.783,21.564),pt(239.809,22.091),11,'talk')
  onDuty(pt(239.941,21.014),pt(238.783,21.564),14,'watch')
  set('basket',242.814,-22.343,.418)
  onDuty(pt(242.163,21.713),pt(242.662,22.191),19,'stoop')
  bed(230.97,24.251,247.984,35.836)
  bloom(231.523,25.034,231.781,34.935,1.48)
  bloom(246.982,29.383,246.132,35.117,1.267)
  herb(232.861,25.292,238.196,29.051,0)
  herb(232.731,30.429,238.326,35.123,3)
  herb(241.339,24.891,246.326,28.943,1)
  herb(241.221,30.717,245.996,34.968,0)
  set('pail',240.414,-28.849)
  onDuty(pt(240.189,27.866),pt(241.378,28.019),3,'stoop')
  plank(w,226.748,12.247,226.748,21.08)
  set('lumber',230.012,-14.414,PI/2,.708)
  bed(221.117,34.877,226.193,44.438)
  bloom(222.274,37.991,222.496,43.53,1.508)
  herb(223.179,38.167,226.003,42.343,4)
  set('stand',220.327,-43.541,.343)
  errands(path([256.174,17.61],[247.189,18.929],[240.872,18.681],[230.157,20.312],
    [228.945,26.274],[231.148,32.974],[229.239,22.893],[235.066,20.561],[249.118,20.607],
    [255.723,19.65]),[8,14,7,9],.917)
  // A separate, more comfortably furnished yard off Store Kongensgade.
  airing(w,spot(255.822,30.077,PI/2),9.227,7,3.777)
  set('wicker',255.791,-34.56,.281)
  set('waterPail',255.889,-37.554,.572)
  set('ladder',257.862,-40.618,PI/2)
  seat(w,255.466,48.446,PI)
  home(250.458,47.293,1,PI)
  barrow(pt(234.876,49.357),angle(.977),'cloth')
  set('cask',241.842,-44.539,.584)
  set('cask',242.642,-44.654,.221)
  set('case',243.677,-44.433,.118)
  bed(238.063,47.509,241.449,55.926)
  bloom(239.094,48.921,239.371,55.056,1.167)
  bed(244.717,54.638,250.331,65.914)
  bloom(249.163,55.264,249.269,64.958,1.214)
  herb(245.542,56.294,249.119,60.171,6)
  herb(245.621,61.516,248.677,65.517,2)
  arbour(w,242.828,57.563,PI/2,10.216)
  seat(w,241.024,60.647,PI/2)
  bed(244.831,73.187,249.413,80.429)
  bloom(248.518,74.324,248.624,79.815,.853)
  clockPost(w,247.182,76.163)
  seat(w,249.887,72.655,-PI/2)
  tea(245.815,70.179,.191)
  onDuty(pt(247.103,69.915),pt(245.636,70.232),5,'talk')
  onDuty(pt(247.252,71.027),pt(246.231,70.452),8,'watch')
  easel(w,pt(245.847,81.876),pt(243.109,68.811),true)
  set('case',245.286,-83.013,.126)
  put('pitcher',245.234,.357,-83.091,.372)
  set('basket',246.437,-82.268)
  arborSeat(w,246.969,84.961)
  home(240.856,85.716,3,PI)
  set('broom',240.682,-74.591,.732)
  plank(w,234.543,59.237,234.526,71.276)

  errands(path([242.911,83.818],[242.838,75.191],[242.776,62.167],[242.976,56.084],[241.503,49.567],
    [244.483,50.419],[243.152,58.512],[243.002,74.737],[243.886,80.631]),[5,17,6],.942)
  finish()
}
